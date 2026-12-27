import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { blindAnonymizeResume, CvScreenEngine } from '../lib/core/engine.js'

test('dsh-cv-screen: multi-channel dedup, blind anonymize & line-cited scoring', async () => {
  const dir = mkdtempSync(path.join(tmpdir(), 'dsh-cv-screen-test-'))
  const f1 = path.join(dir, 'boss.txt')
  const f2 = path.join(dir, 'liepin.txt')
  const txt = '姓名: 张伟\n性别: 男\n手机: 13800138000\n5年工作经验\n熟练掌握 TypeScript、Node.js、PostgreSQL'
  writeFileSync(f1, txt, 'utf8')
  writeFileSync(f2, txt + '\n来自猎聘渠道', 'utf8')

  const engine = new CvScreenEngine()
  const ing = await engine.ingestFiles([f1, f2])
  assert.equal(ing.added, 1)
  assert.equal(ing.mergedDuplicates, 1)

  const scores = engine.scoreCandidates({ title: '后端工程师', minYearsExp: 3, mustHaveSkills: ['TypeScript', 'Node.js'], niceToHaveSkills: ['PostgreSQL'] })
  assert.equal(scores[0].passedHardGate, true)
  assert.equal(scores[0].score, 100)
  assert.equal(scores[0].matchedEvidence[0].lineNo, 5)

  const blind = blindAnonymizeResume(txt)
  assert.ok(!blind.includes('13800138000') && !blind.includes('张伟'))
})
