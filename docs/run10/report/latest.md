# check:all レポート（ループ 260・ディスクの ため 3 回に わけた。① で xbrowser だけ WebKit lesson1-native が 1 回 タイムアウト（クイズの ボタン 10 秒）→ ② `--only xbrowser` で 14/14 PASS。ほかの ステップは 1 回で PASS。tsc と vitest は べつに PASS）

## ① --skip tsc,vitest,e2e

- 日時: 2026-12-31T19:18:07.345Z
- コミット: bf14998a 改善ループ 260: 先生の 声の さいごに よむ 黒板の 文が 字幕に ない 2 区切り（L122 s20・L1151 s8）・subtit（コミット前の 変更あり）
- コマンド: `npm run check:all -- --skip tsc,vitest,e2e`
- けっか: **FAIL**（10 PASS / 1 FAIL / 0 SKIP）・ぜんぶで 44m29s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | english:lint（ぜんぶ） | ✅ PASS | 199867 strings / 1761 units・error 0 warn 533 info 715 | 19s |  |
| 2 | next build | ✅ PASS | 102 routes | 7m32s |  |
| 3 | データの 確認（Phase 2） | ✅ PASS | レッスン 1,200・テスト 2,719・問題 442,929・おはなし 100・力だめし 5・問題の ある データ 0 | 3m10s |  |
| 4 | 絵文字（Unicode 14+・おなじ 絵・文字・絵にできない ことば） | ✅ PASS | レッスン 1,200・ことばとうごき 9,614・テスト 2,719・問題 256,020・絵を えらぶ 問題 35,188・としょかんと力だめし 144・ファイル 516・問題 0 | 3m07s |  |
| 5 | 画面の 描画（Phase 3） | ✅ PASS | レッスン 1,200・テスト 3,035・おはなし 100・力だめし 5・描画 380,879・問題 0 | 3m50s |  |
| 6 | DB 停止の スモーク | ✅ PASS | 125 OK / 0 NG | 6m54s |  |
| 7 | アクセシビリティ（axe） | ✅ PASS | 29 pages・critical/serious 0・moderate/minor 0 | 4m34s |  |
| 8 | 小1〜2 の 画面に 漢字が ない（run20 D） | ✅ PASS | 55 screens・kanji 0・errors 0・kanji-kids ok | 3m15s |  |
| 9 | ちがう ブラウザ（WebKit・Firefox） | ❌ FAIL | 14 scenarios・fail 1（webkit,firefox） | 8m55s | 終了コード 1: CHECK-SUMMARY: 14 scenarios・fail 1（webkit,firefox） |
| 10 | 内部リンク | ✅ PASS | 4151 URLs（画面 32）・broken 0・crawl errors 0 | 2m48s |  |
| 11 | JS の 大きさ（/map・/lesson ≤ 230 kB） | ✅ PASS | /map 215/230 kB・/lesson/[lessonNo] 230/230 kB | 2s |  |

## ② --only xbrowser

- 日時: 2026-12-31T20:03:08.440Z
- コミット: bf14998a 改善ループ 260: 先生の 声の さいごに よむ 黒板の 文が 字幕に ない 2 区切り（L122 s20・L1151 s8）・subtit（コミット前の 変更あり）
- コマンド: `npm run check:all -- --only xbrowser`
- けっか: **PASS**（1 PASS / 0 FAIL / 0 SKIP）・ぜんぶで 14m27s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | ちがう ブラウザ（WebKit・Firefox） | ✅ PASS | 14 scenarios・fail 0（webkit,firefox） | 14m23s |  |

## ③ `.next` を けして --only e2e

---

# check:all レポート（さいごの 実行）

- 日時: 2026-12-31T20:18:04.349Z
- コミット: 9aa7910f 改善ループ 260: check:all ①（E2E の まえ・10 ステップ PASS・xbrowser は WebKit lesson1-（コミット前の 変更あり）
- コマンド: `npm run check:all -- --only e2e`
- けっか: **PASS**（1 PASS / 0 FAIL / 0 SKIP）・ぜんぶで 34m54s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | E2E（本物の DB・Phase 4） | ✅ PASS | worlds 40/40・checks 344 OK / 0 NG・1923s | 34m51s |  |

## JS の 大きさ（First Load JS）

| ページ | First Load JS | 予算 |
|---|---|---|
| /map | 215 kB | 230 kB ✅ |
| /lesson/[lessonNo] | 230 kB | 230 kB ✅ |

## くわしい レポート

- 英語チェック: [english-lint.md](english-lint.md)
- アクセシビリティ: [a11y.md](a11y.md)
- 小1〜2 の 画面の 漢字: [kana-ui.md](kana-ui.md)
- ちがう ブラウザ（WebKit・Firefox）: [cross-browser.md](cross-browser.md)
- 内部リンク: [links.md](links.md)

ログ（ステップごと）は `.data/check-all/<name>.log`（git には 入れない）。
