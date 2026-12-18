# check:all レポート（さいごの 実行）

- 日時: 2026-12-18T16:09:12.381Z
- コミット: 2005e0e 改善ループ 87: 320px の 画面の 道具（アリーナの「アンブラ・ドラゴン」1行・解約の LINE の 行・4年の ひっきの 入力欄。ぜん（コミット前の 変更あり）
- コマンド: `npm run check:all -- --only vitest`
- けっか: **PASS**（1 PASS / 0 FAIL / 0 SKIP）・ぜんぶで 5m00s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | vitest | ✅ PASS | 3798 passed / 3798 tests（204 files） | 4m57s |  |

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
