# check:all レポート（さいごの 実行）

- 日時: 2026-12-30T13:43:56.818Z
- コミット: 5882a7ab 改善ループ 247: BACKLOG（上位 10・会話の ja と 小さい ja の スキャンは まちがい ほぼ 0）（コミット前の 変更あり）
- コマンド: `npm run check:all -- --skip tsc,vitest`
- けっか: **FAIL**（10 PASS / 1 FAIL / 0 SKIP）・ぜんぶで 73m24s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | english:lint（ぜんぶ） | ✅ PASS | 199828 strings / 1761 units・error 0 warn 533 info 715 | 19s |  |
| 2 | next build | ✅ PASS | 102 routes | 7m36s |  |
| 3 | データの 確認（Phase 2） | ✅ PASS | レッスン 1,200・テスト 2,719・問題 442,929・おはなし 100・力だめし 5・問題の ある データ 0 | 3m07s |  |
| 4 | 絵文字（Unicode 14+・おなじ 絵・文字・絵にできない ことば） | ✅ PASS | レッスン 1,200・ことばとうごき 9,614・テスト 2,719・問題 256,020・絵を えらぶ 問題 35,188・としょかんと力だめし 144・ファイル 516・問題 0 | 3m04s |  |
| 5 | 画面の 描画（Phase 3） | ✅ PASS | レッスン 1,200・テスト 3,035・おはなし 100・力だめし 5・描画 380,879・問題 0 | 3m38s |  |
| 6 | DB 停止の スモーク | ✅ PASS | 125 OK / 0 NG | 6m54s |  |
| 7 | E2E（本物の DB・Phase 4） | ✅ PASS | worlds 40/40・checks 345 OK / 0 NG・1887s | 34m19s |  |
| 8 | アクセシビリティ（axe） | ✅ PASS | 29 pages・critical/serious 0・moderate/minor 0 | 1m47s |  |
| 9 | 小1〜2 の 画面に 漢字が ない（run20 D） | ✅ PASS | 55 screens・kanji 0・errors 0・kanji-kids ok | 3m14s |  |
| 10 | ちがう ブラウザ（WebKit・Firefox） | ✅ PASS | 14 scenarios・fail 0（webkit,firefox） | 9m21s |  |
| 11 | 内部リンク | ❌ FAIL | - | 0ms | ディスクの あき 698 MB で とめた（のこり 1 ステップも していない） |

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

## ループ 247 の つづき（ディスクの あき 700 MB の とめ で のこった 2 ステップ）
- 内部リンク: `check-all --only links,bundle` で **PASS**（4151 URLs・画面 32・broken 0・crawl errors 0・5m50s）。
- JS の 大きさ: ディスクの とめ（646 MB）で もう いちど とまったので `scripts/bundle-budget.ts --log .data/check-all/build.log` を じかに → **PASS**（/map 211/230 kB・/lesson 230/230 kB）。
- tsc・vitest は check:all の まえに べつに PASS（vitest 4 shard 1200＋3104＋1010＋1037・362 ファイル）。→ ぜんぶ PASS。
