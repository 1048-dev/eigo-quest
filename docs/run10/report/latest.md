# check:all レポート（さいごの 実行）

- 日時: 2026-12-31T20:03:08.440Z
- コミット: bf14998a 改善ループ 260: 先生の 声の さいごに よむ 黒板の 文が 字幕に ない 2 区切り（L122 s20・L1151 s8）・subtit（コミット前の 変更あり）
- コマンド: `npm run check:all -- --only xbrowser`
- けっか: **PASS**（1 PASS / 0 FAIL / 0 SKIP）・ぜんぶで 14m27s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | ちがう ブラウザ（WebKit・Firefox） | ✅ PASS | 14 scenarios・fail 0（webkit,firefox） | 14m23s |  |

## JS の 大きさ（First Load JS）

| ページ | First Load JS | 予算 |
|---|---|---|
| /map | 215 kB | 230 kB ✅ |
| /lesson/[lessonNo] | 230 kB | 230 kB ✅ |

## くわしい レポート

- 英語チェック: [english-lint.md](english-lint.md)
- アクセシビリティ: [a11y.md](a11y.md)
- 小1〜2 の 画面の 漢字: [kana-ui.md](kana-ui.md)
- ちがう ブラウザ（WebKit・Firefox）: [cross-browser.md](cross-browser.md)
- 内部リンク: [links.md](links.md)

ログ（ステップごと）は `.data/check-all/<name>.log`（git には 入れない）。
