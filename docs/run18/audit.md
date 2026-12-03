# run18 ステップ 1: のこって いる 古い SVG の 景色・小物の 一覧（audit）

- しらべ方: `npx next build` → `npx tsx scripts/run18-audit-screens.ts`（DB なしの next start・おためしモード）。
  スマホ 430×932・タブレット 1024×768 で、welcome / who / dashboard / arena / gacha / ranking / recap/1 / library（トップ・story・chant・talk）/
  yearly / test（check-1・boss-1-30）/ parent / guide / lesson/1（せんせい → カード → うごこう → フォニックス → がっこう → はつおん）/
  map（ワールド 1・2、9〜11、24〜26、37〜39 を localStorage の おためしの きろくで ひらいて 下まで スクロール）。
- スクリーンショット: `docs/run18/screens/before/`（`<幅>-<ページ>.jpg`・マップは `<幅>-map-wNN-XX.jpg`）。ログ: `docs/run18/screens/before/log.txt`。
- 1 まいずつ 目で 見て、run17 の 3DCG 風の 絵（背景・人物・モンスター）と 合って いない SVG を ひろった。
- メモ: マップを 何十回も 読みなおすと ヘッドレスの Chromium が とじる ことが あった（SVG の フィルターが 多い ため と 思われる）。
  スクリプトは マップの 状態ごとに ブラウザを 立ちあげなおす ように した。絵に かえれば フィルターが へるので 軽く なる 見こみ。

## A. 本番で 見えて いる 古い SVG（かえる もの）

| # | 小物 | 見える 場所（スクリーンショット） | コード | 1 画面の 数・問題 |
|---|------|------------------------------|------|----------------|
| 1 | **石の レリーフの かべ（彫った 文字「E F」「cat」「have」など・苔・うずまき）** | マップの ぜんぶの ワールド（430-map-w01-02〜14・w10・w25・w38、1024-map-*） | `src/components/scene/CinematicScenery.tsx:167` `RuinRelief` ← `src/components/map/WorldMap.tsx:242`（文字は `WORLD_THEMES[*].glyphs` 22〜62 行） | 4 ステージに 1 つ。平らな 2D で 3DCG の 背景から 浮く。**文字が つぶれて 読めない**（Georgia の 太字に フィルター）。左右の ふちで 半分 切れる（x が 画面の そと） |
| 2 | **クリスタル（緑・青・紫・金の 結晶）** | マップ ぜんぶ（430-map-w01-02「緑の 結晶」など） | `CinematicScenery.tsx:298` `Crystals` ← `WorldMap.tsx:286` | 3 ステージに 1 つ。ベタぬりの 三角。**ワールド 2 の 名前プレートに 重なる**（430-map-w01-10） |
| 3 | **シダ（手前の 葉）** | マップ ぜんぶ（左右の ふち） | `CinematicScenery.tsx:151` `Fern` ← `WorldMap.tsx:292` | 5 ステージに 1 つ。ぼかした 緑の だ円。町・海・空の ワールドでも ジャングルの シダ |
| 4 | **古代樹（奥・手前の ぼかした 木）** | マップ ぜんぶ（暗い 緑の かたまり） | `CinematicScenery.tsx:48` `AncientTree` ← `WorldMap.tsx:241, 244` | 4 ステージに 3 つ。ぼやけた 緑の しみに 見える。町（W2）・そら（W9）・海（W10）でも 同じ 木 |
| 5 | **霧の 帯** | マップ ぜんぶ（横に 白っぽい 帯） | `CinematicScenery.tsx:254` `Fog` ← `WorldMap.tsx:246` | 3 ステージに 1 本。帯が はっきり 見えて 画面を 横切る 線に 見える → うすく する か、絵の 霧に |
| 6 | **宝箱（まとめテスト MINI の ステージ）** | マップ（430-map-w01-03・w10-05・w25-03） | `WorldMap.tsx:119-133` `Node` の `case "MINI"`（rect と path の 箱） | ステージの しるし。平らな 茶色の 四角で 3DCG に 合わない |
| 7 | **神殿の 門（ボスの ステージ）** | マップ（430-map-w01-10「BOSS」） | `CinematicScenery.tsx:200` `TempleGate` ← `WorldMap.tsx:139` | 小さく（s=0.42）て 何か わからない。**つぎの ワールドの 絵と 名前プレートに 重なる** |
| 8 | **召喚の 魔法陣（金の 線・六芒星・A〜L の 文字）** | ガチャ（430-gacha・1024-gacha の 祭壇） | `src/app/gacha/page.tsx:94-105` | 線だけの 2D。祭壇の まんなかの いちばん 目立つ 場所 |
| 9 | **足もとの 魔法陣（金の だ円・A〜H）と 平らな 舞台** | ぜんぶの ページの いちばん 下の パレード（430-who・430-lesson-01・1024-welcome） | `src/components/scene/CharacterParade.tsx:49-53`（`MagicCircle` `CinematicScenery.tsx:284`・舞台の グラデーション） | 3DCG の 人物が 黒い 平らな 床に 立って いる。線の 魔法陣が 安っぽい |

## B. のこして よい もの（絵と 合って いる・UI の 部品）

| 部品 | 場所 | 判断 |
|------|------|------|
| 光の 粒（`Motes`） | マップ `WorldMap.tsx:344`・HeroScene `HeroScene.tsx:160`・パレード | 小さく 光るだけ。3DCG の 絵の 上でも 合う → のこす |
| ビネット・接地の 影 | HeroScene | のこす |
| マップの ステージ（金の わくの 宝玉・五角形の 復習クエスト） | `WorldMap.tsx:97-118` | つやの ある 立体の しるしで、絵の 上でも 読みやすい。番号が 大事 → のこす（宝箱・ボスだけ 絵に） |
| 石の 参道 | `WorldMap.tsx:258-263` | ほぼ 合って いる。新しい 絵と ならべて 見て、浮いたら 色だけ 直す（ステップ 4） |
| ワールド名の 金の プレート・「ここ！」 | `WorldMap.tsx:248-252, 337-340` | UI → のこす |
| 時計の 円（エマ先生）・レーダー（ステータス）・LINE ボタン | `VirtualClassroom.tsx:163`・`MasteryRadar.tsx`・`LineLoginButton.tsx` | UI → のこす |
| まとめ（recap）の 動画わくの 🎬 | `/recap/1` | 絵文字の 仮の しるし（SVG では ない）。こんかいは 対象外 |

## C. 絵が ない ときだけ 出る SVG（予備・そのまま のこす）

- `HeroScene.tsx:177-226` `SvgScenery`（空・山・神殿・古代樹・レリーフ・石だたみ・魔法陣）… 6 つの 背景の 絵が あるので 本番では 出ない。
- `FieldBackdrop.tsx:43-94` `SvgBackdrop` … bg-welcome の 絵が あるので 出ない。
- `CharacterParade.tsx:43-48` の レリーフ … 立ち絵が ある ときは 出ない。
- `HeroScene.tsx:158-159` の シダ … 背景の 絵が ある ときは 出ない。

## D. 古い 小物が ない ページ

welcome（ヒーローは 絵）・who・dashboard・arena・ranking・library（4 ページ）・yearly・test（check / boss）・parent・guide（1 枚の HTML）・
lesson の 各ステップ（UI だけ）。これらは パレードの 魔法陣（A-9）だけ が 古い SVG。

## E. ステップ 2 で つくる 絵（案・API 80 回 以内）

すべて 白い 背景で 生成 → rembg で 切りぬき → WebP（`public/art/props/`）。**文字は かかせない**（レリーフは 文字なしで、アプリで 彫った 文字を 重ねる）。

| 絵 | まい数 | 用途 |
|----|------|------|
| `relief-wall-a` / `relief-wall-b`（苔の ついた 古い 石板・まんなかに 文字なしの へこんだ 面） | 2 | A-1（文字は CSS/SVG の 彫りこみ文字で 重ねる） |
| `crystal-sapphire` / `-amethyst` / `-emerald` / `-topaz` | 4 | A-2 |
| `fern-a` / `fern-b` | 2 | A-3 |
| 木（ワールドの 種類ごと: ジャングルの 古代樹・町の 街路樹/ランタン・海の サンゴ/岩・空の 浮き岩・砂漠の サボテン・雪の 針葉樹・洞くつの きのこ・遺跡の 柱） | 8〜12 | A-4（ワールドに 合わない 木を やめる） |
| `chest-closed`（金具の 宝箱。ロックは CSS で くらく） | 1 | A-6 |
| `boss-gate`（ボスの 神殿の 門・光る 入り口） | 1 | A-7 |
| `summon-circle`（上から 見た 光る 魔法陣・石の 祭壇の 床） | 1 | A-8 |
| `stage-floor`（パレード用の 石の 円い 舞台・やわらかい 光） | 1 | A-9 |
| 合計（つくりなおし 用の よゆうを 入れて） | 約 20〜24 まい・つくりなおし 込みで 40〜60 回 | 上限 80 回 |

霧（A-5）は 絵に せず、帯を うすく・ふちを ぼかす 調整で 対応する 予定（ステップ 4）。
