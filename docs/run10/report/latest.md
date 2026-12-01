# check:all レポート（さいごの 実行）

- 日時: 2026-12-01T14:11:14.524Z
- コミット: f3bb8f0 run16 B: ご利用ガイド /guide（合い言葉の 前に 読める 1 枚の HTML・スマホ 先に。開き方・合い言葉・ホーム画面・マイク・（コミット前の 変更あり）
- コマンド: `npm run check:all`
- けっか: **PASS**（11 PASS / 0 FAIL / 0 SKIP）・ぜんぶで 55m11s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | english:lint（ぜんぶ） | ✅ PASS | 162324 strings / 1663 units・error 0 warn 424 info 270 | 10s |  |
| 2 | tsc | ✅ PASS | 0 errors | 29s |  |
| 3 | vitest | ✅ PASS | 2926 passed / 2926 tests（103 files） | 1m30s |  |
| 4 | next build | ✅ PASS | 89 routes | 1m31s |  |
| 5 | データの 確認（Phase 2） | ✅ PASS | レッスン 1,200・テスト 2,719・問題 455,781・おはなし 100・力だめし 5・問題の ある データ 0 | 1m10s |  |
| 6 | 画面の 描画（Phase 3） | ✅ PASS | レッスン 1,200・テスト 3,035・おはなし 100・力だめし 5・描画 368,969・問題 0 | 7m10s |  |
| 7 | DB 停止の スモーク | ✅ PASS | 125 OK / 0 NG | 6m35s |  |
| 8 | E2E（本物の DB・Phase 4） | ✅ PASS | worlds 40/40・checks 341 OK / 0 NG・1518s | 27m45s |  |
| 9 | アクセシビリティ（axe） | ✅ PASS | 26 pages・critical/serious 0・moderate/minor 0 | 1m49s |  |
| 10 | 内部リンク | ✅ PASS | 4120 URLs（画面 28）・broken 0・crawl errors 0 | 6m59s |  |
| 11 | JS の 大きさ（/map・/lesson ≤ 230 kB） | ✅ PASS | /map 197/230 kB・/lesson/[lessonNo] 214/230 kB | 2s |  |

## JS の 大きさ（First Load JS）

| ページ | First Load JS | 予算 |
|---|---|---|
| /map | 197 kB | 230 kB ✅ |
| /lesson/[lessonNo] | 214 kB | 230 kB ✅ |

## くわしい レポート

- 英語チェック: [english-lint.md](english-lint.md)
- アクセシビリティ: [a11y.md](a11y.md)
- 内部リンク: [links.md](links.md)

ログ（ステップごと）は `.data/check-all/<name>.log`（git には 入れない）。
