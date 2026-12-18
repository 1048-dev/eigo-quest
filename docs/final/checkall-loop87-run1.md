# check:all レポート（さいごの 実行）

- 日時: 2026-12-18T14:40:21.634Z
- コミット: 2005e0e 改善ループ 87: 320px の 画面の 道具（アリーナの「アンブラ・ドラゴン」1行・解約の LINE の 行・4年の ひっきの 入力欄。ぜん（コミット前の 変更あり）
- コマンド: `npm run check:all`
- けっか: **FAIL**（13 PASS / 1 FAIL / 0 SKIP）・ぜんぶで 88m16s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | english:lint（ぜんぶ） | ✅ PASS | 198474 strings / 1746 units・error 0 warn 523 info 713 | 27s |  |
| 2 | tsc | ✅ PASS | 0 errors | 33s |  |
| 3 | vitest | ❌ FAIL | 3798 passed / 3798 tests（204 files） | 6m15s | 終了コード 1: Errors  2 errors |
| 4 | next build | ✅ PASS | 102 routes | 8m38s |  |
| 5 | データの 確認（Phase 2） | ✅ PASS | レッスン 1,200・テスト 2,719・問題 442,929・おはなし 100・力だめし 5・問題の ある データ 0 | 3m33s |  |
| 6 | 絵文字（Unicode 14+・おなじ 絵・文字・絵にできない ことば） | ✅ PASS | レッスン 1,200・ことばとうごき 9,614・テスト 2,719・問題 256,020・絵を えらぶ 問題 35,196・としょかんと力だめし 144・ファイル 495・問題 0 | 3m36s |  |
| 7 | 画面の 描画（Phase 3） | ✅ PASS | レッスン 1,200・テスト 3,035・おはなし 100・力だめし 5・描画 381,169・問題 0 | 3m10s |  |
| 8 | DB 停止の スモーク | ✅ PASS | 125 OK / 0 NG | 6m36s |  |
| 9 | E2E（本物の DB・Phase 4） | ✅ PASS | worlds 40/40・checks 345 OK / 0 NG・1884s | 32m57s |  |
| 10 | アクセシビリティ（axe） | ✅ PASS | 29 pages・critical/serious 0・moderate/minor 0 | 1m50s |  |
| 11 | 小1〜2 の 画面に 漢字が ない（run20 D） | ✅ PASS | 45 screens・kanji 0・errors 0・L500 ok | 2m23s |  |
| 12 | ちがう ブラウザ（WebKit・Firefox） | ✅ PASS | 14 scenarios・fail 0（webkit,firefox） | 15m13s |  |
| 13 | 内部リンク | ✅ PASS | 4247 URLs（画面 32）・broken 0・crawl errors 0 | 2m56s |  |
| 14 | JS の 大きさ（/map・/lesson ≤ 230 kB） | ✅ PASS | /map 203/230 kB・/lesson/[lessonNo] 230/230 kB | 3s |  |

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
