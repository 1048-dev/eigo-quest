# check:all レポート（さいごの 実行）

- 日時: 2026-12-21T14:25:12.323Z
- コミット: 7bf534d 改善ループ 122: 本番に デプロイ（verify:prod 75/75・QA 72/72）・PROGRESS・MORNING（コミット前の 変更あり）
- コマンド: `npm run check:all -- --only english-lint`
- けっか: **PASS**（1 PASS / 0 FAIL / 0 SKIP）・ぜんぶで 28s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | english:lint（ぜんぶ） | ✅ PASS | 198639 strings / 1756 units・error 0 warn 527 info 713 | 24s |  |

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
