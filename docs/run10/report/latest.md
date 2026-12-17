# check:all レポート（さいごの 実行）

- 日時: 2026-12-17T08:51:26.708Z
- コミット: f60cc84 改善ループ 38: フレーズブックを つくりなおす・「ばめん」の きまりの 漢字を 文字の 番号に・本番の 確認・BACKLOG（コミット前の 変更あり）
- コマンド: `npm run check:all -- --only tsc,vitest,build,render,xbrowser,bundle`
- けっか: **PASS**（6 PASS / 0 FAIL / 0 SKIP）・ぜんぶで 34m26s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | tsc | ✅ PASS | 0 errors | 2m24s |  |
| 2 | vitest | ✅ PASS | 3512 passed / 3512 tests（160 files） | 4m42s |  |
| 3 | next build | ✅ PASS | 102 routes | 10m19s |  |
| 4 | 画面の 描画（Phase 3） | ✅ PASS | レッスン 1,200・テスト 3,035・おはなし 100・力だめし 5・描画 381,171・問題 0 | 4m01s |  |
| 5 | ちがう ブラウザ（WebKit・Firefox） | ✅ PASS | 14 scenarios・fail 0（webkit,firefox） | 12m52s |  |
| 6 | JS の 大きさ（/map・/lesson ≤ 230 kB） | ✅ PASS | /map 202/230 kB・/lesson/[lessonNo] 229/230 kB | 5s |  |

## JS の 大きさ（First Load JS）

| ページ | First Load JS | 予算 |
|---|---|---|
| /map | 202 kB | 230 kB ✅ |
| /lesson/[lessonNo] | 229 kB | 230 kB ✅ |

## くわしい レポート

- 英語チェック: [english-lint.md](english-lint.md)
- アクセシビリティ: [a11y.md](a11y.md)
- 小1〜2 の 画面の 漢字: [kana-ui.md](kana-ui.md)
- ちがう ブラウザ（WebKit・Firefox）: [cross-browser.md](cross-browser.md)
- 内部リンク: [links.md](links.md)

ログ（ステップごと）は `.data/check-all/<name>.log`（git には 入れない）。
