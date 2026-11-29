# check:all レポート（さいごの 実行）

- 日時: 2026-11-29T06:03:05.711Z
- コミット: 53f04ca run12 決定 2: W25 L22（L743「It Can't Be Haru」）で 単語「can't be」と TPR「Shake you（コミット前の 変更あり）
- コマンド: `npm run check:all`
- けっか: **PASS**（11 PASS / 0 FAIL / 0 SKIP）・ぜんぶで 46m11s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | english:lint（ぜんぶ） | ✅ PASS | 161857 strings / 1635 units・error 0 warn 424 info 270 | 9s |  |
| 2 | tsc | ✅ PASS | 0 errors | 8s |  |
| 3 | vitest | ✅ PASS | 2750 passed / 2750 tests（91 files） | 1m14s |  |
| 4 | next build | ✅ PASS | 81 routes | 1m18s |  |
| 5 | データの 確認（Phase 2） | ✅ PASS | レッスン 1,200・テスト 2,719・問題 455,781・おはなし 100・力だめし 5・問題の ある データ 0 | 1m15s |  |
| 6 | 画面の 描画（Phase 3） | ✅ PASS | レッスン 1,200・テスト 3,035・おはなし 100・力だめし 5・描画 333,550・問題 0 | 4m58s |  |
| 7 | DB 停止の スモーク | ✅ PASS | 125 OK / 0 NG | 6m49s |  |
| 8 | E2E（本物の DB・Phase 4） | ✅ PASS | worlds 40/40・checks 341 OK / 0 NG・1185s | 22m14s |  |
| 9 | アクセシビリティ（axe） | ✅ PASS | 26 pages・critical/serious 0・moderate/minor 0 | 1m53s |  |
| 10 | 内部リンク | ✅ PASS | 4125 URLs（画面 27）・broken 0・crawl errors 0 | 6m11s |  |
| 11 | JS の 大きさ（/map・/lesson ≤ 230 kB） | ✅ PASS | /map 195/230 kB・/lesson/[lessonNo] 200/230 kB | 1s |  |

## JS の 大きさ（First Load JS）

| ページ | First Load JS | 予算 |
|---|---|---|
| /map | 195 kB | 230 kB ✅ |
| /lesson/[lessonNo] | 200 kB | 230 kB ✅ |

## くわしい レポート

- 英語チェック: [english-lint.md](english-lint.md)
- アクセシビリティ: [a11y.md](a11y.md)
- 内部リンク: [links.md](links.md)

ログ（ステップごと）は `.data/check-all/<name>.log`（git には 入れない）。
