# FINAL オートパイロット（12/5〜12/10）の しんちょく

計画は `night-logs/master/PLAN.md`（これが いちばん つよい）。くわしい きろくは それぞれの run の PROGRESS.md。

## 2026-12-05 run20 A の つづき（ワールド35〜37・L1021〜1110 の ロールプレイ台本）

### やった こと
- run20 が とちゅうで とまって いた（world-35・37 は 書きおえ、world-36 は L1070 まで。レビュー・merge は まだ）ので、さいしょに それを しあげた。
- ワールド36 の シミュレーションの 問題 7 を なおし、のこりの L1071〜1080 を 書いた。
- 3人レビュー（先生／ESL 専門家／声優 を べつべつの エージェントで、ワールドごとに 3人 ＝ 9人）を して、2人 いじょうの 指摘 と 客観的な まちがい を なおした（3ワールドで 約115 か所）。
  きろく: `docs/run20/changes/world-35.md`・`world-36.md`・`world-37.md`。
- `npm run roleplay:merge -- 35 / 36 / 37` で レッスンデータ（content/curriculum/worlds/world-35〜37.json）に 入れた。phrasebook も 作りなおした。
- くわしくは `docs/run20/PROGRESS.md` の さいごの せつ。

### きめた こと
- 目標の 文 そのものに かかる lint の warn（L1095 の 23語・L1032 の いぬの なまえ Biscuit など 7つ）は のこした（english:lint は error 0／warn 484）。
- 3人 レビューの エージェントは ぜんぶ フォアグラウンド（夜の `claude -p` が バックグラウンドの エージェントを とめる ため）。

### たしかめた こと
- シミュレーション: ワールド35・36・37 とも 問題 0。check:data: 問題の ある データ 0。
- tsc 0 エラー。vitest 3033/3034（おちた 1つは まえから ある 絵文字テストの 時間ぎれ。ひとりで うごかすと 成功）。next build 成功。
- check:all（本物の DB・ブラウザ の e2e など）・デプロイは この ステップでは して いない。サーバーは たちあげて いない。

### つぎ
- run20 A: **ワールド23〜28（L661〜840）の 台本が まだ ない。** そのあと ワールド38〜40（L1111〜1200）。
- run20 C（選択肢の 意味の かさなり）・D（小1〜2 の 画面の 漢字）は まだ。
- そのあと PLAN.md の Work list 1（ぜんぶの レッスンの QA）から。

## 2026-12-05 run20 A の つづき（ワールド38〜40・L1111〜1200 の ロールプレイ台本）

### やった こと
- ワールド38〜40 の 台本を 3つの エージェントで 同時に 書き（シミュレーション 問題 0）、3人レビュー（ワールドごとに 先生／ESL 専門家／声優 の 3人 ＝ 9人）を して、
  2人 いじょうの 指摘 と 客観的な まちがい を なおした（3ワールドで 64 か所）。きろく: `docs/run20/changes/world-38.md`・`world-39.md`・`world-40.md`。
- `npm run roleplay:merge -- 38 / 39 / 40` で レッスンデータに 入れた。phrasebook も 作りなおした。
- シミュレーションの チェック: 目標の 文の なかの 引用（L1172 の「I'm Haru」・L1176 の「World 37」）は なまえ／ワールドの チェックから はずした（テスト つき）。
- エンジン: 台本から なりきる 役（「Let's pretend I'm Celeste.」）を とる ように した（run19 の テストが おちた ため）。
- くわしくは `docs/run20/PROGRESS.md` の さいごの せつ。

### きめた こと
- L1184 の もごもご いう セリフは 辞書に ない つづりを やめ、この レッスンの ことば mumble で「What's your mumble mumble season?」に した。L1193 の「goed」は lint の [allow] に。
- lint の warn が ふえた 13 は ぜんぶ ひつじいぬの なまえ「Biscuit」（レッスン本文の なまえ）なので のこした（error 0／warn 497）。
- エージェントは ぜんぶ フォアグラウンドで うごかした。

### たしかめた こと
- シミュレーション: ワールド38・39・40 とも 問題 0。check:data: 問題の ある データ 0。
- tsc 0 エラー。vitest 3035/3035 成功。next build 成功。
- check:all（本物の DB・ブラウザ の e2e など）・デプロイは この ステップでは して いない。サーバーは たちあげて いない。

### つぎ
- run20 A: **ワールド23〜28（L661〜840）の 台本が まだ ない**（のこりは これ だけ）。
- run20 C（選択肢の 意味の かさなり）・D（小1〜2 の 画面の 漢字）は まだ。
- そのあと PLAN.md の Work list 1（ぜんぶの レッスンの QA）から。

## 2026-12-05 run20 を しあげた（B の チェック つよく・ワールド23〜28 の 台本・C 選択肢・D 小1〜2 の かな）

### やった こと
- **B（かいわの シミュレーション）**: 1,200 レッスン ぜんぶに ロールプレイ台本（`conversation.rolePlay`）を もとめる ように した。ない レッスンは `roleplay-missing` で check:data と vitest が おちる。
  さいしょに うごかすと **台本の ない レッスン 180（L661〜840 ＝ ワールド23〜28。まえの 夜に バックグラウンドの エージェントが とめられて ぬけた ぶん）**・ほかの 問題 0 だった。
  `scripts/roleplay-missing.ts` で ない レッスンの はんいを 出せる。
- **A（ワールド23〜28 の 台本）**: 6つの エージェントで 同時に 書き（シミュレーション 問題 0）、3人レビュー（先生／ESL 専門家／声優、2ワールドずつ 9人）→ 2人 いじょうの 指摘 と 客観的な まちがい を なおした（約 100 か所）。
  レッスンデータに 入れた。**これで 1,200 レッスン ぜんぶ 台本つき・シミュレーション 問題 0。** きろく: `docs/run20/changes/world-23.md`〜`world-28.md`。
- **C（選択肢の 意味の かさなり）**: さようなら／バイバイ・「げんき？」と「げんき？ ― げんきだよ。」・おなじ 絵 などを 問題を 作る ところで のぞき、check:data で レッスン・テスト（ミニ・ボス・アリーナ・お宝）・よもう・としょかん・力だめし の 選択肢を ぜんぶ しらべる（問題 0）。
- **D（小1〜2 の 画面の 漢字）**: L400 までの 子は 子どもの 画面が ぜんぶ かな（かなモード。親の ページは そのまま）。Playwright の `npm run check:kana-ui`（DB は 5544 だけ）を check:all に 入れた。
  L1・L300 の 子で 43 画面 漢字 0、L500 の 子は いままでどおり 漢字。くわしくは `docs/run20/PROGRESS.md` の D の せつ と `docs/run20/kana-ui.md`。

### きめた こと
- 台本を 書く・レビューする エージェントは ぜんぶ フォアグラウンド（夜の `claude -p` が バックグラウンドを とめる ため）。
- lint の error 8（Bye-bye・My pleasure の ステージ、mikan）は 文を なおし、メキシコの pozole・ケニアの ugali は 相手の くにの たべもの なので [allow] に。L813 の さいしょの「Tell me about your school!」は あんぜんの テストに あわせて「schools in Japan」。
- 選択肢の チェックで フォニックス（MAG-net-ic／mag-NET-ic の ような つづり・強勢の ちがい）は のぞいた。ほんとうの かさなりは 問題を 作る ところで なおし、データの 手なおしは いらなかった。
- 子どもが 入れた ニックネームの 漢字（ランキング）と 親の 暗証番号の 画面は かなに しない（D の エージェントの はんだん）。

### たしかめた こと
- `npx tsx scripts/roleplay-missing.ts`: レッスン 1200・台本が ない 0・ほかの 問題 0。check:data: 問題の ある データ 0（D の あとも）。english:lint: error 0。
- tsc 0 エラー。next build 成功。vitest: ぜんぶ 実行で 3053/3054（おちた 1つは まえから ある emoji-check の 時間ぎれ、ひとりで 成功）。run20 の テスト 34/34。
- check:kana-ui: L1・L300 とも 漢字 0。check:all を さいごまで（e2e など）は まだ うごかして いない。デプロイも して いない。
- わたしが たちあげた サーバーは ない（check:kana-ui は じぶんの サーバーと DB を とめた）。

### つぎ
- run20 は A〜D ぜんぶ おわり。PLAN.md の Work list 1（ぜんぶの レッスンの QA）から。check:all（e2e・a11y・kana-ui ふくむ）を いちど とおしてから デプロイ。

## 2026-12-05 run20 C の しあげ（選択肢の かさなりを もう一度 ひろく さがした）

### やった こと
- run20 は A〜D ぜんぶ おわって いた ので、C（選択肢の 意味の かさなり）を もう一度 たしかめた。チェックは レッスン・テスト（デイリー・ミニ・ボス・アリーナ・お宝）・よもう・としょかん・力だめし を ぜんぶ みて いる。
- いまの チェックより ひろい 見かたで 1,200 レッスン ＋ ぜんぶの テストを しらべ、のこって いた かさなり 3つ（おわり／おわりかた・けつまつ、メモを かいて／メモを とって、かにだよ。／かに？）を みつける ように して、問題を 作る ところでも よけた。くわしくは `docs/run20/PROGRESS.md` の さいごの せつ。

### きめた こと
- 「語尾 だけ ちがう」（だよ／です／ね など）は かさなり と みる。「Yes. ～」で はじまる ちがう 文は かさならない（力だめし・としょかんの 文を こわさない ため）。

### たしかめた こと
- check:data: 問題の ある データ 0。tsc エラー 0。vitest 3055/3055。next build 成功。check:all の ぜんぶ・デプロイは して いない。サーバーは たちあげて いない。

### つぎ
- PLAN.md の Work list 1（ぜんぶの レッスンの QA）。check:all（e2e・a11y・kana-ui ふくむ）を いちど とおしてから デプロイ。

## 2026-12-05 run20 D の しあげ（スマホの スクリーンショットで 小1〜2 の かな画面を 目で たしかめた）

### やった こと
- `check:kana-ui` に `--screens <dir>` を たし、L1・L300・L500 の 子の 画面（52まい・390×844）を `docs/run20/screens/` に のこして ぜんぶ 目で みた。
- **ガチャの ボタンの 文が きれて いた**（かなの「しょうかん」が ながい）→ ことばの きれめで 2行に した（`src/app/gacha/page.tsx`）。
- **起動 直後の 登録が「ただいまアカウント機能を利用できません」に なる**（DB の さいしょの 健康チェックが 1.5 秒で きれて 5 秒 オフライン あつかい）→ プロセスで さいしょの 確認だけ 6 秒 まつ（`src/lib/db.ts`・テスト つき）。
  Vercel の コールドスタート直後の 登録・ログインでも おきうる 問題だった。

### たしかめた こと
- check:kana-ui: 43 画面・漢字 0・エラー 0・L500 は 漢字の まま。tsc 0。next build 成功。vitest 3055/3056（emoji-check の 時間ぎれ だけ。ひとりで 成功）。
- サーバー・チェック用 DB は のこって いない。デプロイは して いない（check:all を とおして いない ため）。

### つぎ
- PLAN.md の Work list 1（ぜんぶの レッスンの QA）。check:all を いちど とおしてから デプロイ。

## 2026-12-05 Work list 1: ぜんぶの レッスン と テストの QA（とちゅうの きろく）

### やった こと（ここまで）
- `scripts/qa-play.ts` に `--all` を たした: 1,200 レッスン ぜんぶ ＋ テスト ぜんぶ（まとめ 200・ボス 40・アリーナ 79（ミックス）・ふくしゅうクエスト 1,200）＝ 2,719 こ。
  けっかは `docs/final/QA.md`（表）と `.tmp/qa-final/results.json`。`--max-minutes N` で N 分ごとに くぎって、`--resume` で つづきから（PASS は のこし、FAIL と のこりを あそぶ）。
  `.tmp/qa-final/STOP` ファイルを おくと あたらしい ものを はじめずに おわる。
- アリーナは サーバーが 学習者の 記憶（itemMemory）で 出題を えらぶ ので、ロボットにも おなじ 記憶を わたす ように した（さいしょは「seed から 作った 問題が ちがう」で おちた。アプリの 問題では ない）。
- ブラウザは ふつうの chromium（headless-shell は そとから とめられた）。ブラウザが おちたら たてなおして 2 回まで やりなおし、それでも だめなら きろくせず --resume へ。
- PC の メモリが 8GB で、ほかの プロジェクト（npm test・bizcheck の Playwright）も うごいて いる ため、ブラウザ 3 つでは メモリが 0.05GB まで へり、
  レッスンが 170 秒かかって 反射クイズが 時間切れ → 「正しく こたえたのに ❌」が 出た（L308〜313）。ブラウザ 2 つに へらした。
- ロボット: 時間切れで とばされた 問題を よみとばして あわせる（L102 の「問題の じゅんばんが ちがう」）。とばされた 数は 表に のこる。
- 道具: `npx tsx scripts/pc-health.ts [--node]`（メモリ と プロセス）、`npx tsx scripts/stop-check-servers.ts [--orphans|--orphans-only]`（のこった 確認用 サーバー・eq-check-db・tail・headless-shell を とめる。5432 は さわらない）。

### つづけかた（とちゅうで きれた とき）
- `npx tsx scripts/qa-play.ts --all --skip-build --resume --workers 2 --max-minutes 110`（アプリを なおしたら `--skip-build` を とる）。
- バックグラウンドの bash を とめても qa-play の node は のこる ことが ある → `.tmp/qa-final/STOP` を おく か、`stop-check-servers.ts` で サーバーを とめる。

## 2026-12-06 Work list 2: ちがう ブラウザ（WebKit ＝ iPhone の Safari の エンジン・Firefox）

### やった こと
- `npx playwright install webkit firefox`（WebKit 27.2・Firefox 159）。
- あたらしい 確認 `scripts/cross-browser-check.ts`（`npm run check:xbrowser`）。WebKit は iPhone 13 の エミュレーション、Firefox・chromium は 390x844。
  場面: レッスン1（にせものの 声・マイク）／レッスン1（その ブラウザの ほんものの 声・マイク。マイクが なければ「いえたよ！」）／まとめテスト mini-1-5／まとめ /recap/1（▶ で すすむか）／
  マップ（ステージ・L13 を タップ → レッスン）／ガチャ（しょうかん で コインが へる）／保護者（とうろく → 子ども追加・入力欄の 文字の 大きさ）。
  どの 画面も ページの エラー・console.error・500・横の はみだし・タブの crash を しらべ、スクリーンショットを `docs/final/cross-browser/` に のこす。けっかは `docs/final/cross-browser.md`。
  エンジンを 1 つずつ うごかしても（`--engines webkit` など。PC の メモリが 8GB の ため）レポートは 3 つ まとめて 書く。`--only <場面>` で えらんだ 場面だけ やりなおせる。
- check:all に「ちがう ブラウザ（WebKit・Firefox）」の ステップを たした（chromium は e2e が ある ので はずした）。

### みつけて なおした アプリの 問題
1. **WebKit で 読み上げの 例外**: speechSynthesis が あっても SpeechSynthesisUtterance が ない ブラウザで「Can't find variable: SpeechSynthesisUtterance」（処理されない Promise の 例外）。
   → `browserSynth()`（`src/lib/speech/voice.ts`）で 両方 ある ときだけ 読み上げる。tts.ts・先生の 授業（useTeacherPlayer）・力だめし（ChoiceQuestion）で つかう。
2. **ブラウザの 読み上げが おわらない と とまる**: `speak()` の ブラウザ読み上げ に 安全の 時間切れが なかった（onend も onerror も 来ない iPhone の Safari・声の ない 端末で、
   ほめる 声の あとの「つぎへ」が 出ない おそれ）→ 見つもりの 2.5 倍＋4 秒で おわりに する（`browserSpeakSafetyMs`・テスト つき）。
3. **iPhone で 入力欄を タップすると ズームする**: 保護者の「1日のレッスン回数」が 14px。→ その 欄を 16px に し、スマホ（640px いか）では input・select・textarea を 16px いじょうに（globals.css）。
4. **とうろくで メールアドレスが きえる**（WebKit で なんども おきた）: ページの JS が うごく まえに 入れた 文字が、つぎの 入力（パスワード）で React に "" に もどされ、
   「メールアドレスの形式を確認してください」で とうろく できなかった（スマホが おそい とき・パスワードの 自動入力でも おきうる）。
   → `src/components/account/useAdoptTyped.ts`: はじめの 描画の あと フォームに もう 入って いる 文字を state に とりこむ（/register・/login。テスト つき）。WebKit の とうろく 72 秒 失敗 → 7 秒 成功。
5. （確認の ための 変更）WebKit は http の localhost に Secure の cookie を おくらない ので、おためし・ログインが つながらなかった。`src/lib/cookieSecure.ts` を つくり、
   `EQ_INSECURE_COOKIES=1` の ときだけ Secure を はずす（確認の サーバーだけ。本番・Vercel には 入れない。本番は https なので 問題 なし）。

### きめた こと
- Windows の Playwright WebKit には speechSynthesis・AudioContext・マイクが ない（ほんものの iPhone の Safari には ある）。なので WebKit の native は「声も マイクも ない 端末」の 確認に した。
  ほんものの iPhone の 音・マイクは 実機で しか たしかめられない（OWNER-TODO に のせる こうほ）。
- WebKit が ページを うつる ときに 出す「… due to access control checks.」は、とちゅうで やめた 読みこみの ブラウザの おしらせ（アプリの fetch は ぜんぶ catch ずみ）なので エラーに かぞえない（数は レポートに のこす）。
- ロボット（`scripts/lib/e2eRobot.ts`・`prodRobot.ts`）は マイクが ない ときの「いえたよ！」「つぎへ」・🎤 ボタンが ない かいわ に 対応（いままでの 確認には かげきょう なし）。
- 1 回 WebKit の タブが まっしろに なって とまった（PC の メモリが すくない とき）。やりなおすと 成功。タブの crash を きろくし、ブラウザが おちたら つぎの 場面の まえに たてなおす ように した。

- 反射クイズ（4 秒）で ロボットが 3.5 秒 いじょう かかって おした ❌ は「PC が 重い」と して メモに のこし 失敗に しない（PC の あきメモリが 0.2GB の とき WebKit で 1 回 おきた。
  WL1 の QA でも おなじ ことが あった。アプリの ちがいでは ない）。

### たしかめた こと
- cross-browser: chromium 7/7・WebKit 7/7・Firefox 7/7（21 場面 ぜんぶ ✅、`docs/final/cross-browser.md`）。
- `npm run check:all -- --only xbrowser`（check:all の サーバーで WebKit・Firefox）: とうろくの なおしの あと 14 場面 中 13 ✅、のこり 1 は 上の 3.9 秒の 反射クイズ（そのあと 判定を なおし、やりなおして ✅）。
  PC が 重いと この ステップは 13〜20 分 かかる（最長 30 分）。先生の 授業は ほんものの 声で 1 つめの パートが じぶんで おわる（WebKit 16 秒）。まとめは ▶ で すすむ（3 エンジン とも 12 秒で 1%→10%）。
- tsc 0 エラー。vitest 3061/3061。next build 成功。
- デプロイは して いない（check:all ぜんぶを とおして いない ため）。サーバー・確認用 DB は のこして いない（stop-check-servers で たしかめた）。

### つぎ
- Work list 1 の QA（`docs/final/QA.md`）が まだ とちゅうなら `--resume` で つづける。そのあと Work list 3（ワールドごとの 内容レビュー）。
- ほんものの iPhone で 音（エマ先生の mp3・ブラウザの 読み上げ）と マイクを たしかめる のは オーナーの 実機で（OWNER-TODO の こうほ）。
- ほかの フォーム（パスワード再設定・暗証番号）も JS の まえの 入力が きえないか、いつか useAdoptTyped を ひろげる と よい。
