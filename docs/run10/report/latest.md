# check:all レポート（ループ 253・ディスクが 0.55〜1.4 GB しか なく、700 MB の とめで いくつかに わけて 走らせた。FAIL は ぜんぶ「ディスクで とめた（ステップは 走って いない）」で、そのあと べつの 回で PASS。tsc と vitest は べつに PASS）

### ① --skip tsc,vitest,e2e（english-lint・build。data の まえで ディスク 547 MB で とまった）

```
  → PASS  199867 strings / 1761 units・error 0 warn 533 info 715  19s
  → PASS  102 routes  8m09s
name                      result  count                                                   time 
------------------------  ------  ------------------------------------------------------  -----
english:lint（ぜんぶ）    PASS    199867 strings / 1761 units・error 0 warn 533 info 715  19s  
next build                PASS    102 routes                                              8m09s
データの 確認（Phase 2）  FAIL    -                                                       0ms  

けっか: FAIL（8m31s）→ docs\run10\report\latest.md
```

### ② --only data,emoji,render,smoke-offline,a11y,kana-ui,xbrowser,links,bundle（a11y の まえで 671 MB で とまった）

```
name                                                         result  count                                                                                                                                      time 
-----------------------------------------------------------  ------  -----------------------------------------------------------------------------------------------------------------------------------------  -----
データの 確認（Phase 2）                                     PASS    レッスン 1,200・テスト 2,719・問題 442,929・おはなし 100・力だめし 5・問題の ある データ 0                                                 3m09s
絵文字（Unicode 14+・おなじ 絵・文字・絵にできない ことば）  PASS    レッスン 1,200・ことばとうごき 9,614・テスト 2,719・問題 256,020・絵を えらぶ 問題 35,188・としょかんと力だめし 144・ファイル 516・問題 0  3m08s
画面の 描画（Phase 3）                                       PASS    レッスン 1,200・テスト 3,035・おはなし 100・力だめし 5・描画 380,879・問題 0                                                               3m49s
DB 停止の スモーク                                           PASS    125 OK / 0 NG                                                                                                                              6m55s
アクセシビリティ（axe）                                      FAIL    -                                                                                                                                          0ms  

けっか: FAIL（17m03s）→ docs\run10\report\latest.md
```

### ③ --only a11y,kana-ui,xbrowser,links,bundle（kana-ui の まえで 643 MB で とまった）

```
name                                     result  count                                           time 
---------------------------------------  ------  ----------------------------------------------  -----
アクセシビリティ（axe）                  PASS    29 pages・critical/serious 0・moderate/minor 0  4m32s
小1〜2 の 画面に 漢字が ない（run20 D）  FAIL    -                                               0ms  

けっか: FAIL（4m35s）→ docs\run10\report\latest.md
```

### ④ 声の パックを けして（deploy-prod --slim・336 MB）--only kana-ui,xbrowser,links,bundle

```
name                                     result  count                                           time  
---------------------------------------  ------  ----------------------------------------------  ------
小1〜2 の 画面に 漢字が ない（run20 D）  PASS    55 screens・kanji 0・errors 0・kanji-kids ok    6m14s 
ちがう ブラウザ（WebKit・Firefox）       PASS    14 scenarios・fail 0（webkit,firefox）          12m45s
内部リンク                               PASS    4151 URLs（画面 32）・broken 0・crawl errors 0  2m51s 
JS の 大きさ（/map・/lesson ≤ 230 kB）   PASS    /map 214/230 kB・/lesson/[lessonNo] 230/230 kB  2s    

けっか: PASS（21m57s）→ docs\run10\report\latest.md
```

### ⑤ `.next` を けして --only e2e

```
name                       result  count                                      time  
-------------------------  ------  -----------------------------------------  ------
E2E（本物の DB・Phase 4）  PASS    worlds 40/40・checks 344 OK / 0 NG・1928s  34m55s

けっか: PASS（34m59s）→ docs\run10\report\latest.md
```

---

# check:all レポート（さいごの 実行）

- 日時: 2026-12-31T04:34:40.102Z
- コミット: 7a643cf9 改善ループ 253: PROGRESS（とちゅう）（コミット前の 変更あり）
- コマンド: `npm run check:all -- --only e2e`
- けっか: **PASS**（1 PASS / 0 FAIL / 0 SKIP）・ぜんぶで 34m59s

| # | name | result | count | time | note |
|---|---|---|---|---|---|
| 1 | E2E（本物の DB・Phase 4） | ✅ PASS | worlds 40/40・checks 344 OK / 0 NG・1928s | 34m55s |  |

## JS の 大きさ（First Load JS）

| ページ | First Load JS | 予算 |
|---|---|---|
| /map | 214 kB | 230 kB ✅ |
| /lesson/[lessonNo] | 230 kB | 230 kB ✅ |

## くわしい レポート

- 英語チェック: [english-lint.md](english-lint.md)
- アクセシビリティ: [a11y.md](a11y.md)
- 小1〜2 の 画面の 漢字: [kana-ui.md](kana-ui.md)
- ちがう ブラウザ（WebKit・Firefox）: [cross-browser.md](cross-browser.md)
- 内部リンク: [links.md](links.md)

ログ（ステップごと）は `.data/check-all/<name>.log`（git には 入れない）。
