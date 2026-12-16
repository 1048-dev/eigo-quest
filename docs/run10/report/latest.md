# check:all レポート（さいごの 実行）

- 日時: 2026-12-16T20:28:03.760Z
- コミット: 0a787e7 改善ループ 35: 引用の “ ” を 台本の もと・先生の スライドにも（声は おなじ）・英語チェックは そろった “…” だけ ゆるす（コミット前の 変更あり）
- コマンド: `npm run check:all`
- けっか: **PASS**（14 PASS / 0 FAIL / 0 SKIP）・ぜんぶで 86m10s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | english:lint（ぜんぶ） | ✅ PASS | 198381 strings / 1743 units・error 0 warn 506 info 713 | 20s |  |
| 2 | tsc | ✅ PASS | 0 errors | 26s |  |
| 3 | vitest | ✅ PASS | 3458 passed / 3458 tests（157 files） | 4m02s |  |
| 4 | next build | ✅ PASS | 102 routes | 9m12s |  |
| 5 | データの 確認（Phase 2） | ✅ PASS | レッスン 1,200・テスト 2,719・問題 442,929・おはなし 100・力だめし 5・問題の ある データ 0 | 3m34s |  |
| 6 | 絵文字（Unicode 14+・おなじ 絵・文字・絵にできない ことば） | ✅ PASS | レッスン 1,200・ことばとうごき 9,614・テスト 2,719・問題 256,020・絵を えらぶ 問題 34,061・としょかんと力だめし 144・ファイル 492・問題 0 | 3m25s |  |
| 7 | 画面の 描画（Phase 3） | ✅ PASS | レッスン 1,200・テスト 3,035・おはなし 100・力だめし 5・描画 381,171・問題 0 | 3m40s |  |
| 8 | DB 停止の スモーク | ✅ PASS | 125 OK / 0 NG | 6m38s |  |
| 9 | E2E（本物の DB・Phase 4） | ✅ PASS | worlds 40/40・checks 345 OK / 0 NG・1902s | 33m21s |  |
| 10 | アクセシビリティ（axe） | ✅ PASS | 29 pages・critical/serious 0・moderate/minor 0 | 1m54s |  |
| 11 | 小1〜2 の 画面に 漢字が ない（run20 D） | ✅ PASS | 45 screens・kanji 0・errors 0・L500 ok | 2m24s |  |
| 12 | ちがう ブラウザ（WebKit・Firefox） | ✅ PASS | 14 scenarios・fail 0（webkit,firefox） | 14m06s |  |
| 13 | 内部リンク | ✅ PASS | 4247 URLs（画面 32）・broken 0・crawl errors 0 | 2m59s |  |
| 14 | JS の 大きさ（/map・/lesson ≤ 230 kB） | ✅ PASS | /map 201/230 kB・/lesson/[lessonNo] 229/230 kB | 3s |  |

## JS の 大きさ（First Load JS）

| ページ | First Load JS | 予算 |
|---|---|---|
| /map | 201 kB | 230 kB ✅ |
| /lesson/[lessonNo] | 229 kB | 230 kB ✅ |

## くわしい レポート

- 英語チェック: [english-lint.md](english-lint.md)
- アクセシビリティ: [a11y.md](a11y.md)
- 小1〜2 の 画面の 漢字: [kana-ui.md](kana-ui.md)
- ちがう ブラウザ（WebKit・Firefox）: [cross-browser.md](cross-browser.md)
- 内部リンク: [links.md](links.md)

ログ（ステップごと）は `.data/check-all/<name>.log`（git には 入れない）。
