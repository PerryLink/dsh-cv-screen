# dsh-cv-screen

**简体中文** | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

面向 **DeepSeek Harness（DSH 0.4.x）** 的 100% 离线简历批量初筛与面试追问插件（Cordis ID：`perrylink-cv-screen`）。支持多渠道重复投递去重、按 JD 结构化评分表（Rubric）打分并锚定原文行号证据、一键盲审 PII 脱敏与候选人定制化 STAR 面试追问生成。

## 安装

```bash
dsh plugin --profile <name> add dsh-cv-screen
```

- **兼容性**：DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（已适配 `0.4.1-alpha.1` 默认 PTC 模式），Node.js `^24.22.3 || >=26.13.1`，零原生依赖。
- **扫描件 PDF 前置**：图片版简历可先搭配 `dsh-ingest` 完成本地 OCR 文本提取后再批量入库。

## 工具清单

本插件为纯工具型插件（无独立 Web UI），注册 5 个本地工具：

| 工具名 | 风险级别 | 功能说明 |
| --- | --- | --- |
| `cv_ingest_batch` | R1 本地写入 | 批量导入本地简历文本，按标准化手机号/邮箱哈希自动合并多渠道重复投递。 |
| `cv_parse_jd_rubric` | R0 只读 | 将岗位 JD 拆解为硬门槛（Must-Have）与加分项（Nice-to-Have）权重评分维度。 |
| `cv_score_candidates` | R0 只读 | 按 Rubric 对候选人结构化打分，输出淘汰原因与绑定原文行号的证据锚点。 |
| `cv_blind_anonymize` | R0 只读 | 一键生成盲审脱敏视图，遮蔽姓名、联系方式、年龄、性别等敏感与偏见触发字段。 |
| `cv_generate_questions` | R0 只读 | 基于候选人履历缺口、空窗期与岗位重点生成定制化 STAR 面试追问清单。 |

## 典型用法

1. **批量入库与盲审脱敏**：先调用 `cv_ingest_batch` 去重导入简历，再运行 `cv_blind_anonymize` 生成盲审脱敏视图。
2. **JD 拆解与证据打分**：调用 `cv_parse_jd_rubric` 与 `cv_score_candidates` 输出结构化排名、淘汰原因与简历原文证据。
3. **面试追问准备**：针对初筛通过的前几名候选人调用 `cv_generate_questions` 生成定制化面试提纲。

## 配置

本插件无需额外配置项，安装启用后即可直接使用全部 5 个工具。

## 安全与隐私

- **网络外发策略**：`Plugin Local-Only` / `Egress: Unknown (Host-Managed)`。简历解析、去重、脱敏与打分均在本机离线运行；建议先开启 `cv_blind_anonymize` 再将摘要交由远端模型做深度面试追问。
- **合规与人工决策边界**：严禁将性别、婚育、民族、户籍等法定受保护属性作为筛选淘汰条件；初筛评分仅作提效辅助，录用与淘汰决策须由人工复核。

## 更多文档与许可

- 中文市场说明：[docs/MARKET-zh.md](docs/MARKET-zh.md)
- 英文市场说明：[docs/MARKET-en.md](docs/MARKET-en.md)
- 实拍截图分镜计划：[docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- 开源协议：Apache-2.0（详见 [LICENSE](LICENSE)）
