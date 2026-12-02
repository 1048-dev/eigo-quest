# Run 17 progress

## フェーズ 1: 画像生成の しくみ（scripts/art-generate.ts・docs/run17/prompts.md）（2026-12-02）

- **えらんだ モデル: `gemini-3-pro-image`（Nano Banana Pro・正式版）**。API の モデル一覧（65 こ）で 画像を 出せるのは
  gemini-2.5-flash-image / gemini-3-pro-image(-preview) / gemini-3.1-flash-image(-preview) / gemini-3.1-flash-lite-image の 6 こ（Imagen は 一覧に なし）。
  画質が いちばん 高く、参考画像（ポーズ違いの キャラクターを そろえる）も つかえる Pro の 正式版に した。preview より 正式版を 先に えらぶ ように して いる。
  記録は `.run17-art/state.json` にも ある（`--model` で かえられる）。
- 試しに 1 まい（mon-001 フレア・ドラゴン・1:1）: 15.7 秒・511 KB の JPEG（1024×1024）。白い 背景・全身・文字なし・こわくない → 合格。そのまま つかう。
  API の 呼び出し 1 / 450 回。
- `npm run art:generate`（scripts/art-generate.ts）:
  - プロンプトは docs/run17/prompts.md だけが もと（`## [セクション]` の `` - `キー`: 本文 `` を 読む）。モンスターは monsters.ts の 100 体（種族×属性×レア度）、
    ワールドは worlds.ts の 40（prompts.md に ない ワールドが あれば エラー）。全部で 182 まい（人物 24 + 基本形の 候補 3×5 − 5 = 34、背景 8、ワールド 40、モンスター 100）。
  - 人物の 基本形（haru/riko/kiko/emma の idle・birimo の happy）は 候補 3 まい → 見て `--choose haru-idle=2` で えらぶ → のこりの ポーズは その 絵を 参考画像に して つくる。
  - もう ある ファイルは とばす（つづきから）・進み具合を 表示・429/5xx は まって やりなおし・API の 画像の 呼び出しは 全体で 450 回 まで（429 は 数えない）・
    お金/クォータ（請求・無料枠 0・1 日の 上限）の エラーなら きれいに やめて docs/run17/OWNER-TODO.md を 書く。
  - 不合格は `--reject <キー> --reason "..."`（.run17-art/rejects/ に うつし docs/run17/rejects.md に 記録）。1 キー 3 回 まで（こえる ときは `--force`）。
  - キーは ヘッダー（x-goog-api-key）で 送る＝ URL・ログに 出ない。表示も しない。
  - 作業フォルダ `.run17-art/`（生の 画像・候補・state）は .gitignore の `.run[0-9]*-*/` で git に 入らない。
- prompts.md: BRIEF の 人物・モンスター・背景の 説明（オーナーの 一覧は 依頼文に 入って いなかったので BRIEF の Image list を もとに した）を 英語に して、
  共通の スタイル（高品質な 3D アニメ映画風・リムライト・オリジナル・文字なし）・切りぬき用（白背景・全身）・参考画像用の 文を 足した。
- tsc・vitest（2,926 件）・next build: 合格。
- つぎ: 人物の 基本形の 候補 15 まいを つくって 見て えらぶ → ポーズ違い → 背景・ワールド・モンスター。
