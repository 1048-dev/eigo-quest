# check:all レポート（さいごの 実行）

- 日時: 2026-12-17T11:08:59.325Z
- コミット: eea8e80 改善ループ 39: 手元の ビルドは 字の ファイル（Google Fonts）を とれなかった とき まって やりなおす・本番の 確認 loo（コミット前の 変更あり）
- コマンド: `npm run check:all`
- けっか: **FAIL**（13 PASS / 1 FAIL / 0 SKIP）・ぜんぶで 88m55s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | english:lint（ぜんぶ） | ✅ PASS | 198385 strings / 1743 units・error 0 warn 523 info 713 | 21s |  |
| 2 | tsc | ✅ PASS | 0 errors | 20s |  |
| 3 | vitest | ✅ PASS | 3514 passed / 3514 tests（160 files） | 4m05s |  |
| 4 | next build | ✅ PASS | 102 routes | 8m35s |  |
| 5 | データの 確認（Phase 2） | ✅ PASS | レッスン 1,200・テスト 2,719・問題 442,929・おはなし 100・力だめし 5・問題の ある データ 0 | 3m38s |  |
| 6 | 絵文字（Unicode 14+・おなじ 絵・文字・絵にできない ことば） | ✅ PASS | レッスン 1,200・ことばとうごき 9,614・テスト 2,719・問題 256,020・絵を えらぶ 問題 34,061・としょかんと力だめし 144・ファイル 492・問題 0 | 3m23s |  |
| 7 | 画面の 描画（Phase 3） | ✅ PASS | レッスン 1,200・テスト 3,035・おはなし 100・力だめし 5・描画 381,171・問題 0 | 3m06s |  |
| 8 | DB 停止の スモーク | ✅ PASS | 125 OK / 0 NG | 6m45s |  |
| 9 | E2E（本物の DB・Phase 4） | ❌ FAIL | worlds 40/40・checks 344 OK / 1 NG・2146s | 37m07s | 終了コード 1: レポート: docs\run10\report\e2e.md・失敗の スクリーンショット 1 まい（docs\run10\report\e2e-failures） |
| 10 | アクセシビリティ（axe） | ✅ PASS | 29 pages・critical/serious 0・moderate/minor 0 | 2m03s |  |
| 11 | 小1〜2 の 画面に 漢字が ない（run20 D） | ✅ PASS | 45 screens・kanji 0・errors 0・L500 ok | 2m27s |  |
| 12 | ちがう ブラウザ（WebKit・Firefox） | ✅ PASS | 14 scenarios・fail 0（webkit,firefox） | 13m28s |  |
| 13 | 内部リンク | ✅ PASS | 4247 URLs（画面 32）・broken 0・crawl errors 0 | 3m31s |  |
| 14 | JS の 大きさ（/map・/lesson ≤ 230 kB） | ✅ PASS | /map 202/230 kB・/lesson/[lessonNo] 227/230 kB | 4s |  |

## JS の 大きさ（First Load JS）

| ページ | First Load JS | 予算 |
|---|---|---|
| /map | 202 kB | 230 kB ✅ |
| /lesson/[lessonNo] | 227 kB | 230 kB ✅ |

## くわしい レポート

- 英語チェック: [english-lint.md](english-lint.md)
- アクセシビリティ: [a11y.md](a11y.md)
- 小1〜2 の 画面の 漢字: [kana-ui.md](kana-ui.md)
- ちがう ブラウザ（WebKit・Firefox）: [cross-browser.md](cross-browser.md)
- 内部リンク: [links.md](links.md)

ログ（ステップごと）は `.data/check-all/<name>.log`（git には 入れない）。
