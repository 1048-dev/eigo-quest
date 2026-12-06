# check:all レポート（さいごの 実行）

- 日時: 2026-12-06T10:16:37.136Z
- コミット: 3d802a5 FINAL 11: 本番の 確認スクリプト final11-prod-verify（ヘッダー・アイコン・フォント・課金オフ・声・おためしで 18（コミット前の 変更あり）
- コマンド: `npm run check:all`
- けっか: **FAIL**（11 PASS / 3 FAIL / 0 SKIP）・ぜんぶで 71m56s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | english:lint（ぜんぶ） | ✅ PASS | 197805 strings / 1716 units・error 0 warn 505 info 713 | 19s |  |
| 2 | tsc | ✅ PASS | 0 errors | 19s |  |
| 3 | vitest | ✅ PASS | 3190 passed / 3190 tests（124 files） | 3m34s |  |
| 4 | next build | ✅ PASS | 101 routes | 3m29s |  |
| 5 | データの 確認（Phase 2） | ✅ PASS | レッスン 1,200・テスト 2,719・問題 442,929・おはなし 100・力だめし 5・問題の ある データ 0 | 3m45s |  |
| 6 | 絵文字（Unicode 14+・おなじ 絵・文字・絵にできない ことば） | ✅ PASS | レッスン 1,200・ことばとうごき 9,614・テスト 2,719・問題 256,020・絵を えらぶ 問題 34,214・としょかんと力だめし 144・ファイル 460・問題 0 | 3m41s |  |
| 7 | 画面の 描画（Phase 3） | ✅ PASS | レッスン 1,200・テスト 3,035・おはなし 100・力だめし 5・描画 381,211・問題 0 | 3m16s |  |
| 8 | DB 停止の スモーク | ❌ FAIL | 124 OK / 1 NG | 10m48s | 終了コード 1: ✗ 10 この 問題: |
| 9 | E2E（本物の DB・Phase 4） | ❌ FAIL | worlds 32/40・checks 286 OK / 14 NG・1485s | 27m33s | 終了コード 1: レポート: docs\run10\report\e2e.md・失敗の スクリーンショット 11 まい（docs\run10\report\e2e-failures） |
| 10 | アクセシビリティ（axe） | ❌ FAIL | 28 pages・critical/serious 1・moderate/minor 0 | 1m38s | 終了コード 1: [9/25] ✖ まとめ動画1 /recap/1: color-contrast(1) |
| 11 | 小1〜2 の 画面に 漢字が ない（run20 D） | ✅ PASS | 45 screens・kanji 0・errors 0・L500 ok | 2m44s |  |
| 12 | ちがう ブラウザ（WebKit・Firefox） | ✅ PASS | 14 scenarios・fail 0（webkit,firefox） | 8m01s |  |
| 13 | 内部リンク | ✅ PASS | 4244 URLs（画面 30）・broken 0・crawl errors 0 | 2m39s |  |
| 14 | JS の 大きさ（/map・/lesson ≤ 230 kB） | ✅ PASS | /map 195/230 kB・/lesson/[lessonNo] 224/230 kB | 3s |  |

## JS の 大きさ（First Load JS）

| ページ | First Load JS | 予算 |
|---|---|---|
| /map | 195 kB | 230 kB ✅ |
| /lesson/[lessonNo] | 224 kB | 230 kB ✅ |

## くわしい レポート

- 英語チェック: [english-lint.md](english-lint.md)
- アクセシビリティ: [a11y.md](a11y.md)
- 小1〜2 の 画面の 漢字: [kana-ui.md](kana-ui.md)
- ちがう ブラウザ（WebKit・Firefox）: [cross-browser.md](cross-browser.md)
- 内部リンク: [links.md](links.md)

ログ（ステップごと）は `.data/check-all/<name>.log`（git には 入れない）。
