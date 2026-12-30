# check:all レポート（ループ 250・3 つに わけて 走らせた: ① --skip tsc,vitest,e2e は ディスク 663 MB で kana-ui の まえで とまった → ② --only kana-ui,xbrowser,links,bundle → ③ --only e2e・ぜんぶ PASS・tsc と vitest は べつに PASS）

# check:all レポート（さいごの 実行）

- 日時: 2026-12-30T20:28:35.372Z
- コミット: 5ee530a2 改善ループ 250: BACKLOG（上位 10・1,200 スキャン ＋ ランダム 16）（コミット前の 変更あり）
- コマンド: `npm run check:all -- --skip tsc,vitest,e2e`
- けっか: **FAIL**（7 PASS / 1 FAIL / 0 SKIP）・ぜんぶで 29m19s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | english:lint（ぜんぶ） | ✅ PASS | 199828 strings / 1761 units・error 0 warn 533 info 715 | 19s |  |
| 2 | next build | ✅ PASS | 102 routes | 7m33s |  |
| 3 | データの 確認（Phase 2） | ✅ PASS | レッスン 1,200・テスト 2,719・問題 442,929・おはなし 100・力だめし 5・問題の ある データ 0 | 3m11s |  |
| 4 | 絵文字（Unicode 14+・おなじ 絵・文字・絵にできない ことば） | ✅ PASS | レッスン 1,200・ことばとうごき 9,614・テスト 2,719・問題 256,020・絵を えらぶ 問題 35,188・としょかんと力だめし 144・ファイル 516・問題 0 | 3m07s |  |
| 5 | 画面の 描画（Phase 3） | ✅ PASS | レッスン 1,200・テスト 3,035・おはなし 100・力だめし 5・描画 380,879・問題 0 | 3m43s |  |
| 6 | DB 停止の スモーク | ✅ PASS | 125 OK / 0 NG | 6m51s |  |
| 7 | アクセシビリティ（axe） | ✅ PASS | 29 pages・critical/serious 0・moderate/minor 0 | 4m30s |  |
| 8 | 小1〜2 の 画面に 漢字が ない（run20 D） | ❌ FAIL | - | 0ms | ディスクの あき 663 MB で とめた（のこり 3 ステップも していない） |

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


---

# check:all レポート（さいごの 実行）

- 日時: 2026-12-30T21:06:40.075Z
- コミット: 5ee530a2 改善ループ 250: BACKLOG（上位 10・1,200 スキャン ＋ ランダム 16）（コミット前の 変更あり）
- コマンド: `npm run check:all -- --only kana-ui,xbrowser,links,bundle`
- けっか: **PASS**（4 PASS / 0 FAIL / 0 SKIP）・ぜんぶで 19m47s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | 小1〜2 の 画面に 漢字が ない（run20 D） | ✅ PASS | 55 screens・kanji 0・errors 0・kanji-kids ok | 6m21s |  |
| 2 | ちがう ブラウザ（WebKit・Firefox） | ✅ PASS | 14 scenarios・fail 0（webkit,firefox） | 10m29s |  |
| 3 | 内部リンク | ✅ PASS | 4151 URLs（画面 32）・broken 0・crawl errors 0 | 2m51s |  |
| 4 | JS の 大きさ（/map・/lesson ≤ 230 kB） | ✅ PASS | /map 211/230 kB・/lesson/[lessonNo] 230/230 kB | 2s |  |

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


---

# check:all レポート（さいごの 実行）

- 日時: 2026-12-30T21:26:50.493Z
- コミット: 5ee530a2 改善ループ 250: BACKLOG（上位 10・1,200 スキャン ＋ ランダム 16）（コミット前の 変更あり）
- コマンド: `npm run check:all -- --only e2e`
- けっか: **PASS**（1 PASS / 0 FAIL / 0 SKIP）・ぜんぶで 34m01s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | E2E（本物の DB・Phase 4） | ✅ PASS | worlds 40/40・checks 344 OK / 0 NG・1870s | 33m58s |  |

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
