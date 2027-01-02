# dsh-cv-screen

[简体中文](README.md) | **English** | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

100% offline batch resume screening and interview-prep plugin for **DeepSeek Harness (DSH 0.4.x)** (Cordis ID: `perrylink-cv-screen`). Deduplicates multi-channel applications, scores candidates against structured JD rubrics with line-anchored evidence, provides one-click blind-review PII anonymization, and generates tailored STAR interview questions.

## Installation

```bash
dsh plugin --profile <name> add dsh-cv-screen
```

- **Compatibility**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adapted for `0.4.1-alpha.1` default PTC mode), Node.js `^24.22.3 || >=26.13.1`, zero native dependencies.
- **Scanned PDF Pairing**: Pair with `dsh-ingest` to extract local OCR text from image-based resumes before batch ingestion.

## Tools

This is a tool-only plugin (no standalone Web UI) registering 5 local tools:

| Tool | Risk Level | Description |
| --- | --- | --- |
| `cv_ingest_batch` | R1 Local Write | Batch-ingests local resume text and merges duplicate multi-channel applications via normalized phone/email hashes. |
| `cv_parse_jd_rubric` | R0 Read-Only | Parses a job description into weighted must-have and nice-to-have evaluation dimensions. |
| `cv_score_candidates` | R0 Read-Only | Scores candidates against the rubric with clear rejection reasons and line-numbered resume evidence anchors. |
| `cv_blind_anonymize` | R0 Read-Only | Produces a blind-review view masking names, contact info, age, gender, and bias-triggering fields. |
| `cv_generate_questions` | R0 Read-Only | Generates customized STAR interview follow-up questions based on resume gaps and JD priorities. |

## Typical Workflow

1. **Ingest & Anonymize**: Run `cv_ingest_batch` to deduplicate resumes, then call `cv_blind_anonymize` for blind review.
2. **Score with Evidence**: Parse the JD via `cv_parse_jd_rubric` and rank candidates using `cv_score_candidates` with verbatim line citations.
3. **Prepare Interviews**: Generate tailored follow-up checklists for shortlisted candidates via `cv_generate_questions`.

## Configuration

No plugin-level configuration keys are required. All 5 tools work out of the box immediately after installation.

## Security & Privacy

- **Network Policy**: `Plugin Local-Only` / `Egress: Unknown (Host-Managed)`. All parsing, deduplication, anonymization, and scoring run offline locally; run `cv_blind_anonymize` before sharing summaries with remote LLMs.
- **Fair-Hiring & Human Oversight**: Never use legally protected attributes as rejection filters; rubric scores assist reviewers while humans make final hiring decisions.

## Documentation & License

- Chinese Market Listing: [docs/MARKET-zh.md](docs/MARKET-zh.md)
- English Market Listing: [docs/MARKET-en.md](docs/MARKET-en.md)
- Screenshot Storyboard: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- License: Apache-2.0 (see [LICENSE](LICENSE))
