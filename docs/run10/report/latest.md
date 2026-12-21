# check:all レポート（さいごの 実行）

- 日時: 2026-12-21T14:35:10.118Z
- コミット: 0ec806b 改善ループ 123: 数の シール・先週との くらべ・文の 問題の ことば・まとめの 絵・3/4年に むずかしい ことば（10 こ）
- コマンド: `npm run check:all -- --only tsc,build,bundle`
- けっか: **PASS**（3 PASS / 0 FAIL / 0 SKIP）・ぜんぶで 11m53s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | tsc | ✅ PASS | 0 errors | 1m55s |  |
| 2 | next build | ✅ PASS | 102 routes | 9m50s |  |
| 3 | JS の 大きさ（/map・/lesson ≤ 230 kB） | ✅ PASS | /map 204/230 kB・/lesson/[lessonNo] 218/230 kB | 5s |  |

## JS の 大きさ（First Load JS）

| ページ | First Load JS | 予算 |
|---|---|---|
| /map | 204 kB | 230 kB ✅ |
| /lesson/[lessonNo] | 218 kB | 230 kB ✅ |

## くわしい レポート

- 英語チェック: [english-lint.md](english-lint.md)
- アクセシビリティ: [a11y.md](a11y.md)
- 小1〜2 の 画面の 漢字: [kana-ui.md](kana-ui.md)
- ちがう ブラウザ（WebKit・Firefox）: [cross-browser.md](cross-browser.md)
- 内部リンク: [links.md](links.md)

ログ（ステップごと）は `.data/check-all/<name>.log`（git には 入れない）。
