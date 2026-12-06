# check:all レポート（さいごの 実行）

- 日時: 2026-12-06T14:05:11.824Z
- コミット: 9d199fc 改善ループ1: QA（ランダム 60 レッスン ＋ テスト 15）75/75・run19 の QA.md を もとに（コミット前の 変更あり）
- コマンド: `npm run check:all`
- けっか: **FAIL**（13 PASS / 1 FAIL / 0 SKIP）・ぜんぶで 64m07s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | english:lint（ぜんぶ） | ✅ PASS | 197809 strings / 1716 units・error 0 warn 505 info 713 | 13s |  |
| 2 | tsc | ✅ PASS | 0 errors | 13s |  |
| 3 | vitest | ✅ PASS | 3196 passed / 3196 tests（125 files） | 2m48s |  |
| 4 | next build | ✅ PASS | 101 routes | 2m26s |  |
| 5 | データの 確認（Phase 2） | ✅ PASS | レッスン 1,200・テスト 2,719・問題 442,929・おはなし 100・力だめし 5・問題の ある データ 0 | 3m39s |  |
| 6 | 絵文字（Unicode 14+・おなじ 絵・文字・絵にできない ことば） | ✅ PASS | レッスン 1,200・ことばとうごき 9,614・テスト 2,719・問題 256,020・絵を えらぶ 問題 34,214・としょかんと力だめし 144・ファイル 461・問題 0 | 2m05s |  |
| 7 | 画面の 描画（Phase 3） | ❌ FAIL | レッスン 1,200・テスト 3,035・おはなし 100・力だめし 5・描画 381,211・問題 19 | 4m29s | 終了コード 1: ✗ テスト（復習・まとめ・ボス・アリーナ × モード・お宝）: しらべた 文字 257,899・テスト 3,035・出題 23,340・描画 32,445・問題 19 |
| 8 | DB 停止の スモーク | ✅ PASS | 125 OK / 0 NG | 6m39s |  |
| 9 | E2E（本物の DB・Phase 4） | ✅ PASS | worlds 40/40・checks 345 OK / 0 NG・1461s | 26m55s |  |
| 10 | アクセシビリティ（axe） | ✅ PASS | 28 pages・critical/serious 0・moderate/minor 0 | 1m37s |  |
| 11 | 小1〜2 の 画面に 漢字が ない（run20 D） | ✅ PASS | 45 screens・kanji 0・errors 0・L500 ok | 2m32s |  |
| 12 | ちがう ブラウザ（WebKit・Firefox） | ✅ PASS | 14 scenarios・fail 0（webkit,firefox） | 8m20s |  |
| 13 | 内部リンク | ✅ PASS | 4244 URLs（画面 30）・broken 0・crawl errors 0 | 2m06s |  |
| 14 | JS の 大きさ（/map・/lesson ≤ 230 kB） | ✅ PASS | /map 195/230 kB・/lesson/[lessonNo] 224/230 kB | 2s |  |

## JS の 大きさ（First Load JS）

| ページ | First Load JS | 予算 |
|---|---|---|
| /map | 195 kB | 230 kB ✅ |
| /lesson/[lessonNo] | 224 kB | 230 kB ✅ |

## くわしい レポート

- 英語チェック: [english-lint.md](english-lint.md)
- アクセシビリティ: [a11y.md](a11y.md)
- 小1〜2 の 画面の 漢字: [kana-ui.md](kana-ui.md)
- ちがう ブラウザ（WebKit・Firefox）: [cross-browser.md](cross-browser.md)
- 内部リンク: [links.md](links.md)

ログ（ステップごと）は `.data/check-all/<name>.log`（git には 入れない）。
