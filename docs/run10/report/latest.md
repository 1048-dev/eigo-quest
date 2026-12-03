# check:all レポート（さいごの 実行）

- 日時: 2026-12-03T22:54:32.734Z
- コミット: 211cec7 run19 QA: スマホ（390×844）・ふつうの ビルド・おためしで L1〜30 と 各ワールドの 1・10・20・30 回め（186）＋（コミット前の 変更あり）
- コマンド: `npm run check:all`
- けっか: **PASS**（12 PASS / 0 FAIL / 0 SKIP）・ぜんぶで 40m41s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | english:lint（ぜんぶ） | ✅ PASS | 162750 strings / 1675 units・error 0 warn 456 info 270 | 9s |  |
| 2 | tsc | ✅ PASS | 0 errors | 8s |  |
| 3 | vitest | ✅ PASS | 3012 passed / 3012 tests（112 files） | 2m26s |  |
| 4 | next build | ✅ PASS | 89 routes | 2m12s |  |
| 5 | データの 確認（Phase 2） | ✅ PASS | レッスン 1,200・テスト 2,719・問題 442,953・おはなし 100・力だめし 5・問題の ある データ 0 | 2m08s |  |
| 6 | 絵文字（Unicode 14+・おなじ 絵・文字・絵にできない ことば） | ✅ PASS | レッスン 1,200・ことばとうごき 9,614・テスト 2,719・問題 256,020・絵を えらぶ 問題 34,326・としょかんと力だめし 144・ファイル 412・問題 0 | 1m29s |  |
| 7 | 画面の 描画（Phase 3） | ✅ PASS | レッスン 1,200・テスト 3,035・おはなし 100・力だめし 5・描画 368,795・問題 0 | 2m26s |  |
| 8 | DB 停止の スモーク | ✅ PASS | 125 OK / 0 NG | 6m01s |  |
| 9 | E2E（本物の DB・Phase 4） | ✅ PASS | worlds 40/40・checks 341 OK / 0 NG・1061s | 20m16s |  |
| 10 | アクセシビリティ（axe） | ✅ PASS | 26 pages・critical/serious 0・moderate/minor 0 | 1m29s |  |
| 11 | 内部リンク | ✅ PASS | 4236 URLs（画面 28）・broken 0・crawl errors 0 | 1m53s |  |
| 12 | JS の 大きさ（/map・/lesson ≤ 230 kB） | ✅ PASS | /map 209/230 kB・/lesson/[lessonNo] 228/230 kB | 2s |  |

## JS の 大きさ（First Load JS）

| ページ | First Load JS | 予算 |
|---|---|---|
| /map | 209 kB | 230 kB ✅ |
| /lesson/[lessonNo] | 228 kB | 230 kB ✅ |

## くわしい レポート

- 英語チェック: [english-lint.md](english-lint.md)
- アクセシビリティ: [a11y.md](a11y.md)
- 内部リンク: [links.md](links.md)

ログ（ステップごと）は `.data/check-all/<name>.log`（git には 入れない）。
