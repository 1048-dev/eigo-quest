# check:all レポート（さいごの 実行）

- 日時: 2026-12-05T15:48:02.274Z
- コミット: 711152d FINAL 2: スマホの 入力欄を 16px いじょうに（iPhone の ズーム）・確認スクリプトを エンジンごとに 分けて まとめる（コミット前の 変更あり）
- コマンド: `npm run check:all -- --only build,xbrowser`
- けっか: **FAIL**（1 PASS / 1 FAIL / 0 SKIP）・ぜんぶで 15m57s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | next build | ✅ PASS | 90 routes | 2m51s |  |
| 2 | ちがう ブラウザ（WebKit・Firefox） | ❌ FAIL | 14 scenarios・fail 1（webkit,firefox） | 12m58s | 終了コード 1: CHECK-SUMMARY: 14 scenarios・fail 1（webkit,firefox） |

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
