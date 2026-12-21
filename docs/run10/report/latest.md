# check:all レポート（さいごの 実行）

- 日時: 2026-12-21T10:12:32.959Z
- コミット: 2b9b120 改善ループ 121: 確認の 道具を あたらしい 文に あわせる・おはなしの 見出しは K で（コミット前の 変更あり）
- コマンド: `npm run check:all -- --only tsc,vitest,render`
- けっか: **PASS**（3 PASS / 0 FAIL / 0 SKIP）・ぜんぶで 15m16s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | tsc | ✅ PASS | 0 errors | 2m04s |  |
| 2 | vitest | ✅ PASS | 4802 passed / 4802 tests（236 files） | 9m51s |  |
| 3 | 画面の 描画（Phase 3） | ✅ PASS | レッスン 1,200・テスト 3,035・おはなし 100・力だめし 5・描画 381,166・問題 0 | 3m17s |  |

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
