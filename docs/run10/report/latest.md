# check:all レポート（さいごの 実行）

- 日時: 2026-12-22T02:00:52.683Z
- コミット: 1bbd180 改善ループ 126: エマ先生の ポーズ 23 → 40（17 まい・まばたき 14・絵カードの 口 6）・話す ばめんは 口の ある ポーズ・（コミット前の 変更あり）
- コマンド: `npm run check:all -- --only render`
- けっか: **PASS**（1 PASS / 0 FAIL / 0 SKIP）・ぜんぶで 5m28s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | 画面の 描画（Phase 3） | ✅ PASS | レッスン 1,200・テスト 3,035・おはなし 100・力だめし 5・描画 381,166・問題 0 | 5m20s |  |

## JS の 大きさ（First Load JS）

| ページ | First Load JS | 予算 |
|---|---|---|
| /map | 204 kB | 230 kB ✅ |
| /lesson/[lessonNo] | 218 kB | 230 kB ✅ |

## くわしい レポート

- 英語チェック: [english-lint.md](english-lint.md)
- アクセシビリティ: [a11y.md](a11y.md)
- 小1〜2 の 画面の 漢字: [kana-ui.md](kana-ui.md)
- ちがう ブラウザ（WebKit・Firefox）: [cross-browser.md](cross-browser.md)
- 内部リンク: [links.md](links.md)

ログ（ステップごと）は `.data/check-all/<name>.log`（git には 入れない）。
