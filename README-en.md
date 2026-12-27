# dsh-cv-screen

[简体中文](README.md) | English

> Privacy-first local resume batch screener with JD rubric scoring, blind PII anonymization, and tailored interview question generation (`perrylink-cv-screen`).

<!-- automd:compat -->
- **DSH Compatibility**: `>=0.4.0-rc.1 <0.5.0-0`
- **Node.js**: `>=24.9.0 <25 || >=26.13.1`
- **Data Flow**: Strictly local resume parsing and anonymization; zero candidate PII uploaded
- **License**: Apache-2.0
<!-- /automd:compat -->

## Overview

`dsh-cv-screen` helps hiring managers and HR teams screen candidate batches fairly and transparently. It parses job descriptions into weighted scoring rubrics, strips sensitive PII for blind review, scores candidates with explicit evidence citations, and generates targeted interview questions for each shortlisted applicant.

## Quick Start

Install the plugin in DeepSeek Harness:

```bash
dsh plugin add dsh-cv-screen
```

Or configure it in `cordis.patch.yml`:

```yaml
plugins:
  perrylink-cv-screen:
    blindModeDefault: true
```

**First prompt to try**:

> Parse our Senior Backend JD into a weighted rubric, ingest the 15 resumes in `./candidates`, anonymize names/phones/emails for blind review, score them with evidence, and draft 5 probing questions for the top 3.

## Core Capabilities

- **Batch Resume Ingestion**: Indexes text/Markdown/JSON resumes in a folder with structured timeline extraction (`cv_ingest_batch`).
- **Weighted JD Rubric Builder**: Converts a job description into must-have gates and weighted evaluation dimensions (`cv_parse_jd_rubric`).
- **Evidence-Backed Scoring**: Scores candidates deterministically against rubric criteria without black-box rankings (`cv_score_candidates`).
- **Blind PII Anonymization**: Redacts names, phone numbers, emails, photos, age, gender, and school identifiers for bias-reduced screening (`cv_blind_anonymize`).
- **Targeted Interview Questions**: Generates role-specific follow-up questions focused on verified experience gaps or project claims (`cv_generate_questions`).

## How It Works

1. Build a transparent scoring rubric from the JD via `cv_parse_jd_rubric`.
2. Ingest resumes (`cv_ingest_batch`) and optionally run `cv_blind_anonymize` before sharing with interviewers.
3. Score candidates (`cv_score_candidates`) and generate structured interview guides (`cv_generate_questions`).

## Tools

| Tool | Purpose | Side Effects |
| --- | --- | --- |
| `cv_ingest_batch` | Ingest and structure a batch of local candidate resumes | Writes local session index |
| `cv_parse_jd_rubric` | Parse a job description into weighted must-have and nice-to-have criteria | Read-only |
| `cv_score_candidates` | Score candidates against a rubric with matched evidence snippets | Read-only |
| `cv_blind_anonymize` | Redact candidate PII and demographic markers for blind review | Read-only / optional redacted export |
| `cv_generate_questions` | Generate tailored technical and behavioral interview questions per candidate | Read-only |

## Configuration

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `blindModeDefault` | `boolean` | `true` | Strip PII by default before scoring summaries are rendered |

## Security & Privacy Boundaries

- **Local-Only Candidate PII**: Resumes and contact information remain strictly on your machine.
- **Human-in-the-Loop Hiring**: Outputs are decision-support rubrics; final hiring decisions always remain human-led.

## Compatibility

Tested against DeepSeek Harness `0.4.0-rc.1`, `@deepseek-ai/cordis` `4.2.x`, and Node.js `24.9+`.

## FAQ

**Does `cv_blind_anonymize` modify the original resume files?**
No. It produces anonymized copies or views while keeping original files untouched.

## Ecosystem

Part of the **PerryLink DSH Plugin Ecosystem**. Pairs with `dsh-action-ledger` for hiring-loop follow-ups and `dsh-hitl-form` for hiring committee sign-offs.

## Development & License

```bash
pnpm install
pnpm run check
```

Licensed under the **Apache-2.0** License.

<!-- automd:footer -->
