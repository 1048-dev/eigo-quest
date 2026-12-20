# check:all レポート（さいごの 実行）

- 日時: 2026-12-20T10:49:52.392Z
- コミット: 8d135b2 改善ループ 101: check:all 1回め 11/14（vitest・english-lint は L137 の lunch time〈き（コミット前の 変更あり）
- コマンド: `npm run check:all -- --only english-lint,tsc,vitest,build,data,e2e`
- けっか: **FAIL**（5 PASS / 1 FAIL / 0 SKIP）・ぜんぶで 70m20s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | english:lint（ぜんぶ） | ✅ PASS | 198475 strings / 1747 units・error 0 warn 523 info 713 | 22s |  |
| 2 | tsc | ✅ PASS | 0 errors | 27s |  |
| 3 | vitest | ✅ PASS | 4070 passed / 4070 tests（216 files） | 5m20s |  |
| 4 | next build | ✅ PASS | 102 routes | 10m54s |  |
| 5 | データの 確認（Phase 2） | ✅ PASS | レッスン 1,200・テスト 2,719・問題 442,929・おはなし 100・力だめし 5・問題の ある データ 0 | 5m36s |  |
| 6 | E2E（本物の DB・Phase 4） | ❌ FAIL | worlds 38/40・checks 337 OK / 8 NG・2609s | 47m37s | 終了コード 1: レポート: docs\run10\report\e2e.md・失敗の スクリーンショット 8 まい（docs\run10\report\e2e-failures） |

## JS の 大きさ（First Load JS）

| ページ | First Load JS | 予算 |
|---|---|---|
| /map | 203 kB | 230 kB ✅ |
| /lesson/[lessonNo] | 230 kB | 230 kB ✅ |

## くわしい レポート

- 英語チェック: [english-lint.md](english-lint.md)
- アクセシビリティ: [a11y.md](a11y.md)
- 小1〜2 の 画面の 漢字: [kana-ui.md](kana-ui.md)
- ちがう ブラウザ（WebKit・Firefox）: [cross-browser.md](cross-browser.md)
- 内部リンク: [links.md](links.md)

ログ（ステップごと）は `.data/check-all/<name>.log`（git には 入れない）。
