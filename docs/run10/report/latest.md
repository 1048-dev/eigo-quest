# check:all レポート（さいごの 実行）

- 日時: 2026-12-11T20:13:47.053Z
- コミット: 68ca8c3 改善ループ 11: なおした あとの QA 76/76・BACKLOG（コミット前の 変更あり）
- コマンド: `npm run check:all`
- けっか: **PASS**（14 PASS / 0 FAIL / 0 SKIP）・ぜんぶで 66m30s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | english:lint（ぜんぶ） | ✅ PASS | 198101 strings / 1727 units・error 0 warn 505 info 713 | 21s |  |
| 2 | tsc | ✅ PASS | 0 errors | 20s |  |
| 3 | vitest | ✅ PASS | 3297 passed / 3297 tests（135 files） | 3m13s |  |
| 4 | next build | ✅ PASS | 101 routes | 3m09s |  |
| 5 | データの 確認（Phase 2） | ✅ PASS | レッスン 1,200・テスト 2,719・問題 442,929・おはなし 100・力だめし 5・問題の ある データ 0 | 2m24s |  |
| 6 | 絵文字（Unicode 14+・おなじ 絵・文字・絵にできない ことば） | ✅ PASS | レッスン 1,200・ことばとうごき 9,614・テスト 2,719・問題 256,020・絵を えらぶ 問題 34,214・としょかんと力だめし 144・ファイル 473・問題 0 | 1m56s |  |
| 7 | 画面の 描画（Phase 3） | ✅ PASS | レッスン 1,200・テスト 3,035・おはなし 100・力だめし 5・描画 381,211・問題 0 | 2m40s |  |
| 8 | DB 停止の スモーク | ✅ PASS | 125 OK / 0 NG | 6m12s |  |
| 9 | E2E（本物の DB・Phase 4） | ✅ PASS | worlds 40/40・checks 345 OK / 0 NG・1419s | 26m15s |  |
| 10 | アクセシビリティ（axe） | ✅ PASS | 29 pages・critical/serious 0・moderate/minor 0 | 1m43s |  |
| 11 | 小1〜2 の 画面に 漢字が ない（run20 D） | ✅ PASS | 45 screens・kanji 0・errors 0・L500 ok | 2m15s |  |
| 12 | ちがう ブラウザ（WebKit・Firefox） | ✅ PASS | 14 scenarios・fail 0（webkit,firefox） | 11m26s |  |
| 13 | 内部リンク | ✅ PASS | 4245 URLs（画面 32）・broken 0・crawl errors 0 | 3m27s |  |
| 14 | JS の 大きさ（/map・/lesson ≤ 230 kB） | ✅ PASS | /map 198/230 kB・/lesson/[lessonNo] 224/230 kB | 3s |  |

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
