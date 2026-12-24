# check:all レポート（さいごの 実行）

- 日時: 2026-12-24T08:17:05.560Z
- コミット: f33b1f03 改善ループ 213: E2E ロボットが カードの「つぎへ」・TPR の「できた！」を 2どおし ガード（350ms・ループ 130）より ゆ（コミット前の 変更あり）
- コマンド: `npm run check:all -- --only english-lint,smoke-offline,e2e`
- けっか: **FAIL**（2 PASS / 1 FAIL / 0 SKIP）・ぜんぶで 53m57s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | english:lint（ぜんぶ） | ✅ PASS | 199812 strings / 1761 units・error 0 warn 531 info 715 | 25s |  |
| 2 | DB 停止の スモーク | ✅ PASS | 125 OK / 0 NG | 7m05s |  |
| 3 | E2E（本物の DB・Phase 4） | ❌ FAIL | worlds 39/40・checks 330 OK / 5 NG・2591s | 46m15s | 終了コード 1: ✖ [parent] 退会（とちゅうで 止まった） |

## JS の 大きさ（First Load JS）

| ページ | First Load JS | 予算 |
|---|---|---|
| /map | 210 kB | 230 kB ✅ |
| /lesson/[lessonNo] | 228 kB | 230 kB ✅ |

## くわしい レポート

- 英語チェック: [english-lint.md](english-lint.md)
- アクセシビリティ: [a11y.md](a11y.md)
- 小1〜2 の 画面の 漢字: [kana-ui.md](kana-ui.md)
- ちがう ブラウザ（WebKit・Firefox）: [cross-browser.md](cross-browser.md)
- 内部リンク: [links.md](links.md)

ログ（ステップごと）は `.data/check-all/<name>.log`（git には 入れない）。
