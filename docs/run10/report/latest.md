# check:all レポート（さいごの 実行）

- 日時: 2026-12-21T11:40:46.200Z
- コミット: e463e07 改善ループ 122: 保護者ページの ならったこと（物語の 文 → 題名・3つ だけ）・ひとことの 日本語・エマ先生の ヒントを しまう・としょ（コミット前の 変更あり）
- コマンド: `npm run check:all -- --only english-lint,tsc,build,bundle`
- けっか: **PASS**（4 PASS / 0 FAIL / 0 SKIP）・ぜんぶで 11m10s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | english:lint（ぜんぶ） | ✅ PASS | 198632 strings / 1756 units・error 0 warn 527 info 713 | 23s |  |
| 2 | tsc | ✅ PASS | 0 errors | 38s |  |
| 3 | next build | ✅ PASS | 102 routes | 9m58s |  |
| 4 | JS の 大きさ（/map・/lesson ≤ 230 kB） | ✅ PASS | /map 204/230 kB・/lesson/[lessonNo] 217/230 kB | 5s |  |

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
