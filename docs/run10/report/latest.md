# check:all レポート（さいごの 実行）

- 日時: 2026-12-21T06:10:17.131Z
- コミット: db6a9c8 改善ループ 120: エマ先生の うごきを はじめて ブラウザで 見て なおした（よめて いない 絵で エマ先生が きえる・クイズの ❌ の せ（コミット前の 変更あり）
- コマンド: `npm run check:all -- --only links,bundle`
- けっか: **PASS**（2 PASS / 0 FAIL / 0 SKIP）・ぜんぶで 7m59s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | 内部リンク | ✅ PASS | 4242 URLs（画面 32）・broken 0・crawl errors 0 | 7m49s |  |
| 2 | JS の 大きさ（/map・/lesson ≤ 230 kB） | ✅ PASS | /map 204/230 kB・/lesson/[lessonNo] 217/230 kB | 3s |  |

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
