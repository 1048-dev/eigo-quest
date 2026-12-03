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
