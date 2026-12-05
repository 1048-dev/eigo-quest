# check:all レポート（さいごの 実行）

- 日時: 2026-12-05T08:41:18.399Z
- コミット: 
- コマンド: `npm run check:all`
- けっか: **FAIL**（3 PASS / 4 FAIL / 6 SKIP）・ぜんぶで 9m13s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | english:lint（ぜんぶ） | ✅ PASS | 197115 strings / 1679 units・error 0 warn 506 info 713 | 26s |  |
| 2 | tsc | ✅ PASS | 0 errors | 22s |  |
| 3 | vitest | ✅ PASS | 3056 passed / 3056 tests（116 files） | 4m29s |  |
| 4 | next build | ❌ FAIL | - | 3m53s | 終了コード 3221225794 |
| 5 | データの 確認（Phase 2） | ❌ FAIL | 0 OK / 0 NG | 85ms | 終了コード 3221225794 |
| 6 | 絵文字（Unicode 14+・おなじ 絵・文字・絵にできない ことば） | ❌ FAIL | 0 OK / 0 NG | 75ms | 終了コード 3221225794 |
| 7 | 画面の 描画（Phase 3） | ❌ FAIL | 0 OK / 0 NG | 57ms | 終了コード 3221225794 |
| 8 | DB 停止の スモーク | ⏭ SKIP | - | 1ms | next build が 失敗 / 未実行 |
| 9 | E2E（本物の DB・Phase 4） | ⏭ SKIP | - | 0ms | next build が 失敗 / 未実行 |
| 10 | アクセシビリティ（axe） | ⏭ SKIP | - | 0ms | next build が 失敗 / 未実行 |
| 11 | 小1〜2 の 画面に 漢字が ない（run20 D） | ⏭ SKIP | - | 0ms | next build が 失敗 / 未実行 |
| 12 | 内部リンク | ⏭ SKIP | - | 1ms | next build が 失敗 / 未実行 |
| 13 | JS の 大きさ（/map・/lesson ≤ 230 kB） | ⏭ SKIP | - | 0ms | next build が 失敗 / 未実行 |

## JS の 大きさ（First Load JS）

| ページ | First Load JS | 予算 |
|---|---|---|
| /map | ? kB | 230 kB ❌ |
| /lesson/[lessonNo] | ? kB | 230 kB ❌ |

## くわしい レポート

- 英語チェック: [english-lint.md](english-lint.md)
- アクセシビリティ: [a11y.md](a11y.md)
- 小1〜2 の 画面の 漢字: [kana-ui.md](kana-ui.md)
- 内部リンク: [links.md](links.md)

ログ（ステップごと）は `.data/check-all/<name>.log`（git には 入れない）。
