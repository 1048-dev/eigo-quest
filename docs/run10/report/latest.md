# check:all レポート（さいごの 実行）

- 日時: 2026-12-20T08:50:17.316Z
- コミット: c0d9d00 改善ループ 101: QA の やりなおし 8/8（ブラウザ 1）・BACKLOG（コミット前の 変更あり）
- コマンド: `npm run check:all`
- けっか: **FAIL**（11 PASS / 3 FAIL / 0 SKIP）・ぜんぶで 116m32s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | english:lint（ぜんぶ） | ❌ FAIL | 198475 strings / 1747 units・error 1 warn 523 info 713 | 32s | 終了コード 1: ✗ L0137 teacher.segments[8].say: [spelling] "lunch time" (house style (one spelling)) → lunchtime |
| 2 | tsc | ✅ PASS | 0 errors | 39s |  |
| 3 | vitest | ❌ FAIL | 3 failed \| 4067 passed / 4070 tests（216 files） | 6m47s | 終了コード 1: Tests  3 failed \| 4067 passed (4070) |
| 4 | next build | ✅ PASS | 102 routes | 11m42s |  |
| 5 | データの 確認（Phase 2） | ✅ PASS | レッスン 1,200・テスト 2,719・問題 442,929・おはなし 100・力だめし 5・問題の ある データ 0 | 5m33s |  |
| 6 | 絵文字（Unicode 14+・おなじ 絵・文字・絵にできない ことば） | ✅ PASS | レッスン 1,200・ことばとうごき 9,614・テスト 2,719・問題 256,020・絵を えらぶ 問題 35,196・としょかんと力だめし 144・ファイル 496・問題 0 | 5m34s |  |
| 7 | 画面の 描画（Phase 3） | ✅ PASS | レッスン 1,200・テスト 3,035・おはなし 100・力だめし 5・描画 381,165・問題 0 | 5m51s |  |
| 8 | DB 停止の スモーク | ✅ PASS | 125 OK / 0 NG | 9m48s |  |
| 9 | E2E（本物の DB・Phase 4） | ❌ FAIL | worlds 38/40・checks 313 OK / 10 NG・2370s | 43m25s | 終了コード 1: レポート: docs\run10\report\e2e.md・失敗の スクリーンショット 7 まい（docs\run10\report\e2e-failures） |
| 10 | アクセシビリティ（axe） | ✅ PASS | 29 pages・critical/serious 0・moderate/minor 0 | 2m03s |  |
| 11 | 小1〜2 の 画面に 漢字が ない（run20 D） | ✅ PASS | 45 screens・kanji 0・errors 0・L500 ok | 2m33s |  |
| 12 | ちがう ブラウザ（WebKit・Firefox） | ✅ PASS | 14 scenarios・fail 0（webkit,firefox） | 18m33s |  |
| 13 | 内部リンク | ✅ PASS | 4247 URLs（画面 32）・broken 0・crawl errors 0 | 3m24s |  |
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
