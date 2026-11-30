# check:all レポート（さいごの 実行）

- 日時: 2026-11-30T18:25:11.271Z
- コミット: 142acc6 run15: instructions（コミット前の 変更あり）
- コマンド: `npm run check:all -- --only e2e`
- けっか: **FAIL**（0 PASS / 1 FAIL / 0 SKIP）・ぜんぶで 33m28s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | E2E（本物の DB・Phase 4） | ❌ FAIL | worlds 39/40・checks 339 OK / 2 NG・1825s | 33m27s | 終了コード 1: レポート: docs\run10\report\e2e.md・失敗の スクリーンショット 2 まい（docs\run10\report\e2e-failures） |

## JS の 大きさ（First Load JS）

| ページ | First Load JS | 予算 |
|---|---|---|
| /map | 197 kB | 230 kB ✅ |
| /lesson/[lessonNo] | 204 kB | 230 kB ✅ |

## くわしい レポート

- 英語チェック: [english-lint.md](english-lint.md)
- アクセシビリティ: [a11y.md](a11y.md)
- 内部リンク: [links.md](links.md)

ログ（ステップごと）は `.data/check-all/<name>.log`（git には 入れない）。
