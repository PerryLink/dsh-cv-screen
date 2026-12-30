# dsh-cv-screen

[![npm version](https://img.shields.io/npm/v/dsh-cv-screen?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-cv-screen)
[![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE)
[![dshfind downloads](https://dshfind.com/api/badge/PerryLink/dsh-cv-screen?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-cv-screen?ref=badge)

简体中文 | [English](README-en.md)

**面向 DeepSeek Harness 的纯本地简历批量初筛与面试追问插件：离线去重合并多渠道投递、按 JD 结构化评分表打分并锚定原文证据、内置一键盲审脱敏开关与候选人定制化面试题生成。**

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0`（已适配 `0.4.1-alpha.1` PTC 默认模式） · Node `^24.22.3 || >=26.13.1` · Apache-2.0 · Zero native deps
<!-- /automd:compat -->

> **双轴隐私边界**：轴1 执行隔离：`Plugin Local-Only`（全部候选人简历解析、去重、脱敏与评分均在本机离线运行，零 PII 上传云端）；轴2 端到端数据边界：`Egress: Unknown (Host-Managed)`（建议开启 `cv_blind_anonymize` 盲审脱敏后再将候选人摘要交由远端模型做深度面试追问）。

## 简介

`dsh-cv-screen`（Cordis 行 ID `perrylink-cv-screen`）面向 HR、猎头与用人部门主管。招聘高峰期面对上百份来自不同渠道的简历，既要防重复投递、又要规避个人信息泄露和主观偏见。本插件全程本地运行，按手机号/邮箱哈希自动合并重复投递，根据 JD 拆解的硬门槛与加分项给出带原文行号证据的结构化评分，支持一键开启盲审脱敏（遮蔽姓名、性别、年龄、联系方式与院校标签），并围绕候选人履历薄弱点生成定制化面试追问提纲。

## 快速上手

1. 在 DSH 工作区安装插件：

```bash
dsh plugin --profile <name> add dsh-cv-screen
```

2. 确认 profile 中已挂载 `perrylink-cv-screen`：

```powershell
dsh --profile <name> --dump-config | Select-String 'perrylink-cv-screen'
```

### 装完后第一句试试

> 导入 `./candidates/` 里的 20 份简历并去重，根据这份高级后端工程师 JD 拆解评分维度，先开启盲审脱敏再输出候选人排名和前 3 名的定制化面试追问清单。

卸载请执行 `dsh plugin --profile <name> remove dsh-cv-screen`。


### 从 DSH Desktop 市场安装

所有 PerryLink 插件均可在 DSH Desktop 内置市场中浏览：**市场 → 来源 → 添加来源 → 粘贴** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 选中**。安装仍需通过市场的 npm 身份校验与你的确认。

## 核心能力

- **多渠道重复投递合并**：基于标准化手机号与邮箱哈希自动识别同一候选人在 BOSS/猎聘/内推的重复投递。
- **JD 结构化评分表（Rubric）**：将 JD 拆分为硬门槛（Must-Have）与加分项（Nice-to-Have）权重，输出清晰淘汰原因与分项得分。
- **原文证据锚定防幻觉**：每条技能/年限命中均绑定简历原文片段与行号，杜绝 AI 脑补候选人经历。
- **一键盲审脱敏**：`cv_blind_anonymize` 自动遮蔽姓名、手机号、邮箱、年龄、性别等敏感与偏见触发字段，兼顾隐私合规与公平招聘。
- **定制化面试追问生成**：针对履历空窗、项目职责模糊点与 JD 缺口自动生成可落地的 STAR 追问提纲。

## 工作原理

`cv_ingest_batch` 批量入库简历并去重；`cv_parse_jd_rubric` 解析岗位硬门槛与权重；`cv_score_candidates` 执行确定性规则与关键词匹配打分；`cv_blind_anonymize` 生成脱敏副本供评审传阅；`cv_generate_questions` 基于评分缺口生成针对性面试题。

## 命令、工具与界面

插件注册 5 个核心工具，无独立 Web UI：

| 工具名 | 权限/风险 | 用途 |
| --- | --- | --- |
| `cv_ingest_batch` | R1（本地写入） | 批量导入本地简历文本，按手机号/邮箱哈希合并重复投递 |
| `cv_parse_jd_rubric` | R0（只读） | 将岗位 JD 拆解为硬门槛、加分技能与权重评分维度 |
| `cv_score_candidates` | R0（只读） | 按 Rubric 对候选人结构化打分，输出淘汰原因与原文证据锚点 |
| `cv_blind_anonymize` | R0（只读） | 一键生成盲审脱敏视图，遮蔽姓名、联系方式、年龄与性别等敏感信息 |
| `cv_generate_questions` | R0（只读） | 基于候选人履历缺口与岗位重点生成定制化面试追问清单 |

## 配置

```yaml
- insert:
    - id: perrylink-cv-screen
      name: 'dsh-cv-screen'
```

## 安全边界、权限与已知限制

- **合规与反歧视原则**：严禁将性别、婚育、民族、户籍等法定受保护属性作为筛选淘汰条件；强烈建议评审前开启盲审脱敏。
- **人工最终决策**：初筛打分仅作为 HR 与面试官的提效辅助，录用与淘汰决策必须由人工复核。
- **扫描件 PDF 前置**：图片版简历建议先经 `dsh-ingest` 本地 OCR 提取文本后再批量入库。

## 兼容性

- **DeepSeek Harness**：`>=0.4.0-rc.1 <0.5.0-0`（已适配 `0.4.1-alpha.1` PTC 默认模式）
- **Node.js**：`^24.22.3 || >=26.13.1`
- **Peer Dependencies**：`@deepseek-ai/dsh-tools >=0.4.0-rc.1 <0.5.0-0`、`@deepseek-ai/cordis >=4.0.5 <5.0.0`

## FAQ

- **同一候选人改了文件名从两个渠道投递，会被当成两个人吗？**
  不会。只要手机号或邮箱一致，`cv_ingest_batch` 会自动按哈希归并并保留多渠道投递记录。
- **能直接把脱敏后的候选人对比发给业务主管吗？**
  可以。调用 `cv_blind_anonymize` 即可得到隐藏敏感 PII 的评审视图。
- **需要连接第三方招聘 SaaS 吗？**
  不需要，纯本地离线运行。

## 生态与互操作

可与 `dsh-ingest`（多格式 PDF/图片简历本地解析）、`dsh-avbrief`（面试录音本地转写）及 `dsh-mask`（PII 出站拦截）协同使用。

## 开发与许可证

```bash
pnpm install
pnpm run check
```

基于 Apache-2.0 许可证发布。

<!-- automd:footer -->
© PerryLink · Apache-2.0 · `dsh-cv-screen`
<!-- /automd:footer -->
