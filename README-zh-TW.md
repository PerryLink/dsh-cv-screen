# dsh-cv-screen

[简体中文](README.md) | [English](README-en.md) | **繁體中文** | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

面向 **DeepSeek Harness（DSH 0.4.x）** 的 100% 離線履歷批次初篩與面試追問外掛（Cordis ID：`perrylink-cv-screen`）。支援多管道重複投遞去重、依 JD 結構化評分表（Rubric）打分並錨定原文行號證據、一鍵盲審 PII 脫敏及客製化 STAR 面試追問生成。

## 安裝

```bash
dsh plugin --profile <name> add dsh-cv-screen
```

- **相容性**：DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（已適配 `0.4.1-alpha.1` 預設 PTC 模式），Node.js `^24.22.3 || >=26.13.1`，零原生相依。
- **掃描檔前置**：圖片版履歷可先透過 `dsh-ingest` 完成本地 OCR 提取後再批次入庫。

## 工具清單

本外掛為純工具型外掛（無獨立 Web UI），提供 5 個本地工具：

| 工具名稱 | 風險等級 | 功能說明 |
| --- | --- | --- |
| `cv_ingest_batch` | R1 本地寫入 | 批次匯入本地履歷文本，依標準化手機/信箱雜湊合併多管道重複投遞。 |
| `cv_parse_jd_rubric` | R0 唯讀 | 將職缺 JD 拆解為硬門檻與加分項權重評分維度。 |
| `cv_score_candidates` | R0 唯讀 | 依 Rubric 對候選人結構化打分，輸出淘汰原因與綁定原文行號的證據錨點。 |
| `cv_blind_anonymize` | R0 唯讀 | 一鍵產生盲審脫敏視圖，遮蔽姓名、聯絡方式、年齡與性別等敏感欄位。 |
| `cv_generate_questions` | R0 唯讀 | 依據履歷缺口與職缺重點產出客製化 STAR 面試追問清單。 |

## 典型用法

1. **批次入庫與盲審脫敏**：先呼叫 `cv_ingest_batch` 去重，再以 `cv_blind_anonymize` 產出盲審視圖。
2. **JD 拆解與證據打分**：呼叫 `cv_parse_jd_rubric` 與 `cv_score_candidates` 取得結構化排名與原文證據。
3. **面試追問準備**：針對入圍候選人呼叫 `cv_generate_questions` 產出客製化面試提綱。

## 設定

本外掛無需額外設定鍵，安裝啟用後即可直接使用全部 5 個工具。

## 安全與隱私

- **網路外發策略**：`Plugin Local-Only` / `Egress: Unknown (Host-Managed)`。解析、去重、脫敏與評分均於本機離線執行；建議先脫敏再交由遠端模型做深度追問。
- **合規與人工決策邊界**：嚴禁將法定受保護屬性作為淘汰條件；評分僅供輔助，錄用與否須由人工最終複核。

## 更多文件與授權

- 中文市場說明：[docs/MARKET-zh.md](docs/MARKET-zh.md)
- 英文市場說明：[docs/MARKET-en.md](docs/MARKET-en.md)
- 實拍截圖分鏡計畫：[docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- 開源授權：Apache-2.0（詳見 [LICENSE](LICENSE)）
