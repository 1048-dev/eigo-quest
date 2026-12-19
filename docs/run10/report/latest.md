# check:all レポート（さいごの 実行）

- 日時: 2026-12-19T14:24:49.160Z
- コミット: 61466a7 改善ループ 95: BACKLOG（のこりの 声 3,210 文・先生の 声の なおし 35 文・QA 75/75・かいわの 声 L27・L11（コミット前の 変更あり）
- コマンド: `npm run check:all -- --only e2e`
- けっか: **FAIL**（0 PASS / 1 FAIL / 0 SKIP）・ぜんぶで 33m12s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | E2E（本物の DB・Phase 4） | ❌ FAIL | worlds 39/40・checks 338 OK / 1 NG・1910s | 33m08s | 終了コード 1: ✖ [worlds] ワールド10（L280）（とちゅうで 止まった） |

## JS の 大きさ（First Load JS）

| ページ | First Load JS | 予算 |
|---|---|---|
| /map | 203 kB | 230 kB ✅ |
| /lesson/[lessonNo] | 230 kB | 230 kB ✅ |

## くわしい レポート

- 英語チェック: [english-lint.md](english-lint.md)
- アクセシビリティ: [a11y.md](a11y.md)
- 小1〜2 の 画面の 漢字: [kana-ui.md](kana-ui.md)
- ちがう ブラウザ（WebKit・Firefox）: [cross-browser.md](cross-browser.md)
- 内部リンク: [links.md](links.md)

ログ（ステップごと）は `.data/check-all/<name>.log`（git には 入れない）。
