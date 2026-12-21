# check:all レポート（さいごの 実行）

- 日時: 2026-12-21T02:28:35.176Z
- コミット: 53db9fc 改善ループ 119: クイズの ⭕／❌ の 文に data-quiz-flash → E2E・prod-verify の ロボットが また 数え（コミット前の 変更あり）
- コマンド: `npm run check:all -- --only a11y,kana-ui,xbrowser,links,bundle`
- けっか: **FAIL**（4 PASS / 1 FAIL / 0 SKIP）・ぜんぶで 23m54s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | アクセシビリティ（axe） | ✅ PASS | 29 pages・critical/serious 0・moderate/minor 0 | 5m19s |  |
| 2 | 小1〜2 の 画面に 漢字が ない（run20 D） | ✅ PASS | 45 screens・kanji 0・errors 0・L500 ok | 2m31s |  |
| 3 | ちがう ブラウザ（WebKit・Firefox） | ✅ PASS | 14 scenarios・fail 0（webkit,firefox） | 12m47s |  |
| 4 | 内部リンク | ✅ PASS | 4242 URLs（画面 32）・broken 0・crawl errors 0 | 3m04s |  |
| 5 | JS の 大きさ（/map・/lesson ≤ 230 kB） | ❌ FAIL | /map 204/230 kB・/lesson/[lessonNo] 235/230 kB | 3s | 終了コード 1: ✖ /lesson/[lessonNo]: 235 kB / 予算 230 kB |

## JS の 大きさ（First Load JS）

| ページ | First Load JS | 予算 |
|---|---|---|
| /map | 204 kB | 230 kB ✅ |
| /lesson/[lessonNo] | 235 kB | 230 kB ❌ |

## くわしい レポート

- 英語チェック: [english-lint.md](english-lint.md)
- アクセシビリティ: [a11y.md](a11y.md)
- 小1〜2 の 画面の 漢字: [kana-ui.md](kana-ui.md)
- ちがう ブラウザ（WebKit・Firefox）: [cross-browser.md](cross-browser.md)
- 内部リンク: [links.md](links.md)

ログ（ステップごと）は `.data/check-all/<name>.log`（git には 入れない）。
