# check:all レポート（さいごの 実行）

- 日時: 2026-12-14T07:35:54.641Z
- コミット: 087a458 改善ループ 18: check:all（フル・embedded-postgres）1回め 13/14（E2E 338/1: W5 L125 の （コミット前の 変更あり）
- コマンド: `npm run check:all -- --only e2e`
- けっか: **PASS**（1 PASS / 0 FAIL / 0 SKIP）・ぜんぶで 34m13s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | E2E（本物の DB・Phase 4） | ✅ PASS | worlds 40/40・checks 345 OK / 0 NG・1954s | 34m09s |  |

## JS の 大きさ（First Load JS）

| ページ | First Load JS | 予算 |
|---|---|---|
| /map | 199 kB | 230 kB ✅ |
| /lesson/[lessonNo] | 225 kB | 230 kB ✅ |

## くわしい レポート

- 英語チェック: [english-lint.md](english-lint.md)
- アクセシビリティ: [a11y.md](a11y.md)
- 小1〜2 の 画面の 漢字: [kana-ui.md](kana-ui.md)
- ちがう ブラウザ（WebKit・Firefox）: [cross-browser.md](cross-browser.md)
- 内部リンク: [links.md](links.md)

ログ（ステップごと）は `.data/check-all/<name>.log`（git には 入れない）。
