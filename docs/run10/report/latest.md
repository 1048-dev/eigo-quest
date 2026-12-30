# check:all レポート（さいごの 実行）

- 日時: 2026-12-30T17:01:15.819Z
- コミット: ec609824 改善ループ 248: L491 クイズの 黒板は A と B の 文（ループ 163 の きまり・声 0）（コミット前の 変更あり）
- コマンド: `npm run check:all -- --only a11y,kana-ui,xbrowser,links,bundle`
- けっか: **PASS**（5 PASS / 0 FAIL / 0 SKIP）・ぜんぶで 20m19s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | アクセシビリティ（axe） | ✅ PASS | 29 pages・critical/serious 0・moderate/minor 0 | 4m35s |  |
| 2 | 小1〜2 の 画面に 漢字が ない（run20 D） | ✅ PASS | 55 screens・kanji 0・errors 0・kanji-kids ok | 3m14s |  |
| 3 | ちがう ブラウザ（WebKit・Firefox） | ✅ PASS | 14 scenarios・fail 0（webkit,firefox） | 9m35s |  |
| 4 | 内部リンク | ✅ PASS | 4151 URLs（画面 32）・broken 0・crawl errors 0 | 2m49s |  |
| 5 | JS の 大きさ（/map・/lesson ≤ 230 kB） | ✅ PASS | /map 211/230 kB・/lesson/[lessonNo] 230/230 kB | 2s |  |

### ループ 248: さきの 実行（`--skip tsc,vitest`・`.tmp/checkall248.log`・66m10s）— E2E の あと ディスクの あき 550 MB で とまった → 上の 5 ステップを やりなおした

| # | name | result | count | time |
|---|---|---|---|---|
| 1 | english:lint（ぜんぶ） | ✅ PASS | 199828 strings / 1761 units・error 0 | 20s |
| 2 | next build | ✅ PASS | 102 routes | 7m39s |
| 3 | データの 確認（Phase 2） | ✅ PASS | レッスン 1,200・テスト 2,719・問題の ある データ 0 | 3m12s |
| 4 | 絵文字 | ✅ PASS | 問題 0 | 3m06s |
| 5 | 画面の 描画（Phase 3） | ✅ PASS | 描画 380,879・問題 0 | 3m59s |
| 6 | DB 停止の スモーク | ✅ PASS | 125 OK / 0 NG | 6m53s |
| 7 | E2E（本物の DB・Phase 4） | ✅ PASS | worlds 40/40・checks 345 OK / 0 NG | 40m59s |

tsc（`--incremental false`）と vitest 4 shard は さきに PASS（L491 の ループ 163 の きまりを なおした あと 4 ファイル やりなおし PASS）。

## JS の 大きさ（First Load JS）

| ページ | First Load JS | 予算 |
|---|---|---|
| /map | 211 kB | 230 kB ✅ |
| /lesson/[lessonNo] | 230 kB | 230 kB ✅ |

## くわしい レポート

- 英語チェック: [english-lint.md](english-lint.md)
- アクセシビリティ: [a11y.md](a11y.md)
- 小1〜2 の 画面の 漢字: [kana-ui.md](kana-ui.md)
- ちがう ブラウザ（WebKit・Firefox）: [cross-browser.md](cross-browser.md)
- 内部リンク: [links.md](links.md)

ログ（ステップごと）は `.data/check-all/<name>.log`（git には 入れない）。
