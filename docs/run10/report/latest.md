# check:all レポート（さいごの 実行）

- 日時: 2026-12-21T07:58:19.067Z
- コミット: 2af196c 改善ループ 121: QA 72/72・シールを ぜんぶ あつめた 子への ひとこと（コミット前の 変更あり）
- コマンド: `npm run check:all -- --only english-lint,vitest,data,emoji,render`
- けっか: **FAIL**（4 PASS / 1 FAIL / 0 SKIP）・ぜんぶで 19m45s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | english:lint（ぜんぶ） | ✅ PASS | 198624 strings / 1756 units・error 0 warn 527 info 713 | 22s |  |
| 2 | vitest | ❌ FAIL | 2 failed \| 4800 passed / 4802 tests（236 files） | 8m58s | 終了コード 1: Tests  2 failed \| 4800 passed (4802) |
| 3 | データの 確認（Phase 2） | ✅ PASS | レッスン 1,200・テスト 2,719・問題 442,929・おはなし 100・力だめし 5・問題の ある データ 0 | 3m39s |  |
| 4 | 絵文字（Unicode 14+・おなじ 絵・文字・絵にできない ことば） | ✅ PASS | レッスン 1,200・ことばとうごき 9,614・テスト 2,719・問題 256,020・絵を えらぶ 問題 35,196・としょかんと力だめし 144・ファイル 507・問題 0 | 3m32s |  |
| 5 | 画面の 描画（Phase 3） | ✅ PASS | レッスン 1,200・テスト 3,035・おはなし 100・力だめし 5・描画 381,166・問題 0 | 3m10s |  |

## JS の 大きさ（First Load JS）

| ページ | First Load JS | 予算 |
|---|---|---|
| /map | 204 kB | 230 kB ✅ |
| /lesson/[lessonNo] | 217 kB | 230 kB ✅ |

## くわしい レポート

- 英語チェック: [english-lint.md](english-lint.md)
- アクセシビリティ: [a11y.md](a11y.md)
- 小1〜2 の 画面の 漢字: [kana-ui.md](kana-ui.md)
- ちがう ブラウザ（WebKit・Firefox）: [cross-browser.md](cross-browser.md)
- 内部リンク: [links.md](links.md)

ログ（ステップごと）は `.data/check-all/<name>.log`（git には 入れない）。
