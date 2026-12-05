# check:all レポート（さいごの 実行）

- 日時: 2026-12-05T16:22:27.456Z
- コミット: ab09ca8 FINAL 2: とうろく・ログインで JS の まえに 入った 文字を すてない（WebKit で メールが きえた）（コミット前の 変更あり）
- コマンド: `npm run check:all -- --only xbrowser`
- けっか: **FAIL**（0 PASS / 1 FAIL / 0 SKIP）・ぜんぶで 20m23s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | ちがう ブラウザ（WebKit・Firefox） | ❌ FAIL | 14 scenarios・fail 1（webkit,firefox） | 20m16s | 終了コード 1: CHECK-SUMMARY: 14 scenarios・fail 1（webkit,firefox） |

## JS の 大きさ（First Load JS）

| ページ | First Load JS | 予算 |
|---|---|---|
| /map | 217 kB | 230 kB ✅ |
| /lesson/[lessonNo] | 219 kB | 230 kB ✅ |

## くわしい レポート

- 英語チェック: [english-lint.md](english-lint.md)
- アクセシビリティ: [a11y.md](a11y.md)
- 小1〜2 の 画面の 漢字: [kana-ui.md](kana-ui.md)
- ちがう ブラウザ（WebKit・Firefox）: [cross-browser.md](cross-browser.md)
- 内部リンク: [links.md](links.md)

ログ（ステップごと）は `.data/check-all/<name>.log`（git には 入れない）。
