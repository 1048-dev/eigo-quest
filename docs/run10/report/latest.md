# check:all レポート（さいごの 実行）

- 日時: 2026-12-18T06:40:01.464Z
- コミット: ab0753b 改善ループ 84: 描画の 確認も 問題の 見出しの かっこを 画面と おなじに なおして くらべる（ループ 71 の 表示に あわせる）（コミット前の 変更あり）
- コマンド: `npm run check:all -- --only render,vitest`
- けっか: **PASS**（2 PASS / 0 FAIL / 0 SKIP）・ぜんぶで 7m27s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | vitest | ✅ PASS | 3790 passed / 3790 tests（202 files） | 4m14s |  |
| 2 | 画面の 描画（Phase 3） | ✅ PASS | レッスン 1,200・テスト 3,035・おはなし 100・力だめし 5・描画 381,169・問題 0 | 3m09s |  |

## JS の 大きさ（First Load JS）

| ページ | First Load JS | 予算 |
|---|---|---|
| /map | 202 kB | 230 kB ✅ |
| /lesson/[lessonNo] | 230 kB | 230 kB ✅ |

## くわしい レポート

- 英語チェック: [english-lint.md](english-lint.md)
- アクセシビリティ: [a11y.md](a11y.md)
- 小1〜2 の 画面の 漢字: [kana-ui.md](kana-ui.md)
- ちがう ブラウザ（WebKit・Firefox）: [cross-browser.md](cross-browser.md)
- 内部リンク: [links.md](links.md)

ログ（ステップごと）は `.data/check-all/<name>.log`（git には 入れない）。
