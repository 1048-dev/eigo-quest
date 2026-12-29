# check:all レポート（さいごの 実行）

- 日時: 2026-12-29T14:22:00.698Z
- コミット: c6b979cb 改善ループ 236: tests/loop175 を あたらしい 黒板（L1141 わく）に そろえた・vitest 4 shard PASS（コミット前の 変更あり）
- コマンド: `npm run check:all -- --skip tsc,vitest`
- けっか: **PASS**（12 PASS / 0 FAIL / 0 SKIP）・ぜんぶで 79m17s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | english:lint（ぜんぶ） | ✅ PASS | 199829 strings / 1761 units・error 0 warn 533 info 715 | 19s |  |
| 2 | next build | ✅ PASS | 102 routes | 7m43s |  |
| 3 | データの 確認（Phase 2） | ✅ PASS | レッスン 1,200・テスト 2,719・問題 442,929・おはなし 100・力だめし 5・問題の ある データ 0 | 3m11s |  |
| 4 | 絵文字（Unicode 14+・おなじ 絵・文字・絵にできない ことば） | ✅ PASS | レッスン 1,200・ことばとうごき 9,614・テスト 2,719・問題 256,020・絵を えらぶ 問題 35,188・としょかんと力だめし 144・ファイル 516・問題 0 | 3m06s |  |
| 5 | 画面の 描画（Phase 3） | ✅ PASS | レッスン 1,200・テスト 3,035・おはなし 100・力だめし 5・描画 380,884・問題 0 | 3m41s |  |
| 6 | DB 停止の スモーク | ✅ PASS | 125 OK / 0 NG | 6m54s |  |
| 7 | E2E（本物の DB・Phase 4） | ✅ PASS | worlds 40/40・checks 345 OK / 0 NG・1911s | 34m42s |  |
| 8 | アクセシビリティ（axe） | ✅ PASS | 29 pages・critical/serious 0・moderate/minor 0 | 1m48s |  |
| 9 | 小1〜2 の 画面に 漢字が ない（run20 D） | ✅ PASS | 55 screens・kanji 0・errors 0・kanji-kids ok | 3m16s |  |
| 10 | ちがう ブラウザ（WebKit・Firefox） | ✅ PASS | 14 scenarios・fail 0（webkit,firefox） | 11m42s |  |
| 11 | 内部リンク | ✅ PASS | 4151 URLs（画面 32）・broken 0・crawl errors 0 | 2m48s |  |
| 12 | JS の 大きさ（/map・/lesson ≤ 230 kB） | ✅ PASS | /map 211/230 kB・/lesson/[lessonNo] 230/230 kB | 2s |  |

## JS の 大きさ（First Load JS）

| ページ | First Load JS | 予算 |
|---|---|---|
| /map | 211 kB | 230 kB ✅ |
| /lesson/[lessonNo] | 230 kB | 230 kB ✅ |

## くわしい レポート

- 英語チェック: [english-lint.md](english-lint.md)
- アクセシビリティ: [a11y.md](a11y.md)
- 小1〜2 の 画面の 漢字: [kana-ui.md](kana-ui.md)
- ちがう ブラウザ（WebKit・Firefox）: [cross-browser.md](cross-browser.md)
- 内部リンク: [links.md](links.md)

ログ（ステップごと）は `.data/check-all/<name>.log`（git には 入れない）。
