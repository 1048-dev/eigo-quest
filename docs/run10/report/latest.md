# check:all レポート（さいごの 実行）

- 日時: 2026-12-25T01:06:10.387Z
- コミット: 885170e8 改善ループ 218: BACKLOG（上位 10）（コミット前の 変更あり）
- コマンド: `npm run check:all -- --only smoke-offline,e2e,a11y,kana-ui,xbrowser,links,bundle`
- けっか: **FAIL**（0 PASS / 2 FAIL / 5 SKIP）・ぜんぶで 35m49s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | DB 停止の スモーク | ❌ FAIL | 0 OK / 1 NG | 5m03s | 終了コード 1: ✖ server did not start（60秒） |
| 2 | E2E（本物の DB・Phase 4） | ⏭ SKIP | - | 25m56s | DB なし: npx prisma migrate deploy に 失敗（SIGTERM） |
| 3 | アクセシビリティ（axe） | ⏭ SKIP | - | 1ms | サーバーなし: npx prisma migrate deploy に 失敗（SIGTERM） |
| 4 | 小1〜2 の 画面に 漢字が ない（run20 D） | ⏭ SKIP | - | 0ms | サーバーなし: npx prisma migrate deploy に 失敗（SIGTERM） |
| 5 | ちがう ブラウザ（WebKit・Firefox） | ⏭ SKIP | - | 1ms | サーバーなし: npx prisma migrate deploy に 失敗（SIGTERM） |
| 6 | 内部リンク | ⏭ SKIP | - | 0ms | サーバーなし: npx prisma migrate deploy に 失敗（SIGTERM） |
| 7 | JS の 大きさ（/map・/lesson ≤ 230 kB） | ⏱ TIMEOUT | 0 OK / 0 NG | 2m50s | 120秒で とめた |

## JS の 大きさ（First Load JS）

| ページ | First Load JS | 予算 |
|---|---|---|
| /map | 210 kB | 230 kB ✅ |
| /lesson/[lessonNo] | 228 kB | 230 kB ✅ |

## くわしい レポート

- 英語チェック: [english-lint.md](english-lint.md)
- アクセシビリティ: [a11y.md](a11y.md)
- 小1〜2 の 画面の 漢字: [kana-ui.md](kana-ui.md)
- ちがう ブラウザ（WebKit・Firefox）: [cross-browser.md](cross-browser.md)
- 内部リンク: [links.md](links.md)

ログ（ステップごと）は `.data/check-all/<name>.log`（git には 入れない）。
