# CV Screen 市场说明（中文）

## 一句话定位

`dsh-cv-screen`（Cordis ID：`perrylink-cv-screen`）是面向 **DeepSeek Harness（DSH 0.4.x）** 的纯本地简历批量初筛与面试追问插件，帮助 HR、猎头与用人部门主管在保护候选人隐私的前提下高效完成多渠道去重、JD 结构化打分、盲审脱敏与面试提纲准备。

## 核心能力

- **多渠道重复投递合并（`cv_ingest_batch`，R1 本地写入）**：按标准化手机号与邮箱哈希自动识别并合并 BOSS/猎聘/内推等渠道的重复简历。
- **JD 结构化评分表（`cv_parse_jd_rubric`，R0 只读）**：将岗位 JD 拆解为硬门槛（Must-Have）与加分项（Nice-to-Have）权重维度。
- **带原文证据锚点的打分（`cv_score_candidates`，R0 只读）**：每项技能与年限命中均绑定简历原文片段及行号，输出清晰淘汰原因与分项得分，杜绝 AI 幻觉。
- **一键盲审脱敏（`cv_blind_anonymize`，R0 只读）**：遮蔽姓名、联系方式、年龄、性别等敏感与偏见触发字段，兼顾隐私合规与公平招聘。
- **定制化面试追问（`cv_generate_questions`，R0 只读）**：围绕履历空窗、职责模糊点与 JD 缺口生成可落地的 STAR 面试追问清单。

## 为什么选择它

- **100% 本地离线、零 PII 上传**：`Plugin Local-Only` / `Egress: Unknown (Host-Managed)`，零原生依赖；建议开启盲审脱敏后再将摘要交由远端模型做深度追问。
- **合规反歧视与人工复核**：严禁将法定受保护属性作为淘汰条件，打分仅作辅助，录用与淘汰均由人工最终决策；图片版简历可先用 `dsh-ingest` 本地 OCR 提取文本。

## 安装与配置

```bash
dsh plugin --profile <name> add dsh-cv-screen
```

无需插件级配置键，安装后即可调用全部 5 个工具。

## 兼容性与许可

- **DSH 版本**：`>=0.4.0-rc.1 <0.5.0-0`（已适配 `0.4.1-alpha.1` 默认 PTC 模式）
- **Node.js 版本**：`^24.22.3 || >=26.13.1`
- **开源协议**：Apache-2.0（详见 [LICENSE](../LICENSE)）
