# check:all レポート（ループ 251・2 つに わけて 走らせた: ① --skip tsc,vitest,e2e → `.next` を けして ② --only e2e・ぜんぶ PASS・tsc と vitest は べつに PASS）

# check:all レポート（さいごの 実行）

- 日時: 2026-12-30T22:52:55.000Z
- コミット: b1fe4944 改善ループ 251: ループ 197 の L1092 s7 の op を あたらしい 字幕に あわせる（vitest 5 こ）（コミット前の 変更あり）
- コマンド: `npm run check:all -- --skip tsc,vitest,e2e`
- けっか: **PASS**（11 PASS / 0 FAIL / 0 SKIP）・ぜんぶで 48m29s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | english:lint（ぜんぶ） | ✅ PASS | 199843 strings / 1761 units・error 0 warn 533 info 715 | 19s |  |
| 2 | next build | ✅ PASS | 102 routes | 7m59s |  |
| 3 | データの 確認（Phase 2） | ✅ PASS | レッスン 1,200・テスト 2,719・問題 442,929・おはなし 100・力だめし 5・問題の ある データ 0 | 3m30s |  |
| 4 | 絵文字（Unicode 14+・おなじ 絵・文字・絵にできない ことば） | ✅ PASS | レッスン 1,200・ことばとうごき 9,614・テスト 2,719・問題 256,020・絵を えらぶ 問題 35,188・としょかんと力だめし 144・ファイル 516・問題 0 | 3m40s |  |
| 5 | 画面の 描画（Phase 3） | ✅ PASS | レッスン 1,200・テスト 3,035・おはなし 100・力だめし 5・描画 380,879・問題 0 | 4m13s |  |
| 6 | DB 停止の スモーク | ✅ PASS | 125 OK / 0 NG | 6m56s |  |
| 7 | アクセシビリティ（axe） | ✅ PASS | 29 pages・critical/serious 0・moderate/minor 0 | 4m35s |  |
| 8 | 小1〜2 の 画面に 漢字が ない（run20 D） | ✅ PASS | 55 screens・kanji 0・errors 0・kanji-kids ok | 3m16s |  |
| 9 | ちがう ブラウザ（WebKit・Firefox） | ✅ PASS | 14 scenarios・fail 0（webkit,firefox） | 11m10s |  |
| 10 | 内部リンク | ✅ PASS | 4151 URLs（画面 32）・broken 0・crawl errors 0 | 2m45s |  |
| 11 | JS の 大きさ（/map・/lesson ≤ 230 kB） | ✅ PASS | /map 211/230 kB・/lesson/[lessonNo] 230/230 kB | 2s |  |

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

- 日時: 2026-12-30T23:41:50.273Z
- コミット: b1fe4944 改善ループ 251: ループ 197 の L1092 s7 の op を あたらしい 字幕に あわせる（vitest 5 こ）（コミット前の 変更あり）
- コマンド: `npm run check:all -- --only e2e`
- けっか: **PASS**（1 PASS / 0 FAIL / 0 SKIP）・ぜんぶで 34m44s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | E2E（本物の DB・Phase 4） | ✅ PASS | worlds 40/40・checks 344 OK / 0 NG・1912s | 34m41s |  |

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
