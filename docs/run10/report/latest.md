# check:all レポート（ループ 254・ディスクの ため E2E だけ べつの 回に わけた。tsc と vitest は べつに PASS）

### ① --skip tsc,vitest,e2e（english-lint・build・data・emoji・render・smoke・a11y・kana-ui・xbrowser・links・bundle）

```
  → PASS  199867 strings / 1761 units・error 0 warn 533 info 715  19s
  → PASS  102 routes  7m37s
  → PASS  レッスン 1,200・テスト 2,719・問題 442,929・おはなし 100・力だめし 5・問題の ある データ 0  3m08s
  → PASS  レッスン 1,200・ことばとうごき 9,614・テスト 2,719・問題 256,020・絵を えらぶ 問題 35,188・としょかんと力だめし 144・ファイル 516・問題 0  3m08s
  → PASS  レッスン 1,200・テスト 3,035・おはなし 100・力だめし 5・描画 380,879・問題 0  3m55s
  → PASS  125 OK / 0 NG  6m54s
  → PASS  29 pages・critical/serious 0・moderate/minor 0  4m35s
  → PASS  55 screens・kanji 0・errors 0・kanji-kids ok  3m15s
  → PASS  14 scenarios・fail 0（webkit,firefox）  9m16s
  → PASS  4151 URLs（画面 32）・broken 0・crawl errors 0  2m49s
  → PASS  /map 215/230 kB・/lesson/[lessonNo] 230/230 kB  2s
name                                                         result  count                                                                                                                                      time 
-----------------------------------------------------------  ------  -----------------------------------------------------------------------------------------------------------------------------------------  -----
english:lint（ぜんぶ）                                       PASS    199867 strings / 1761 units・error 0 warn 533 info 715                                                                                     19s  
next build                                                   PASS    102 routes                                                                                                                                 7m37s
データの 確認（Phase 2）                                     PASS    レッスン 1,200・テスト 2,719・問題 442,929・おはなし 100・力だめし 5・問題の ある データ 0                                                 3m08s
絵文字（Unicode 14+・おなじ 絵・文字・絵にできない ことば）  PASS    レッスン 1,200・ことばとうごき 9,614・テスト 2,719・問題 256,020・絵を えらぶ 問題 35,188・としょかんと力だめし 144・ファイル 516・問題 0  3m08s
画面の 描画（Phase 3）                                       PASS    レッスン 1,200・テスト 3,035・おはなし 100・力だめし 5・描画 380,879・問題 0                                                               3m55s
DB 停止の スモーク                                           PASS    125 OK / 0 NG                                                                                                                              6m54s
アクセシビリティ（axe）                                      PASS    29 pages・critical/serious 0・moderate/minor 0                                                                                             4m35s
小1〜2 の 画面に 漢字が ない（run20 D）                      PASS    55 screens・kanji 0・errors 0・kanji-kids ok                                                                                               3m15s
ちがう ブラウザ（WebKit・Firefox）                           PASS    14 scenarios・fail 0（webkit,firefox）                                                                                                     9m16s
内部リンク                                                   PASS    4151 URLs（画面 32）・broken 0・crawl errors 0                                                                                             2m49s
JS の 大きさ（/map・/lesson ≤ 230 kB）                       PASS    /map 215/230 kB・/lesson/[lessonNo] 230/230 kB                                                                                             2s   

けっか: PASS（45m01s）→ docs\run10\report\latest.md
```

### ② `.next` を けして --only e2e

```
name                       result  count                                      time  
-------------------------  ------  -----------------------------------------  ------
E2E（本物の DB・Phase 4）  PASS    worlds 40/40・checks 344 OK / 0 NG・1881s  34m10s

けっか: PASS（34m14s）→ docs\run10\report\latest.md
```

---

# check:all レポート（さいごの 実行）

- 日時: 2026-12-31T06:38:53.565Z
- コミット: 8c8fc0ae 改善ループ 254: BACKLOG（上位 10）（コミット前の 変更あり）
- コマンド: `npm run check:all -- --only e2e`
- けっか: **PASS**（1 PASS / 0 FAIL / 0 SKIP）・ぜんぶで 34m14s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | E2E（本物の DB・Phase 4） | ✅ PASS | worlds 40/40・checks 344 OK / 0 NG・1881s | 34m10s |  |

## JS の 大きさ（First Load JS）

| ページ | First Load JS | 予算 |
|---|---|---|
| /map | 215 kB | 230 kB ✅ |
| /lesson/[lessonNo] | 230 kB | 230 kB ✅ |

## くわしい レポート

- 英語チェック: [english-lint.md](english-lint.md)
- アクセシビリティ: [a11y.md](a11y.md)
- 小1〜2 の 画面の 漢字: [kana-ui.md](kana-ui.md)
- ちがう ブラウザ（WebKit・Firefox）: [cross-browser.md](cross-browser.md)
- 内部リンク: [links.md](links.md)

ログ（ステップごと）は `.data/check-all/<name>.log`（git には 入れない）。
