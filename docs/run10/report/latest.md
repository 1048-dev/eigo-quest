# check:all レポート（さいごの 実行）

- 日時: 2026-12-21T15:45:45.915Z
- コミット: 9ce783c 改善ループ 123: QA 75/75・まえ／あと の 絵・BACKLOG（コミット前の 変更あり）
- コマンド: `npm run check:all -- --only render,smoke-offline,e2e,a11y,kana-ui,xbrowser,links`
- けっか: **FAIL**（6 PASS / 1 FAIL / 0 SKIP）・ぜんぶで 73m56s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | 画面の 描画（Phase 3） | ✅ PASS | レッスン 1,200・テスト 3,035・おはなし 100・力だめし 5・描画 381,166・問題 0 | 3m52s |  |
| 2 | DB 停止の スモーク | ✅ PASS | 125 OK / 0 NG | 6m50s |  |
| 3 | E2E（本物の DB・Phase 4） | ❌ FAIL | worlds 39/40・checks 344 OK / 1 NG・2237s | 40m22s | 終了コード 1: レポート: docs\run10\report\e2e.md・失敗の スクリーンショット 1 まい（docs\run10\report\e2e-failures） |
| 4 | アクセシビリティ（axe） | ✅ PASS | 29 pages・critical/serious 0・moderate/minor 0 | 2m00s |  |
| 5 | 小1〜2 の 画面に 漢字が ない（run20 D） | ✅ PASS | 45 screens・kanji 0・errors 0・L500 ok | 2m28s |  |
| 6 | ちがう ブラウザ（WebKit・Firefox） | ✅ PASS | 14 scenarios・fail 0（webkit,firefox） | 15m27s |  |
| 7 | 内部リンク | ✅ PASS | 4241 URLs（画面 32）・broken 0・crawl errors 0 | 2m52s |  |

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
