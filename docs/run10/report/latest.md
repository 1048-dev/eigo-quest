# check:all レポート（さいごの 実行）

- 日時: 2026-12-21T04:07:09.483Z
- コミット: 8d633bc final: 12-improve-119 (auto-save)（コミット前の 変更あり）
- コマンド: `npm run check:all -- --only tsc,build,bundle`
- けっか: **PASS**（3 PASS / 0 FAIL / 0 SKIP）・ぜんぶで 9m38s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | tsc | ✅ PASS | 0 errors | 26s |  |
| 2 | next build | ✅ PASS | 102 routes | 9m04s |  |
| 3 | JS の 大きさ（/map・/lesson ≤ 230 kB） | ✅ PASS | /map 204/230 kB・/lesson/[lessonNo] 217/230 kB | 4s |  |

## JS の 大きさ（First Load JS）

| ページ | First Load JS | 予算 |
|---|---|---|
| /map | 204 kB | 230 kB ✅ |
| /lesson/[lessonNo] | 217 kB | 230 kB ✅ |

## くわしい レポート

- 英語チェック: [english-lint.md](english-lint.md)
- アクセシビリティ: [a11y.md](a11y.md)
- 小1〜2 の 画面の 漢字: [kana-ui.md](kana-ui.md)
- ちがう ブラウザ（WebKit・Firefox）: [cross-browser.md](cross-browser.md)
- 内部リンク: [links.md](links.md)

ログ（ステップごと）は `.data/check-all/<name>.log`（git には 入れない）。
