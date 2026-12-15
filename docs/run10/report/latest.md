# check:all レポート（さいごの 実行）

- 日時: 2026-12-15T22:10:34.924Z
- コミット: ce96da4 改善ループ 29: 選択肢の 🔊 を 画面で おして たしかめる scripts/loop29-choices.ts（42/42）・なおした （コミット前の 変更あり）
- コマンド: `npm run check:all`
- けっか: **PASS**（14 PASS / 0 FAIL / 0 SKIP）・ぜんぶで 73m34s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | english:lint（ぜんぶ） | ✅ PASS | 198304 strings / 1741 units・error 0 warn 505 info 713 | 19s |  |
| 2 | tsc | ✅ PASS | 0 errors | 21s |  |
| 3 | vitest | ✅ PASS | 3408 passed / 3408 tests（150 files） | 3m02s |  |
| 4 | next build | ✅ PASS | 102 routes | 5m32s |  |
| 5 | データの 確認（Phase 2） | ✅ PASS | レッスン 1,200・テスト 2,719・問題 442,929・おはなし 100・力だめし 5・問題の ある データ 0 | 2m45s |  |
| 6 | 絵文字（Unicode 14+・おなじ 絵・文字・絵にできない ことば） | ✅ PASS | レッスン 1,200・ことばとうごき 9,614・テスト 2,719・問題 256,020・絵を えらぶ 問題 34,073・としょかんと力だめし 144・ファイル 489・問題 0 | 2m49s |  |
| 7 | 画面の 描画（Phase 3） | ✅ PASS | レッスン 1,200・テスト 3,035・おはなし 100・力だめし 5・描画 381,174・問題 0 | 2m41s |  |
| 8 | DB 停止の スモーク | ✅ PASS | 125 OK / 0 NG | 6m37s |  |
| 9 | E2E（本物の DB・Phase 4） | ✅ PASS | worlds 40/40・checks 345 OK / 0 NG・1693s | 29m30s |  |
| 10 | アクセシビリティ（axe） | ✅ PASS | 29 pages・critical/serious 0・moderate/minor 0 | 1m51s |  |
| 11 | 小1〜2 の 画面に 漢字が ない（run20 D） | ✅ PASS | 45 screens・kanji 0・errors 0・L500 ok | 2m23s |  |
| 12 | ちがう ブラウザ（WebKit・Firefox） | ✅ PASS | 14 scenarios・fail 0（webkit,firefox） | 12m50s |  |
| 13 | 内部リンク | ✅ PASS | 4247 URLs（画面 32）・broken 0・crawl errors 0 | 2m45s |  |
| 14 | JS の 大きさ（/map・/lesson ≤ 230 kB） | ✅ PASS | /map 201/230 kB・/lesson/[lessonNo] 228/230 kB | 3s |  |

## JS の 大きさ（First Load JS）

| ページ | First Load JS | 予算 |
|---|---|---|
| /map | 201 kB | 230 kB ✅ |
| /lesson/[lessonNo] | 228 kB | 230 kB ✅ |

## くわしい レポート

- 英語チェック: [english-lint.md](english-lint.md)
- アクセシビリティ: [a11y.md](a11y.md)
- 小1〜2 の 画面の 漢字: [kana-ui.md](kana-ui.md)
- ちがう ブラウザ（WebKit・Firefox）: [cross-browser.md](cross-browser.md)
- 内部リンク: [links.md](links.md)

ログ（ステップごと）は `.data/check-all/<name>.log`（git には 入れない）。
