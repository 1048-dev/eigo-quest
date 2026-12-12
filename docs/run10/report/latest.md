# check:all レポート（さいごの 実行）

- 日時: 2026-12-12T01:22:14.802Z
- コミット: 21a6b67 改善ループ 12: BACKLOG（コミット前の 変更あり）
- コマンド: `npm run check:all`
- けっか: **FAIL**（13 PASS / 1 FAIL / 0 SKIP）・ぜんぶで 72m01s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | english:lint（ぜんぶ） | ✅ PASS | 198102 strings / 1727 units・error 0 warn 505 info 713 | 15s |  |
| 2 | tsc | ✅ PASS | 0 errors | 17s |  |
| 3 | vitest | ✅ PASS | 3297 passed / 3297 tests（135 files） | 2m29s |  |
| 4 | next build | ✅ PASS | 101 routes | 3m17s |  |
| 5 | データの 確認（Phase 2） | ✅ PASS | レッスン 1,200・テスト 2,719・問題 442,929・おはなし 100・力だめし 5・問題の ある データ 0 | 2m26s |  |
| 6 | 絵文字（Unicode 14+・おなじ 絵・文字・絵にできない ことば） | ✅ PASS | レッスン 1,200・ことばとうごき 9,614・テスト 2,719・問題 256,020・絵を えらぶ 問題 34,214・としょかんと力だめし 144・ファイル 473・問題 0 | 2m56s |  |
| 7 | 画面の 描画（Phase 3） | ✅ PASS | レッスン 1,200・テスト 3,035・おはなし 100・力だめし 5・描画 381,211・問題 0 | 3m56s |  |
| 8 | DB 停止の スモーク | ✅ PASS | 125 OK / 0 NG | 6m24s |  |
| 9 | E2E（本物の DB・Phase 4） | ❌ FAIL | worlds 38/40・checks 324 OK / 7 NG・1926s | 34m49s | 終了コード 1: ✖ [worlds] ワールド17（L497）（とちゅうで 止まった） |
| 10 | アクセシビリティ（axe） | ✅ PASS | 29 pages・critical/serious 0・moderate/minor 0 | 1m38s |  |
| 11 | 小1〜2 の 画面に 漢字が ない（run20 D） | ✅ PASS | 45 screens・kanji 0・errors 0・L500 ok | 2m17s |  |
| 12 | ちがう ブラウザ（WebKit・Firefox） | ✅ PASS | 14 scenarios・fail 0（webkit,firefox） | 9m05s |  |
| 13 | 内部リンク | ✅ PASS | 4246 URLs（画面 32）・broken 0・crawl errors 0 | 2m08s |  |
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
