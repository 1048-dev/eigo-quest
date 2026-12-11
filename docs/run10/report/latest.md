# check:all レポート（さいごの 実行）

- 日時: 2026-12-11T17:36:28.073Z
- コミット: 4a2cfa3 改善ループ 10: アリーナの 数を なおした（71こ）（コミット前の 変更あり）
- コマンド: `npm run check:all`
- けっか: **PASS**（14 PASS / 0 FAIL / 0 SKIP）・ぜんぶで 62m42s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | english:lint（ぜんぶ） | ✅ PASS | 198101 strings / 1727 units・error 0 warn 505 info 713 | 13s |  |
| 2 | tsc | ✅ PASS | 0 errors | 15s |  |
| 3 | vitest | ✅ PASS | 3293 passed / 3293 tests（134 files） | 2m48s |  |
| 4 | next build | ✅ PASS | 101 routes | 3m02s |  |
| 5 | データの 確認（Phase 2） | ✅ PASS | レッスン 1,200・テスト 2,719・問題 442,929・おはなし 100・力だめし 5・問題の ある データ 0 | 2m00s |  |
| 6 | 絵文字（Unicode 14+・おなじ 絵・文字・絵にできない ことば） | ✅ PASS | レッスン 1,200・ことばとうごき 9,614・テスト 2,719・問題 256,020・絵を えらぶ 問題 34,214・としょかんと力だめし 144・ファイル 473・問題 0 | 1m43s |  |
| 7 | 画面の 描画（Phase 3） | ✅ PASS | レッスン 1,200・テスト 3,035・おはなし 100・力だめし 5・描画 381,211・問題 0 | 3m52s |  |
| 8 | DB 停止の スモーク | ✅ PASS | 125 OK / 0 NG | 8m41s |  |
| 9 | E2E（本物の DB・Phase 4） | ✅ PASS | worlds 40/40・checks 345 OK / 0 NG・1414s | 26m07s |  |
| 10 | アクセシビリティ（axe） | ✅ PASS | 29 pages・critical/serious 0・moderate/minor 0 | 1m41s |  |
| 11 | 小1〜2 の 画面に 漢字が ない（run20 D） | ✅ PASS | 45 screens・kanji 0・errors 0・L500 ok | 2m13s |  |
| 12 | ちがう ブラウザ（WebKit・Firefox） | ✅ PASS | 14 scenarios・fail 0（webkit,firefox） | 7m45s |  |
| 13 | 内部リンク | ✅ PASS | 4244 URLs（画面 32）・broken 0・crawl errors 0 | 2m15s |  |
| 14 | JS の 大きさ（/map・/lesson ≤ 230 kB） | ✅ PASS | /map 198/230 kB・/lesson/[lessonNo] 224/230 kB | 1s |  |

## JS の 大きさ（First Load JS）

| ページ | First Load JS | 予算 |
|---|---|---|
| /map | 198 kB | 230 kB ✅ |
| /lesson/[lessonNo] | 224 kB | 230 kB ✅ |

## くわしい レポート

- 英語チェック: [english-lint.md](english-lint.md)
- アクセシビリティ: [a11y.md](a11y.md)
- 小1〜2 の 画面の 漢字: [kana-ui.md](kana-ui.md)
- ちがう ブラウザ（WebKit・Firefox）: [cross-browser.md](cross-browser.md)
- 内部リンク: [links.md](links.md)

ログ（ステップごと）は `.data/check-all/<name>.log`（git には 入れない）。
