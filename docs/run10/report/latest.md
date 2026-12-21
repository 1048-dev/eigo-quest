# check:all レポート（さいごの 実行）

- 日時: 2026-12-21T12:39:12.610Z
- コミット: 764de3e 改善ループ 122: PDF の 1ページの 確認を みじかい 見出しに あわせる・check の きろく（コミット前の 変更あり）
- コマンド: `npm run check:all -- --only smoke-offline,e2e,a11y,kana-ui,xbrowser,links`
- けっか: **PASS**（6 PASS / 0 FAIL / 0 SKIP）・ぜんぶで 68m19s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | DB 停止の スモーク | ✅ PASS | 125 OK / 0 NG | 6m42s |  |
| 2 | E2E（本物の DB・Phase 4） | ✅ PASS | worlds 40/40・checks 345 OK / 0 NG・2115s | 38m35s |  |
| 3 | アクセシビリティ（axe） | ✅ PASS | 29 pages・critical/serious 0・moderate/minor 0 | 1m54s |  |
| 4 | 小1〜2 の 画面に 漢字が ない（run20 D） | ✅ PASS | 45 screens・kanji 0・errors 0・L500 ok | 2m25s |  |
| 5 | ちがう ブラウザ（WebKit・Firefox） | ✅ PASS | 14 scenarios・fail 0（webkit,firefox） | 15m44s |  |
| 6 | 内部リンク | ✅ PASS | 4242 URLs（画面 32）・broken 0・crawl errors 0 | 2m52s |  |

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
