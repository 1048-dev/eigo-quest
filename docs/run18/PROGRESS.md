# Run 18 progress

## run18 P1: のこって いる 古い SVG の 景色・小物を しらべた（audit）— 2026-12-03

- 新しい スクリプト `scripts/run18-audit-screens.ts`（DB なしの next start・おためしモード・Playwright）で、スマホ 430・タブレット 1024 の スクリーンショットを とった
  → `docs/run18/screens/before/`（JPEG 約 11 MB）。ページ: welcome・who・dashboard・arena・gacha・ranking・recap/1・library（トップ・story・chant・talk）・
  yearly・test（check-1・boss-1-30）・parent・guide・lesson/1 の ステップ（せんせい〜はつおん。クイズから 先は こたえが いるので ここまで）・
  map（localStorage の おためしの きろくで ワールド 1〜2・9〜11・24〜26・37〜39 を ひらいて 下まで スクロール）。
- 1 まいずつ 見て、一覧を `docs/run18/audit.md` に まとめた。**本番で 見えて いる 古い SVG は 9 しゅるい**:
  1. 石の レリーフの かべ（彫った 文字「E F」「cat」など）— マップ（`WorldMap.tsx:242` → `RuinRelief`）。文字が つぶれて 読めない・画面の ふちで 切れる
  2. クリスタル — マップ（`WorldMap.tsx:286`）。ワールド 2 の 名前プレートに 重なる ところが あった
  3. シダ — マップ（`WorldMap.tsx:292`）
  4. 古代樹（ぼかした 木）— マップ（`WorldMap.tsx:241, 244`）。町・空・海の ワールドでも ジャングルの 木
  5. 霧の 帯 — マップ（`WorldMap.tsx:246`）
  6. 宝箱（まとめテストの ステージ）— マップ（`WorldMap.tsx:119-133`）
  7. 神殿の 門（ボスの ステージ）— マップ（`WorldMap.tsx:139` → `TempleGate`）。小さく、つぎの ワールドの 絵と プレートに 重なる
  8. 召喚の 魔法陣（線の 六芒星・A〜L）— ガチャ（`src/app/gacha/page.tsx:94-105`）
  9. 足もとの 魔法陣（A〜H）と 平らな 舞台 — ぜんぶの ページの 下の パレード（`CharacterParade.tsx:49-53`）
- のこして よい もの: 光の 粒・ビネット・マップの 宝玉と 五角形の ステージ（番号が 読みやすい）・石の 参道（あとで 新しい 絵と ならべて 色だけ 見なおす）・
  ワールド名の プレート・UI の SVG（時計の 円・レーダー・LINE ボタン）。HeroScene / FieldBackdrop / パレードの レリーフの SVG は 絵が ない ときの 予備で、本番では 出て いない。
- ステップ 2 で つくる 絵の 案（約 20〜24 まい・つくりなおし 込みで 40〜60 回・上限 80 回）も audit.md に 書いた。レリーフは 文字なしで つくり、文字は アプリで 重ねる。
- 気づいた こと: マップを 何十回も 読みなおすと ヘッドレスの Chromium が とじる ことが あった（SVG の フィルターが 多い ため と 思われる）。スクリプトは マップの 状態ごとに ブラウザを 立ちあげなおす ように した。
- 秘密の ファイルは つかって いない（ローカルだけ）。Gemini の 呼び出しは まだ 0 回。
- tsc・vitest（104 ファイル・2,929 件）・next build: 合格。

## run18 P2・P3: 小物の 絵を つくった ＋ レリーフの 文字は アプリで 重ねる — 2026-12-03

### P2 小物の 絵（23 まい・Gemini 26 回 / 上限 80 回）

- `scripts/art-generate.ts` に `--run 18` を 足した（作業は `.run18-art/`・上限 80 回・モデルは run17 と 同じ **gemini-3-pro-image**・
  共通の 文は run17 の `style` ＋ 新しい `prop-base`（白い 背景・1 つだけ・文字/ルーン なし））。プロンプトは `docs/run18/prompts.md`。
- 新しい `scripts/art-props.py`（run17 の venv）: rembg（isnet-general-use）で 切りぬき → 余白を 切る → WebP → `public/art/props/`（23 ファイル・約 1.0 MB）・
  一覧 `src/lib/art/propsManifest.ts`（大きさ つき）・コンタクトシート `docs/run18/sheets/props-raw.jpg` / `props-final.jpg`。
- つくった もの: レリーフの かべ 2（文字なし）・クリスタル 4（青・紫・緑・金）・シダ 2・木 11（ジャングル・オーク・針葉樹・ヤシ・桜・サボテン・サンゴ・
  きのこ・浮き岩・街灯・遺跡の 柱 → ワールドの 種類ごとに つかいわける）・宝箱・ボスの 門・召喚の 魔法陣（石の 台・ルーン なし）・パレードの 石の 舞台。
- 1 まいずつ 見て、3 まい つくりなおした（`docs/run18/rejects.md`）:
  - `relief-wall-b` … 墓石に 見えた → 横長の 神殿の かべの かけらに
  - `boss-gate` … rembg が 光る 入り口を けして 空っぽの 門に なった（下が あいて いて 穴うめも きかない）→ 光る 宝石の ついた 石の とびらに
  - `tree-lantern` … rembg で 下の しげみが すけた → 植木ばちに
  - （切りぬきの あとで 色の ある ピクセルを もどす 方法も ためしたが、なおらなかったので やめて プロンプトを かえた）
- どの 絵にも 文字・数字・ルーンは ない（ボスの 門の かざりは 四角・三角・丸だけ）。
- `src/lib/art/renderedArt.ts` に `propArt(key)`（ない 小物は undefined → SVG に もどる）を 足した。

### P3 レリーフの 文字（計画と しくみ: `docs/run18/letters-overlay.md`）

- かべの 絵は 文字なしの へこんだ 面。面の 位置を `src/lib/art/reliefPanels.ts`（`RELIEF_PANELS`）に 書き、`layoutCarvedGlyphs` で 文字を ならべる。
- `src/components/scene/CarvedLetters.tsx`: `CarvedLetters`（光・影・みぞの 3 まいの `<text>` で 彫った 見え方。SVG フィルターは つかわない＝軽い）と
  `ReliefWallArt`（絵 ＋ 文字。原点は 今の `RuinRelief` と 同じ。絵が ない ときは `RuinRelief`）。書体は 読みやすい 太い サンセリフ。
- たしかめ: `scripts/run18-relief-preview.ts` → `docs/run18/sheets/relief-letters.jpg`。大きい 版は くっきり 彫って 見える。
  マップの 大きさ（はば 96）だと `research`・`however` が 小さい ので、ステップ 4 では はば 110 前後に する（計画に 書いた）。
- テスト `tests/run18-props.test.tsx`（5 件）: 小物の ファイルが ぜんぶ ある・40 ワールド ぜんぶの 文字が 2 しゅるいの かべの 面から はみださず 6 以上の 大きさ・
  フィルターなし・つづりが そのまま 出る。
- マップへの くみこみ（古い SVG の いれかえ）は まだ（ステップ 4）。
- tsc・vitest（105 ファイル・2,934 件）・next build: 合格。生の 絵（`.run18-art/`）は git に 入れて いない。キーは 表示・保存して いない。
