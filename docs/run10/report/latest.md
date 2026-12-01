# check:all レポート（さいごの 実行）

- 日時: 2026-12-01T03:00:05.542Z
- コミット: 1221d19 run15 D: エマ先生の 声（ElevenLabs）。scripts/tts-generate.ts（npm run tts:generat（コミット前の 変更あり）
- コマンド: `npm run check:all`
- けっか: **PASS**（11 PASS / 0 FAIL / 0 SKIP）・ぜんぶで 54m41s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | english:lint（ぜんぶ） | ✅ PASS | 162132 strings / 1648 units・error 0 warn 424 info 270 | 9s |  |
| 2 | tsc | ✅ PASS | 0 errors | 10s |  |
| 3 | vitest | ✅ PASS | 2872 passed / 2872 tests（99 files） | 1m24s |  |
| 4 | next build | ✅ PASS | 83 routes | 1m44s |  |
| 5 | データの 確認（Phase 2） | ✅ PASS | レッスン 1,200・テスト 2,719・問題 455,781・おはなし 100・力だめし 5・問題の ある データ 0 | 1m19s |  |
| 6 | 画面の 描画（Phase 3） | ✅ PASS | レッスン 1,200・テスト 3,035・おはなし 100・力だめし 5・描画 368,969・問題 0 | 6m52s |  |
| 7 | DB 停止の スモーク | ✅ PASS | 125 OK / 0 NG | 6m52s |  |
| 8 | E2E（本物の DB・Phase 4） | ✅ PASS | worlds 40/40・checks 341 OK / 0 NG・1367s | 25m18s |  |
| 9 | アクセシビリティ（axe） | ✅ PASS | 26 pages・critical/serious 0・moderate/minor 0 | 2m00s |  |
| 10 | 内部リンク | ✅ PASS | 4122 URLs（画面 27）・broken 0・crawl errors 0 | 8m49s |  |
| 11 | JS の 大きさ（/map・/lesson ≤ 230 kB） | ✅ PASS | /map 197/230 kB・/lesson/[lessonNo] 212/230 kB | 2s |  |

## JS の 大きさ（First Load JS）

| ページ | First Load JS | 予算 |
|---|---|---|
| /map | 197 kB | 230 kB ✅ |
| /lesson/[lessonNo] | 212 kB | 230 kB ✅ |

## くわしい レポート

- 英語チェック: [english-lint.md](english-lint.md)
- アクセシビリティ: [a11y.md](a11y.md)
- 内部リンク: [links.md](links.md)

ログ（ステップごと）は `.data/check-all/<name>.log`（git には 入れない）。
