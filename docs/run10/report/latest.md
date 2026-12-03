# check:all レポート（さいごの 実行）

- 日時: 2026-12-03T13:48:37.445Z
- コミット: 577b61a run19: instructions（コミット前の 変更あり）
- コマンド: `npm run check:all -- --only e2e`
- けっか: **PASS**（1 PASS / 0 FAIL / 0 SKIP）・ぜんぶで 22m36s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | E2E（本物の DB・Phase 4） | ✅ PASS | worlds 40/40・checks 341 OK / 0 NG・1282s | 22m35s |  |

## JS の 大きさ（First Load JS）

| ページ | First Load JS | 予算 |
|---|---|---|
| /map | 202 kB | 230 kB ✅ |
| /lesson/[lessonNo] | 219 kB | 230 kB ✅ |

## くわしい レポート

- 英語チェック: [english-lint.md](english-lint.md)
- アクセシビリティ: [a11y.md](a11y.md)
- 内部リンク: [links.md](links.md)

ログ（ステップごと）は `.data/check-all/<name>.log`（git には 入れない）。
