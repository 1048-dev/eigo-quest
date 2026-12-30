# check:all レポート（さいごの 実行）

- 日時: 2026-12-30T05:19:58.619Z
- コミット: 611564a4 改善ループ 243: BACKLOG（じぶんの こたえの マイク 6 か所・silent ～ の めあて・のこりの マイクを たしかめた）（コミット前の 変更あり）
- コマンド: `npm run check:all -- --skip tsc,vitest`
- けっか: **FAIL**（11 PASS / 1 FAIL / 0 SKIP）・ぜんぶで 76m31s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | english:lint（ぜんぶ） | ✅ PASS | 199828 strings / 1761 units・error 0 warn 533 info 715 | 20s |  |
| 2 | next build | ✅ PASS | 102 routes | 7m31s |  |
| 3 | データの 確認（Phase 2） | ✅ PASS | レッスン 1,200・テスト 2,719・問題 442,929・おはなし 100・力だめし 5・問題の ある データ 0 | 3m09s |  |
| 4 | 絵文字（Unicode 14+・おなじ 絵・文字・絵にできない ことば） | ✅ PASS | レッスン 1,200・ことばとうごき 9,614・テスト 2,719・問題 256,020・絵を えらぶ 問題 35,188・としょかんと力だめし 144・ファイル 516・問題 0 | 3m09s |  |
| 5 | 画面の 描画（Phase 3） | ✅ PASS | レッスン 1,200・テスト 3,035・おはなし 100・力だめし 5・描画 380,879・問題 0 | 3m42s |  |
| 6 | DB 停止の スモーク | ✅ PASS | 125 OK / 0 NG | 6m58s |  |
| 7 | E2E（本物の DB・Phase 4） | ❌ FAIL | worlds 40/40・checks 343 OK / 1 NG・1896s | 34m31s | 終了コード 1: レポート: docs\run10\report\e2e.md・失敗の スクリーンショット 1 まい（docs\run10\report\e2e-failures） |
| 8 | アクセシビリティ（axe） | ✅ PASS | 29 pages・critical/serious 0・moderate/minor 0 | 1m46s |  |
| 9 | 小1〜2 の 画面に 漢字が ない（run20 D） | ✅ PASS | 55 screens・kanji 0・errors 0・kanji-kids ok | 3m14s |  |
| 10 | ちがう ブラウザ（WebKit・Firefox） | ✅ PASS | 14 scenarios・fail 0（webkit,firefox） | 9m16s |  |
| 11 | 内部リンク | ✅ PASS | 4151 URLs（画面 32）・broken 0・crawl errors 0 | 2m48s |  |
| 12 | JS の 大きさ（/map・/lesson ≤ 230 kB） | ✅ PASS | /map 211/230 kB・/lesson/[lessonNo] 230/230 kB | 2s |  |

## JS の 大きさ（First Load JS）

| ページ | First Load JS | 予算 |
|---|---|---|
| /map | 211 kB | 230 kB ✅ |
| /lesson/[lessonNo] | 230 kB | 230 kB ✅ |

## くわしい レポート

- 英語チェック: [english-lint.md](english-lint.md)
- アクセシビリティ: [a11y.md](a11y.md)
- 小1〜2 の 画面の 漢字: [kana-ui.md](kana-ui.md)
- ちがう ブラウザ（WebKit・Firefox）: [cross-browser.md](cross-browser.md)
- 内部リンク: [links.md](links.md)

ログ（ステップごと）は `.data/check-all/<name>.log`（git には 入れない）。
