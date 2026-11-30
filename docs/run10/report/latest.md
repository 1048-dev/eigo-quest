# check:all レポート（さいごの 実行）

- 日時: 2026-11-30T18:59:19.813Z
- コミット: db56b13 run15 A: きいてから まねする 授業（listen-first）。あたらしい ことば・TPR・表現は 英語で 2 回 → まねする → （コミット前の 変更あり）
- コマンド: `npm run check:all -- --only e2e`
- けっか: **FAIL**（0 PASS / 1 FAIL / 0 SKIP）・ぜんぶで 6m04s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | E2E（本物の DB・Phase 4） | ❌ FAIL | 2 OK / 2 NG | 6m03s | 終了コード 1: ✖ E2E の ビルドに 失敗 |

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
