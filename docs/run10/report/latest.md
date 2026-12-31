# check:all レポート（ループ 252・ディスクが 0.6〜1.1 GB しか なく、700 MB の とめで いくつかに わけて 走らせた。FAIL は ぜんぶ「ディスクで とめた（ステップは 走って いない）」で、そのあと べつの 回で PASS。tsc と vitest は べつに PASS）

### ① --skip tsc,vitest,e2e（english-lint・build。data の まえで ディスク 572 MB で とまった）

```
  → PASS  199866 strings / 1761 units・error 0 warn 533 info 715  19s
  → PASS  102 routes  7m35s
name                      result  count                                                   time 
------------------------  ------  ------------------------------------------------------  -----
english:lint（ぜんぶ）    PASS    199866 strings / 1761 units・error 0 warn 533 info 715  19s  
next build                PASS    102 routes                                              7m35s
データの 確認（Phase 2）  FAIL    -                                                       0ms  

けっか: FAIL（7m58s）→ docs\run10\report\latest.md
```

### ② --only data,emoji,render,smoke-offline,a11y,kana-ui,xbrowser,links,bundle（kana-ui の まえで 646 MB で とまった）

```
name                                                         result  count                                                                                                                                      time 
-----------------------------------------------------------  ------  -----------------------------------------------------------------------------------------------------------------------------------------  -----
データの 確認（Phase 2）                                     PASS    レッスン 1,200・テスト 2,719・問題 442,929・おはなし 100・力だめし 5・問題の ある データ 0                                                 3m08s
絵文字（Unicode 14+・おなじ 絵・文字・絵にできない ことば）  PASS    レッスン 1,200・ことばとうごき 9,614・テスト 2,719・問題 256,020・絵を えらぶ 問題 35,188・としょかんと力だめし 144・ファイル 516・問題 0  3m07s
画面の 描画（Phase 3）                                       PASS    レッスン 1,200・テスト 3,035・おはなし 100・力だめし 5・描画 380,879・問題 0                                                               3m43s
DB 停止の スモーク                                           PASS    125 OK / 0 NG                                                                                                                              6m52s
アクセシビリティ（axe）                                      PASS    29 pages・critical/serious 0・moderate/minor 0                                                                                             4m43s
小1〜2 の 画面に 漢字が ない（run20 D）                      FAIL    -                                                                                                                                          0ms  

けっか: FAIL（21m38s）→ docs\run10\report\latest.md
```

### ③ --only kana-ui

```
name                                     result  count                                         time 
---------------------------------------  ------  --------------------------------------------  -----
小1〜2 の 画面に 漢字が ない（run20 D）  PASS    55 screens・kanji 0・errors 0・kanji-kids ok  6m22s

けっか: PASS（6m26s）→ docs\run10\report\latest.md
```

### ④ --only bundle,xbrowser,links（links の まえで 664 MB で とまった）

```
name                                result  count                                   time  
----------------------------------  ------  --------------------------------------  ------
ちがう ブラウザ（WebKit・Firefox）  PASS    14 scenarios・fail 0（webkit,firefox）  18m33s
内部リンク                          FAIL    -                                       0ms   

けっか: FAIL（18m38s）→ docs\run10\report\latest.md
```

### ⑤ --only links,bundle（bundle の まえで 658 MB で とまった → `npx tsx scripts/bundle-budget.ts` を じかに: /map 211/230・/lesson 230/230 kB PASS）

```
name                                    result  count                                           time 
--------------------------------------  ------  ----------------------------------------------  -----
内部リンク                              PASS    4151 URLs（画面 32）・broken 0・crawl errors 0  5m48s
JS の 大きさ（/map・/lesson ≤ 230 kB）  FAIL    -                                               0ms  

けっか: FAIL（5m52s）→ docs\run10\report\latest.md
```

### ⑥ `.next` を けして --only e2e

```
name                       result  count                                      time  
-------------------------  ------  -----------------------------------------  ------
E2E（本物の DB・Phase 4）  PASS    worlds 40/40・checks 344 OK / 0 NG・1902s  34m29s

けっか: PASS（34m33s）→ docs\run10\report\latest.md
```

---

# check:all レポート（さいごの 実行）

- 日時: 2026-12-31T02:15:36.559Z
- コミット: 1774c1e9 改善ループ 252: BACKLOG（上位 10）（コミット前の 変更あり）
- コマンド: `npm run check:all -- --only e2e`
- けっか: **PASS**（1 PASS / 0 FAIL / 0 SKIP）・ぜんぶで 34m33s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | E2E（本物の DB・Phase 4） | ✅ PASS | worlds 40/40・checks 344 OK / 0 NG・1902s | 34m29s |  |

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
