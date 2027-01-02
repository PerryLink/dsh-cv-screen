# dsh-cv-screen 实拍截图分镜脚本（Screenshot Storyboard）

> **当前状态**：本插件为纯工具型插件（无独立 Web UI），11 语 README 暂不嵌入占位 `<img>`；待后续在本地 DSH 桌面端完成 `1440×900` 实拍截图后再回填。
> **建议落盘目录**：`C:\dshcap\dsh-cv-screen\`

## 计划分镜（1440×900 PNG，脱敏演示数据）

| 序号 | 目标文件名 | 场景主题 | 展示要素 | 脱敏要求 |
| --- | --- | --- | --- | --- |
| 1 | `01-ingest-and-blind.png` | 批量去重与一键盲审脱敏 | 展示 `cv_ingest_batch` 去重统计与 `cv_blind_anonymize` 遮蔽姓名、手机号、邮箱与年龄后的脱敏视图 | 仅使用 100% 虚构简历样本，严禁使用真实候选人简历 |
| 2 | `02-jd-rubric-score.png` | JD 评分表与原文证据锚定 | 展示 `cv_parse_jd_rubric` 与 `cv_score_candidates` 输出分项得分、淘汰原因与行号证据片段 | 确认示例 JD 与候选人编号均已脱敏 |
| 3 | `03-interview-questions.png` | 定制化 STAR 面试追问 | 展示 `cv_generate_questions` 基于履历缺口生成的面试追问清单 | 确保终端与路径无个人敏感信息 |

## 实拍验收清单

1. 分辨率统一 `1440×900`，PNG 无裁切、无系统弹窗遮挡。
2. 严禁包含任何真实候选人 PII，复核通过后再拷入 `docs/screenshots/` 并同步更新 11 语 README。
