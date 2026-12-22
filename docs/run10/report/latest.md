# check:all レポート（さいごの 実行）

- 日時: 2026-12-21T23:04:29.803Z
- コミット: d7f919a 改善ループ 125: テストの 道具（miniRender）に useContext（コミット前の 変更あり）
- コマンド: `npm run check:all -- --only data,emoji,render`
- けっか: **PASS**（3 PASS / 0 FAIL / 0 SKIP）・ぜんぶで 16m27s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | データの 確認（Phase 2） | ✅ PASS | レッスン 1,200・テスト 2,719・問題 442,929・おはなし 100・力だめし 5・問題の ある データ 0 | 7m51s |  |
| 2 | 絵文字（Unicode 14+・おなじ 絵・文字・絵にできない ことば） | ✅ PASS | レッスン 1,200・ことばとうごき 9,614・テスト 2,719・問題 256,020・絵を えらぶ 問題 35,196・としょかんと力だめし 144・ファイル 508・問題 0 | 4m26s |  |
| 3 | 画面の 描画（Phase 3） | ✅ PASS | レッスン 1,200・テスト 3,035・おはなし 100・力だめし 5・描画 381,166・問題 0 | 4m04s |  |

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
