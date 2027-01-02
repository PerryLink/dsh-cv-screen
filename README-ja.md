# dsh-cv-screen

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | **日本語** | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

**DeepSeek Harness（DSH 0.4.x）** 向けの完全オフライン履歴書一括スクリーニング＆面接質問生成プラグイン（Cordis ID: `perrylink-cv-screen`）。複数チャネルの重複応募統合、行番号根拠付き JD ルーブリック採点、ワンクリック匿名化（ブラインド審査）、候補者別 STAR 面接質問生成を提供します。

## インストール

```bash
dsh plugin --profile <name> add dsh-cv-screen
```

- **互換性**：DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（`0.4.1-alpha.1` デフォルト PTC モード対応）、Node.js `^24.22.3 || >=26.13.1`、ネイティブ依存なし。
- **スキャン PDF 連携**：画像ベースの履歴書は `dsh-ingest` でローカル OCR 抽出してから取り込んでください。

## ツール一覧

独立した Web UI を持たないツール専用プラグインで、5 つのローカルツールを登録します。

| ツール名 | リスクレベル | 機能概要 |
| --- | --- | --- |
| `cv_ingest_batch` | R1 ローカル書込 | 履歴書を一括取込し、正規化電話番号・メールハッシュで重複応募を統合。 |
| `cv_parse_jd_rubric` | R0 読取専用 | 求人票（JD）を必須要件と歓迎スキルの重み付き評価軸へ分解。 |
| `cv_score_candidates` | R0 読取専用 | ルーブリックに基づき採点し、不採用理由と原文行番号アンカーを出力。 |
| `cv_blind_anonymize` | R0 読取専用 | 氏名・連絡先・年齢・性別等をマスクしたブラインド審査ビューを生成。 |
| `cv_generate_questions` | R0 読取専用 | 経歴ギャップや求人重点に基づく候補者別 STAR 面接質問を作成。 |

## 主な使い方

1. **一括取込と匿名化**：`cv_ingest_batch` で重複除去し、`cv_blind_anonymize` で匿名ビューを生成します。
2. **根拠付き採点**：`cv_parse_jd_rubric` と `cv_score_candidates` で根拠行付きの順位表を出力します。
3. **面接準備**：通過候補者に対し `cv_generate_questions` で個別質問リストを作成します。

## 設定

プラグイン固有の設定キーは不要です。インストール後すぐに 5 つのツールを利用できます。

## セキュリティとプライバシー

- **通信ポリシー**：`Plugin Local-Only` / `Egress: Unknown (Host-Managed)`。解析・重複除去・匿名化・採点はすべてローカルで完結します。外部モデル連携前に匿名化を推奨します。
- **公正採用と人的判断**：法的保護属性を除外条件に使用せず、採点結果は補助情報として必ず人間が最終判断を行ってください。

## ドキュメントとライセンス

- 中国語マーケット説明：[docs/MARKET-zh.md](docs/MARKET-zh.md)
- 英語マーケット説明：[docs/MARKET-en.md](docs/MARKET-en.md)
- スクリーンショット計画：[docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- ライセンス：Apache-2.0（詳細は [LICENSE](LICENSE) を参照）
