# check:all レポート（さいごの 実行）

- 日時: 2026-12-19T09:06:52.901Z
- コミット: 625ade6 改善ループ 93: tests/line-monthly.test.ts を あたらしい きまりに（L1 の 子は WRITING を にがてに（コミット前の 変更あり）
- コマンド: `npm run check:all -- --only tsc,vitest`
- けっか: **PASS**（2 PASS / 0 FAIL / 0 SKIP）・ぜんぶで 4m31s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | tsc | ✅ PASS | 0 errors | 23s |  |
| 2 | vitest | ✅ PASS | 3818 passed / 3818 tests（209 files） | 4m04s |  |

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
