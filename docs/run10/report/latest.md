# check:all レポート（さいごの 実行）

- 日時: 2026-12-14T06:03:30.135Z
- コミット: d23dd19 改善ループ 18: QA やりなおし（ブラウザ 1つ・embedded-postgres）レッスン 6/6・テスト 239/240 → mini（コミット前の 変更あり）
- コマンド: `npm run check:all`
- けっか: **FAIL**（13 PASS / 1 FAIL / 0 SKIP）・ぜんぶで 92m04s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | english:lint（ぜんぶ） | ✅ PASS | 198119 strings / 1728 units・error 0 warn 505 info 713 | 23s |  |
| 2 | tsc | ✅ PASS | 0 errors | 24s |  |
| 3 | vitest | ✅ PASS | 3324 passed / 3324 tests（139 files） | 3m05s |  |
| 4 | next build | ✅ PASS | 101 routes | 8m23s |  |
| 5 | データの 確認（Phase 2） | ✅ PASS | レッスン 1,200・テスト 2,719・問題 442,929・おはなし 100・力だめし 5・問題の ある データ 0 | 3m18s |  |
| 6 | 絵文字（Unicode 14+・おなじ 絵・文字・絵にできない ことば） | ✅ PASS | レッスン 1,200・ことばとうごき 9,614・テスト 2,719・問題 256,020・絵を えらぶ 問題 34,214・としょかんと力だめし 144・ファイル 474・問題 0 | 3m32s |  |
| 7 | 画面の 描画（Phase 3） | ✅ PASS | レッスン 1,200・テスト 3,035・おはなし 100・力だめし 5・描画 381,211・問題 0 | 4m24s |  |
| 8 | DB 停止の スモーク | ✅ PASS | 125 OK / 0 NG | 7m58s |  |
| 9 | E2E（本物の DB・Phase 4） | ❌ FAIL | worlds 39/40・checks 338 OK / 1 NG・2262s | 39m21s | 終了コード 1: レポート: docs\run10\report\e2e.md・失敗の スクリーンショット 1 まい（docs\run10\report\e2e-failures） |
| 10 | アクセシビリティ（axe） | ✅ PASS | 29 pages・critical/serious 0・moderate/minor 0 | 2m00s |  |
| 11 | 小1〜2 の 画面に 漢字が ない（run20 D） | ✅ PASS | 45 screens・kanji 0・errors 0・L500 ok | 2m26s |  |
| 12 | ちがう ブラウザ（WebKit・Firefox） | ✅ PASS | 14 scenarios・fail 0（webkit,firefox） | 14m02s |  |
| 13 | 内部リンク | ✅ PASS | 4246 URLs（画面 32）・broken 0・crawl errors 0 | 2m41s |  |
| 14 | JS の 大きさ（/map・/lesson ≤ 230 kB） | ✅ PASS | /map 199/230 kB・/lesson/[lessonNo] 225/230 kB | 3s |  |

## JS の 大きさ（First Load JS）

| ページ | First Load JS | 予算 |
|---|---|---|
| /map | 199 kB | 230 kB ✅ |
| /lesson/[lessonNo] | 225 kB | 230 kB ✅ |

## くわしい レポート

- 英語チェック: [english-lint.md](english-lint.md)
- アクセシビリティ: [a11y.md](a11y.md)
- 小1〜2 の 画面の 漢字: [kana-ui.md](kana-ui.md)
- ちがう ブラウザ（WebKit・Firefox）: [cross-browser.md](cross-browser.md)
- 内部リンク: [links.md](links.md)

ログ（ステップごと）は `.data/check-all/<name>.log`（git には 入れない）。
