import { defineTool } from '@deepseek-ai/dsh-tools'
import { blindAnonymizeResume, type CvScreenEngine, type JdRubric } from '../core/engine.js'

function text(value: string): { type: 'text'; text: string }[] {
  return [{ type: 'text', text: value }]
}

export function createTools(engine: CvScreenEngine) {
  const cvIngestBatch = defineTool({
    name: 'cv_ingest_batch',
    description: '100% offline batch ingest of resume text/Markdown files with phone/email hash deduplication across channels.',
    parameters: { file_paths: { type: 'array', items: { type: 'string' }, required: true, description: 'Local resume file paths' } },
    output: {
      schema: { type: 'object', additionalProperties: false, properties: { added: { type: 'number', required: true }, merged_duplicates: { type: 'number', required: true }, candidate_ids: { type: 'array', items: { type: 'string' }, required: true } } },
      render: (_args, value) => text(`Ingested ${value.added} unique candidate(s), merged ${value.merged_duplicates} duplicate submission(s).`),
    },
    async execute(args) {
      const res = await engine.ingestFiles(args.file_paths)
      return { added: res.added, merged_duplicates: res.mergedDuplicates, candidate_ids: res.candidateIds }
    },
  })

  const cvParseJdRubric = defineTool({
    name: 'cv_parse_jd_rubric',
    description: 'Normalize a structured JD screening rubric (title, minYearsExp, mustHaveSkills, niceToHaveSkills).',
    parameters: {
      title: { type: 'string', required: true },
      min_years_exp: { type: 'number', required: true },
      must_have_skills: { type: 'array', items: { type: 'string' }, required: true },
      nice_to_have_skills: { type: 'array', items: { type: 'string' } },
    },
    output: {
      schema: { type: 'object', additionalProperties: false, properties: { rubric_json: { type: 'string', required: true } } },
      render: (_args, value) => text(`Rubric ready: ${value.rubric_json}`),
    },
    isConcurrencySafe: () => true,
    async execute(args) {
      const rubric: JdRubric = { title: args.title, minYearsExp: args.min_years_exp, mustHaveSkills: args.must_have_skills, niceToHaveSkills: args.nice_to_have_skills ?? [] }
      return { rubric_json: JSON.stringify(rubric) }
    },
  })

  const cvScoreCandidates = defineTool({
    name: 'cv_score_candidates',
    description: 'Score all ingested candidates deterministically against a JD rubric, binding every matched skill to exact resume line numbers.',
    parameters: { rubric_json: { type: 'string', required: true, description: 'JSON rubric from cv_parse_jd_rubric' } },
    output: {
      schema: { type: 'object', additionalProperties: false, properties: { ranked: { type: 'array', items: { type: 'string' }, required: true } } },
      render: (_args, value) => text(value.ranked.join('\n') || 'No candidates ingested.'),
    },
    isConcurrencySafe: () => true,
    async execute(args) {
      const scores = engine.scoreCandidates(JSON.parse(args.rubric_json) as JdRubric)
      return {
        ranked: scores.map((s) => `${s.candidateId} (${s.sourceFile}): ${s.score}/100 | Gate=${s.passedHardGate ? 'PASS' : 'REJECT'} | Evidence=[${s.matchedEvidence.map((e) => `${e.skill}@L${e.lineNo}`).join(', ')}]`),
      }
    },
  })

  const cvBlindAnonymize = defineTool({
    name: 'cv_blind_anonymize',
    description: 'Strip name, phone, email, gender, age, and university fields from resume text for bias-free blind screening.',
    parameters: { resume_text: { type: 'string', required: true } },
    output: {
      schema: { type: 'object', additionalProperties: false, properties: { anonymized_text: { type: 'string', required: true } } },
      render: (_args, value) => text(value.anonymized_text.slice(0, 6000)),
    },
    isConcurrencySafe: () => true,
    async execute(args) {
      return { anonymized_text: blindAnonymizeResume(args.resume_text) }
    },
  })

  const cvGenerateQuestions = defineTool({
    name: 'cv_generate_questions',
    description: 'Generate tailored interview probe questions anchored to exact resume line numbers and missing JD skills.',
    parameters: { candidate_id: { type: 'string', required: true }, rubric_json: { type: 'string', required: true } },
    output: {
      schema: { type: 'object', additionalProperties: false, properties: { questions: { type: 'array', items: { type: 'string' }, required: true } } },
      render: (_args, value) => text(value.questions.map((q, i) => `${i + 1}. ${q}`).join('\n')),
    },
    isConcurrencySafe: () => true,
    async execute(args) {
      return { questions: engine.generateQuestions(args.candidate_id, JSON.parse(args.rubric_json) as JdRubric) }
    },
  })

  return [cvIngestBatch, cvParseJdRubric, cvScoreCandidates, cvBlindAnonymize, cvGenerateQuestions]
}
