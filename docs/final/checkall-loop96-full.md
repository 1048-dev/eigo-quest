# check:all レポート（さいごの 実行）

- 日時: 2026-12-19T16:40:41.332Z
- コミット: eb2f6a1 改善ループ 96: L324 は could の レッスンなので しつもんを もどす・L308／L390 の 英語だけの 文に かなを 入れない（コミット前の 変更あり）
- コマンド: `npm run check:all`
- けっか: **FAIL**（12 PASS / 2 FAIL / 0 SKIP）・ぜんぶで 84m27s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | english:lint（ぜんぶ） | ✅ PASS | 198475 strings / 1747 units・error 0 warn 523 info 713 | 23s |  |
| 2 | tsc | ✅ PASS | 0 errors | 26s |  |
| 3 | vitest | ❌ FAIL | 4 failed \| 3844 passed / 3848 tests（211 files） | 4m02s | 終了コード 1: Tests  4 failed \| 3844 passed (3848) |
| 4 | next build | ✅ PASS | 102 routes | 8m14s |  |
| 5 | データの 確認（Phase 2） | ❌ FAIL | レッスン 1,200・テスト 2,719・問題 442,929・おはなし 100・力だめし 5・問題の ある データ 3 | 3m07s | 終了コード 1: ✗ かいわの 台本エンジン（AI なし）: 3 |
| 6 | 絵文字（Unicode 14+・おなじ 絵・文字・絵にできない ことば） | ✅ PASS | レッスン 1,200・ことばとうごき 9,614・テスト 2,719・問題 256,020・絵を えらぶ 問題 35,196・としょかんと力だめし 144・ファイル 496・問題 0 | 3m01s |  |
| 7 | 画面の 描画（Phase 3） | ✅ PASS | レッスン 1,200・テスト 3,035・おはなし 100・力だめし 5・描画 381,169・問題 0 | 2m51s |  |
| 8 | DB 停止の スモーク | ✅ PASS | 125 OK / 0 NG | 6m32s |  |
| 9 | E2E（本物の DB・Phase 4） | ✅ PASS | worlds 40/40・checks 345 OK / 0 NG・1927s | 33m29s |  |
| 10 | アクセシビリティ（axe） | ✅ PASS | 29 pages・critical/serious 0・moderate/minor 0 | 1m55s |  |
| 11 | 小1〜2 の 画面に 漢字が ない（run20 D） | ✅ PASS | 45 screens・kanji 0・errors 0・L500 ok | 2m24s |  |
| 12 | ちがう ブラウザ（WebKit・Firefox） | ✅ PASS | 14 scenarios・fail 0（webkit,firefox） | 15m12s |  |
| 13 | 内部リンク | ✅ PASS | 4247 URLs（画面 32）・broken 0・crawl errors 0 | 2m43s |  |
| 14 | JS の 大きさ（/map・/lesson ≤ 230 kB） | ✅ PASS | /map 203/230 kB・/lesson/[lessonNo] 230/230 kB | 2s |  |

## JS の 大きさ（First Load JS）

| ページ | First Load JS | 予算 |
|---|---|---|
| /map | 203 kB | 230 kB ✅ |
| /lesson/[lessonNo] | 230 kB | 230 kB ✅ |

## くわしい レポート

- 英語チェック: [english-lint.md](english-lint.md)
- アクセシビリティ: [a11y.md](a11y.md)
- 小1〜2 の 画面の 漢字: [kana-ui.md](kana-ui.md)
- ちがう ブラウザ（WebKit・Firefox）: [cross-browser.md](cross-browser.md)
- 内部リンク: [links.md](links.md)

ログ（ステップごと）は `.data/check-all/<name>.log`（git には 入れない）。
