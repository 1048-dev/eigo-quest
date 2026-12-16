# check:all レポート（さいごの 実行）

- 日時: 2026-12-16T06:54:01.466Z
- コミット: dadad12 改善ループ 31: 手元の ビルドの ワーカーを 2つに（メモリ 8 GB の PC で おちない ように。Vercel は そのまま）（コミット前の 変更あり）
- コマンド: `npm run check:all`
- けっか: **FAIL**（5 PASS / 2 FAIL / 7 SKIP）・ぜんぶで 27m15s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | english:lint（ぜんぶ） | ✅ PASS | 198339 strings / 1742 units・error 0 warn 505 info 713 | 29s |  |
| 2 | tsc | ✅ PASS | 0 errors | 22s |  |
| 3 | vitest | ❌ FAIL | 3433 passed / 3433 tests（152 files） | 5m32s | 終了コード 1: Errors  2 errors |
| 4 | next build | ❌ FAIL | - | 9m23s | 終了コード 134: 2: 00007FF61BC094D2 node::OnFatalError+978 |
| 5 | データの 確認（Phase 2） | ✅ PASS | レッスン 1,200・テスト 2,719・問題 442,929・おはなし 100・力だめし 5・問題の ある データ 0 | 4m09s |  |
| 6 | 絵文字（Unicode 14+・おなじ 絵・文字・絵にできない ことば） | ✅ PASS | レッスン 1,200・ことばとうごき 9,614・テスト 2,719・問題 256,020・絵を えらぶ 問題 34,078・としょかんと力だめし 144・ファイル 491・問題 0 | 3m51s |  |
| 7 | 画面の 描画（Phase 3） | ✅ PASS | レッスン 1,200・テスト 3,035・おはなし 100・力だめし 5・描画 381,174・問題 0 | 3m23s |  |
| 8 | DB 停止の スモーク | ⏭ SKIP | - | 5ms | next build が 失敗 / 未実行 |
| 9 | E2E（本物の DB・Phase 4） | ⏭ SKIP | - | 6ms | next build が 失敗 / 未実行 |
| 10 | アクセシビリティ（axe） | ⏭ SKIP | - | 0ms | next build が 失敗 / 未実行 |
| 11 | 小1〜2 の 画面に 漢字が ない（run20 D） | ⏭ SKIP | - | 0ms | next build が 失敗 / 未実行 |
| 12 | ちがう ブラウザ（WebKit・Firefox） | ⏭ SKIP | - | 1ms | next build が 失敗 / 未実行 |
| 13 | 内部リンク | ⏭ SKIP | - | 0ms | next build が 失敗 / 未実行 |
| 14 | JS の 大きさ（/map・/lesson ≤ 230 kB） | ⏭ SKIP | - | 1ms | next build が 失敗 / 未実行 |

## JS の 大きさ（First Load JS）

| ページ | First Load JS | 予算 |
|---|---|---|
| /map | ? kB | 230 kB ❌ |
| /lesson/[lessonNo] | ? kB | 230 kB ❌ |

## くわしい レポート

- 英語チェック: [english-lint.md](english-lint.md)
- アクセシビリティ: [a11y.md](a11y.md)
- 小1〜2 の 画面の 漢字: [kana-ui.md](kana-ui.md)
- ちがう ブラウザ（WebKit・Firefox）: [cross-browser.md](cross-browser.md)
- 内部リンク: [links.md](links.md)

ログ（ステップごと）は `.data/check-all/<name>.log`（git には 入れない）。
