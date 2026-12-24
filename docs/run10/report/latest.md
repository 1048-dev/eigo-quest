# check:all レポート（さいごの 実行）

- 日時: 2026-12-24T11:51:00.996Z
- コミット: 0de66d88 改善ループ 214: BACKLOG（上位 10）・tests の 型（コミット前の 変更あり）
- コマンド: `npm run check:all -- --only render`
- けっか: **PASS**（1 PASS / 0 FAIL / 0 SKIP）・ぜんぶで 4m28s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | 画面の 描画（Phase 3） | ✅ PASS | レッスン 1,200・テスト 3,035・おはなし 100・力だめし 5・描画 380,929・問題 0 | 4m23s |  |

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
