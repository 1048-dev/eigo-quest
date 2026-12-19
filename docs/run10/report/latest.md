# check:all レポート（さいごの 実行）

- 日時: 2026-12-19T22:38:01.177Z
- コミット: ea166fb 改善ループ 98: 内容レビューの のこり 2（L562 リコの きかい・L801 Hold your hands together・L828 （コミット前の 変更あり）
- コマンド: `npm run check:all -- --only english-lint,vitest,data,emoji,kana-ui`
- けっか: **FAIL**（4 PASS / 1 FAIL / 0 SKIP）・ぜんぶで 14m40s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | english:lint（ぜんぶ） | ❌ FAIL | 198475 strings / 1747 units・error 1 warn 523 info 713 | 22s | 終了コード 1: ✗ L1134 school.grammar: curly quotes → straight ' " |
| 2 | vitest | ✅ PASS | 3873 passed / 3873 tests（213 files） | 4m09s |  |
| 3 | データの 確認（Phase 2） | ✅ PASS | レッスン 1,200・テスト 2,719・問題 442,929・おはなし 100・力だめし 5・問題の ある データ 0 | 3m04s |  |
| 4 | 絵文字（Unicode 14+・おなじ 絵・文字・絵にできない ことば） | ✅ PASS | レッスン 1,200・ことばとうごき 9,614・テスト 2,719・問題 256,020・絵を えらぶ 問題 35,196・としょかんと力だめし 144・ファイル 496・問題 0 | 3m04s |  |
| 5 | 小1〜2 の 画面に 漢字が ない（run20 D） | ✅ PASS | 45 screens・kanji 0・errors 0・L500 ok | 3m57s |  |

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
