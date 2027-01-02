# CV Screen Market Listing (English)

## Positioning

`dsh-cv-screen` (Cordis ID: `perrylink-cv-screen`) is a 100% offline batch resume screening and interview-prep plugin for **DeepSeek Harness (DSH 0.4.x)**, built for recruiters, hiring managers, and HR teams who need multi-channel deduplication, evidence-cited JD scoring, and blind-review privacy.

## Core Capabilities

- **Multi-Channel Deduplication (`cv_ingest_batch`, R1 Local Write)**: Ingests local resume batches and merges duplicate applications across channels via normalized phone/email hashes.
- **Structured JD Rubric (`cv_parse_jd_rubric`, R0 Read-Only)**: Breaks down job descriptions into weighted must-have requirements and nice-to-have skills.
- **Evidence-Anchored Scoring (`cv_score_candidates`, R0 Read-Only)**: Scores candidates deterministically with exact resume excerpts and line numbers to eliminate hallucinated qualifications.
- **One-Click Blind-Review Anonymization (`cv_blind_anonymize`, R0 Read-Only)**: Masks names, contact details, age, gender, and bias-prone attributes for compliant blind review.
- **Tailored STAR Questions (`cv_generate_questions`, R0 Read-Only)**: Generates targeted interview follow-up questions around resume gaps, unclear scope, and JD mismatches.

## Why CV Screen

- **Offline & Zero Native Dependencies**: `Plugin Local-Only` / `Egress: Unknown (Host-Managed)` — run `cv_blind_anonymize` before sending summaries to remote models.
- **Fair-Hiring & Human-in-the-Loop**: Never uses legally protected attributes as rejection criteria; scores assist reviewers while humans make final hiring decisions. Pairs with `dsh-ingest` for scanned PDF OCR.

## Install & Configuration

```bash
dsh plugin --profile <name> add dsh-cv-screen
```

No plugin-level configuration keys are required; all 5 tools work immediately after installation.

## Compatibility & License

- **DSH**: `>=0.4.0-rc.1 <0.5.0-0` (adapted for `0.4.1-alpha.1` default PTC mode)
- **Node.js**: `^24.22.3 || >=26.13.1`
- **License**: Apache-2.0 (see [LICENSE](../LICENSE))
