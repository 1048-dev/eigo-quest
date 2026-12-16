# check:all レポート（さいごの 実行）

- 日時: 2026-12-16T11:32:28.381Z
- コミット: 4281e39 改善ループ 32: 手元の ビルドの メモリを へらす（webpack の キャッシュなし・ヒープは 小さい ほうから 2.5 GB。E2E の（コミット前の 変更あり）
- コマンド: `npm run check:all -- --only xbrowser`
- けっか: **PASS**（1 PASS / 0 FAIL / 0 SKIP）・ぜんぶで 18m29s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | ちがう ブラウザ（WebKit・Firefox） | ✅ PASS | 14 scenarios・fail 0（webkit,firefox） | 18m24s |  |

## JS の 大きさ（First Load JS）

| ページ | First Load JS | 予算 |
|---|---|---|
| /map | 201 kB | 230 kB ✅ |
| /lesson/[lessonNo] | 229 kB | 230 kB ✅ |

## くわしい レポート

- 英語チェック: [english-lint.md](english-lint.md)
- アクセシビリティ: [a11y.md](a11y.md)
- 小1〜2 の 画面の 漢字: [kana-ui.md](kana-ui.md)
- ちがう ブラウザ（WebKit・Firefox）: [cross-browser.md](cross-browser.md)
- 内部リンク: [links.md](links.md)

ログ（ステップごと）は `.data/check-all/<name>.log`（git には 入れない）。
