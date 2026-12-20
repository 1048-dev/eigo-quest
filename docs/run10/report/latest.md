# check:all レポート（さいごの 実行）

- 日時: 2026-12-20T02:55:49.298Z
- コミット: d02b440 改善ループ 99: check:all の vitest 3 を なおす（L579 ゆきの ちょうこく は ループ 76 の きまりで もどす・（コミット前の 変更あり）
- コマンド: `npm run check:all -- --only english-lint,tsc,vitest,build,data,emoji,render,kana-ui`
- けっか: **PASS**（8 PASS / 0 FAIL / 0 SKIP）・ぜんぶで 29m07s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | english:lint（ぜんぶ） | ✅ PASS | 198475 strings / 1747 units・error 0 warn 523 info 713 | 21s |  |
| 2 | tsc | ✅ PASS | 0 errors | 24s |  |
| 3 | vitest | ✅ PASS | 3901 passed / 3901 tests（214 files） | 5m42s |  |
| 4 | next build | ✅ PASS | 102 routes | 9m29s |  |
| 5 | データの 確認（Phase 2） | ✅ PASS | レッスン 1,200・テスト 2,719・問題 442,929・おはなし 100・力だめし 5・問題の ある データ 0 | 3m04s |  |
| 6 | 絵文字（Unicode 14+・おなじ 絵・文字・絵にできない ことば） | ✅ PASS | レッスン 1,200・ことばとうごき 9,614・テスト 2,719・問題 256,020・絵を えらぶ 問題 35,196・としょかんと力だめし 144・ファイル 496・問題 0 | 3m02s |  |
| 7 | 画面の 描画（Phase 3） | ✅ PASS | レッスン 1,200・テスト 3,035・おはなし 100・力だめし 5・描画 381,165・問題 0 | 2m49s |  |
| 8 | 小1〜2 の 画面に 漢字が ない（run20 D） | ✅ PASS | 45 screens・kanji 0・errors 0・L500 ok | 4m09s |  |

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
