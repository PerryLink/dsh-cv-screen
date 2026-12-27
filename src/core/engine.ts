import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import path from 'node:path'

export interface CandidateResume {
  candidateId: string
  dedupHash: string
  sourceFile: string
  lines: string[]
  rawText: string
  yearsExp: number
}

export interface JdRubric {
  title: string
  minYearsExp: number
  mustHaveSkills: string[]
  niceToHaveSkills: string[]
}

export interface CandidateScore {
  candidateId: string
  sourceFile: string
  passedHardGate: boolean
  gateReasons: string[]
  score: number
  matchedEvidence: Array<{ skill: string; lineNo: number; excerpt: string }>
  missingMustHaves: string[]
}

function sha256(s: string): string {
  return createHash('sha256').update(s, 'utf8').digest('hex').slice(0, 16)
}

export function extractDedupHash(text: string): string {
  const phone = /1[3-9]\d{9}/.exec(text)?.[0]
  const email = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/.exec(text)?.[0]?.toLowerCase()
  if (phone) return `p_${sha256(phone)}`
  if (email) return `e_${sha256(email)}`
  return `t_${sha256(text.replace(/\s+/g, '').slice(0, 400))}`
}

export function estimateYearsExp(text: string): number {
  const explicit = /(\d{1,2})\s*(?:年(?:以上)?(?:工作)?经验|years?\s+(?:of\s+)?experience)/i.exec(text)
  if (explicit) return Number(explicit[1])
  const years = [...text.matchAll(/\b(20[0-2]\d)\b/g)].map((m) => Number(m[1]))
  if (years.length >= 2) return Math.min(30, Math.max(0, Math.max(...years) - Math.min(...years)))
  return 0
}

export function blindAnonymizeResume(text: string): string {
  return text
    .replace(/1[3-9]\d{9}/g, '[PHONE_REDACTED]')
    .replace(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, '[EMAIL_REDACTED]')
    .replace(/(?:姓名|Name)[:：\s]*[^\r\n,，]{2,16}/gi, '姓名: [BLIND_CANDIDATE]')
    .replace(/(?:性别|Gender)[:：\s]*(?:男|女|Male|Female)/gi, '性别: [REDACTED]')
    .replace(/(?:年龄|Age)[:：\s]*\d{2}\s*岁?/gi, '年龄: [REDACTED]')
    .replace(/(?:毕业院校|学校|University)[:：\s]*[^\r\n,，]{2,30}/gi, '毕业院校: [REDACTED]')
}

export class CvScreenEngine {
  private readonly candidates = new Map<string, CandidateResume>()

  async ingestFiles(filePaths: string[]): Promise<{ added: number; mergedDuplicates: number; candidateIds: string[] }> {
    let added = 0
    let mergedDuplicates = 0
    for (const fp of filePaths) {
      const resolved = path.resolve(fp)
      const rawText = await readFile(resolved, 'utf8')
      const dedupHash = extractDedupHash(rawText)
      if (this.candidates.has(dedupHash)) {
        mergedDuplicates += 1
        continue
      }
      const lines = rawText.split(/\r?\n/)
      this.candidates.set(dedupHash, {
        candidateId: `cand_${dedupHash}`,
        dedupHash,
        sourceFile: path.basename(resolved),
        lines,
        rawText,
        yearsExp: estimateYearsExp(rawText),
      })
      added += 1
    }
    return { added, mergedDuplicates, candidateIds: [...this.candidates.values()].map((c) => c.candidateId) }
  }

  scoreCandidates(rubric: JdRubric): CandidateScore[] {
    const results: CandidateScore[] = []
    for (const cand of this.candidates.values()) {
      const matchedEvidence: CandidateScore['matchedEvidence'] = []
      const missingMustHaves: string[] = []
      const gateReasons: string[] = []

      if (cand.yearsExp < rubric.minYearsExp) {
        gateReasons.push(`Experience ${cand.yearsExp}y < required ${rubric.minYearsExp}y.`)
      }

      const findSkillLine = (skill: string): { lineNo: number; excerpt: string } | undefined => {
        const lower = skill.toLowerCase()
        for (let i = 0; i < cand.lines.length; i += 1) {
          if (cand.lines[i].toLowerCase().includes(lower)) {
            return { lineNo: i + 1, excerpt: cand.lines[i].trim().slice(0, 100) }
          }
        }
        return undefined
      }

      let mustHits = 0
      for (const s of rubric.mustHaveSkills) {
        const hit = findSkillLine(s)
        if (hit) {
          mustHits += 1
          matchedEvidence.push({ skill: s, ...hit })
        } else {
          missingMustHaves.push(s)
        }
      }
      if (missingMustHaves.length > 0) {
        gateReasons.push(`Missing must-have skill(s): ${missingMustHaves.join(', ')}.`)
      }

      let niceHits = 0
      for (const s of rubric.niceToHaveSkills) {
        const hit = findSkillLine(s)
        if (hit) {
          niceHits += 1
          matchedEvidence.push({ skill: s, ...hit })
        }
      }

      const mustScore = rubric.mustHaveSkills.length > 0 ? (mustHits / rubric.mustHaveSkills.length) * 70 : 70
      const niceScore = rubric.niceToHaveSkills.length > 0 ? (niceHits / rubric.niceToHaveSkills.length) * 30 : 30
      results.push({
        candidateId: cand.candidateId,
        sourceFile: cand.sourceFile,
        passedHardGate: gateReasons.length === 0,
        gateReasons,
        score: Number((mustScore + niceScore).toFixed(1)),
        matchedEvidence,
        missingMustHaves,
      })
    }
    return results.sort((a, b) => b.score - a.score)
  }

  generateQuestions(candidateId: string, rubric: JdRubric): string[] {
    const score = this.scoreCandidates(rubric).find((c) => c.candidateId === candidateId)
    if (!score) throw new Error(`Candidate not found: ${candidateId}`)
    const qs: string[] = []
    for (const ev of score.matchedEvidence.slice(0, 3)) {
      qs.push(`简历第 ${ev.lineNo} 行提到“${ev.skill}”，请结合最复杂的一个线上案例说明你的个人贡献与量化结果。`)
    }
    for (const miss of score.missingMustHaves.slice(0, 2)) {
      qs.push(`岗位核心要求“${miss}”在简历中未体现，是否有相关项目经验或迁移能力？`)
    }
    return qs
  }
}
