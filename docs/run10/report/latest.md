# check:all レポート（さいごの 実行）

- 日時: 2026-12-20T06:18:41.703Z
- コミット: 3b422d2 改善ループ 100: check:all 1回め 13/14（E2E 10 NG は PC の あき メモリ 205 MB・おくれ 10分 の （コミット前の 変更あり）
- コマンド: `npm run check:all -- --only e2e`
- けっか: **PASS**（1 PASS / 0 FAIL / 0 SKIP）・ぜんぶで 44m39s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | E2E（本物の DB・Phase 4） | ✅ PASS | worlds 40/40・checks 345 OK / 0 NG・2543s | 44m33s |  |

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
