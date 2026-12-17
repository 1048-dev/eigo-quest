# check:all レポート（さいごの 実行）

- 日時: 2026-12-17T04:10:28.489Z
- コミット: 9f404a9 改善ループ 37: 描画の 確認も「ばめん」の きまりに（あう ときは 出る・あわない ときは 出て いたら 問題）（コミット前の 変更あり）
- コマンド: `npm run check:all -- --only xbrowser,e2e`
- けっか: **FAIL**（1 PASS / 1 FAIL / 0 SKIP）・ぜんぶで 56m14s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | E2E（本物の DB・Phase 4） | ❌ FAIL | worlds 40/40・checks 338 OK / 3 NG・2591s | 45m15s | 終了コード 1: レポート: docs\run10\report\e2e.md・失敗の スクリーンショット 3 まい（docs\run10\report\e2e-failures） |
| 2 | ちがう ブラウザ（WebKit・Firefox） | ✅ PASS | 14 scenarios・fail 0（webkit,firefox） | 10m54s |  |

## JS の 大きさ（First Load JS）

| ページ | First Load JS | 予算 |
|---|---|---|
| /map | 202 kB | 230 kB ✅ |
| /lesson/[lessonNo] | 229 kB | 230 kB ✅ |

## くわしい レポート

- 英語チェック: [english-lint.md](english-lint.md)
- アクセシビリティ: [a11y.md](a11y.md)
- 小1〜2 の 画面の 漢字: [kana-ui.md](kana-ui.md)
- ちがう ブラウザ（WebKit・Firefox）: [cross-browser.md](cross-browser.md)
- 内部リンク: [links.md](links.md)

ログ（ステップごと）は `.data/check-all/<name>.log`（git には 入れない）。
