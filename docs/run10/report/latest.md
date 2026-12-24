# check:all レポート（さいごの 実行）

- 日時: 2026-12-24T13:02:08.241Z
- コミット: 67c15538 改善ループ 215: 1年の こたえに「わたし」を いれない（L15・L67 を もとに）・BACKLOG（上位 10）（コミット前の 変更あり）
- コマンド: `npm run check:all -- --skip tsc,vitest`
- けっか: **FAIL**（11 PASS / 1 FAIL / 0 SKIP）・ぜんぶで 90m20s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | english:lint（ぜんぶ） | ✅ PASS | 199812 strings / 1761 units・error 0 warn 531 info 715 | 20s |  |
| 2 | next build | ✅ PASS | 102 routes | 9m19s |  |
| 3 | データの 確認（Phase 2） | ✅ PASS | レッスン 1,200・テスト 2,719・問題 442,929・おはなし 100・力だめし 5・問題の ある データ 0 | 3m31s |  |
| 4 | 絵文字（Unicode 14+・おなじ 絵・文字・絵にできない ことば） | ✅ PASS | レッスン 1,200・ことばとうごき 9,614・テスト 2,719・問題 256,020・絵を えらぶ 問題 35,188・としょかんと力だめし 144・ファイル 516・問題 0 | 3m39s |  |
| 5 | 画面の 描画（Phase 3） | ✅ PASS | レッスン 1,200・テスト 3,035・おはなし 100・力だめし 5・描画 380,929・問題 0 | 4m29s |  |
| 6 | DB 停止の スモーク | ✅ PASS | 125 OK / 0 NG | 6m56s |  |
| 7 | E2E（本物の DB・Phase 4） | ❌ FAIL | worlds 40/40・checks 343 OK / 1 NG・2100s | 38m06s | 終了コード 1: レポート: docs\run10\report\e2e.md・失敗の スクリーンショット 1 まい（docs\run10\report\e2e-failures） |
| 8 | アクセシビリティ（axe） | ✅ PASS | 29 pages・critical/serious 0・moderate/minor 0 | 1m54s |  |
| 9 | 小1〜2 の 画面に 漢字が ない（run20 D） | ✅ PASS | 55 screens・kanji 0・errors 0・kanji-kids ok | 3m18s |  |
| 10 | ちがう ブラウザ（WebKit・Firefox） | ✅ PASS | 14 scenarios・fail 0（webkit,firefox） | 15m45s |  |
| 11 | 内部リンク | ✅ PASS | 4151 URLs（画面 32）・broken 0・crawl errors 0 | 2m55s |  |
| 12 | JS の 大きさ（/map・/lesson ≤ 230 kB） | ✅ PASS | /map 210/230 kB・/lesson/[lessonNo] 228/230 kB | 3s |  |

## JS の 大きさ（First Load JS）

| ページ | First Load JS | 予算 |
|---|---|---|
| /map | 210 kB | 230 kB ✅ |
| /lesson/[lessonNo] | 228 kB | 230 kB ✅ |

## くわしい レポート

- 英語チェック: [english-lint.md](english-lint.md)
- アクセシビリティ: [a11y.md](a11y.md)
- 小1〜2 の 画面の 漢字: [kana-ui.md](kana-ui.md)
- ちがう ブラウザ（WebKit・Firefox）: [cross-browser.md](cross-browser.md)
- 内部リンク: [links.md](links.md)

ログ（ステップごと）は `.data/check-all/<name>.log`（git には 入れない）。
