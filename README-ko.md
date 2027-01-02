# dsh-cv-screen

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | **한국어** | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

**DeepSeek Harness(DSH 0.4.x)**용 100% 오프라인 이력서 일괄 스크리닝 및 면접 질문 생성 플러그인(Cordis ID: `perrylink-cv-screen`)입니다. 다채널 중복 지원 병합, 원문 줄 번호 근거가 포함된 JD 루브릭 채점, 원클릭 블라인드 PII 익명화, 맞춤형 STAR 면접 질문 생성을 제공합니다.

## 설치

```bash
dsh plugin --profile <name> add dsh-cv-screen
```

- **호환성**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`(`0.4.1-alpha.1` 기본 PTC 모드 지원), Node.js `^24.22.3 || >=26.13.1`, 네이티브 의존성 없음.
- **스캔 PDF 연동**: 이미지 기반 이력서는 `dsh-ingest`로 로컬 OCR 추출 후 일괄 적재할 수 있습니다.

## 도구 목록

독립 Web UI가 없는 도구 전용 플러그인이며 5개의 로컬 도구를 제공합니다.

| 도구 이름 | 위험 등급 | 기능 설명 |
| --- | --- | --- |
| `cv_ingest_batch` | R1 로컬 쓰기 | 로컬 이력서를 일괄 적재하고 전화번호·이메일 해시로 중복 지원을 병합합니다. |
| `cv_parse_jd_rubric` | R0 읽기 전용 | 직무 기술서(JD)를 필수 요건과 우대 역량 가중치 평가표로 분해합니다. |
| `cv_score_candidates` | R0 읽기 전용 | 루브릭 기준으로 후보자를 채점하고 탈락 사유와 원문 줄 번호 근거를 출력합니다. |
| `cv_blind_anonymize` | R0 읽기 전용 | 이름, 연락처, 나이, 성별 등 민감·편향 유발 필드를 가린 블라인드 뷰를 생성합니다. |
| `cv_generate_questions` | R0 읽기 전용 | 경력 공백과 JD 핵심 요건에 맞춘 STAR 면접 추가 질문 목록을 생성합니다. |

## 주요 사용 흐름

1. **적재 및 블라인드 익명화**: `cv_ingest_batch`로 중복을 제거하고 `cv_blind_anonymize`로 익명 뷰를 만듭니다.
2. **근거 기반 채점**: `cv_parse_jd_rubric`과 `cv_score_candidates`로 원문 근거가 포함된 순위를 산출합니다.
3. **면접 질문 준비**: 상위 후보자에 대해 `cv_generate_questions`로 맞춤 면접 가이드를 생성합니다.

## 설정

별도의 플러그인 설정 키가 필요하지 않습니다. 설치 즉시 5개 도구를 사용할 수 있습니다.

## 보안 및 개인정보

- **네트워크 정책**: `Plugin Local-Only` / `Egress: Unknown (Host-Managed)`. 모든 파싱·중복 제거·익명화·채점은 로컬 오프라인으로 실행됩니다.
- **공정 채용 및 최종 인간 검토**: 법적 보호 속성을 탈락 기준으로 사용하지 않으며, 최종 채용 결정은 반드시 사람이 검토해야 합니다.

## 문서 및 라이선스

- 중국어 마켓 안내: [docs/MARKET-zh.md](docs/MARKET-zh.md)
- 영어 마켓 안내: [docs/MARKET-en.md](docs/MARKET-en.md)
- 스크린샷 계획: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- 라이선스: Apache-2.0 ([LICENSE](LICENSE) 참조)
