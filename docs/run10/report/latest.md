# check:all レポート（さいごの 実行）

- 日時: 2026-12-02T06:30:03.274Z
- コミット: ba912c8 run17 P7: 絵を サイトに 組みこんだ（rembg で 切りぬき・WebP で public/art/ 224 ファイル 12.5 MB（コミット前の 変更あり）
- コマンド: `npm run check:all`
- けっか: **PASS**（11 PASS / 0 FAIL / 0 SKIP）・ぜんぶで 44m23s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | english:lint（ぜんぶ） | ✅ PASS | 162410 strings / 1664 units・error 0 warn 424 info 270 | 16s |  |
| 2 | tsc | ✅ PASS | 0 errors | 15s |  |
| 3 | vitest | ✅ PASS | 2929 passed / 2929 tests（104 files） | 1m24s |  |
| 4 | next build | ✅ PASS | 89 routes | 2m09s |  |
| 5 | データの 確認（Phase 2） | ✅ PASS | レッスン 1,200・テスト 2,719・問題 455,781・おはなし 100・力だめし 5・問題の ある データ 0 | 2m10s |  |
| 6 | 画面の 描画（Phase 3） | ✅ PASS | レッスン 1,200・テスト 3,035・おはなし 100・力だめし 5・描画 368,969・問題 0 | 2m12s |  |
| 7 | DB 停止の スモーク | ✅ PASS | 125 OK / 0 NG | 6m40s |  |
| 8 | E2E（本物の DB・Phase 4） | ✅ PASS | worlds 40/40・checks 341 OK / 0 NG・1304s | 24m43s |  |
| 9 | アクセシビリティ（axe） | ✅ PASS | 26 pages・critical/serious 0・moderate/minor 0 | 1m55s |  |
| 10 | 内部リンク | ✅ PASS | 4234 URLs（画面 28）・broken 0・crawl errors 0 | 2m34s |  |
| 11 | JS の 大きさ（/map・/lesson ≤ 230 kB） | ✅ PASS | /map 198/230 kB・/lesson/[lessonNo] 215/230 kB | 3s |  |

## JS の 大きさ（First Load JS）

| ページ | First Load JS | 予算 |
|---|---|---|
| /map | 198 kB | 230 kB ✅ |
| /lesson/[lessonNo] | 215 kB | 230 kB ✅ |

## くわしい レポート

- 英語チェック: [english-lint.md](english-lint.md)
- アクセシビリティ: [a11y.md](a11y.md)
- 内部リンク: [links.md](links.md)

ログ（ステップごと）は `.data/check-all/<name>.log`（git には 入れない）。
