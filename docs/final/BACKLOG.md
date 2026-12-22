# BACKLOG（改善ループで 見つけた もんだい）

PLAN の「After the list」改善ループ。ループごとに QA（サンプル ＋ ランダム 60 レッスン ＋ 全画面）→ 上位 10 を ここに → なおす → check:all → デプロイ。

## ループ 126（2026-12-22）— **漢字は 子どもの 学年で・口の カードを エマ先生の 絵に（l の なおし）・エマ先生の ポーズ 40**

PLAN（このファイルが いちばん）の「Update Dec 22 kanji by grade」と「Update Dec 22 Emma fix」（1〜3）を した。owner-notes は「(no new notes yet)」。ループ 125 は check:all の とちゅうで きれて いた（コードは コミットずみ・本番は ループ 124 の まま）。C: の あきが 0.9〜1.0 GB（4 GB の きまりに たりない）ので、ビルド・QA・check:all・デプロイは できなかった。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **かなモードが レッスンの 番号で きまって いた**（5・6年の 子も L400 までは 画面が ぜんぶ ひらがな。オーナーの きめた こと: 子どもの 学年で） | 子どもの 画面 ぜんぶ | 高（家族の ためしは どの 学年も L1 から） | なおした: 1・2年（と 未就学）は どの レッスンでも かな・3〜6年は L1 から 漢字の 文。学年が ない（おためし）ときだけ いままでどおり L400 まで かな。/api/kana-mode が 学年も かえす・4月に 学年が すすむ |
| 2 | 3〜6年に まだ ならって いない 漢字（3年に「召喚」「冒険」「遺跡」など） | k()／&lt;K&gt; の 文（131 か所） | 中 | なおした: 学年別漢字配当表（1,026 字）で、ひとつ 下の 学年まで ＋ 2学期（9月）から じぶんの 学年。まだの 漢字が 1 つでも ある 文は かなの 文（12月の 3年: 127 の うち 54 が かな・6年: 14） |
| 3 | 1・2年の 子が L401 いこうに なると、かいわで タイプする らんが 出る（run19 の きまり: 1・2年は タイプ なし） | かいわ | 低（まだ だれも L401 に いない） | なおした: 学年で きめた かなモードの 子は タイプ なし |
| 4 | **/l/ の 口の カードで したが そとに 出て いる**（アメリカ英語の /l/ は したの さきを うえの まえばの うしろの はぐきに つける） | フォニックス（L21 など） | 高（まちがった 発音を おしえる） | なおした: 正面の 絵を つくりなおし（したを もちあげて うらが 見える・したは 中）・よこ図の したの さきを はぐきへ・ヒント「したの さきを うえの まえばの うしろの はぐきに つけて「ル」。したは そとに ださないよ」 |
| 5 | **口の カードが 本物の 人の 口に 見えて こわい**（エマ先生の 3DCG と ちがう） | フォニックス | 中 | なおした: 13 まい ぜんぶ エマ先生の 3DCG アニメの 顔で つくりなおし（[nostyle] で semi-realistic を いれない）。f・sh・y は 1 回ずつ つくりなおし（はが くちびるに のって いない・よこむき・赤い くちびる） |
| 6 | 口の カードを ぜんぶ アメリカ英語で 見なおし（th・r・f・v・s・sh・w・y・ae・a・uh・b） | フォニックス | 中 | 見た: l いがいの ヒントと よこ図は あって いた（th は はの あいだ・r は どこにも つけない・f／v は うえの はが したくちびる・a は おく・ae は まえ） |
| 7 | **エマ先生の ポーズが 23 しか ない**（オーナー: 40 くらい） | 授業・クイズの あと | 中 | なおした: 17 まい（グッド・ほっぺ・おじぎ・きみを ゆびさす・ボードに かく・絵カード・ゆびで かぞえる・あたまの 上で はくしゅ・しずかな えがお・きみの ばん・のび・OK・ピース・金の 星・むしめがね・こしに 手・ウインク）。白い ボードと カードが すけて いた → PROTECT |
| 8 | あたらしい ポーズを 話す ばめんに 出すと 口が うごかない（口の 絵は 9 ポーズ だけ） | 授業 | 中 | なおした: 話す ばめんは 口の ある ポーズだけ。絵カードは 口 6 つを つくって「ことばを おしえる」ばめんへ。ほかは ほめる・きく・かんがえる・うなずく・さようなら。まばたき 14 まい（おじぎ・のび・ウインクは はじめから 目を とじて いる） |
| 9 | 「きょうの レッスンは ここまで！」が 字だけ | クリアの 画面 | 低 | なおした: エマ先生が のびを して いる 絵（stretch） |
| 10 | check:kana-ui が 学年を 入れて いなかった（学年の きまりを たしかめられない） | 道具 | 低 | なおした: 5 人（1年 L1・2年 L300・1年 L500 = かな／5年 L500・3年 L30 = 漢字）。**まだ ブラウザで 走らせて いない**（ディスク） |

テスト: tests/loop126.test.tsx（19）・loop46／116／117／118 の かずの 確認を あたらしく。vitest 241 ファイル・4,853 こ ぜんぶ PASS（4 つに わけて 1 回めで）。tsc PASS。check:all は render だけ PASS（381,166）。data・emoji は ディスクが 276 MB まで へって disk-guard が とめた（こんかい データは かえて いない）。

Gemini（PLAN Dec 20 ＋ Dec 22）: **173 / 180 回**（口の カード 13 ＋ やりなおし 4・ポーズ 17・絵カードの 口 6・まばたき 14 ＝ 54 回）。一覧: docs/final/art/mouth-cards-loop126.jpg・mouth-side-loop126.jpg・emma-poses-loop126.jpg

### つぎの ループの こうほ
- **さいしょに**: C: の あきが 4 GB に なったら ビルド → QA（ループ 125 ＋ 126）→ check:all（とくに kana-ui の あたらしい 5 人・a11y・E2E）→ deploy:lean → verify:prod。ループ 125 と 126 は まだ 本番に ない。
- 1・2年の 子が L401 いこうに なると、レッスンの 中身（先生の 日本語・クイズの せつめい）には 漢字が ある（1日 1 レッスンで 400 日 さき）。
- 1年生の フォニックスの 問題の「ぼいん」、TPR の「めいれい」（ループ 125 の こうほ・まだ）。
- 学年の 漢字は k()／&lt;K&gt; の 文だけ。`useKanaMode()` で じぶんで えらんで いる ところ（ワールドの 名前 など）は 漢字か かなの 2 つ だけ。
- 口の カードと あたらしい ポーズは 本物の iPhone で オーナーに 見て もらう。

## ループ 125（2026-12-22）— **スピードリスニングの「ばいそく」・アリーナと ランキングの ことば・ちからだめしの はじめ・図鑑の ながさ**

全画面 ＋ レッスン 1 回: `loop2-screens --kids new6,new4,mid1c`（6年で L45・4年で L90・1年で L180 の 子。はじめて 見る 3 人・360×664）を 3 人の 目（サブエージェント）＋ わたしで 見た。サブエージェントの「6つの 力が ぜんぶ 0%」「グラフが でない」「おぼえた たんご 0こ」「3 人 おなじ 顔」は **しらべたら 道具の DB の せい**（ことばの きおくの 行を 入れて いない・アバターを えらんで いない。ほんとうの 登録では きょうだいは ちがう 顔）→ 入れて いない。土よう の「ど」も ちゃんと「ど」だった。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **1〜4年の 子に「0.8ばいそく」「1.2ばいそく」**（毎日の スピードリスニングの 見出しと 問題の 上。「倍速」は 1年生には わからない） | /lesson・テスト | 中（毎日） | なおした: かなの 子は「ゆっくり／ふつうの はやさ／はやい」。漢字の 子は 数の まま |
| 2 | アリーナの「ボスを たおすと、あと 66この アリーナが ひらくよ」が、1 回で 66 こ ひらく ように 読める（上の 🔒 には つぎの ボスで 2 つ と ある） | /arena | 中 | なおした:「この さきも ボスを たおす たびに アリーナが ふえるよ（ぜんぶで あと 66こ）」 |
| 3 | ランキングに きょうだい だけ のって いて、じぶんの 行が ない とき なにも いわない（こんしゅう まだ コインが ない 子） | /ranking | 中（家族の ためしで よく おきる） | なおした:「こんしゅう レッスンを クリアして コインを あつめると、きみの なまえも のるよ！」 |
| 4 | ちからだめしが、はじめて 2か月の 子にも「1ねんで どれだけ のびたか、たしかめよう！」 | /yearly | 中（家族の ためしは みんな はじめて） | なおした: はじめての 子は「いまの ちからを たしかめよう！ 1ねんごに もういちど うけると、どれだけ のびたか わかるよ」 |
| 5 | ステータスの 6つの 力で「がっこうの／テスト」だけ 2 行（その 行だけ 高い） | /dashboard | 低 | なおした: なまえは 1 行・ゲージを すこし みじかく |
| 6 | ちからだめしの「（🔊で／きける）」と かっこの 中で 切れる | /yearly | 低 | なおした: かっこは ひとかたまり |
| 7 | まとめの ふきだしで「「ワールド6／そうふくしゅう」」と 題の 中で 切れる | /recap | 低 | なおした:「…」は ひとかたまり |
| 8 | まとめの ことばの カードで「presentation」が カードの はしまで（よはくが ない） | /recap | 低 | なおした: ながい ことばは カードを ひろく |
| 9 | 「ふくしゅうクエスト 90」が「90 こめの クエスト」に 読める | /test/check-N | 低 | なおした:「ふくしゅうクエスト Lesson 90」 |
| 10 | **図鑑が はじめの 子でも「？？？」 100 まいで 11,000px**（ループ 124 の としょかんと おなじ） | /gacha | 中 | なおした: まだ であって いない モンスターは はじめ 9 ひき ＋「▼ まだ であって いない モンスターも みる（あと 91ひき）」。もって いる モンスターは いつも ぜんぶ |

テスト: tests/loop125.test.tsx（9）。声に 出る 文は かえて いない（声づくり なし）。

### つぎの ループの こうほ
- マップの「ここ！」は ふくしゅうクエストを とばす 子だと、さいきん 5 つの うち いちばん 古い ふくしゅう（L86）を さす（ループ 2 の きめた うごき。いちばん あたらしい ほうが よいか 見る）。
- 1年生の フォニックスの 問題の「ぼいん」、TPR の「めいれい」は 1年生には むずかしい ことば かも。
- スピードリスニングの「class → クラス」の ように、こたえが カタカナの 音 そのままの 問題（やさしすぎる）。
- loop2-screens の DB に ことばの きおく（memory）と 毎日の きろくも 入れると、ステータス・保護者ページも 本物に ちかく 見られる（こんかい 0% ばかりで 見られなかった）。
- ループ 124 の こうほ（5・6年の かな・小6 の 内容まで修了・#418 など）は まだ。

## ループ 124（2026-12-22）— **まちがった「のびしろ」・選択肢の 大きさ・はじめの 1か月の 3年と 5年の 子**

全画面 ＋ レッスン 1 回: `loop2-screens --kids new5,new3,mid2b`（5年で L12・3年で L29・2年で L345 の 子。はじめて 見る 3 人・360×664）を 目で 見た。どの 学年も L1 から はじめるので、家族の ためしで いちばん おきる 形。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **ビリモが いつも こまった 顔で「○○が のびしろビリ」**。ぜんぶ 正解の 子にも、まだ 1回も きかれて いない 力にも（点の いちばん ひくい 力を かならず いう。ループ 57 で なおしたのは おうちの方の ページだけ だった） | /dashboard | 高（毎日・どの 子も） | なおした: ほんとうに まちがえて いる 力だけ。なければ「レッスンを するたびに ちからが のびるビリ！」 |
| 2 | **1つの 問題の 選択肢の 字の 大きさが ばらばら**（「これ なあに？」24px・「はい、どうぞ。」14px）で、みじかい こたえだけ 目だつ | クイズ・スピード・テスト | 高（毎日） | なおした: 問題ごとに おなじ 大きさ・1列の ときは 18px |
| 3 | はじめの 子の としょかんに 🔒 が 37 こ ならぶ（5,110px） | /library | 中 | なおした: ステージごとに つぎの 3 つ ＋「この さきに あと ○こ」（2,444px） |
| 4 | レッスンの 見出しが「はじまりのもり ・／ステージ1」と 2 行 | /lesson | 中（毎日） | なおした: ステージを 出さない |
| 5 | 「うみに／いったよ」「おねがい／と ありがとう」と 題の とちゅうで 切れる | /lesson・/recap | 低 | なおした: 日本語の 題は ひとかたまり |
| 6 | ボスの 名前が「いせきの ボス・／アンブラ・／ドラゴン」と 3 行 | /test/boss | 低 | なおした: 上に 1 行 |
| 7 | 「たかい／き・やく4ぷん」「・やく 20 ぷん」（ループ 123 の のこり） | /library・/yearly | 低 | なおした: （やく4ぷん）を ひとかたまり |
| 8 | 「マップへ もどる」「ログイン画面へ」などの ボタンが 左に よって 小さい（.btn が Tailwind の block より つよい。16 か所 くらい） | ぜんたい | 低 | なおした: .btn.block |
| 9 | 図鑑の「召喚の神殿・希少種・英雄級」（ループ 123 の こうほ） | /gacha | 中（3・4年） | なおした: しょうかん・レア・ヒーロー級 |
| 10 | E2E の「quizScore は 1」が、ゆるして いる 時間切れ 2 問と あわない（道具） | e2e-check | 低 | なおした: 時間切れの ぶんだけ ひく（❌ が 0 は べつに 見る） |

テスト: tests/loop124.test.tsx（8）。声に 出る 文は かえて いない（声づくり なし）。

QA: 74/74（1 回めで・レッスン 62・テスト 12）・check:all: english-lint・tsc・build・bundle PASS／smoke 125/0・a11y 29 画面 0・kana-ui 45 画面 0・ちがう ブラウザ 14 fail 0・リンク 4,241 broken 0 PASS／E2E は 1 回め 344/1（保護者（C）の /login で React #418・CPU 99%）→ もう一度 E2E を ぜんぶ して 40 ワールド・345/0 PASS（#418 は /login 90 回 でも 0・げんいん わからず BACKLOG へ）・verify:prod 75/75

### つぎの ループの こうほ
- 5・6年の 子も L400 までは 画面が ぜんぶ ひらがな（かなモードは レッスンの 番号で きまる）。学年で 漢字に するかは オーナーに きめて もらう。
- 「学校の英語: 小6 の内容まで修了」が L345 の 2年の 子に 出る（L241〜 の レッスンが 小6 の 単元。まえからの しつもん。オーナー まち）。
- ながい ことばが 1つ ある 問題は、4 つとも 14px に そろう（2列・360px）。いちばん ながい 7 もじ でも 16px に できるか 見る。
- ステータスの 6つの 力で、まだ きかれて いない 力が「0%」と 出る（「まだ」と 出すか）。
- 口の うごきは ほんとうの iPhone で オーナーに 見て もらう。Gemini は **119 / 120 回**。
- /api/health の つめたい はじまりが 約 4 秒（200 は かえる）。
- hydration #418 が また 1 回（1 回めの E2E・保護者（C）・`/login` を ひらいて 11.4 秒・CPU 99%・あき メモリ 128 MB）。保護者の ところだけ やりなおすと 26/0、`loop24-hydration --rounds 90 --paths /login` は 0/90。**げんいんは わかって いない・なおして いない**。

## ループ 123（2026-12-21）— **数の シール・「先週より -2回」・3年と 4年の 子の 画面**

全画面 ＋ レッスン 1 回: `loop2-screens --kids mid1b,mid3,mid4b`（L118・L437・L763 の 子。はじめて 見る 3 人・360×664）を 目で 見た。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **数の シール（13・20・30・1000）が たてに ならび、シールちょうが くずれる**（1000 は シール 3 だん ぶんの 長さ）。クリアの 画面・「えを さがそう」の マス（L71・L72）・まとめも おなじ つくり | /stickers・/lesson・/recap | 高（1年の 3か月め・3年） | なおした: 絵文字が 2 つ いじょうなら まるの 中に 入る 大きさ（4 つは 2×2） |
| 2 | **毎日 おなじ だけ する 子でも、朝は いつも「先週より -2回」**（きょうを ふくむ 7日の うち きょうが まだ 0回 なのに、先週は 7日 ぶん） | /parent | 高（保護者が 毎日 見る） | なおした: きょう まだの あいだは 先週も 6日 ぶん |
| 3 | 4年の 劇の ワールドで、選択肢が 文なのに「きこえた **ことば**は どれ？」 | クイズ（フォニックス） | 中 | なおした: 文なら「ぶんは どれ？」 |
| 4 | ランキングが「まだ データが ないよ」だけ（はじめの 日・家族だけの ためしでは よく 出る） | /ranking | 中 | なおした: どう したら のるかを いう |
| 5 | 3・4年の 子に「語彙」「筆記」「総合習得率」「推移グラフ」「優先的」 | /dashboard | 中 | なおした: たんご・書く力・ぜんぶの力 など |
| 6 | まとめの はじめで hello と goodbye が おなじ 👋（ループ 122 の こうほ。しらべたら 42 レッスン） | /recap | 中 | なおした: おなじ 絵は 1 つだけ（つぎの ことばを 出す） |
| 7 | 3年 いこうの レッスンの 見出しが「ステージ2／（A1+）」と 2 行（子どもには わからない きごう） | /lesson | 低 | なおした: 出さない（おうちの方の ページに ある） |
| 8 | 「・合格したテスト」と「・」が 行の はじめに くる・「（Lesson 101〜／120）」と 切れる | /parent | 低 | なおした |
| 9 | まとめの ふきだしで「Lesson／118」と 切れる | /recap | 低 | なおした |
| 10 | 「やく／25 ぷん」と 切れる | /yearly | 低 | なおした |

テスト: tests/loop123.test.tsx（8）。声に 出る 文は かえて いない（声づくり なし）。

check:all ぜんぶ PASS（わけて・やりなおし あり。PROGRESS を 見る）・QA 75/75・デプロイ・verify:prod 75/75

### つぎの ループの こうほ
- 力だめしの はじめの 画面の「・やく 20 ぷん」の「・」が 行の はじめに くる（低）。
- E2E の「quizScore は 1」と、ゆるして いる 時間切れ 2 問が あわない（道具）。
- 図鑑の「召喚の神殿・希少種・出現率」は 3・4年には 読めない 漢字（ふりがな か かなの 名前）。
- 口の うごきは ほんとうの iPhone で オーナーに 見て もらう。Gemini は **119 / 120 回**。
- /api/health の つめたい はじまりが 約 4 秒（200 は かえる）。

## ループ 122（2026-12-21）— **保護者ページの「ならったこと」・はじめての 週の 子・2年と 5年の 子の 画面**

全画面: `loop2-screens --kids new1,mid2,mid5`（L5・L250・L850 の 子。いままでは L35・L612・L1104 だけ・360×664）を 目で 見た。QA（種 122・docs/final/QA-loop122.md）72/72 PASS。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **3年 いこうの「ならったこと（学校の単元）」が 物語の 文**（「あつい なつの 日、ガスと ゲイルが おちついて…」）で、何を 習ったか わからない。月の レポート PDF の「これからの 予定」も | /parent・PDF | 高（保護者が まいしゅう 見る） | なおした: 20 もじを こえる 単元名は レッスンの 題名（「ちょっとだけ さんせい」）に |
| 2 | ひとことの 日本語が へん（「ならった表現」**を**、おうちでも 声をかけて）・その 見出しは たたんだ 中に あって 見えない | /parent | 高 | なおした:「ならったこと」を開くと、習った表現が出ます |
| 3 | 子ども 3 人で ページが 8,000px いじょう（ループ 121 の こうほ） | /parent | 中 | なおした: さいきんの 3 つ だけ。のこりは「ほかの ○回も見る」 |
| 4 | **エマ先生の はじめての ヒントが「わかった」を おすまで きえず、小さい スマホで クイズの こたえが 画面の 下に** | StepHint | 高（はじめの 日・どの 子も） | なおした: ほかの ボタンを おしたら しまう |
| 5 | L5 の 1年の 子に「ぶんの はじめの おおもじに きを つけよう」（1・2年は 書かない） | /dashboard | 中 | なおした: こえに だして いって みる アドバイス |
| 6 | 「じ／ゅんばん」と 小さい「ゅ」が 行の はじめに くる | .ja-prose・/parent | 低 | なおした: line-break: strict・見出しは スペースで 改行 |
| 7 | きょうの おすすめの 題が「Excuse M…」で 何の おはなしか わからない | /library | 中 | なおした: さいごまで 出す |
| 8 | おはなしの 一覧で「やく2ぷん」が「や…」と 切れる | /library | 低 | なおした |
| 9 | 「きょうの／ごほうび」「+5 と／スタンプ」が 2 行ずつに 切れる | /library | 低 | なおした: 入らなければ 下の 行に |
| 10 | クリアの 画面で 🪙 だけ つぎの 行に のこる | /lesson | 低 | なおした |

### つぎの ループの こうほ
- きょうの まとめで hello と goodbye が おなじ 👋（L5）。
- 口の うごきは ほんとうの iPhone で オーナーに 見て もらう。Gemini は **119 / 120 回**。
- /api/health の つめたい はじまりが 約 4 秒（200 は かえる）。

## ループ 121（2026-12-21）— **エマ先生の 絵の 切りぬき・話す 口・5/6年の 改行**

QA（種 121・docs/final/QA-loop121.md）: 72/72 PASS（レッスン 60・テスト 12）。全画面: `loop2-screens`（L35・L612・L1104 の 子・360×664）を 目で 見た。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **「本を もつ」ポーズで 本の ページと むねの ブラウスが とうめい**（太陽が ういて、うしろの へやが すける。毎日 出る） | public/art/characters/emma-book | 高 | なおした: 白い 背景と おなじ 色の ところを まもる（final-art-process の PROTECT） |
| 2 | 17 ポーズで 足・うでの あいだに 背景の 白が のこる（high_five の こし は 大きな 白） | おなじ | 中 | なおした: かこまれた 白を 消す（gaps） |
| 3 | 「イー」の 口が 歯を 見せすぎる（よろこぶ だけ でなく 9 ポーズ ぜんぶ） | mouth/*-e | 高（話す あいだ ずっと） | なおした: Gemini 9 まいで つくりなおし |
| 4 | 英語の 子音（t・s・n…）で 大きな「エ」「ア」の 口を いれかえて いた | timeline の visemeOf | 高 | なおした: 子音は「すこし あける」 |
| 5 | 🗣️ が くらい 画面で 見えない（いってみよう・かいわ・チャンツ・ちからだめし・まとめ） | 6 ファイル | 低 | なおした: 📣・🎤 |
| 6 | 3〜6年の ビリモの ふきだしで「、」が 行の はじめに くる・「のび／しろ」と 切れる | CompanionBubble | 中 | なおした: スペースの ない 漢字の 文だけ 文節で 改行（lib/kana/wrap） |
| 7 | シールちょうの white（⚪）が クリーム色で 見えない | /stickers | 低 | なおした: うすい ふち |
| 8 | 5・6年の 子に「クリアすると シールが もらえるよ」（シールは L800 まで） | /stickers | 低 | なおした: ぜんぶ あつめたら「すごい！」 |
| 9 | 「あ やくを かくす」の「あ」が ことばに 見える・1・2年の おはなしに「Pre-A1」 | としょかん | 低 | なおした: 💬・かなの ときは 出さない |
| 10 | おうちの方の ページで「でロ／グイン中」と 切れる | /parent | 低 | なおした |

### つぎの ループの こうほ
- 口の 絵が ない ポーズ（idle・wave など 約 7%）。Gemini は **119 / 120 回**（もう つくれない）。
- 「f」の 口が くちびるを かむ ように 見える（みじかい 音なので 低）。
- /api/health の つめたい はじまりが 約 4 秒（200 は かえる）。
- おうちの方の ページが 子 3 人で 8,000px いじょう（「ならったこと」を たたむ か）。

## ループ 120（2026-12-21）— **エマ先生の うごきを はじめて ブラウザで 見て なおす**

道具: `npx tsx scripts/loop120-emma.ts`（音なし。授業 40 秒を 50 ms ごとに きろく・絵は わざと 0.7 秒 おくらせる・320px・高さ 664＝iPhone の Safari）。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **ポーズが つづけて かわると エマ先生が きえる**（L1 の 2 つめの パートで へやだけに なった。まえの 絵も まだ よめて いない ものを のこして いた） | EmmaPhoto | 高（毎日・よわい 電波で とくに） | なおした: よめて いる 絵を のこす（emmaPrevPose） |
| 2 | おなじ ポーズが もういちど 出る とき、よみなおし なのに「よめた」と 見て きえる | EmmaPhoto | 中 | なおした: 画面から はずした 絵の「よめた」を けす |
| 3 | **クイズの ❌ の せつめいと「わかった ▶」が スマホの 画面の 下に かくれる** | QuizRun・PassageReading | 高（まちがえた とき いつも） | なおした: 見える ところまで うごかす・つぎの 問題は はじめから |
| 4 | ⭕ せいかい！ も 小さい スマホで 見えない | QuizRun | 中 | なおした: 画面の 下に はりつく（sticky） |
| 5 | おとで えらぼう の ⭕／❌ も おなじ | ListenPicks | 中 | なおした |
| 6 | 口の カードの「した・は・くちびる」の 字が 小さすぎる（320px で 約 6px） | MouthCard | 中 | なおした: 約 9px・白い ふち |
| 7 | 口の カードが 入れかわる とちゅうで うしろの くらい 色が すける | globals.css | 低 | なおした: 1 コマめは いつも 下に ある |
| 8 | 「🗣️ こえを だす」の 絵が くらくて 見えない | MouthCard | 低 | なおした: 🎵 |
| 9 | 320px で moth が「mot / h」の 2 行 | phonicsWordClass | 低 | なおした: m・w は はばを 1.6 もじ と かぞえる |
| 10 | /lesson の JS が よさん 230 kB を こえて いた（ループ 119 の のこり） | LessonPlayer | 高（check:all が おちる） | たしかめた: **217 kB** |

check:all ぜんぶ PASS（わけて）・デプロイ（920d395・ループ 103〜120）・verify:prod 75/75。QA（種 120）: ぜんぶ PASS（レッスン 60/60・テスト 12/12）

### つぎの ループの こうほ
- よろこぶ ポーズ（happy）の「e」の 口が 歯を 見せすぎる（Gemini のこり 10 回）。
- 🗣️ の 絵が くらい 画面で 見えにくい（いってみよう・かいわ・チャンツ。文が あるので 低）。
- /api/health の つめたい はじまりが 約 4 秒（200 は かえる）。

## ループ 119（2026-12-21）— **エマ先生を うごこう・テストの けっか にも・ディスクが あいて check:all（道具の なおし 3 つ）**

C: の あき 147 MB（はじめ）→ フル vitest の あとで とつぜん 4.7 GB（わたしは けして いない）→ 7〜10 GB。4 GB を こえたので ループ 103 いらい はじめて check:all を まわした。
1 回め（ひとつづき）は とちゅうの PC の おもさ（あき メモリ 16〜230 MB・おくれ さいだい 745 秒）で E2E が たくさん おち、2 時間の かべで WebKit の ところで とまった → 道具を なおして 3 つに わけて やりなおし（下の 表の 10）。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **うごこう（EmmaSays）の エマ先生が いつも おなじ まるい 顔**（ループ 118 の「ディスク まちの あいだ」） | LessonGames の EmmaSays | 中（1〜4 年の 毎日） | なおした: 上半身（EmmaBust・立ち絵の 切りぬき）。エマ先生の ばん → point_up／open_hands／present／happy（ラウンドで かわる）・ビリモの ばん → うすい idle・こたえた あと → ほめる／おしい！（クイズと おなじ）・おわり → cheer（🙌 の かわり）。つぎの 2 まいを preload |
| 2 | **テストの けっかに エマ先生が いない**（ハル・リコ・ビリモ だけ） | TestRunner（復習・まとめ・ボス・アリーナ・お宝） | 中 | なおした: EmmaResult（ごうかく → cheer/fist_pump/high_five/clap・まだ → encourage/so_close ＋ かなの ひとこと） |
| 3 | まちがいの れんしゅうの おわり・ちからだめしの けっか にも エマ先生 | WrongPractice・YearlyView | 低〜中 | なおした（いつも ほめる なかま・ひとことは かな だけ） |
| 4 | **E2E の ロボットが クイズの ⭕ を 数えられない（「0 問」）** ← ループ 118 で ⭕／❌ の 文を エマ先生と ならべた とき `<p class="card mt-3">` が なくなった（ブラウザで 見て いなかった） | scripts/lib/e2eRobot.ts・loop3-struggle・prod-verify | 高（check:all・verify:prod が おちる） | なおした: QuizRun の ⭕／❌ の 文に `data-quiz-flash`・ロボットは `p.card.mt-3, p[data-quiz-flash]`。tests/loop119 で まもる |
| 5 | english:lint が error 64（ループ 103〜118 の 声の なおしで ふえた 音の つづり kuh・ull・kwuh・Byoo・Openup など 16 語） | scripts/english-words.txt | 中（check:all が おちる） | なおした: 前後を 見て ぜんぶ わざと の つづり → [intentional]（先生の 台本 だけ ゆるす） |
| 6 | check:all の vitest が 4,791／4,791 PASS なのに「Timeout calling onTaskUpdate」3 つで FAIL | scripts/check-all.ts | 中 | なおした: `--maxWorkers=2`（.tmp/vt105 と おなじ） |
| 7 | 1 回めの E2E の のこりの ✖（DB の Invalid invocation・30 秒 タイムアウト・ちからだめしの DB 0 行・PDF 503） | E2E | ？ | PC の おもさ（あき メモリ 16〜230 MB の 時間に だけ 出た）と 見て、わけた 2 回めで たしかめる（下） |
| 8 | ブラウザで エマ先生の あたらしい ばしょを 見て いない | — | 中 | check:all の E2E・描画で 画面は とおる。見た目は デプロイ の あと |
| 9 | Gemini | — | — | 110 / 120 回（こんかい 0。あたらしい 絵 なし） |
| 10 | check:all を 1 つづきで まわすと 2 時間を こえる（Bash の かべ）→ 中で とまる | — | 中（道具） | 3 つに わけた（A: lint・tsc・vitest・build・data・emoji・render／B: smoke-offline・e2e／C: a11y・kana-ui・xbrowser・links・bundle） |

テスト: tests/loop119.test.ts（7）。vitest **234 ファイル・4,791／4,791 PASS**（`.tmp/vt105.mjs`）。

## ループ 118（2026-12-21）— **クイズの あとの エマ先生・話す 口を 9 ポーズに・よこ図の 見なおし（本番は まだ）**

C: の あき 161 MB（はじめ）→ 約 150 MB（おわり。Gemini の 生の 絵 約 4.5 MB・ほかは ほかの アプリ）。4 GB 未満 なので ビルド・ブラウザ QA・check:all・デプロイは しなかった（ループ 103〜117 と おなじ）。
ループ 117 の「ディスク まちの あいだ」の 3 つ（よこ図・so_close を クイズに・口の 絵が ない ポーズ）を した。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **クイズで こたえても エマ先生が 何も しない**（ループ 116・117 の 9。オーナーの ねがい A「correct/wrong で ポーズを えらぶ」） | LessonSteps（ListenPicks・PassageReading・QuizRun＝クイズ・クイズショー・スピードリスニング） | 中〜高（毎日 出る） | なおした: `src/components/lesson/EmmaReact.tsx`。⭕ → clap/cheer/fist_pump/high_five/happy・❌ → so_close（おしい！）/encourage。授業と おなじ emmaReactionPool / pickEmmaPose（seed＝しつもんの 番号 → つづけて おなじ 絵に ならない）。あたらしい 絵は なし（立ち絵 470×800 の 顔〜むね 330×330 を 四角に 切りぬき。一覧 docs/final/art/emma-quiz-react-loop118.jpg） |
| 2 | こたえて から 絵を よむ と、よわい 電波で せいかいの 0.9 秒の あいだに 間に あわない | EmmaReact | 中 | なおした: しつもんが 出た とき に その しつもんで 出る かもしれない 2 まい（⭕・❌）だけ react-dom の preload（fetchPriority low・1 まい 約 20 KB） |
| 3 | **口の 絵が ない ポーズ**（話す 時間の 約 15%）で 口が うごかない（ループ 117 の 7） | EmmaPhoto | 低〜中 | なおした: つぎに 多い point_up（4.3%）・present（3.2%）× 口 6 を Gemini で 12 まい（やりなおし 0・顔／口の 形を 一覧で 1 まいずつ 見た）→ `emma-mouth-patch.ts`（サイトとの ずれ 0,0）。9 ポーズ・話す 時間の 約 93%（`.tmp/talk117.ts`）。一覧 docs/final/art/emma-mouth-loop118.jpg |
| 4 | フォニックスの よこ図（ループ 117 の 8・「したの 形を 見なおす」） | MouthCard の SideMouth | 中 | 見なおした（`.tmp/side117.jpg`）: th＝したの さきが はの あいだ・f/v＝したくちびるが うえの はに・l＝さきが はぐきに・r＝おくへ ひいて そらす・s＝さきが はぐきの ちかく・sh/w＝くちびるを つきだす・y＝したの まんなかが たかい・b/p＝とじる → ひらく。アメリカ英語と あう → かえない |
| 5 | Gemini の 回数 | .motion-art/state.json | — | **110 / 120 回**（のこり 10 は 口の カードの やりなおし 用に のこす） |
| 6 | idle（2.4%）・wave（2.0%）など の こりの 約 7% は 口が うごかない | EmmaPhoto | 低 | まだ（のこり 10 回 では 2 ポーズ 12 まい に たりない。オーナーが ゆるせば 追加） |
| 7 | tests/loop117 の「口の 絵が ない ポーズ」の れいが present だった | tests | 低 | なおした（idle に） |
| 8 | ブラウザで 見て いない（クイズの エマ先生の ならび・スマホの はば・口が 声と あうか） | — | 中 | ディスク まち。renderToStaticMarkup で 形と preload は テスト |
| 9 | 先生の segment の Bow!（ループ 115 の 9）・wind it up（ループ 115 の 5） | 声 | 低 | まだ（SILENT・声を かえると mp3 が 30 こ いじょう かわる） |
| 10 | ディスク 約 150 MB → check:all・デプロイ できない（本番は ループ 102） | — | 高 | オーナーまち |

テスト: tests/loop118.test.ts（6）・tests/loop117.test.ts（9 ポーズ・54 行 に）。tsc OK・vitest **233 ファイル・4,785／4,785 PASS**（`.tmp/vt105.mjs` の 4 つ ぜんぶ 1回めで）。

### つぎの ループの さいしょに する こと
- C: の あきが 4 GB いじょう なら `npm run check:all` → とおったら `npm run deploy:lean`（ループ 103〜118）→ verify:prod・`node .tmp/burst103.mjs 12`・`loop19-prod-voice --lessons 605,672,852,962,1009,1115`。デプロイの あと 本番で（音なし）: 授業の ポーズ・まばたき・話す 口（point_up・present も）・L1／L71／L74 の 口の カード・**クイズの ⭕／❌ の よこの エマ先生**（data-testid="emma-react"・スマホの はばで 文が つぶれない か）。
- ディスク まちの あいだは: エマ先生の ポーズの 絵を つかう ほかの ばしょ（テストの けっか・ちからだめし・LessonGames の EmmaSays の まるい 顔）を さがす。

## ループ 117（2026-12-21）— **エマ先生の うごき C（話す 口）・D（フォニックスの 口の カード）（本番は まだ）**

C: の あき 213 MB（はじめ）→ 162 MB（おわり。Gemini の 生の 絵 約 30 MB・ほかは ほかの アプリ）。4 GB 未満 なので ビルド・QA・check:all・デプロイは しなかった（ループ 103〜116 と おなじ）。
PLAN「Update Dec 20 Emma motion」の のこり C・D を した。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **3DCG の エマ先生が 話して いる あいだ 口が うごかない**（オーナーの ねがい C） | EmmaPhoto | 高 | なおした: 話す 時間の 約 85% に 出る 7 ポーズ（open_hands 37%・point 14%・book 12%・goodbye 7%・nod 6%・think 5%・happy 5%。`.tmp/talk117.ts` で L1〜1200 を 20 おきに はかった）× 口 6（small・a・e・o・u・f）を Gemini で「口だけ ちがう 同じ 絵」42 まい → `scripts/emma-mouth-patch.ts`（目と はなで ±4 px あわせ・口の まわりの 箱は ポーズで 1 つ・サイトの 絵と ±6 px）→ 1 まい 約 1.4 KB。rest・m は もとの 絵（とじた 口）。8 しゅるい |
| 2 | 口を 声の 大きさで うごかす | src/lib/speech/audioEnvelope.ts（あたらしい）・useTeacherPlayer | 高 | なおした: <audio> を Web Audio に つなぎかえると iPhone で 音が でない おそれ → おなじ mp3 を fetch（キャッシュ）して OfflineAudioContext で ほどき 20 ms ごとの 大きさの 表（音は でない）。ならす 位置で ひく。しずか → とじる・小さい → すこし あける・文字の 口（visemeAt）で a/e/o/u/f。表が ない（ブラウザの 読み上げ）ときは 文字の 口だけ（いままでの SVG 先生と おなじ）。うごきを へらす 設定では うごかさない |
| 3 | **フォニックスで 口の 形が 見えない**（オーナーの ねがい D） | LessonSteps の Phonics・src/components/lesson/MouthCard.tsx・src/lib/phonics/mouthCards.ts（あたらしい） | 高 | なおした: 正面（エマ先生の 口の アップ 13 まい・Gemini・[nocut]）＋ よこから の 図（SVG: うわあご・は・した・くちびる。顔は 右むき）を 2 コマ（ふつうの 口 → その 音・b/p は とじる → ぱっと）で くりかえす。ひらがなの ヒント・「こえを だす／いきだけ」。/θ/ /ð/ /f/ /v/ /l/ /r/ /s/ /ʃ/ /æ/ /ɑ/ /ʌ/ /w/ /j/ /b/ /p/ の レッスン（focus 2 つ まで・カード 2 まい まで。ふりかえりの L30 などは 出さない） |
| 4 | カードの 正面の 絵の 口の 形が 発音と ちがう | .motion-art | 中 | なおした: l（したが 下の はに のって なめて いる）・y（したが 口の そと）・f（うえの はが したくちびるに のって いない）を はねて つくりなおし。l は 1 回 わたしの 書きまちがい（y の 文で l を つくった）→ もう 1 回。docs/final/art/motion-rejects.md |
| 5 | API の 約束（contracts）が phonics の あたらしい sounds を けす | src/lib/api/contracts.ts | 中（カードが 出ない） | なおした（tests/loop31 が 見つけた） |
| 6 | final-art-process --motion が 口・カードの 生の 絵も ポーズと して 切りぬいて しまう | scripts/final-art-process.ts | 低 | なおした（-m-・mouthcard- を とばす） |
| 7 | 口の 絵が ない ポーズ（present・point_up・idle など 約 15%）では 口が うごかない | EmmaPhoto | 低 | まだ（Gemini のこり 22 回。いま つかうと D の やりなおしが できない） |
| 8 | ブラウザで 見て いない（口が 声と あうか・カードの ならび） | — | 中 | ディスク まち（ビルド できない）。絵の かさなりは sharp で サイトの 絵に かさねた 一覧で 見た |
| 9 | so_close は クイズ（LessonGames）の まちがいでは 出ない（ループ 116 の 9） | LessonGames | 低 | まだ |
| 10 | ディスク 162 MB → check:all・デプロイ できない（本番は ループ 102） | — | 高 | オーナーまち |

テスト: tests/loop117.test.ts（13）。vitest **232 ファイル・4,779／4,779 PASS**（`.tmp/vt105.mjs`・shard 2 は contracts を なおして もういちど）・tsc OK。一覧: docs/final/art/emma-mouth-loop117.jpg・mouth-cards-loop117.jpg・mouth-side-loop117.jpg。

### つぎの ループの さいしょに する こと
- C: の あきが 4 GB いじょう なら `npm run check:all` → とおったら `npm run deploy:lean`（ループ 103〜117）→ verify:prod・`node .tmp/burst103.mjs 12`・`loop19-prod-voice --lessons 605,672,852,962,1009,1115`。デプロイの あと 本番で（音なし）: 授業の ポーズ・まばたき・**話す 口**（data-mouth の data-on が かわる）・L1／L71／L74 の フォニックスの 口の カード。
- ディスク まちの あいだは: 口の カードの よこ図を もういちど 見なおす（したの 形）・so_close を LessonGames に。

## ループ 116（2026-12-21）— **エマ先生の うごき A・B（ポーズ 16 まい ふやして 23・ばめんで えらぶ・まばたき）（本番は まだ）**

C: の あき 235 MB（はじめ）→ 206 MB（おわり）。4 GB 未満 なので ビルド・QA・check:all・デプロイは しなかった（ループ 103〜115 と おなじ）。
**PLAN の「Update Dec 20 Emma motion」（オーナーの ねがい・つぎの ループの おもな しごと）が ループ 103〜115 で まだ 1つも されて いなかった** ので、今回から それを する。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **エマ先生の ポーズが 7 まい だけ・同じ 絵が くりかえし 出て ロボットの よう**（オーナーの ねがい A） | public/art/characters | 高（オーナーの ねがい） | なおした: Gemini で 16 まい（happy・surprised・laugh・listen〈耳に 手〉・fist_pump・high_five・head_tilt・book・point_up・shh・so_close・encourage・think_hard・goodbye・cheer・present）。顔・髪・ジャケットは 同じ（run17 の emma-idle を 参考画像に）。16 まい ぜんぶ 1回めで 合格（指・うでの 数・顔を 1 まいずつ 見た） |
| 2 | ポーズを ばめんで えらぶ・同じ ポーズが つづけて 出ない | src/lib/teacher/emmaPose.ts（あたらしい）・VirtualClassroom | 高 | なおした: あいさつ → wave/happy/high_five・フォニックス → listen/shh/point_up・ともだちの かいわ → book・こどもが いう ばん → listen/encourage/nod・クイズ → think/think_hard/head_tilt・まとめ → goodbye・おわり → cheer/goodbye。パートの 番号で きめて、まえと 同じ なら つぎの もの |
| 3 | 「いってみよう」の あとに エマ先生が なにも しない | VirtualClassroom | 中 | なおした: いえた → clap/cheer/fist_pump/high_five/happy・いえなかった → so_close（おしい！）/encourage を 2.2 秒 |
| 4 | まえは 7 まいを ぜんぶ かさねて よみこんで いた（23 まいに すると 23 まい よむ） | EmmaPhoto | 中（よわい 電波） | なおした: いまの 絵と まえの 絵の 2 まい だけ。あたらしい 絵が よめるまで まえの 絵を 出す（1 まい 約 20 KB） |
| 5 | **まばたき が ない**（3DCG の 絵は 目が ずっと ひらいた まま。オーナーの ねがい B） | EmmaPhoto・globals.css | 高 | なおした: 23 ポーズ ぜんぶ Gemini で「目を とじた だけ」の 同じ 絵（23 まい）→ `scripts/emma-blink-patch.ts` が もとの 絵との ちがいから 目の 帯 だけ を 切りだし（まゆ・口が すこし かわっても 入れない・サイトの 絵と ±6 px で あわせる）、1 まい 1 KB いかの 小さな 絵 ＋ `emmaBlinkManifest.ts`。CSS で 9.6 秒に 3 回（1 回は 2 回 つづけて・約 150ms）。うごきを へらす 設定では しない |
| 6 | 画像の 回数 | .motion-art/state.json | — | この ねがい だけの 上限 120 回（`art-generate --run motion`。FINAL の 80 回とは べつ）の うち **39 回**（ポーズ 16・まばたき 23）。やりなおし 0 |
| 7 | C: 口の かたち（音の 大きさで 8〜10 の 口）| — | 高 | **まだ**（つぎ。まばたきと 同じ しかたで「口だけ ちがう 同じ 絵」→ 口の 帯を 切りだす が つかえそう。のこり 81 回） |
| 8 | D: フォニックスの 口の カード（正面 ＋ よこから の 図・2〜3 コマ・1・2年は かな の ヒント）| — | 高 | **まだ** |
| 9 | so_close は いまは「いってみよう」で いえなかった とき だけ。クイズ（LessonGames）の まちがいでは エマの 顔（まるい 絵）の まま | LessonGames | 低 | まだ |
| 10 | ディスク 206 MB → check:all・デプロイ できない（本番は ループ 102） | — | 高 | オーナーまち |

テスト: tests/loop116.test.ts（13）。vitest **231 ファイル・4,766／4,766 PASS**（`.tmp/vt105.mjs` の 4 つ ぜんぶ 1回めで）・tsc OK。ブラウザでは まだ 見て いない（ビルド できない）。一覧: docs/final/art/emma-motion-poses-loop116.jpg・docs/final/art/emma-blink-loop116.jpg。

### つぎの ループの さいしょに する こと
- C: の あきが 4 GB いじょう なら `npm run check:all` → とおったら `npm run deploy:lean`（ループ 103〜116）→ verify:prod・`node .tmp/burst103.mjs 12`・`loop19-prod-voice --lessons 605,672,852,962,1009,1115`。デプロイの あと 本番の 授業で エマ先生の ポーズが かわる・まばたき する ことを 画面で（音なし）。
- ディスク まちの あいだは エマ C（口の かたち）: `docs/final/art/motion-prompts.md` に「口だけ ちがう 同じ 絵」（idle・open_hands・present・happy など 話す ポーズ × 口 4〜5）→ blink と 同じ 切りだし → Web Audio の 音の 大きさで えらぶ。つぎに D（口の カード）。

## ループ 115（2026-12-21）— **文の なかで よみが きまらない heteronym（Close!・Nice bow!・suspect）・声 6 文（本番は まだ）**

C: の あき 243 MB（はじめ）→ 238 MB（おわり）。4 GB 未満 なので ビルド・QA・check:all・デプロイは しなかった（ループ 103〜114 と おなじ）。
ループ 114 の「つぎ」の とおり、heteronym を ふくむ **みじかい 英語（4 語 まで）** を ぜんぶの レッスン・本・ちからだめし で さがした（`.tmp/het115.mjs` → `.tmp/het115.txt`・231 文）。そのあと「Close! 」で はじまる ながい 文も ぜんぶ。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **ロールプレイの おしい！「Close! It's an owl!」**: 文の はじめの Close! だけ では ちかい /kloʊs/ か しめる /kloʊz/ か きまらない | L114・L413・L680 ほか ぜんぶで 10 の reply.en（world-04・07・10・14・23・24・25・37） | 中 | なおした（Almost! …。JSON ＋ scripts/roleplay・roleplay:merge で かわり なし） |
| 2 | **「Nice bow!」「That's right! Nice bow!」**（L283・L297）を リボンの /boʊ/ で よむ おそれ | ロールプレイ reply | 低〜中 | なおした（cleanForSpeech: ほめる ことば ＋ bow ＋ 句読点 → bough。声だけ） |
| 3 | **1語の 文の Bow!**（Bow! Like this!・Hero pose! Wave! Bow!・Shake hands. Bow.・Perfect! Bow, too!） | L90・L240・L297・L328 | 低〜中 | なおした（文の はじめの Bow ＋ 句読点 → Bough。Bow to …・Take a bow・bow tie は そのまま） |
| 4 | **L841 phonics の suspect（あやしいと おもう＝動詞 /səˈspekt/）が L742 suspect（ようぎしゃ＝名詞 /ˈsʌspekt/）と おなじ mp3** | L841 phonics・先生の 文・tipJa | 中 | なおした（L841 も 名詞「A person who maybe did something wrong.」・わるい ことを したかも しれない ひと・tipJa ようぎしゃ） |
| 5 | wind it up（/waɪnd/・L548） | L548 tpr・かいわ | 低 | まだ（文の なかで いみが きまる。耳で きかないと わからない・SILENT） |
| 6 | They're close!・He's very close!・That was close!・So close! | ロールプレイ | — | しらべた: 文の なかで ちかい と きまる → そのまま |
| 7 | increase（L953 phonics・ふえる）・project・object・subject・progress・contest・desert・minute・refuse | phonics・vocab | — | しらべた: どれも ほかに ちがう いみの 1語 mp3 が ない → そのまま |
| 8 | 声: 6 文 | .data/tts | — | `disk-guard --min 150 -- tts:generate -- --reserve 20000`（Shake hands. Bough.・Hero pose! Wave! Bough!・L841 の 先生 など。ElevenLabs 114 クレジット・失敗 0。Almost! の 文は おなじ よみの 声が もう あった）。`loop24-voice-audit --since 2026-12-20T20:45` 1,390 こ よめない 0・`.tmp/audit113.mjs` 40 こ 無音・ながさ・音われ 0。のこり（記録の 計算）**175,493** |
| 9 | 先生の segment の Bow!（Speed challenge! … Bow!）は asRecorded だけ で cleanForSpeech を とおらない | 先生の 声 | 低 | まだ（スピードチャレンジ の なかで おじぎと わかる。かえると 先生の mp3 が 30 こ いじょう かわる） |
| 10 | ディスク 238 MB → check:all・デプロイ できない（本番は ループ 102） | — | 高 | オーナーまち |

テスト: tests/loop115.test.ts（5）。vitest **230 ファイル・4,753／4,753 PASS**（`.tmp/vt105.mjs` の 4 つ ぜんぶ 1回めで）・tsc OK。stickers:index（かわり なし）・phrasebook:doc（Almost!）。

### つぎの ループの さいしょに する こと
- C: の あきが 4 GB いじょう なら `npm run check:all` → とおったら `npm run deploy:lean`（ループ 103〜115）→ verify:prod・`node .tmp/burst103.mjs 12`・`loop19-prod-voice --lessons 605,672,852,962,1009,1115`。デプロイの あと L994・L450・L690・L64・L297・L841 の mp3 も。
- ディスク まちの あいだは: 5 語 いじょうの 文の heteronym（lead・read の かこけい・live の けいようし など）を `.tmp/het115.mjs` の 語数を ひろげて。

## ループ 114（2026-12-21）— **おなじ つづりで よみが ちがう ことば（present・record・bow・tear）の 声・声 8 文（本番は まだ）**

C: の あき 246 MB（はじめ）→ 244 MB（おわり）。4 GB 未満 なので ビルド・QA・check:all・デプロイは しなかった（ループ 103〜113 と おなじ）。
ループ 113 の「つぎ」の とおり、heteronym（read・wind・tear・close・lead・bow・record・live・present・object・project・subject・desert・minute・row など 約 60 語）を ぜんぶの vocab・tpr・phonics・スライド・本・ちからだめし で さがした（`.tmp/het114.mjs`・`.tmp/het114b.mjs`〈おなじ en で ja が ちがう 452 語〉・`.tmp/het114c.mjs`〈1語だけで よまれる 場所〉・`.tmp/ph114.mjs`〈phonics の 先生の 文〉）。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **L690 present（はっぴょうする /prɪˈzent/）が 名詞 present（プレゼント /ˈprezənt/・L28 ほか 7 レッスン）と おなじ mp3** | L690 vocab・スライド | 中（ちがう よみ） | なおした（to present。先生の 声は もともと To present.） |
| 2 | **L665 record（きろくする /rɪˈkɔːrd/）が L515 record（きろく /ˈrekərd/）と おなじ mp3** | L665 vocab・スライド | 中 | なおした（to record。先生の 声も To record.） |
| 3 | 本「The Very Long Voice Message」の record（ろくおんする）も 名詞と おなじ 声 | content/library/stories-3.json | 中 | なおした（to record） |
| 4 | 1語だけの bow（おじぎ /baʊ/）を 声が リボンの /boʊ/ で よむ おそれ（L29・L61・L64・L283・L780・L1069・L1180。教材の 1語の bow は ぜんぶ おじぎ） | 声（cleanForSpeech） | 低〜中 | なおした（声だけ「bough」〈おなじ 音〉・字幕は bow。文の なかは そのまま） |
| 5 | 1語だけの tear（なみだ /tɪr/）を やぶる /ter/ で よむ おそれ | L1192 | 低〜中 | なおした（声だけ「tier」） |
| 6 | read（phonics L191・L1191・L1196）・row・wind・object・project・subject・desert・minute・does・use | phonics・vocab | — | しらべた: どれも いみが 1つ だけ・ふつうの よみ（read /riːd/・project 名詞）→ そのまま |
| 7 | ループ 113 #9: w16Phonics の DROP_E に live | src/lib/curriculum/w16Phonics.ts | — | もんだい なし（ed の つづりの きまり〈live → lived〉で、よみの 一覧では ない） |
| 8 | 声: 8 文 | .data/tts | — | `disk-guard --min 150 -- tts:generate -- --reserve 20000`（Bough.・bough・to present・to record・tier など。ElevenLabs 40 クレジット・失敗 0）。`loop24-voice-audit --since 2026-12-20T20:45` 1,384 こ よめない 0・`.tmp/audit113.mjs` 34 こ 無音・ながさ・音われ 0。のこり（記録の 計算）**175,607** |
| 9 | 文の なかの heteronym（I read it yesterday など）は 声の モデルが 文から きめる。1語だけの もの いがいは 見て いない | — | 低 | まだ（耳で きかないと わからない・SILENT） |
| 10 | ディスク 245 MB → check:all・デプロイ できない（本番は ループ 102） | — | 高 | オーナーまち |

テスト: tests/loop114.test.ts（6）。vitest **229 ファイル・4,748／4,748 PASS**（`.tmp/vt105.mjs` の 4 つ ぜんぶ 1回めで）・tsc OK。stickers:index・phrasebook:doc（かわり なし）。

### つぎの ループの さいしょに する こと
- C: の あきが 4 GB いじょう なら `npm run check:all` → とおったら `npm run deploy:lean`（ループ 103〜114）→ verify:prod・`node .tmp/burst103.mjs 12`・`loop19-prod-voice --lessons 605,672,852,962,1009,1115`。デプロイの あと L994（two oh five）・L450 live show・L690 to present・L64 bough の mp3 も。
- ディスク まちの あいだは: ロールプレイ・本の 1語だけの こたえ（Close!・Live!・Lead! など）が いみと ちがう よみに ならないか（`.tmp/het114c.mjs` を conversation の 文字列にも）。

## ループ 113（2026-12-21）— **声の よみかた（便名・おなじ つづりの live・ト書き）と 内容レビューの 1票の さいご（quiz 2・tts 13）・声 26 文（本番は まだ）**

C: の あき 249 MB（はじめ）→ 246 MB（おわり）。4 GB 未満 なので ビルド・QA・check:all・デプロイは しなかった（ループ 103〜112 と おなじ）。
ループ 112 の「つぎ」の とおり `node .tmp/sel111.mjs quiz`（2）・`tts`（13）を 見た。**これで 内容レビューの 1票は ぜんぶ 見おわった。**

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **かいわの 声が 便名を「two hundred five」「one thousand one hundred twenty」と よむ**（レッスンの めあては two oh five・eleven twenty） | L992・L994・L996・L998・L1006 の かいわ・ことば（Flight 205／318／760／1120） | 中（ならった よみと ちがう 声） | なおした（`cleanForSpeech` で 便名は 2けたずつ〈flightNumberWords〉。声だけ・字幕は そのまま。「hundred」が ある 文〈L991 の クイズ〉は こたえが わかる ので そのまま。先生の segment は もう ことばで かいて ある） |
| 2 | **L450 live（ライブの /laɪv/）と L791 live（すむ /lɪv/）が おなじ mp3**（ttsHash が おなじ → どちらかは かならず ちがう よみ） | L450 vocab・スライド | 中 | なおした（L450 の ことばを live show／ライブショー〈なまの ショー〉に。先生の 声は もともと Live show!） |
| 3 | 行 まるごとの ト書き「(Birimo is talking, but there is no sound.)」を 声で よむ | L607 conversation.lines | 低 | なおした（`cleanForSpeech` → ""・声の 計画に 入らない・`oneVoice` は 声に しない 文を かぞえない） |
| 4 | 「mumble mumble」を ことばと して よむ（台本は Mmf） | L1184 starterEn・ロールプレイ | 低 | なおした（Mmf, what's your mmf season?・scripts/roleplay/world-40.ts も） |
| 5 | weather report（天気予報）と forecast（よほう）が クイズで おなじ こたえに 見える | L1115 vocab | 低 | なおした（よほう（これからの よそう）） |
| 6 | scope＝「みる どうぐ」なのに stethoscope は きく どうぐ | L662 tipJa | 低 | なおした（みる・しらべる どうぐ・きいて しらべる） |
| 7 | (whispering) を よむ | L614 | — | もう なおって いた（ループ 1 の ト書きの きまり） |
| 8 | 声: 26 文 | .data/tts | — | `disk-guard --min 150 -- tts:generate -- --reserve 20000`（ElevenLabs 537 クレジット・失敗 0）。`loop24-voice-audit --since 2026-12-20T20:30` 1,376 こ よめない 0・`.tmp/audit113.mjs` 26 こ 無音・ながさ・音われ 0。のこり（記録の 計算）**175,647** |
| 9 | のこり: w16Phonics の サイレント e の ことばに live（/lɪv/ は れいがい）が ある | src/lib/curriculum/w16Phonics.ts | 低 | まだ（つぎ） |
| 10 | ディスク 250 MB → check:all・デプロイ できない（本番は ループ 102） | — | 高 | オーナーまち |

テスト: tests/loop113.test.ts（9）。vitest **228 ファイル・4,742／4,742 PASS**（`.tmp/vt105.mjs` の 4 つ ぜんぶ 1回めで）・tsc OK。

### つぎの ループの さいしょに する こと
- C: の あきが 4 GB いじょう なら `npm run check:all` → とおったら `npm run deploy:lean`（ループ 103〜113）→ verify:prod・`node .tmp/burst103.mjs 12`・`loop19-prod-voice --lessons 605,672,852,962,1009,1115`。デプロイの あと L994 の かいわ（two oh five の mp3）・L450 の live show も。
- ディスク まちの あいだは: おなじ つづりで よみが ちがう ことば（live・read・wind・tear・close・lead・bow・record など）が おなじ mp3 に なって いないか ぜんぶ さがす（ループ 113 の #2 と おなじ もんだい）・#9。

## ループ 112（2026-12-21）— **ロールプレイの やさしさ・学年・おはなしとの くいちがいを なおした（内容レビューの 1票 consistency・kid・level から 約 120 か所）・声 42 文（本番は まだ）**

C: の あき 226 MB（はじめ）→ 219〜250 MB（ほかの アプリ）。4 GB 未満 なので ビルド・QA・check:all・デプロイは しなかった（ループ 103〜111 と おなじ）。
ループ 111 の「つぎ」の とおり `node .tmp/sel111.mjs consistency`（121）・`kid`（59）・`level`（74）を 1つずつ 見た。ループ 99〜100 で 日本語だけの しらせは 見おわって いる ので、**英語が かわる もの**（と その 日本語）を 中心に、まえの ループで きめた「しない」は そのまま。`.tmp/les112.mjs <n> [grep]`（かいわ・ロールプレイ・ほかの 場所）と `.tmp/ctx111.mjs` で たしかめ、`.tmp/fix99.mjs .tmp/fix112*.json --apply`（JSON ＋ scripts/roleplay）。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **子どもの こたえを わらう・「No!」で きる**（Ha ha! Onions!・No! It's a crab!・No, look! It's short! Ha ha!・Good guess, but no!・You're smart!〈きめつけ ほめ〉） | L83・L90・L101・L111・L204・L207・L245・L766・L879・L1045 | 中（子どもが はずかしく なる） | なおした（OK!・Good guess!・Hmm, look again!・Not quite.・Police officers help people, too. But…・Numbers are fun!） |
| 2 | **あぶない ことを ほめる**（ろうかで Let's run!・くうこうで running to the gate・のこぎりは てぶくろ だけ・ケーキを こっそり Maybe just one tiny bite!） | L333・L994・L542・L1093 | 中 | なおした（Let's go in!・heading to the gate・let's ask a grown-up to help!・a good hero uses it kindly!） |
| 3 | **1〜4年に よむ・かく しごと**（What's the first line?・Let's write our speeches!・Let's write in our notebooks!・You're a real writer!・reads a report）・ふりかえりの「よめたよ／よみわけ」 | L175・L206・L378・L430・L651・L177〜L210 の recap | 中（run19 の きまり） | なおした（How does it start?・make our speeches・I'll write it in my notebook!・storyteller・いえたよ／ききわけ） |
| 4 | **おはなしと あわない 事実**（リコの カードは N〜Z なのに B・キコは え なのに math・イリスは しろい つる なのに rainbow bird・はくぶつかん なのに my lab・こたえが lunch〈afternoon は おひるの あと〉） | L92・L121・L207・L811（aiTask も）・L962・L875・L193 | 低〜中 | なおした（S is for sun!・I'm good at drawing!・the white crane・visiting the museum・have a snack・leaves are solar panels・Comparing schedules online） |
| 5 | **目あての 文の かたちが ぬける**（Ham and cheese!・the slide is big・I will run away fast!） | L171・L533・L649 | 低〜中 | なおした（Then, put on ham and cheese!・bigger・If a dragon comes out, I will run away!） |
| 6 | **わかりにくい こたえ・ことば**（Yes, I was. No, I wasn't.・How come?・That's so him!・my test〈学校の テスト？〉・It was asleep〈なにが？〉・From, ～〈手紙の むすび〉・Not too much!・Close!〈さかなと カニ〉） | L464・L499・L448・L896・L746・L1047・L887・L105 | 低 | なおした |
| 7 | **むずかしい 日本語**（ダイグラフ・どうし・ひんど・ちゅうじつさ・きあつけい・1はく・はんじ・じょうほうげん〈L1057 で ならう まえ〉） | L90 recap・L442・L663・L901・L902・L968・L969・L1046（tpr と 字幕 2）・L1053・L1054 | 低 | なおした |
| 8 | ブランド名に きこえる（Hello, kitty!・I know that one!〈ロボットの ねこ〉）・カードを「ちょうだい」と いう | L107・L226・L99 | 低 | なおした（Hi, kitty!・A robot cat! Cool!・Can I have a card, too?） |
| 9 | 声: 27 ＋ 15 文 | .data/tts | — | `disk-guard --min 150 -- tts:generate -- --reserve 20000` 2 回（ElevenLabs 332 ＋ 191 クレジット・失敗 0）。`loop24-voice-audit` 1,350 こ よめない 0・`.tmp/audit112.mjs` 42 こ 無音・ながさ・音われ 0。のこり（記録の 計算）**176,184** |
| 10 | しなかった もの | — | — | conversation.lines／先生の 声に ある もの（L113・L401・L777・L95・L477・L485〜L489 やね）・ループ 98〜100 で きめた もの（L134・L46・L369・L579・L256／L263 わたしも）・testPoints の「かける」（L478・L555・L665・L868・L928）・L958 の タイトル・L761〜L764 の " の tip・L521（もう bigger than に なって いる）・L453／L456／L525（ごっこ なので OK）・L903（もう 1つの こたえと おなじに なる）・L923・L50・L1058（もう おなじ） |

シミュレーター（run20）が 2 つ 見つけた: L99 の Do you have a card for me? に This is for you. は こたえの 形で ない → Can I have a card, too?・L1045 の Is that OK? に Hmm. → No, sorry.
テスト: tests/loop112.test.ts（5）。vitest **227 ファイル・4,733／4,733 PASS**（`.tmp/vt105.mjs` の 4 つ ぜんぶ 1回めで）・tsc OK。

### つぎの ループの さいしょに する こと
- C: の あきが 4 GB いじょう なら `npm run check:all` → とおったら `npm run deploy:lean`（ループ 103〜112）→ verify:prod・`node .tmp/burst103.mjs 12`・`loop19-prod-voice --lessons 605,672,852,962,1009,1115`。デプロイの あと L7・L193・L422 の 〇〇 の 🔊 と L4・L1019・L92・L887 の かいわが mp3 で なるか。
- ディスク まちの あいだは: 内容レビューの 1票で まだ 見て いない タグは `node .tmp/sel111.mjs quiz`（2）・`tts`（13）だけ（ja・objective は ループ 98〜100、en は 111、consistency・kid・level は 112 で 見た）。そのあとは 1票の 読みかえしでは なく、ループ 57〜60 の よう な シミュレーションの 目で。

## ループ 111（2026-12-21）— **ロールプレイの 英語を アメリカの 子どもの いいかたに（内容レビューの 1票・70 か所）・声 34 文（本番は まだ）**

C: の あき 214 MB（はじめ）→ 205〜213 MB（ほかの アプリ）。4 GB 未満 なので ビルド・QA・check:all・デプロイは しなかった（ループ 103〜110 と おなじ）。
ループ 110 の「つぎ」の とおり `node .tmp/find78.mjs 1`（`.tmp/find111.txt`・482 こ）。ループ 96〜100 で OBJ と 日本語の 欄は 見おわって いた ので、こんかいは **まだ 見て いない [en] の しらせ 85 こ**（`.tmp/sel111.mjs en`）を 1つずつ 見た。`.tmp/ctx111.mjs` で いまの 値・おなじ 文が レッスンの どこに あるか・ターンの まえあと・日本語を ならべて きめ、`.tmp/fix99.mjs .tmp/fix111.json --apply`（JSON ＋ scripts/roleplay）。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **ふしぜんな 英語**（Lunchtime is soon・My ball is lost・What's this room?・This time I win・Let's kick!・a paper・How much is it all?） | L4・L46・L67・L74・L81・L399・L566 | 中（子どもが まねる 英語） | なおした（It's almost lunchtime!・I lost my ball!・What room is this?・This time I'll win!・Let's kick the ball!・a piece of paper・all together） |
| 2 | **アメリカ英語で ない／まちがった いいかた**（Break time・famous mistake・kept her dream・Poor you!・the airport staff〈1人〉・Pandas are the winner） | L33・L517・L926・L936・L959・L996・L1006・L1014・L1019 | 中 | なおした（Free time・Pandas win!・a common mistake・held on to her dream・Oh, I'm sorry!・a Baggage Service agent・I work at the airport） |
| 3 | **はじめの ターンが「Now you ask me!」**（まえに なにも ない・なにを きくか わからない） | L130・L131（aiTask も） | 中（1年） | なおした（Ask me about the weather!・Ask me what day it is!） |
| 4 | **こたえと あわない あいづち**（Who lives here? に Yes!・Tell me more! が 2かい つづく・Did you write the date? に No!・Thank you for watching に You're welcome） | L106・L625・L665・L780・L954 | 中 | なおした（Oh!・Not yet!・Thank you!・Not always.） |
| 5 | **おなじ 文が 2かい つづく**（Koalas are so cute! の あとに また Koalas are so cute!） | L251 | 低〜中 | なおした（I want to see koalas!） |
| 6 | **まちがった 事実・なぞなぞ**（南極は かがくしゃが すこしの あいだ だけ・ページは あるけど 木では ない） | L1141・L1091 | 中 | なおした（to do research・I have many pages, and I am full of stories.） |
| 7 | **For example の つかいかた**（I like dogs better. For example, …） | L843（5年の 目あて） | 低〜中 | なおした（They're fun. For example, …） |
| 8 | ことばの えらび（test music and plants・You bring home germs・My hobby is the piano・The wind broke houses・I'm so proud of you〈ともだちが いう〉） | L270・L688・L788・L795・L984 | 低 | なおした |
| 9 | 声: 34 文（70 文は おなじ よみの 声を つかう） | .data/tts | — | `disk-guard --min 150 -- tts:generate -- --reserve 20000`（ElevenLabs 447 クレジット・失敗 0・C: いちばん 少ない とき 205 MB）。`loop24-voice-audit` 86,692 こ よめない 0・`.tmp/audit111.mjs` 34 こ 0。のこり（記録の 計算）**176,707** |
| 10 | しなかった もの | — | — | **L610 Really?**（この レッスンの 目あての 文）・**L1197**（はなしの なかみが わからない）・**L699 Just once**（シミュレーターが「time」の こたえを まつ → Just one time.）・**L188 The third!**・L118・L1160・L140・L157 jelly・conversation.lines（先生の 声と つながる: L936・L1006・L1014・L1019 の lines は のこる） |

テスト: tests/loop111.test.ts（3）・docs/phrasebook.md を つくりなおし。vitest **226 ファイル・4,728／4,728 PASS**（`.tmp/vt105.mjs`。shard 4 の phrasebook だけ 1回め おちて、phrasebook:doc の あと PASS）・tsc OK。

### つぎの ループの さいしょに する こと
- C: の あきが 4 GB いじょう なら `npm run check:all` → とおったら `npm run deploy:lean`（ループ 103〜111）→ verify:prod・`node .tmp/burst103.mjs 12`・`loop19-prod-voice --lessons 605,672,852,962,1009,1115`。デプロイの あと L7・L193・L422 の 〇〇 の 🔊 と L4・L1019 の かいわが mp3 で なるか。
- ディスク まちの あいだは: `node .tmp/sel111.mjs consistency`（118）・`kid`（60）・`level`（60）の 1票。

## ループ 110（2026-12-21）— **ロールプレイの 〇〇 の お手本の 🔊 が「I'm ing.」「I have on Monday.」と よんで いた → 〇〇 を「…」（間）に・声 400 文（本番は まだ）**

C: の あき 225 MB（はじめ）→ 213〜217 MB（ほかの アプリ）。4 GB 未満 なので ビルド・QA・check:all・デプロイは しなかった（ループ 103〜109 と おなじ）。
ループ 109 の「つぎ」の とおり、先生の segment いがいの 声の 文（conversation・library・word・recap・yearly、86,730 文）を scan109 の パターンで さがした（`.tmp/scan110.ts` → `.tmp/scan110.txt`）。
いちばん 大きかったのは **ロールプレイの こたえの 候補「〇〇」**: 画面の 🔊・だまった ときの お手本・声の 計画（conversationTtsLines）が 〇〇 を **ぬいて** よんで いた（`.tmp/slot110.ts`: 〇〇 が 文の とちゅう 142・おわり 545、ちがう 文 421）。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **〇〇 が 文の とちゅう**: 「I'm 〇〇ing.」→「I'm ing.」・「I have 〇〇 on Wednesday.」→「I have on Wednesday.」・「I want a 〇〇 cake.」→「I want a cake.」 | L7〜L1190（142） | 高（子どもが 🔊 で まねる お手本が まちがった 英語） | **なおした**: `spokenSlotModel`（roleplay.ts）で 〇〇 を「…」に →「I'm…」「I have… on Wednesday.」。「…」は speechSentences で 文を わけない |
| 2 | **〇〇 が 文の おわり**: 「My favorite food is 〇〇.」→「My favorite food is.」（おわった 文に きこえる） | L1〜L1200（545） | 高 | **なおした**:「My favorite food is…」（つづきを いう 間） |
| 3 | おなじ 関数を 3 か所で: 画面の 🔊（ConversationStep の spokenModel）・きこえなかった ときの お手本・声の 計画（engine.ts）。ずれると 声が ブラウザの 声に なる | src | 中 | **なおした**: 3 か所 とも `spokenSlotModel`。tests/loop110 が ぜんぶの レッスンで 声の 計画に 入るかを みる |
| 4 | ことば・ロールプレイの 声の ハイフンの つづり（B-I-R-I-M-O・K-I-K-O・R-I-K-O・H-A-R-U） | L182〜L210（5） | 中 | **なおした**: cleanForSpeech で「K, I, K, O」（ループ 108・109 の 先生の 声と おなじ）。字幕は そのまま |
| 5 | ことば・としょかんの「Zzz...」（ズズズ） | L130・L132・L172 | 中 | **なおした**: 声だけ「Snore, snore.」（ループ 107 と おなじ）。tug-of-war・T-shirt は かわらない |
| 6 | 声: 388 ＋ 12 文 | .data/tts | — | `disk-guard --min 150 -- tts:generate -- --reserve 20000`（ElevenLabs 3,513 ＋ 196 クレジット・失敗 0・C: いちばん 少ない とき 213 MB）。`loop24-voice-audit` 400 こ よめない 0・`.tmp/audit110.mjs` 無音・ながさ・音われ 0（「…」の 間 さいだい 0.74 秒）。のこり（記録の 計算）**177,154** |
| 7 | 「…」の 間が 子どもに「ここに じぶんの ことば」と つたわるか（耳で たしかめて いない・SILENT） | — | 低 | iPhone で きく ときに |
| 8 | としょかん・会話の まっすぐな "（6,900）は 引用の しるし。cleanForSpeech で よまない ので もんだい なし | — | — | しない |
| 9 | 会話の「There it is!」「Yes, it is.」「I'd love to!」は ただしい 英語（scan の「とちゅうで きれる」は ほとんど 〇〇 の ぬけ だった） | — | — | しない |
| 10 | のこり: OK・TV など 大文字の ことば・Hmm／Mmm／Brr／Shh（ElevenLabs は おとと して よむ）は 耳で たしかめて いない | word・conversation | 低 | iPhone で きく ときに |

テスト: tests/loop110.test.ts（5）・tests/loop25 を あたらしい 関数に。vitest **225 ファイル・4,725／4,725 PASS**（`.tmp/vt105.mjs` の 4 つ ぜんぶ 1回めで）・tsc OK。

### つぎの ループの さいしょに する こと
- C: の あきが 4 GB いじょう なら `npm run check:all` → とおったら `npm run deploy:lean`（ループ 103 の src・ループ 104〜110 の 声と src）→ verify:prod・`node .tmp/burst103.mjs 12`・`loop19-prod-voice --lessons 605,672,852,962,1009,1115`。**ループ 110 は 画面（ConversationStep）も かわった** ので、デプロイの あと L7・L193・L422 の かいわで 〇〇 の 🔊 が mp3 で なるか（ネットワークで）たしかめる。
- ディスク まちの あいだは: `.tmp/find78.mjs 1` の のこり（1 票の ja／ことば えらび）。

## ループ 109（2026-12-21）— **6年（L1001〜L1200）の 先生の 声の しらせ（[tts]）を なおし、声を 158 文 つくった（本番は まだ）**

C: の あき 246 MB（はじめ）→ 225〜243 MB（ほかの アプリ）。4 GB 未満 なので ビルド・QA・check:all・デプロイは しなかった（ループ 103〜108 と おなじ）。
`node .tmp/tts105.mjs 1001 1200 - .tmp/tts109-g6.txt` → 6年の [tts] しらせ 117。`.tmp/fix109.mjs 1001 1200 --apply`（fix108 と おなじ・subtitleEn だけ）。**88 こ** あてた（L1109 の The end sounds like bull は そのままで よいので しない）。
案を 17 こ 手で かえた（OVERRIDE）: 案の「Birimo plays Mr. Lee.」を 文の とちゅうに 入れる もの（L1007・L1009）→ Birimo says,／Mr. Lee says,・小文字の C-k・a-s-h・g, r, a, t, e → 大文字 ＋ コンマ・getover／oh-puh-nup → Link it, like one word.・Zzz → Snore, snore（ループ 107 と おなじ）。話し手は `.tmp/show109.mjs` で subtitleJa の「」を 見て たしかめた。
NOSUB 12 こ（KIKO・OL・COL・QUAL・FIRST・STRONG など 大文字の つよい ところは 字幕に のこす）。
そのあと `.tmp/scan109.mjs`（scan108 の 6年 ばん）→ `.tmp/fix109b.mjs` で **のこり 70 こ**（小文字の 1もじずつ 58 セグメント → 大文字・HAPS／LAR／QUAL／PER／NOL／GETH／TEEN／KIKO → 声だけ 小文字・小文字の ハイフン w-h／l-e 4 → W, H／L, E・L1069 Bow. → Bow down.）。tests/loop109 が L1104 の Zzz. を 見つけて 手で なおした。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **1もじずつの つづりの 小文字**（i, z, e・i, t, y・b, l, e・f, u, l・o, u, s… の a／i が「アッ」「イ」） | L1001〜L1198（約 75 セグメント） | 高（6年の 語の かたちの まんなか） | 大文字 ＋ コンマ（I, Z, E・A, C, C, O, M, M, O） |
| 2 | **1つの 声で 2〜3 人の せりふ**（リーさん・スタッフ・スカイの こたえが エマの ことばに きこえる） | L1006〜L1020・L1065〜L1080・L1153 | 高 | Birimo says,・Mr. Lee says,・Skye says,・Kiko finishes with, |
| 3 | **大文字の 音節**（HAPS・LAR・QUAL・PER・NOL・GETH・TEEN・OL・COL・AL・AM）を 声が もじで よむ | L1038〜L1079・L1170・L1200 | 高 | 声は 小文字・the second beat・the am in example。字幕は 大文字の まま |
| 4 | **小文字の ハイフン**（C-k・l-e・w-h・a-s-h・ge-dover・o-pe-nup） | L1081〜L1118 | 中 | C, K・L, E・Link it, like one word. |
| 5 | **ことばの 名まえが 文に とけこむ**（We believe that means・We propose that is・Do you remember brings back） | L1152・L1163・L1172 | 中 | The words, We believe that, mean… |
| 6 | **A, B の えらびが 1もじの A に きこえる**（Is she A, the host, or B…） | L1131〜L1135 | 中 | Choice A, … Choice B |
| 7 | **とちゅうで きれる 文**（I see your point, but.・Our guest today is.・There are, and then what） | L1022・L1135・L1181・L1182 | 中 | but... then add your idea.・and then your guest |
| 8 | **Zzz・Vvv・Bow.**（グーグーが ズズズ・ヴヴヴ・Bow が ボウ） | L1069・L1104・L1157・L1191 | 中 | Snore, snore・and buzz・Bow down |
| 9 | 声: 158 文 | .data/tts | — | `disk-guard --min 150 -- tts:generate -- --reserve 20000`（ElevenLabs 11,697 クレジット・失敗 0・C: いちばん 少ない とき 225 MB）。`loop24-voice-audit` よめない 0・`.tmp/audit109.mjs` 158 こ 0。のこり（記録の 計算）**180,863** |
| 10 | のこり: SIX・DRY・FOUR・BOO・THE END・OK などの 大文字の ことば（もじで よむか 耳で たしかめて いない）・Well.（いど）だけの 行 | L1031〜L1197 | 低 | iPhone で きく ときに。**1〜6年の [tts] しらせは これで ぜんぶ おわり** |

テスト: tests/loop109.test.ts（4）。vitest 224 ファイル・4,720／4,720 PASS（`.tmp/vt105.mjs` の 4 つ ぜんぶ 1回めで）・tsc OK。

### つぎの ループの さいしょに する こと
- C: の あきが 4 GB いじょう なら `npm run check:all` → とおったら `npm run deploy:lean`（ループ 103 の src・ループ 104〜109 の 声）→ verify:prod・`node .tmp/burst103.mjs 12`・`loop19-prod-voice --lessons 605,672,852,962,1009,1115`。
- ディスク まちの あいだは: `.tmp/find78.mjs 1` の のこり（1 票の ja／ことば えらび）か、ロールプレイ・としょかんの 声の 文の おなじ かたち（1もじずつの 小文字・Zzz）を scan109 の パターンで さがす。

## ループ 108（2026-12-21）— **5年（L801〜L1000）の 先生の 声の しらせ（[tts]）を なおし、声を 166 文 つくった（本番は まだ）**

C: の あき 266 MB（はじめ）→ 241〜259 MB（ほかの アプリ）。4 GB 未満 なので ビルド・QA・check:all・デプロイは しなかった（ループ 103〜107 と おなじ）。
`node .tmp/tts105.mjs 801 1000 - .tmp/tts108-g5.txt` → 5年の [tts] しらせ 159（say ＋ 字幕）。`.tmp/fix108.mjs 801 1000 --apply`（fix107 と おなじ・subtitleEn だけ。あたらしく ハイフンの 1もじずつ〈I-B-L-E・I-M・R-E・O-R〉は コンマ〈I, B, L, E〉に・まっすぐな " は つかわない）。127 こ あてた（L803 F L O U R は ループ 104 と おなじ なので しない・L861 の モデルの 文 2 こは expressions と おなじ なので しない）。
話し手を たした ところは subtitleJa・台本で たしかめた（`.tmp/ja108.mjs`）。L988 の Riko asks・L984 の Kiko asks は 台本に ないので I ask／We ask に。
そのあと `.tmp/scan108.mjs` が おなじ かたちの のこり 39 こを 見つけた → `.tmp/fix108b.mjs`（**レビューは 小文字の a だけ しらせて いた が、1もじずつの 小文字 ぜんぶ を 大文字に**・ic → ick・For／And／To is tiny → The word…・So that tells → The words so that tell・Bow. → Bow down.）。tests/loop108 が L844 seg18・L895 seg1 の One reason is that. と 字幕 3 こを 見つけて なおした。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **1もじずつの つづりの 小文字**（a, l・w, a, r, d・a, n, c, e の a が「アッ」・E r が ためらい・I c が I see）| L902〜L997（約 45） | 高（5年の 語の かたちの まんなか） | 大文字 ＋ コンマ（A, L・W, A, R, D・E, R・I, C） |
| 2 | **ことばの おわりだけ**（ible・ic・al・de・Re・Im を「アル」「レイ」「アイム」と よむ） | L861〜L870・L881〜L890・L913〜L922・L945 | 高 | I, B, L, E・the ick ending・A, L・D, E・R, E・I, M |
| 3 | **1つの 声で 2〜3 人の せりふ**（たずねた 人が じぶんで こたえる・エマが いう ように きこえる） | L802・L816・L845〜L859・L873〜L885・L962〜L988（約 35） | 高（ストーリーの いみが かわる） | Birimo says,・Riko stands up and says, など。台本に ない 人は 入れない |
| 4 | **ことばの 名まえが 文に とけこむ**（For is tiny・So that tells・Not fixes・But joins・I think tells・gets had・Use and.） | L805〜L869・L917・L932〜L959・L972 | 中 | The word for・The words so that tell |
| 5 | **文の とちゅうの ?**（How can we help? asks…・Why is it so weak? asks…・How about you? passes…） | L841・L851・L981・L987 | 中 | The question, … ・To ask for a job, say, … |
| 6 | **とちゅうで きれる 文**（One reason is that.・What do you mean by?・This is.・part of.・but.） | L820・L844・L866〜L869・L895・L942 | 中 | ... ・ぜんぶの 文（This is a shrine.） |
| 7 | **In ＋ れいぶん ＋ , X is weak**（In Can I ask a question, can is…） | L835〜L840 | 中 | れいぶんを さきに。Here, can is weak. |
| 8 | **ひとつの ことばが 2つの よみ**（Bow! → ボウ・Well. → えーと・No, really → エマが No・Usb を U S B と よむ と A と B が おなじ） | L892・L895・L916・L919・L924・L945・L951 | 中 | Bow down・A well・Actually,・yoos-bub |
| 9 | 声: 166 文 | .data/tts | — | `disk-guard --min 150 -- tts:generate -- --reserve 20000`（ElevenLabs 13,709 クレジット・失敗 0・C: いちばん 少ない とき 241 MB）。`loop24-voice-audit` よめない 0・`.tmp/audit108.mjs` 166 こ 0。のこり（記録の 計算）**192,560** |
| 10 | のこり: 5年の 2 文字の 大文字の つよめ（SO・DO・CAN）は 声で もじに なるか 耳で たしかめて いない・6年の [tts] しらせ 117・2年 3 | L851〜L856 ほか | 低 | iPhone で きく ときに。つぎは 6年（L1001〜L1200） |

テスト: tests/loop108.test.ts（5）。vitest 223 ファイル・4,716／4,716 PASS（`.tmp/vt105.mjs` の 4 つ ぜんぶ 1回めで）・tsc OK。

### つぎの ループの さいしょに する こと
- C: の あきが 4 GB いじょう なら `npm run check:all` → とおったら `npm run deploy:lean`（ループ 103 の src・ループ 104〜108 の 声）→ verify:prod・`node .tmp/burst103.mjs 12`・`loop19-prod-voice --lessons 452,605,672,852,936,962`。
- ディスク まちの あいだは 6年: `node .tmp/tts105.mjs 1001 1200 - .tmp/tts109-g6.txt` → `.tmp/fix108.mjs 1001 1200`（OVERRIDE・NOSUB を 6年 ように かきかえる・話し手は `.tmp/ja108.mjs` で 台本を 見る）→ `.tmp/scan108.mjs`（27〜34 を 34〜40 に）で のこりを さがす。

## ループ 107（2026-12-21）— **4年（L601〜L800）の 先生の 声の しらせ（[tts]）を なおし、声を 84 文 つくった（本番は まだ）**

C: の あき 1.5 GB（はじめ）→ とちゅう 200〜270 MB（ほかの アプリ。わたしは 大きな ものを 書いて いない）。4 GB 未満 なので ビルド・QA・check:all・デプロイは しなかった（ループ 103〜106 と おなじ）。
`node .tmp/tts105.mjs 601 800 - .tmp/tts107-g4.txt` → 4年の [tts] しらせ 86（say 73 ＋ 字幕 13）。`.tmp/fix107.mjs 601 800 --apply`（fix106 と おなじ・subtitleEn だけ。あたらしく NOSUB: 字幕の 大文字の つよい ところ・11:00・HELLO は 目で 見る ため のこす）。73 こ あてた（L701 の Vvv は sss／zzz／fff と おなじ なので しない）。
そのあと tests/loop107 が おなじ かたちの のこり 11 こを 見つけた → `.tmp/fix107b.mjs`（Zzz → Snore, snore・Yaaawn → Yawn／Ahh・HELLO → Hello!!・L703 の z の おとは zzz）。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **つよい ところの 大文字**（SCI・PHO・TOG・GRAPH・LEC・TRIC・OL・MAG・PER・CAN・MER・IT・MEX・TRA・FOOT・KEY・DOOR…）→ 声が もじで よむ／IT を アイティー・GET を ハードな g | L671〜L675・L691・L717・L718・L720・L731・L733・L734 | 高（4年の アクセントの まんなか） | 小文字・「strong at the start／strong on mer」・energetic は jet。字幕は 大文字の まま |
| 2 | **モデルの 文が エマ じしんの ことばに きこえる**（Hold on, please.・I'm sorry.・You're on mute.・Let me show you my room.・It's OK, Pip.） | L603〜L620（10） | 高（でんわ の ワールドの はじめ） | Say,・We say,・Birimo answers,・Kiko calls Riko and says, |
| 3 | **ことばの 名前が 文に とけこむ**（Could you is soft・Why don't you is・What's wrong is・Let me show you starts・Add by and how you go） | L602・L604・L612・L637・L645・L711・L712・L782・L798 | 中 | 「,」・The question,・Start with,・words with in, |
| 4 | **? ! の あとの かけら**（Who's there? in a deep voice.・I'm free! with a big smile.・Help! in the dark.） | L762・L766・L770 | 中 | ようすを まえに（ask in a deep voice, Who's there?） |
| 5 | **とちゅうで きれる 文**（It's fun to, and, It's hard to.・I usually go to bed at, and…・There's a, and・I hope you, and then） | L615・L720・L747・L749・L772・L776・L785・L787 | 中 | ... や ぜんぶの れいぶん（I usually go to bed at nine.） |
| 6 | **いびき・あくび・大声**（Zzz・Yaaawn・HELLO） | L618・L626・L641・L642・L746・L758・L767・L784・L797・L799 | 中 | Snore, snore・Yawn!／Ahh!・Hello!! |
| 7 | **かけら・子音・もじ**（A-wake・Gi-ant・Hel… lo…・Nt, nt・P, p・id・ic・before I C・Im.） | L657・L660・L672・L690・L702・L711・L757・L767・L771 | 中 | Soft start, strong wake・Puh, puh・the ick ending・Im, like in impossible・Hello, nice and slow |
| 8 | **11:00**（イレブン ハンドレッド）・**It's／Its**（声で おなじ）・Watch!（みて！に きこえる）・Remember the whole world | L695・L704・L743・L629 | 中 | eleven o'clock（字幕は 11:00）・They sound the same, but look at the mark・Look at your watch!・Look back at World 21。10:15 などは 声が ただしく よむ ので そのまま |
| 9 | 声: 84 文 | .data/tts | — | `tts:generate -- --reserve 20000`（ElevenLabs 6,094 クレジット・失敗 0）。disk-guard は C: が 200 MB で 1 回め はじめず → vitest の あと 274 MB・`--min 150` で（いちばん 少ない とき 266 MB）。`loop24-voice-audit --since 2026-12-20T18:55` よめない 0・`.tmp/audit107.mjs` 84 こ 0。のこり（記録の 計算）**206,269** |
| 10 | のこり: 5・6年の [tts] しらせ（5年 159・6年 117）・2年 3 | — | — | つぎは 5年（L801〜L1000） |

テスト: tests/loop107.test.ts（5）。vitest 222 ファイル・4,711／4,711 PASS（`.tmp/vt105.mjs`）・tsc OK。

### つぎの ループの さいしょに する こと
- C: の あきが 4 GB いじょう なら `npm run check:all` → とおったら `npm run deploy:lean`（ループ 103 の src・ループ 104〜107 の 声）→ verify:prod・`node .tmp/burst103.mjs 12`・`loop19-prod-voice --lessons 131,452,556,605,672,770`。
- **C: が 300 MB を きる ことが ある**（ループ 107）。声づくりも disk-guard を つかう。
- ディスク まちの あいだは 5年: `node .tmp/tts105.mjs 801 1000 - .tmp/tts108-g5.txt` → `.tmp/fix107.mjs 801 1000`（OVERRIDE・NOSUB を 5年 ように かきかえる）→ tests の パターンで のこりを さがす。

## ループ 106（2026-12-21）— **3年（L401〜L600）の 先生の 声の しらせ（[tts]）を なおし、声を 72 文 つくった・ループ 105 の 字幕の まちがい 7 こを もどした（本番は まだ）**

C: の あき 1.8 GB（はじめ）→ 1.7 GB。4 GB 未満 なので ビルド・QA・check:all・デプロイは しなかった（ループ 103〜105 と おなじ）。
`.tmp/tts105.mjs 401 600` → 3年の [tts] しらせ 89（say 72 ＋ 字幕 17）。`.tmp/fix106.mjs 401 600 --apply`（fix105 と おなじ しくみ・OVERRIDE は L547／L599）。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **fix105／fix106 が 日本語の 字幕（subtitleJa）の なかの 英語も かえた**（「between the big tree the word and the small tree」「The word Let's で」「That question は」「E R だよ」・L5x の must, land… が きえた）| ループ 105: W05・W10〜W12 の 7 こ・ループ 106: 8 こ | 高（画面に でる まちがい） | もどした（`.tmp/fix106b.mjs`・`fix106c.mjs`）。L598 だけ「Hello, everyone。」。tests/loop106 で みはる |
| 2 | **日本語の なかの ed／er／est／st／ew**（エド・ためらいの アー・エスト・ストリート・Ew!）| L451〜L453・L464・L511〜L513・L531〜L540 | 高（3年の 文法の まんなか） | E D・e r・e s t・E W に |
| 3 | **kw／skw**（もじ K-W と よむ）| L556〜L570（9）| 高（フォニックス） | kwuh／skwuh |
| 4 | **singed／swimmed の じょうだん**（singed は「こげた」の ほんとうの ことば）| L456・L458 | 中 | We never add E D to sing or swim |
| 5 | **I'm... ing・The... are... ing**（ing だけ よむ）| L430・L449・L450 | 中 | れいぶん（I'm eating. Two friends are dancing.）|
| 6 | **せりふの ぬし**（ハルの せりふの あとに エマの こたえ）| L413・L581・L584・L585 | 中 | I say,・Kiko looks around and says, |
| 7 | **Then links／Put are at the front／use it／Put and**（ことばの 名前が 文に とけこむ）| L403・L424・L428・L429・L441 | 中 | The word then・the word are など |
| 8 | **きごう・もじ**（～・〜・人・Zzz・Creeeak・Hel-lo・Ts／Ns／Ps・Id・Live の よみ）| L432・L450・L453・L468・L471・L498・L532・L539・L547・L565・L592・L598・L599 | 中 | なおした（Live show・T's・An id sound・Snore, snore など）|
| 9 | 声: 72 文 | .data/tts | — | `tts:generate -- --reserve 20000`（ElevenLabs 4,880 クレジット・失敗 0）。`loop24-voice-audit --since 2026-12-20T18:30` よめない 0・`.tmp/audit106.mjs` 72 こ 0。のこり（記録の 計算）**212,363** |
| 10 | のこり: 4〜6年の [tts] しらせ（4年 86・5年 159・6年 117）| — | — | つぎは 4年（L601〜L800）。fix106 は もう 日本語の 字幕を かえない |

テスト: tests/loop106.test.ts（5）。

### つぎの ループの さいしょに する こと
- C: の あきが 4 GB いじょう なら `npm run check:all` → とおったら `npm run deploy:lean`（ループ 103 の src・ループ 104〜106 の 声）→ verify:prod・`node .tmp/burst103.mjs 12`・`loop19-prod-voice --lessons 93,131,329,452,511,556`。
- ディスク まちの あいだは 4年: `node .tmp/tts105.mjs 601 800 - .tmp/tts107-g4.txt` → `.tmp/fix106.mjs 601 800`（もう subtitleEn だけ かえる・OVERRIDE を 4年 ように かきかえる）。

## ループ 105（2026-12-21）— **1・2年（L1〜L400）の 先生の 声の しらせ（[tts]）を なおし、声を 218 文 つくった（本番は まだ）**

C: の あき 2.0 GB（はじめ）→ 1.8 GB。4 GB 未満 なので ビルド・QA・check:all・デプロイは しなかった（ループ 103・104 と おなじ）。
ビルドの いらない 内容: 内容レビューの [tts] しらせ（`.tmp/tts105.mjs` が find101 を いま 走らせて 学年ごとに だす: 1年 104・2年 98・3年 89・4年 86・5年 159・6年 117）の うち、子どもが さいしょに きく 1・2年を ぜんぶ 見た。
`.tmp/fix105.mjs <from> <to> [--apply]`（いまの say が before と ぴったりの ときだけ・en に かなは いれない・字幕は かわった 英語が そのまま ある ときだけ）＋ `.tmp/fix105b.mjs`（おなじ かたちの のこり・`.tmp/scan105.mjs`／`scan105b.mjs` で さがした）。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **文の かたの a が 日本語の まえで きれる**（「I see a で」「It's a の あとに」「Is it a で」「Let's go to the で」）→ 声は a を もじの なまえ「エー」と よむ | 1年 L13〜L176（約 30） | 高（1年の 文の かたの まんなか） | なおした（I see a... で・Let's go to the park. の ように） |
| 2 | **ことばの かけら**（ha-nd・ca-mp・mu-st・te-nt・mi-lk・gi-ft・Tues-day・Thurs-day・Sat-ur-day・Sched-ule・pre-sen-ta-tion・hos, pi, tal・but, ter, fly）と ことばで ない 子音（Nt, nt・Lk, lk・nch, nch）・L5 の s-i-t（もじの なまえ） | 1年 L41〜L180 | 高 | なおした（ことば ぜんたいを ゆっくり・lunch, bench・ス、イ、トゥ）。Bye-bye・Ding-dong・Break-fast など ほんとうの ことばの ハイフンは そのまま |
| 3 | **2年の le の おとを「ul」**（ユー・エル と よむ）・-er／-ed／-est の ハイフン（マイナス）・t／d を もじの なまえ（Washed, t. → ティー） | 2年 L286〜L360（約 30） | 高（2年の フォニックス） | なおした（ull・E R／E D・ト／ド。en の セグメントは tuh／duh／sss／kuh／juh／guh） |
| 4 | **1つの 声で 2〜4 人の せりふ**（だれが いったか わからない） | L61・L63・L92・L95・L97・L100・L106・L109・L175・L189・L205・L282・L354・L359 | 中 | なおした（Kiko says,・ハルくんが きくよ。 など） |
| 5 | **えらぶ クイズの「A, I like …」**（a が「アッ」に きこえる）・「X それとも Y」に ？ が ない・「Or here you are.」 | L43・L45・L116・L119・L158〜L165・L191〜L195・L250・L392 | 中 | なおした（Choice A／Or choice B・X？ それとも Y？・Or, Here it is?） |
| 6 | **日本語の じょしの まえの「.」**（I like blue. は → 文が きれて「ハ」） | 1年 L76〜L163・2年 L258（約 35） | 中 | なおした（「.」を とる・は の あとに 、）。字幕は そのまま |
| 7 | **きごう**（＋ を プラス・→ を やじるし・「〜が とくい」）・1ぽ・ィエ・Grrr・Gochisousama・500／800 の すうじ・pan（パン） | L92〜L199・L215・L218・L220・L278・L359 | 中 | なおした（もじの あとに please・ちゅうもん、ねだん・いっぽ・イェ・Rumble・ごちそうさま・ごひゃく・パン）。「ア～」（のばす）と「〜も」（いみ）は のこした |
| 8 | **ききまちがえる 英語**（Don't forget is.・Let's invites・How was asks・Say the before・No a with bread・I want to is fine・a tiny u・Pi, a, no・Hel, i・Beau・cu, la・Gs・Au!・sayed） | 2年 L228〜L393 | 中 | なおした（the word is・Pee, ah, no・Byoo・G's・Aw! など。字幕も） |
| 9 | 声: 218 文 | .data/tts | — | `tts:generate -- --reserve 20000` 124 ＋ 94 文（11,926 クレジット・失敗 0）。`loop24-voice-audit --since 2026-12-20T17:45` よめない 0・`.tmp/audit105.mjs` で 2 こ（L131 16 秒・L305 だまり 3.8 秒）→ `--repair --redo` で つくりなおし → 0。のこり（記録の 計算）**217,243** |
| 10 | のこり: L337 の BA-na-na（ハイフンで よみが かわるか わからない）・3〜6年の [tts] しらせ（451）| — | — | そのまま。つぎは 3年（L401〜L600 の 89）から おなじ 道具で |

テスト: tests/loop105.test.ts（9）。

### つぎの ループの さいしょに する こと
- C: の あきが 4 GB いじょう なら `npm run check:all` → とおったら `npm run deploy:lean`（ループ 103 の src・ループ 104・105 の 声）→ verify:prod・`node .tmp/burst103.mjs 12`・`loop19-prod-voice --lessons 93,131,191,290,329,452`。
- ディスク まちの あいだは `node .tmp/tts105.mjs 401 600 - .tmp/tts106-g3.txt` → `.tmp/fix105.mjs 401 600`（OVERRIDE を 見なおす）。

## ループ 104（2026-12-21）— **先生の 声の クイズで A と B が おなじに きこえる もの・おとを もじの なまえで よむ ところ（2〜6年）を なおし、声を 57 文 つくった（本番は まだ）**

C: の あき 1.7 GB（はじめ）→ 1.5 GB（おわり・ほかの アプリ）。4 GB 未満 なので ビルド・QA・check:all・デプロイは しなかった（ループ 103 の src の なおしも まだ 本番に 出せない）。
そこで ビルドの いらない 内容を 見た: `node .tmp/find101.mjs 1` の 先生の 声の しらせ（[tts] 696 こ・`.tmp/tts104.mjs` で 学年ごと）と、あたらしい 見かた 2 つ — `.tmp/ab104.mjs`（声の クイズ「A, … Or B, …」で A と B の ちがいが 1 語 だけの 184 こ）・`.tmp/snd104.mjs`／`.tmp/bad104.mjs`（おとの こたえを 1もじで かいた ところ・L361〜）。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **声の クイズで A と B が 声では おなじ**（L366「A, My mom washs the car. Or B, … washes …」・L367 teachs／teaches）。2年は 字を よまない きまり なので 声だけが たより | L366・L367（2年） | 高 | なおした（きこえる まちがい wash・teach） |
| 2 | **つづりの クイズを 声で よむと A と B が おなじ**（studyed／studied・droped／dropped・one／won・blue／blew）。「Riko blank the map」の blank も そのまま よむ。こたえの ほめことばが「Great listening!」「Super ears!」 | L452・L453・L497・L498（3年） | 高 | なおした（Riko... the map・Spelling A, S T U D Y E D. Or spelling B, S T U D I E D.・Great spelling!／Super eyes!・字幕も）。スライドは「スライドの ことばは レッスンに ある」きまり なので -ed の まま（字幕に A／B） |
| 3 | **2年の やわらかい c・g が もじの なまえ**（C says s → 声は「エス」・G says j →「ジェイ」・E D says t →「ティー」） | L271〜L280・L296・L299・L300・L347・L350・L359（mix 16） | 高（2年の フォニックスの まんなか） | なおした（ループ 102 と おなじ かな: C says ス・G says ジ・C says ク・E D says トゥ） |
| 4 | **W13 の おとの まとめが もじの なまえ**（Works, s. Rides, z. → エス・ズィー・「S, z, iz!」・「a buzzy z」） | L386・L387・L390・L374・L394・L395 | 中 | なおした（Works ends with sss. Rides ends with zzz.・Sss, zzz, iz!・a buzzy sound） |
| 5 | **ch・j の おと**（C H says ch・the ch sound・D G E says j・Same j sound・J, j, j!・Ch, ch, ch!） | L367・L376・L380・L381・L385・L388・L586・L587・L589・L596・L598 | 中 | なおした（the sound at the start of chair／jump・Choo, choo!・Jump, jump, jump!・小文字の d g e → D G E） |
| 6 | **ことばで ない つづり**（eez・duz／dooz）を 声が 1もじずつ よむ かも | L371・L372・L373 | 中 | なおした（ends like knees・Does rhymes with buzz, not with news） |
| 7 | **P H says f**（声は「エフ」） | L409・L410・L418・L420・L612・L1039 | 低〜中 | なおした（P H says fff） |
| 8 | mix の 日本語の 中の 小文字（sh なら es!・y を i に かえて es！ → 声で「エス」が s と おなじ）・Studies, Y to I E S（1つづきに きこえる）・ed の おわり（Danced says t） | L366・L371・L375・L592・L597 | 低 | なおした（S H なら E S!・Studies changes Y to I, then adds E S.・a tiny tuh／a soft duh） |
| 9 | 声: 57 文 | .data/tts | — | `tts:generate -- --reserve 20000` 57 文（3,465 クレジット・失敗 0）→ のこり（記録の 計算）**229,240**。`loop24-voice-audit --since` よめない 0・`.tmp/audit104.mjs` 無音・ながさ・音われ 0 |
| 10 | のこり: ed の おわりを「a quick t／a soft d」と もじで いう ところ（L451〜L477 約 15）・「Snake S. Bee Z.」（L370・もじの なまえで おぼえる くふう）・スペルを おしえる ところ（o, u, s など）| — | — | そのまま（t／d は 声でも ききわけ られる・もじと して いって いる）。つぎに 見る なら 「tiny tuh」に そろえるか |

テスト: tests/loop104.test.ts（8: washs などを 声に しない・つづりの クイズ・eez／duz・「says s／j／f」「the ch sound」が ない・mix の かな・en に かな なし）。vitest **219 ファイル・4,692／4,692 PASS**・tsc OK。

### つぎの ループの さいしょに する こと
- C: の あきが 4 GB いじょう なら `npm run check:all` → とおったら **`npm run deploy:lean`**（ループ 103 の src と ループ 104 の 声）→ verify:prod・`node .tmp/burst103.mjs 12`・`loop19-prod-voice --lessons 271,366,386,452,497,587`。
- そのあと QA（60 レッスン）。

## ループ 103（2026-12-21）— **ディスクが すくなくても デプロイ できる `deploy:lean` で ループ 101・102 を 本番に・本番の DB チェックが あたらしい 接続で 503 に なる のを 見つけて なおした（まだ 本番に 出して いない）**

C: の あき 2.8 GB（はじめ）→ 1.6 GB（おわり・ほかの アプリ）。4 GB を きって いる ので ビルド・QA・check:all は できない。そこで まず「デプロイに 2.6 GB いる」こと じたいを なおした。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **デプロイに 約 3.5 GB の あきが いる**（deploy:prod が けして いた 声の パック 2.6 GB を ぜんぶ ディスクに もどしてから vercel CLI に わたす）。C: が 3 GB を きる 日が おおく、ループ 40〜83・101〜102 が 本番に 出せなかった | scripts/deploy-prod.mjs | 高（なおしが 子どもに とどかない） | なおした: **`npm run deploy:lean`**（scripts/deploy-lean.mjs）。パックは 名簿（.data/tts-pack-names.json）から 1 つずつ メモリで つくって SHA1 だけ 出す → Vercel の API に ファイル一覧を わたし、Vercel に ない ファイル だけ 送る（こんかい 52 こ・1分）。ディスクに 書くのは あたらしい パック（9 こ・約 18 MB）だけ。送る 一覧は vercel CLI と おなじ（.vercelignore ＋ CLI の きまり・scripts/lib/vercelFiles.mjs）で、`--compare` で 本番の 一覧と くらべて「本番だけ 0」を たしかめた。ビルドは いつもどおり Vercel の 上 |
| 2 | **本番の `isDbUp()` が あたらしい DB 接続の とき 1.5 秒で 見きって「つながらない」に なる**（2分 いじょう つかわれて いない インスタンス・いっしょに きた リクエスト）。/api/health が 503・LINE の「PDFをひらく」（/d/<token>）が「ただいま表示できません」。いっしょに 12 回 → 3 回 503（どれも 約 2.0 秒＝1.5 秒の 見きり）。verify:prod は 3 回 つづけて ダウンロードページで NG・4 回めは /api/health で NG | src/lib/db.ts | 高（保護者が LINE から ひらく ページ・ほかの API も オフラインに なりうる） | なおした（**本番は まだ**）: 1.5 秒で 見きるのは 2分 いないに つながって いた とき（おそくても grace で OK）と エラーの あと（markDbDown・本当に 止まって いる とき）だけ。ほかは 6 秒 まつ。おなじ インスタンスで いっしょの 確認は 1 つの SELECT 1 を まつ。tests/db-health（＋2） |
| 3 | **/d/<token> の ページと PDF は さきに isDbUp() を 見て いた**（めったに ひらかれない ので いつも コールド）。DB の エラーも「リンクが使えません」に なって いた | src/app/d/[token] | 中 | なおした（**本番は まだ**）: `lookupDeliveryLink`（src/lib/services/deliveryLink.ts）で じかに さがす・つながらない エラーは 1.5 秒 まって 1 回 やりなおす・2 回 だめなら「ただいま」 |
| 4 | ループ 101・102 の 声（205 文）と つなげよみの なおしが 本番に なかった | 本番 | 高 | 出した（deploy:lean・9.6分）。`loop19-prod-voice --lessons 1,61,151,213,241,381` **6/6**・`loop40-doubletap --prod` NG 0 |
| 5 | verify:prod 71/74（ダウンロードページ 3 こ）・73/75（/api/health 2 こ） | 本番 | — | 2・3 の せい（ループ 100 と おなじ src。こんかいの デプロイの しかたの せい では ない: Vercel の ビルドログ・ソースの 一覧を ループ 100 と くらべて、ちがいは あたらしい ファイル だけ） |
| 6 | QA（60 レッスン）・check:all | — | — | **できなかった**（ディスク 4 GB 未満で ビルド できない）。vitest は ぜんぶ（218 ファイル・4,684）PASS・tsc OK |

テスト: tests/loop103.test.ts（9: パックを ディスクに もどさない packTts・送る 一覧の きまり・/d/<token> の さがしかた）・tests/db-health.test.ts（あたらしい 接続 2 秒・いっしょの 確認）。

### つぎの ループの さいしょに する こと
- C: の あきが 4 GB いじょう なら `check:all` → とおったら **`npm run deploy:lean`**（もう deploy:prod は いらない・ディスクを つかわない）→ verify:prod（ダウンロードページ・/api/health が とおるか）・`node .tmp/burst103.mjs 12`（503 が 0 か）。
- そのあと QA（60 レッスン）。

## ループ 102（2026-12-20）— **1・2年（L61〜L360）の 先生の 声の つなげよみも かなの おとに（122 文）・声を つくった**

QA: 種 2026122102 の 60 レッスン ＋ 12 テスト（`QA-loop102.md`・`.tmp/pick102.ts`・ブラウザ 2）→ **71/72**（L372 は わたしが 声を つくって いた 12:49 UTC に「ロボットが おそかった」7〜10 秒）→ ブラウザ 1 つで **2/2**（`QA-loop102-retry.md`）。
ループ 101 の 8（L61〜L200 の つなげよみ）を `.tmp/blend102.mjs <from> <to> [--apply]` で。blend101 に たした もの: 大文字で はじまる つづり（Th, i, n, thin）・2〜3もじの おと（sh ch th wh ck ng nk・st bl tr などの ブレンド・mp nd nt）・母音チーム（ai ay ee ea oa oo ou ow oi oy igh ie ar or er ir ur）・マジック e（c, a, k, e → ク、エイ、ク）・「...」の あと・つぎの つなげよみに くいこむ とき（c, ar, car! st, ar, star!）・ことばごとの おと（みじかい oo の book・やわらかい c／g・air／ear・おわりの y）。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **1年 L61〜L200 の つなげよみが もじの なまえ**（sh, i, p. ship! → エスエイチ・アイ・ピー。Th, i, n, thin・D, u, ck, duck・tr, ai, n. Train など） | world-03〜07 の 74 セグメント | 高（1年の フォニックスの まんなか） | なおした（シュ、イ、プ、ship!・ス、イ、ン、thin・トゥル、エイ、ン、Train） |
| 2 | **マジック e の つづりで e まで よんで いた**（c, a, k, e. Cake! しーっ、おわりの e は しずか → 声は「イー」と いって いた） | L151〜L159・L177 | 高（おしえる ことと ぎゃく） | なおした（ク、エイ、ク、Cake!・e は よまない） |
| 3 | **英語だけの セグメント（lang "en"）の つなげよみ**（L101〜L109 C, r, a, b... crab!・L177・L212・L217・L278） | world-04・06・08・10 の 17（1・2 の かずに ふくむ） | 中 | なおした（ワールド 12 まで なので lang を "mix" に して かな。W13〜 は 英語だけの きまり） |
| 4 | **2年 L201〜L360 の おなじ つなげよみ**（m, oo, n, moon・c, ar, car・h, ai, r・g, i, a, n, t など） | world-07〜10 の 45 | 中 | なおした（book／cook／foot／wool は みじかい ウ・face／page などは やわらかい ス／ジ・ow は アウ） |
| 5 | **L381・L382（2年・英語だけ）**「B, r, i, dge. Bridge!」 | world-13 | 中 | なおした（Bridge! Edge! At the end, dge sounds like the start of jam.・かなは つかえない ので つづりを よまない 英語に。字幕も おなじに） |
| 6 | **L182「It says /eɪ/.」**（IPA の きごうを 声が よむ） | world-07 | 中 | なおした（エイ）。L1〜L1200 で /…/ は これ だけ だった |
| 7 | 声の 点検: 新しい 122 文 | .data/tts | — | よめない 0・無音・みじかすぎ・ながすぎ・音われ 0（`loop24-voice-audit --since`・`.tmp/audit102.mjs`） |
| 8 | 音節わけ（Pic, nic・Sat-ur-day・Ap, ple・Yel, low）は そのまま | 1・2年 約 45 | — | 声で よんでも おかしく ない（どの かたまりにも 母音）。tests/loop102 も ゆるす |
| 9 | ループ 101 の E2E 8 NG（L125・L156「ロボットが おそかった」・保護者の /api/parent/overview 503） | check:all | 低 | 503 は DB に とどかない ときの きまった こたえ（`withAuthApi`）。PC が CPU 100%・あき メモリ 269 MB の とき。この ループの check:all で たしかめる |
| 10 | のこり: L1036「R, e, c, e, i, v, e. Receive.」（6年・スペルを おしえる ところ＝もじの なまえで よい）・L195「M, o, n...」（そらに かく）・L548 El-e-va-tor・L709 O-ver-eat | — | — | そのまま |

声: 122 文（5,183 クレジット）→ のこり（記録の 計算）**232,705**。
テスト: tests/loop102.test.ts（603: L61〜L360 の 英語の 声に つなげよみの つづりが ない・/x/ が ない ほか）。

### つぎの ループの さいしょに する こと
- この ループの check:all と デプロイが まだ なら それ（`docs/final/PROGRESS.md` の ループ 102 を 見る）。
- WebKit の 無音の じゅんび（data: の WAV）の 件は ループ 92 の まま（iPhone の 報告まち）。

## ループ 101（2026-12-20）— **1年の 先生の 声が おとを もじの なまえで よんで いた（L1〜L60）のを なおし、声を つくりなおした**

C: の あき 約 8 GB。QA: 種 2026122101 の 60 レッスン ＋ 12 テスト（`QA-loop101.md`・`.tmp/pick101.ts`）→ **64/72**（おちた 8 こ〈L330・L338・L356／L758・L764・L768／L1037・L1042〉は 3 こずつ かたまって、わたしが いっしょに vitest・声づくり・voice-audit を うごかした 時間と おなじ。「ロボットが おそかった」・クリアの 保存が「でんぱが とどかない」・とちゅうで 止まった）→ ブラウザ 1 つで もういちど（`QA-loop101-retry.md`）。
内容レビューの 1票の 日本語は ループ 100 で おわった ので、のこりの **先生の 声（say）の しらせ**（`node .tmp/find101.mjs 1` → 1,303 こ。そのうち [tts]＝声の よみまちがい 666 こ・1年 147 こ）を 見た。いちばん 大きいのは、声（ElevenLabs）が say を そのまま よむ ため、**おとを おしえる ところで もじの なまえを いって いた** こと（コードで たしかめた: `speechUnits` → `speakable` → `stripSymbols` で「/s/」の スラッシュが きえて「s, s」＝ エス・エス）。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **L1 から「スーーー。/s/, /s/, sun」が 声では「エス、エス」**（スラッシュは よまないので s だけ のこる。/t/ /p/ /ɪ/ /æ/ /ks/ /kw/ も おなじ。おしえて いる おとと ぎゃく） | L1〜L36 の phonics セグメント 23 | 高（1年の さいしょの 週・フォニックスの まんなか） | なおした（その レッスンで ならう かな: スー・トゥッ・プッ・イ・ア・クス・クワッ…） |
| 2 | **おとを つなげる ところが もじの なまえ**（「c, a, t. cat!」「s-a-t, sat!」→ シー・エイ・ティー） | L5〜L59 の 39 セグメント | 高（おなじ） | なおした（`.tmp/blend101.mjs 1 60`: つづりが つぎの ことばと おなじ とき だけ → ク、ア、トゥ、cat!。lang "mix" だけ） |
| 3 | **クイズの えらびの あとの「.?」「!?」「.？」**（Smile.? → 声が きみょうな ぎもんに） | L7・L24〜L40 の 13 | 低〜中 | なおした |
| 4 | **こたえの あとに すぐ ちがう えらびが つづく**（「こたえは I'm great! Good morning! は…」が ひとつの 英語に きこえる） | L3・L7・L20・L32・L35・L38・L40・L48・L50 | 低〜中 | なおした（こたえは X だよ。） |
| 5 | **英語の 中の「〜」は 声では なにも いわない**（Do you like ～? → 「Do you like …?」） | L18・L29・L137 | 低 | なおした（ほんとうの れい: bananas・A cookie, please.・lunch time） |
| 6 | 大文字の「NA を つよく」が 1もじずつ よまれる | L18 | 低 | なおした（まんなかの「ナ」を） |
| 7 | 声の 点検: 新しい 83 文の うち L39 seg7 の おわりに 2.8 秒の 無音 | .data/tts | 低 | つくりなおした（12.4 秒・おわり 0.3 秒）。`loop24-voice-audit.ts` に `--since <じこく>`（ぜんぶ だと 86,652 こで 30 分いじょう・とちゅうで 止められた） |
| 8 | **のこり: L61〜L200 の おなじ つなげかた**（sh, i, p. ship!・D, u, ck, duck!・r, ai, n. Rain. など 1年で 約 60 セグメント・2年 いこう ぜんぶで 約 260） | world-03〜 | 中 | **つぎの ループ**。lang "en" の セグメント（L101〜L109「C, r, a, b... crab!」など）は かなが つかえない（teacher.test）ので べつの かきかたが いる |
| 9 | 日本語の 中の「〜」（「〜を ください」→ 声は「、を ください」）・「？Let's」の あいだ（ユニットごとに わかれて つなぐ ので 声は かわらない）・「Let's go to the で」 | 1年 約 40 | 低 | そのまま（声で きいても いみが とおる） |
| 10 | 2票 いじょうで のこる say の しらせ 18 こ（L88 の 先生・L401・L436〜L448 の かれ／かのじょ・L478・L720） | — | — | そのまま（どれも ループ 37／78 の きめごと。L88 の 先生 は 声だけで 画面に 出ない） |

声: 83 文（3,392 クレジット）＋ つくりなおし 1（43）→ のこり（記録の 計算）**237,967**。
テスト: tests/loop101.test.ts（144: L1〜L60 の 英語の 声に つづりの つなげよみが ない・/x/ が ない ほか）。

### つぎの ループの さいしょに する こと
- 上の 8（L61〜L200 の つなげよみ）。`node .tmp/blend101.mjs 61 200` で dry-run → sh・ch・th・wh・ck・ng・nk・ai・ee・ea・oa・マジック e の かなを `S` に たして から。lang "en" の ものは ことばごとに かんがえる。
- WebKit の 無音の じゅんび（data: の WAV）の 件は ループ 92 の まま（iPhone の 報告まち）。

## ループ 100（2026-12-20）— **内容レビューの 1票の 日本語（4〜6年 L616〜L1199）を なおし、1票の 日本語を ぜんぶ 見おわった**

C: の あき 約 9 GB。QA: 種 2026122100 の 60 レッスン ＋ 12 テスト（`QA-loop100.md`・`.tmp/pick100.ts`）→ **69/72**（3 こ〈L636・L654・L1136〉は「ロボットが おそかった」〈8〜10 秒〉。ブラウザ 1 つで もういちど → **3/3**〈`QA-loop100-retry.md`〉。PC が 重い ときの ロボットの おそさで、アプリの こわれ では ない）。
ループ 99 の「つぎに する こと」どおり、`node .tmp/find78.mjs 1`（`.tmp/find100.txt`）の 1票から L601〜L1200 の **日本語の 欄**（先生の 声 say・teacherScript は のぞく）を `.tmp/sel100.mjs` で 113 こ ぬきだして 1つずつ 見た。えらんだ 86 こは `.tmp/mk100.mjs` → `.tmp/fix100.json` → `.tmp/fix99.mjs`（その みちの 値が ぴったりの とき だけ・台本 scripts/roleplay も）。おなじ 文が のこる 字幕（subtitleJa。セグメントが lang "en"＝声は 英語の とき だけ）・lines・ほかの レッスンの ロールプレイは `.tmp/fix100b.mjs` で そろえた（21 か所）。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **ならった 文と ちがう／かたい ていねいさ**（L1184 めんせつで Could you say that again, please? が「ごめんね。もう いちど いって くれる？」・L970 should が「〜べき です」〈レッスンでは 〜した ほうが いい〉・L895・L1127・L1144 の「べき」） | world-33・39・40 ＋ 台本 | 中（その レッスンの 目あて） | なおした（いただけますか・いた ほうが いい） |
| 2 | **子どもが ともだちを「あなた」と よぶ**（L936 ハンフリー・L937 フェン ×2・L939） | world-32 ＋ 台本 | 低〜中 | なおした（なまえ・その みみ） |
| 3 | **ことばの えらびが ちがう いみに なる**（L985 おとなの「まいご」→ みちに まよった・L1026 ひとりじめ〈グループ〉・L880 おいしゃさんが「いる」・L889 まだ・L1154 はち〈蜂？〉・L1040 なにを もって いないか ない） | world-30・33・35・39 | 低〜中 | なおした |
| 4 | **ちょくやくの 日本語**（L918 てつどうが「ひらかれた」×5・L975 けいかくが ひからせた・L907・L933・L939 あたまに うかぶ・L1093・L1095 ピクニックが 雨に ならない・L1105 お話が ゆうかん・L1159 食べものを すくう・L1163 へらす 助けに なります・L668・L758 びっくり かんしん・L774 おんがくを ならす・L833「いても いい。でも」） | world-22〜39 ＋ 字幕 | 低 | なおした |
| 5 | **おなじ レッスンの よびかたと ちがう**（L972 まえの ドア／うしろの ドア → げんかん／うらぐち・L1107／L1109 りょこうしゃ → たびびと〈L1102 で ならう〉・L858 てつだいやさん・L1183 いい 点・L1158／L1162 あたりまえ → ふつう） | world-29・33・37・39・40 | 低 | なおした |
| 6 | **ことばの せつめいが わかりにくい**（L903 どうし・develop＝そだてる・L906「16の ひゃく」・L967 confident＝じしん〈この ワールドでは 地震〉・L1131「～する たちの」・L669「ブロックの 4 回目」〈中の ことば〉） | phonics.tipJa | 低〜中 | なおした |
| 7 | **せりふの きれ・こたえかた**（L616 I promise! が「やくそく する！」・L747 Is it OK? に「だめ！」・L620・L630・L842 いい えらびかた・L1129 めしあがれ〈出す 人の ことば〉・L1139・L1160・L1007・L1199） | world-21〜40 ＋ 台本 | 低 | なおした |
| 8 | **ことばの 訳が「て」で きれる**（L647 scared＝「こわがって」） | world-22 vocab | 低 | なおした（こわがって いる） |
| 9 | 道具: `roleplay:merge -- N --check` は 文字の まま（改行コード）で くらべるので、CRLF の ワールドは いつも「ちがう」と でる（ループ 99 の world 26・28・31・37・39） | scripts/roleplay-merge.ts | 小（道具） | なおした（`.tmp/rpcheck100.ts` で 値で くらべると 40 ワールド ぜんぶ 一致＝アプリの もんだい では ない。--check は 改行コードを くらべない・書く ときは もとの 改行コードの まま に） |
| 10 | しらせ どおりに しなかった もの | — | — | **L911 でんき→伝記**（ループ 76 で「でんき（ひとの 一生の おはなし）」と きめた・tests/loop76）・**L671〜L675・L691〜L704 の testPoints の 漢字**（4年は 保護者の 画面だけ。ループ 78 の きめ）・**L633／L911 かのじょ**（かれ／かのじょ の きめごと）・**L780 どういたしまして／L954／L996 かわいそうに**（英語が そのまま）・**L824・L835**（先生の 字幕にも 6 か所・いまの ままでも まちがい では ない）・L618 ひとひら・L1173 じまん |

声: 日本語の 欄だけ なので 声は かわらない。
テスト: tests/loop100.test.ts（25）。

### つぎの ループの さいしょに する こと
- 内容レビューの 1票の 日本語は ぜんぶ 見た。のこりは 先生の 声（say）に かかわる もの（声を つくりなおす ときに まとめて）。
- WebKit の 無音の じゅんび（data: の WAV）の 件は ループ 92 の まま（iPhone の 報告まち）。

## ループ 99（2026-12-20）— **内容レビューの 1票の うち 声に かかわらない 日本語（1〜3年 L2〜L597）を なおした**

C: の あき 約 8 GB。QA: 種 2026122099 の 60 レッスン ＋ 12 テスト（`QA-loop99.md`・`.tmp/pick99.ts`）→ **72/72（1回めで）**。
ループ 98 の「つぎに する こと」どおり、`node .tmp/find78.mjs 1`（`.tmp/find99.txt` 691 こ）の 1票から、**日本語の 欄だけ**（ロールプレイ・lines・ことば・れいぶん・tpr・tipJa。先生の 声 segments の say は のぞく）を 学年の ひくい じゅんに 見た。「英語の なおしに あわせる」しらせ（英語は かえて いない）は とばした。道具は `.tmp/fix99.mjs <list.json> [--apply]`（その みちの 値が ぴったりの とき だけ・台本 scripts/roleplay の L(n) の 中も）。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **ならった 文と ちがう 日本語**（L34 What animal do you like? を「どんな」・L81／L82／L85「なんの」・L52／L55 How do we go?「なにで いく？」・L58・L99・L219・L287・L295・L393 Can I have ～?「もらえますか」・L556・L586 など） | world-02〜20.json ＋ 台本 | 中（1〜2年は 日本語で いみを むすぶ） | なおした |
| 2 | **No, thank you. が「ううん、いいよ」「いらない！」「けっこうです」**（子には「はい」や つよい ことばに きこえる） | L36・L37・L83・L217・L220 | 中 | なおした（ううん／いいえ、だいじょうぶ） |
| 3 | **Hint, please. が「ちょうだい」**（ならうのは ていねいな「ください」） | L102・L104・L105・L98（のりを かして） | 低〜中 | なおした |
| 4 | **Me neither が「わたしも！」「ぼくも！」**（Me too と 見わけが つかない） | L381・L390 | 中（その レッスンの ちがい） | なおした（わたしも すきじゃない・にがて） |
| 5 | **Let's play cards. が「カードで あそぼう」**（ことばは トランプ） | L128・L130・L135・L150 | 低 | なおした |
| 6 | **子どもの せりふが かたい 書きことば**（〜なければ ならない・くわえて・しめしてる・すばらしい じかんを すごして・れんしゅうが ひつよう・ほこらしい・わよね・すきな つもり など） | L248・L270・L304・L403・L449・L450・L474・L557・L560・L597 ほか | 低 | なおした |
| 7 | **1〜3年に むずかしい ことば**（へん・しんしつ いがいの くかく・ひとびと・いしゃ・りょこうしゃ・すなはま・えきたい・ぼいん・2はく・ブロック5・こうへい・す〈酢？〉） | L96・L229・L230・L235・L237・L291・L309・L318・L441・L505・L523・L559 | 低〜中（いみの クイズにも 出る ことばの 訳） | なおした |
| 8 | **よみまちがえる・ちがう いみに なる 日本語**（わたしの バス・ねこは いやされる いがいの「かった（買った？）」・かれらの・こだまが ちいさい・かぜで ゆれて・1つの ばしょで・ずっと たかく・ためしてみて） | L2・L497・L499・L512・L526・L593・L595 ほか | 低 | なおした |
| 9 | **おなじ レッスンの 中で よびかたが ちがう**（ネジ／ねじ・ゾウ／ぞう・ほしふる／スターフォール・ランタン／ちょうちん・ママ／おかあさん・ゆうごはん・つばさ・にこにこの ネコ／しあわせな ねこ・市場／いちば） | L419・L490・L502・L514・L519・L546・L548・L549・L573・L575 | 低 | なおした |
| 10 | しらせ どおりに しなかった もの | — | — | **L579 ゆきの ちょうこく**（ループ 76 で「ぞう」は 動物の ゾウに よめる ので ちょうこく に した。check:all の vitest で わかって もどした）・**L104 ブッブー**（クラクションの 音として アプリ ぜんたい 20 か所 以上で つかう）・**L535 ピンポン**（おなじ 理由で）・**L369 ねこを 5ひき**（英語が five cats）・**L485／L488／L489 やね→おくじょう**（先生の 声〈say〉が やね と いう）・**L46 しんしつ・これは ぼくの へや**・**L79 7しょく**（先生の 声にも ある）・L187 なのか（ループ 76）・L478（学年の きまり）・L530（まえの きめごと）・L553 careful・L580 の じゅん・L256／L263 の「わたしも」・L327／L373 の かれ／かのじょ（2票の きめごと）・「英語に あわせる」しらせ ぜんぶ |

声: 日本語の 欄だけ なので 声は かわらない（`tts:generate -- --dry-run --reserve 20000` → のこり 0 文）。
台本と JSON: L408 の「かしこまりました」は 台本では おなじ 文の ほかの こたえも かわった ので `npm run roleplay:merge -- 14` で そろえた（JSON 1 行）。シールは `npm run stickers:index`（L1〜800 の ことばから つくる）。
テスト: tests/loop99.test.ts。

### つぎの ループの さいしょに する こと
- 内容レビューの 1票の 日本語の のこり（4〜6年 L601〜L1200）。おなじ `.tmp/fix99.mjs <list.json>` で。先生の 声（say）に かかわる ものは 声を つくる とき に まとめて。
- WebKit の 無音の じゅんび（data: の WAV）の 件は ループ 92 の まま（iPhone の 報告まち）。

## ループ 98（2026-12-20）— **内容レビューの のこりの 客観（OBJ）を 見おわり、英語の まちがい・すじの とおらない ところを なおして 声を つくった**

C: の あき 約 11 GB。QA: 種 2026122098 の 60 レッスン ＋ 12 テスト（`QA-loop98.md`）→ **72/72（1回めで）**。
ループ 97 の「つぎに する こと」の 11 レッスンを 1つずつ 見た あと、`node .tmp/find78.mjs 1`（`.tmp/find98.txt` 696 こ・OBJ 98）で まだ 見て いなかった OBJ も 見た（`.tmp/fix98.mjs`・`.tmp/fix98b.mjs`。fix98b は 1つの みちだけ かえる `path:` も つかえる）。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **L1134（6年）引用符を ならう レッスンで 'I never gave up,' she told me.（イギリス式の シングル）** — アメリカ英語は ダブル | world-38.json（19 か所・L1135 の teacherScript も）＋ 台本 | 中（ならう ことの まちがい） | なおした（“I never gave up,” she told me.・'～,' → “～,”。声は 引用符を よまないので 同じ 読み） |
| 2 | **L892（6年）「かく ときは got to」** — 書いた got to は「〜できた」。もとの かたちは have got to（先生の 声も） | world-30.json | 中（ならう ことの まちがい） | なおした（have got to・(have) got to） |
| 3 | **L801 Hold your hands.（しんぱいな きもち）** — だれかと 手を つなぐ いみ に なる。うごきは むねの まえで りょうてを にぎる | world-27.json（tpr・先生の 声） | 低〜中 | なおした（Hold your hands together.） |
| 4 | **L562 あいての リコが「わたしのは そらに えを かけるの」** — それは キコの きかい（リコは へやの そうじ・ふくを たたむ） | world-19.json ＋ 台本 | 低〜中 | なおした（Mine can fold my clothes.） |
| 5 | **L434 ビリモが「こんどは 青チームが かってる！ いまは どっち？」** — じぶんで いった すぐ あとに きく | world-15.json（かいわ・先生の 声） | 低 | なおした（Pull, red team! ／ がんばれ、赤チーム！。子が きく「Who's winning now?」は のこす）。testPoints の「複合語」も かなに |
| 6 | **L828 だれも マフラーを 見つけて いないのに「ひなどりが その なかで（in it）」** | world-28.json（かいわ・先生の 声） | 低 | なおした（かいわだけ There's the scarf! を まえに。目あての 文は そのまま） |
| 7 | **L870 「アンカーの え！ He can keep it forever.」の He が 犬に よめる** | world-29.json | 低 | なおした（Captain Pell can keep it forever.） |
| 8 | **L119・L139・L205 あいての「Now I ask you!」**（英語として ふしぜん） | world-04・05・07.json ＋ 台本 | 低 | なおした（My turn to ask!）。L849 の「カだね」も「カの ことだね」 |
| 9 | 声 | public/tts | — | `tts:generate -- --reserve 20000` で **20 文**（13 ＋ 7・失敗 0・約 1,290 クレジット）→ のこり（記録の 計算）**241,402**・1,200/1,200 レッスン。`loop24-voice-audit` 86,652 こ よめない 0・きょうの 20 こ（`.tmp/audit98.mjs`）無音・みじかすぎ・ながすぎ・音われ 0 |
| 10 | しらせ どおりに しなかった もの | — | — | **L77 Cross your arms**（L807・L970・W18 でも ○×の うごきの 名前として つかって いる）・**L116 hotdog**（2つの ことばが くっつく フォニックスの ことば）・**L125 What's for breakfast? ― I like rice.**（L121 で ならう かたち）・**L134**（リコの げつようびは すいえい。ピアノは きんようびで くいちがい なし）・**L846 Me too!**（さんせいの Me too）・**L849 That's true, but …**（この レッスンの 目あての 文）・**L857**（なかで ピクニック で すじが とおる）・L316・L360（中学の ぶかつの レッスン）・L581（おばの ことづて）・L614（ト書きは もう 声で よまない）・L1051・L1079 の「都」（6年） |

テスト: tests/loop98.test.ts（10）・tests/curriculum.test.ts の L1134 の 文。

### つぎの ループの さいしょに する こと
- 内容レビューの OBJ は これで ぜんぶ 見た（のこりは 上の 10 の「しなかった」もの と 学年の きまりの もの〈L478 Read your diary aloud・L657・L685 の 日記〉）。のこりの 1票（.ja・ことばえらび）から 声に かかわらない ものを えらぶ か、ほかの 全画面の QA に もどる。
- WebKit の 無音の じゅんび（data: の WAV）の 件は ループ 92 の まま（iPhone の 報告まち）。

## ループ 97（2026-12-20）— **ロールプレイ・かいわの すじが とおらない ところ（内容レビューの 1票・客観で 英語＝声も かわる もの）を なおし、声を つくった**

C: の あき 約 11 GB。QA: 種 2026122097 の 60 レッスン ＋ 12 テスト（`QA-loop97.md`）→ **72/72（1回めで）**。**本番は ループ 97**（verify:prod 75/75）。
ループ 96 の「つぎに する こと」どおり、`node .tmp/find78.mjs 1`（`.tmp/find97.txt`）の **OBJ（客観）** の うち、英語（声）も かわる ものを 1つずつ 見て えらんだ（`.tmp/fix97.mjs`・レッスンの 中で ぴったり 同じ 文 か 文の 一部を おきかえ、台本 scripts/roleplay の L(n) の 中も）。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **L73（1年）ボールを かぞえる: こたえ「Twelve balls.」を えらぶと、つぎの ターンが「Fourteen…」で 13 が とぶ** | world-03.json ＋ 台本 | 低〜中（1年の かず） | なおした（Let's count! Thirteen balls. ／ かぞえよう！ 13こ。） |
| 2 | **L585 よてい（ランタンの あと）の しつもんに「うみで およぐ」「はまべで あそぶ」** — レッスンの クイズの こたえ（ランタンを つくる）と ちがう。turn 4 の「Then, we swim.」も | world-20.json ＋ 台本 | 中（クイズと くいちがう） | なおした（We're going to make lanterns. ほか 10 か所） |
| 3 | **L736 なぞなぞ: まちがいの「いす」でも「Good answer!」と とびらが あく** | world-25.json ＋ 台本 | 中 | なおした（Good guess! But we eat on a table. It's a table!） |
| 4 | **L812 アイノ（フィンランド）が しつもんに「You tell me!」と こたえない**（2つの こたえ とも） | world-28.json ＋ 台本 | 低〜中 | なおした（In Finland, we take off our shoes, too!） |
| 5 | **L1163 わけあい だな: 「バナナが 食べきれなかったら たなに おいて」** — たべかけは おけない（この レッスンの きまり）。先生の 声・字幕にも | world-39.json | 中（食べものの あんぜん） | なおした（If you don't want your banana ／ バナナが いらなかったら） |
| 6 | **L1031 だれも いって いない「やくわり（responsibilities）」を オリーブが「どういう いみ？」と きく** | world-35.json（lines・スライド） | 低〜中 | なおした（リコの 文に And we have responsibilities, too. を たした） |
| 7 | **L910 しつもん した 子に「You have a good memory!」** ／ **L809「わたしも つかれた」なのに 英語に too が ない** | world-31・27.json ＋ 台本 | 低 | なおした（Good question! ／ L809 は はじめ 英語に too を たしたが、英語が この レッスンの 目標の 文〈I'm a little tired. You should rest.〉なので check:all の vitest・data で おちた → 英語は もどし、日本語を「わたし、ちょっと つかれた」に） |
| 8 | **L701 ムーン・レイクへ いきたい → レインボー・ラインを あんない**（レインボー・ラインは レインボー・フォールズいき）／ **L479 おうさまは さいしょから やさしい のに「さいごは やさしかった」** | world-24・16.json ＋ 台本 | 低 | なおした（Rainbow Falls ／ He was happy in the end.） |
| 9 | **L551「ゴーグルを つける？ かみ ないけど！」**（かみの けは べつの きまり）／ **L1140 なにも いわれて いないのに「Wait, really?」** | world-19・38.json | 低 | なおした（I'm a robot! ／ Wait!） |
| 10 | しらせ どおりに しなかった もの | — | — | **L188 の My birthday is July 3rd.**（キコの たんじょうびは L187・L190 では 12/8 だが、この 文は この レッスンの 目あての 文で 15 か所に ある → のこす）。L607「(Birimo is talking, but there is no sound.)」は 場面の 文として のこす（ほかの ト書き (whispering) は もう 声で 読まない）。L1058 は いまの こたえ（Look! …）で すじが とおる。L324・L530・L653・L674・L1153・2票の もの は まえの きめごと どおり |

声: `tts:generate -- --reserve 20000` で **19 文**（失敗 0・709 クレジット）→ のこり（記録の 計算）**242,692**・1,200/1,200 レッスン・manifest 86,782 文。`loop24-voice-audit` 86,652 こ よめない 0・きょうの 19 こ（`.tmp/audit97.mjs`）無音・みじかすぎ・ながすぎ・音われ 0。
check:all: 1回めは **13/14**（77分・E2E 345 OK・WebKit／Firefox 14・links 4,247・bundle /lesson 230/230 kB。vitest 3 が L809 の せい）→ なおして `--only english-lint,tsc,vitest,build,data,emoji,render,kana-ui` **PASS**（vitest 3,863/3,863）。本番: `deploy:prod` 8.5分・`verify:prod` 75/75・`loop19-prod-voice --lessons 73,551,585,812,1031,1163` 6/6・`loop40-doubletap --prod` NG 0。
テスト: tests/loop97.test.ts（15）。

### つぎの ループの さいしょに する こと
- 内容レビューの のこり（`node .tmp/find78.mjs 1`）の OBJ で まだ 見て いない もの: L116 hotdog（2票）・L125 What's for breakfast?・L134 げつようび・L139 Now I ask you!・L434・L849・L870・L846・L857・L1134 の ' → "（こたえ ぜんぶ）・L77 Cross your arms（先生の 声も）。かえたら `--reserve 20000` → `loop24-voice-audit`。
- WebKit の 無音の じゅんび（data: の WAV）の 件は ループ 92 の まま（iPhone の 報告まち）。

## ループ 96（2026-12-20）— **L201 いこうの 先生の 声の 文（機械が 読みまちがえる つづり）と、かなで まよう 日本語を なおし、声を つくりなおした**

C: の あき 約 10 GB。QA: 種 2026122096 の 60 レッスン ＋ 12 テスト（`QA-loop96.md`）→ **72/72（1回めで）**。
ループ 95 の「つぎに する こと」どおり、内容レビューの しらせ（`npx tsx .tmp/hom76.ts` → `.tmp/hom96.txt` 61 こ）を 1つずつ 見て、えらんで なおした（`.tmp/fix96.mjs`・レッスン＋キーの みちで ばしょを きめる）。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **先生の 声に つくった つづりが のこり、機械が へんに 読む**: 「Aw-t」（L467〜470）・「Zhun / zhun」（L490・L495・L506・W17 の もう 1 文と teacherScript）・「Tur-non・Tur-noff」（L624）・「Een・O, n・W, n」（L696・L700）・「NOL」（L1067）・「Say sul」（L554）・「El-e-va-tor」「Head-ache. Stom-ach-ache」（L548・L785） | world-16・17・19・21・24・27・36.json | 中（3〜6年の フォニックスで 先生が わからない 音を いう） | なおした（Ought・same sound・a buzzy sound like television・Turnon・Seen, with a long ee・the second beat など ほんとうの ことばで） |
| 2 | **ローマ字「Itadakimasu!」を 英語よみ（アイタダキマス）する**（L278 と W12 の Lunch の 文） | world-10・12.json | 低〜中 | なおした（声の 文だけ「いただきます！」・字幕は ローマ字の まま） |
| 3 | **1字の 小文字・つづりの かたまりを 声が よみまちがえる**: 「l は よまないよ」（L321 ほか 2 文）・「two t's / d's / Ts / l's」（L550・L698・L1099）・「i n g」（L563）・「e, add i, v, e」（L735）・「W h・n g・a s h・w h」（L1088・L1090・L1095）・「Er, ir, ur」（L253）・「ch でも es」（L367）・「ea / oa」（L207） | world-07・09・11〜13・19・24・25・37.json | 低〜中 | なおした（大文字の 文字の 名前〈L・T's・I N G・W H〉か 音〈ee・oh〉に。L207 の 字幕は つづりを 見せる ため ea / oa の まま） |
| 4 | **声で 2つに きこえる 文**: 「Add too」（add two・L363）・「iz」（L390）・「A, sayed」（L308）・「tion words」（L681・L683）・「im words」（L711）・「P H says f」（L613）・「Two S's」（L618）・「by ～ing は 〜する ことで」（波ダッシュ・L570） | world-11・13・19・21・23・24.json | 低 | なおした（the word too・イズ・セイド・T I O N words・words with im・the f sound in fish・by turning は まわす ことで） |
| 5 | **かなで まよう 日本語**: L140 の ことばの いみ「ふん」（うんち に よめる）・L147「はな」（鼻）・L273「1にちじゅう」・L299「りょうせん」（1年に むずかしい）・L416「市場の」（しじょう？）・L527「1ぽずつ」（いちぽ）・L514「ゾウ」・L564「ゴミ」（ほかは かな）・L169 の クイズの 字幕・L769「よく みえるわ」 | world-05・06・10・14・18・19・26.json | 低〜中（L140・L147 は 1年の いみの クイズに 出る） | なおした（〜ふん・おはな・いちにちじゅう・りょうしさんの ふね・いちばの・いっぽずつ など。ロールプレイは 台本 scripts/roleplay にも） |
| 6 | **ロールプレイの 英語が わかりにくい**: L232「What don't you have?」・L324「What could you do because of her?」・L1129 の こたえ「ううん、いいです」（No, thank you なのに「はい」にも きこえる） | world-08・11・38.json ＋ 台本 | 低 | なおした（What doesn't your town have?・What can you do now because of her?・ううん、けっこうです〈この レッスンで ならう ことば〉） |
| 7 | しらせ どおりに しなかった もの | — | — | L187「7がつ なのか」は ループ 76 の ひづけの きまりで のこす。L839・L840「かんがえる灯台」は ワールド 29 の 名前（5年・漢字 OK）なので のこす。L911・L926 の「でんき」は ループ 77 の きめごと どおり。L450「live」・L488「Celsius」は 読みまちがいでは ない ので そのまま |
| 8 | 声 | public/tts | — | `tts:generate -- --reserve 20000` で **44 文**（失敗 0・2,720 クレジット）→ のこり（記録の 計算）**243,477**・1,200/1,200 レッスン。`loop24-voice-audit` 86,653 こ よめない 0・きょうの 44 こ（`.tmp/audit96.mjs`）無音・みじかすぎ・ながすぎ・音われ 0 |
| 9 | テスト | tests/loop96.test.ts | — | 声の 文（say）に もう ない こと・台本にも あること・のこす もの（なのか・灯台）を みはる 28 こ |
| 10 | QA 72 こ | qa-play | — | 72/72 |

### つぎの ループの さいしょに する こと
- 内容レビューの のこり（`node .tmp/find78.mjs 1` → 736 こ・ぜんぶ 1票）。声に かかわる もの（OBJ 135）から えらぶ。かえたら `--reserve 20000`（--quota-used は つけない）→ `loop24-voice-audit`。
- WebKit の 無音の じゅんび（data: の WAV）の 件は ループ 92 の まま（iPhone の 報告まち）。

## ループ 95（2026-12-19）— **のこりの 声 ぜんぶ（3,210 文）と、まって いた 先生の 声の なおし 35 文を つくった**

PLAN の「Update Dec 19 credits」（いちばん さきに）: オーナーが 12/17 16:36 に 見た ElevenLabs の 画面（2,054,853 / 2,371,520）で `npm run tts:generate -- --quota-used 2054853 --quota-limit 2371520 --reserve 20000`。manifest の さいごの 更新は 12/17 08:18（画面を 見る まえ）なので、記録を あたらしく して よい と きめた。
C: の あき 約 5.2〜6.1 GB。QA: 種 2026121995 の 60 レッスン ＋ 声を なおした L8・L132・L183 ＋ 12 テスト（`QA-loop95.md`）→ **75/75（1回めで）**。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **まだ 本物の 声が なかった 3,210 文**（ロールプレイの あいて〈L27・L30・L103 など 43 レッスンの 1〜4 文と L1188〜1200〉・としょかん・ちからだめし・フリートーク・モンスターの ことば）が ブラウザの 機械の 声だった | 声（public/tts） | 中（とくに L27 など はじめの 月に あう かいわ） | なおした（3,210 文 ぜんぶ・失敗 0・69,025 クレジット） |
| 2 | **L8（1年 8日め）の 先生の クイズが「てを 4かい たたくよ。…How many? three? それとも four?」と こたえを 先に いって いた**（ループ 72 から 声の クレジット まち） | world-01.json | 低〜中 | なおした（「てを たたくよ。かぞえてね。」＋ 声を つくりなおした） |
| 3 | **先生の 声の 文に IPA（/æ/・/ɒ/・/ʌ/・/eɪ/・/iː/・/kw/）が のこり、機械が 読めない 文字を 読む**（L1・L11・L14・L181・L183〜190） | world-01・07.json | 中（1年の フォニックス） | なおした（「ア、ア」「エイ」「イー」など かなの 音に。ay・ai・ee・qu は A Y の ように 文字の 名前で〈ay を aye と 読む ため〉） |
| 4 | **数字＋かぞえかた「1ぽん・6ぽん・8ぽん・10ぽん・1ぴき・26こ・1しゅうかん・7にち」を 声が いちぽん などと 読む おそれ**（L8・L9・L28・L34・L43・L71・L75・L91・L131・L132・L135） | world-01〜05.json | 低〜中 | なおした（いっぽん・ろっぽん・はっぽん・じゅっぽん・いっぴき・にじゅうろっこ・いっしゅうかん・なのか） |
| 5 | **ハイフンの くぎり「re-st・we-nt・so-ft」「cat, er, pil, lar」を 声が へんに 読む**（L43・L125・L129・L130） | world-02・05.json | 低 | なおした（くぎりを とり、ことば ぜんぶで。L43 は pillar） |
| 6 | **その ほかの 先生の 声の 文**: L17「いったら … いってみてね」（行く／言う）・L38「かつ」（カツ に きこえる）・L48「ゆくえふめい」（1年には むずかしい）・L53「あんぜん たいしょう」・L87「ゥワ」・L198・L199「oa」 | world-01〜03・07.json | 低 | なおした（内容レビューの 1票の しらせ どおり。字幕は かえて いない） |
| 7 | 声の しらべ（`loop24-voice-audit`） | 86,653 こ | — | よめない 0。きょう つくった 3,245 こ: 無音・みじかすぎ・ながすぎ・音われ 0（`.tmp/audit95.mjs`） |
| 8 | かいわの あいての 声（`loop31-convvoice --lessons 27,1190`） | — | — | L27・L1190 とも 4 セリフ ぜんぶ mp3（41〜156ms）・機械の 声 0 |
| 9 | `loop23-voicecover` の「おはなしの クイズ ない 15」 | 道具 | — | 声は ある（「on Friday」は「On Friday」と おなじ よみかた の 声を つかう〈tts-generate の 78 文〉）。道具が それを かぞえて いない だけ |
| 10 | QA 75 こ | qa-play | — | 75/75 |

### つぎの ループの さいしょに する こと
- 声の のこり: L201〜 の 先生の 声の しらせ（`npx tsx .tmp/hom76.ts` の L201 いこう 約 60・`node .tmp/find78.mjs 1` の OBJ〈英語も かえる もの〉）。クレジットは 約 246,000 のこって いる ので、かえたら `npm run tts:generate -- --reserve 20000`（**--quota-used は もう つけない**）→ `loop24-voice-audit`。
- WebKit の 無音の じゅんび（data: の WAV）の 件は ループ 92 の まま（iPhone の 報告まち）。

## ループ 94（2026-12-19）— **れんぞく 7日めの クリア画面で「7にち れんぞく」が 2行 ならぶ のを なおした**

C: の あき 約 5.9 GB。QA: 種 2026121994 の 60 レッスン ＋ 12 テスト（`QA-loop94.md`）→ 71/72。おちた L419 は その とき あき メモリ 15 MB で 画面が かたまり スクリーンショットも とれなかった → ひとりで やりなおし **1/1（44秒・`QA-loop94-retry.md`）**。
全画面の かわりに、なんか月も つかった 家族の 道具 `scripts/loop5-months.ts`（確認用 DB 5544・390px・音なし）を いまの コードで ひさしぶりに → **18/18**。スクリーンショット 19まいを 目で 見た。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **れんぞく 7日め（14・21…日めも）の レッスン・テストの クリア画面に「7にち れんぞく！まいにちボーナス +7」と「7にち れんぞく ボーナス！ +50」が ならび、おなじ ことを 2回 いって いる ように 見えた**（+50 が なんの ごほうびか わかりにくい） | src/lib/domain/coins.ts（rewardForStreak） | 低（毎週 1回 子どもが 見る） | なおした（7日ごとの ほうは「1しゅうかん たっせい ボーナス！」〈3年から「1週間 たっせいボーナス！」〉。コインの 数は おなじ。tests/loop94.test.ts: 1〜400日で ラベルが かさならない・かなに 漢字なし） |
| 2 | QA L419（3年）が クリックで 30秒 とまった | qa-play | — | PC の メモリ（あき 15 MB・スクリーンショットも 45秒で とれず）。ひとりで やりなおし PASS |
| 3 | ステータスの「ぜんぶの ちからの きろく」の 線が さいごの 日（きょう）に 0 へ おちる | loop5-months の graph | — | 道具の せい（きのうまでの グラフの 点だけ 入れて、ことばの おぼえぐあいを 入れて いない ので、きょうの 計算が 0）。ほんとうの 子は きょうの 点も おなじ おぼえぐあいから 計算するので おきない |
| 4 | ログインが きれた 画面の 文の とりだしで「ログインログイン」 | loop5-months の expired | — | 見えない ラベルと ボタンの 文が つながった だけ。画面は「おうちの かた：ログイン」1つ |
| 5 | loop5-months 18 こ（やすんだ 子・90日・30日 ひらかない・よるから あさ・ボーナス・アリーナだけの 日・2つめの ボス・きょうだい・つづきから・おためし・1,200 ぜんぶ おえた 子） | 道具 | — | 18/18（ぜんぶ おえた 子の おうちの方 API 1.1秒） |

ほかに 10 に なる もんだいは 見つからなかった。

### つぎの ループの さいしょに する こと
- ふつうの 改善ループ（QA ＋ スマホで 子ども・保護者が さいしょに あう ところ）。
- WebKit の 無音の じゅんび（data: の WAV）の 件は ループ 92 の まま（iPhone の 報告まち）。
- 声: クレジットが もどったら AFTER-DISK.md の「声を つくりなおす なおし」。

## ループ 93（2026-12-19）— **1・2年の 子の レポートに「筆記・スペル」が 出る のと、iPhone で さきに とった 声を すてて しまう おそれを なおした**

C: の あき 約 5.8 GB。QA: 種 2026121993 の 60 レッスン ＋ 12 テスト（`QA-loop93.md`）→ **72/72（1回めで）**。
全画面の かわりに、家族の はじめの 35日（12/20 → 1/23）の シミュレーション `scripts/loop27-firstmonth.ts`（確認用 DB 5544・画面なし）を いまの コードで もういちど → 15/15 だが レポートの 文に もんだい（下の #1）。本番の エラーの きろく（`loop24-prod-watch --days 4`）は 確認の 道具の テストの エラー だけ・ご意見 0。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **1年の にがてな 子（L23・意味の 問題を よく まちがえる）の 月の レポートの ひとことが「「筆記・スペル」がまだ伸びしろです。…」**（おうちの方の カードの「伸ばしたい力」も）。1・2年は 書く・タイプする 問題が ない（run19 の きまり）のに、たんごの 項目が WRITING の 力も もつ ため、意味の まちがいが「筆記・スペル」の 正答率に なって いた | src/lib/domain/mastery.ts（weakSkillsOf）・parentService・monthlyReport | 中（家族の おためしで 1・2年の 保護者が さいしょの 月に 見る。「書く 練習が ない のに？」と まよう） | なおした（クリアした いちばん 先の レッスンが L400 まで なら WRITING を にがてに しない。3年〈L401〜〉から 出る。子どもの ビリモの ひとことは もともと かなの とき「アルファベットを よく みて」で 1年むけ。tests/loop93.test.ts・シミュレーションにも しらべを 足した → 3人 とも「フォニックス定着度」） |
| 2 | **さきに とった 声（blob:）が NotAllowedError（まだ タップで ゆるされて いない・iPhone の きまり）で ことわられると、ループ 92 の なおしが「blob: が ならせない ブラウザ」と きめて、その あと ずっと さきに とった 声を つかわなく なる**（3G で セグメントごとに また だまる・ループ 19 の もんだいに もどる）。コードを 読んで 見つけた | src/lib/speech/ttsAudio.ts | 中（ほんとうの iPhone で おきうる・おきたら その タブの あいだ ずっと） | なおした（NotAllowedError は blob: の せいに しない・もういちども しない〈まえと おなじく ブラウザの 声へ〉。tests/loop92.test.ts に 1つ） |
| 3 | シミュレーションの ユイ: あそんだ 日 23 なのに 最長れんぞく 35日 | 道具 | — | もんだい なし（テスト・ふくしゅうだけの 日も れんぞくに かぞえる きまり。「あそんだ 日」は レッスンの 日） |
| 4 | QA 72 こ | qa-play | — | 72/72 |

ほかに 10 に なる もんだいは 見つからなかった。

### つぎの ループの さいしょに する こと
- ふつうの 改善ループ（QA ＋ スマホで 子ども・保護者が さいしょに あう ところ）。`scripts/loop5-months.ts`（ビルドと サーバーが いる）も いまの コードで ひさしぶりに。
- WebKit の 無音の じゅんび（data: の WAV）の 件は ループ 92 の まま（iPhone の 報告まち）。
- 声: クレジットが もどったら AFTER-DISK.md の「声を つくりなおす なおし」。

## ループ 92（2026-12-19）— **さきに とった 声（blob:）を ならせない ブラウザで エマ先生が だまって いた のを なおした**

C: の あき 約 5.9 GB。QA: 種 2026121992 の 60 レッスン ＋ 12 テスト（`QA-loop92.md`）→ **72/72（1回めで・約 35分）**。
全画面の かわりに あたらしい 道具 `scripts/loop92-screens.ts`（確認用 DB 5544・音なし）で AFTER-DISK.md の 2 の 表の **さいごの 2行（52 WebKit・47）**。52 で アプリの もんだい（下の #1）→ なおした あとの ビルドで **ぜんぶ OK**。**これで AFTER-DISK.md の 2 の 表は ぜんぶ おわり**。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **WebKit（iPhone 13 の まね・Windows の Playwright）で マップ →「しゅっぱつ！」→「はじめる」→ エマ先生の 声が 1つも ながれなかった**（字幕は 保険の タイマーで すすむ）。さきに とって おいた mp3（ループ 19 からの blob: の URL）を、この WebKit は NotSupportedError で ことわる（アプリの コードなしの ページでも おなじ: ふつうの URL の mp3 は ならせる・blob: は だめ・`.tmp/probe92.mts`）。ほんとうの iPhone の Safari が おなじか は わからない（ふつうは blob: も ならせる）が、ならせない ブラウザで かわりが なかった | src/lib/speech/ttsAudio.ts | 中（その ブラウザでは 先生も ことばも ずっと だまる） | なおした（blob: で ならせなかったら〈ことわり・エラー・2.5秒 なにも よめない〉おなじ 声を ふつうの URL で すぐ もういちど。その あとは ふつうの URL だけ〈さきに とる のは つづける＝HTTP の キャッシュ〉。ふつうの ブラウザは いままで どおり blob:。tests/loop92.test.ts 5つ。WebKit で「はじめる」から 声まで **1.6秒**・つづけて mp3） |
| 2 | 52 WebKit で マップ → レッスン →「はじめる」 | /map・/lesson/10 | — | なおした あと OK（「はじめる」まえは 声 0・さいしょの 声は mp3・ブラウザの 声 0・crash なし） |
| 3 | 47 おためしで L1 → 登録 → お子さま → おうちの方で ひきつぐ → マイクを ことわって L1 を もういちど（「いえたよ！」4回） | /welcome・/parent・/lesson/1 | — | OK（「おぼえた たんご」4 → 4 こ〈へらない〉・DB に L1 の 単語の speak_self 3・ひきつぎ 200・エラー なし） |
| 4 | 道具: WebKit は http://localhost の Secure cookie を おくらない → ログインが きえて /lesson/1 に 行った | 道具 | — | 道具の ときだけ Secure を はずした（本番は https）。ふくしゅうクエスト（check-5）も ごうかくずみに した |
| 5 | 道具: 声の きろくが まえの src を 見て いた（currentSrc は おそく かわる）・47 で おためしの ときの 答えの 表を つかいまわして いた | 道具 | — | 道具を なおした（「10秒 おくれる」と 見えたのは この せい。ほんとうは 1.6秒） |
| 6 | ロボット: マイクを ことわった 子の はつおんで ⭐ を まちつづけた | scripts/lib/e2eRobot.ts | — | 「いえたよ！」が 出たら それも おす（qa-play には かわり なし） |
| 7 | QA 72 こ | qa-play | — | 72/72 |
| 8 | check:all | — | — | **14/14（1回めで・78分）**: vitest 3,813/3,813・E2E 345 OK・WebKit／Firefox 14（WebKit の レッスン 1 も 声つきで OK）・bundle /lesson 230/230 kB |

ほかに 10 に なる もんだいは 見つからなかった。

### つぎの ループの さいしょに する こと
- AFTER-DISK.md の 2 の 表は おわった。つぎは ふつうの 改善ループ（QA ＋ スマホで 子ども・保護者が さいしょに あう ところ）。
- WebKit の 無音の じゅんび（data: の WAV）も NotSupportedError（`unlockTtsAudio` が ことわられる）。ほんとうの iPhone では WAV は ならせる はず。もし iPhone で さいしょの 声が 出ない 報告が あれば、ここを mp3 の 無音に する。
- 声: クレジットが もどったら AFTER-DISK.md の「声を つくりなおす なおし」。

## ループ 91（2026-12-19）— **保護者の 画面の 通信の しらせを おとなの 文に なおした**

C: の あき 約 5.9 GB。QA: 種 2026121991 の 60 レッスン ＋ 12 テスト（`QA-loop91.md`）→ **72/72（1回めで・30分）**。
全画面の かわりに あたらしい 道具 `scripts/loop91-screens.ts`（確認用 DB 5544・390px・音なし）で AFTER-DISK.md の 2 の 表の 46・42・45・41 の 行。なおす 前の ビルドで NG 2（どちらも 道具の きめつけ）＋ 文の もんだい 1つ（下の #1）→ なおした あとの ビルドで **ぜんぶ OK**。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **おうちの方の ページ（お子さまの 追加・設定）・ログイン・登録 など 保護者の 画面で、通信が きれると 子どもむけの「つうしんが うまく いかなかったよ。すこし まって もう いっかい ためしてね。」が 出た**（サーバーの もんだいも「〜おきたよ。」）。保護者の 画面は ほかは ぜんぶ ていねいな 文 | src/lib/api/client.ts | 低（意味は つたわるが、はじめての 保護者には 子どもっぽく 見える） | なおした（保護者の 画面〈PARENT_PATHS〉では「通信がうまくいきませんでした。電波のよい場所で、少し待ってからもう一度お試しください。」など。子どもの 画面〈/who・/welcome も〉は いままで どおり。一覧は `src/lib/kana/parentPaths.ts` に わけた〈KanaMode と api/client の import の わっか を さける〉。tests/loop91.test.ts） |
| 2 | 46 おたからで まちがえる →「あとで」→ マップを ひらきなおす | /map・/test/treasure-3 | — | OK（まちがえた あとは もういちど 出る〈ACCEPTED・きまり どおり〉→「あとで」→ DELETE 200・DB DISMISSED → 2回 ひらきなおして 0回） |
| 3 | 42 お子さまの 追加で 返事が とちゅうで きれる（サーバーでは できて いる）→ もういちど | /parent | — | OK（しらせ・ページも 入力した 名前も そのまま → もういちど → 「ナナ」1人・ぜんぶで 2人） |
| 4 | 45 かいわの 🎤 で きいて いる とちゅうで 画面を かくす → もどす | /lesson（かいわ） | — | OK（かくれて いる 9秒: マイクは 1回 だけ・声 0 → もどると 🎤 が おせる・かってに きかない／しゃべらない） |
| 5 | 45 ことばを タップして 返事が とどく まえに かくす | /lesson（かいわ） | — | OK（かくれて いる あいだ 声 0・もどったら 返事を いう・かさなり 0） |
| 6 | 41 レッスンの さいごの きろくの 返事が、ヘッダーと 中身の はじめ だけで とまる | /lesson | — | OK（20秒で「もういちど おくる」→ おして「Lesson 2 クリア！」・DB の きろく 1つ） |
| 7 | 道具の NG 2つ（42 の カードは「ナナ さん」・41 は「きろくを おくっているよ…」の 見出しを 読んだ） | 道具 | — | 道具を なおした |
| 8 | ほかの 画面の「じどうで かわる ボタンの しゅんかんの タップ」（ループ 90 の 候補） | 先生の 授業・としょかん | — | 見た かぎり ない（先生の「▶ じゅぎょうを はじめる」は まんなか・「⏸ ていし」は 下の バーで べつの 場所・じどうでは はじまらない。としょかんの 読みあげも じどうで はじまらない） |
| 9 | QA 72 こ | qa-play | — | 72/72 |

ほかに 10 に なる もんだいは 見つからなかった。

### つぎの ループの さいしょに する こと
- AFTER-DISK.md の 2 の 表の のこり（52 WebKit で さいしょの 声が mp3・47 おためし → 登録 → ひきつぎ →「いえたよ」）。`scripts/loop91-screens.ts` に 足して いける。
- 声: クレジットが もどったら AFTER-DISK.md の「声を つくりなおす なおし」。

## ループ 90（2026-12-19）— **きょうの まとめが はじまった しゅんかんの タップで とまる のを なおした・本番に 出した**

C: の あき 約 6.0 GB。QA: 種 2026121990 の 60 レッスン ＋ 12 テスト（`QA-loop90.md`）→ **72/72（1回めで）**。
全画面の かわりに あたらしい 道具 `scripts/loop90-screens.ts`（確認用 DB 5544・390px・音なし）で AFTER-DISK.md の 2 の 表の 53・51・50・48 の 行。なおす 前の ビルドで 48 が 2回めに 15分 とまった（アプリ・下の #1）→ なおした あとの ビルドで **ぜんぶ OK**。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **きょうの まとめ（/recap）を ひらいて 0.7秒で じどうで はじまる しゅんかんに「▶ さいせい」を おすと、おなじ 場所の ボタンが もう「⏸ とめる」に なって いて、はじまった ばかりの まとめが 0:00 で とまる**（React が おなじ `<button>` を つかいまわす）。3G では JS が とどく まで「▶ さいせい」が 何秒も 見えて いるので、おした 子が つぎに おした タップが かさなりやすい。道具の 2回め（3G）で 15分 0:00 の まま | src/components/recap/RecapPlayer.tsx | 中（子どもは「うごかない」と おもう。もう 1回 おせば うごく） | なおした（さいせいが はじまって 0.6秒は「とめる」を きかない〈クイズの DOUBLE_TAP と おなじ 考え〉。とちゅうから・0.6秒 あとは ふつうに とまる。tests/loop90.test.tsx） |
| 2 | 53 5年の ボス（boss-1-870・書く もんだい 12〜13）に「いぬ」 | /test | — | OK（しらせ「⌨️ にほんごの もじが…」と「こたえないで つぎへ」・つぎへ すすまない・入力欄から ボタンまで 219px〈キーボードの 上 448px に 入る〉・さいごまで） |
| 3 | 51 3年（L450）の 書きとり「ステージ」に「いぬ」→ なおす → ⭕ → Enter 3回 | /lesson | — | OK（しらせ・さいてん 0 回 →「stage」で ⭕・Enter 3回でも さいてん 1 回・DB の きろく 1つ・「いぬ」の きろく 0） |
| 4 | 51 かいわに「いぬが すき」 | /lesson（かいわ） | — | OK（しらせ だけ・「🗣️ 0/8」の まま・ふきだし ふえない・さいごまで クリア） |
| 5 | 50 マイクを ことわって アリーナの はつおん（arena-1-30・12問） | /test?mode=SPEAKING | — | OK（1問めは「いってみる」→ ことわる →「いえたよ！」・2問めから はじめから「いえたよ！」・マイクを ためしたのは 1回・DB は speak_self 12） |
| 6 | 48 Slow 3G で /recap/1 を さいごまで | /recap/1 | — | なおした あと OK（142秒・mp3 30 こ ならした・ブラウザの 声 0・かさなり 0・さいごに「🪙 +5」） |
| 7 | 48 の 1回めに「コインの 文 なし」 | 道具 | — | 道具の きめつけ（3G で「みた」の 返事を まつ まえに 読んだ）。まつ ように なおした |
| 8 | QA 72 こ | qa-play | — | 72/72（PC の 重さの おちも なし） |
| 9 | check:all | — | — | **14/14（1回めで・83分）**: vitest 3,803/3,803・E2E 345 OK・WebKit／Firefox 14・links 4,247・bundle /lesson 230/230・/map 203/230 |

ほかに 10 に なる もんだいは 見つからなかった。

### つぎの ループの さいしょに する こと
- AFTER-DISK.md の 2 の 表の のこり（52 WebKit で さいしょの 声が mp3・47 おためし → 登録 →「いえたよ」・46 おたからで まちがえて「あとで」・45 かいわの 🎤 の とちゅうで タブを かくす・42 お子さまの 追加の とちゅうで 通信を きる・41 返事を とちゅうで とめる など）。`scripts/loop90-screens.ts` に 足して いける。
- ほかの 画面でも「じどうで かわる ボタンの しゅんかんの タップ」が ないか（先生の 授業の「はじめる」・チャンツ など）。
- 声: クレジットが もどったら AFTER-DISK.md の「声を つくりなおす なおし」。

## ループ 89（2026-12-19）— **ごうかくずみの テストを もういちど の「ひらいた！」を なおした・本番に 出した**

C: の あき 約 6.1 GB。QA: 種 2026121989 の 60 レッスン ＋ 12 テスト（`QA-loop89.md`）→ **72/72（1回めで）**。
全画面の かわりに あたらしい 道具 `scripts/loop89-screens.ts`（確認用 DB 5544・390px・音なし）で AFTER-DISK.md の 2 の 表の 54・52・49 の 行。なおす 前の ビルドで NG 4 → 1つは アプリ（下の #1）・3つは 道具の きめつけ（#2・#3）→ なおした あとの ビルドで **18/18 OK**。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **ごうかくずみの まとめテスト（ボス）を もういちど → つぎの レッスンを まだ クリアして いないと「🔓 Lesson 6 がひらいた！」（ボスは「アリーナも ひらいた！」）と また いう**（ループ 54 の なおしは つぎの レッスンを クリアずみの とき だけ）。もう ひらいて いるので まちがい | progressService（submitTest）・TestRunner | 低（子どもが「また ひらいた？」と まよう） | なおした（返事に `alreadyPassed`。まえに ごうかくして いたら「ひらいた！」を 出さない。「Lesson 6 へ すすむ ▶」は のこす。古い 返事〈`alreadyPassed` なし〉は いままで どおり。tests/loop89.test.tsx） |
| 2 | 54 クリアずみの L5 を もういちど で「おさらい できたね」が 出ず 🪙+9 | /lesson | — | 道具の きめつけ: 道具の 子は かいわの +5 を まだ もらって いなかった・きのうが さいご（れんぞく +4）。ほんとうの 子と おなじに したら OK（「おさらい できたね」・コイン かわらず・「まとめテストへ」なし） |
| 3 | 52 1日 1回で マップに「しゅっぱつ！」 | /map | — | 道具の きめつけ: 「Lesson 2 の ふくしゅうクエスト」へ（テストは 1日の 回数に かぞえない・dailyLimit.ts の きまり）。あたらしい レッスンへの「しゅっぱつ！」は 0・/api/lessons/7 は 403 DAILY_LIMIT → OK |
| 4 | 52 1日 1回で L6 を クリア | /lesson | — | OK（「きょうの レッスンは ここまで」・「つぎのレッスンへ」なし） |
| 5 | 49 おうちの方の ページを ひらいた あとで 子どもが キャラクターを かえる →「編集」で 名前だけ 保存 | /parent | — | OK（名前 ハルト・キャラクターは 子どもが えらんだ kiko の まま） |
| 6 | QA 72 こ | qa-play | — | 72/72（PC の 重さの おちも なし） |
| 7 | check:all | — | — | 14/14（1回めで・87分）: vitest 3,800/3,800・E2E 345 OK・WebKit／Firefox・links 4,247・bundle /lesson 230/230・/map 203/230 |

ほかに 10 に なる もんだいは 見つからなかった。
`npm run deploy:prod`（10.6分）→ `verify:prod` **75/75**・`loop40-doubletap --prod` NG 0。**本番は ループ 89**。

### つぎの ループの さいしょに する こと
- AFTER-DISK.md の 2 の 表の のこり（53 5・6年の ボスの 書く もんだいに「いぬ」・51 書きとり／かいわに 日本語・50 マイクを ことわって アリーナの はつおん・48 3G の まとめ など）。`scripts/loop89-screens.ts` に 足して いける。
- 声: クレジットが もどったら AFTER-DISK.md の「声を つくりなおす なおし」。

## ループ 88（2026-12-19）— **アプリの もんだいは 見つからなかった（なおす ものなし）**

C: の あき 約 7.0 GB。QA: 種 2026121988 の 60 レッスン ＋ 12 テスト（`QA-loop88.md`）→ **70/72**。おちた 2つは やりなおしで **2/2**（`QA-loop88-retry.md`）。
全画面の かわりに あたらしい 道具 `scripts/loop88-screens.ts`（確認用 DB 5544・390／320px・音なし）で AFTER-DISK.md の 2 の 表の 55・57・58 の 行 → **20/20 OK**。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | QA L866 で「正しく こたえたのに ❌」4（homework・rest・practice） | qa-play | — | PC の 重さ（その とき あき メモリ 6 MB・おくれ 634 ms。ロボットの クリックが つぎの 問題に おちた）。やりなおしで PASS |
| 2 | QA check-1022 が おわりの カードを 30秒 まって 止まった | qa-play | — | おなじ とき（PC の 重さ）。やりなおしで PASS（22秒） |
| 3 | 55 ガチャで ダブる | /gacha | — | OK（ぜんぶ もって いる 子・1年は かな／4年は 漢字で「また あえたビリ」・「あたらしい なかま」と いわない・DB の かずも +1） |
| 4 | 55 3G で シールちょう | /stickers | — | OK（「ひらいているよ…」→ 40まい・「0まい」は 1回も 出ない） |
| 5 | 55 電波なしで シールちょう（いちど ひらいた 端末） | /stickers | — | OK（sw.js の おかげで 40まい・「0まい」と 出ない） |
| 6 | 55 チャンツの まねっこを とめて すぐ もういちど | /library/chant/c-01 | — | OK（12秒 見て、あんないが 1回も きえない・まえの「さいごまで できたね」が 出ない） |
| 7 | 58 あたらしい お子さまの おうちの方の カード（390・320px） | /parent | — | OK（「先週と同じ」が 出ない・はみ出し なし） |
| 8 | 57 まちがえて いない 子に「伸びしろです」 | /parent | — | OK（出ない） |
| 9 | 手元の Slow 3G で シールちょうが 45秒 | — | — | アプリでは ない: 手元の `next start` は ファイルを 圧縮しない（CSS 284 KB が そのまま。`.tmp/net88.ts`）。本番は br で 圧縮（ループ 86）。なおさない |
| 10 | check:all の けっか | — | — | 下 |

ほかに 10 に なる もんだいは 見つからなかった。src は かえて いない。

### つぎの ループの さいしょに する こと
- AFTER-DISK.md の 2 の 表の のこり（54 クリアずみの レッスンを もういちど・52 1日 1回・51 書きとり・49 キャラクター など）。`scripts/loop88-screens.ts` に 足して いける。
- 声: クレジットが もどったら AFTER-DISK.md の「声を つくりなおす なおし」。

## ループ 87（2026-12-18〜19）— **小さな 表示を 2つ なおした・本番に 出した**

C: の あき 約 7.2 GB。QA: 種 2026121887 の 60 レッスン ＋ 12 テスト（`QA-loop87.md`）→ **71/72**。おちた L1184（「teacher-start」を 30秒 おせない。そのとき PC の あき メモリ 5 MB・スクリーンショットも 時間切れ）は やりなおしで **1/1**（`QA-loop87-retry.md`）。
全画面の かわりに あたらしい 道具 `scripts/loop87-screens.ts`（確認用 DB 5544・320px・音なし）→ **ぜんぶ OK**。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | おうちの方の「ご利用プラン・解約・退会」の「やめる前に」に「毎月の LINE の配信は…で止められます」（LINE と 連携して いない 家にも 出た。ループ 86 の 10） | src/components/parent/CancelFlow.tsx | 低（保護者が まよう） | なおした（LINE と 連携ずみの ときだけ。tests/loop87.test.tsx） |
| 2 | あたらしい 1年生の アリーナの カードで「アンブラ・／ドラゴン」と 名前が 2行に わかれる（320px。ループ 86 の 9） | src/components/arena/ArenaList.tsx | 低 | なおした（「」ごと 1行。320px で 1行を 道具で たしかめた） |
| 3 | QA L1184 が「teacher-start」で 止まった | qa-play | — | PC の 重さ（あき メモリ 5 MB）。やりなおしで PASS |
| 4 | 60 4年の 子の アリーナ「ひっき」の 書く もんだい（320px） | /test?mode=WRITING | — | OK（入力欄 38〜282px・はみ出し なし。1問めは「えらぶ」で 書く もんだいは まぜて 出る） |
| 5 | check:all の vitest が「Timeout calling onTaskUpdate」2つで FAIL（3,798/3,798 は とおった） | — | — | PC の 重さ（ループ 84 と おなじ）。vitest だけ やりなおしで PASS |

ほかに 10 に なる もんだいは 見つからなかった（QA 72 こ・320px の 画面・check:all の E2E 345・WebKit／Firefox 14）。
check:all（88分）: 13/14 が 1回めで PASS・vitest は やりなおしで PASS（**わけた 実行**。`checkall-loop87-run1.md`）。bundle /lesson 230/230・/map 203/230。

### つぎの ループの さいしょに する こと
- AFTER-DISK.md の 2 の 表の のこり（チャンツの まねっこ・ガチャで ダブる・3G の シールちょう など）。`scripts/loop87-screens.ts` に 足して いける。
- 声: クレジットが もどったら AFTER-DISK.md の「声を つくりなおす なおし」。

## ループ 86（2026-12-18）— **ステータスの 320px の はみ出しを なおした・本番に 出した**

C: の あき 約 7.7 GB。QA: 種 2026121886 の 60 レッスン ＋ 12 テスト（`QA-loop86.md`）→ **68/72**。おちた 4 つ（L70・L4・L102・L138）は さいしょの 数分（わたしの tsc と かさなって PC が 重かった。「ロボットが おそかった」「teacher-skip が 30秒 おせない」）で、あたらしい ビルドで やりなおし → **4/4**（`--tests` を わたさなかったので テスト 178 こも ぜんぶ うごいて **178/178**・`QA-loop86-retry.md`）。
AFTER-DISK.md の 2 の 表の うち **ほんとうの DB で はじめて うごく 問いあわせ** と 子どもの 画面を 道具に した（`scripts/loop86-db.ts`。確認用 DB 5544・音なし）→ さいごは **ぜんぶ OK**。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **ステータス（マップの 上・ぼうけんの ステータス）で 320px の 画面から 🔥 れんぞくの しるしが はみ出す**（326px）。「Lv.161 ことばの ゆうしゃ」を 1行に きめて いたので、ながい 称号（L200 いじょう「いちにんまえゆうしゃ」など）で 左が ちぢまない | src/components/game/StatusBoard.tsx | 中（小さい スマホの 子・毎日 見る マップ） | なおした（「Lv.161」の あとで 2行に。L800 の 子で 320px に おさまる） |
| 2 | ステータスの「すすんだ ところ 67.2 %」が 320px で「%」だけ 2行めに | src/app/dashboard/page.tsx | 低 | なおした（整数「67%」・わらない） |
| 3 | 62 アリーナを 6わり より 下で 2回 → 3回め（`score: { gte }` の count） | progressService | — | OK（0・0・🪙15） |
| 4 | 61 きょうだいの「こんしゅうの コイン」に おためしから ひきついだ 500 が 入らない | getRanking | — | OK（20・30） |
| 5 | 59 クリアずみの レッスンを もういちど → その日が「復習」・「学習した日」（`loadLessonDays`） | parentService | — | OK |
| 6 | 83 L350 まで の 子の「これから」に「5W1H のしつもん：…」・今月の レポート PDF | weeklyDigest・report | — | OK（PDF 200） |
| 7 | 56 LINE 未設定で「LINE と連携すると」が 出ない・おうちの方の ページ 390px／320px で はみ出し・エラー なし。55 あたらしい 子の アリーナ（「Lesson 30 のボス」「マップへ」）・60 L800 の 子の シールちょう（ワールド27「20/20」） | /parent・/arena・/stickers | — | OK |
| 8 | `/api/map`（266 KB）が 本番で 圧縮されて いるか（ループ 85 の 7） | 本番 | — | **br で 圧縮されて いる**（`.tmp/map86.ts`）。みじかく しなくて よい |
| 9 | あたらしい 1年生の アリーナの カードで「アンブラ・／ドラゴン」と 名前が 2行に わかれる（320px・左の 大きな 絵の ため） | ArenaList | 低 | そのまま |
| 10 | おうちの方の「やめる前に」に「毎月の LINE の配信は…で止められます」（LINE が まだ ない 家にも 出る） | /parent | 低 | そのまま（LINE を つなぐ 日に 文を みなおす） |

check:all **14/14 PASS（1回めで・86分）**: vitest 3,796/3,796・E2E 40/40 ワールド 345 OK・WebKit／Firefox 14・links 4,247・bundle /lesson 230/230・/map 203/230。`npm run deploy:prod`（9.8分）→ `verify:prod` **75/75**・`loop40-doubletap --prod` NG 0。**本番は ループ 86**。

### つぎの ループの さいしょに する こと
- AFTER-DISK.md の 2 の 表の のこり（ブラウザで 手で おす もの: アリーナの ひっき・チャンツ・ガチャ・3G の シールちょう など）。`scripts/loop86-db.ts` に 足して いける。
- 声: クレジットが もどったら AFTER-DISK.md の「声を つくりなおす なおし」。

## ループ 85（2026-12-18）— **よわい 電波で マップが ひらかない を なおした・本番に 出した**

C: の あき 約 9 GB。[AFTER-DISK.md](AFTER-DISK.md) の 1 の 4〜7（電波なし・マイク・おそい 電波・QA）と 3 の 4（本番の エラーの ログ）を した。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **Slow 3G で マップが ひらかない**（`loop19-slownet` の「マップ 185秒」は 道具の 180秒 まちの 時間切れ）。`/api/map` は 約 260 KB（てもとの next start では 圧縮 なし）。ループ 41 から 時間ぎれ（8秒）が 中身を 読みおわるまで なので、50 KB/秒 では 2回とも とちゅうで きれて、ビリモの「つながらない」に なって いた。アリーナ・シールちょう・レッスン（`/api/lessons/N`）も おなじ しくみ | src/lib/api/client.ts（requestOnce） | 高（電波の よわい ところの スマホ） | なおした（中身が とどきつづけて いる あいだは タイマーを のばす。とまったら 8秒で あきらめる〈ループ 41 の まま〉）→ slow3g **マップ 185秒→20.1秒・レッスン 43.1→14.3秒**・fast3g かわらず（5.3秒・3.7秒）。tests/loop85.test.ts |
| 2 | かいわで 🎤 の 文が そのまま ふきだしに 出る（「hello i'm ken」小文字・「.」なし） | ConversationStep・heard.ts（tidySpoken） | 低 | なおした（文の はじめと I を 大文字・おわりに「.」〈しつもんの 形は「?」〉。英字 だけの とき。ことばは かえない）→「Hello I'm ken.」 |
| 3 | `loop8-voice` の かいわ 4つ（name・second・own・slow）が おちた | scripts/loop8-voice.ts | —（道具） | なおした（ループ 25 から 候補は 🔊 と いっしょの `<div>` の 中。さがしかたを なおして 10/10） |
| 4 | `loop26-signal --only pagesAway`（電波なしの 画面 9 こ） | — | — | 10/10（はじめて うごかした） |
| 5 | QA 76 こ（`.tmp/pick40.txt`: 60 レッスン ＋ 12 テスト） | qa-play | — | **72/72**（disk-guard: いちばん 少ない とき 6.5 GB） |
| 6 | 本番の エラーの ログ（ループ 46 の 2） | ErrorEvent | — | `api:map` の P1017・P2024 なし（3日で verify:prod の テスト だけ）。ご意見 0 |
| 7 | `/api/map` が 約 260 KB（ノード 1,520 こ）。Vercel では CDN が 圧縮する はず（たしかめて いない） | src/app/api/map | 低 | そのまま（候補: ノードを みじかく する。1 で 電波が よわくても ひらく） |
| 8 | 声を つくりなおす なおし（L8 の クイズ など） | world-01.json ほか | 中 | そのまま（ElevenLabs の のこり 0。声が つくれない ときは say を かえない） |
| 9 | `/lesson/[lessonNo]` の JS 230/230 kB（上限 ちょうど） | — | — | そのまま（2 を 足しても 230 kB） |

check:all **14/14 PASS（1回めで・90分）**: vitest 3,796/3,796・E2E 40/40 ワールド 345 OK・WebKit／Firefox 14・links 4,247・bundle /lesson 230/230。

### つぎの ループの さいしょに する こと
- AFTER-DISK.md の 2 の ブラウザで 手で 見る 表（本番でも 見られる）。
- `/api/map` を みじかく する（7）か、本番で 圧縮されて いるか たしかめる。
- 声: クレジットが もどったら AFTER-DISK.md の「声を つくりなおす なおし」。

## ループ 84（2026-12-18）— **ディスクが あいた（約 11 GB）→ ビルド・check:all・デプロイ（ループ 40〜84 を 本番に 出した）**

はじめは C: の あき **5〜6 MB**。QA の かわりに ループ 83 の「のこる レンズ」から **月の レポート PDF の レイアウト**を、ほんとうの フォント（Noto Sans JP）の 幅で 1,200 とおりの「つぎの レッスン」ぶん しらべた（`npx tsx .tmp/pdf84.ts <step> worst|recent|none`。ファイルを 書かない）。とちゅうで **あきが 11.8 GB に もどった**（わたしは なにも けして いない）ので、[AFTER-DISK.md](AFTER-DISK.md) の 1・3 を した。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **月の レポート PDF が 1ページに 入らない とき、下の 行を だまって 省いて いた**。「忘れかけの ことば」6こ（さいきんの ことば）＋ 予定 6つの 月では、**いちばん 大事な「おうちの方へ」の ことばが 出ない**（つぎの レッスンが L334・L369・L586・L691 など 1,200 この うち 188）・ワークブックの 案内が 出ない（500）。まえの テストは「1ページ」しか 見て いなかった | src/lib/report/pdf.ts（layoutReport） | 高（4年 いじょうの 保護者の 月の PDF） | なおした（入らない ときは 4 だんかいで リストの 文字・行間・6つの 力の 行間を つめ、さいごは 予定・忘れかけの ことばを 4→3 こに。ふつうの 月は まえと おなじ。1,200 とおり × 3 とおりで「おうちの方へ」と 案内は いつも のこる・右に はみ出さない） |
| 2 | ループ 40 の「クリアを 2回 おす」・ループ 44 の「この英語、へん？」の 道具を はじめて うごかした | scripts/loop40-doubletap.ts・loop44-report.ts | — | どちらも NG 0（てもとの ビルド）。doubletap は 本番でも NG 0 |
| 3 | **描画の 確認（check:render）が 110 こ おちた**: 問題の 見出し（`q.display`）は ループ 71 から 画面で かっこの かさなりを なおして 出す（「magnetism（じき・じしゃくの ちから）」）のに、道具は もとの 文（「じき（じしゃくの ちから））」）を さがして いた。ディスクが なくて ループ 69 から 描画の 確認が うごかせなかった ため | scripts/lib/renderCheck.tsx（qExpect） | — （道具） | なおした（道具も tidyNestedParens を とおす）→ 問題 0 |
| 4 | check:all の vitest で 1つ（password-reset の beforeEach が 10秒で 時間切れ・「Timeout calling onTaskUpdate」）、E2E で 1つ（まとめ動画が 2:07/2:16 で 時間切れ。そのとき PC の あき メモリ 27 MB・おくれ 2.6秒） | — | — | PC の 重さ（やりなおしで vitest 3,790/3,790・`check:e2e --only progress,extras --no-build` 27/27） |

check:all（16:00 まで）: english-lint・tsc・build・data・emoji・DB 停止 125/0・a11y・kana-ui・WebKit／Firefox 14・links 4,247・bundle（/lesson 230/230 kB ぎりぎり）は 1回めで PASS。vitest・render・e2e は 上の 3・4 の あと やりなおしで PASS（**わけた 実行**）。デプロイ 16:06（READY・11.9分）→ `verify:prod` **75/75**・`loop40-doubletap --prod` NG 0。**本番は ループ 84（52d3c73）**。

### つぎの ループの さいしょに する こと
- [AFTER-DISK.md](AFTER-DISK.md) の のこり: 1 の 4〜7（電波なし・マイク・おそい 電波の 道具・QA 76 こ）、2 の ブラウザで 手で 見る 表、声を つくりなおす なおし（L8 の クイズ など。クレジットを 見て から）。
- 本番の エラーの ログ（ErrorEvent）に `api:map` の P1017・P2024 が ないか（ループ 46 の 2。きょうの デプロイから あつまる）。
- `/lesson/[lessonNo]` の JS が 230/230 kB で 上限 ちょうど。つぎに なにか 足すと bundle が おちる。

## ループ 83（2026-12-18）— **なおした・まだ 本番に 出して いない（ループ 40〜80 の ぶんも）**

C: の あきは **3〜8 MB**。ビルド・ブラウザの QA・check:all・デプロイは **して いない**。QA の かわりに、ループ 82 の「のこる レンズ」から **おうちの方に 見せる 文**を きかいで しらべた: (a) 「この1週間」「これから」の 学校の 単元名（`shortTopicJa`）を 1,200 レッスン ぶん（`npx tsx .tmp/topic83.ts`・`.tmp/topic83b.ts`）、(b) 月の レポート PDF の「来月の予定」に そのまま 出る 単元（`.tmp/topic83c.ts`）、(c) 「この1週間」の 英語の 形・テストで 見られる点・表現・ことば（`.tmp/school83.ts`）、(d) LINE ログイン・メール・パスワード再設定の 文。どれも ファイルを 書かない。なおした ものは 2つ（10 には ならなかった）。声の 文は かわらない（おうちの方の 表示 だけ）。**本番（384c385）にも ある**。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **おうちの方の「この1週間」「これから」で L351〜353・L362 の 単元名が 英語 だけ**（「Who ～? / What ～?」「The ship leaves ～. / He plays ～.」）。「：」の 前半に 英字が 1つでも あると 前半を けして いたので、「5W1H のしつもん」「3にんしょう たんすうの -s」と いう 日本語の 見出しまで きえた（ほか L354・L361・L363・L391・L404 も 見出しが きえて いた） | src/lib/report/weeklyDigest.ts（shortTopicJa） | 中（3年の 保護者） | なおした（前半に ひらがな・カタカナ・漢字が ある ときは けさない。英語 だけの 見出し 787 こは これまでどおり けす。1,200 レッスン ぜんぶ 日本語が のこる） |
| 2 | **月の レポート PDF の「来月の予定」に 単元名が そのまま 出る**: 英文の 見出しと「。」の あとの おはなしの 文まで（「Welcome to the friendship festival!：にじの はしの 上で ゆうじょうフェスティバル。あおと あいいろが もどる」など。「。」の あとが ある もの 165・45もじ より ながい もの 778）。「この1週間」は 短い 単元名なので、おなじ 単元が 2つの 書き方に なって いた | src/lib/report/monthlyReport.ts（nextTopics） | 中（4年 いじょうの 保護者） | なおした（shortTopicJa を つかう。かぶりも 短い 名前で しらべる） |
| 3 | 「この1週間」の「テストで 見られる点」で かっこが かさなる（L516・L517・L671〜674・L815・L820・L825・L910・L1058・L1059 の つよく よむ ところ「elephant（「el」・e・phant）」など） | content（school.testPoints） | — | そのまま（音の くぎりを しめす かたち。ループ 71・80 と おなじ きめ） |
| 4 | L1194 の 表現「Pause here. Smile. …」 | world-40.json | — | そのまま（スピーチの コツを おしえる ほんとうの 表現。ト書きでは ない） |
| 5 | 英語の 形が ながい（70もじ いじょう 516 こ）・テストで 見られる点が ながい（376 こ） | 同上 | — | そのまま（おうちの方の ページは 折り返す。PDF には 出ない） |
| 6 | LINE ログイン・メール・パスワード再設定の 文（lineMessages.ts・mail/templates.ts・recoveryMessages.ts）の 時間（10分・30分・24時間） | src/lib/auth・src/lib/mail | — | もんだい なし |

たしかめた こと: tsc 0・vitest **3,788/3,788**（684 ＋ 2,077 ＋ 494 ＋ 533・201 ファイル・`--pool=threads --maxWorkers=2 --shard=N/4`）。あたらしい テスト tests/loop83.test.ts（L351・L362 に 日本語・1,200 レッスン ぜんぶ・L351／L761／L829 から の 月の レポート）。

### つぎの ループの さいしょに する こと
- C: の あきが **4 GB いじょう** なら [AFTER-DISK.md](AFTER-DISK.md)（ループ 40〜83。ブラウザで 見る 表に ループ 83 の 行を 足した）。
- まだ ディスクが いっぱいなら: おうちの方の ページの のこりの 文（SettingsPanels・ParentDashboard の 文言）、または 1人の 子の 1か月の シミュレーション（ループ 57〜59 の やりかた）。PDF の 文字の はみ出しは ブラウザ なしで `tests/report-pdf.test.ts` の かたちで しらべられる。

## ループ 82（2026-12-18）— **なおす もの なし（ループ 40〜80 は まだ 本番に 出して いない）**

C: の あきは **5〜6 MB**。ビルド・ブラウザの QA・check:all・デプロイは **して いない**。QA の かわりに (a) **としょかんの おはなしの クイズ**で `.tmp/sq81.ts` が 出した 131 問の うち、ループ 81 で 読んで いない もの（ステージ 1〜5 の 約 50 話・約 120 問）を ぜんぶ 本文と いっしょに 読んだ（`npx tsx .tmp/st81.ts <id>…`）、(b) **うた・チャンツ 28**（content/library/chants.json）と **フリートークの 台本 11 テーマ**（content/library/talk.json）を ぜんぶ 読んだ、(c) **L400 までに ひらく としょかん 55 こ**（1・2年生）の 日本語に 漢字が ないか きかいで しらべた（`npx tsx .tmp/kanji82.ts`。ファイルを 書かない）。なおす ものは **0**（src・content の かわりは ないので テストは うごかして いない）。

| # | しらべた もの | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | としょかんの クイズ 約 120 問（s1-02〜s1-20・s2-03〜s2-20・s3-01〜s3-20・s4-02〜s4-20・s5-01〜s5-20 の うち きかいが あやしい と した もの） | content/library/stories-*.json | — | もんだい なし（まちがいの 選択肢は 本文に 出て くる ことばだが、しつもんの こたえには ならない） |
| 2 | s2-03 Job Day「Haru helps a bus driver. She drives…」・「Riko helps a nurse. He checks…」 | stories-2.json | — | そのまま（運転手＝女の人・看護師＝男の人。わざと きまった イメージを くずす 書き方） |
| 3 | s2-13 の まちがいの 選択肢「to read the app」 | stories-2.json | 低 | そのまま（おかしな 選択肢だが こたえは 1つ） |
| 4 | うた・チャンツ 28（c-05 みじかい u（ア）・c-15「もっと」・c-26 鳥 など） | chants.json | — | もんだい なし（漢字は ステージ 5〈5・6年〉だけ。英語の 声は かえない） |
| 5 | フリートークの 台本 11 テーマ | talk.json | — | もんだい なし |
| 6 | L400 までに ひらく としょかん 55 こ の 漢字 | chants・talk・index・stories-1〜3 | — | 0 こ |

### つぎの ループの さいしょに する こと
- C: の あきが **4 GB いじょう** なら [AFTER-DISK.md](AFTER-DISK.md)（ループ 40〜80。81・82 は かわり なし）。
- まだ ディスクが いっぱいなら: クイズ・としょかんの 読みは おわった。のこる レンズは 月の PDF ワークブックの 文（コードの 表）・おうちの人ページの 文・LINE／メールの 文の 読みなおし、または 1人の 子の 1か月を シミュレーション する（ループ 57〜59 で 実際の バグが 見つかった やりかた）。

## ループ 81（2026-12-18）— **なおす もの なし（ループ 40〜80 は まだ 本番に 出して いない）**

C: の あきは **7〜8 MB**。ビルド・ブラウザの QA・check:all・デプロイは **して いない**。QA の かわりに (a) **L1121〜1200 の クイズを ぜんぶ 読んだ**（`npx tsx .tmp/dump29.ts 1121 1150`・`1151 1200`。**これで L1〜1200 の クイズは ぜんぶ 読みおわり**）、(b) **いみの 問題 ぜんぶで、まちがいの 選択肢が 正解と ことばを わけあう もの**を きかいで さがした（`npx tsx .tmp/ovl81.ts`。31 こ）、(c) **としょかんの おはなし 100 の クイズ 300 問**で、まちがいの 選択肢の ことばが 本文に ある ものを きかいで さがし（`.tmp/sq81.ts`。131 こ・あらい）、あやしい 8 話を 本文と いっしょに 読んだ（`npx tsx .tmp/st81.ts <id>…`）。なおす ものは **0**（src の かわりは ないので テストは うごかして いない）。

| # | しらべた もの | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | L1141 chair の いみが「議長」（🪑 の 絵・おなじ レッスンの 文では いすの いみ） | world-39.json | — | そのまま（先生が「いすの ことだね。でも 議長の ことでも あるの」と わざと 2つの いみを おしえて いる） |
| 2 | 正解と ことばを わけあう まちがい 31 こ（art／art club・hour／bedtime・skill／can-do list・gooseberry／sour・campaign／slogan など） | いみの 問題 | — | そのまま（どれも おなじ レッスンの べつの ことばで、英語の いみは はっきり ちがう。ちがいを 見わける 問題として なりたつ） |
| 3 | L1173 skill（できる こと・力）と can-do list（できる ことリスト） | world-40.json | 低 | そのまま（「リスト」で 見わけられる） |
| 4 | としょかんの クイズ（s3-14・s3-16・s4-01・s4-05・s4-12・s4-17・s5-02・s5-05） | content/library/stories-*.json | — | もんだい なし（まちがいの 選択肢は 本文に 出て くるが、しつもんの こたえには ならない） |
| 5 | L1121〜1200 の ほかの クイズ（共感の イントネーション・慣用句・性格の -ful/-ive/-ous・かんきょうの パーツ・大きな 数・ディベートの つよく いう ことば・つなぎの ことば・いいきりすぎない ことば・語根・スピーチの 間・苦手な 音） | — | — | もんだい なし |

### つぎの ループの さいしょに する こと
- C: の あきが **4 GB いじょう** なら [AFTER-DISK.md](AFTER-DISK.md)（ループ 40〜80。81 は かわり なし）。
- まだ ディスクが いっぱいなら: クイズの 読みは おわった。のこる レンズは としょかんの おはなしの クイズの のこり（`.tmp/sq81.ts` が 出す 131 この うち 読んで いない もの。`npx tsx .tmp/st81.ts <id>` で 本文と いっしょに）・チャンツ・フリートークの 台本。

## ループ 80（2026-12-18）— **なおした・まだ 本番に 出して いない（ループ 40〜79 の ぶんも）**

C: の あきは **11〜12 MB**。ビルド・ブラウザの QA・check:all・デプロイは **して いない**。QA の かわりに (a) **L1091〜1120 の クイズを ぜんぶ 読んだ**（`npx tsx .tmp/dump29.ts 1091 1120`。L1〜1120 おわり）、(b) **1,200 レッスン ぜんぶの クイズで かっこの 入れこ**を きかいで さがした（`npx tsx .tmp/paren80.ts`。表示の ときの `tidyNestedParens` を とおした あとで みる。ファイルを 書かない）。なおした ものは 3つ（10 には ならなかった）。どれも 声の ない 日本語 だけ（声の 文 86,731 の ハッシュは まえと 同じ）。**本番（384c385）にも ある**。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **L1115 気持ちの 天気予報: weather report の いみの 問題に「よほう」（forecast の いみ）が まちがいとして 出る**。天気の はなしの なかでは「天気予報」も「よほう」も 正解に みえる（ループ 69〜71 の 2つ 正解と おなじ もんだい） | src/lib/curriculum/choiceMeaning.ts（SYNONYM_GROUPS） | 中（6年） | なおした（天気予報・てんきよほう・よほう・予報 を なかまの ことばに。L1115 の 問題は 4択の まま） |
| 2 | W37 の たとえの やく「ながれ星の ように（はやく ひかって）」「ぐっすり ねむる（丸太の ように うごかない）」— 問題の 文と 解説で「like a shooting star（ながれ星の ように（はやく ひかって））」と かっこが かさなる（表示では「・」に なおして いたが、もとの 文が ややこしい） | src/lib/curriculum/w37Phonics.ts（SIMILES） | 低 | なおした（ながれ星の ように はやく ひかって・丸太の ように ぐっすり ねむる） |
| 3 | W37 shiver の やく「（さむくて）ぶるぶる ふるえる」が 解説で「shiver（（さむくて）…」 | 同上（VERBS.shiver） | 低 | なおした（さむくて ぶるぶる ふるえる） |
| 4 | かっこの 入れこ（表示の あとで のこる 43こ）: erupt（e（そとへ）＋ rupt…）・visit（vis（見る）＋ it…）など パーツの いみ | W29〜W34 の 解説 | — | そのまま（パーツの いみを しめす かたち。ループ 71 で ＋ の ある ものは のこすと きめた） |
| 5 | L914 instructions（もの（2つ いじょう）・せつめいしょ・しじ）・L768 おにいさん（おとうと）・L683 migration＝（とり・チョウの）わたり・L1013 getting の（のりものから） | w31Phonics.ts ほか | 低 | そのまま（よめる。かえると ほかの 解説と そろわなく なる） |
| 6 | L1098 からだを うごかそう「まえの めりに なって きいて！」（まえのめり が 2つに わかれる） | world-37.json（tpr と 字幕） | 低 | そのまま（前の めり と よめるので いみは かわらない。字幕は 声と セット） |
| 7 | L1091〜1120 の ほかの クイズ（お話の 間・-ly・たとえ・物語の ことば・音の ことば・気持ちの つづり・2つで 1つの ことば） | — | — | もんだい なし |

たしかめた こと: 声の 文（`allTtsJobs`）86,731 の ハッシュが まえと 同じ（`.tmp/ttshash79.ts` → 4fbc286658fbdfcf）。tsc 0・vitest **3,785/3,785**（681 ＋ 2,072 ＋ 477 ＋ 555・200 ファイル・`--pool=threads --maxWorkers=2 --shard=N/4`）。tests/loop80.test.ts。

### つぎの ループの さいしょに する こと
- C: の あきが **4 GB いじょう** なら [AFTER-DISK.md](AFTER-DISK.md)（ループ 40〜80）。
- まだ ディスクが いっぱいなら: クイズの つづきは L1121 から（`npx tsx .tmp/dump29.ts 1121 1150`・`1151 1200` で さいご）。おなじ レッスンの ことばどうしで いみが かさなる もの（L1115 の よほう の ような もの）は、ことばの 表を ならべて きかいで さがせる かも しれない。

## ループ 79（2026-12-18）— **なおした・まだ 本番に 出して いない（ループ 40〜78 の ぶんも）**

C: の あきは **10〜12 MB**。ビルド・ブラウザの QA・check:all・デプロイは **して いない**。QA の かわりに **L1031〜1090 の クイズを ぜんぶ 読んだ**（`npx tsx .tmp/dump29.ts 1031 1060`・`1061 1090`。L1〜1090 おわり）。なおした ものは 2つ（10 には ならなかった）。どれも ❌ の ときの 解説（声の ない 日本語）だけ（声の 文 86,731 の ハッシュは まえと 同じ。`.tmp/ttshash79.ts` は ファイルを 書かずに 1行で 出す）。**本番（384c385）にも ある**。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **W36 の bio の 問題の 解説「biography（でんき）」**が かなだけ。bio（いのち）の はなしの なかで 電気と よめる（L1051〜L1080 の bio の 問題 ぜんぶに でる。ループ 75〜77 の L911・L926 と おなじ もんだい）。biographer の いみ「でんきを かく 人」も | src/lib/curriculum/w36Phonics.ts（bioWhy・BIO.biographer） | 中（6年） | なおした（biography（人の 一生を かいた 本・でんき）・でんき（人の 一生を かいた 本）を かく 人） |
| 2 | symbiosis の 解説「sym（いっしょに）＋ bio（いのち）＋ sisで」— さいごの パーツだけ いみが なく、「sisで」と くっつく | 同上（BIO.symbiosis） | 低 | なおした（sis（こと）） |
| 3 | L1031〜1090 の ほかの クイズ（-ity・inter／co・あらたまった ことば・語根・bio・強勢・区切り・-ology・数と たんい・物語の ことば・音の ことば） | — | — | もんだい なし |
| 4 | L1046 はんじ（判事）・かいほう（会報） | world-35.json | 低 | そのまま（はんじ は world-35.md で 1票 として のこした もの。かいほう は 先生が「newsletter。…かいほう！」と せつめい した あと） |
| 5 | Go! ＝「いって！」（言って とも よめる） | W1・W28・W30・W35・W36・W40 | 低 | そのまま（どの ワールドも「見て！ とまって！ こっちに きて！ いって！」で そろって いて、1年生は 漢字なし） |
| 6 | L1056 research の 強勢 re-SEARCH（○●）だけ（アメリカ英語の 名詞は RE-search も ある） | w36Phonics.ts（STRESS） | 低 | そのまま（えらぶ 3つの なかで ○● は research だけ なので こたえは 1つ） |

たしかめた こと: 声の 文（`allTtsJobs`）86,731 の ハッシュが まえと 同じ（`.tmp/ttshash79.ts`、git stash で まえ／あと）。tsc 0・vitest **3,782/3,782**（681 ＋ 2,072 ＋ 477 ＋ 552・199 ファイル・`--pool=threads --maxWorkers=2 --shard=N/4`）。tests/loop79.test.ts。

### つぎの ループの さいしょに する こと
- C: の あきが **4 GB いじょう** なら [AFTER-DISK.md](AFTER-DISK.md)（ループ 40〜79）。
- まだ ディスクが いっぱいなら: クイズの つづきは L1091 から（`npx tsx .tmp/dump29.ts 1091 1120`）。コードの 表（src/lib/curriculum/w3*Phonics.ts など）の 解説の かなの ことばも、おなじ みかた（かなで ちがう いみに よめる か）で 見る。

## ループ 78（2026-12-18）— **なおした・まだ 本番に 出して いない（ループ 40〜77 の ぶんも）**

C: の あきは **8〜233 MB**。ビルド・ブラウザの QA・check:all・デプロイは **して いない**。QA の かわりに 3つの みかた: (a) L981〜1030 の クイズを ぜんぶ 読んだ（`dump29.ts 981 1000`・`1001 1030`。L1〜1030 おわり）、(b) 1・2年の「かなモード」で 漢字が もれる 部品を きかいで さがした（`node .tmp/kanji78.mjs`）、(c) 内容レビュー findings-NN.md の しらせで、**その レッスン・その キーの みち**に before が まだ ある ものを ぜんぶ あつめた（`node .tmp/find78.mjs <票>`。2票 いじょう 27こ・1票 749こ〈客観 129こ〉）。なおした ものは 2つ（10 には ならなかった）。どれも 声の ない 日本語 だけ（声の 文 86,731 の ハッシュは まえと 同じ）。**本番（384c385）にも ある**。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **L1161 からだを うごかそう「2 分の 2 本ゆびを 見せて！」**（Hold up two fingers for two minutes!）が 分数の「2分の2」と よめる。クイズの えらびにも でる（findings-39・3人・客観。きめた 記録が なかった） | world-39.json（tpr[0].ja・seg11 の 字幕） | 中（6年） | なおした（2 分だから、ゆびを 2 本 見せて！） |
| 2 | **L1106 会話「ほんとうの 主人公は テスだと 思う」**（the real hero, because she was kind）。主人公 は main character で、つぎの L1107「おなじ お話、ちがう 主人公」も その いみ | world-37.json（lines[2].ja） | 低〜中（6年） | なおした（ほんとうの ヒーローは） |
| 3 | L981〜1030 の クイズ（ject・-proof・びんめい・じこく・ざせき・ゲート・vis・ダブル 文字・-ize・やわらかい t・-ity・inter／co） | — | — | もんだい なし |
| 4 | かなモード: 1・2年が 見る 画面で k()／K を とおらない 漢字 | src/components・src/app | — | もれ なし（のこりは 保護者の 画面・3年 いじょう・コメント） |
| 5 | 2票 いじょうで のこる 27こ（L12・L15 じぶんの、school.expressions の かれ／かのじょ、L562、L720 なぞとき、L1091、L1107・L1109 りょこうしゃ、L1190 都 ほか） | world-NN.md | — | そのまま（どれも レビューの とき・ループ 37 で きめて のこした もの。英語の 文は 声が かわる） |
| 6 | 1票・客観 129こ の うち 英語（声）も かえる もの（L73 12こ→13こ、L188 キコの たんじょうび、L321・L324 I could、L585 よていと ちがう こたえ、L736 いす？ いい こたえ！、L812、L1031、L1058、L1163 バナナ など） | world-NN.json | 低〜中 | **声を つくれる ときまで まつ**（AFTER-DISK.md の L8 と おなじ） |
| 7 | 1票・客観 の 日本語 だけの もの（L530 いやされる・L653 さけんだ・L674 かたいよ・L1153 はんたいチーム） | — | 低 | そのまま（レビューの ときに きめて のこした 記録あり） |
| 8 | 3年・4年の testPoints／grammar の 漢字（実況・複合語・過去形・短縮形・音節 など）・5年の topic の 砂漠 | — | 低 | そのまま（testPoints は 5・6年 だけ 子どもの 画面に 出る。ほかは 保護者の 画面と レポート） |

たしかめた こと: 声の 文（`allTtsJobs`）86,731 の ハッシュが まえと 同じ（`.tmp/ttshash76.ts`、git stash で まえ／あと）。tsc 0・vitest **3,779/3,779**（681 ＋ 2,072 ＋ 488 ＋ 538・198 ファイル・`--pool=threads --maxWorkers=2 --shard=N/4`）。shard 1/4 は 1回め tests/line-monthly.test.ts の 2つが「path が undefined」で おちた（ひとりで うごかすと 37/37 OK、shard 1/4 の やりなおしで 681/681 OK。ディスク・おもさ の せいと 見る）。tests/loop78.test.ts。

### つぎの ループの さいしょに する こと
- C: の あきが **4 GB いじょう** なら [AFTER-DISK.md](AFTER-DISK.md)（ループ 40〜78）。声を つくりなおせる ときは、`node .tmp/find78.mjs 1` の 客観で 英語も かえる もの（上の 6）も いっしょに。
- まだ ディスクが いっぱいなら: クイズの つづきは L1031 から（`npx tsx .tmp/dump29.ts 1031 1060`）。のこりの 1票（客観 でない 620こ）は、`node .tmp/find78.mjs 1 <ワールド>` で 日本語 だけの ものを ワールドごとに 見る。

## ループ 77（2026-12-18）— **なおした・まだ 本番に 出して いない（ループ 40〜76 の ぶんも）**

C: の あきは **395〜781 MB**。ビルド・ブラウザの QA・check:all・デプロイは **して いない**。QA の かわりに **L921〜980 の クイズを ぜんぶ 読んだ**（`npx tsx .tmp/dump29.ts 921 940`・`941 960`・`961 980`。L1〜980 おわり）。ループ 76 の みかた（かなだけで ちがう いみに よめる ことば）で、見つけた ことばは ワールドの なか ぜんぶを キーの みちと いっしょに さがした（`node .tmp/find77.mjs <ワールド> <ことば>`）。なおした ものは 3つ（10 には ならなかった）。どれも 声の ない 日本語 だけ（声の 文 86,731 の ハッシュは まえと 同じ）。**本番（384c385）にも ある**。

| # | もんだい（かなで ちがう いみに よめる） | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **L926 のタイトル「でんきを よもう」**と 文の 問題「でんきを よんでね。…」・場面・会話・ロールプレイの でんき（biography）が かなだけ。L919〜920 の electricity（でんき・「もし でんきが なかったら？」）の すぐ あと なので 電気と よめる。ループ 75 は L911 だけ だった | world-31.json（L926 の 13か所・L927 の はじめの 字幕）・titles.json・scripts/roleplay/world-31.ts | 中（5年） | なおした（「でんき」を よもう。かぎかっこの なかは『でんき』。いみを いう 字幕「biography。…でんき！」は そのまま） |
| 2 | **ちかく（crust）**: L965「ちきゅうの ちかくは ゆっくり うごいて いるんだ。」（文の 問題・会話・まねして いってね）は「ちきゅうの 近くは」と よめる。plate の いみ「プレート（ちかくの 大きな かけら）」は「近くの 大きな かけら」と よめる。L962 の 文の 問題「― ちかく だよ。」も | world-33.json（L962・L965・L966）・scripts/roleplay/world-33.ts | 中（5年） | なおした（「ちかく」・『ちかく』。プレートの いみは「ちきゅうの そとがわの 大きな かけら」。L962 の 先生の 説明・ロールプレイの「ちかく、マントル、がいかく」は 説明の すぐ あと なので そのまま） |
| 3 | **L963 の vinegar＝「す」**（いみの 問題の こたえが「す」1字。巣 と よめる）・からだを うごかそうの「すを ゆっくり いれて」 | world-33.json・scripts/roleplay/world-33.ts | 低〜中 | なおした（す（りょうりに つかう すっぱい えき）・すっぱい すを ゆっくり いれて） |
| 4 | L921〜980 の ほかの クイズ（-ern・-ward・ぶんすう・パーセント・-age・-ure・rupt・-ance／-ence・-proof・リストの こえの 上がり下がり など） | — | — | もんだい なし |
| 5 | L942「なんせい」（南西）・L968「けいほう」・L964「ちかの」 | — | 低 | そのまま（どれも ほうがく・ぼうさいの レッスンの なかで いみが きまる） |
| 6 | L928 report＝「レポート・しょうかいぶん」／L935・L958 report＝「レポート・ほうこく」 | ことばの いみ | 低 | そのまま（どれも まちがいでは ない） |
| 7 | L8 の 先生の クイズ・おたからの おしらせ・ガチャの ずかん・声の のこり 3,210 文・WebKit の レッスン 1 の crash・デプロイの あとの アリーナの「つづきから」 | — | オーナーの 判断・低〜中 | そのまま（L8 は AFTER-DISK.md） |

たしかめた こと: 声の 文（`allTtsJobs`）86,731 の ハッシュが まえと 同じ（`.tmp/ttshash76.ts`）。tsc 0・vitest **3,777/3,777**（681 ＋ 2,075 ＋ 491 ＋ 530・197 ファイル・`--pool=threads --maxWorkers=2 --shard=N/4`）。tests/loop77.test.ts。

### つぎの ループの さいしょに する こと
- C: の あきが **4 GB いじょう** なら [AFTER-DISK.md](AFTER-DISK.md)（ループ 40〜77）。
- まだ ディスクが いっぱいなら: クイズの つづきは L981 から（`npx tsx .tmp/dump29.ts 981 1000`）。かなの ことばで あやしい ものを 見つけたら `node .tmp/find77.mjs <ワールド> <ことば>` で おなじ ワールドの ほかの ばしょも いっしょに。

## ループ 76（2026-12-18）— **なおした・まだ 本番に 出して いない（ループ 40〜75 の ぶんも）**

C: の あきは **0〜781 MB**（とちゅう 3回 0 MB。`.tmp` の ふるい check ログ 5こ・`.tmp/review2/world-26〜30.txt`〈12/6 の 内容ダンプ。`scripts/content-review-dump.ts` で つくりなおせる〉を けした）。ビルド・ブラウザの QA・check:all・デプロイは **して いない**。QA の かわりに ループ 75 の すすめの みかた: 内容レビュー findings-NN.md の しらせの うち「ambiguous・homophone・in kana・misread」と 書かれて いて、before が まだ 内容に のこって いる もの を きかいで あつめた（`npx tsx .tmp/hom76.ts` → 117こ）。そのうち **声に ならない 日本語**（subtitleJa・会話・ロールプレイ・tipJa・ことばの やく・school の ja）で、子どもが ちがう いみに よむ ものを なおした。先生の `say`（声）に ある もの（IPA・ハイフン・1ぽん など 約 70こ）は、声を つくりなおせる まで さわらない（AFTER-DISK の L8 と おなじ わけ）。**本番（384c385）にも ある**。

| # | もんだい（かなで ちがう いみに よめる） | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | 「ゆきの ぞうが あるよ！」「ゆきの ぞう！」→ どうぶつの ゾウ（3年。lines[3] は もう「ゆきの ちょうこく」） | L579・L580 ロールプレイ | 中 | なおした（ゆきの ちょうこく。台本 scripts/roleplay/world-20.ts も） |
| 2 | 「パン、よし！かった！」→ かいもの の 場面で 買った と よめる（We win!） | L395 会話 | 中 | なおした（ぼくたちの かち！） |
| 3 | 「くるくる まける ながい 紙」→ 負ける | L1165 字幕 | 中 | なおした（まいて ある） |
| 4 | 「おひめさまが よんだ」→ 読んだ（せりふを よむ レッスン） | L764 字幕 | 中 | なおした（よびかけた） |
| 5 | biography の「でんき」（ふりかえりの ことば）→ 電気。L911 だけ ことわり つきで、ふりかえりの ほうは「でんき」だけ | world-31 vocab | 中 | なおした（でんき（ひとの 一生の おはなし）。electricity の でんき は そのまま） |
| 6 | 「すを つくるよ」（巣・酢）・「calf（こうし）」（先生）・「y の いちと」（1）・「ほんと ノート」（ほんとう）・「これから チョコレート」（いまから） | L368・L398・L444・L798・L679 | 低〜中 | なおした（クモの す・うしの あかちゃん・y が どこに あるかと・ほんや ノート・この まめから） |
| 7 | 「そこに みずが ある」（あそこ）・crust の「ちかく」（ちかい）・「こたえを まとう」（纏う）・「ひが めに はいる」（火） | L945・L962・L980・L1002 | 低〜中 | なおした（いちばん 下に・「ちかい」の ちかく じゃ ないよ・まって みよう・ひざしが まぶしい。ロールプレイは 台本も） |
| 8 | 「かのじょの 先生」（だれの？）・「だれが かちかを」（価値）・「アイデアだし」・「5かを かぞえて」 | L922・L885・L882・L794 | 低 | なおした（ヘレンの 先生・かったかを・アイデアを たくさん 出しあえたね・5にちぶん） |
| 9 | 「えて いる」（得て）・「みを のりだして」（身）・「B、いって しまう」（言って／行って） | L1063（2か所）・L1092・L1093 | 低 | なおした（手に いれて いる・身を・だまって その場を はなれる。どれも 6年） |
| 10 | L187「たんじょうびは 7がつ なのか。」（〜なのか？ と よめる） | L187 ロールプレイ | 低 | **そのまま**（いちど なおしたが、ひづけは とくべつな よみ〈5がつ いつか〉と いう きまり〈tests/final-content-review〉が あるので もどした） |

ほかに みたが そのまま: 「1にちじゅう」（ぜんぶの ワールドで おなじ 書きかた）・「かんがえる灯台」（場所の 名前・W29/W40 で おなじ）・「ううん、いいです」（ほかの レッスンも おなじ）・L140「ふん」・L147「はな」（ことばの やくは ほかの ワールドと そろえて いるので 1つ だけ かえない）。

たしかめた こと: 声の 文（`allTtsJobs`）86,731 の ハッシュが まえと 同じ（`.tmp/ttshash76.ts`）。tsc 0・vitest **3,773/3,773**（677 ＋ 2,070 ＋ 474 ＋ 552・196 ファイル・`--pool=threads --maxWorkers=2 --shard=N/4`）。1回めは L187 と ロールプレイの 台本で 2つ おちた → 上の とおり なおした。tests/loop76.test.ts。

### つぎの ループの さいしょに する こと
- C: の あきが **4 GB いじょう** なら [AFTER-DISK.md](AFTER-DISK.md)（ループ 40〜76）。声を つくりなおせる ときは、`npx tsx .tmp/hom76.ts` の 先生の `say` の しらせ（数字＋ぽん・IPA・ハイフンの くぎり など）も いっしょに。
- まだ ディスクが いっぱいなら: クイズの つづきは L921 から（`npx tsx .tmp/dump29.ts 921 950`）。

## ループ 75（2026-12-18）— **なおした・まだ 本番に 出して いない（ループ 40〜74 の ぶんも）**

C: の あきは **4〜212 MB**。ビルド・ブラウザの QA・check:all・デプロイは **して いない**。QA の かわりに、ループ 74 の すすめどおり 読む こと だけで なく ほかの みかたも まぜた: ①**年に 1回の 力だめし**（content/yearly/stage-1〜5.json）の えらぶ 問題 **169 問 ぜんぶ**を 読んだ（`node .tmp/y75.mjs <stage>` → `.tmp/y75-N.txt`。音・文章・こたえが あうか・こたえが 2つ ないか）②**L891〜920 の クイズ**（`npx tsx .tmp/dump29.ts 891 920`。L1〜920 おわり）③「X の e を とって ＋ ion」「X の ce を t に かえて ＋ ist」などの **説明 95こを きかいで つづりに もどして たしかめた**（`node .tmp/how75.mjs` → ずれ 0。のこりの 40こ〈ant → ance・ble が bil など〉は 目で 見た）④年号の よみかたの 表（w31Phonics YEARS）。なおした ものは 1つ だけ（10 には ならなかった）。**本番（384c385）にも ある**。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **L911 の「でんき」（biography）が かなだけ**: 文の 問題「でんきは ある ひとの 一生の おはなしだよ。」・先生の 会話・場面「でんきの とびらの おくで」が、子どもには 電気（L905 でんきの あかり・L919 electricity＝でんき）と よめる。内容レビュー findings-31 の L911（1票）で のこって いた | world-31.json（L911 の 文・会話・場面・L915 ごろの topic） | 低〜中（5年） | なおした（「でんき」と かぎかっこ。5か所。ことばの いみ「でんき（ひとの 一生の おはなし）」は もともと わかる ので そのまま。伝記〈かんじ〉に する あんも あったが、ほかの ことばと おなじ かなに そろえた。声は 英語 だけ なので かわらない。tests/loop75.test.ts） |
| 2 | 力だめし: えらぶ 問題 169 問 | content/yearly | — | もんだい なし（ステージ 3〜5 の promptJa が からっぽ なのは 5年いじょう むけで わざと） |
| 3 | 「〜を とって ＋」の 説明 95こ・年号の 表 | w31〜w39Phonics | — | もんだい なし |
| 4 | 2001 の よみに twenty oh one（アメリカでも つかう）が ない | w31Phonics YEARS | 低 | そのまま（えらぶ ものに 入って いないので まちがいには ならない） |
| 5 | L8 の 先生の クイズ・おたからの おしらせ・ガチャの ずかん・声の のこり 3,210 文・WebKit の レッスン 1 の crash・デプロイの あとの アリーナの「つづきから」 | — | オーナーの 判断・低〜中 | そのまま（L8 は AFTER-DISK.md） |

たしかめた こと: tsc 0・vitest **3,750/3,750**（677 ＋ 2,070 ＋ 474 ＋ 529・195 ファイル。`--pool=threads --maxWorkers=2 --shard=N/4`。4/4 は 1回め Node の segfault〈合計 なし〉、もういちどで 48/48）。tests/loop75.test.ts は まえの 内容（107d581）で おちる。check:render は うごかして いない（日本語の 文字が かわった だけ）。

### つぎの ループの さいしょに する こと
- C: の あきが **4 GB いじょう** なら、あたらしい なおしより さきに [AFTER-DISK.md](AFTER-DISK.md)（ループ 40〜75）。
- まだ ディスクが いっぱいなら: クイズの つづきは L921 から（`npx tsx .tmp/dump29.ts 921 950`）。内容レビュー findings-NN.md の 1票の しらせで、子どもが よみまちがえる かなの ことば（でんき の ような おなじ おとの ことば）を さがす みかたが まだ のこって いる。

## ループ 74（2026-12-18）— **なおす もの なし・まだ 本番に 出して いない（ループ 40〜73 の ぶん）**

C: の あきは **7〜8 MB**。ビルド・ブラウザの QA・check:all・デプロイは **して いない**。QA の かわりに **L831〜890 の クイズを ぜんぶ 読んだ**（`npx tsx .tmp/dump29.ts 831 850`・`851 870`・`871 890`。L1〜890 おわり）。**60 レッスンで なおす ものは 0**（ループ 68 に つづいて 2回め）。コードも 内容も かえて いないので テストは うごかして いない。

| # | 気に なった ところ | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | おなじ ことばの やくが レッスンで すこし ちがう: share＝「わかちあう」（L841）／「わけあう・つたえあう」（L870）、beach＝「うみべ・ビーチ」（L847）／「うみべ・すなはま」（L854）、library＝「としょしつ・としょかん」（L846）／「としょしつ」（L869） | ことばの いみ | 低 | そのまま（どれも まちがいでは ない。その レッスンの おはなしに あわせた やく） |
| 2 | L878 で inventor＝「発明家」（かんじ）・invent＝「はつめいする」（かな）が ならぶ | ことばの いみ | 低 | そのまま（5年 くらい。どちらも よめる） |
| 3 | L8 の 先生の クイズ・おたからの おしらせ・ガチャの ずかん・声の のこり 3,210 文・WebKit の レッスン 1 の crash・デプロイの あとの アリーナの「つづきから」 | — | オーナーの 判断・低〜中 | そのまま（L8 は AFTER-DISK.md） |

### つぎの ループの さいしょに する こと
- C: の あきが **4 GB いじょう** なら、あたらしい なおしより さきに [AFTER-DISK.md](AFTER-DISK.md)（ループ 40〜73）。
- まだ ディスクが いっぱいなら: クイズの つづきは L891 から（`npx tsx .tmp/dump29.ts 891 910`）。ただし L831〜890 で 0 なので、読む ことの みいりは とても すくない。ほかの みかた（ループ 57〜60 の ような シミュレーション）を まぜる ほうが よい。

## ループ 73（2026-12-18）— **なおした・まだ 本番に 出して いない（ループ 40〜72 の ぶんも）**

C: の あきは **10〜14 MB**。ビルド・ブラウザの QA・check:all・デプロイは **して いない**。QA の かわりに **L791〜830 の クイズを ぜんぶ 読んだ**（`npx tsx .tmp/dump29.ts 791 810`・`811 830`。L1〜830 おわり）。なおした ものは 2つ（10 には ならなかった。どちらも ❌ の 解説 だけで 声は かわらない）。**本番（384c385）にも ある**。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **for／since の 問題の 解説**（L791〜809）が いつも「（for TEN YEARS）」を れいに して いて（for two hours の 問題でも）、「from は I've ～ の 文では つかわない」と 書いて いた（We've walked・Birimo has stayed・Toto has had の 文にも でる）。内容レビュー findings-27 の L807・L809（1票）で のこって いた | ❌ の 解説（w27Phonics forSinceWhy） | 低（5年 くらい） | なおした（れいは その 問題の ことば: for TWO HOURS・for a WEEK〈a は よわい まま〉。「from は「ずっと 〜して いる」の 文（I've・has ～ など）では つかわない」。tests/loop73.test.ts） |
| 2 | **L816・L820 の tofu の つづり**: まちがいの toufu が ならぶのに、解説は「ふ は hu では なく fu」だけで、toufu が まちがいの わけ（のばす おと）が なかった | ❌ の 解説（w28Phonics loanWhy） | 低 | なおした（「のばす おと（とう）は u を かかずに to と かく。」を 追加。futon などは そのまま） |
| 3 | L800 の because の いみの 問題に、since の やく「～から（ずっと）」が まちがいとして ならぶ（because は「～から」とも やす） | ことばの いみの 問題 | 低 | そのまま（「（ずっと）」で わかる。なかまの ことばに すると since の 問題にも ひびく） |
| 4 | L792 since＝「～から（ずっと）」・L829 since＝「～から ずっと」（かっこの ちがい だけ） | ことばの いみ | 低 | そのまま |
| 5 | L8 の 先生の クイズ（ループ 72 の 2）・おたからの おしらせ・ガチャの ずかん・声の のこり 3,210 文・WebKit の レッスン 1 の crash・デプロイの あとの アリーナの「つづきから」 | — | オーナーの 判断・低〜中 | そのまま（L8 は AFTER-DISK.md） |

たしかめた こと: tsc 0・vitest **3,748/3,748**（677 ＋ 2,070 ＋ 474 ＋ 527・194 ファイル。`--pool=threads --maxWorkers=2 --shard=N/4`）。tests/loop73.test.ts の 3つは まえの コード（49f67ff）の 解説では おちる（TEN YEARS・I've ～ の 文・toufu の わけ なし）。check:render は うごかして いない（解説の 文字が かわった だけ・あきが 10〜14 MB）。

### つぎの ループの さいしょに する こと
- C: の あきが **4 GB いじょう** なら、あたらしい なおしより さきに [AFTER-DISK.md](AFTER-DISK.md)（ループ 40〜73）。L8 の 先生の クイズも そのとき。
- まだ ディスクが いっぱいなら: クイズの つづきは L831 から（`npx tsx .tmp/dump29.ts 831 850`。L1〜830 は 読んだ。読 の 行は ながいので Grep `^(=|絵|文|令|音|意)` で のぞくと 読みやすい）。

## ループ 72（2026-12-18）— **なおした・まだ 本番に 出して いない（ループ 40〜71 の ぶんも）**

C: の あきは **7〜9 MB**。ビルド・ブラウザの QA・check:all・デプロイは **して いない**。QA の かわりに ①**L701〜790 の クイズを ぜんぶ 読んだ**（`npx tsx .tmp/dump29.ts 701 720` など 4回。L1〜790 おわり）②そこで 見つけた かたちを 機械で さがした: **ことばの いみの 問題で、正解と まちがいの やくが おなじ ぶぶん（・で くぎった 2もじ いじょう）を もつ ところ**（`.tmp/gloss72.ts`）→ L769 だけ → なおして 0 ③内容レビュー（`docs/final/review/findings-NN.md`）の [quiz] の しらせで、まだ 内容に のこって いる もの（`.tmp/find72.ts`）→ 14（ぜんぶ 1票。下の 2・3）。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **L769（ト書きを よもう）で enter＝「（ぶたいに）でる・はいる」、exit＝「（ぶたいから）さがる・でる」**。どちらも「でる」を もち、exit の いみの 問題で enter の やくが まちがいとして ならんで いた（findings-26 の L769 vocab[1]・vocab[2]。1票で のこって いた） | ことばの いみの 問題・単語の やく | 低〜中（L769 の 子・5年 くらい） | なおした（先生の 説明「ぶたいに でて くる」「ぶたいから さがる」に そろえて「（ぶたいに）でて くる」／「（ぶたいから）さがる」。tests/loop72.test.ts） |
| 2 | **L8（1年生）の 先生の クイズ「せんせいが てを 4かい たたくよ。パン×4。How many? three? それとも four?」— こたえを 先に いって いる**（findings-01 の 1票） | 先生の セグメント（say） | 低〜中（1年生の 8日め） | **ディスクが あいてから**（say を かえると この 1文の 本物の 声が なくなる。「クイズ！ せんせいが てを たたくよ。かぞえてね。」に して tts:generate ＋ 声の しらべ） |
| 3 | ③の のこり 12（L240 の「oy／ow」→ かなで・L246 の in five・L305 の B に yesterday・L370 の he cooks does・L662 scope の いみ・L1115 よほう など） | 先生の セグメント・単語の やく | 低 | そのまま（まちがいでは ない 言いかえ。先生の 文は 声も かわる） |
| 4 | L788 answer の 解説が「wr の w は よまない（wrist）。answer の w も だまって いる。」（answer には wr が ない） | 書く 問題の 解説 | 低 | そのまま（answer の w が だまる ことは 書いて ある） |
| 5 | おたからの おしらせが ほぼ まいにち 出る（ループ 58 の 5）・ガチャの ずかん（ループ 61 の 2）・声の のこり 3,210 文・WebKit の レッスン 1 の crash・デプロイの あとの アリーナの「つづきから」 | — | オーナーの 判断・低〜中 | そのまま |

たしかめた こと: tsc 0・vitest **3,745/3,745**（677 ＋ 2,070 ＋ 485 ＋ 513・193 ファイル。`--pool=threads --maxWorkers=2 --shard=N/4`。shard 2 で final-billing の「10分に 10回まで」が 1回 おちたが、ひとりで もういちど 31/31 OK〈時間に よる もの。こんかいの かえた ところと かんけい なし〉）。tests/loop72.test.ts の 2つは まえの 内容（554e1ad）で おちる。check:render は うごかして いない（あきが 7〜9 MB）。

### つぎの ループの さいしょに する こと
- C: の あきが **4 GB いじょう** なら、あたらしい なおしより さきに [AFTER-DISK.md](AFTER-DISK.md)（ループ 40〜72）。そのとき 上の 2（L8 の 先生の クイズ）も なおして 声を つくる。
- まだ ディスクが いっぱいなら: クイズの つづきは L791 から（`npx tsx .tmp/dump29.ts 791 810`。L1〜790 は 読んだ）。

## ループ 71（2026-12-18）— **なおした・まだ 本番に 出して いない（ループ 40〜70 の ぶんも）**

C: の あきは はじめ **14 MB**（とちゅうで vitest が ENOSPC で おちたので `.tmp` の ダンプ 12こ〈ids37・rp38-b〜g・read35-a/b・q33-1・ph30c・conv37-121。どれも 作りなおせる〉を けした。そのあとも 10〜16 MB）。ビルド・ブラウザの QA・check:all・デプロイは **して いない**。QA の かわりに ①**L646〜700 の クイズを ぜんぶ 読んだ**（`npx tsx .tmp/dump29.ts 646 660` など 3回。L1〜700 おわり）②そこで 見つけた かたちを 機械で さがした: **「A, so B.」と「B because A.」が おなじ 問題に ならぶ ところ**（`.tmp/so71.ts`）・**問題の 見出しと 解説で かっこが かさなる ところ**（`.tmp/paren71.ts`）。なおした ものは 3つ（10 には ならなかった）。**本番（384c385）にも ある**。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **L647（だから にげたんだ）で「かれは こわかった。だから にげたんだ。」の 問題に He ran away because he was scared. が まちがいとして 出て いた**。おなじ レッスンで 先生が 2つを 言って「Same story, two ways!」と おしえて いる（おなじ いみ）。check-647・mini-646-650 の テストでも ならんで いた | 文の 問題（choiceMeaning の なかまの ことば） | 中（L647 の 子・4年 くらい。先生の 説明を よく きいた 子ほど まちがえる） | なおした（英語・日本語の 組を 追加。①の しらべで ぜんぶの レッスンと テストで so／because の 組は この 1つ だけ → 0。問題の ハッシュで かわったのは L647・check-647（種 1・2）・mini-646-650（種 2）だけ） |
| 2 | **問題の 見出し・解説で かっこが おわりで かさなる**（「magnetism（じき（じしゃくの ちから））」「thought（かんがえた（think の すぎた かたち））」「🔊（ずつう（あたまが いたい））」など **113 か所**。見出しの「（（ねだんが）たかい）」は ループ 1 の なおしが とどいて いなかった） | クイズ・テストの 見出し（QuestionView）と ❌ の 解説（tidyNestedParens） | 低 | なおした（「（A（B））」→「（A・B）」。見出しにも ループ 1 の なおしを つかう。のこり 28 は「autograph（auto ＋ graph（かく））」の ような パーツの いみと 文の まんなかの かっこで、そのまま） |
| 3 | L678 などの starry の いみが「ほしの いっぱいの」（日本語が すこし へん） | 書く 問題の 見出し・解説・レッスンの コツ | 低 | なおした（「ほしが いっぱいの」） |
| 4 | L683 の「いもむしは さなぎに なるよ。」に A caterpillar becomes a butterfly. が まちがいとして 出る | 文の 問題 | 低 | そのまま（さなぎ／ちょう で えらべる） |
| 5 | L658 の board＝けいじばん・L694 の board＝あんないばん | ことばの いみ | 低 | そのまま（どちらも その レッスンの ばめんの いみ） |
| 6 | おたからの おしらせが ほぼ まいにち 出る（ループ 58 の 5）・ガチャの ずかん（ループ 61 の 2）・声の のこり 3,210 文・WebKit の レッスン 1 の crash・デプロイの あとの アリーナの「つづきから」 | — | オーナーの 判断・低〜中 | そのまま |

たしかめた こと: tsc 0・vitest **3,743/3,743**（672 ＋ 2,048 ＋ 486 ＋ 537・192 ファイル。`--pool=threads --maxWorkers=2 --shard=N/4`）。tests/loop71.test.ts の 3つ（so／because）は まえの コード（ccb4dde）で おちる。かっこの テストは あたらしい きまり。check:render は うごかして いない（見出しの 文字が かわった だけ・あきが 10〜16 MB）。

### つぎの ループの さいしょに する こと
- C: の あきが **4 GB いじょう** なら、あたらしい なおしより さきに [AFTER-DISK.md](AFTER-DISK.md)（ループ 40〜71）。
- まだ ディスクが いっぱいなら: クイズの つづきは L701 から（`npx tsx .tmp/dump29.ts 701 720`。L1〜700 は 読んだ。L646〜700 の 55 レッスンで なおす もの 2つ）。vitest は `--pool=threads` で ないと ENOSPC で おちる ことが ある。

## ループ 70（2026-12-18）— **なおした・まだ 本番に 出して いない（ループ 40〜69 の ぶんも）**

C: の あきは はじめ **1 MB**（`.tmp` の ふるい check:all ログ・ダンプ 11こ〈ループ 13〜37 の もの。作りなおせる〉を けして 4〜23 MB）。ビルド・ブラウザの QA・check:all・デプロイは **して いない**。QA の かわりに ①**L556〜645 の クイズを ぜんぶ 読んだ**（`npx tsx .tmp/dump29.ts 556 585` など 3回。L1〜645 おわり）②あたらしい みかた: **文の 問題で 正解と まちがいの 英文が おなじ 文の かたまり（2語 いじょう）を もつ ところ**（`.tmp/seg70.ts`）→ 38。ぜんぶ わざと くらべる 組（イントネーションの ↗↘・Yes, I was／Yes, I did など）。なおした ものは 1つ（10 には ならなかった）。**本番（384c385）にも ある**。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **L633（だれが かいたの？）で writer の いみを えらぶ 問題に「ちょしゃ・さくしゃ」（おなじ レッスンの author の いみ）が まちがいとして 出て いた**。正解の「さっか」と 子どもには おなじ いみ | ことばの いみの 問題（choiceMeaning の なかまの ことば） | 低〜中（L633 の 子・4年 くらい） | なおした（なかまの 組 さっか／さくしゃ／ちょしゃ を 追加。ぜんぶの レッスンで この 2つが ならぶ 問題は ここ だけ だった → 0〈`.tmp/writer70.ts`〉。ぜんぶの レッスンと テストの 問題の ハッシュを くらべて、かわったのは L633 と check-633 だけ〈`.tmp/hash70.ts`。サッカー の 問題は かわらない〉） |
| 2 | L611「わかりました。つたえておきます。」＝ Sure. I'll tell her.・L612「いいですよ。つたえておきます。」＝ No problem. I'll tell her.（いみは ほぼ おなじ） | 文の 問題 | 低 | そのまま（1,200 レッスンで 2つが おなじ 問題に ならぶ ところは 0〈②の しらべ〉） |
| 3 | L1170 などの「見て！ とまって！ こっちに きて！ いって！」（Go! を「いって！」と やく。ほかの 選択肢の「〜と いって！」と おなじ ことば） | うごきの 問題 | 低 | そのまま（L1 から 40 か所 おなじ やく。1年生から ならって いる きまった ことば） |
| 4 | L578「たべものに ありがとうを いいます。」に Thank you for the delicious food! が まちがいとして 出る | 文の 問題 | 低 | そのまま（delicious が ない ので えらべる。L512 と おなじ 考え） |
| 5 | L581 の Sit on the cushion. に 🛋️（ソファの 絵。ざぶとんの 絵文字は ない） | うごきの 問題 | 低 | そのまま（ことばで わかる） |
| 6 | おたからの おしらせが ほぼ まいにち 出る（ループ 58 の 5）・ガチャの ずかん（ループ 61 の 2）・声の のこり 3,210 文・WebKit の レッスン 1 の crash・デプロイの あとの アリーナの「つづきから」 | — | オーナーの 判断・低〜中 | そのまま |

たしかめた こと: tsc 0・vitest **3,736/3,736**（670 ＋ 2,051 ＋ 485 ＋ 530・191 ファイル。`--pool=threads --maxWorkers=2 --shard=N/4`）。tests/loop70.test.ts の 2つは まえの コード（a92dba9）で おちる。check:render は うごかして いない（かえたのは 選択肢の えらびかた だけ・あきが 15〜23 MB）。

### つぎの ループの さいしょに する こと
- C: の あきが **4 GB いじょう** なら、あたらしい なおしより さきに [AFTER-DISK.md](AFTER-DISK.md)（ループ 40〜70）。
- まだ ディスクが いっぱいなら: クイズの つづきは L646 から（`npx tsx .tmp/dump29.ts 646 675`。L1〜645 は 読んだ。L556〜645 の 90 レッスンで なおす もの 1つ）。「ことばの いみの 問題で、正解と おなじ いみの まちがい（おなじ レッスンの べつの ことばの いみ）」は 読む ほうが みつかる（L633 は 機械の しらべ〈ループ 68 の dup68〉では みつからなかった）。

## ループ 69（2026-12-18）— **なおした・まだ 本番に 出して いない（ループ 40〜68 の ぶんも）**

C: の あきは はかった とき 2〜17 MB。ビルド・ブラウザの QA・check:all・デプロイは **して いない**。QA の かわりに ①**L526〜555 の クイズを ぜんぶ 読んだ**（`npx tsx .tmp/dump29.ts 526 555`。L1〜555 おわり）②そこで 見つけた かたちを 機械で さがした: **ロールプレイで 2つ とも 正解の 答えの 組（11,610）が、1,200 レッスンの クイズで「正解」と「まちがい」として ならぶ ところ**（`.tmp/rp69.ts`。ファイルには 書かない）→ 19。なおした ものは 2つ（3つの 問題。10 には ならなかった）。**本番（384c385）にも ある**。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **L553（いそがなくて いいよ）の クイズで「いそがなくて いいよ。」の 問題に Take your time. が、「ゆっくりで いいよ。」の 問題に You don't have to hurry. が まちがいとして 出て いた**。おなじ レッスンの ロールプレイでは 2つ とも おなじ ばめんの 正解で、どちらを えらんでも まちがいとは いえない | 文の 問題（choiceMeaning の なかまの ことば） | 低〜中（L553 の 子・4年 くらい） | なおした（英語と 日本語の なかまの 組を 追加。ぜんぶの レッスンで この 2つが ならぶ 問題は この 2つ だけ だった → 0〈`.tmp/ttime69.ts`〉） |
| 2 | **L785 の「はやく よく なると いいね。」の 問題に Get well soon! が まちがいとして 出て いた**（おなじ レッスンで Get well soon! を「はやく よく なってね！」とも やくして いる） | 文の 問題 | 低〜中（L785 の 子・4〜5年） | なおした（英語と 日本語の なかまの 組を 追加） |
| 3 | ②の のこり 17（L433 Don't give up!／Keep going! You can do it!・L859 Hmm, give me a second.／That's a good question. Let me think.・L696 Yes, I have／No, I haven't・L1183 I think so／I don't think so など） | 文の 問題 | 低 | そのまま（いみが ちがうか、日本語に ある ことば〈できるよ・いい しつもん〉で えらべる。ロールプレイの「どちらでも よい 答え」と クイズの「やくに あう 文」は べつ） |
| 4 | L540 の「わたしたちの こだまは これまでで いちばん おおきい！」＝ Our echo is bigger than ever!（ちょくやくは「いままでより おおきい」） | 文の 問題 | 低 | そのまま（ほかの 選択肢に おなじ いみの 文は ない。授業の 字幕とも おなじ やく） |
| 5 | おたからの おしらせが ほぼ まいにち 出る（ループ 58 の 5）・ガチャの ずかん（ループ 61 の 2）・声の のこり 3,210 文・WebKit の レッスン 1 の crash・デプロイの あとの アリーナの「つづきから」 | — | オーナーの 判断・低〜中 | そのまま |

たしかめた こと: tsc 0・vitest **3,734/3,734**（670 ＋ 2,051 ＋ 485 ＋ 528・190 ファイル。`--pool=threads --maxWorkers=2 --shard=N/4`）。tests/loop69.test.ts の 4つ: L553 の 2つは まえの コード（48a3b00）で、L785 の 2つは L553 だけ なおした コード（cbfb850）で おちる。check:render は あきが 2〜4 MB に なったので うごかして いない（かえたのは 選択肢の えらびかた だけ）。

### つぎの ループの さいしょに する こと
- C: の あきが **4 GB いじょう** なら、あたらしい なおしより さきに [AFTER-DISK.md](AFTER-DISK.md)（ループ 40〜69）。
- まだ ディスクが いっぱいなら: クイズの つづきは L556 から（`npx tsx .tmp/dump29.ts 556 585`。L1〜555 は 読んだ）。ロールプレイの 答えの 組の しらべ（`.tmp/rp69.ts`）は おわった（のこり 17 は そのまま で よい）。

## ループ 68（2026-12-18）— **なおす もの なし・まだ 本番に 出して いない（ループ 40〜67 の ぶん）**

C: の あきは はかった とき 19〜20 MB。ビルド・ブラウザの QA・check:all・デプロイは **して いない**。QA の かわりに、①ループ 67 の のこりの みかた「**絵の 問題の まちがいの 絵が、まえ 30 レッスンの べつの 項目（うごき・文）で その ことばの 絵に なって いないか**」を ぜんぶの 絵の 問題 1,064 で 見た（`.tmp/act68.ts`）②**ぜんぶの 問題 10,400 で「選択肢が おなじ」「正解が 2つ ある（日本語→英語 1,449 問で、まちがいの 英文の いみが 問題の 日本語と おなじ・英語→いみ で、まちがいの いみが その ことばの べつの いみ）」**を 見た（`.tmp/dup68.ts`）③**L496〜525 の クイズを ぜんぶ 読んだ**（L1〜525 おわり）。**なおす ものは 0**（10 には ならなかった）。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | ①で 出た 6 組（L896 arm に 🤖・L903 letter に 🖌️・L148 music に 💃・L178 point に 🍔・L168 school に 🚶・L404 smell に 🍞） | — | — | そのまま（L903・L148・L168 は おなじ レッスンの ことば〈brush・dance・walk〉で くらべる 組。ほかは 正解の 絵には みえない） |
| 2 | ②で「選択肢が おなじ」「正解が 2つ」は **0**。いみが かさなる 選択肢 36（kitten こねこ／ねこ・breath いき／いきを する・umbrella かさ／かさ たて・L1052 glowing spot／ハダカイワシ（ひかる てんが ある 小さな 魚）など） | — | 低 | そのまま（ぜんぶ 正解は 1つで、きいて くらべる 組） |
| 3 | L521 の dinosaur に 🦴（fossil）・tooth に 🦖・L516 flower／field・L513 river と L510 valley が おなじ 🏞️ | — | 低 | そのまま（おなじ レッスンの ことば。🏞️ は おなじ 問題には ならばない） |
| 4 | L512 の「この 木は あの 木より たかい」に「That tree is shorter than this tree.」が まちがいとして 出る（いみは おなじ） | 文の 問題 | 低 | そのまま（日本語に あう 英文を えらぶ 問題で、taller／shorter を ききわける。がっこうの テストと おなじ 形） |
| 5 | おたからの おしらせが ほぼ まいにち 出る（ループ 58 の 5）・ガチャの ずかん（ループ 61 の 2）・声の のこり 3,210 文・WebKit の レッスン 1 の crash・デプロイの あとの アリーナの「つづきから」 | — | オーナーの 判断・低〜中 | そのまま |

たしかめた こと: src は かえて いない ので tsc・vitest・check:render は うごかして いない（ループ 67 の 3,730/3,730 の まま）。

### つぎの ループの さいしょに する こと
- C: の あきが **4 GB いじょう** なら、あたらしい なおしより さきに [AFTER-DISK.md](AFTER-DISK.md)（ループ 40〜67）。
- まだ ディスクが いっぱいなら: クイズの つづきは L526 から（`npx tsx .tmp/dump29.ts 526 540`。L1〜525 は 読んだ。L466〜525 の 60 レッスンで なおす もの 1つ）。機械で さがす みかたは ほぼ つきた（絵の グループ 14・うごきと 絵・選択肢の かさなり）。

## ループ 67（2026-12-18）— **なおした・まだ 本番に 出して いない（ループ 40〜66 の ぶんも）**

C: の あきは はかった とき 21〜23 MB。ビルド・ブラウザの QA・check:all・デプロイは **して いない**。QA の かわりに、①ループ 66 の つづきで **「いろ」「かず」「ばしょ」「しごと」の ことばの 絵の 問題 ぜんぶ（155こ）の まちがいの 絵**を 書き出して 見た（`.tmp/grp67.ts color|num|place|job`。これで 14 グループ ぜんぶ おわり）②**L466〜495 の クイズを ぜんぶ 読んだ**（L1〜495 おわり）。なおした ものは 1つ（2つの 問題。10 には ならなかった）。**本番（384c385）にも ある**。とどいた きろくが ある わけでは ない。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **L492・L495（うちゅう）の「ring（わ）」を きいて 絵を えらぶ 問題に 🪐（わの ある わくせい）が まちがいとして 出て いた**。この レッスンの ring は 土星の「わ」で、おなじ レッスンの うごきの 問題は「🪐 わを かいて。」と 🪐 を わの 絵に して いる | pictureClash | 低〜中（L492・L495 の 子・3年 くらい） | なおした（ring・rings の ときは 🪐 を 出さない。planet に 💍 は そのまま）。ぜんぶの レッスンで ring の 絵の 問題は この 2つ だけ |
| 2 | いろ・かず・ばしょ・しごとの 気に なる 組（L53 の green に 🚦・L80 の purple に 🌈・L87 の six に 🎲・L218 の hundred に 💴・L246 の thirty に ⏰・L299 の sea に 🐠・L389 の beach に 🐚・L202 の baker に 🌾・L619 の cook に 🔥） | — | — | そのまま（L80 の 🌈 の ほかは ぜんぶ おなじ レッスンの ことばで、くらべて おぼえる 組。🌈 は「むらさき」の 絵には みえにくい） |
| 3 | L492 の ring の ことばの 絵が 💍（ゆびわ）。いみは「わ」 | フラッシュカード | 低 | そのまま（わくせいの わの 絵文字は ない。ring は ふだんは ゆびわ なので まちがいでは ない） |
| 4 | おたからの おしらせが ほぼ まいにち 出る（ループ 58 の 5）・ガチャの ずかん（ループ 61 の 2）・声の のこり 3,210 文・WebKit の レッスン 1 の crash・デプロイの あとの アリーナの「つづきから」 | — | オーナーの 判断・低〜中 | そのまま |

たしかめた こと: tsc 0・vitest **3,730/3,730**（681 ＋ 2,055 ＋ 471 ＋ 523・189 ファイル。`--pool=threads --maxWorkers=2 --shard=N/4`）・check:render 描画 381,169・問題 0。tests/loop67.test.ts の 3つ ぜんぶ まえの コード（11616ad）で おちる（まえは L492・L495 の ring の 選択肢に 🪐 が あった）。

### つぎの ループの さいしょに する こと
- C: の あきが **4 GB いじょう** なら、あたらしい なおしより さきに [AFTER-DISK.md](AFTER-DISK.md)（ループ 40〜67）。
- まだ ディスクが いっぱいなら: クイズの つづきは L496 から（`npx tsx .tmp/dump29.ts 496 525`。L1〜495 は 読んだ）。絵の 問題の グループ しらべは ぜんぶ おわった（のこりの みかたは「うごきの 問題（令）の 絵」と「絵の 問題の 絵」が おなじ ことばで くいちがって いないか を くらべる こと。今回の 🪐 は それで 見つかった）。

## ループ 66（2026-12-18）— **なおした・まだ 本番に 出して いない（ループ 40〜65 の ぶんも）**

C: の あきは はかった とき 23〜27 MB。ビルド・ブラウザの QA・check:all・デプロイは **して いない**。QA の かわりに、①ループ 65 の つづきで **「からだ」「ふく」「がっこうの もの」「いえの もの」の ことばの 絵の 問題 ぜんぶ（177こ）の まちがいの 絵**を 書き出して 見た（`.tmp/grp66.ts body|clothes|school|house`）②**L436〜465 の クイズを ぜんぶ 読んだ**（もんだい なし。L1〜465 おわり）。なおした ものは 1つ（1つの 問題。10 には ならなかった）。**本番（384c385）にも ある**。とどいた きろくが ある わけでは ない。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **L924 の「notebook（ノート）」を きいて 絵を えらぶ 問題に 🗒️（メモちょう）が まちがいとして 出て いた**。ノートにも みえる | pictureClash | 低（L924 の 子・5年） | なおした（notebook・notepad の ときは 🗒️ を 出さない） |
| 2 | からだ・ふく・いえの ほかの 気に なる 組（L69 の cold に 🧣 🧥・L64 の hand に 🤗・L94 の body に 💪・L149 の textbook に 📝・L954 の shower に 🚰・L394 の glass に 🧃・L168 の school に 🚸） | — | — | そのまま（どれも おなじ レッスンの ことばで、くらべて おぼえる 組） |
| 3 | 56 の ことば（glue・eraser・towel・stamp・stapler など）の 絵が 🔊 | フラッシュカード | 低 | そのまま（run19 の きめごと「絵に できない 道具は 🔊＝音で おぼえる」。abstract なので 絵の 問題には 出ない。クイズの 選択肢に 🔊 だけの 絵は 0 と たしかめた） |
| 4 | おたからの おしらせが ほぼ まいにち 出る（ループ 58 の 5）・ガチャの ずかん（ループ 61 の 2）・声の のこり 3,210 文・WebKit の レッスン 1 の crash・デプロイの あとの アリーナの「つづきから」 | — | オーナーの 判断・低〜中 | そのまま |

たしかめた こと: tsc 0・vitest **3,727/3,727**（666 ＋ 2,043 ＋ 460 ＋ 558・188 ファイル。`--pool=threads --maxWorkers=2 --shard=N/4`）・check:render 描画 381,169・問題 0。tests/loop66.test.ts の 2つ ぜんぶ まえの コード（637e73b）で おちる。

### つぎの ループの さいしょに する こと
- C: の あきが **4 GB いじょう** なら、あたらしい なおしより さきに [AFTER-DISK.md](AFTER-DISK.md)（ループ 40〜66）。
- まだ ディスクが いっぱいなら: クイズの つづきは L466 から（`npx tsx .tmp/dump29.ts 466 495`。L1〜465 は 読んだ）。絵の 問題の グループ（`.tmp/grp65.ts`・`.tmp/grp66.ts`）は ぜんぶで 10 グループ 見おわった。のこりは いろ・かず・ばしょ（park・zoo など）・しごと。

## ループ 65（2026-12-18）— **なおした・まだ 本番に 出して いない（ループ 40〜64 の ぶんも）**

C: の あきは はかった とき 26〜48 MB。ビルド・ブラウザの QA・check:all・デプロイは **して いない**。QA の かわりに、①ループ 64 の つづきで **「てんき」「きもち」「のりもの」「どうぶつ」の ことばの 絵の 問題 ぜんぶ（154こ）の まちがいの 絵**を 書き出して 見た（`.tmp/grp65.ts weather|feel|ride|animal`）②**L406〜435 の クイズを ぜんぶ 読んだ**（もんだい なし。L1〜435 おわり）。なおした ものは 1つ（3つの 問題。10 には ならなかった）。**本番（384c385）にも ある**。とどいた きろくが ある わけでは ない。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **てんきの 絵の 問題に、正解にも みえる 絵が まちがいとして 出て いた**: L552「hot（あつい）」に 🍵（ゆげの 出る おちゃ）・L490「rain（あめ）」に 🌨️（くもから ふる）・L874「wind（かぜ）」に 🌫️（よこの せん） | pictureClash | 低〜中（3つの レッスンの 子） | なおした（hot に 🍵 ☕ 🥵 🍜、rain・rainy に 🌨 ⛈ ☔ 💧、wind・windy・breeze に 🌫 🌬 を 出さない） |
| 2 | L647 の cold に 😨・scared に 🥶（あおい かお どうし） | — | 低 | そのまま（おなじ レッスンで くらべる 組） |
| 3 | L273 の shark に 🐋・L432 の goal に 🧤・L408 の waiter に 🍽️ | — | 低 | そのまま（くらべて わかる・正解の 絵とは ちがう） |
| 4 | おたからの おしらせが ほぼ まいにち 出る（ループ 58 の 5）・ガチャの ずかん（ループ 61 の 2）・声の のこり 3,210 文・WebKit の レッスン 1 の crash・デプロイの あとの アリーナの「つづきから」 | — | オーナーの 判断・低〜中 | そのまま |

たしかめた こと: tsc 0・vitest **3,725/3,725**（679 ＋ 2,036 ＋ 478 ＋ 532・187 ファイル。`--pool=threads --maxWorkers=2 --shard=N/4`。ふつうの 形では ディスク・メモリが たりず 84 ファイルが 読みこみで おちた）・check:render 描画 381,169・問題 0。tests/loop65.test.ts の 4つ ぜんぶ まえの コード（10fffd7）で おちる。

### つぎの ループの さいしょに する こと
- C: の あきが **4 GB いじょう** なら、あたらしい なおしより さきに [AFTER-DISK.md](AFTER-DISK.md)（ループ 40〜65）。
- まだ ディスクが いっぱいなら: クイズの つづきは L436 から（`npx tsx .tmp/dump29.ts 436 465`。L1〜435 は 読んだ）。絵の 問題の グループ（`.tmp/grp65.ts`）は たべもの・しゅくだい・てんき・きもち・のりもの・どうぶつ まで 見た。のこりは からだ・ふく・がっこうの もの・いえの もの。

## ループ 64（2026-12-18）— **なおした・まだ 本番に 出して いない（ループ 40〜63 の ぶんも）**

C: の あきは はかった とき 117〜284 MB。ビルド・ブラウザの QA・check:all・デプロイは **して いない**。QA の かわりに、①**L346〜405 の クイズを ぜんぶ 読んだ**（L1〜405 おわり）②読んで 気に なった 2つ（L374 の homework に 📔・L404 の delicious に 🥐）から、**ぜんぶの レッスンの「たべもの・おいしい」と「しゅくだい・かみ」の 絵の 問題 39こ の まちがいの 絵**を 書き出して 見た（`.tmp/food64.ts`・`.tmp/hw64.ts`）。なおした ものは 1つ（5つの 問題。10 には ならなかった）。**本番（384c385）にも ある**。とどいた きろくが ある わけでは ない。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **「delicious」を きいて 絵を えらぶ 問題に、たべもの・のみものの 絵が まちがいとして 出て いた**: L404 🥐・L287 🥔・L822 🫓・L582 🍵。「おいしい」の 絵にも みえる。きまりの FOOD に クロワッサンなどが 入って いなかった | pictureClash | 低〜中（4つの レッスンの 子） | なおした（yummy・delicious・tasty の ときは 🥐 🥔 🫓 🥨 🥯 🧀 🧇 🥟 🍤 🍢 🍘 🍠 🍵 ☕ 🧃 🥤 も 出さない） |
| 2 | **L374 の「homework」の 絵の 問題に 📔（ノート）**。しゅくだいの ノートにも みえる | pictureClash | 低 | なおした（homework の ときは ほんと ノートの 絵を 出さない） |
| 3 | L39 の yummy に 🧂 🌶️ 🍋 | — | — | そのまま（あじの ことば sour・spicy・salty と くらべる レッスン） |
| 4 | L582・L585 の snack に 🍵・L611 の note に 📚 | — | 低 | そのまま（おやつ・メモには みえにくい） |
| 5 | おたからの おしらせが ほぼ まいにち 出る（ループ 58 の 5）・ガチャの ずかん（ループ 61 の 2）・声の のこり 3,210 文・WebKit の レッスン 1 の crash・デプロイの あとの アリーナの「つづきから」 | — | オーナーの 判断・低〜中 | そのまま |

たしかめた こと: tsc 0・vitest **3,721/3,721**（679 ＋ 2,036 ＋ 481 ＋ 525・186 ファイル）・check:render 描画 381,169・問題 0（描画が 1 へったのは 絵の 問題の えらびなおしの ため）。tests/loop64.test.ts の 7つの うち 6つは まえの コード（1245065）で おちる（のこり 1つは L39 の あじの くらべが そのままか を 見る もの）。

### つぎの ループの さいしょに する こと
- C: の あきが **4 GB いじょう** なら、あたらしい なおしより さきに [AFTER-DISK.md](AFTER-DISK.md)（ループ 40〜64）。
- まだ ディスクが いっぱいなら: クイズの つづきは L406 から（`npx tsx .tmp/dump29.ts 406 435`。L1〜405 は 読んだ）。ほかの ことばの グループ（のりもの・てんき・きもち）でも `.tmp/food64.ts` の ように まちがいの 絵を ぜんぶ 書き出すと はやい。

## ループ 63（2026-12-18）— **なおした・まだ 本番に 出して いない（ループ 40〜62 の ぶんも）**

C: の あきは はかった とき 374〜440 MB。ビルド・ブラウザの QA・check:all・デプロイは **して いない**。QA の かわりに、①**L301〜345 の クイズを ぜんぶ 読んだ** ②**まとめテストに 4回 おちて 5回めで ごうかく する 子**と、**おうちの方が その日の とちゅうで 1日の 上限を かえる 日**（2 → 2つ した あと 1 → 3 → なし → つぎの 日）を、ほんとうの サービスと うその DB で うごかした（`.tmp/sim63.test.ts`。テストの フォルダーに うつすと うごく）。なおした ものは 1つ だけ（10 には ならなかった）。**本番（384c385）にも ある**。とどいた きろくが ある わけでは ない。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **L336 の「gym」（たいいくかん）を きいて 絵を えらぶ 問題に、💪 が まちがいの 絵として 出て いた**。💪 は「ジム」に みえるので、えらんだ 子が まちがいに される | pictureClash | 低〜中（L336 の 子・2年 くらい） | なおした（gym・exercise・workout・training の ときは 💪 🏋 🤸 を 出さない）。ぜんぶの レッスンで gym・exercise の 絵の 問題は 2つ、💪 が 出て いたのは L336 だけ（`.tmp/gym63.ts`） |
| 2 | まとめテストに おちた 回: コイン 0・れんぞくは その日 1回 だけ +・5回めの ごうかくで 🪙20（1回めで ない ので 60 では ない）・もう 1回 ごうかくしても 0・つぎの レッスンが ひらく | progressService | — | もんだい なし |
| 3 | 1日の 上限: 2つ した あと 上限を 1 に さげる → あたらしい レッスンは できない・クリアずみの おさらいは できる。3 に あげる → できる。なし → できる。つぎの 日 → できる。おうちの方の ページは「3回・上限 2回」（さげた 日だけ。わかる ので そのまま） | dailyLimit | — | もんだい なし |
| 4 | 0てんの まとめテスト・ふくしゅうクエストでも その日は「べんきょうした 日」（アリーナは 6わり いじょう だけ） | progressService | 低 | そのまま（がんばって 0 の 子も いる。小1・2 で きびしく したくない） |
| 5 | おたからの おしらせが ほぼ まいにち 出る（ループ 58 の 5）・ガチャの ずかん（ループ 61 の 2）・声の のこり 3,210 文・WebKit の レッスン 1 の crash・デプロイの あとの アリーナの「つづきから」 | — | オーナーの 判断・低〜中 | そのまま |

たしかめた こと: tsc 0・vitest **3,714/3,714**（679 ＋ 2,036 ＋ 481 ＋ 518・185 ファイル）・check:render 描画 381,170・問題 0。tests/loop63.test.ts の 2つ めは まえの コード（371225a）で おちる（`.tmp/gym63.ts` で まえは 1つ 見つかり、いまは 0）。

### つぎの ループの さいしょに する こと
- C: の あきが **4 GB いじょう** なら、あたらしい なおしより さきに [AFTER-DISK.md](AFTER-DISK.md)（ループ 40〜63）。
- まだ ディスクが いっぱいなら: クイズの つづきは L346 から（`npx tsx .tmp/dump29.ts 346 375`。L1〜345 は 読んだ）。絵の 問題で 正解の ことばと にて みえる 絵（今回の 💪 の ような もの）は `src/lib/curriculum/pictureClash.ts` に 足す。

## ループ 62（2026-12-18）— **なおした・まだ 本番に 出して いない（ループ 40〜61 の ぶんも）**

C: の あきは はかった とき 16〜464 MB。ビルド・ブラウザの QA・check:all・デプロイは **して いない**。QA の かわりに、①**アリーナの コインの 1日の 上限**の コードを 読み、うその DB で ためした ②**L271〜300 の クイズを ぜんぶ 読んだ**（もんだいは 見つからなかった）③**力だめしを 何回も**（1年に 1回・おためしは 1回・同じ日に 2回 送った とき）と **LINE の 月の おしらせの 文**（連続の 日数は いまの 数・ことばの 数・リンク）の コードを 読んだ（もんだいは 見つからなかった）。なおした ものは 1つ だけ（10 には ならなかった）。**本番（384c385）にも ある**。とどいた きろくが ある わけでは ない。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **アリーナの「1にち 5かい まで 🪙15」に、6わりに とどかず コインが 0 だった 回も かぞえて いた**。むずかしくて 5回 まちがえた 子（1・2年・はじめて アリーナを する 子）は、そのあと 6わり いじょう できても 🪙3 しか もらえない。アリーナの 画面の ビリモは「1にち 5かい まで もらえる」と いって いる | progressService（submitTest） | 中（アリーナで つまずく 子・ことばと ちがう） | なおした（コインが もらえた 回 ＝ 6わり いじょうの 回 だけ かぞえる）。DB の 形は かえて いない。0.6 の 数も 1か所に まとめた（coins.ts は CURRICULUM_RULES.arenaCoinMinScore を 読む） |
| 2 | おためしの 端末（オフライン）の アリーナは 回数を かぞえず いつも 🪙15 | offline/tests | 低（おためしの コインは ひきつぎで ランキングに 入らない） | そのまま |
| 3 | おたからの おしらせが ほぼ まいにち 出る（ループ 58 の 5）・ガチャの ずかん（ループ 61 の 2）・声の のこり 3,210 文・WebKit の レッスン 1 の crash・デプロイの あとの アリーナの「つづきから」 | — | オーナーの 判断・低〜中 | そのまま |

たしかめた こと: tsc 0・vitest **3,712/3,712**（664 ＋ 2,018 ＋ 479 ＋ 551・184 ファイル）・check:render 描画 381,170・問題 0。tests/loop62.test.ts の 3つの うち 2つは まえの コード（91ccb03）で おちる（のこり 1つは、コインが もらえた 回が 5回 ある ときは いままで どおり 🪙3 か を 見る もの）。**ほんとうの DB では うごかして いない**（`score: { gte }` の count）。

### つぎの ループの さいしょに する こと
- C: の あきが **4 GB いじょう** なら、あたらしい なおしより さきに [AFTER-DISK.md](AFTER-DISK.md)（ループ 40〜62）。
- まだ ディスクが いっぱいなら: クイズの つづきは L301 から（`npx tsx .tmp/dump29.ts 301 330`。L1〜300 は 読んだ。L58 より あとは もんだい なし）。計算で まだ 見て いない もの: 1日の レッスンの 上限を おうちの方が かえた 日・まとめテストに 何回も おちる 子の コインと れんぞく。

## ループ 61（2026-12-18）— **なおした・まだ 本番に 出して いない（ループ 40〜60 の ぶんも）**

C: の あきは はかった とき 14〜20 MB。ビルド・ブラウザの QA・check:all・デプロイは **して いない**。QA の かわりに、①**ガチャを 何回も ひく 計算**（`.tmp/gacha61.ts`。100体・レア度ごとの 数・ひいた 回数ごとの あつまりかた）②**ランキングと おためし → 登録の コイン**の コードを 読み、うその DB で ためした ③**L236〜270 の クイズを ぜんぶ 読んだ**（もんだいは 見つからなかった）。なおした ものは 1つ だけ（10 には ならなかった）。**本番（384c385）にも ある**。とどいた きろくが ある わけでは ない。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **ランキングの「こんしゅうの コイン」に、おためしから ひきついだ コイン（TRIAL_CARRY_OVER）が 入る**。ながく おためしで あそんでから 登録した 子は、登録した 日から 1週間、おためしの あいだの コインが ぜんぶ「こんしゅう」に 入って、きょうだいより ずっと 上に なる。また、**おためしの 子を のぞく まえに 200人で 切って いた**（おためしの 端末が 200 より 多く コインを ためると、登録した 子が ぜんこくの ランキングから きえる） | progressService（getRanking） | 低〜中（おためしから はじめた 家族・人が ふえた とき） | なおした（ひきついだ コインは 入れない・200人で 切らずに、のぞいてから 50人）。DB の 形は かえて いない |
| 2 | ガチャの ずかん: コインは 1日 だいたい 100（ガチャ 1回）。計算では 1か月で 約 25体・1年で 約 85体。**レジェンド 6体は 1体 0.08% なので、ぜんぶ そろうのは 3,000回 いじょう**（何年も かかる）。そろった あとの 同じ モンスターには なにも つかない | GACHA_RULES | **オーナーの 判断**（子どもが あきるか・コインの つかいみち） | そのまま（はじめの 1か月は ほぼ 毎日 あたらしい 子が 出るので、いそがない） |
| 3 | ランキングの「こんしゅう」は 月曜からでは なく「さいごの 7日」 | ranking | 低 | そのまま（子どもには わからない） |
| 4 | おたからの おしらせが ほぼ まいにち 出る（ループ 58 の 5）・声の のこり 3,210 文・WebKit の レッスン 1 の crash・デプロイの あとの アリーナの「つづきから」 | — | オーナーの 判断・低〜中 | そのまま |

たしかめた こと: tsc 0・vitest **3,709/3,709**（664 ＋ 2,040 ＋ 480 ＋ 525・183 ファイル）・check:render 描画 381,170・問題 0。tests/loop61.test.ts の 4つの うち 2つは まえの コード（9d6cc14）で おちる（のこり 2つは、1週間より まえの コインを 入れない こと・おためしの 子 じぶんの 行が 見える こと。かえて いない ところが そのままか を 見る もの）。うその DB（`tests/helpers/fakePrisma.ts`）の groupBy に `_sum`・`orderBy`・`take` を 足した。**ほんとうの DB では うごかして いない**（`reason: { not: … }` の groupBy）。

### つぎの ループの さいしょに する こと
- C: の あきが **4 GB いじょう** なら、あたらしい なおしより さきに [AFTER-DISK.md](AFTER-DISK.md)（ループ 40〜61）。
- まだ ディスクが いっぱいなら: クイズの つづきは L271 から（`npx tsx .tmp/dump29.ts 271 300`。L1〜270 は 読んだ。L58 より あとは もんだい なし）。計算で まだ 見て いない もの: 年に 1回の 力だめし を 何回も・アリーナの コインの 1日の 上限・LINE の 月の おしらせの 文。

## ループ 60（2026-12-18）— **なおした・まだ 本番に 出して いない（ループ 40〜59 の ぶんも）**

C: の あきは はかった とき 16〜22 MB。ビルド・ブラウザの QA・check:all・デプロイは **して いない**。QA の かわりに、①**アリーナの 79 コース × 4つの モード × 3つの seed の 出題を ぜんぶ 作って 数え**（`.tmp/sim60.test.ts`・`.tmp/pool60.ts`）②**L357・L397・L797・L1047・L1196 の 子**を ほんとうの サービスと うその DB で 6日 すすめ（ステージ 1→2・かなの さかい L400・3年→5年の さかい L800・ステージ 4→5・さいごの ボス）、そのあと 8日 アリーナだけ して、おうちの方の ページ・月の レポート・ビリモの ことばを 見た ③シールちょう・ガチャ・としょかん・力だめし・1日の 回数の コードを 読んだ。なおした ものは 3つ だけ（10 には ならなかった）。3つ とも **本番（384c385）にも ある**。とどいた きろくが ある わけでは ない。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **アリーナの「ひっき」（3年 いじょう）の 12もんの うち、書く もんだいは 1つ くらい**（数えると 6.5%。のこりは めいれい・フォニックス・絵を えらぶ もんだい）。**「リスニング」も 4つに 1つは きく もんだいで ない**（文の いみを えらぶ もんだい）。範囲の ぜんぶの 項目から えらび、モードに あう 形が ない 項目は ふつうの 形に もどして いた ため | questions（buildTestQuestions） | 中（ボスを たおした 子 みんな・ボタンの なまえと 中みが ちがう） | なおした（モードに あう 項目から えらぶ。「ひっき」は 半分 いじょう 書く もんだい・3・4年は ことば 1つ だけ）。ミックス・はつおん・まとめ・ボス・復習の 出題は 1つも かわって いない（ぜんぶの 出題の ハッシュが おなじ） |
| 2 | ボスを たおすと アリーナが ひらくのに、けっかの 画面に 出ない（L30 で はじめて ひらく 子は きづかない） | TestRunner | 低〜中 | なおした（「🏟️ あたらしい ふくしゅうアリーナも ひらいた！」。はじめて たおした ときだけ） |
| 3 | シールちょうの ワールド27 に、シールの ない L801〜810 の ますが ずっと「まだ」で のこる（数は 30/30） | stickers | 低（5年に なった 子） | なおした（ますは L800 まで・数も 20） |
| 4 | とちゅうで やめた「リスニング」「ひっき」の アリーナを、デプロイの あとで「つづきから」 → 問題の 形が かわって 採点が ずれる ことが ある（1回だけ・コインが へるだけ） | — | 低 | そのまま（デプロイの ときだけ） |
| 5 | おたからの おしらせが ほぼ まいにち 出る（ループ 58 の 5）・声の のこり 3,210 文・WebKit の レッスン 1 の crash | — | オーナーの 判断・低〜中 | そのまま |

たしかめた こと: tsc 0・vitest **3,705/3,705**（182 ファイル）・check:render 描画 381,170・問題 0・データの 確認（モードの きまりを きびしく した）OK。tests/loop60.test.tsx の 6つの うち 4つは まえの コード（e755daa）で おちる（のこり 2つは、記憶が かわっても おなじ 問題で 採点する こと・ミックスと はつおんが そのままか を 見る もの）。計算で 見た ステージの かわりめ・L400・L800・L1200 の あとの ことば（ビリモ・おうちの方・月の レポート・ワークブックの リンク）に もんだいは 見つからなかった。**ほんとうの ブラウザでは 見て いない**（「ひっき」の 書く もんだいが 6つ つづく ときの スマホの キーボード）。

### つぎの ループの さいしょに する こと
- C: の あきが **4 GB いじょう** なら、あたらしい なおしより さきに [AFTER-DISK.md](AFTER-DISK.md)（ループ 40〜60）。
- まだ ディスクが いっぱいなら: クイズの つづきは L236 から（`npx tsx .tmp/dump29.ts 236 270`）。計算で まだ 見て いない もの: ガチャを 何回も（コインの ふえかたと 図鑑）・ランキング・おためしの 子が 5日より ながく つづける とき。

## ループ 59（2026-12-18）— **なおした・まだ 本番に 出して いない（ループ 40〜58 の ぶんも）**

C: の あきは はかった とき 1〜25 MB。ビルド・ブラウザの QA・check:all・デプロイは **して いない**。QA の かわりに、**おためし 5日 → 登録 → ひきつぎの 子（小1）と、1日おきに する きょうだい（小6）の 12/10〜4/5** を、ほんとうの サービスの コードと うその DB で うごかし（`.tmp/sim59.test.ts`。テストの フォルダーに うつすと うごく）、おうちの方の ページ・月の レポート・ビリモの ことばを 見た。なおした ものは 3つ だけ（10 には ならなかった）。3つ とも **本番（384c385）にも ある**。とどいた きろくが ある わけでは ない。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **クリアずみの レッスンの「おさらい」だけの 日が「学習した日」に 入らない**。41日 れんぞくの 子に「この1週間はレッスンがありませんでした。…再開してみましょう」・学習した日 0日（おなじ カードに「連続 41日」「最終学習 今日」） | progressService・parentService・monthlyDeliveryService・weeklyDigest・monthlyReport・WeeklyPanel | 中（おさらいを する 子の おうちの方） | なおした（その日は「復習」と 出て、日数に 入る。月の レポートも） |
| 2 | **おためしから ひきついだ 単語に また 正解すると、「今週 +○こ」に もう 1回 はいる**（まえの ループから のこって いた もの。計算では 登録した 日が +12。ただしくは +6） | learnedWords・progressService | 低〜中（おためしから はじめた 家族 みんな） | なおした（ならった レッスンの 日に かぞえる。DB の 形は かえて いない） |
| 3 | 100日 れんぞくの 子でも、月の 1・2日の レポートは「少しずつ前に進んでいます」 | monthlyReport | 低 | なおした（「よいスタートです！」） |
| 4 | おたからの おしらせが ほぼ まいにち 出る。その あいだ、マップの ビリモは きょうの レッスンを いわない（この 計算でも、見た 21日の うち 20日） | treasureAlert・companion | **オーナーの 判断**（ループ 58 の 5） | そのまま |
| 5 | 声の のこり 3,210 文・WebKit の レッスン 1 の crash | — | 低〜中 | そのまま |

たしかめた こと: tsc 0・vitest **3,699/3,699**（181 ファイル）・check:render 描画 381,170・問題 0。tests/loop59.test.tsx の 8つの うち 6つは まえの コード（36bff7e）で おちる（のこり 2つは、かえて いない ところが そのままか を 見る もの）。4月の 学年の かわりめ（小1 → 小2・小6 は 小6 の まま）と ビリモの かなの ことばに もんだいは 見つからなかった。**ほんとうの DB では うごかして いない**（1 は `itemResponse` を `createdAt` で まとめて 読む あたらしい 問いあわせ）。

### つぎの ループの さいしょに する こと
- C: の あきが **4 GB いじょう** なら、あたらしい なおしより さきに [AFTER-DISK.md](AFTER-DISK.md)（ループ 40〜59）。
- まだ ディスクが いっぱいなら: クイズの つづきは L236 から（このループでは 読んで いない）。計算で まだ 見て いない もの: L400 の かなモードの さかい・ステージの かわりめ（L201・L401）・アリーナ。

## ループ 58（2026-12-18）— **なおした・まだ 本番に 出して いない（ループ 40〜57 の ぶんも）**

C: の あきは はかった とき 3〜9 MB。ビルド・ブラウザの QA・check:all・デプロイは **して いない**。QA の かわりに、**6人の 子（ぜんぶ 正解・95%・75%・週 3日・まとめて 4つ・お正月に 8日 やすむ）の 45日（12/19〜2/1。年を こえる）を 計算で つくり**（`.tmp/sim58.ts`）、おうちの方の ページ・月の レポート・ビリモの ことばを 見た。なおした ものは 4つ だけ（10 には ならなかった）。1〜4 は **本番（384c385）にも ある**。とどいた きろくが ある わけでは ない。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **月の はじめに、まいにち して いる 子の 今月の レポートが「この月はレッスンがありませんでした。…再開してみましょう」**（13日 れんぞくの 子の 1月1日） | monthlyReport | 中（1月1日に おうちの方が 見る） | なおした（1〜7日は「新しい月が始まりました。この月のレッスンは、これからです」） |
| 2 | **まいにち して いても、10日に なる までは「少しずつ前に進んでいます」**。おなじ ページの「この1週間」は「ほぼ毎日、すばらしい」。12/19 に はじめた 子の 12月（13日 ぜんぶ）も「よいペース」どまり | monthlyReport | 低〜中（はじめの 1か月の おうちの方 みんな） | なおした（学習できた 日の うちの 割合も 見る。週と おなじ めやす） |
| 3 | いちど おちた 復習クエストにも、ビリモが「一発クリアで30コイン」（もう 5コイン） | companion・api/map | 低〜中（よく まちがえる 子） | なおした（「もう一度ちょうせんビリ！」。マップを ひらくとき、復習クエストが ある ときだけ DB を 1回 よけいに 読む） |
| 4 | 登録した ばかりの お子さまに「レッスン 0回（先週と同じ）」 | WeeklyPanel | 低 | なおした |
| 5 | **おたからの おしらせが 18日め から まいにち 出る**（計算: ぜんぶ やる 子で 45日の うち 35日、いつも「あとで」の 子で 40日）。「だいぶ わすれた（55% 未満）レッスンが あれば かならず」の きまりの ため。ループ 52 の「だいたい 10日に 6日」は、はじめの ころ だけの 話だった | treasureAlert | **オーナーの 判断**（復習の 回数と コインが かわる） | そのまま（おすすめ: きのう 出した 日は「かならず」に しない） |
| 6 | ひきついだ 単語が「今週」に もう 1回 はいる・声の のこり 3,210 文・WebKit の レッスン 1 の crash | — | 低〜中 | そのまま |

たしかめた こと: tsc 0・vitest **3,691/3,691**（180 ファイル）・check:render 描画 381,170・問題 0。tests/loop58.test.tsx の 8つの うち 7つは まえの コード（70d3a0c）で おちる（のこり 1つは、かえて いない ところが そのままか を 見る もの。7つの うち 1つは 関数が ない ため）。計算は クイズと テストだけで、はつおん・かいわ・ほんとうの DB は 入れて いない。5 の 計算は ぜんぶ 正解した ときの もの。

### つぎの ループの さいしょに する こと
- C: の あきが **4 GB いじょう** なら、あたらしい なおしより さきに [AFTER-DISK.md](AFTER-DISK.md)（ループ 40〜58）。
- まだ ディスクが いっぱいなら: 計算で 見て いない ところ（きょうだい 2人・小1 の かなモード・おためし からの ひきつぎ・4月の 学年の かわりめ）を おなじ やり方で。クイズの つづきは L236 から（`npx tsx .tmp/dump29.ts 236 270`）。

## ループ 57（2026-12-18）— **なおした・まだ 本番に 出して いない（ループ 40〜56 の ぶんも）**

C: の あきは はかった とき 2〜10 MB。ビルド・ブラウザの QA・check:all・デプロイは **して いない**。QA の かわりに、①ループ 56 の 変更を 読みなおし（もんだいは 見つからなかった）②**L131〜235 の クイズを ぜんぶ 読み**（もんだいは 見つからなかった）③**「30日 ぜんぶ 正解した 子」を 計算で つくり**、おうちの方の ページと 月の レポートに なにが 出るかを 見た。見つけて なおした ものは 3つ だけ（10 には ならなかった）。1〜3 は **本番（384c385）にも ある**。とどいた きろくが ある わけでは ない。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **30日 ぜんぶ 正解した 子でも、おうちの方の「伸ばしたい力」と 月の レポートの「にがて」に かならず「フォニックス」が 出て、「まだ伸びしろです」と いう**。点が、まだ 問題に 出て いない 項目（L1〜30 の フォニックスは 127 の うち 51）を 0 と かぞえ、日が たつと さがる ため | mastery → parentService・monthlyReport | 中（はじめの 1か月の おうちの方 みんな） | なおした（1回は きかれた 項目の 正答率が 90% より ひくい 力だけ。なければ 出さない） |
| 2 | 6つの力の 数字（れい: フォニックス 30%）が なぜ ひくいか、どこにも 書いて いない | pdf・SkillsPanel | 低〜中 | なおした（「まだクイズに出ていないことばは 0% として数えるため、全問正解でも低めに出ます」）。**数字の 計算は かえて いない** |
| 3 | 子どもの ステータスの「7 / 1200 ステージ」。ほかの 画面では「ステージ」は 1〜5 の 大きな くぎり | StatusBoard | 低 | なおした（「レッスン」） |
| 4 | 子どもの ステータスの ビリモと 赤い ゲージは、いまも いちばん ひくい 点の 力を えらぶ（1 と おなじ わけで「フォニックスを きたえよう」が つづく） | dashboard/page | 低 | そのまま（子どもの 画面は かえない、という 12/16 の きめごとの ため） |
| 5 | Lesson 30 を おえると「学校の英語: 小1 の内容まで修了」（L60 で 小2 …）。L1〜200 を 1年生と する めやすと ちがって 見える。カリキュラムの 表の とおりで、テストも ある | stages | オーナーの 判断 | そのまま |
| 6 | ひきついだ 単語が「今週」に もう 1回 はいる・声の のこり 3,210 文・WebKit の レッスン 1 の crash | — | 低〜中 | そのまま |

たしかめた こと: tsc 0・vitest **3,683/3,683**（179 ファイル）・check:render 描画 381,170・問題 0。月の レポートの PDF を 1まい 作って 目で 見た（1ページに おさまる）。tests/loop57.test.tsx の 5つは まえの コード（102a43f）で ぜんぶ おちる（はじめの 3つは あたらしい 関数が ない ため。数の ちがいで おちた わけでは ない）。「30日 ぜんぶ 正解」の 計算は クイズと テストだけで、はつおん・かいわの きろくは 入れて いない。

### つぎの ループの さいしょに する こと
- C: の あきが **4 GB いじょう** なら、あたらしい なおしより さきに [AFTER-DISK.md](AFTER-DISK.md)（ループ 40〜57）。
- まだ ディスクが いっぱいなら: クイズの つづき **L236 から** 読む（`npx tsx .tmp/dump29.ts 236 270`。L1〜235 は 読んだ）。ほかに、1 の ように「ある 子の 1か月」を 計算で つくって 画面の ことばを 見る やり方は、コードを 読むだけでは 見つからない ものが 見つかった。

## ループ 56（2026-12-18）— **なおした・まだ 本番に 出して いない（ループ 40〜55 の ぶんも）**

C: の あきは 3〜8 MB。ビルド・ブラウザの QA・check:all・デプロイは **して いない**。QA の かわりに、①ループ 53〜55 の 変更を 読みなおし（もんだいは 見つからなかった）②**L54〜130 の クイズの 問題を ぜんぶ 読み**（もんだいは 7 だけ）③ガイド・おしらせ・おうちの方の ページ・解約・まとめ・としょかん・マップ・ランキングの 文が ほんとうの うごきと あって いるかを 見た。見つけた ものは これで ぜんぶ（10 には ならなかった）。1〜8 は **本番（384c385）にも ある**（4 は 課金を はじめるまで 困らない）。とどいた きろくが ある わけでは ない。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **LINE が まだ 設定されて いない（連携の ボタンも 出ない）のに、おうちの方の ページが「LINE と連携すると、毎月はじめに自動で届きます」と いう**（2か所） | WeeklyPanel・SettingsPanels | 中（おうちの方 みんな） | なおした（設定される までは「準備中。お子さまのカードから開けます」） |
| 2 | **7日 れんぞくから、マップの ビリモが まいにち おなじ ことばだけ**（きょうの レッスンを いわない） | companion | 低〜中（まいにち する 子） | なおした（「8にち れんぞくビリ！…きょうは Lesson 9 を たんけん」） |
| 3 | きょうの まとめを もういちど みると、1回めの「🪙 +5」が また 出る（コインは 1回だけ） | RecapPlayer | 低〜中 | なおした（「もう もらったよ」） |
| 4 | プランが 読めない ときに「料金はかかっていません」と 出る（課金を はじめた あと、はらって いる 方にも） | BillingPanel | 低（いまは 課金 オフ） | なおした（「読み込めませんでした」・もう一度） |
| 5 | おしらせが、画面に ない ことば「翌日テスト」。はじめての 家族に「画面がパワーアップ！」 | announcements.json | 低 | なおした（「復習クエスト」・コツを いちばん 上に・ふるい ものを けした） |
| 6 | 「この1週間」で、復習クエストや テストだけの 日が「●」と「—」 | WeeklyPanel | 低 | なおした（「テスト」） |
| 7 | L58: costume を きいて えらぶ 絵に 🧙（まじょ）が ならぶ | pictureClash | 低 | なおした |
| 8 | 家族の ための メモ（FAMILY-TRIAL）: 「無料ではじめる」を おす と 書いて あるが、はじめの 画面の ボタンは「おうちの方：とうろく」。レッスンの 時間も アプリ（25〜30分）と ちがう | FAMILY-TRIAL.md | 中（さいしょの 1回） | なおした |
| 9 | ひきついだ 単語が「今週」に もう 1回 はいる・声の のこり 3,210 文・WebKit の レッスン 1 の crash | — | 低〜中 | そのまま |

たしかめた こと: tsc 0・vitest **3,678/3,678**（178 ファイル）・check:render 描画 381,170・問題 0。tests/loop56.test.tsx の 8つは まえの コード（dd5a1df）で ぜんぶ おちる（3 は 関数が、4 は テスト用の しるしが ない ため。まちがった 文が 出て おちた わけでは ない）。**「テスト」の 文字が せまい スマホで 1行に 入るかは 見て いない**。

### つぎの ループの さいしょに する こと
- C: の あきが **4 GB いじょう** なら、あたらしい なおしより さきに [AFTER-DISK.md](AFTER-DISK.md)（ループ 40〜56）。
- まだ ディスクが いっぱいなら: クイズの つづき **L131 から** 読む（`npx tsx .tmp/dump29.ts 131 200`。L1〜130 は 読んだ）。

## ループ 55（2026-12-18）— **なおした・まだ 本番に 出して いない（ループ 40〜54 の ぶんも）**

C: の あきは 9〜16 MB。ビルド・ブラウザの QA・check:all・デプロイは **して いない**。QA の かわりに、アリーナ・としょかん・シール・ガチャ・月の レポート（PDF）・力だめし・ランキング・設定・おうちの方の コードを「はじめの 1か月の 子」「2回め」「おそい 電波」の 目で 読みなおした。見つけた ものは これで ぜんぶ（10 には ならなかった）。1〜6 は **本番（384c385）にも ある**。とどいた きろくが ある わけでは ない。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **はじめの 1か月、アリーナの 画面に ひらきかたが 出ない**。🔒 が 79こ ならび「1かい 🪙… もらえるビリ！」だけ。ひらきかたの カードは「アリーナが 0こ」の ときだけで、それは おこらない | arena/page → ArenaList | 中（はじめの 1か月の 子 みんな） | なおした（「Lesson 30 の ボスを たおすと…」・🔒 の カードにも） |
| 2 | 月の レポート（PDF）: まえの 月の ぶんを ひらいても「今月のレッスン」「来月の 予定」。PDF に 入って いない ワークブックを「同封の」 | report/pdf | 低〜中 | なおした（「11月のレッスン」「これからの 予定」） |
| 3 | ガチャ: ダブった モンスターにも ビリモが「あたらしい なかまビリ！」 | gacha・companion | 低 | なおした（「また あえたビリ！」） |
| 4 | チャンツの まねっこを とちゅうで とめて やりなおすと、まえの 回の おわりが「きみの ばん」を けす・まえの 点が 出る | ChantView | 低〜中 | なおした |
| 5 | おはなしを もう 1回 はじめた あとに、まえの 回の けっかが おくれて 出る | StoryView | 低 | なおした |
| 6 | シールちょう: 読みこみ中も 電波が わるい ときも「あつめた シール：0まい」 | stickers | 低〜中 | なおした（「ひらいているよ…」・「もういちど」） |
| 7 | ひきついだ 単語が「今週」に もう 1回 はいる・声の のこり 3,210 文・WebKit の レッスン 1 の crash | — | 低〜中 | そのまま |

たしかめた こと: tsc 0・vitest **3,670/3,670**（177 ファイル）・check:render 描画 381,171・問題 0。tests/loop55.test.tsx は 7つ。2・4・5・6 の テスト 4つは まえの コード（298fe8b）で おちる。**1・3 の テストは まえの コードで おちる ことを たしかめて いない**（部品・関数が あたらしい ため）。6 の テストは コードの 文字を 見る だけで、画面は うごかして いない。

### つぎの ループの さいしょに する こと
- C: の あきが **4 GB いじょう** なら、あたらしい なおしより さきに [AFTER-DISK.md](AFTER-DISK.md)（ループ 40〜55）。

## ループ 54（2026-12-18）— **なおした・まだ 本番に 出して いない（ループ 40〜53 の ぶんも）**

C: の あきは 1〜19 MB。ビルド・ブラウザの QA・check:all・デプロイは **して いない**。QA の かわりに、レッスン・テスト・マップ・おうちの方・週と 月の まとめ・ガチャ・アリーナ・ステータス・としょかん・シールの コードを「クリアずみの 子」と「はじめの 1か月の 子」の 目で 読みなおした。見つけた ものは これで ぜんぶ（10 には ならなかった）。1〜6 は まえから ある もんだいで、**本番にも ある**。とどいた きろくが ある わけでは ない。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **はじめの 1か月、コインが たりない 子に「アリーナで かせごう！」**。アリーナは L30 の ボスまで 🔒 なので、いっても なにも できない | api/gacha | 中（はじめの 1か月に 会う） | なおした（「レッスンや ふくしゅうクエストで あつめよう！」） |
| 2 | おなじく ステータスの「わすれかけモンスター」と ビリモの ことばが、ひらいて いない アリーナに さそう | dashboard・companion | 低〜中 | なおした（L30 までは「まえの レッスンを もういちど」） |
| 3 | **クリアずみの レッスンを もういちど やると「クリア！ 🪙 +0」だけ**。L5 などでは、もう ごうかくした「まとめテストへ」が いちばん 大きい ボタン | LessonPlayer・progressService | 中 | なおした（「おさらい できたね！」・つぎの レッスンへ） |
| 4 | ごうかくずみの まとめ・ボスを もういちど → もう クリアした レッスンを「🔓 ひらいた！」「へ すすむ ▶」 | submitTest | 低〜中 | なおした |
| 5 | おうちの方の「合格したテスト」（週・月の レポート）: おたからクエストは なんど 合格しても 1つと 数える | weeklyDigest・monthlyReport | 低〜中 | なおした（日ごとに 1つ） |
| 6 | 月の レポート: テストや 復習だけの 月に「レッスンがありませんでした。…再開してみましょう」（週の ほうは ループ 50 で なおした） | monthlyReport | 低 | なおした |
| 7 | ひきついだ 単語が「今週」に もう 1回 はいる・声の のこり 3,210 文・WebKit の レッスン 1 の crash | — | 低〜中 | そのまま |

たしかめた こと: tsc 0・vitest **3,663/3,663**（176 ファイル）・check:render 描画 381,171・問題 0。tests/loop54.test.tsx の 7つは まえの コード（75dcd3b）で ぜんぶ おちる（5 の テストは あたらしい 関数が ない ために おちた。数の ちがいで おちた わけでは ない）。**ステータスの 画面の 文（2）は ブラウザでも テストでも 見て いない**。
かいわの 台本 L650〜L1200 は、きかいで うたがわしい かたち（Yes/No の ずれ・「Me too!」・しつもんの あと など）を 出して、出た ものの 一部を 読んだ: もんだいは 見つからなかった。ぜんぶを 読んだ わけでは ない。

### つぎの ループの さいしょに する こと
- C: の あきが **4 GB いじょう** なら、あたらしい なおしより さきに [AFTER-DISK.md](AFTER-DISK.md)（ループ 40〜54 の 確認と デプロイを 1つに まとめた 手順）。

## ループ 53（2026-12-18）— **なおした・まだ 本番に 出して いない（ループ 40〜52 の ぶんも）**

C: の あきは 3〜12 MB。ビルド・ブラウザの QA・check:all・デプロイは **して いない**。QA の かわりに、**まだ 出して いない 変更（384c385 から a1a51a7 まで・src の ぜんぶ）を 読みなおした**（ループ 51・52 の 変更も。「まだ 読みなおして いない」ところは もう ない）。それと 力だめしの 画面（YearlyView）。見つけた もんだいは 1〜4 だけ（10 には ならなかった）。1 は **ループ 51 で わたしが 入れた もの**。とどいた きろくが ある わけでは ない。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **レッスンの 書きとり: 日本語の キーボードを かえられない 子は「つぎ」が 出ず、2つめの ことば・文へ すすめない**（ステップを とばす ことは できた） | LessonSteps（ループ 51 の 3） | 中 | なおした（しらせと いっしょに「つぎ」。きろくは しない） |
| 2 | **テスト・れんしゅうの 書く もんだい: おなじ 子は その もんだいで とまり、テストを おわれない** | QuestionView | 中 | なおした（しらせの 下に「かえられない ときは こたえないで つぎへ ▶」。こたえは 空 ＝ まちがい） |
| 3 | レッスンの 書きとり: ❌・🟡 の まま Enter や「さいてん」を おすたびに「まちがい」の きろくが ふえる（ループ 51 で なおしたのは ⭕ だけ） | LessonSteps | 中 | なおした（書きなおすまで 1回だけ） |
| 4 | あした ひらく ふくしゅうクエストの ページを じかに ひらくと、1日の 回数を つかいきって いても・つぎが まとめテストでも「つぎの レッスンに すすめるよ」（ループ 52 の 8） | progression・progressService | 低 | なおした |
| 5 | ひきついだ 単語が「今週」に もう 1回 はいる・声の のこり 3,210 文・WebKit の レッスン 1 の crash | — | 低〜中 | そのまま |

たしかめた こと: tsc 0・vitest **3,656/3,656**（175 ファイル）・check:render 描画 381,171・問題 0。あたらしい 道具 `tests/helpers/miniRender.ts` で、ほんものの 部品の ボタン・入力らん・Enter を テストから おせる（useEffect は うごかない・ブラウザの かわりには ならない）。1〜4 の テストは **まえの コード（a1a51a7）で おちる ことも たしかめた**。ループ 51 の「かいわで 日本語を おくっても 回数が へらない」も これで おして たしかめた。

### つぎの ループの さいしょに する こと
- ループ 52〜40 の「さいしょに する こと」（下）を そのまま（C: の あきが **4 GB いじょう** の とき）。
- ブラウザで: 5・6年の ボスの 書く もんだいに「いぬ」→「こたえる」→ しらせと「こたえないで つぎへ」→ 390px で キーボードに かくれない か → つぎの もんだい → 結果の 解説に 正解と 🔊。
- ディスクが まだ いっぱいなら、miniRender で ループ 40〜52 の「コードを 読んで なおした だけ」の ものを おして たしかめるのが やくに たつ。

## ループ 52（2026-12-18）— **なおした・まだ 本番に 出して いない（ループ 40〜51 の ぶんも）**

C: の あきは はかった とき 0〜18 MB（テストの とちゅうで 0 MB に なった）。ビルド・ブラウザの QA・check:all・デプロイは **して いない**。QA の かわりに、ループ 51 で「まだ 読めて いない」と した 声と マイクの コード（tts.ts・ttsAudio.ts・away.ts・useTeacherPlayer.ts・SpeakCheck.tsx・recognition.ts）の ぜんぶと、マップ・おたから・1日の 回数の コードを 読んだ。見つけた ものは これで ぜんぶ（10 には ならなかった）。どれも まえから ある もんだい。とどいた きろくが ある わけでは ない。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **おうちの方の「1日の 回数」を つかいきった 子の マップに「きょうの クエスト … しゅっぱつ！」が 出て、おすと「きょうは ここまで」**。ビリモも「きょうは Lesson ○ を たんけん する」と さそう（ループ 51 の 7 も ここ） | api/map・map/page.tsx・companion・WorldMap | 中（回数を きめた 家だけ・まいにち） | なおした（「あしたまで まってね 🌙」。ふくしゅうクエスト・まとめテストは いままで どおり できる） |
| 2 | おたからの おしらせを マップを ひらく たびに 60% で きめなおすので、ほぼ かならず 出る（ループ 51 の 8） | treasureAlert・progressService | 低〜中 | なおした（子どもと 日で きまる。だいたい 10日に 6日。いそぎの ときは いつも 出る → **ループ 58 で 計算: 18日め からは いそぎが いつも あり、まいにち 出る**） |
| 3 | iPhone: さいしょに 画面に さわった とき（指を おいた とき）に 声の じゅんびを「できた」と おもい、つぎの 声が とめられる **おそれ** | ttsAudio | わからない（きまりから 考えた。iPhone では まだ ためして いない） | なおした（指を はなした あと〈click〉に もういちど。音は けした まま） |
| 4 | クリアした おたからを べつの タブから もういちど だすと、2ばいの コインが また 入る | submitTest | 低 | なおした（1回だけ） |
| 5 | としょかん: ブラウザの 声が 1.2秒より おそく はじまると、ことばの ハイライトが 2つ いっしょに すすむ | speakTracked | 低 | なおした |
| 6 | マップと かいわの なめらかな スクロールが「うごきを へらす」設定を 見て いない（ループ 51 の 9） | motion.ts（あたらしい） | 低 | なおした |
| 7 | 道具: `tts:generate -- --dry-run` が「L1〜L0 まで」と だけ 出る（としょかん・かいわの ぶんを 入れた 数） | scripts/tts-generate.ts | 低 | なおした（授業・ことば だけの 数も 出す: **1200（L1〜L1200）**） |
| 8 | あした ひらく ふくしゅうクエストの ページを じかに ひらくと、1日の 回数を つかいきって いても「つぎの レッスンに すすめるよ」 | progression.ts の canTakeGateTest | 低（マップからは ひらけない） | **まだ** |
| 9 | ひきついだ 単語が「今週」に もう 1回 はいる・声の のこり 3,210 文・WebKit の レッスン 1 の crash | — | 低〜中 | そのまま |

たしかめた こと: tsc 0・vitest **3,649/3,649**（174 ファイル）・check:render 描画 381,171・問題 0。tests/loop52.test.tsx は 1（API・ことば）・2・3（にせの `<audio>`）・4・5・6 の きまり。**1 の マップの カード（map/page.tsx）と 3 の ほんとうの iPhone は たしかめて いない**。ループ 51 の 変更の 読みなおしは して いない。

### つぎの ループの さいしょに する こと
- ループ 51〜40 の「さいしょに する こと」（下）を そのまま（C: の あきが **4 GB いじょう** の とき）。
- ブラウザで: おうちの方で「1回まで」→ レッスンを 1つ クリア → マップの カードが「あしたまで まってね」・ビリモが「ここまで」・🌙 を おしても「すすめるよ」と いわない → 回数を もどす → 「しゅっぱつ！」。
- WebKit: マップ → レッスン →「はじめる」→ さいしょの 声が mp3（ブラウザの 声に かわらない）。
- scripts/e2e-smoke.ts の おたからは「5回 ためす」が きかなく なった（おなじ 日は おなじ）。30日 あとなので いそぎに なる はずだが、出なければ ここを 見る。
- まだの もの: ループ 51 の 変更の 読みなおし。

## ループ 51（2026-12-18）— **なおした・まだ 本番に 出して いない（ループ 40〜50 の ぶんも）**

C: の あきは はかった とき 1〜8 MB（いちばん 少ない とき 1 MB）。ビルド・ブラウザの QA・check:all・デプロイは **して いない**。QA の かわりに、ループ 49 の のこりと ループ 50 の 変更（4 の ほかは もんだいなし）・WorldMap.tsx と LessonSteps.tsx の ぜんぶ・レッスンの プレイヤーと ゲーム・かいわ・テスト・アリーナ・力だめし・シール・登録まわりの コードを 読んだ。見つけた ものは これで ぜんぶ（10 には ならなかった）。どれも まえから ある もんだい（4 は ループ 50 で「いえたよ！」だけ 点が ついて 目だった）。とどいた きろくが ある わけでは ない。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **1年に 1回の 力だめし: キーボードが 日本語の まま 書くと、しらせが なく 0点**（書く・話すの 書きこみ） | WritingTaskView・SpeakingTask | 中 | なおした（その場で かえかたを 出す） |
| 2 | **かいわ: 日本語や 全角の 英語を おくると、だまって いた のと おなじ あつかいで 1回ぶん つかう** | ConversationStep | 中 | なおした（全角は 半角に する。日本語は いちど しらせて、おなじ ものを もういちど おくると すすむ） |
| 3 | **レッスンの 書きとり: 日本語の まま さいてん → 書く ちからの「まちがい」の きろくに なる**。「ざんねん：ざんねん！」と 2回 出る | LessonSteps | 中 | なおした（しらせる だけで きろく しない） |
| 4 | **アリーナの はつおん: マイクで いえた 点が、おうちの方の「発音」に はいらない**（はいるのは「いえたよ！」の 0.6 だけ） | submitTest・pronunciation | 中 | なおした（これからの ぶん だけ。だめだった ぶんは 0 で はいるので、下がる ことも ある） |
| 5 | レッスンの 書きとり: ⭕ の あとも Enter を おすたびに「正解」の きろくが ふえる | LessonSteps | 低〜中 | なおした |
| 6 | マップに もどった とき、コインや 名前が かわって いる だけで 画面が かってに うごく | map/page.tsx | 低 | なおした |
| 7 | 復習が「あした」の とき「きょうは つぎの レッスンに すすめるよ」と 出る。おうちの方の「1日の 回数」を つかいきって いても おなじ | WorldMap | 低〜中 | **まだ**（マップの API に「きょうは おわり」が ない） |
| 8 | おたからの おしらせは マップを ひらくたびに 60% で きめなおすので、ほぼ かならず 出る | treasure | 低 | **まだ** |
| 9 | マップと かいわの なめらかな スクロールが「うごきを へらす」設定を 見て いない | WorldMap・ConversationStep | 低 | **まだ** |
| 10 | ひきついだ 単語が「今週」に もう 1回 はいる・声の のこり 3,210 文・WebKit の レッスン 1 の crash | — | 低〜中 | そのまま |

たしかめた こと: tsc 0・vitest **3,639/3,639**（173 ファイル）・check:render 描画 381,171・問題 0。tests/loop51.test.tsx は 1 の「書く」の しらせ・2 の きまり（L401〜1200 の 1ターンめ・全角と 半角で おなじ 返事）・4 だけ。**3・5・6 と、1 の「話す」と、2 の 画面は コードを 読んで なおした だけ**。tests/e2e-check.test.tsx は ソースの 変数の 名前（res → got）を 見て いた 1行を あわせた（見て いる 内容は おなじ）。

### つぎの ループの さいしょに する こと
- ループ 50〜40 の「さいしょに する こと」（下）を そのまま（C: の あきが **4 GB いじょう** の とき）。
- ブラウザで（3年いじょうの レッスン）: 書きとりに「いぬ」→ さいてん → しらせ だけで DB に きろくが ない → 英語に なおすと きえる → ⭕ → Enter を 3回 → きろくは 1つ。
- かいわ:「いぬが すき」→ しらせ・ターンは へらない → もういちど おくる → すすむ。390px で しらせが キーボードに かくれない か。力だめしの 書く・話すでも しらせ。
- マップを 下まで うごかす → べつの タブで コインを ふやす → もどる → 画面が うごかない。
- まだ 読めて いない ところ: tts.ts・ttsAudio.ts・away.ts・useTeacherPlayer.ts・SpeakCheck.tsx・recognition.ts。

## ループ 50（2026-12-18）— **なおした・まだ 本番に 出して いない（ループ 40〜49 の ぶんも）**

C: の あきは はかった とき 8〜15 MB。ビルド・ブラウザの QA・check:all・デプロイは **して いない**。QA の かわりに、まちがえた 問題の れんしゅう・テストの 画面・アリーナ・マップの おしらせ・週の まとめ・おうちの方・としょかん・管理・料金・ログインの コードを 読んだ。ループ 49 の 変更は、採点（localGrader）は ぜんぶ 読みなおして もんだいなし、**ほかの ファイルは はじめの ほうしか 見て いない**。WorldMap.tsx の ぜんぶと LessonSteps.tsx の 前半も ちゃんとは 読めて いない。見つけた ものは これで ぜんぶ（10 には ならなかった）。どれも まえから ある もんだい。とどいた きろくが ある わけでは ない。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **5・6年: まとめ・ボスで「.」や 大文字を わすれて × に なった 子が、「まちがえた 問題の れんしゅう」で おなじ ものを 書くと「⭕ せいかい！」**。つぎの ボスで また × に なる | WrongPractice | 中〜高 | なおした（テストと おなじ きびしさ。なにが おしいかも いう） |
| 2 | **3〜6年の「えいごで どれ？」を まちがえた とき、正解の 英語を きけない**。解説は「もういちど きいて、まねして いってみよう！」と いうのに 🔊 も 声も ない（レッスンの クイズ・テストの 結果・れんしゅう） | speechAfterAnswer（あたらしい） | 中 | なおした |
| 3 | **アリーナの はつおん: マイクなしの「いえたよ！」が、マイクで いえた のと おなじに「おぼえた たんご」に はいる**（レッスンの「いえたよ！」は まえから かぞえない） | QuestionView・submitTest | 中 | なおした（これからの ぶん だけ。まえの きろくは さわらないので 数は へらない） |
| 4 | マイクを ゆるして いない とき、アリーナの はつおんは 問題ごとに まず「いってみる」を おして だめに ならないと「いえたよ！」が 出ない | SpeakButton | 低〜中 | なおした（2問めから はじめから 出る。「いってみる」は のこる） |
| 5 | おたからの おしらせを 出した まま つぎの 日に なると のこり、おすと「もう きえちゃった」 | map/page.tsx | 低 | なおした |
| 6 | おうちの方の「この1週間」: テストだけ した 週（ボスに なんども ちょうせん など）に「レッスンがありませんでした。…再開してみましょう」 | weeklyDigest | 低〜中 | なおした（とりくんだ 日数を いう） |
| 7 | ひきついだ 単語が「今週」に もう 1回 はいる（ループ 47 の 5） | learnedWords | 低 | **まだ**（ひきついだ 日が DB に ない） |
| 8 | 声の のこり 3,210 文・WebKit の レッスン 1 の crash | — | 中 | そのまま |

たしかめた こと: tsc 0・vitest **3,633/3,633**（172 ファイル）・check:render 描画 381,171・問題 0。1・2・3・6 の きまりは tests/loop50.test.ts（1 は 5・6年の まとめ・ボスの 書く 問題で、2 は L401 からの まとめ・ボスで、どちらも 出題 1とおり（seed 1つ）ずつ）。まえの コードで おちるかは うごかして いない。**4・5 と、1・2 の 画面と 声は コードを 読んで なおした だけ**。

### つぎの ループの さいしょに する こと
- ループ 49〜40 の「さいしょに する こと」（下）を そのまま（C: の あきが **4 GB いじょう** の とき）。
- ブラウザで: 5・6年の ボスで「.」を ぬく → れんしゅうで また ぬく → ❌ と「文の終わり」の ことば →「.」を つけて ⭕。「えいごで どれ？」を まちがえる → 正解の 文の 声の リクエストと、結果の 🔊。
- マイクを ことわった ブラウザで アリーナの はつおん: 2問めから「いえたよ！」が すぐ 出る・さいごまで いける。確認用 DB で その きろくが `speak_self`。
- まだ 読めて いない ところ: ループ 49 の 採点 いがいの 変更・WorldMap.tsx・LessonSteps.tsx の 前半。

## ループ 49（2026-12-18）— **なおした・まだ 本番に 出して いない（ループ 40〜48 の ぶんも）**

C: の あきは はかった とき 4〜13 MB。ビルド・ブラウザの QA・check:all・デプロイは **して いない**。QA の かわりに、ループ 48 の 変更を 読みなおし（もんだいは 見つからなかった）、書く もんだいの 採点を お手本 11,271 この ぜんぶで きかいで しらべ、おうちの方の ページ・としょかん・オフライン・ご意見・力だめしの コードを 読んだ。見つけた ものは これで ぜんぶ（10 には ならなかった）。どれも まえから ある もんだいで、**本番にも ある**。おうちの方や お子さまから とどいた きろくが ある わけでは ない。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **書く もんだいで、キーボードの べつの しるしを つかうと ただしい こたえが ×**。アポストロフィの ´ ′ ʼ ‛（お手本 1,274 この ぜんぶで ×）・ハイフンの − ‐ – — など（83 この ぜんぶ）・目に 見えない もじ。iPhone の ふつうの ’ は まえから ○ | localGrader | 中〜高（どの 端末で おきるかは わからない） | なおした |
| 2 | 5・6年の 書く もんだい: 「lunch box」に「.」を つけると ×。声では わからない 書きかた（okay と OK・e-mail・good-bye・200 と two hundred・: や -）も × に なる ことが ある | localGrader | 中 | なおした（ちがう 数・ぬけた ことば・「.」わすれは いままで どおり ○ に しない） |
| 3 | 「I am happy」（「.」わすれ）や「lunchbox」に「つづりが ちがう」と つたえる | localGrader | 低〜中 | なおした（「.」や あけ方の ことを いう） |
| 4 | **レッスンの 書きとり: サーバーが ことわると（合い言葉の 期限ぎれ・こみあい）、ただしい こたえでも「❌ ざんねん」で、まちがいの きろくに なる** | LessonSteps | 中 | なおした（端末で 採点する） |
| 5 | **おうちの方の「編集」: 名前だけ なおしても、お子さまが じぶんの 端末で かえた キャラクターが もとに もどる** ことが ある。べつの 端末で かえた「1日の 回数」も 古い まま 見える | ChildCard | 中 | なおした |
| 6 | ご意見・英語の まちがいの レポート・力だめし: ちょうど 長さの さかいめに 絵文字が あると、はんぶんに きれて DB に 入らない おそれ | cleanText・cleanMessage・yearlyService・contracts | 低（めったに ない） | なおした |
| 7 | ステータスの 画面が、かくれて いる あいだも 30秒ごとに サーバーへ 読みに いく（ループ 47 の 6） | dashboard/page.tsx | 低 | なおした（もどったら すぐ 読む） |
| 8 | ひきついだ 単語が「今週」に もう 1回 はいる（ループ 47 の 5） | learnedWords | 低 | **まだ**（ひきついだ 日が DB に ない） |
| 9 | 声の のこり 3,210 文・WebKit の レッスン 1 の crash | — | 中 | そのまま |

たしかめた こと: tsc 0・vitest **3,625/3,625**（171 ファイル）・check:render 描画 381,171・問題 0。1・2・3・6 は tests/loop49.test.ts（5・6年の 書く こたえ ぜんぶで）。1 と 2 の「lunch box.」は まえの コードで × に なる ことを さきに はかった。**4・5・7 の 画面の うごきは コードを 読んで なおした だけ**。

### つぎの ループの さいしょに する こと
- ループ 48〜40 の「さいしょに する こと」（下）を そのまま（C: の あきが **4 GB いじょう** の とき）。
- ブラウザで: おうちの方の ページを ひらいた まま、べつの 画面で お子さまの キャラクターを かえる → もどって「編集」→ 名前だけ かえて 保存 → キャラクターが そのまま。ステータスを かくして もどす → 数が あたらしく なる。
- 5・6年の ボスの 書く もんだいで「.」を つけた こたえ（lunch box.）→ ○ と「いらないよ」の ことば。

## ループ 48（2026-12-18）— **なおした・まだ 本番に 出して いない（ループ 40〜47 の ぶんも）**

C: の あきは はかった とき 11〜15 MB。ビルド・ブラウザの QA・check:all・デプロイは **して いない**。QA の かわりに、ループ 47 の 変更を 読みなおし（もんだいは 見つからなかった）、力だめし・きょうの まとめ・毎月の LINE と PDF・LINE の ログイン・合い言葉・ご意見・そうじの cron・1〜4年の あそび（カード・うごこう）・設定の 画面の コードを 読んだ。見つけた ものは これで ぜんぶ（10 には ならなかった）。どれも まえから ある もんだい。3・4・6 は **LINE の 送信が まだ 未設定なので、いまの 本番では おきない**（設定した あとに おきる）。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **よわい 電波で「きょうの まとめ」の 声が ほとんど 出ない**。1行を さいだい 4秒ほどで とめるので、mp3 が とどく まえに きれ、ブラウザの 声に かわる（6〜10秒）まえに つぎの 行へ いく。ほかの 画面と ちがって、つぎの 声を さきに とって いなかった | RecapPlayer | 高 | なおした（つぎの 3つを さきに とる・ブラウザの 声で 読みおわるまで まつ） |
| 2 | まとめの コイン: サーバーには とどいたが きろく できなかった とき（DB が いっしゅん とまった など）、「もういちど みる」でも 二度と おくらない | RecapPlayer | 中 | なおした |
| 3 | **LINE の 毎月の レポートが 2通 とどく・とまる おそれ**: LINE が うけつけたのに 返事だけ とどかないと「しっぱい」に なり、つぎの 日の cron が もう 1通 おくる。返事を まつ 上限も なく、1人で ぜんいんの 時間を つかいきれる | pushMessage | 中 | なおした（10秒まで・おなじ key で すぐ 1回だけ 送り直す） |
| 4 | 1/2 に 登録した 家に、1/3 に「12月: レッスン 0回」の レポートが とどく | deliverToParent | 中 | なおした（おためしの 12月の きろくを ひきついだ子には 送る） |
| 5 | 学習レポートの PDF: 英語の ことばが 行の おわりで 2つに わかれる（sand / wich） | wrapLines | 低〜中（おうちの方が 見る） | なおした |
| 6 | 「今月のPDFを今すぐ送る」: 10分 たっても、ページを 読みなおすまで おせない | LineMonthlyPanel | 低 | なおした |
| 7 | ループ 47 の 5・6（ひきついだ 単語の「今週」・ステータスの 30秒ごとの 読みこみ） | — | 低 | **まだ** |
| 8 | 声の のこり 3,210 文・WebKit の レッスン 1 の crash | — | 中 | そのまま |

たしかめた こと: tsc 0・vitest **3,599/3,599**（170 ファイル）・check:render 描画 381,171・問題 0。tests/loop48.test.ts の うち 3・4・5 の テストは まえの コードで おちる ことも たしかめた。1 は 1,200 レッスンの ぜんぶの 行で まつ 時間が たりる ことだけ テスト。**1 の ほんとうの 声・2・6 の うごきは コードを 読んで なおした だけ**。LINE は にせもの。

### つぎの ループの さいしょに する こと
- ループ 47〜40 の「さいしょに する こと」（下）を そのまま（C: の あきが **4 GB いじょう** の とき）。
- ブラウザで（よわい 電波の まね・3G）: /recap/1 を さいごまで → ことばの 声が 出る・声が かさならない・とちゅうで とめて すぐ とまる。
- 学習レポートの PDF を 1つ 作って 絵に して 見る（「忘れかけの ことば」の 行）。

## ループ 47（2026-12-18）— **なおした・まだ 本番に 出して いない（ループ 40〜46 の ぶんも）**

C: の あきは 17〜29 MB。ビルド・ブラウザの QA・check:all・デプロイは **して いない**。QA の かわりに、ループ 46 の 変更を 読みなおし（もんだいは 見つからなかった）、おうちの方の ページの 数・ランキング・おためしの ひきつぎ・週と 月の まとめ・ガチャ・だれが やるかの 画面・アリーナ・シール・ステータスの コードを 読んだ。見つけた ものは これで ぜんぶ（10 には ならなかった）。どれも まえから ある もんだいで、**本番にも ある**。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **「おぼえた たんご」が へる**（オーナーの きめごと「へらない」に 反する）。おためしから ひきついだ 単語で「いえたよ」（マイクの 認識が つかえない 端末の ボタン）を おすと、つぎに クイズで 正解する まで 数から きえる | learnedWords・loadLearnedWords | 高 | なおした（「いえたよ」だけの 単語は いままで どおり かぞえない） |
| 2 | ランキング: おなじ 数の きょうだいが 🥇 と 🥈 に わかれる | getRanking | 中 | なおした（1・1・3） |
| 3 | おためしの きろくを ひきつぐ とき、子どもが もう きょう べんきょうして いると、**とっくに とぎれた おためしの れんぞくが「いま」の れんぞくに なる** | planDeviceTrialMerge | 中 | なおした（いちばん長い 記録には のこる） |
| 4 | ながい おためしの ひきつぎ: 単語などの 記憶を 1つずつ 書くので、20秒の 時間ぎれに なって なんど やっても ひきつげない おそれ | trialCarryService | 中（コードから 考えた。おきた きろくは ない） | なおした（まとめて 1回） |
| 5 | ひきついだ 単語は、ひきついだ あとに クイズで 正解した 日に「+○ こ（今週）」へ もう 1回 はいる（ぜんぶの 数は ただしい） | learnedWords | 低 | **まだ**（ひきついだ 日が DB に ない） |
| 6 | ステータスの 画面を ひらいた まま かくして おいても、30秒ごとに サーバーへ 読みに いく | dashboard/page.tsx | 低 | **まだ** |
| 7 | 声の のこり 3,210 文・WebKit の レッスン 1 の crash | — | 中 | そのまま |

たしかめた こと: tsc 0・vitest **3,589/3,589**（169 ファイル）・check:render 描画 381,171・問題 0。1〜4 は tests/loop47.test.ts（まえの コードでは 4つ とも おちる ことも たしかめた）。DB は にせもの（ほんとうの Postgres では まだ）。

### つぎの ループの さいしょに する こと
- ループ 46〜40 の「さいしょに する こと」（下）を そのまま（C: の あきが **4 GB いじょう** の とき）。
- 確認用 DB（5544）で: おためしで レッスンを いくつか → 登録 → ひきつぎ → おうちの方の「おぼえた たんご」→「いえたよ」を おす → 数が へらない こと。ランキングの「かぞく」で おなじ 日数の 2人が 🥇 2つ。

## ループ 46（2026-12-18）— **なおした・まだ 本番に 出して いない（ループ 40〜45 の ぶんも）**

C: の あきは 24〜32 MB。ビルド・ブラウザの QA・check:all・デプロイは **して いない**。QA の かわりに、ループ 45 の 変更を 読みなおし（もんだいは 見つからなかった）、きろくを うけとる サーバーの きまり・だれの きろくかを きめる ところ・おたからの おしらせ・テストの おくりなおしの コードを 読んだ。見つけた ものは これで ぜんぶ（10 には ならなかった）。どれも まえから ある もんだいで、**本番にも ある**。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **書く こたえが 1つでも 200もじを こえると（キーを おしっぱなし など）、レッスンの きろくが ぜんぶ ことわられ、なんど おくっても クリアに ならない**。テストは こたえが ぜんぶ きえる | lessons/complete・tests/submit・grade/written | 高（めったに ない） | なおした（入力らんは 200もじまで。こえて とどいても 切って うけとる） |
| 2 | **DB が いっしゅん とまると、ログインした 子に Lesson 1 からの マップ・コイン 0 を「せいこう」として かえす形**。レッスンの さいごなら「まえの レッスンを クリアすると ひらくよ」で きろくが 入らない。エラーの ログにも のこらない | auth/index.ts（resolveLearner）を つかう API ぜんぶ | 高（どのくらい おきるかは わからない） | なおした（「でんぱが とどかない」の 画面・「もういちど おくる」に なる。ログにも のこる） |
| 3 | 2 と おなじ とき、5・6年の 画面が きょうだいの いちばん 小さい 子に あわせて かなに なる | kana-mode | 中 | なおした |
| 4 | **おたからの おしらせ: ちょうせんして 8わりに とどかなかった あと、その日 マップを ひらく たびに また 出る**。「あとで」を おしても とまらない | dismissTreasureAlert | 中〜高（子どもが すぐ 気づく） | なおした（「あとで」で その日は おわり） |
| 5 | テストの さいごで サーバーが ことわると（合い言葉の 期限ぎれ など）、「つづきから」の こたえが きえる | TestRunner | 中 | なおした（さいてん できた ときだけ けす） |
| 6 | サーバーが こみあって いる（429）・時間ぎれ（408）の とき、「もういちど おくる」が 出ない | LessonPlayer・TestRunner | 低 | なおした |
| 7 | 声の のこり 3,210 文・WebKit の レッスン 1 の crash | — | 中 | そのまま |

たしかめた こと: tsc 0・vitest **3,582/3,582**（168 ファイル）・check:render 描画 381,171・問題 0。1〜4 と 6 の きまりは tests/loop46.test.ts（まえの コードでは おちる ことも たしかめた）。**5 と、6 の 画面の うごきは コードを 読んで なおした だけ**。

### つぎの ループの さいしょに する こと
- ループ 45〜40 の「さいしょに する こと」（下）を そのまま（C: の あきが **4 GB いじょう** の とき）。
- ブラウザで: 3・4年の「ことばを かいてみよう」に ながい もじを 入れて さいごまで → クリアに なる。おたからで わざと まちがえる →「あとで」→ マップを ひらきなおす → 出ない。
- デプロイの あと: 本番の エラーの ログに `api:map` などの P1017・P2024 が 出て いないか（2 が どのくらい おきて いたか が はじめて わかる）。

## ループ 45（2026-12-18）— **なおした・まだ 本番に 出して いない（ループ 40〜44 の ぶんも）**

C: の あきは 30〜35 MB。ビルド・ブラウザの QA・check:all・デプロイは **して いない**。QA の かわりに、ループ 44 の 変更を 読みなおし（もんだいは 見つからなかった）、マイクの くらべ方・かいわの エンジン・先生の じゅぎょうの 再生・レッスンの ぜんぶの ステップ・コイン・記憶・レポート・オフラインの コードを 読み、1,200 レッスンの お手本と かいわの こたえを きかいで しらべた。見つけた ものは これで ぜんぶ（10 には ならなかった）。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **かいわの「It's ten o'clock.」を ただしく いっても、認識が「10:00」と 書くと その こたえに ならない**。こたえ 41 この ぜんぶ（L136〜）で あわず、24 こでは あいての 返事も ちがう ものに なる | speechMatch・heard | 中〜高 | なおした（41/41 あう） |
| 2 | おなじ りゆうで「$5」「10°」「5 km」「50¢」「&」「Dr.」も ことばが たりない あつかい。「いってみよう」の お手本では おちる ものは 0（長い 文なので）。おわるのが 1.5秒 おそく なる だけ | speechMatch | 低 | なおした |
| 3 | **かいわの とちゅうで 電話・画面ロック → かくれて いる あいだも あいての 声と マイクを 3回まで くりかえす**。返事が あとから とどくと、かくれた まま 声が 出る | ConversationStep | 中〜高 | なおした（とめて、もどったら 声は はじめから。🎤 は もういちど おせる） |
| 4 | 「いってみよう」の とちゅうで 電話 → 1回 だめだった ことに なる。端末が「ことわられた」と いえば、その あと ずっと マイクなし | recognition・SpeakCheck・QuestionView | 中 | なおした（回数に かぞえず、もどったら また きく） |
| 5 | 「もういちど きいてね」の お手本の とちゅうで 黒板の ことばを タップすると、すぐ マイクに なって その ことばが きれる。「ていし」の あいだの タップは マイクが アプリの 声を きく | SpeakCheck・VirtualClassroom | 低〜中 | なおした |
| 6 | 5・6年の「きいて よもう」の しつもん: 画面が かくれて いても 声が 出る・かってに つぎの しつもんへ | LessonSteps | 低 | なおした |
| 7 | 声の のこり 3,210 文・WebKit の レッスン 1 の crash | — | 中 | そのまま |

たしかめた こと: tsc 0・vitest **3,570/3,570**・check:render 描画 381,171・問題 0。1・2 は ぜんぶの かいわの こたえで テスト（tests/loop45.test.ts）。4 の「かくれたら とめる」と 3・6 が つかう playUncut は にせの 認識・にせの document の テスト。**3・4 の 画面の うごきと 5・6 は コードを 読んで なおした だけ**。認識が ほんとうに「10:00」と 書くかは ブラウザに よる（ここでは ためせない。「10 o'clock」と 書く ときは まえから あって いた）。

### つぎの ループの さいしょに する こと
- ループ 44・43・42・41・40 の「さいしょに する こと」（下）を そのまま（C: の あきが **4 GB いじょう** の とき）。
- ブラウザで: `npx tsx scripts/loop8-voice.ts`（かいわと「いってみよう」の マイク）が そのまま とおる こと。かいわで 🎤 の とちゅうに タブを かくす → もどす → 声と マイクが かさならない こと。
- **まだ 出して いない 変更が 6 ループぶん**。ディスクが あいたら、あたらしい なおしより さきに 確認と デプロイ。

## ループ 44（2026-12-18）— **なおした・まだ 本番に 出して いない（ループ 40〜43 の ぶんも）**

C: の あきは 20〜36 MB（いちど だけ 122 MB）。ビルド・ブラウザの QA・check:all・デプロイは **して いない**。QA の かわりに、ループ 42・43 の 変更を 読みなおし（もんだいは 見つからなかった）、まだ 読んで いない コードを 読んだ（声の 再生・マイク・先生の じゅぎょう・おはなし と チャンツ・テスト・まちがえた れんしゅう・パスワードの 再設定・メールの 確認・暗証番号を 忘れた・「この英語、へん？」・つづきから・お知らせ・配信の ページ・1日の 回数）。見つけた ものは これで ぜんぶ（10 には ならなかった）。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **よわい 電波で エマ先生の 声（mp3）が とどかないと、20秒 だまってから ブラウザの 声に かわる。そのあと mp3 が とどくと 2つの 声が いっしょに なる**（「いってみよう」の マイクにも 入る） | ttsAudio.ts（ぜんぶの 画面） | 高 | なおした（かわる ときに mp3 を とめる） |
| 2 | 1 の「だまる」が パートごとに くりかえす（30 パートなら さいだい 10分） | ttsAudio.ts | 高 | なおした（はじめは 10秒、とどかなかった あとは とどくまで 6秒。ブラウザの 声が ない 端末は 20秒の まま） |
| 3 | **先生の じゅぎょう・おはなし・チャンツの とちゅうで「この英語、へん？」を 書いて いると、つぎの パートへ すすんで まどが とじ、書いた ことが きえる** | ReportEnglishButton・VirtualClassroom・StoryView・ChantView | 中〜高 | なおした（ひらいて いる あいだ とまる。じゅぎょうは おわると つづきから） |
| 4 | 先生の 声が はじまる すぐ まえに「ていし」（電話も）→ さいかいすると その パートだけ ブラウザの 声に なる | ttsAudio.ts | 中 | なおした |
| 5 | パスワードの 再設定・メールの 確認: 返事が とどかず もういちど おすと、できて いても「このリンクは使えません」 | ResetPasswordForm・VerifyEmailPanel | 中（メールは まだ 未設定） | なおした（「完了している可能性があります」と 出す） |
| 6 | じゅぎょうの「マイク」を おして すぐ 画面を はなれると、マイクが つきっぱなし | VirtualClassroom | 低〜中 | なおした |
| 7 | テストの けっかの 🔊 が、マップに もどった あとも なる | TestRunner | 低 | なおした |
| 8 | 声の のこり 3,210 文・WebKit の レッスン 1 の crash | — | 中 | そのまま |

たしかめた こと: tsc 0・vitest **3,545/3,545**・check:render 描画 381,171・問題 0。1・2・4 は にせの `<audio>` の テスト（tests/loop44.test.ts。まえの コードでは 5つ おちる）。**3・5・6・7 の うごきは コードを 読んで なおした だけ**。ほんとうの `<audio>`（とくに iPhone）では 1・2・4 も まだ 見て いない。

### つぎの ループの さいしょに する こと
- ループ 43・42・41・40 の「さいしょに する こと」（下）を そのまま（C: の あきが **4 GB いじょう** の とき）。
- ブラウザで: `npx tsx scripts/loop44-report.ts`（3 の じゅぎょうの ぶん。**まだ 1回も うごかして いない**）・`npx tsx scripts/loop19-slownet.ts`（2 の 10秒・6秒が、おそいけれど とどく 電波で みじかすぎない こと）。

## ループ 43（2026-12-18）— **なおした・まだ 本番に 出して いない（ループ 40・41・42 の ぶんも）**

C: の あきは 00:10 に 19 MB、00:30 に 30 MB。ビルド・ブラウザの QA・check:all・デプロイは **して いない**。QA の かわりに、ループ 41・42 で 読んで いない ところの コードを 読んだ（ちからだめし・としょかんの 一覧と 1つずつの 画面・まとめ・シール・アリーナ・きろくの サーバー・おためしの ひきつぎ・学習レポート・かなモード・はじめての ガイド）。見つけた ものは これで ぜんぶ（10 には ならなかった）。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **ちからだめし: 電波が とぎれて いると、ログインした 子にも「おためし」の ステージ 1 が 出る**。20〜40分 やっても この 端末に しか のこらず、おうちの方の ページに 出ない | yearly/page.tsx | 高 | なおした（「でんぱが とどかないみたい」の カード。ほかの 画面は ループ 26 で なおして いた） |
| 2 | **ちからだめしの「はなす」: マイクが きいて いる とちゅうで「つぎへ」を おすと、いった ことが ぜんぶ きえて 0点**。きいて いる あいだに 書いた 字も きえた | SpeakingTask | 高 | なおした（そこまでに きこえた ことばを こたえに する） |
| 3 | おはなし・チャンツ・フリートークの 画面も、電波が ないと「🔒 Lesson ○ を クリアすると ひらくよ」（もう クリアした 子にも） | library/story・chant・talk | 中〜高 | なおした（1 と おなじ カード） |
| 4 | **5・6年の 子の 画面が、電波が いちど とぎれると ぜんぶ かなに なる**（「Lesson 1 の 子」と おぼえなおして いた。つながるまで もどらない） | KanaMode | 中〜高 | なおした（さいごに わかった 値の まま） |
| 5 | 学習レポートの PDF を あとで ひらくと、その日の きろくで つくられる（ページの 数・いっしょに とどいた ワークブックの 番号と ちがう） | monthlyDeliveryService | 中（LINE は まだ 未設定） | なおした（送った 日までの きろくと、送った ときの 数） |
| 6 | はじめての ガイド（エマ先生の カード）: つぎの カードや レッスンへ うつっても まえの 声が つづく・🔊 を なんども おすと 順番まち | FirstTimeGuide | 中（はじめての 日に 会う） | なおした |
| 7 | ちからだめしの しつもんの 🔊・シールちょうの 声も おなじ（順番まち・はなれた あとの 声） | SpeakingTask・stickers | 低 | なおした |
| 8 | 声の のこり 3,210 文・WebKit の レッスン 1 の crash | — | 中 | そのまま |

たしかめた こと: tsc 0（scripts も）・vitest **3,535/3,535**・check:render 描画 381,171・問題 0。自動テスト（tests/loop43.test.tsx）は 5 と、2 の「ことばを つなぐ」ところ、1・3 の「カードを 出す 行が ある」ことだけ。**2 の「つぎへ」の うごき・4・6・7 は コードを 読んで なおした だけ**。

### つぎの ループの さいしょに する こと
- ループ 42・41・40 の「さいしょに する こと」（下）を そのまま（C: の あきが **4 GB いじょう** の とき）。
- ブラウザで: `npx tsx scripts/loop26-signal.ts --only pagesAway`（1・3 の 画面を 足した）・`npx tsx scripts/loop8-voice.ts --only yearly`（2 の「つぎへ」を 足した）。どちらも 足した ところは **まだ 1回も うごかして いない**。

## ループ 42（2026-12-18）— **なおした・まだ 本番に 出して いない（ループ 40・41 の ぶんも）**

C: の あきは 23:50 に 302 MB、数分 あとに 0 MB、`.tmp` の 古い 書き出しを けして 約 20〜25 MB。ビルド・ブラウザの QA・check:all・デプロイは **して いない**。QA の かわりに、まだ 出して いない ループ 40・41 の 変更（もんだいは 見つからなかった）と、登録・ログイン・だれが あそぶ・暗証番号・おうちの方・マップ・ステータス・シール・アリーナ・ランキング・ガチャ・テストの 画面の コードを 読んだ。見つけた ものは これで ぜんぶ（10 には ならなかった）。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **おうちの方の ページ: 保存や 読みこみが 1つ とどかない だけで、ページごと「利用できません」に かわる**。入力中の 名前・パスワードも きえる | parent/page.tsx（guard） | 高 | なおした（いちど ひらいた ページは そのまま。おした ところに わけを 出す） |
| 2 | **お子さまの 追加で 返事が とどかず もういちど おすと、おなじ 子が 2人 できる**（記録が わかれる） | parentService.createChild | 高 | なおした（3分 いないの おなじ 名前・学年・生まれ年は、できて いる 子を かえす） |
| 3 | 登録・追加・削除・ひきつぎが 8秒で「うまく いかなかった」（サーバーでは できて いる ことが ある）。登録は もういちど おすと「登録できません」で 止まる | auth/client.ts・register | 中 | なおした（20秒。登録ずみなら そのまま ログイン） |
| 4 | 「今月のPDFを今すぐ送る」も 8秒で あきらめる（サーバーは 120秒まで つかう） | SettingsPanels | 中（LINE は まだ 未設定） | なおした（125秒） |
| 5 | ランキング: きりかえた すぐは コインの 数が「🔥 350にち」と 出る・よみこみ中に「まだ データが ないよ」 | ranking | 中 | なおした |
| 6 | 電波が もどっても、べつの 画面へ いくまで 名前の バーが「いまは つながりにくいよ」の まま | AccountBar | 低〜中 | なおした |
| 7 | ガチャ: 図鑑の しぼりこみを おすたびに 出た カードが もういちど とび出す | gacha | 低 | なおした |
| 8 | 暗証番号の 確認中に なにも 出ない | PinPad | 低 | なおした（「確認しています…」） |
| 9 | 声の のこり 3,210 文・WebKit の レッスン 1 の crash | — | 中 | そのまま |

たしかめた こと: tsc 0・vitest **3,526/3,526**・check:render 描画 381,171・問題 0（おうちの方・ランキング・ガチャの 画面は check:render に 入って いない）。自動テストが あるのは 2 と、3 の 20秒だけ（tests/loop42.test.ts）。**1・4〜8 と、登録の あとの ログインは コードを 読んで なおした だけ**。

### つぎの ループの さいしょに する こと
- ループ 41・40 の「さいしょに する こと」（下）を そのまま（C: の あきが **4 GB いじょう** の とき）。
- ブラウザで 1・2 を たしかめる: お子さまの 名前を 入れて から 通信を 切って「追加する」→ 名前が のこり わけが 出る → つないで もういちど → 1人だけ。
- ディスクが いっぱいの ときの vitest は `--pool=threads --maxWorkers=2`（ふつうの 形は ディスクに 書くので ENOSPC で おちる）。

## ループ 41（2026-12-17）— **なおした・まだ 本番に 出して いない（ループ 40 の ぶんも）**

C: の あきは 23:19 に 96 MB、23:31 に 13 MB、そのあと 2 MB。ビルド・ブラウザの QA・check:all・デプロイは **して いない**。QA の かわりに 子どもの 画面の コードを 読んだ（レッスン・テスト・かいわ・としょかん・まとめ・ガチャ・力だめし）。見つけた ものは これで ぜんぶ（10 には ならなかった）。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **ループ 40 の なおしが あたらしい バグを 入れて いた**: フリートークの「まだ ロック」の return の あとに フックを 足した。ロックが かわると 画面が おちる 形。**本番には 出て いない**。tsc も テストも 気づかなかった | TalkView | 高 | なおした ＋ ぜんぶの 画面の フックを しらべる テスト（tests/hookRules.test.ts。ほかには 0） |
| 2 | **返事の 中身の とちゅうで 電波が とまると、ずっと まちつづける**（時間ぎれは ヘッダーが 来るまで だった）。ループ 40 の「きろくを おくっているよ…」は ボタンが ないので、子どもは 出られない。まえから ある もんだいで 本番にも ある | api/client.ts（ぜんぶの 画面） | 高 | なおした（8秒・きろくは 20秒で「もういちど おくる」へ） |
| 3 | きょうの まとめ: コインを おくれなかった とき、もういちど みても 二度と おくらない・「まだ」とも いわない | RecapPlayer | 中 | なおした |
| 4 | としょかん: おくれなかった とき「スタンプ ゲット！」だけで コインは だまって なくなる・まつのも 8秒 | library/client.ts | 中 | なおした（「コインは まだだよ」・20秒） |
| 5 | かいわの 返事を まつ あいだに「◀ マップ」→ マップで あいての 声が ながれる | ConversationStep | 低〜中 | なおした |
| 6 | 「えを さがそう」: まちがえた あとの 声が、つぎの タップや マップに もどった あとにも なる | LessonGames | 低 | なおした |
| 7 | マイクで きいて いる とちゅうに「おてほん」や しつもんを おすと、アプリの 声を 子どもの 声と して きく | QuestionView・力だめし | 低〜中 | なおした（きいて いる あいだは おせない） |
| 8 | 声の のこり 3,210 文（約 69,100 クレジット） | 声 | 中 | そのまま（`--dry-run`: つかえる ぶん 0） |
| 9 | WebKit の レッスン 1 の crash | — | 中 | そのまま（ためして いない） |

たしかめた こと: tsc 0・vitest **3,522/3,522**・check:render（サーバーで 描画 381,171 回）問題 0。**たしかめて いない こと**: ループ 40・41 の なおしを ほんとうの ブラウザで・ビルド・check:all。3・5・6・7 には 自動テストが ない（コードを 読んで なおした だけ）。

### つぎの ループの さいしょに する こと
- ループ 40 の「さいしょに する こと」（下）の 1〜3 を そのまま（C: の あきが **4 GB いじょう** の とき）。`.next` は けしたので、かならず `npm run build` から。
- ブラウザで 2 を たしかめる: 返事の 中身を とちゅうで とめて「もういちど おくる」が 出る こと。

## ループ 40（2026-12-17）— **なおした・まだ 本番に 出して いない**

QA（種 2026121740・レッスン 60 ＋ テスト 16・本番と おなじ コード）は **2/76 で 止めた**（2つとも PASS。`QA-loop40.md`）。C: の あきが 22:31 に 81 MB、22:45 に 25秒で 2.5 GB → 約 0.4 GB に なり、そのあと 約 300〜430 MB の まま。ビルド・check:all・デプロイは **して いない**。
QA の かわりに コードと 台本を 読んで さがした: 子どもが おす ボタンで きろくを おくる ところ ぜんぶ（2回 おした とき）・1,200 レッスンの かいわの 台本を きかいで 見る（もんだい 0）。見つけた ものは これで ぜんぶ（10 には ならなかった）。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **よわい 電波で「レッスン クリア！ ▶」を 2回 おすと、コインが「+0」に 見える**（2回めの 返事で 上書き）。「とどかなかった」が 出る ことも | LessonPlayer・progressService | 高 | なおした（画面は 1回だけ おくる。サーバーも 60秒 いないの おなじ きろくには はじめの ごほうびを かえす） |
| 2 | フリートークの「おわる ▶」も 2回 おすと「もう もらったよ」に かわる | TalkView | 中 | なおした |
| 3 | きろくを おくって いる あいだ、画面に なにも 出ない（だから 2回 おす） | LessonPlayer・TalkView | 中 | なおした（「きろくを おくっているよ…」） |
| 4 | 電波が ない とき、かいわが 1ターンごとに 8秒「かんがえちゅう…」 | ConversationStep | 中 | なおした（まつのは さいしょの 1回だけ。のこりは この 端末の 台本） |
| 5 | かきとりの 採点も 1つごとに 8秒、なにも おきない | LessonSteps | 中 | なおした（おなじ・「さいてんちゅう…」） |
| 6 | おもい 確認が ディスクを つかいきる | 道具 | 中 | なおした（`scripts/disk-guard.mjs`・check:all は 700 MB より 少ないと ステップの まえで 止まる。じっさいに 346 MB で 止まった） |
| 7 | `stop-check-servers.ts` は けせなくても「eq-check-db を けした」と 出す | 道具 | 低 | なおした |
| 8 | 声の のこり 3,210 文（約 69,100 クレジット） | 声 | 中 | そのまま（`--dry-run`: つかえる ぶん 0） |
| 9 | WebKit の レッスン 1 の crash | — | 中 | そのまま（こんかいは ためして いない） |

たしかめた こと: tsc 0・vitest **3,517/3,517**。**たしかめて いない こと**: 1〜5 を ほんとうの ブラウザで（`scripts/loop40-doubletap.ts` は 書いた だけで、まだ 1回も うごかして いない）・ビルド・check:all。

### つぎの ループの さいしょに する こと（C: の あきが **4 GB いじょう** の とき）
1. `npm run build` → `npx tsx scripts/loop40-doubletap.ts`（1〜4 を ブラウザで）。
2. QA 76 こ（`.tmp/pick40.txt`）: `node scripts/disk-guard.mjs --min 700 --log .tmp/guard.csv -- npx tsx scripts/qa-play.ts …`。
3. `npm run check:all` → PASS なら `npm run deploy:prod` → 本番の 確認 ＋ `npx tsx scripts/loop40-doubletap.ts --prod`。

### つぎの ループの 候補
- ループ 39・38・37・33・32・31 の 候補（下）は そのまま。

## ループ 39（2026-12-17）

QA（種 2026121739・レッスン 60 ＋ テスト 16・なおす 前の コード ＝ 本番と おなじ）: **76/76**（`QA-loop39.md`）。なおした あとの ビルドで レッスン 12 ＋ テスト 4: **16/16**（`QA-loop39-after.md`）・子ども 3人の 画面 ぜんぶ OK。本番に 出した（384c385）。 本番の きろく（READ ONLY・5日）: エラーは 確認の 道具の もの だけ・ご意見 0・登録の お子さま 0 人。
アプリの おちる もんだいは 出なかった。かいわの 台本は L501〜L649 を 読んだ（L649 は とちゅうの ターンまで）。見つけた ものは これで ぜんぶ（10 には ならなかった）。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **先生の じゅぎょうの とちゅうで 画面が 読みなおされると、1 パートめから やりなおし**。レッスンの いちばん ながい ステップ（28〜32 パート・声だけで 4〜5分 ＋「いってみよう」13〜16 回）なのに、「つづきから」は ステップが おわった ときしか おぼえて いなかった。電話・アプリの きりかえ・「◀ マップ」の まちがい・タブの crash の どれでも おきる。「いえた」の きろくも きえて いた | lessonResume.ts・LessonPlayer・VirtualClassroom・useTeacherPlayer | 高 | なおした（3 パートめから おぼえる。「▶ つづきを はじめる（のこり やく ○ぷん）」。いえた きろくも のこる） |
| 2 | **/lesson の JS が 予算まで 1 kB**（229/230） | LessonPlayer | 中 | なおした（227。ご意見の まどは クリアの 画面で だけ 読む） |
| 3 | **手元の ビルドが、インターネットが いっしゅん きれた だけで おちる**（Google Fonts を とれない → check:all の 7 ステップが SKIP。こんかい 1回めで おきた） | local-build.mjs | 中 | なおした（1分 まって 2回まで やりなおす。Vercel の ビルドは そのまま） |
| 4 | 「I always step on my feet」（L588 の ビリモ。ふつうは「step on my own feet」や「trip over my own feet」） | world-20 の 台本 | 低 | のこした（あたらしい 声が いる。クレジットが ない） |
| 5 | WebKit の レッスン 1 の crash（ループ 31・32・37・38） | — | 中 | **こんかいは 出なかった**（check:all の 1回）。 わけは わからない まま。コードを 読んだ かぎり、<audio> は 1つを つかいまわし、とって おく 声にも 数の 上限が ある。**1 が なおったので、もし iPhone で おちても おなじ パートから つづけられる** |
| 6 | 声の のこり 3,210 文（約 69,100 クレジット） | 声 | 中 | そのまま（`--dry-run` で たしかめた: のこり 20,017・つかえる ぶん 0） |

のこした もの: クイズ（8問）・スピード（12問）・かいわの とちゅうは、読みなおすと その ステップの はじめから（どれも 1〜2分）。

### つぎの ループの 候補
- クイズ・スピードの とちゅうも 問題の 番号で おぼえるか（みじかいので いそがない）。
- WebKit の crash の わけ（Windows の イベント ビューアーが ひらける とき）。
- かいわの 台本 L650〜L1200（L401〜649 は 250 レッスンで 1つ だけ。つづける ねうちは 小さい）。
- L588 の 文は、つぎに 声の クレジットが ある ときに。
- ループ 38・37・33・32・31 の 候補（下）は そのまま。

## ループ 38（2026-12-17）

QA（種 2026121738・レッスン 60 ＋ テスト 16・なおす 前の コード ＝ 本番と おなじ）: **74/76**（`QA-loop38.md`）。おちた 2つ（L58・L96）は 15:21〜15:22、QA の とちゅうで わたしが テスト（vitest）を いっしょに うごかして メモリが なくなった とき → なおした あとの ビルドで もういちど: **16/16**（`QA-loop38-after.md`）。本番に 出した（e7fe0ee）。本番の きろく（READ ONLY・4日）: エラーは 確認の 道具の もの だけ。子ども 3人（L35・L612・L1104）の 画面 ぜんぶ（360×780）: はみ出し・こわれた 絵・エラー 0。
こんかい 読んだ もの: かいわの 台本 **L149〜L500**（L401〜500 は もんだい 0）。「Me too! が じぶんの 話と あわない」は 1,200 レッスンから 候補 56 を 出して 読んだ。見つけた ものは これで ぜんぶ（10 には ならなかった）。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **まだの ふくしゅうクエストが「✓」**（あそべる・あした・ロックの ものも）。いちばん コインが もらえる クエストが「もう できた」に 見える | WorldMap.tsx | 中〜高 | なおした（✓ は できた もの だけ。まだは「?」） |
| 2 | **マップの「ここ！」が 1つ まえの ステージの よこに ある**（L35 まで クリアした 子で、クリアずみの「31」を さして いる ように 見える。ほんとうは その つぎの ふくしゅうクエスト） | WorldMap.tsx | 中〜高 | なおした（いつも いまの ステージの よこ。ぜんぶの 場所で いちばん ちかい ことを テスト） |
| 3 | **かいわの「ばめん」が べつの 人を あいてに して いる**（「パンやさんは エマせんせい」なのに はなすのは キコ・「ピポを あんない」など）。23 レッスン | ConversationStep.tsx | 中 | なおした（出さない。めあては 出る） |
| 4 | **あいてが じぶんの いった ことと ちがう ことを いう**（「lunchtime が いちばん」の すぐ あとに「P.E.」へ「Me too!」・6じに おきる のに「7じ」へ「Me too!」など） | L177・L341・L358・L496 | 低〜中 | なおした（声は もう ある 文） |
| 5 | 声の のこり 3,210 文 | 声 | 中 | そのまま（クレジットが とりおきに ついて いる） |

のこした もの: /lesson の JS 229/230 kB（かいわの ステップを あとから よむ 形に すると へるが、レッスンの とちゅうで 電波が きれた 子が さいごで 止まる おそれが ある。つぎに 画面へ なにか 足す ときに、先よみと いっしょに する）。

### つぎの ループの 候補
- /lesson の JS（上の とおり）。
- WebKit で レッスン 1 の タブが ときどき おちる（ループ 31・32・37・38。やりなおすと OK。わけは わからない。Windows の イベントの きろくは この 作業では ひらけなかった）。
- かいわの 台本 L501〜L1200 を 読む（L401〜500 は 100 レッスンで 0）。
- ループ 37・33・32・31 の 候補（下）は そのまま。
- QA を うごかして いる あいだは、vitest も いっしょに うごかさない（メモリ 8 GB）。

## ループ 37（2026-12-17）

QA（種 2026121737 の レッスン 60 ＋ ループ 36 で なおした 12 ＋ テスト 16・ループ 36 の コード）: **86/88**（`QA-loop37.md`）。ループ 36 で 時間ぎれ だった L964 は **OK**。おちた 2つ（L82 は 反射の 問題で ロボットが 時間に 間に合わない・L520 は とちゅうで 止まった）は どちらも PC の あき メモリが 118〜233 MB の とき → なおした あとの ビルドで もういちど: **20/20**（`QA-loop37-after.md`）。本番に 出した（7f0f529）。本番の きろく（READ ONLY・12/14〜）: エラーは 確認の 道具の もの だけ。
こんかい 読んだ もの: 1年の かいわ（ロールプレイ）の 台本 **L1〜L148**（ぜんぶの 候補と 返事）。見つけた かたちを 1,200 レッスンの こたえ 12,912 こで さがした。見つけた ものは これで ぜんぶ（10 には ならなかった）。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **ディスクが いっぱいで、本番に 出す まえの 確認が できない**（ループ 36 から）。声の パック 2.4 GB を いつも 手元に おいて いた | ttsPack.mjs・deploy-prod.mjs | 高 | なおした（デプロイの とき だけ つくる。けす 前に、1 バイトも ちがわない ものを つくりなおせるかを たしかめる） |
| 2 | **子どもの「No!」に、あいてが「Yes!」と うなずく**（「Does he make boats?」「No! He fixes boats.」「**Yes!** He uses a hammer!」）。日本語の「うん」の くせで、英語では まちがい。テストに よく 出る ところ。11 か所 | world-02・13・15・17・18・22・30・31・35 | 中〜高 | なおした（「Right!」。声は もう ある） |
| 3 | 「No, I can't. It's too hard!」に「**Me too!**」（L337） | world-12 | 中 | なおした（「That's OK!」） |
| 4 | **かいわの はじめの 画面の「ばめん」が、はなす あいてと ちがう**（「おみせの 人は ビリモ」なのに ハルが「I'm your waiter.」・「リコの はっぴょう」なのに ハル）。70 レッスン いじょう | ConversationStep.tsx | 中 | なおした（ほかの 子の 名まえが ある ときは「ばめん」を 出さない。めあてに あいてが 書いて ある） |
| 5 | 1年の 子の こたえの 日本語が「わたしの ばん！」「わたしは クモ すき！」（男の子も えらぶ）。34 こ | world-01〜07 | 低〜中 | なおした（「じぶんの」「おなじ！」など、どの 子でも いえる 形） |
| 6 | 5・6年の こたえに「ぼくたち」が 6 こ のこって いた（ほかは「わたしたち」） | world-30・31・37 | 低 | なおした |
| 7 | 声の のこり 3,210 文 | 声 | 中 | そのまま（クレジットが とりおきに ついて いる） |

まちがって いた 候補: ループ 36 の「『だれが いった？』の L401〜800」は **ない**（「きいて よもう」は L801 から）。
のこした もの: 2年 いじょうの こたえの「わたし」（約 600 こ。学校でも つかう 言いかた）・「Are you tired?」「No, I'm not! This is fun!」→「Me too!」（たのしい の ほうへの 返事）。

### つぎの ループの 候補
- /lesson の JS が 229/230 kB（予算まで 1 kB）。つぎに レッスンの 画面へ なにか 足す 前に へらす。
- WebKit で レッスン 1 の タブが ときどき おちる（ループ 31・32・37。わけは わからない）。
- かいわの 台本 L149〜L400 を 読む（L1〜L148 では 100 レッスンに 1つ くらいの もんだい）。
- World 11 の 文は 10〜11 語に なった（英語チェックの めやすは 8 語。注意だけ）。長すぎないか、ほんとうの 子どもで 見たい。
- ループ 33・32・31 の 候補（下）は そのまま。

## ループ 36（2026-12-17）

QA（種 2026121736・レッスン 60 ＋ テスト 16・なおす 前の コード ＝ 本番と おなじ）: **75/76**（`QA-loop36.md`）。落ちた 1つ（L964）は ボタンを おす ところで 時間ぎれ（そのとき PC の あき メモリは 14 MB）。なおした あとの ビルドで もういちど あそぶ（`QA-loop36-after.md`）。
ループ 35 の 候補 2つを した: **めいれいと 表現の 引用**、**「だれが いった？」を 読む**（L801〜1200）。ほかに 1年の まとめの テスト 5つ（ぜんぶの 問題）・としょかんの お話 100（クイズも）・1・2年の「おとで えらぼう」を 読んだ。見つけた ものは これで ぜんぶ（10 には ならなかった）。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **「I want to be a baker. Because I like bread.」と 教えて いた**。Because の 文だけを 1つの 文に するのは、学校の テストでは まちがいに なる（L312・315・320・326・329 など と、L823 の 復習） | world-11・28.json・roleplay/world-11.ts | 中〜高 | なおした（「… because I like bread.」。「Why?」の こたえの「Because ….」は 正しい ので そのまま） |
| 2 | **めいれいと 表現の 引用に しるしが ない**（「Wave and say, Jambo!」。めいれい 40・表現 2。おなじ 文の スライド・字まくも） | world-15〜40.json | 中 | なおした（“ ”） |
| 3 | 声の のこり 3,210 文 | 声 | 中 | そのまま（クレジットが とりおきに ついて いる） |

声は どちらも まえの 録音を つかう（voice.ts の `asRecorded`）。あたらしく いる 声 0。子どもの きろく（項目の id）も かわらない ので、本番の DB の 変更は いらない。
なおして いる とちゅうで、L315 と L326 は 子どもの こたえの 候補が あいての セリフと おなじに なった → あいての セリフを かえた（テストが 見つけた）。
のこした もの: 「だれが いった？」に「What can I do?」のような だれでも 言いそうな 文が すこし ある（こたえは 1つに きまる）。

**このループは まだ 本番に 出して いない**（PC の ディスクが いっぱいで check:all が さいごまで いかなかった）。

### つぎの ループの 候補
- **さいしょに**: ディスクが 2 GB いじょう あいて いたら check:all（フル）→ なおした レッスンの QA（312,315,320,326,329,432,603,764,769,833,964,1034,1172。L964 は まえの QA の 時間ぎれの もういちど）→ デプロイ → `scripts/loop36-prod.ts`。
- 「だれが いった？」の L401〜800。
- World 11 の 文は 10〜11 語に なった（英語チェックの めやすは 8 語。注意だけ）。長すぎないか、ほんとうの 子どもで 見たい。
- ループ 33・32・31 の 候補（下）は そのまま。

## ループ 35（2026-12-17）

QA（種 2026121735・レッスン 60 ＋ テスト 16・なおす 前の コード ＝ 本番と おなじ）: **76/76**（`QA-loop35.md`）。本番の きろく（READ ONLY・12/14〜）: エラーは 確認の 道具の もの だけ。
アプリの おちる もんだいは 出なかった。ループ 34 の 候補 2つを した: **L401〜1200 と テストの 絵・いみの 問題に ほんとうに 出る 選択肢**（絵 354 しゅるいは まちがいの 絵も ぜんぶ・いみ 1,601 しゅるいは 正解を 読み、にた いみの 候補を 道具で ならべて えらんだ）と、**「きいて よもう」400 回の「どんな ばめん？」「この いみの 文は どれ？」**を 読んだ。見つけた ものは これで ぜんぶ（10 には ならなかった）。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **絵を えらぶ 問題で、まちがいの 絵も 正しく 見える**（fossil に 🦖、hike に 🏞️、gold に 👑、emergency kit に 🔦 など 11 の ことば・16 組） | pictureClash.ts | 中 | なおした（0） |
| 2 | **いみを えらぶ 問題で、まちがいの 日本語も 正しく 見える**（practice に「リハーサル」、act に「ジェスチャー」、sunrise に「夜明け」、fact に「ほんとうの」など。24 組） | choiceMeaning.ts | 中 | なおした（0） |
| 3 | **かいわの 英語に 引用の しるしが ない**（「Aino says, You should come to Finland! There's snow …」。どこまでが アイノの ことばか わからない）。3〜6年の かいわ 113 か所と、おなじ 文の 先生の スライド 39 か所 | world-15〜40.json・voice.ts | 中 | なおした（“ ” を つけた。声の 計画 83,870 文は まえと まったく おなじ ＝ あたらしい 声は いらない） |
| 4 | 声の のこり 3,210 文 | 声 | 中 | そのまま（`npm run tts:generate` は 0 こ。クレジットが とりおきに ついて いる） |

のこした もの: choose と「きめる」・tired と「ねむい」・main character と「とうじょうじんぶつ」・stage と「げきじょう」（ちがいを ならう ことば）。
見たが もんだい なし: 「どんな ばめん？」400 問（どれも こたえは 1つ。画面に さきに ばめんが 出る ことも ない）・「この いみの 文は？」400 問の 日本語・にた めいれいの 組 92 と 文の 組 108（みぎ／ひだり・1かい／2かい など 正しい くらべかた）・としょかんの 引用（はじめから しるしが ある）。

### つぎの ループの 候補
- めいれい（47 こ の うち「Wave and say, Hello!」の 形）と 表現（「We said, Hello! I'm Haru.」など 数こ）にも 引用の しるしが ない。この 文は DB の 項目（子どもの 記憶の きろく）に つながって いるので、文を かえる ときは 本番の DB の 文も いっしょに かえる ひつようが ある。
- 「きいて よもう」の「だれが いった？」は、かたちだけ 数えた（読んで いない）。
- ループ 33・32・31 の 候補（下）は そのまま。

## ループ 34（2026-12-17）

QA（種 2026121734・レッスン 60 ＋ テスト 16・なおす 前の ビルド ＝ 本番と おなじ コード）: **76/76**（`QA-loop34.md`）。全画面（loop2-screens）: **OK**。本番の きろく（READ ONLY・12/14〜）: エラーは 確認の 道具の もの だけ・ご意見 0。
アプリの おちる もんだいは 出なかった。ループ 33 の 候補「レッスン 111〜の フォニックス いがいを 読む」を した: **L111〜400 の ことば・めいれい・文を ぜんぶ 読み**、見つけた かたちを 1,200 レッスンと まとめ・ボス（種 3つ）の **38,600 問**で 数えた。見つけた ものは これで ぜんぶ（10 には ならなかった）。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **絵を えらぶ 問題で、まちがいの 絵も 正しく 見える**（picnic に 🍱、museum に 🖼️、taste に 😋、recycle に 🗑️、passport control に 🛃 など 19 の ことば）。38,600 問の うち 44 か所 | pictureClash.ts | 中 | なおした（0） |
| 2 | **いみを えらぶ 問題で、まちがいの 日本語も 正しく 見える**（trip に「りょこう」、great に「いい」、picture に「しゃしん」、presentation に「スピーチ」、sad に「さびしい」など 14 組） | choiceMeaning.ts | 中 | なおした（0） |
| 3 | 声の のこり 3,210 文 | 声 | 中 | そのまま（`npm run tts:generate` は 0 こ。クレジットが とりおきに ついて いる） |

のこした もの: always に「たいてい」、decide に「えらぶ」、buddy に「チーム」（ちがいを ならう ことば）。
見たが もんだい なし: 文を えらぶ 問題 11,851 問（ほとんど おなじに 見える 組 24。どれも 正しい くらべかた）・5・6年の「きいて よもう」400 回の しつもんの かたち（読んだ のは はじめの 15 回だけ）・12月 → 1月の 月の 計算・ループ 31〜33 の 画面の コード。

### つぎの ループの 候補
- 「きいて よもう」の のこり 385 回を 読む。
- L401〜1200 の ことばを L111〜400 と おなじ ように 読む（こんかいは 道具で 数えた だけ。漢字の 日本語の にた いみは、道具が 見のがして いる かもしれない）。
- ループ 33・32・31 の 候補（下）は そのまま。

## ループ 33（2026-12-16）

QA（種 2026121633・レッスン 60 ＋ テスト 16・なおす 前の ビルド）: **76/76**（`QA-loop33.md`）。なおした あとの ビルドで、かえた レッスンと テスト **16/16**（`QA-loop33-after.md`）・全画面（loop2-screens）**OK**・はじめの 35日（loop27-firstmonth）**15/15**。
アプリの おちる もんだいは QA では 出なかった。こんかいは「毎日 つかう 家族が とまる ところ」と「問題の 中身」を 見た（上位 10 に なる ほどの 数は なかった。見つけた ものは これで ぜんぶ）。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **テストに おちた 子が、まちがえた ところを なおさない まま、すぐ べつの 15問を うける**。解説は ながい 文の リストで、1・2年の 子は よめない（6わり 正解の 子は、35日の うち 14日 おちる） | TestRunner・WrongPractice（あたらしい） | 高 | なおした（「💪 まちがえた ○もんを れんしゅう」。1問ずつ すぐ ⭕❌、まちがえたら 正しい こたえを みどりの わくと 声で。ぜんぶ できたら もういちど ちょうせん。記録も コインも なし。合格の きまりは そのまま） |
| 2 | **テストで とまって いる ことが おうちの方に わからない**（手引きでは「見て ください」と 書いて いた） | weeklyDigest・WeeklyPanel | 中 | なおした（2週間で 2回 いじょう 受けて まだ 合格して いない まとめ・ボスを「この1週間」に 出す。合格したら きえる） |
| 3 | めいれいの 問題で、**こたえが 2つ 正しく 見える**（「のんで」と「ミルクを のんで」）。34,400 問の うち 7 | questions.ts | 中 | なおした（のこり 2 は L533「絵 A / 絵 B」で、正しい くらべかた） |
| 4 | なかまの ことばの 問題で、**まちがいの 絵も 正しく 見える**（color に 🔵、food に 🥕）。34,400 問の うち 約 15 | pictureClash.ts | 中 | なおした（0） |
| 5 | WebKit（iPhone と おなじ エンジン）の レッスン 1 の タブの crash（ループ 32 で 8回の うち 3回） | — | 中 | **こんかいは 出なかった**（check:all の 2回も 入れて 8回の うち 0回）。あきメモリは 約 0.3 GB と 少ない まま、ページの メモリは ふえて いかない（180 MB くらい）。わけは まだ わからない。なおした とは 言えない |
| 6 | 声の のこり 3,210 文 | 声 | 中 | そのまま（`npm run tts:generate` は 0 こ。クレジットが とりおきに ついて いる） |

見たが もんだい なし: レッスン 1〜110 の フォニックス いがいの クイズを ぜんぶ 読んだ（3・4 の ほかは なし）・絵と 声の メモリ・きょうだいの「つづきから」。

### つぎの ループの 候補
- 「れんしゅう」を 子どもが つかうか、つかった あと 合格しやすく なるか（チェックリスト 28）。
- WebKit の crash: つぎに 出たら、Windows の イベント ビューアー（アプリケーション → Application Error → WebKitWebProcess.exe）の 例外コードを 見る（夜の 作業では ひらけない）。
- レッスン 111〜 の フォニックス いがいの クイズを 読む。
- ループ 32・31 の 候補（下）は そのまま。

## ループ 32（2026-12-16）

ループ 31 は 手元の ビルドが メモリで おちて デプロイ できなかった。**ループ 31 と 32 を まとめて 出した**。
QA（種 2026121632・ブラウザ 2・なおす 前の ビルド）: **74/74**（`QA-loop32.md`）。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **手元の ビルドが メモリで おちる**（Node の ヒープ 約 2 GB）。ループ 31 の デプロイが とまった | next.config.ts・buildCmd.ts | 高 | なおした（コンパイルを べつの プロセスに・webpack の キャッシュなし・ヒープは 2.5 GB から。メモリ不足の ときだけ やりなおす。Vercel の ビルドは そのまま） |
| 2 | **ものがたりの クイズの こたえが 英語の 文字だけ**（🔊 なし）。としょかんは L1 の 前から ひらくので、1・2年の 子は よめない | StoryQuiz | 高 | なおした（こたえ 1つずつに 🔊） |
| 3 | **かいわの 声が 43 レッスンで 1〜4 行 ない**（L27・L30・L103 など）。としょかんにも 出て くる 文 21 こが、あとまわしの 組に 入って いた | ttsPlan.ts | 高 | じゅんばんは なおした。**声は まだ ない**（クレジットが 20,000 の とりおきに ついた）。つぎに つくる とき いちばん さき |
| 4 | **1つの 活動の 中で エマ先生の 声と 機械の 声が まざる**（クイズの こたえ 47 ものがたり・L1188〜の かいわ・ちからだめし） | tts.ts・StoryQuiz・ReadAlong・ConversationStep・ChoiceQuestion | 中 | なおした（ものがたりの 本文・クイズの 1問・えらぶ 問題の 1問ごとに、ぜんぶ そろって いない ときは ぜんぶ ブラウザの 声。かいわは 8わり あれば エマ先生の 声を つかう ので、ない 行だけ 機械の 声） |
| 5 | フリートークの 文が 声の 計画に ない | ttsExtra.ts | 中 | 計画に 入れた（声は まだ） |
| 6 | モンスターの カードの 英語が きけない | MonsterCard | 中 | なおした（ことばを おすと 🔊。計画にも 入れた） |
| 7 | 「かいわの 声は L1〜L1187 ぜんぶ」は ただしく なかった（3 の 43 レッスン） | 書類 | 小 | 書類を なおした |

見たが もんだい なし: かいわの 台本 1,200 レッスン（名前の まちがい・おなじ 文の くりかえし 0）・いみの 問題の ことばの しゅるい（5,994 問で 正解だけ ちがうのは 24% ＝ ぐうぜんと おなじ）・フォニックスの ステップの 声（ない もの 0）。

### つぎの ループの 候補
- 声の のこり **3,210 文（143,367 文字）**（約 69,100 クレジット）。クレジットが ふえたら `npm run tts:generate`（かいわ → としょかん → ちからだめしの じゅん）。
- **WebKit（iPhone と おなじ エンジン）の レッスン 1 で、タブが 3回 おちた**（8回 はしらせて 5回は とおる）。おちる 場所は 毎回 ちがう。おなじ crash は 12/5（FINAL 2）にも 1回 あり、あたらしい コードだけの ものでは ない。PC は いつもの 2ばい おそかったが、あきメモリは おちた とき 110〜400 MB・とおった とき 100 MB いか で、**メモリの せいとは 言いきれない**。PC を あけて から、ループ 30 の コードと くらべる。
- PC の メモリ: check:all が 1回で とおる ように（ほかの アプリを とじた ときに）。
- ループ 31 の 候補（下）は、しらべて もんだい なし だった「いみの 選択肢の しゅるい」の ほか そのまま。

## ループ 31（2026-12-16）

本番は ループ 30（f23683e）。**オーナーの 12/16 の きめごと 2つ**（声を ぜんぶ つくる・おうちの方の 大きい 数を「おぼえた たんご」に）を さきに した。
QA（種 2026121631・ブラウザ 2）: **76/76**（`QA-loop31.md`）。全画面（loop2-screens）: **OK**。おうちの方の ページを 画面で 見る `scripts/loop6-parent.ts --only words,radar,pdf` **3/3**・はじめの 35日 `scripts/loop27-firstmonth.ts` **15/15**（おぼえた たんごは 1回も へらない）・かいわの 声 `scripts/loop31-convvoice.ts` **6/6**。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **かいわの さいしょの こたえの 候補が、質問に あって いない**（L300「Are you ready?」→「I recommend this book. …」）。API の 約束に 台本（rolePlay）が なく、画面に とどいて いなかった。1,200 の うち **1,199 レッスン**・run20 から | contracts.ts | 高 | なおした（台本の とおり。データが きえない テストを 足した） |
| 2 | **かいわの あいて（ハル・リコ・キコ・ビリモ）の 声が、どの レッスンでも 機械の 声** | 声 | 高 | L1〜L1187 は つくった（43 レッスンで 1〜4 行 ない → ループ 32）。のこりは クレジットが ふえてから |
| 3 | **L1099〜L1200 の 授業が 機械の 声** | 声 | 高 | なおした（ぜんぶ エマ先生） |
| 4 | **おうちの方の いちばん 大きい 数（総合習得率）が、まじめに つづけても さがる**（35日で 66% → 37%） | ChildCard・PDF・LINE・この1週間 | 高 | なおした（「おぼえた たんご ○○こ」＋「+○ こ（今週）」。1回 正解した 単語を かぞえる ので へらない） |
| 5 | レポートの 習得率が 大きく、赤く 見えて しかられて いる よう | pdf.ts・messaging.ts | 中 | なおした（小さい ことわりだけ・赤なし。子どもの 画面は そのまま） |
| 6 | **声の クレジットの 記録が、ほんとうより 多く つかった ことに なって いる**（12/14 の 前の 分を 1文字 1クレジットで かぞえた。じっさいは 約 0.48） | tts-generate.ts | 中 | 道具は なおした（1文ごとの 値で かぞえ、`--reserve` で とめる）。記録の 数は オーナーの 画面で しか なおせない → `MORNING.md` |
| 7 | 声が 2ばいに なると、声の もくじ（index.txt）も 110 → 267 KB。よわい 電波で さいしょの 声が おくれる | ttsConfig・ttsAudio | 中 | なおした（index.bin 174 KB。よめない ときは いままでの index.txt） |
| 8 | **かいわの 返事が mp3 に なると、Slow 3G では 出てから だまる・機械の 声に なる** | ConversationStep | 中 | なおした（子どもが かんがえて いる あいだに、つぎの 返事を さきに とる） |
| 9 | 声の ファイルが `.data/tts` と `public/tts` に 2つ（C: の あきが 足りない） | tts-generate.ts | 中 | なおした（おなじ ファイルを 2つの 場所から さす。あたらしい 声から） |
| 10 | こたえの 記録の 時こくが DB の 時計 だった（「今週」の 数が ずれる） | progressService | 小 | なおした |

数えた だけ: ヒントと こたえの ことばの 形が ちがう 問題は 22,748 問の うち 1問（L1162 appear / appears。ヒントの ボタンの うしろ）→ そのまま。

### つぎの ループの 候補
- 声の のこり（ループ 32 の 表を 見る）。
- 2問だけ の フォニックスが おなじ こたえの クイズ 約 130（あたらしい おとの くりかえしの れんしゅう なので そのままで よいかも）。
- いみの 選択肢の ことばの しゅるいが ばらばら（early に milk・bread）。
- あたらしい 声（約 4万 こ）は 波形だけで 見た。耳では きいて いない。
- 「おぼえた たんご」は 1回 正解した ことば。「まだ おぼえて いる」とは ちがう。おうちの方が どう 受けとるか（チェックリスト 25）。
- ほんものの iPhone: チェックリスト 18〜25。めいれいの 問題の 8秒・おたからの お知らせ・6わり 正解の 子・sw.js の やめかた・#418 は まえの まま。

## ループ 30（2026-12-16）

本番は ループ 29（b086dcd）。さいしょの `npm run tts:generate`: 0 こ（1わりの とりおき・のこり 190,972）。
QA（種 2026121630・ブラウザ 2・なおす 前の ビルド）: **76/76**（`QA-loop30.md`）。なおした あとの ビルドで、かえた レッスンと テスト **22/22**（`QA-loop30-after.md`）・🔊 ヒントを 画面で おす `scripts/loop30-hints.ts` **37/37**・選択肢の 🔊 `scripts/loop29-choices.ts` **32/32**・全画面（loop2-screens）: **OK**。
ループ 29 の つづき。**L401〜1200 の フォニックスの 問題（1,407 しゅるい）を ぜんぶ 読んだ**。見つけた かたちを 1,200 レッスンの クイズ（10,400 問）と テスト（種 2つ・22,700 問）で 数えた。1つの 問題が 2つの 行に 入る ことも ある。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **5・6年の 問題で、えらぶ まえに 声が こたえを いう**（文の ＿＿ に あう ことばを えらぶ のに、その ことばが きこえる）。レッスン 444 問・テスト 492 問 | questions.ts・QuestionView・QuizRun | 高 | なおした（じどうで ならさない。ボタンは「🔊 ヒント」。レッスンでは こたえた あとに きかせる） |
| 2 | **英語が わからなくても かたちで わかる**: 正解だけに ？（レッスン 218・テスト 651）・―（165・200）・かっこ（84・261）・〜（16・49）、正解だけ とても ながい（124・474） | matchShape（questions.ts） | 高 | なおした（レッスン それぞれ 2・3・3・4・1、テスト 2・5・15・4・3）。おなじ かたちの ことばを 1〜2つ 入れる |
| 3 | **選択肢の 🔊 で、正解だけ エマ先生の 声・ほかは 機械の 声**（observation と observasion。L401〜800 の 約 49 問） | questions.ts | 高 | なおした（0。ほんとうは ない ことばを よませず、「きこえた ことばは どれ？」に） |
| 4 | **「どこを つよく いう とき？」（L766〜780）の 🔊 が やくに たたない**: おなじ 文が 3つ ならび、機械の 声は つよさを よまない | w26・w26Phonics.ts | 中 | なおした（文は 1つ 見せて「どの ことばを つよく いう とき？」six / show / starts） |
| 5 | こたえが ぜんぶ おなじ フォニックスの クイズ（3問 いじょう）の のこり 31 | mixPhonics | 中 | なおした（0。2問だけ の もの 約 130 は そのまま） |
| 6 | クイズの「a_e」と 授業の「a…e」が ちがう | questions.ts | 小 | なおした（どちらも a…e） |
| 7 | **「L1〜L1098 は かいわ いがい ぜんぶ エマ先生の 声」と 書いて いたのは まちがい**。数・年・便名などの 問題の 声 144 こが ない（1868 → eighteen sixty-eight） | ttsExtra.ts・書類 | 中 | 1月の 計画に 入れ、書類を なおした。それまで 111 こは 機械の 声 |
| 8 | おわりの ピリオド・はじめの 大文字が ちがう だけで、ある 声を つかえて いない（canada・Water.） | ttsKey・ttsAudio | 小 | なおした（33 この 問題の 声が ただで エマ先生に。？ ！ は よみかたが かわるので つかわない） |
| 9 | 「きこえた ことばは？」の 選択肢の 大きさが ばらばら（文の 中に amazing・celebration と near） | listenWordQuestion | 小 | なおした（にた ながさの ものを さきに） |
| 10 | `npm run tts:generate`（毎ループ）: 0 こ | 声 | — | 2027-01 |

### つぎの ループの 候補
- 2問だけ の フォニックスが おなじ こたえの クイズ 約 130。
- 「The water ＿＿ to be clean」（L1162）の ヒントは「appear」、こたえは「appears」。ほかにも ことばの 形が ちがう ヒントが ないか 数える。
- いみの 選択肢の ことばの しゅるいが ばらばら（early に milk・bread）。
- フォニックスの ステップ（問題では ない カード・ボタン）の 声で ない もの 319 こ（comma・SIX など）。1月の 計画に ぜんぶ 入って いるかは **問題の 声だけ** テストで たしかめた。
- 5・6年の「🔊 ヒント」を ほんものの 子が おすか・いらないか（チェックリスト 24）。
- めいれいの 問題の 8秒・習得率の 見せかた（オーナーの 判断）・おたからの お知らせ・6わり 正解の 子（ループ 27・28 の まま）。
- ほんものの iPhone: チェックリスト 18〜24。
- 2027-01 に `npm run tts:generate` → `npx tsx scripts/loop24-voice-audit.ts` → `npm run deploy:prod`（**さきに C: の あきを つくる**）。
- sw.js の やめかた・#418・声の 耳での 確認は ループ 26 の まま。

## ループ 29（2026-12-16）

本番は ループ 28（73c7aa7）。さいしょの `npm run tts:generate`: 0 こ（1わりの とりおき・のこり 190,972）。
QA（種 2026121629・ブラウザ 2・なおす 前の ビルド）: **76/76**（`QA-loop29.md`）。なおした あとの ビルドで、かえた レッスンと テスト **26/26**（`QA-loop29-after.md`）・選択肢の 🔊 を 画面で おす `scripts/loop29-choices.ts` **42/42**・全画面（loop2-screens・1年・4年・6年の 子）: **OK**。本番の きろく（READ ONLY・4日）: エラーは 確認の 道具の もの だけ・ご意見 0・登録の お子さま 0 人。
ループ 28 の つづき（問題を 読む）。読んだ のは **L46〜53 の ぜんぶの 問題・L61〜400 の フォニックスの 問題 ぜんぶ・L401〜1200 は 6〜7 レッスンに 1つ・ほかの 形（絵・いみ・文・きいて よもう）は 一部**。見つけた かたちを 1,200 レッスンの クイズと テスト（種 2つ）で 数えた。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **1・2年の 選択肢の 🔊 が、音では なく 文字を そのまま よむ**（a_e・ズ（z）・ト（t）・sh・k）。「🔊で きいて くらべよう」と 書いて あるのに くらべられない。レッスン 136 問・テスト 213 問 | questions.ts | 高 | なおした（その おとの おてほんの ことば: a_e → cake・ズ（z）→ plays。問題と おなじ ことばは つかわない。おてほんは ぜんぶ エマ先生の 声） |
| 2 | **L322: wood を きいて would と wood から えらぶ**（おなじ おと。正解が 2つ） | questions.ts | 高 | なおした（音だけの 問題に いっしょに 出さない。ほかに おなじ おとの 組が ない ことも 見た） |
| 3 | **L641〜660 の「よわい ア」の 問題は、ヒントに こたえが 書いて ある**（penc＿l（PEN・cil））。レッスン 12 問 | w22Phonics.ts | 高 | なおした（PEN・c＿l） |
| 4 | **2つに わけて よむ 回（sunset・rabbit。L116〜120・L141〜145・L150）の クイズが「さいしょの おとは どれ？」**（ループ 28 の 候補） | questions.ts | 中 | なおした（「おわりの ことばは どれ？」set・dog・tub・top ／「おわりの まとまりは どれ？」bit・nic・kin・ten）。et・tist・sect・munk の 4つの ことばは いままでどおり |
| 5 | **フォニックスの 問題が 3つ いじょうで、こたえが ぜんぶ おなじ クイズ 90**（L78 は wh が 4回）→ きかないで おなじ 文字を おせば 正解 | questions.ts | 中 | 90 → 31（まえの 10 レッスンから、おなじ 問いかたで こたえの ちがう ことばを 1つ まぜる）。はじめて ならう 形で くらべる あいてが ない 回は のこる |
| 6 | 「いくつに わけて よむ？」に「🔊で きいて くらべよう」と 書いて あるのに、選択肢に 🔊 が ない（28 問） | questions.ts | 小 | なおした（書かない） |
| 7 | 「photo は どんな いみ？」の よこに「ひかりで うつす」、「under は？」の よこに「せんろの したの みち」 | w21・w24Phonics.ts | 小 | なおした（overhead「あたまの うえの」だけ のこした。ほかの 言いかたが むずかしい） |
| 8 | 電波なしの レッスンが、クイズに まぜる まえの 10 レッスンの ワールドを 読んで いない おそれ（5 の なおしで ひつように なった） | offline/lesson.ts | 小 | あわせて なおした |
| 9 | 4 の 選択肢の set と pack だけ エマ先生の 声が ない | ttsExtra.ts | 小 | 声の 計画に 入れた（2027-01。それまで その 2つは ブラウザの 声） |
| 10 | `npm run tts:generate`（毎ループ）: 0 こ | 声 | — | 2027-01（のこり 約 43,690 文・約 143万 文字） |

### つぎの ループの 候補
- **クイズの a_e と 授業の a…e**: フォニックスの ステップは「a…e（マジック e）」、クイズの 選択肢は「a_e」。1年生には おなじ ものに 見えない かも しれない（見た目だけ そろえる。ロボットは ラベルの 文字で さがすので いっしょに なおす）。
- こたえが ぜんぶ おなじ クイズ の のこり 31（L35 は a が 6回）と、2問だけ の もの 130。
- 正解だけ とても ながい いみの 問題（「ターミナル（くうこうの たてもの）」など 75）: かっこの せつめいを 選択肢に 出さない か、ほかにも つける。
- L401〜1200 の フォニックスは 6〜7 レッスンに 1つしか 読んで いない。つづきを 読む。
- めいれいの 問題の 8秒・習得率の 見せかた（オーナーの 判断）・おたからの お知らせ・6わり 正解の 子（ループ 27・28 の まま）。
- ほんものの iPhone: チェックリスト 18〜23。
- 2027-01 に `npm run tts:generate` → `npx tsx scripts/loop24-voice-audit.ts` → `npm run deploy:prod`（C: の のこり 約 6 GB。**さきに あきを つくる**）。
- sw.js の やめかた・#418・声の 耳での 確認は ループ 26 の まま。

## ループ 28（2026-12-16）

本番は ループ 27（eef7fb3）。さいしょの `npm run tts:generate`: 0 こ（1わりの とりおき・のこり 190,972）。
QA（種 2026121628・ブラウザ 2・なおす 前の ビルド）: **75/76**（`QA-loop28.md`）。おちた L1041 は ユニットテストを 同時に 回し、ソースも なおして いた ときの もの。あたらしい ビルドで やりなおすと とおった（**げんいんは たしかめて いない**）。なおした あとの ビルドで、かえた レッスンと テスト **25/25**（`QA-loop28-after.md`・L1041 も）。全画面（loop2-screens・L31・L57・L613・1年・4年・6年の 子）: **OK**。本番の きろく（READ ONLY・2日）: エラーは 確認の 道具の もの だけ・ご意見 0・登録の お子さま 0 人。
こんかいは ロボットでは わからない「**問題が 子どもに フェアか**」を 見た。L1〜45 の 問題を ぜんぶ 読み（ほかは 一部だけ）、見つけた かたちを 1,200 レッスン ぜんぶと テスト（種 2つ）で 数えた。数は わたしが 書いた きまり（`pictureClash.ts`・`unfairLetter`）で 数えた もの。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **絵を えらぶ 問題に 正解が 2つ あるように 見える**（birthday に 🍰、circle に 🔴、fish に 🦈）。レッスンで 377 問・テストで 250 問 | questions.ts・pictureClash.ts | 高 | なおした（どちらも 0）。mom と grandma など、くらべる ことを ならう 組は のこした |
| 2 | **ワールド2（L31〜60）は まんなかの 母音と ff ll ss zz を ならう のに、クイズは ぜんぶ「さいしょの おとは どれ？」**（cat → c。133 この ことば） | questions.ts | 高 | なおした（「まんなかの おとは どれ？」「おわりの つづりは どれ？」） |
| 3 | めいれいの 問題の 制限時間が どの 学年も 4秒。1・2年は ひらがなの 選択肢 4つを 読みきれない おそれ（まとめ・ボスでも 時間切れは ❌） | questions.ts | 高 | なおした（1・2年 8秒・3・4年 6秒・5・6年 4秒。スピードリスニングの 読む 問題も 1・2年は 7.5秒）。秒数は わたしの 見つもり |
| 4 | さいしょの おとの 問題に、おなじ おとの 文字（queen に q と k・box に x と s）が ならぶ | questions.ts | 中 | なおした |
| 5 | まだ ならって いない にた おとで ひっかける（L1 の apple に e・u） | questions.ts | 中 | なおした（4 と あわせて レッスン 7 → 0・テスト 4 → 0） |
| 6 | 1つの クイズ・テストで おなじ ことばを 2回 きく（15 レッスン・テスト 33） | questions.ts・arena.ts | 中 | なおした（0。アリーナも、ことばが たりる ときは 1回） |
| 7 | 文字の 解説に ほかの 文字の コツが まざる（s の 問題に a の コツ）・queen に q の コツが ない | letterTip | 小 | なおした（その 文字の ぶんだけ） |
| 8 | えさがしに どちらにも 見える 絵が ならぶ（L28 の birthday と party） | flashcardStep | 小 | なおした |
| 9 | museum の 解説が「カタカナでは ミュージアム・はくぶつかん」 | w28Phonics.ts | 小 | なおした |
| 10 | `npm run tts:generate`（毎ループ）: 0 こ | 声 | — | 2027-01（のこり 43,687 文・約 143万 文字） |

### つぎの ループの 候補
- L46〜1200 の 問題は **ぜんぶは 読んで いない**（数えた のは 上の かたちだけ）。つづきを 読む（`.tmp/dump28.ts` の ような 書き出しで 1回 50 レッスンずつ）。
- 2つに わけて よむ ながい ことば（L116〜120・L141〜145・L150 の 39 こ）の クイズは まだ「さいしょの おと」。「2つに わけると？」に かえられる。
- めいれいの 問題の 8秒が ほんものの 1年生に ちょうど よいか（家族の おためしで 見る）。
- 習得率の 見せかた（オーナーの 判断）・おたからの お知らせが ほぼ 毎日・6わり 正解の 子（ループ 27 の まま）。
- ほんものの iPhone: チェックリスト 18〜21。
- 2027-01 に `npm run tts:generate` → `npx tsx scripts/loop24-voice-audit.ts` → `npm run deploy:prod`（C: の のこり 約 3 GB。**さきに あきを つくる**）。
- sw.js の やめかた・#418・声の 耳での 確認は ループ 26 の まま。

## ループ 27（2026-12-16）

本番は ループ 26（6366d49）。さいしょの `npm run tts:generate`: 0 こ（1わりの とりおき・のこり 190,972）。
QA（種 2026121627・ブラウザ 2・なおす 前の ビルド）: **76/76**（`QA-loop27.md`）。全画面（loop2-screens・1年・4年・6年の 子・なおした あと）: **OK**。本番の きろく（READ ONLY・2日）: エラーは 確認の 道具の もの だけ・ご意見 0・登録の お子さま 0 人。
こんかいは **おうちの方の スマホ ＋ 子どもの タブレット（2台）・まいにち ひらく 家** と **はじめの 35日（12/20 → 1/23）** を たどった。あたらしい `scripts/loop27-devices.ts`（画面・なおす 前 1/6 → なおした あと 7 この 場面 ぜんぶ OK）と `scripts/loop27-firstmonth.ts`（まいにち／土日だけ／6わり 正解の 子 3人。画面は つかわず サービスだけ・12/12）。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **1日 1回の ログインの 入れかえの 返事が 電波で とどかないと、1分 あとには ログインが きれる**（ひらいて すぐ 画面を ロックした とき など。合い言葉・パスワードから やりなおし） | auth/session.ts | 高 | なおした（おなじ しるしの まま 30日 のばす。パスワードを かえた ときは いままで どおり 入れかえる） |
| 2 | **子どもが レッスンを して いる あいだに おうちの方が「1日の 回数」を へらすと、さいごまで やった レッスンが きろく されない** | completeLesson | 高 | なおした（24時間 いないに はじめた レッスンは のこる。つぎの レッスンは ひらかない） |
| 3 | おうちの方の ページを ひらいた まま つぎの 日に もどると、きのうの「今日」の まま・暗証番号なしで 見える | /parent | 中 | なおした（10分 いじょう か 日が かわったら 読みなおす。ご意見などを 書いて いる あいだは しない） |
| 4 | **電波なしで はじめた レッスン・テストの「だれ」が きょうだいで 共通** → とちゅうで きょうだいに かわると その 子の きろくに なる おそれ（ループ 26 の 候補） | lastLearner.ts・LessonPlayer・TestRunner | 高 | なおした（この 端末で さいごに マップを 見た 子。レッスンは 画面で 4/4・テストは ユニットテストだけ） |
| 5 | タブレットで クリアした レッスンを スマホの 古い マップから ひらくと、しらずに さいごまで やりなおす | LessonPlayer | 小 | なおした（「✓ もう クリアした レッスンだよ（おさらい）」） |
| 6 | **レポートと「6つの力」の「忘れかけの ことば」が、1回も きかれて いない ことばで うまる**（点が 0 なので いつも いちばん 上。L47 までの 709 この うち クイズと テストで きかれるのは 506） | mastery.ts | 中 | なおした（こたえた ことが あり、いま 75% 未満の もの だけ） |
| 7 | レポートの「忘れかけの ことば」で、フォニックスの ことばの 意味の ところに **口の 形の せつめい** が 出る（「tent（t は したを うわの はの…）」） | monthlyReport.ts | 中 | なおした（ことばだけ） |
| 8 | **総合習得率は まじめな 子でも さがる**（35日で 66% → 37%）のに、カードと レポートに わけが 書いて いない（「6つの力の平均」だけ） | ChildCard・PDF | 中 | なおした（「いま思い出せる度合い」・さがる わけを 1行）。**数の 出しかたは かえて いない** → 下の 候補 |
| 9 | まいにち ひらく 家は DB の ログインの 行が 1日 1つ ふえる（45日で 46） | Session | 小 | なおした（1つの まま） |
| 10 | `npm run tts:generate`（毎ループ）: 0 こ | 声 | — | 2027-01（のこり 43,687 文・約 143万 文字） |

### つぎの ループの 候補
- **習得率の 見せかた（オーナーの 判断）**: いまは「習った ことばを いま ぜんぶ 思い出せるか」。1回も きかれない ことば（約 3わり）は 0 点なので、どんなに がんばっても 100% に ならず、すすむほど さがりやすい。案: きかれて いない ことばを 平均に 入れない（数字は 上がる）か、「覚えた ことば」を 主に 見せる。
- **おたからの お知らせが 2週めから ほぼ 毎日 出る**（35日で 28回）。むかしの レッスンを 思い出す ための きまり（想起率 55% 未満が あれば かならず）どおり だが、「毎回 出ると なれて しまう」という もとの かんがえとは ちがう。家族の おためしで うるさいか きく。
- 6わり 正解の 子は 35日の うち 14日、その日の テストに 4回 おちて すすめなかった（計算だけ。画面では「かいせつ」が 出る）。ほんものの 子の ようすを 見て きめる。
- ほんものの iPhone: sw.js・ホーム画面の アイコン・マイク（ループ 25・26 の まま。チェックリスト 18〜20）。
- 2027-01 に `npm run tts:generate` → `npx tsx scripts/loop24-voice-audit.ts` → `npm run deploy:prod`（C: の のこり 約 3 GB。**さきに あきを つくる**）。
- sw.js の やめかた・#418・声の 耳での 確認は ループ 26 の まま。

## ループ 26（2026-12-15）

本番は ループ 25（58df3f4）。さいしょの `npm run tts:generate`: 0 こ（1わりの とりおき・のこり 190,972）。
QA（種 2026121526・ブラウザ 2・なおす 前の ビルド）: **76/76**（`QA-loop26.md`）。全画面（loop2-screens・レッスン L36・L613・L1105）: **OK**（なおした あとの ビルド）。本番の きろく（READ ONLY・4日）: エラーは 確認の 道具の もの だけ・ご意見 0・登録の お子さま 0 人。
ふつうに あそぶ ロボットでは 何も 出ないので、**電波が わるい とき** と **つかって いる あいだに アプリが あたらしく なった とき** を たどった。あたらしい `scripts/loop26-signal.ts`（Chromium・API を 切る／古い ファイルを 404 に する）: なおす 前は さいしょの 22 この うち 5 こ だけ OK → なおした あと **38/38**。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **ログインして いる 子が 電波なしで レッスンを ひらき、おわりまで 切れた まま だと「クリア！」が 出るのに きろくが のこらない** | LessonPlayer | 高 | なおした（「もういちど おくる」を 出す） |
| 2 | **ちからだめしの はじまりで 1回 しっぱい すると、だまって きろくの のこらない かも しれない テストが はじまる** | TestRunner | 高 | なおした（1回 やりなおす → だめなら「もういちど つなぐ」か「れんしゅうだけ」を えらぶ） |
| 3 | 電波なしで はじめて、おわりには ほぞん できた のに「きろくと コインは のこらないよ」と 出る | LessonPlayer・TestRunner | 中 | なおした |
| 4 | **マップが とどかないと、ログインして いる 子にも レッスン 1 から の マップが 出る**（きろくが きえた ように 見える） | /map | 高 | なおした（「いまは つながりにくいよ」＋ もういちど・電波が もどると じぶんで やりなおす） |
| 5 | **ステータス・シールちょう・アリーナ・としょかん・ずかんが、120 レッスン クリアした 子に 0 や 🔒 を 出す** | 5つの 画面 | 高 | なおした（おなじ カード） |
| 6 | 「だれが あそぶ？」が とどかないと 大きい ボタンが「おためしで あそぶ」だけ で、やりなおせない | /who | 中 | なおした |
| 7 | **つかって いる あいだに デプロイ すると、古い ファイルが 404 → エラー画面。「もう いちど」を おしても なおらない** | error.tsx・LessonSteps | 高 | なおした（1回だけ じぶんで よみなおす・ボタンも よみなおす） |
| 8 | おはなし・うた・年の ちからだめしが「よみこみちゅう…」の まま おわらない（フリートークも おなじ コード） | としょかん・/yearly | 中 | なおした（やりなおしの ボタン） |
| 9 | 電波なしで ひらくと ブラウザの エラー画面（ループ 25 の 候補）。ない ページは 英語の 404 で もどれない | sw.js・not-found | 中 | なおした（1回 ひらいた スマホなら「でんぱが とどかないみたい」が 出て、もどったら ひらく。sw.js は なにも ためて おかない ので、古い 画面は 出ない） |
| 10 | `npm run tts:generate`（毎ループ）: 0 こ | 声 | — | 2027-01（のこり 43,687 文・約 143万 文字） |

コードを よんで 見つけ、再現 しないで なおした もの: 電波なしで つくった アリーナ・たからばこの テストを、サーバーが べつの 問題で 採点する おそれ → その ときは スマホの 中で 採点する。

### つぎの ループの 候補
- **ほんものの iPhone で たしかめて いない**: sw.js（たしかめたのは Chromium だけ）・ホーム画面の アイコンと マイク（ループ 25）。チェックリスト 18〜20 の けっかを 見て なおす。
- sw.js を やめたい ときは、ファイルを けすのでは なく、なかみを `self.registration.unregister()` に して デプロイ する（けすだけ では 入れた スマホに のこる）。
- 電波なしで はじめた レッスンの「つづきから」の しるしは きょうだいで 共通（"local"）。おなじ レッスンを 2人で とちゅうに すると まざる。
- 2027-01 に `npm run tts:generate` → `npx tsx scripts/loop24-voice-audit.ts` → `npm run deploy:prod`（C: の あきを さきに）。
- #418（ループ 24 の まま）・声の 耳での 確認（L14・L113・L134・L254・L944・L945）。

## ループ 25（2026-12-15）

本番は ループ 24（462c74b）。C: の のこり 5.7 GB。さいしょの `npm run tts:generate`: 0 こ（1わりの とりおき・のこり 190,972）。
QA（種 2026121525・ブラウザ 2・なおす 前の HEAD の ビルド）: **76/76**（`QA-loop25.md`）。全画面（loop2-screens・1年 L35・4年 L612・6年 L1104・レッスン 3つ）: **OK**（なおした あとの ビルド）。本番の きろく（READ ONLY・2日）: エラーは 確認の 道具の もの だけ・ご意見 0・登録の お子さま 0 人。
ふつうに あそぶ ロボットでは 何も 出ないので、**家族が `FAMILY-TRIAL.md` の とおりに した とき**（ホーム画面に 追加 → 1か月 まいにち）を たどった。あたらしい `scripts/loop25-home.ts`（WebKit・navigator.standalone と うごかない 音声認識の まね）: なおした あと **18/18**。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **案内の とおり iPhone の ホーム画面に 追加すると、マイクの 練習が できない おそれ**: iOS 26 からは 追加した サイトが はじめから「Web アプリ」で ひらき（WebKit の ブログ）、そこでは 音声認識が ある ように 見えて うごかない（WebKit bug 225298・239816）。アプリは「マイクを『ゆるす』に してね」と まちがった 案内を 出すか、どの ことばでも 3回 ずつ まつ ことに なる | recognition.ts・SpeakCheck | 高 | なおした（Web アプリの ときだけ: 1回 ためして だめなら すぐ「いえたよ！」・ひらいて いる あいだ おぼえる・マップなどに「なおしかたを みる」。はじめから「だめ」とは きめない ので、iPhone が なおれば そのまま つかえる） |
| 2 | `FAMILY-TRIAL.md` と ご利用ガイドが その 追加の しかたを すすめて いた | docs・/guide | 高 | なおした（「Webアプリとして開く」を オフ・追加しなおしかた・合い言葉と ログインを もういちど きく わけ・チェックリスト 18・19） |
| 3 | **合い言葉の cookie が、まいにち つかって いても 入れた 日から 30日で きれる** → 1か月の おためしの おわりに、子どもが 1人で ひらくと 合い言葉の 画面で とまる | middleware・siteGate | 高 | なおした（画面を ひらいた とき のこり 23日 未満なら また 30日。ファイル・API・きれた もの・まえの 合い言葉では のばさない） |
| 4 | ホーム画面の アイコンは **追加した ときの 画面**（おうちの方の ページ・レッスンの とちゅう）が 毎回 ひらく。Android は アイコンの 絵も 小さい（manifest なし） | app/manifest.ts | 中 | なおした（start_url「/」・アイコン 192／512／maskable・display は minimal-ui ＝ Android で「もどる」が のこる） |
| 5 | アイコンの ファイルが 合い言葉の 中（スマホが cookie なしで とると 401） | siteGate | 小 | なおした（名まえの きまった 7つの ファイルだけ 外に） |
| 6 | **かいわの こたえの 候補に 🔊 が ない**: 英語を まだ 読めない 1・2年が、きかずに えらぶ（run19 の「えらぶ ことばには 🔊」。ループ 22・23 の 候補） | ConversationStep | 高 | なおした（候補 1つずつに 🔊・おしても おくらない。2つめ からの 候補も 声の 計画に: ＋約 1.5万 文字・2027-01。それまでは 機械の 声） |
| 7 | かいわの あいてが「Haruと おはなし しよう！」（ローマ字。1・2年は 読めない・すぐ 下の めあては「ハル」） | ConversationStep | 中 | なおした（ハル・リコ・キコ・ビリモ） |
| 8 | L21 に すすむと ワークブック No.1 の リンクが きえる（印刷して いない おうちは もう ひらけない） | /parent | 中 | なおした（1つ まえの No. も「復習用」で 出す） |
| 9 | おためしの しるし eq_trial を 画面（JS）が 入れて いた → iPhone の Safari は 7日で けす ことが あり、1週間 あけると スタート画面に もどる（きろくは のこって いる） | /api/trial | 小 | なおした（サーバーからも 入れる） |
| 10 | `npm run tts:generate`（毎ループ）: 0 こ | 声 | — | 2027-01（のこり 40,988 文・約 130万 文字） |

### つぎの ループの 候補
- **ほんものの iPhone で たしかめて いない**: #1・#2・#4（たしかめたのは WebKit の まね だけ）。「Webアプリとして開く」の スイッチの 名まえ・minimal-ui の ときの iOS の うごきは 調べもの と わたしの 知識。チェックリスト 18・19 の けっかを 見て なおす。
- ホーム画面の アイコンから 電波なしで ひらくと ブラウザの エラー画面（service worker が ない）。
- 2027-01 に `npm run tts:generate` → `npx tsx scripts/loop24-voice-audit.ts` → `npm run deploy:prod`。声の ファイルは 約 84,000 こに なる（C: の あきを さきに）。
- `.next-e2e` が 1.4 GB に なって いた（check:all の あと けして よい）。
- #418（ループ 24 の まま）・声の 耳での 確認（L14・L113・L134・L254・L944・L945）。

## ループ 24（2026-12-15）

本番は ループ 22（47ba222）の まま だった（ループ 23 は check:all の 12/14 まで PASS で、セッションの おわりと いっしょに きれた）。ループ 23 と 24 を いっしょに デプロイする。
QA（種 2026121524・ブラウザ 2・ループ 23 の ビルド）: **75/76**（`QA-loop24.md`）。レッスン・テストは 76 こ とも さいごまで できた。NG 1 は L1108 の hydration エラー #418（#7）。本番の きろく（`scripts/loop24-prod-watch.ts`・READ ONLY）: エラーは 確認の 道具の もの だけ・ご意見 0・登録の お子さま 0 人（家族の おためしは まだ）。
あたらしい 見かた: **エマ先生の mp3 42,881 こを ぜんぶ 波形で しらべる**（`scripts/loop24-voice-audit.ts`・鳴らさない）。いままでは「ファイルが ある・200 が かえる」しか 見て いなかった。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **確認の ブラウザに 音を けす きまりが なかった**（オーナーの SILENT MODE・12/15〜）。読み上げ（Windows の 声）と WebKit は `--mute-audio` だけ では たりない かも しれない | scripts/lib/browserLaunch.ts | 高 | なおした（54 スクリプトが おなじ 入口から。headless・--mute-audio・ページの 中の 音量 0。`loop24-silent.ts` で 3つの エンジンとも 音量 0・再生は すすむ。じかの import は テストで とめる） |
| 2 | **L944・L945 の 先生の 声 16 こが 0 バイト**（12/14 に C: が いっぱいに なった とき）。とちゅうで 機械の 声に かわる。`.data/tts` の 予備も 0 バイト。「L1〜L1098 は ぜんぶ ほんものの 声」は まちがい だった | 声 | 高 | なおした（`tts:generate -- --repair` で つくりなおし。クレジット 981） |
| 3 | **へんな 声 4 こ**: L14「Close your book. ×2」が 10.6 秒（ふつう 約 2 秒）・L254「Pour the syrup. ×2」6.4 秒・L113 Turtle 11.8 秒・L134 Calendar（なかに 3 秒の 無音） | 声 | 高 | なおした（つくりなおし。L113・L134 は クレジット 50） |
| 4 | 0 バイトの mp3 を「もう ある」と 見る・書く とちゅうで きれても のこる | tts-generate.ts | 高 | なおした（べつの 名前に 書いて 大きさを たしかめてから・500 バイト 未満は「ない」・ディスクが いっぱいなら とまる・デプロイの パックも とめる） |
| 5 | 本番の 声の 確認（loop19-prod-voice）が 200 だけ 見て いて 0 バイトに 気づかなかった | 道具 | 中 | なおした（大きさが 手元と おなじか） |
| 6 | **デプロイの アップロードが 毎回 1.8 GB・約 50分・とちゅうで きれると さいしょから**（ループ 16・18・19・20・22）。1月に mp3 が 約 81,000 こに ふえる | デプロイ | 高 | なおした（`npm run deploy:prod`: mp3 を 917 この パック〈2 MB ずつ〉に → tgz なし・おなじ パックは 送らない・きれたら つづきから。Vercel の ビルドで ひらき、1つでも ちがえば 失敗に する）。けっかは PROGRESS |
| 7 | React の hydration エラー #418（ループ 7・15・17 と あわせて 4回め。PC が 重い とき・レッスンは さいごまで できる） | ぜんたい | 小 | **なおして いない**。args が HTML なので ループ 17 の 見たて（かな ⇄ 漢字 ＝ 字の ちがい）では ない。HTML を こまぎれに おくる `loop24-hydration.ts` で **0/600**（再現 しない）。つぎに 出たら 画面と 時間が のこる ように した |
| 8 | public/tts と .data/tts で おなじ mp3 が 2 回ぶん（1.8 GB ×2）・C: の のこり 4.8 GB | PC | 中 | なおした（ハードリンク。パックを つくっても のこり 6.0 GB） |
| 9 | つくりなおした mp3 も、ブラウザは まえの ものを 1年 もって いる（immutable） | ttsConfig.ts | 中 | なおした（20 こ だけ URL に ?r=1） |
| 10 | この PC の Claude の ログインが 12/19〜12/22 に きれる（夜の ループが とまる） | PC | 高 | オーナー（`OWNER-TODO.md` の いそぎ） |

### つぎの ループの 候補
- 2027-01 に `npm run tts:generate` → **かならず `npx tsx scripts/loop24-voice-audit.ts`**（0 バイト・へんな 声）→ `npm run deploy:prod`。
- 声の ながさで 見つからない へんな 声（ちがう ことばを 言って いる など）は わからない。耳で きいて ほしい もの: L14・L113・L134・L254・L944・L945。
- #418: `QA` の きろくに 画面と 時間が 出たら、その 画面を しらべる。
- ループ 23 の のこり（ほんものの Android の LINE・かいわの 候補の ボタンの 声）。

## ループ 23（2026-12-15）

本番は ループ 22（47ba222）。C: の のこり 5.6 GB。さいしょの `npm run tts:generate`: 0 こ（1わりの とりおき）。
QA（種 2026121523・ブラウザ 2・HEAD の ビルド）: **76/76**（`QA-loop23.md`）。全画面（loop2-screens・1年 L35・4年 L612・6年 L1104）: **OK**（なおした あとの ビルド）。本番の エラーの きろく（12/13〜・SELECT だけ）: 確認の 道具の 2 つ だけ。
ふつうに あそぶ ロボットでは 何も 出ないので、ループ 22 の「かいわ だけ 機械の 声」の つづきで **レッスンの そと** を しらべた:
- `scripts/loop23-voicecover.ts`: まとめ・としょかん・チャンツ・ちからだめしで 読む 文の うち、エマ先生の mp3 が ある 数。
- `scripts/loop23-inapp.ts`: 家族が LINE の トークの リンクから ひらいた とき（Android の LINE の 中の ブラウザ ＝ 読み上げも 音声認識も ない。にせの 端末で）と ふつうの ブラウザ。なおす 前 **8/13** → なおした あと **13/13**。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **LINE の 中で ひらくと（Android）「きょうの まとめ」が ぜんぶ 無音**（mp3 0 かい）。ブラウザの 読み上げが ない と「おとが でない」と きめて いたが、エマ先生の mp3 は ならせる | RecapPlayer | 高 | なおした（mp3 が ならせれば 音あり。声の ない 行は 読む 時間を とる） |
| 2 | **LINE の 中で ひらいた ことに 気づけない**: マイクの 認識が なく、ログインも いつもの ブラウザと べつ | 入口の 画面・合い言葉の 画面 | 高 | なおした（「いつもの ブラウザで ひらく」ボタン〈openExternalBrowser=1〉を 合い言葉の 画面・/welcome・/login・/register・/who・/map に。レッスン中は 出さない） |
| 3 | **どの まとめも さいごの「Great job! See you tomorrow!」だけ 機械の 声**（2文を つないだ 行の mp3 が ない） | RecapPlayer | 中 | なおした（文ごとの mp3。L1 の まとめ: 機械の 声 2 → **0**） |
| 4 | **としょかん（おはなし 100・チャンツ 28）は mp3 が あっても かならず 機械の 声**（読みながら ことばを 光らせる speakTracked が ブラウザの 声 だけ） | tts.ts | 高 | なおした（mp3 が あれば それを ならし、ハイライトは 音声の 位置から・つぎの 行を さきに とる）。mp3 は まだ ほとんど ない → #6 |
| 5 | ちからだめしの「きく」も ブラウザの 声 だけ。LINE の 中では 何も きこえない まま 点が つく | ChoiceQuestion | 中 | なおした（mp3 が そろった 問題は エマ先生の 声。A / B の 会話は 声の 高さで わけるので ブラウザの 声の まま。どちらも ない ときは「この ブラウザでは おとが でないよ」） |
| 6 | まとめの 62 行・としょかん 2,333 文・ちからだめし 364 文が 声の 計画に ない（約 12.6万 文字） | ttsPlan・ttsExtra | 中 | なおした（本が ひらく レッスンの じゅんに 入れた。つくるのは 2027-01。のこり ぜんぶで 38,289 文・約 129万 文字 ＝ 約 62万 クレジット） |
| 7 | LINE で とどく 学習レポートの「PDFを ひらく」が LINE の 中で ひらく（PDF の ほぞんが うまく いかない ことが ある） | messaging.ts | 中 | なおした（いつもの ブラウザで ひらく。LINE の 送信は まだ オフ） |
| 8 | check:all の WebKit lesson1-robot が 10秒 待ちきれない（ループ 13・21・22） | e2eRobot（道具） | 小 | 見なおした（「とばす」で 4秒 かわらなければ もういちど おす・きろくに のこす）。**原因は たしかめて いない**（画面が うごいて クリックが はずれた と 思われる） |
| 9 | FAMILY-TRIAL.md に LINE で URL を 送る ときの ことが ない | docs | 小 | なおした（`?openExternalBrowser=1`・チェックリスト 17） |
| 10 | `npm run tts:generate`（毎ループ）: 0 こ（クレジットの のこり 192,003 ＝ 1わりの とりおき） | 声 | — | 2027-01 |

### つぎの ループの 候補
- 2027-01 に `npm run tts:generate`: かいわ・としょかん・まとめ・ちからだめし（L1 から）→ L1099〜。**public/tts が 約 43,000 → 81,000 こに ふえる**ので、アップロード（いま 約 50分・とちゅうで きれる ことが ある）を 小さく する ほうほうを さきに きめる。
- ほんものの Android の LINE で #1・#2（たしかめたのは LINE の 名のり〈UA〉と 読み上げ なし を まねた Chromium だけ）。
- #8 の きろく「とばすを もういちど おした」が 出るか 見る。
- としょかんの ことばを 1つ タップした ときの 声（授業に ない ことばは ブラウザの 声の まま）。
- ループ 22 の のこり: かいわの 候補の ボタンの 声・Slow 3G の 先生の 1つめの 9秒・レッスンの スクリプトを マップで さきに。

## ループ 22（2026-12-15）

本番は ループ 21（ceeb2c7）。C: の のこり 7.0 → 5.8 GB。さいしょの `npm run tts:generate`: 0 こ（1わりの とりおき）。
QA（種 2026121522・ブラウザ 2・HEAD の ビルド）: **76/76**（`QA-loop22.md`）。1回めは Docker の postgres の イメージが こわれて いて（ループ 18 から）`docker run` が 失敗し、はじまらなかった（下の #4）。
全画面（loop2-screens・1年 L35・4年 L612・6年 L1104）: **OK**。小さい スマホ（`loop11-taps --h 560 --play 1`）: tap 0・font 0・squeeze 0・fold 2（ループ 19 と おなじ）。本番の エラーの きろく（12/13〜・SELECT だけ）: 確認の 道具の 2 つ だけ。
ふつうに あそぶ ロボットでは 何も 出ないので、あたらしく 2つ しらべた:
- `scripts/loop22-wordaudio.ts`: 3G で、先生の じゅぎょうの あと カードが 出てから ことばの 音が 鳴るまで（ループ 20・21 の 候補）。
- `scripts/loop22-robotvoice.ts`: ほんものの 声が そろった はずの レッスン（L1〜L1098）を さいごまで あそぶ あいだに、ブラウザの 声（機械の 声）に なる 文。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **かいわ（ロールプレイ）の あいての ことばが、どの レッスンでも ぜんぶ 機械の 声**（L1 14 回・L35 15・L200 16・L612 20・L900 28・L1098 26）。run20 の ロールプレイ台本は 声の 計画（ttsPlan）に 入って いなかった。あいての 返事は「反応 ＋ つぎの セリフ」を つないだ もの なので、つないだ まま では 前もって つくれない。「L1〜L1098 は ぜんぶ ほんものの 声」は かいわ を のぞいた 数 だった | ConversationStep・ttsPlan | 高 | なおした（返事は 文ごとに mp3〈`speakSentences`。1つでも ない 文が あれば いままでどおり ぜんぶ 機械の 声〉・ロールプレイの 文〈台本・反応・お手本・おわり〉を 声の 計画に 文ごとに 入れた: 31,398 文・78万 文字。今月は とりおきの 上の 98 文字で L1 の 8 文 だけ。のこりは 2027-01 に L1 から） |
| 2 | **3G で ステップの 1まいめの カードが だまる**: ループ 20 の 先よみは「つぎの ことば」だけで、ステップの 1つめは 出てから とりに いく。先生の じゅぎょうの あとの 1まいめ: fast3g 867 ms（ほかの カード 280 ms）・**slow3g は 5秒 いじょう 音 なし** | LessonPlayer | 高 | なおした（いまの ステップの あいだに つぎの ステップの はじめの 3 こ〈カード・えさがし・めいれい・エマせんせいが いったら・はつおん・おとで えらぼう・フォニックス・クイズ〉を とる〈`stepFirstWords`〉。先生の セグメントに おしだされない べつの 置き場〈8 こ〉）→ fast3g **257 ms**・slow3g **361 ms** |
| 3 | #2 を すぐ とると、Slow 3G で 先生の 1つめの セグメントと 回線を とりあう（5秒 あとでも かさなった） | LessonPlayer | 中 | なおした（先生の じゅぎょうの あいだは 20秒 あと・ほかは 5秒 あと）。loop19-slownet: slow3g「はじめる → 音」2.25秒（ループ 19 と おなじ）・fast3g 0.15秒 |
| 4 | Docker は うごくが postgres:16 の イメージが こわれて いて（ループ 18 から）、QA・確認の 道具が「docker run に 失敗」で はじまらない（ループ 18〜21 は Docker が おちて いて たまたま embedded に なって いた） | scripts/lib/checkDb.ts | 中（道具） | なおした（docker run が 失敗したら embedded-postgres に うつる） |
| 5 | `tts:generate` の「音声が そろった レッスン」が かいわ を 入れると 0 に なる（L1 の かいわが まだ） | scripts/tts-generate.ts | 小（道具） | なおした（「かいわ いがい: 1098（L1〜L1098）」も 出す）。`loop19-prod-voice` も かいわを べつに 数える |
| 6 | `npm run tts:generate`（毎ループ）: さいしょ 0 こ → #1 の あと L1 の かいわ 8 文（98 文字）。のこり 35,586 文（L1〜の かいわ 約 78万 文字 ＋ L1099〜L1200 約 38万 文字） | 声 | — | 2027-01（今月の のこりは 1わりの とりおき） |
| 7 | 1つめの セグメントの 9秒（slow3g の 本番 では ない 手元）: なにかと 回線を とりあって いる（マップの 絵は ループ 21 で とめた） | /lesson | 小 | しらべて いない（候補） |

QA 76/76・全画面 OK。7こ（10こ そろわなかった）。

### つぎの ループの 候補
- 2027-01 に `npm run tts:generate`: かいわ（L1 から）→ L1099〜。おわったら `loop22-robotvoice` で 機械の 声が 0 に なるか。
- かいわの 候補の ボタン（子どもの セリフ）を タップした ときの 声（いまは 計画に お手本の 1つめ だけ）。
- Slow 3G の 先生の 1つめの セグメントの 9秒（#7）・レッスンの スクリプトを マップで さきに（ループ 21 #5）・public/tts の アップロード。
- check:all の WebKit lesson1-robot が 先生の じゅぎょうの「よく きいてね」（マイク なしの「もういちど／つぎへ」）で 10秒 待ちきれない（ループ 13・21・22 で 1回ずつ。もういちど で とおる）。ロボットの 待ちかたか アプリか しらべる。

## ループ 21（2026-12-15）

本番は ループ 20（837cd15）。C: の のこり 4.6 GB。`npm run tts:generate`: 0 こ（1わりの とりおき）。
QA（種 2026121521・ブラウザ 2・HEAD の ビルド）: **76/76**（`QA-loop21.md`）。全画面（loop2-screens・1年 L35・4年 L612・6年 L1104）: **OK**（はみ出し・こわれた 絵・エラー 0）。
ふつうに あそぶ ロボットでは 何も 出ないので、ループ 19・20 の 候補「Slow 3G で /lesson の はじめる まで 33秒」を しらべた。
あたらしい `scripts/loop21-lessonload.ts`（マップ → しゅっぱつ！ → はじめる の あいだの よみこみを ぜんぶ ならべる。`--mapwait` マップを 見る 秒・`--scrollwait` スクロールして から おすまで・`--all`）。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | **「しゅっぱつ！」まで スクロールすると マップの 上の 絵（15まい・約 700 KB）が よまれはじめ、おした あとも ぜんぶ さいごまで よむ**。レッスンの スクリプトと 回線を とりあい、Slow 3G で はじめる まで 29秒（はじめの 1回めの レッスン） | WorldMap | 高 | なおした（リンク・ステージを おしたら、まだ とどいて いない 絵の href / src を はずす → ブラウザが やめる〈15/15〉。出て いる 絵は そのまま） |
| 2 | おなじ スクロールで「としょかん」「シールちょう」「ちからだめし」の リンクが 画面に 入り、Next が 3 ページを さきよみ（1つ 約 55 KB ＋ スクリプト 約 110 KB）→ レッスンと とりあう | /map | 高 | なおした（しゅっぱつ！ 以外の リンクは prefetch={false}。アリーナ・まとめも） |
| 3 | 上の バーの「かわる」（/who）を どの ページでも さきよみ（約 55 KB） | AccountBar | 中 | なおした（prefetch={false}） |
| 4 | スクロールの すぐ あとに おすと、おした あとに 絵が 画面に ちかづいた と みて よみはじめる | WorldMap の useNear | 中 | なおした（でる とちゅうは あたらしく 出さない。いまの ページへの リンク〈下の メニューの マップ〉では とめない） |
| 5 | しゅっぱつ！ の さきよみは ページの 目じるし（1 KB）だけで、レッスンの スクリプト（約 170 KB）は おしてから よむ | /map → /lesson | 中 | なおして いない（Next の さきよみは スクリプトを よまない。スクリプトの わけかたを かえると /lesson の 予算 225/230 kB に ひびく） |
| 6 | 手元の /api/map が 260 KB・/tts/index.txt 252 KB（手元の next start は 圧縮 なし。本番は brotli） | はかりかた | — | しらべた だけ（手元の 3G の マップの 20秒は 本番より わるめ） |
| 7 | `npm run tts:generate`（毎ループ）: 0 こ。L1〜L1098 は ぜんぶ ほんものの 声・のこり 4,342 文（380,202 文字・L1099〜L1200）は 2027-01 | 声 | — | 予定どおり |
| 8 | C: の のこり 4.6 GB（5 GB 未満。.next/cache は さいしょに けした） | PC | 中 | .data/tts は けさない。check:all の あと .next/cache を けす |

マップ → はじめる（`loop21-lessonload`・L1・はじめての 子・マップを 20秒 見てから）: なおす 前 **slow3g 29.4秒・fast3g 7.5秒**（その あいだ 33〜40 こ・約 1,000 KB）→ なおした あと **slow3g 10.6〜10.8秒・fast3g 3.4秒**（203 KB。スクロールして 2秒 まってから おすと 絵 15 こを とちゅうで やめる）。

8こ（10こ そろわなかった。QA 76/76・全画面 OK）。

### つぎの ループの 候補
- レッスンの スクリプトを マップで さきに よむ（#5）。
- ことばの 先よみの 3G での 秒数（ループ 20 の まま）。
- public/tts を 1 回の アップロードで おくらない ほうほう（ループ 20 の まま）。

## ループ 20（2026-12-14〜15）

ループ 19 は check:all PASS（a368724）の あと、デプロイの アップロード中（22:30〜）に きれた。**本番は まだ ループ 18 だった**。
さいしょに ループ 19 の ビルドを デプロイ（22:55〜23:45）→ アップロード 50分の あと **「fetch failed」で 失敗**（DONE exit=1）。その あいだ vercel の CLI が メモリを つかい、あき メモリ 46 MB・QA の 1回めの next build が 何も いわずに 失敗した。
→ 2回めの アップロードは せず、ループ 19 と 20 を check:all の あと 1回で デプロイする ことに した。
QA（種 2026121520・ブラウザ 2・ことばの 先よみ 入りの ビルド）: **76/76**（`QA-loop20.md`・35分）。全画面（loop2-screens・1年 L35・4年 L612・6年 L1104）: **OK**（はみ出し・こわれた 絵・エラー 0）。
ふつうに あそぶ ロボットでは 何も 出ないので、ループ 19 の 候補「ことばの 音が おくれる」を なおした。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | ループ 19 の よわい 電波の 声の なおし が 本番に ない（ループ 19 が デプロイの とちゅうで きれ、ループ 20 の 1回めは fetch failed） | 本番 | 高 | check:all の あと デプロイ（PROGRESS に けっか） |
| 2 | ことばの 音（カード・なぞの カード・TPR・エマせんせいが いったら・はつおんの お手本・1・2年の「おとで えらぼう」）は 出てから mp3 を とりに いく → 3G では 1 こ 0.7〜3秒 だまる（ループ 19 の 見つもり） | LessonSteps・LessonGames | 中 | なおした（`prefetchSpeech`: つぎの 3 こ〈おとで えらぼう は いまと つぎの 問題の 選択肢〉を さきに とる。目じるし〈index.txt〉に ある ものだけ＝ 声の まだ ない L1099〜 で 404 を 出さない） |
| 3 | えさがし・クイズ（スピードリスニング も）の つぎの 問題の 音も おなじ | LessonGames・QuizRun | 中 | なおした（えさがしは つぎの 2 こ ＋ あとの カード 2 こ・クイズは つぎの 2 問〈書く 問題の ことば 1つは とらない〉） |
| 4 | さきに とった mp3 を もつ のは さいきんの 6 こ だけ → ことばを とると 先生の セグメントが おしだされる | ttsAudio.ts | 小 | なおした（16 こ。1 こ 10〜30 KB） |
| 5 | デプロイの アップロード（public/tts 1.8 GB・tgz）が 50分 かかり、とちゅうの ネットワークの きれで さいしょから やりなおし（ループ 16「Not authorized」・ループ 18・19 きれた・ループ 20「fetch failed」） | デプロイ | 中（道具） | しらべた だけ。tgz で ない デプロイは 15,000 ファイルの 上限・Blob は Hobby の 上限（`OWNER-TODO`）。アップロード中は ほかの 重い しごとを しない |
| 6 | vercel の CLI が アップロード中に メモリを つかい（あき 46 MB）、そのあいだの next build が エラーの 文 なしで 失敗 | PC | 小（道具） | ループ 19 #7 と おなじ。デプロイの あいだは ビルド・QA を しない |
| 7 | MORNING.md が ループ 16 の まま（「さいごの デプロイ ループ 16」「声 L1〜L748」） | docs | 小 | なおした（ループ 17〜20・声 L1〜L1098） |
| 8 | C: の のこり 3.4 GB（ビルドの あと） | PC | 中 | .data/tts は けさない。check:all の あと .next/cache を けす |
| 9 | `npm run tts:generate`（毎ループ）: 0 こ（つかえるのは 1わりの とりおきの 上の 99 文字）。L1〜L1098 は ぜんぶ ほんものの 声・のこり 4,342 文（380,202 文字・L1099〜L1200）は 2027-01 | 声 | — | 予定どおり |

10こ そろわなかった（QA 76/76・全画面 OK）。

### つぎの ループの 候補
- ことばの 先よみの 3G での 秒数（はかって いない。loop19-slownet は 先生の じゅぎょう だけ。カードまで すすめて「出た → 音」を はかる）。
- Slow 3G で /lesson の「はじめる」が 出るまで 33秒・/map 20秒（ループ 19 の まま）。
- public/tts を 1 回の アップロードで おくらない ほうほう（あたらしい mp3 だけ・レッスンごとに まとめる など）。

## ループ 19（2026-12-14）

ループ 18 は check:all PASS（E2E を もういちど で 14/14）の あと、デプロイの アップロード中に きれた（`.tmp/deploy18.log` は「Uploading…」まで）。**本番は まだ ループ 16 だった** → さいしょに ループ 18 の ビルド（b54c856）を デプロイ。
QA（種 2026121420・ブラウザ 2・ループ 18 の ビルド）: **52/76**（`QA-loop19.md`）。デプロイの アップロード（1.8 GB）と 同時で、あき メモリ 13 MB・確認用 DB（embedded-postgres）が とまり（P1001）、L462〜L826 の 20 こが「とちゅうで 止まった」。のこり 4 こ（L240・L243 の 問題の じゅんばん・L252・L257 の おくれ）も おなじ とき。
→ おなじ ビルドで おちた 24 こ だけ ブラウザ 1 → **24/24**（`QA-loop19-retry.md`・1 こ 約 40 秒）。アプリの こわれ では ない。
小さい スマホ（`loop11-taps --h 560 --play 1`）: tap 0・font 0・squeeze 0・fold 2（/parent の ながい ページ・6年の クリアの「まとめ（おまけ）」）。
こんかいの あたらしい 見かた: **よわい 電波（3G）で エマ先生の ほんものの 声が とどくか**（`scripts/loop19-slownet.ts`・CDP の Slow 3G / Fast 3G と おなじ 数・マップ → リンクで レッスン → 「はじめる」→ 60秒）。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | ループ 17・18 の なおし と 声 L749〜L1098 が 本番に ない（ループ 18 が デプロイの とちゅうで きれた） | 本番 | 高 | デプロイ（b54c856・READY）。`scripts/loop19-prod-voice.ts`: 本番で L1・L749・L800・L944・L1098 の mp3 が ぜんぶ とどく（L1099 は 29/49） |
| 2 | **Slow 3G で さいしょの レッスンが ぜんぶ ブラウザの 声**。マップで 目じるし（/tts/index.txt）を よみはじめるが 絵と いっしょで 15秒で おわらず、とちゅうで すてて「2分 よまない」→ レッスンでは 目じるし なし（mp3 は ぜんぶ あるのに「hello」が 機械の 声） | src/lib/speech/ttsAudio.ts | 高 | なおした（待ち 90秒・しっぱいの あと 20秒で もういちど・fetch の priority high） |
| 3 | 目じるしが まだ とどかない あいだは どの 文も ブラウザの 声（ぜんぶ ある L1〜L1098 でも） | ttsAudio.ts の ttsUrlFor | 高 | なおした（目じるしが まだ なら その 文の mp3 を ためす〈ttsGuessUrl〉。ない 文・オフラインは <audio> の エラーで すぐ ブラウザの 声） |
| 4 | さきに とった mp3 を <audio> が もういちど ダウンロード（HTTP の キャッシュを つかわない）→ セグメントごとに Fast 3G 約 1秒・Slow 3G 約 3秒 だまる | ttsAudio.ts の prefetchTts | 中 | なおした（さきに とった mp3 は blob: の URL〈さいきん 6 こ〉で ならす。src には #もとの パス を のこす） |
| 5 | 「はじめる」の あと さいしょの mp3 を おしてから よみはじめて いた（Fast 3G で 約 1.5秒 だまる） | useTeacherPlayer | 中 | なおした（目じるしが とどいたら さいしょの セグメントを さきに とる。4秒 たっても とどかなければ ためしに とる。1回めの check:all で、すぐ ためすと 声の まだ ない L1099〜 で 404 → スモーク 124/1 だった ので 4秒 に。スモークは /tts/audio/*.mp3 の 404 を こわれた リンクに しない） |
| 6 | QA で 確認用 DB が とまると、のこり ぜんぶが「とちゅうで 止まった」に なる（ループ 19 で 20 こ） | scripts/qa-play.ts | 小（道具） | なおした（P1001・ロボットの `db.…` が つながらない → DB が もどるまで〈さいだい 3分〉まって 1 回 やりなおす。だめなら「確認用 DB が とまった」と 書く） |
| 7 | この PC の メモリ（8 GB・あき 0.1〜0.3 GB・圧縮 2.9 GB）。デプロイ・ビルド・QA を かさねると ビルドの コンパイル 17.7 分・DB が とまる | PC | 中（道具） | 重い しごとは 1つずつ（デプロイの アップロード中は QA しない）。ほかの アプリ（Windows Update・WSL・ブラウザ）は さわらない |
| 8 | C: の のこり 4.2 GB（5 GB 未満） | PC | 中 | .data/tts は けさない。つぎの ループの はじめに .next/cache（1.1 GB）を けす か、オーナーに ディスクの そうじ（OWNER-TODO の まま） |
| 9 | 手元の next start は /tts/index.txt を 圧縮しない（252 KB）。本番は brotli 166 KB（`cache-control: private, max-age=300`） | はかりかた | — | しらべた だけ（手元の 3G の 数字は 本番より わるめ） |
| 10 | `npm run tts:generate`（毎ループ）: こんかい つかえるのは 99 文字（1わりの とりおき）。L1〜L1098 は ぜんぶ ほんものの 声・のこり 4,342 文（380,202 文字）は 2027-01 | 声 | — | 予定どおり（PROGRESS に けっか） |

Slow 3G / Fast 3G / wifi の「はじめる」→ 音（`loop19-slownet`）: なおす 前 slow3g は ブラウザの 声だけ（mp3 0）・fast3g 1.5秒 → なおした あと **slow3g 2.4秒・fast3g 0.17秒・wifi 0.15秒・3つとも ブラウザの 声 0**。

### つぎの ループの 候補
- ことばの 音（カード・クイズの 🔊・きいて えらぶ）は さきに とって いない → Fast 3G で 1 こ 約 0.7秒・Slow 3G で 2〜3秒 おくれる はず（はかって いない）。いまの 問題の つぎの ことばを prefetchTts。
- Slow 3G で /lesson の「はじめる」が 出るまで 33秒・/map 20秒（JS と 絵）。/tts/index.txt（本番 166 KB）を レッスンごとに わける か。
- `docker pull postgres:16`（この 実行では 許可が いる）・ディスク・ループ 18 の のこり（560px の「🎤 いってみる」・よこむきの /pricing・ほんものの iPhone）。

## ループ 18（2026-12-14）

ループ 17 は check:all（E2E 321 OK / 5 NG・PC が 重い とき の ロボットの 時間切れ）の あと、自動の コミット（12:48）で きれた。**ループ 17 の なおしは 本番に ない**。
PLAN の「Update Dec 14 voice」を さいしょに: `tts:generate` は「今月 つかいきった」と 見て いたが、ElevenLabs の 画面は 856,188 / 1,920,015。
QA（なおす 前・HEAD 4573c8f の ビルド）: 種 2026121419 の レッスン 60 ＋ テスト 16 → **70/76**（`QA-loop18.md`。おちた 6こ は ぜんぶ ロボットが 5〜10秒 おくれた・CPU 約 90%・TTS と 同時）→ 1つずつ（ブラウザ 1つ）で **6/6** ＋ そのまま ぜんぶの テスト（`QA-loop18-retry.md`）。
大きい 字（130%）の のこりは ループ 17 の loop11-taps の けっか（squeeze 12）から。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | `tts:generate` が クォータを まちがえて「今月は おわり・L749〜 は 1月」と して いた。API キーに User: Read が ない ので「カレンダーの 月に この スクリプトが つかった 文字」で 見つもる が、プランを 12/13 に 上げた とき ElevenLabs の クレジットは あたらしく なって いた（見つもり 1,800,078 ↔ ほんとう 856,188）。eleven_multilingual_v2 は 1 文字 1 クレジット | scripts/tts-generate.ts | 高 | なおした（`--quota-used N --quota-limit N` で 画面の 記録を manifest に・31日 有効・その あとは この スクリプトの ぶんを たす。character-cost ヘッダーも きろく）→ 声を L749〜 つくった（PROGRESS に どこまで） |
| 2 | **C: ドライブが 0 MB**（TTS の とちゅう・L944）。mp3 は .data/tts と public/tts に 2つずつ（1.5 GB ずつ）。ディスクの のこりの 大部分は この プロジェクトの 外 | PC | 高 | .next/cache（2.4 GB）と .tmp の 古い スクリーンショット（ループ 2〜16）を けして 3.9 GB。manifest は こわれて いなかった。お金を はらって 書けなかった 音声 約 30 文（約 2,500 文字）。OWNER-TODO に ディスクの こと |
| 3 | ディスクが いっぱいの とき Docker の postgres:16 の イメージが こわれた（blob が ない）。`docker pull` は この 実行では 許可が いる | 確認用 DB | 中（道具） | `CHECK_DB=embedded`（embedded-postgres）で QA・check:all（`.tmp/run-embedded.mjs`）。Docker の イメージは つぎに 許可が ある とき `docker pull postgres:16` |
| 4 | ループ 17 の なおし（大きい 字・360px の スマホ）が 本番に ない | 本番 | 高 | この ループで デプロイ |
| 5 | 大きい 字で としょかんの おはなしの 題が 4〜5行（⭐⭐⭐・🔒 と 絵に はさまれて 105〜118px） | /library | 中 | なおした（大きい 字の とき 絵を かくし、題は 1行ぶんの はば・⭐/🔒 は 下の 行。チャンツも） |
| 6 | 大きい 字で ステータスの「わすれかけモンスター」が 2列 → ことば（「Nice to meet you.」）が 48px・4行 | /dashboard | 小 | なおした（大きい 字の とき 1列） |
| 7 | 大きい 字で マップの おしらせの 題（「画面が映画のように パワーアップ！」）が 札と 日付に はさまれて 92px・4〜5行 | /map・/dashboard の おしらせ | 小 | なおした（題は 1行ぶん・日付は 下） |
| 8 | 大きい 字で ちからだめしの 4つの 説明（「20もん・会話の つづき…」）が 2列で 5行・立ち絵 120px の よこの ふきだし | /yearly | 小 | なおした（1列・立ち絵を かくす） |
| 9 | QA の 6こ（L57・L422・L859・L994・L996・L1122）: ロボットが 5〜10秒 おくれて ❌・L422 は 問題の じゅんばんが ずれた | QA | — | アプリの こわれ では ない（1つずつ 6/6。スクリーンショットは ふつうの 画面） |
| 10 | hydration #418（ループ 15〜17）: ループ 17 の 見たて（KanaModeProvider が 読みこみ 直後に かな ⇄ 漢字 を かえる）を `loop17-hydration.ts`（JS の 半分を 1.25〜3.75秒 おくらせる・きろく あり/なし）で **0/72** | ぜんたい | 小 | しらべた・再現 しない・なおして いない |

### つぎの ループの 候補
- `docker pull postgres:16`（許可が ある とき）。ディスクの のこりを まいかい 見る（5 GB 未満なら .next/cache・.tmp）。
- 声の のこり（PROGRESS の 数）は 2027-01（または ElevenLabs の あたらしい 記録を `--quota-used` で）。
- ループ 17 の のこり: 小さい スマホ（560px）の「🎤 いってみる」・よこむきの /pricing・ほんものの iPhone / Android。

## ループ 17（2026-12-14）

QA（なおす 前・HEAD 6c834f1 の ビルド）: 種 2026121417 の 乱数で えらんだ レッスン 60 ＋ テスト 16 → **76/76**（`QA-loop17.md`）。
ふつうに あそぶ ロボットでは 何も 出ないので、こんかいは 2つの あたらしい 見かたで しらべた:
1. **スマホの「もどる」**（iPhone の 左はしから スワイプ・Android の もどるボタン）: あたらしい `scripts/loop17-back.ts`。おうちの方が 子どもに わたした あと 子どもが「もどる」を 2〜3回・レッスンの クイズで もどる → すすむ・まとめテストの 4問めで もどる → すすむ・クリアの 画面で もどる → すすむ。
   → **アプリの もんだい なし**（4/4。1回めの ✖ は ロボットが「おかえり！ … つづきから ▶」を おして いなかった だけ）。おうちの方の 中身は 見えず、きょうだいを 消す API は 403・レッスン・テストは つづきから・コインは 2回 入らない。
2. **スマホの 字を 大きく した 家**（ブラウザの 基本の 字 130%。おじいちゃん・おばあちゃんの スマホ・Android の「文字サイズ」）: `scripts/loop11-taps.ts --font 130`（CDP の Page.setFontSizes で ほんものの 設定と おなじ に。rem と メディアクエリの em が かわる）と あたらしい「squeeze」（字の 箱が 3文字より せまくて 3行 いじょう・6文字より せまくて 4行 いじょう＝「と/め/る」「。」が 行の はじめ）。
   なおす 前（130%・画面だけ）: tap 0・wide 0・**squeeze 22**。なおした あと（130%・レッスンも あそぶ）: **squeeze 12**（レッスン・テスト・まとめは 0。のこりは としょかんの 題・ステータスの かざり・おしらせ）。
   さいしょ CSS で html の 字を 130% に して はかったら、globals.css の「max-width: 18em」（FINAL 10 の 大きい 字の ルール）が はたらかず、まちがった 結果（ステータスの バッジが はみ出す）に なった → CDP に かえて はかりなおした。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | 大きい 字の スマホで、上の バーの 子どもの 名前が「ハ‥」「ソ…」（1文字）。きょうだいの「ハナ」「ハル」が おなじに 見え、だれの きろくで あそぶか わからない | ぜんぶの 子どもの 画面の 上 | 高 | なおした（名前は 4文字ぶん とる・「かわる」は 1行・「おうちの かた」は 2行に なれる。漢字の「おうちの方」は wbr。130% で「ユイさん」） |
| 2 | 大きい 字で、レッスンの はじめの ひとこと（「まずは わたしの じゅぎょう。…」）が 「わかった」の よこで 4〜5文字の たての 列（7行）・「。」が 行の はじめ | /lesson（毎日 さいしょに 見る） | 中 | なおした（文に 11字ぶんの はば・入らなければ ボタンは 下の 行） |
| 3 | 大きい 字で、まとめの「⏸ とめる」が「と/め/る」の たて 1文字ずつ・時間が 2行 | /recap | 中 | なおした（字は 1行・入らなければ ボタンの 列が 下の 行） |
| 4 | 大きい 字で、テストの ながい 選択肢（6年の めいれい「りょうてで 大きな スイッチを おして！」）が 2列で 6〜7行（「で」「を」だけの 行） | /test・レッスンの 反射クイズ | 中 | なおした（ながい 選択肢は 大きい 字の とき 1列・lt-col-grid） |
| 5 | **ふつうの 字でも** 360px の スマホ（Android・iPhone SE）で、テストの ながい 選択肢が 90px・5行（2列） | /test | 中 | なおした（はば 380px 以下は ながい 選択肢を 1列。ひろい 画面・みじかい 選択肢は 2列 の まま） |
| 6 | 4〜6年の かいわで、立ち絵（120px）の よこの ふきだしが 360px の スマホで 101px・5行、大きい 字で 137px・10行 | /lesson の かいわ | 中 | なおした（380px 以下と 大きい 字では 立ち絵を かくす〈lt-hide〉。名前は 上に ある） |
| 7 | 大きい 字で「🔊 おてほん」「🧊 フリーズ」が 3行（ボタンが 2つ よこ ならび） | /lesson の はつおん・うごこう | 小 | なおした（大きい 字の ときは たてに 2つ〈lt-col〉） |
| 8 | 大きい 字で ステータスの 題が「ぼうけんのステー/タス」と ことばの とちゅうで 切れる | /dashboard | 小 | なおした（「ぼうけんの ステータス」） |
| 9 | コインの 数を ブラウザの ことばで 書いて いた（toLocaleString()）。サーバーと ブラウザで ことばが ちがうと 字が かわる（hydration #418 の 原因に なりうる。日本の ブラウザでは おなじ） | CoinBadge | 小 | なおした（ja-JP に きめた）。#418 の 原因 そのもの かは わからない |
| 10 | `npm run tts:generate`（毎ループ）: 1 文（80 文字）つくって 今月の 上限（1わりの とりおき） | 声 | — | 予定どおり。L1〜L748 は ぜんぶ ほんものの 声・のこり 18,241 文は 2027-01 |

しらべかたの なおし: `loop11-taps.ts` に `--font`・「squeeze」・`tests/loop17.test.ts`。CSS の `line-break: strict` は keep-all ＋ overflow-wrap:anywhere の「。」の 行頭を ふせげない（Chromium・WebKit で ためした）ので、せまい 箱を つくらない ほうで なおした。

### つぎの ループの 候補
- 大きい 字の のこり: としょかんの おはなしの 題（2〜3列の カードで 4〜5行）・ステータスの なかまの あいさつ（47〜55px）・マップの おしらせ「画面が映画のように パワーアップ！」。あつめた ものを 見る 画面 なので こんかいは のこした。
- 小さい スマホ（560px）の レッスンの「🎤 いってみる」・クリアの「きょうの まとめを みる（おまけ）」（ループ 12 からの のこり）。
- hydration #418（ループ 16 の 候補の まま）・よこむきの /pricing・ほんものの iPhone / Android（FAMILY-TRIAL.md）。
- `npm run tts:generate` は 2027-01。

## ループ 16（2026-12-14）

ループ 15 は 2回めの check:all の とちゅう（03:52・ちがう ブラウザの firefox）で きれた。1回めの デプロイ（ループ 13 までの なおしと 声 L1〜L748）は 01:30 ごろ おわって いたが、**ループ 15 の #10（さいしょの 22秒が 機械の 声）の なおし（cae3260）は 本番に ない**。2回めの check:all の E2E は 344/1（W5 L125 で React の hydration エラー #418）。
QA（なおす 前・HEAD の ビルド）: 種 2026121416 の 乱数で えらんだ レッスン 60 ＋ テスト 16 → **76/76**（`QA-loop16.md`）。さいしょの 1回は ビルドの すぐ あと「ポート 5544 を ほかの なにかが つかっている」で はじまらなかった（下の #4）。
全画面（loop2-screens・1年 L35・4年 L612・6年 L1104・360×780）: はみ出し・こわれた 絵・エラー 0。高さで 目立ったのは 6年の /stickers **13,112px**（/map 19,406px は マップ・/library 9,537px）。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | ループ 15 の 声の なおし（レッスンの「はじめる」の あと さいしょの ことばが 機械の 声）が 本番に ない（ループ 15 が 2回めの デプロイの 前に きれた） | 本番 | 高 | この ループで デプロイ（PROGRESS に けっか） |
| 2 | シールちょうで 下の ほうの シールを タップすると、ことば（「table ＝ テーブル」）が いちばん 上の カードに 出る＝画面の 外。声だけで 字が 見えない | /stickers | 中 | なおした（えらんだ シールの ことばは 画面の 上に のこる〈sticky〉。タップの あと y 8px / 780） |
| 3 | 4年の おわり〜6年の 子の シールちょうが 27 ワールド・800まい ぜんぶ ひらいて 13,112px（ループ 10 の アリーナと おなじ） | /stickers | 中 | なおした（あたらしい 3 ワールド＋「まえの ワールドの シールも みる（Nこ）」→ 2,384px） |
| 4 | QA・確認の 道具が ビルドの すぐ あと「ポート 5544 を ほかの なにかが つかっている」で とまる（`docker info` が PC が 重くて 20秒を こえ → Docker なし と みて embedded に うつり、きれた ループ 15 の eq-check-db〈2時間 うごいて いた〉に ぶつかる） | scripts/lib/checkDb.ts | 小（道具） | なおした（5544 が ふさがって いる ときは もういちど 90秒 まつ。この ループの QA は のこった DB を CHECK_DB_URL で つかった） |
| 5 | 6年の 子の としょかんで、あたらしい おはなし（いまの ステージ）が ステージ 1 から ならんだ 一覧の いちばん 下（9,500px） | /library | 小 | なおした（いまの ステージを いちばん 上・まだ ひらいて いない つぎの ステージは さいご。「きょうの おすすめ」は いままでどおり） |
| 6 | React の hydration エラー #418 が まれに 出る（ループ 15 の E2E W5 L125・ループ 7 の QA L712。どちらも PC が 重い とき。レッスンは さいごまで できた） | ぜんたい | 小 | **しらべた・なおして いない**: あたらしい `scripts/loop16-hydration.ts`（CPU 6〜8倍 おそい・2つ 同時・8 画面 × 20）で **0/160**。本番の エラーの きろく（ErrorEvent・12/1 から・読むだけ）にも #418 は 0（あるのは 確認用の テストの 文 だけ）。原因の コードは 見つからなかった |
| 7 | `npm run tts:generate`（毎ループ）: 1 文（49 文字）つくって 今月の 上限（1わりの とりおき）で とまった | 声 | — | 予定どおり。L1〜L748 は ぜんぶ ほんものの 声。のこり 18,242 文は 2027-01 |

10こ そろわなかった（QA 76/76・全画面 0 で、ほかに 目立つ ものが なかった）。

### つぎの ループの 候補
- hydration #418: もう一度 出たら、その とき の 画面と 時刻を のこす（E2E の 失敗の しょうこは もう ある）。本番の ErrorEvent に 出るか 見る。
- 小さい スマホ（560px）で レッスンの「🎤 いってみる」が 画面の 下の はし（ループ 12 の のこり）。
- よこむきの /pricing の「無料ではじめる」が 357px（大人むけ）。
- /gacha（ずかん）7,375px・/library 9,500px は ながい まま（あつめた ものを 見る 画面 なので のこした）。
- `npm run tts:generate` は 2027-01。ループ 10 の のこり: /map の フォントの CSS・ほんものの iPhone / Android。

## ループ 15（2026-12-13〜14）

ループ 13 は check:all PASS の あと、デプロイ・PROGRESS の 前で きれた。ループ 14 は check:all の とちゅう（E2E が 13 NG・CPU 100%・確認用 DB の P1001）で きれた。**本番は まだ ループ 11（7893f84）**＝ループ 12・13 の なおしと エマ先生の 声 L1〜L748 は 本番に ない → この ループで いっしょに デプロイ。
QA（なおす 前・ループ 13 と おなじ コードの ビルド）: 種 2026121315 の 乱数で えらんだ レッスン 60 ＋ テスト 16 → **69/76**（`QA-loop15.md`）。おちた 7こ（L369・L377・L882・L931・L1103・L1160・L1172）は ぜんぶ「クリア」まで いった が、反射クイズ（tpr_reflex）で ロボットが 10秒 おくれて ❌（その あと 1つ ずれて こたえた）。
その とき この PC では **ほかの プロジェクトの 動画ツール（Remotion Studio・ポート 3000・22:19 から）** が うごいて いた（ループ 14 の CPU 100% も おなじ ころ）。L369・L377 の ころは わたしも vitest と ディスクの 大きさの 計算を 同時に うごかした（わたしの ミス）。おなじ ビルドで 7こ だけ ブラウザ 2つ で → **7/7**（`QA-loop15-retry.md`）。アプリの こわれ では ない と みた。
こんかいは **スマホの キーボード（iPhone の Safari）** を はかった: あたらしい `scripts/loop15-keyboard.ts`（キーボードが 出た ときに 見える 高さ 360px〈iPhone 13〉・290px〈iPhone SE〉を ページの 位置から 計算。登録・ログイン・おうちの方・4年 L613・6年 L1105 の レッスンと まとめ・ボス・アリーナ・としょかんの フリートーク）。
なおす 前: 英語の 欄の 自動修正 1（かいわ）・かいわで あいての ふきだしが 画面の 上（-276〜-172px / 360）。「こたえる」「登録する」が キーボードの うら 18 は ぜんぶ Enter（キーボードの「完了」）で おくれる ので もんだい なし と した。
なおした あと: attr **0**・フリートークで 入力欄に フォーカス → あいての さいごの ことばが 入力欄の 110px 上 **2/2**・2かい おくれた。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | 3年 いじょうの かいわで キーボードを 出すと、あいての さいごの ことば（しつもん）が 画面の 上に きえ、見ないで 書く | /lesson の かいわ・としょかんの フリートーク | 高 | なおした（入力欄に フォーカスしたら 入力欄の すぐ 上に「Haru: …🔊」。いちど 出したら けさない＝「おくる」が うごかない） |
| 2 | 登録の 画面の 暗証番号（4けた）が type="password" → iPhone の Safari が「強力なパスワード」を 入れる・暗証番号を アカウントの パスワードとして キーチェーンに 保存する おそれ（パスワード欄が 4つ ある）。iOS は password の 欄の autocomplete="off" を きかない | /register・/setup-pin・/forgot-pin・おうちの方の 設定 | 高 | なおした（text ＋ 数字キーボード ＋ ● で かくす CSS・パスワード管理の しるし）。**ほんものの iPhone では ためして いない**（FAMILY-TRIAL.md の #14） |
| 3 | ちからだめしの 書く 問題（文章）で iPhone の 自動修正が 子どもの つづりを なおす（採点が ふくらむ・かわる） | /yearly | 中 | なおした（autoCorrect off） |
| 4 | ちからだめしの 話す 問題の 入力欄（マイクが ない とき）も 自動修正・スペルの 下線 | /yearly | 小 | なおした |
| 5 | かいわの 入力欄の 自動修正（loop15-keyboard の attr 1） | /lesson の かいわ | 中 | なおした |
| 6 | スペルの 問題・かいわで キーボードの キーが「改行」（おくれるか わからない） | テスト・かいわ | 小 | なおした（「完了」「送信」） |
| 7 | ループ 12・13 の なおしと 声（L1〜L748）が 本番に ない（ループ 13・14 が デプロイの 前に きれた） | 本番 | 高 | この ループで デプロイ（PROGRESS に けっか） |
| 8 | ループ 12・13・14 の きろくが PROGRESS・MORNING に ない | docs | 中 | なおした |
| 9 | QA・E2E の 失敗の きろくが「CPU 100%」だけで、なにが 重いか わからない | scripts/lib/pcLoad.ts | 小（道具） | なおした（85% いじょうの とき 30秒ごとに CPU を つかう プログラムの 名前） |
| 10 | **本番で レッスン 1 の「はじめる」から 22.5秒 エマ先生の 声が でない**（さいしょの ことばが 機械の 声）。声の 目じるし（/tts/index.txt 174 KB）を レッスンを ひらいて から よみ、さいしょの セグメントは 1.5秒 しか またなかった。ループ 13 の デプロイの あと 本番で 見つけた（verify:prod の 声 ✖ を しらべて） | /lesson の 先生 | 高 | なおした（子どもの 画面で 3秒 あとに 目じるしを さきに よむ・さいしょの セグメントだけ 4秒 まつ）。手元の ほんものの 声（目じるしを 2.5秒 おそく）で 1.6秒・2.1秒・その 前の 機械の 声 なし（`scripts/loop15-voice.ts`）。本番は 2回めの デプロイの あと（PROGRESS） |

ついでに: 家族の iPhone の チェックリストに キーボードの こと 3つ（FAMILY-TRIAL.md の #14〜16）。verify:prod の 2つの ✖ は ロボットの 古い 前提（声を 6秒 しか またない・まとめを にせの 時計で すすめるが ほんものの mp3 は すすまない）→ 30秒まで まつ・まとめの 確認だけ mp3 を とめる。まとめを ほんとうの 時間で さいごまで は loop15-voice の recap（133秒・mp3 27かい）。

### つぎの ループの 候補
- この PC に ずっと うごいて いる `grep`（CPU 約 17,000 秒）・`tail`（約 4,000 秒）が ある（夜の 実行の 待ちの のこり と 思われる。プロセスの 一覧・停止は この 実行では 許可が いるので さわって いない）。オーナーが タスクマネージャーで 見て けして ください。
- よこむきの /pricing の「無料ではじめる」が 357px（大人むけ・課金オフの あいだは 家族は 見ない）。
- `npm run tts:generate` は 2027-01（今月の のこり 約 20万 文字は 1わり の とりおき）。
- ループ 10 の のこり: /map の フォントの CSS・/api/map 260 KB・ほんものの iPhone / Android。

## ループ 13（2026-12-12〜13）

12/12 に はじめて とちゅうで きれた（なおす 前の QA と なおし 5つ まで コミット）。12/13 に つづきから やった。ループ 12 の check:all は FAIL（E2E の 時間切れ・確認用 DB の P1001〈つながらない〉・PC が 重い とき。アプリの こわれ では ない と みた）で デプロイ して いない → ループ 12 の なおしも この ループで いっしょに デプロイ。
QA（なおす 前・コミット 2aa976e の ビルド）: 種つきの 乱数で えらんだ レッスン 60 ＋ テスト 16 → **76/76**（`QA-loop13.md`）。
こんかいは **iPad（768×1024）と よこむきの スマホ（740×360）** を はかった（`scripts/loop11-taps.ts --w --h`・あたらしい「wide」〈よこの はみ出し〉）。ほかに 12/13 の PLAN の「家族で 1か月」: loop6-parent（登録 → きょうだい → 設定 → 子どもに わたす → パスワードを 忘れた）・loop4-family・loop5-months と、エマ先生の 声（`npm run tts:generate`）。
なおした あと（12/13 の ビルド）: iPad tap **0**・font **0**・wide **0**・fold 3（/parent〈大人むけの ながい ページ〉・おはなしの タブ 916px・レッスンの「つぎへ」が 画面の 下の はし 992px〈とちゅうの 一瞬〉）。よこむき tap **0**・font **0**・wide **0**。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | オーナーが ElevenLabs を Scale に 上げても `tts:generate` が 0 文字で おわる（前に 見つもった「creator」を manifest に のこして つかいつづけて いた） | scripts/tts-generate.ts | 高（声） | なおした（ほんとうに つくる ときは 毎回 さいしょの 1 文の ヘッダーで 見つもる）→ 25,185 文・1,709,994 文字（のこり 1 わり）。**本物の 声が そろった レッスン 67 → 748（L1〜L748 つづけて）** |
| 2 | 声が ふえて /tts/manifest.json が 725 KB（gzip 437 KB）。ブラウザは 6 秒で あきらめ、2 分 ブラウザの 機械の 声。よわい 電波の スマホでは さいしょの 文が 機械の 声に | src/lib/speech/ttsAudio.ts | 高 | なおした（ちいさい 目じるし `/tts/index.txt` 170 KB・gzip 109 KB。ない ときは manifest。待ち 15 秒） |
| 3 | よこむきの スマホで 下の メニューが 約 100px（画面の 3わり）。まとめの「とめる」が メニューの うら | ぜんぶの 子どもの 画面 | 中 | なおした（高さ 500px 以下の よこむきは 顔の 絵を けして 1行・40px） |
| 4 | よこむきの スマホで おはなしの「▶ よみきかせ」が メニューの うら（292px / 360px） | /library/story | 中 | なおした（題の 絵を けし、そうさを 1行に） |
| 5 | 小さい スマホで 料金ページの「無料ではじめる」が 681px（料金の 表の 下） | /pricing | 中 | なおした（料金の すぐ 下） |
| 6 | iPad で レッスン・まとめの ステップの 名前が 10px | /lesson・/recap | 小 | なおした（11〜12px） |
| 7 | iPad で まとめの「マップへもどる」が 1行に なり おせる 高さ 20px | /recap | 小 | なおした（40px） |
| 8 | 「ご意見」の リンクが 20px（家族の ご意見の 入り口） | /lesson の クリア・/parent | 小 | なおした（40px） |
| 9 | QA・E2E が PC の 重い ときに とまっても、その とき PC が どう だったか のこらない（ループ 2・7・9・12 で 毎回「PC が 重い と みた」） | scripts/qa-play.ts・scripts/e2e-check.ts | 小（道具） | なおした（`scripts/lib/pcLoad.ts`: 失敗の とき 前 3分の CPU・メモリ） |
| 10 | 声の ファイルが 29,000 に なり、Vercel の CLI の 1 回の アップロード 15,000 ファイルを こえる | デプロイ | 高（デプロイ） | `--archive=tgz` で デプロイ（下の PROGRESS に けっか） |

ほかに: `docs/final/FAMILY-TRIAL.md`（家族で 1か月 ためす メモ・iPhone の チェックリスト）を 書いた。

### つぎの ループの 候補
- `npm run tts:generate` を 来月（2027-01）: のこり 18,244 文（L749〜）。ElevenLabs の 記録は 読めない キーなので、プランは ヘッダーで 見つもる。
- 小さい スマホ（560px）で レッスンの「🎤 いってみる」が 画面の 下の はし（ループ 12 の のこり）。
- よこむきの /pricing の「無料ではじめる」が 357px（大人むけ）。
- ループ 10 の のこり: /map の フォントの CSS・/api/map 260 KB・ほんものの iPhone / Android（FAMILY-TRIAL.md の チェックリストで オーナーに おねがい）。

## ループ 12（2026-12-12）

QA（なおす 前・コミット 3e61ec4 の ビルド）: 種 2026121221 の 乱数で えらんだ レッスン 60 ＋ テスト 16 → **74/76**（`QA-loop12.md`）。
おちた L285・L225 は 1分ほど ちがいで 2つの ブラウザが 同時に とまった（画面の 絵が 45秒 とれない・L285 は 画面の 文字も とれない。1つ 157秒・270秒。ほかの レッスンも 43秒 → 119秒と だんだん おそく なった）。おなじ ビルドで 2つだけ 2回ずつ → **4/4**（`QA-loop12-retry.md`。わたしの ミスで `--only lessons` を わすれ、テスト 50 も うごいた: 49/50。おちた mini-131-135 は 確認用 DB の P1001〈つながらない〉と 同時）。
ループ 11 の「つぎの 候補」（おうちの方の 小さい 字・料金ページの リンク・/recap の ボタン）に くわえて、こんかいは **小さい スマホ（360×560。iPhone SE の Safari くらい）で ひらいた 1まいめに おもな ボタンが あるか** を はかった:
`scripts/loop11-taps.ts --h 560`（あたらしい「fold」: スクロール 0 で `.btn-coin`・`.btn-primary` が 下の メニューの うら・1つも 見えない）。
小さい 字・ボタンの なおす 前は ループ 11 の さいごの 数（780px で 11・27）。560px の 1回めは #1・#4〜#10 を なおした あとの ビルドで: tap 0・font 0・fold 5（/welcome・クリアの「まとめテストへ」・/pricing・/parent）。/recap の そうさは `.btn-primary` だが ステージの 下で スクロール 0 の とき 画面の 外だった（ループ 11 の 780px の スクリーンショットで 目で 見た）。
#2・#3 を なおした あと（560px）: tap **0**・font **0**・fold 3（/pricing と /parent は 大人むけの ながい ページ・クリアの「きょうの まとめを みる〈おまけ〉」）。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | まとめの「とめる」「さいしょから」「おと」が ステージの 下（スマホでは 下の メニューの うら）。はじめは 見えず、とめたい 子・音を けしたい 子が さがす | /recap | 高 | なおした（そうさの カードを ステージの 上に） |
| 2 | 小さい スマホで、レッスン クリアの「つぎのレッスンへ」「まとめテストへ」が 下の メニューの うら（510px） | /lesson の クリア | 高 | なおした（シール・あしたの ヒントは ボタンの あと） |
| 3 | 小さい スマホで /welcome（はじめての 家族の 入り口）の 1まいめに ボタンが 1つも ない（見出しの 絵が 画面の 半分） | /welcome（ほかの 見出しの 絵の 画面も） | 高 | なおした（たて 700px 以下の スマホは 絵を 画面の 4わりまで。上の 空を 切る） |
| 4 | おうちの方の ページの 10px の 字 15（7日の しるし・連続学習・総合習得率・今日のレッスン など） | /parent | 中 | なおした（12px） |
| 5 | おうちの方の ページの 目次（お子さまのようす・追加・設定・解約）が 30px | /parent | 中 | なおした（40px・字 14px） |
| 6 | 「← お子さまの画面へ」「← スタート画面へ」が 17px | /parent・/pricing・/login・/register・規約 | 中 | なおした（40px・字 14px） |
| 7 | 料金ページの 下の 規約 3つが 16px | /pricing | 小 | なおした（約 37px） |
| 8 | 「だれが あそぶ？」の「おうちの かた」が 30px | /who | 小 | なおした（40px） |
| 9 | ずかんの ランク名・小さい カードの ほし 10px（ループ 11 の のこり）・ちからだめしの けっかの「ごうけい」10px・ご意見の 1〜5・テストモードの しるし | /gacha・/yearly・/parent | 小 | なおした（11〜12px） |
| 10 | qa-play の 失敗の しょうこで 画面の 文字が とれない（`__name is not defined`。関数を わたすと tsx の しかけが 入る） | scripts/qa-play.ts | 小（道具） | なおした（文字列で わたす。なおした あとの QA で 文字が とれた） |

なおした あとの QA（種 2026121222）: **74/76**（`QA-loop12-after.md`）。おちた L1052・L1063 も 7秒 ちがいで 2つ 同時に とまり、画面の 絵が 45秒 とれない（文字は とれた: L1052 は「きいて よもう」の しつもん 2、L1063 は 先生の じゅぎょう。どちらも ふつうの 画面）。
おなじ ビルドで 2つだけ 2回ずつ → **4/4**（`QA-loop12-after-retry.md`）。なおす 前・あと とも「2つの ブラウザが 同時に 絵を 出さなく なる」形で、アプリの こわれ では なく この PC が いっしゅん とまる もの と みた（ループ 2・7・9 と おなじ）。

### つぎの ループの 候補
- QA で「2つの ブラウザが 同時に とまる」が なおす 前・あと とも 1回ずつ。ワーカーを 2 に へらす か、とまった 時刻の PC の ようす（CPU・メモリ）を のこす 道具。
- 小さい スマホの のこり: /pricing の さいしょの ボタンが 681px（料金の 表の 下）・レッスン中の「🎤 いってみる」が 1まいめの 下の はし（514px・L613）・クリアの「きょうの まとめを みる」。
- 「close」10（/stickers の 下の カードと 下の メニュー・おはなしの 文と メニュー）は スクロールすれば はなれる。
- ループ 10 の のこり: /map の フォントの CSS・/api/map 260 KB・loop8-words の のこり・ほんものの iPhone / Android。

## ループ 11（2026-12-12）

QA（なおす 前・コミット 61ca725 の ビルド）: 種 2026121211 の 乱数で えらんだ レッスン 60 ＋ テスト 16 → **76/76**（`QA-loop11.md`・1回で）。
ふつうに あそぶ ロボットでは 何も 出ないので、こんかいは **スマホで 子どもの 指が とどくか・字が 読めるか** を はかった: あたらしい `scripts/loop11-taps.ts`
（loop2-screens と おなじ 1年 L35・4年 L612・6年 L1104 の 子・360px・子どもの 15 画面 ＋ おうちの方 ＋ つぎの レッスンを ロボットが あそぶ あいだ 2.5秒ごと。
おせる ものの はば・高さが 32px 未満・11px 未満の 字・おせる もの どうしの 中心が 24px 未満）。
なおす 前: 小さい ボタン 36（子どもの 画面 22）・小さい 字 151（子どもの 画面 136。うち 100 は ずかんの 番号）。なおした あと: 11（子どもの 画面 2〈/who の「おうちの方」30px〉）・27（子どもの 画面 12〈ずかんの ほし・ランク名 10px〉）。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | レッスンの「◀ マップ」が 52×16px。レッスン中は 下の メニューを かくすので、ここが ゆいいつの 出口（1年の 子の 指では ねらえない） | /lesson・/test（52×17）・/yearly（60×19） | 高 | なおした（字は そのまま・おせる 高さ 40px） |
| 2 | 上の バーの「かわる」64×28px・「おうちの方」68×25px で 字が 10px（どの 画面にも ある） | ぜんぶの 子どもの 画面 | 高 | なおした（40px・字 12px。`.btn` が Tailwind の inline-flex より つよいので `!inline-flex`） |
| 3 | レッスン・まとめの「いまの ステップ」の 名前が 10px（12px の つもりが、おなじ 要素の text-[10px] が text-xs に かって いた） | /lesson・/recap の 上 | 中 | なおした（10px は ほかの ステップの 名前だけ） |
| 4 | はじめての 子の「？ つかいかた」が 76×16px | /map | 中 | なおした（40px・字 14px） |
| 5 | かいわの「きょうは とばす」102×20px・「ここで おわりにする」20px・クリアの「📒 シールちょうを みる」20px | /lesson | 中 | なおした（40px） |
| 6 | としょかんの「◀ としょかん」88×20px | /library の おはなし・チャンツ・かいわ | 中 | なおした（40px） |
| 7 | 「🤔 この えいご、へん？」が 16px | 先生の 字幕・ステップ・としょかん | 小 | なおした（32px。字は 小さい まま〈子どもが まちがえて おしすぎない ように〉） |
| 8 | ずかんの しぼりこみ（すべて・ブロンズ…）26px・小さい カードの 番号 9px・ほし 8px・ランク名 9px | /gacha | 小 | なおした（36px・11px・10px・10px） |
| 9 | 子どもの 画面の 10px の 字（おしらせの 日付と しゅるい・ステータスの 名前・先生の ステップの 名前・モンスターの とくちょう・「いま」）| /map・/dashboard・/lesson・/gacha・/who | 小 | なおした（11px） |
| 10 | いちばん 下の 規約の リンクが 17px（子どもの 画面にも 出る） | ぜんぶの 画面 | 小 | なおした（約 33px） |

なおさなかった: 先生の じゅぎょうの すすみぐあいの バー（30 パートで 1つ 2〜15px）は 動画の シークバーと おなじ もの として のこした（`data-tap-ok`。高さは 24px）。
「かさなり」7 は ぜんぶ 下の メニュー（画面に とまって いる）と その 時の スクロールの 位置で かさなった もので、スクロールすれば おせる。

### つぎの ループの 候補
- おうちの方の ページ（/parent）の 10px の 字（週の 曜日・連続学習 など 15）・30px の タブ・料金ページ（/pricing）の 下の リンク 16px。大人むけ なので こんかいは 子どもの 画面を さきに した。
- /recap: まとめの「とめる」「さいしょから」が はじめは 画面の 下（下の メニューの うら）。スクロールすれば 見える。
- ループ 10 の のこり: /map の フォントの CSS・/api/map 260 KB・loop8-words の のこり・ほんものの iPhone / Android。
- /api/trial の 二重作成（ループ 1 からの 候補）: ループ 5 で middleware が さきに cookie を 入れる ように なって いて、同時に とどいても 1人（`trialLearner.ts` の P2002 の ところ）。**もう なおって いる** ので 候補から はずす。

## ループ 10（2026-12-12）

QA（なおす 前・コミット b0ad447 ＋ 道具だけ なおした ビルド）: 種 2026121201 の 乱数で えらんだ レッスン 60 ＋ テスト 16 → **76/76**（`QA-loop10.md`。1回で・PC が 重く ならない ように ほかの しごとを 止めて）。
ふつうに あそぶ ロボットでは 何も 出ないので、こんかいは **スマホで さいしょに 気づく こと**（ひらく おそさ・ながい 画面）を はかった: あたらしい `scripts/loop10-map-weight.ts`（おためしの 子が /map を ひらく・CPU 4倍 おそい・キャッシュ なし）。
全画面: `loop2-screens`（1年 L35・4年 L612・6年 L1104 の 16 画面ずつ・360px）→ はみ出し・こわれた 絵・エラー 0。目で 見たのは マップ・レッスン・アリーナ・おうちの方（1年）。
loop8-words（計算だけ）: ことば 1つの はつおんで べつの 文を「いえた」38/10480・「I'm 〇〇ing.」5/12912・書く 1/989。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | /map を ひらくと、画面の ずっと 下（約 1,440px）の マップの 絵（木・かべ・シダ・クリスタル・宝箱・門・モンスター・ワールドの 入り口 約 30まい・900 KB）を すぐ ぜんぶ よむ。よわい 電波で 上の「きょうの クエスト」と とりあう | /map | 高 | なおした（マップが 画面の 250px 手前に きたら よむ。ステージの 宝玉・道・文字は いつも 出す） |
| 2 | どの 画面でも 下の 規約 3つ（利用規約・プライバシー・特商法）と「とうろく / ログイン」を さきに よむ（スマホで 1回 約 300 KB） | ぜんぶの 画面 | 高 | なおした（おした ときだけ） |
| 3 | 6年の 子（L1104）の アリーナが ひらいた 71こ ぜんぶ ならぶ（19,787px・画面 25まい ぶん。いちばん 上の「大アリーナ 1〜1080」が ぜんぶを ふくむ） | /arena | 中 | なおした（あたらしい 3つ ＋「まえの アリーナも みる（あと 68こ）」→ 2,097px） |
| 4 | ことば 1つの はつおんで、その ことばを ふくむ べつの 文を いっても「いえた」（desk ← "Drum on the desk."・always ← "Kiko always tries her best."） | はつおん・カード | 中 | なおした（ほかの ことばが 多い ときは まだ。「a desk」「It's a desk.」は いえた の まま）38 → 10 |
| 5 | かいわの「I'm 〇〇ing.」（L422・L425・L441・L445・L449）で「I'm swimming」が どの 候補にも ならず、いい おわるまで まつ・「I'm」だけで おくる | かいわ（3年） | 中 | なおした（〇〇ing ぜんぶが 子どもの ことば。「I'm」だけなら「いれて いってね」）5 → 0 |
| 6 | 書く 問題で「H-A-R-U.Haru.」（. の あとに スペース なし）が「つづりが ちがう」 | 書く 問題 | 小 | なおした 1 → 0 |
| 7 | qa-play の 失敗の スクリーンショットが のこらない（PC が 重いと 15秒で とれず だまって すてる・つぎの 回が おなじ 名前で 上書き）。ループ 9 の L359 の 原因が わからなかった | scripts/qa-play.ts | 小（道具） | なおした（回ごとの フォルダ・3回まで・とれなくても 画面の 文字・ボタンを .txt に） |

### なおさなかった・つぎの ループの 候補
- /map の のこり: フォントの CSS（378 の @font-face・278 KB。Vercel では 圧縮される）・/api/map 260 KB（ステージ 約 2,700）・JS の 長い しごと。フォントの 太さ 800 を やめると 小さく なるが、font-bold の 見た目が かわるので オーナーに 見て もらってから。
- loop8-words の のこり: ことば 1つで べつの 文 10/10480（chip ← "miso soup" など 音が にて いる もの）・「Think hard. Hmm.」の「Hmm」を いう 前に おわる 4（いわなくて よい ことば と した）・コンマの 中の ' 1/837。
- /api/trial の 二重作成（サーバー側）・`.btn` と px-*・ほんものの iPhone / Android・パスワードの 道具（オーナーの 判断）。

## ループ 9（2026-12-11・オーナーが もどった あとの はじめの ループ）

ループ 8 は 12/7 に とちゅうで きれた（コミット「final: 12-improve-8 (auto-save)」。BACKLOG・PROGRESS は 書かれて いなかった）。いまの コードでは tsc・vitest（3279）は とおった ので、もどさずに のこした。
ループ 8 で やって いた こと（コードと テストから）: かいわの 🎤 は いい おわってから ほんとうに いった 候補だけ（`heard.ts`）・認識の 書きかた（3rd・50%・年・I am / I'm）・学校でも ○ の 書きかた（I am / I'm・コンマ・!）・文を 書く 問題は 声を きいて 書く・登録 前の 月の レポートを 出さない・ちからだめしで いきつぎの あとも きく。
PLAN の「外での 確認で L1・L5・L30・L150 の かいわで qa-play が とまる」: **ロボットが まちがい**（にせの マイクが「I'm 〇〇. Nice to meet you.」と 〇〇 の まま いい、アプリは 正しく「なまえを まだ いって いない」と 見た）。ただし アプリの 案内も わるかった（「うまく きこえなかったよ」と いって、なまえ ぬきの お手本を よむ）→ #1。
QA（なおす 前・コミット afc5c2f の ビルド）: 種 2026121109 の 乱数で えらんだ レッスン 60 ＋ テスト 16 → **75/76**（`QA-loop9.md`）。おちた L359 は かいわの「▶ はじめる」が 30秒 おせなかった（148秒。ふだんは 38秒 → PC が 重い とき）。おなじ ビルドで L359 だけ 2回 → **2/2**（`QA-loop9-retry.md`）。原因は しらべきれて いない。
ロボット: loop8-voice（なおす 前）6/9 → 3つの ✖ は ロボットの 古い 前提 2つ（L321 の 候補が 1つに かわって いた）と アプリ 1つ（#3）。loop8-words: かいわで 自分の こたえが 候補に かわる 52/3740（#4）。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | 「I'm 〇〇.」の 〇〇（なまえ）を いわずに 🎤 → 「うまく きこえなかったよ」と いって なまえ ぬきの お手本を よみ、また きく（子どもは なにが ちがうか わからない）。ロボットも ここで とまった | かいわ（1年 L1・L5・L30・L150 など） | 高 | なおした（「きみの なまえも いれて いってね（たとえば I'm Ken.）」。ロボットは なまえを いれて いう） |
| 2 | 学年が 4月に すすまない（2027年 4月に ぜんぶの 家族で ずれる） | おうちの方・だれが あそぶ？・/admin | 高 | なおした（DB は「登録した 年度の 学年」。読む ときに 年度の ぶん たす。DB の 形は かえない） |
| 3 | ループ 8 の「文を 書く 問題は 声を きいて 書く」が 画面に とどいて いなかった（`toPublic` が 書く 問題の 声を ぜんぶ けして いた）→ 5・6年の テストで 日本語だけ 見て 文を 書き、お手本と ちがう 正しい 英語が × に なりうる | テスト・アリーナ（書く 問題） | 高 | なおした（文だけ 声を わたす。ことば 1つは いままでどおり わたさない） |
| 4 | かいわで「It's windy and …」と 自分の ことばを 足しても 候補の「It's windy!」に かわる（52/3740） | かいわ | 中 | なおした（候補に ない ことばを 足したら いった とおり。0/3740） |
| 5 | 体験中・登録前の 家族が、毎月 とどく 学習レポート・ワークブックを 見る ところが ない（ループ 1 から の 候補） | /pricing | 中 | なおした（見本の PDF 2つ。レポートは 架空の 子で `scripts/sample-report.ts`） |
| 6 | おうちの方の 画面の 漢字の 文が「、」「。」でしか 改行できない（子どもむけの keep-all）。行の おわりが ばらばら・ことばの とちゅうで 切れる（ループ 1 からの 候補） | /parent・ログイン・登録・規約・/pricing | 中 | なおした（おうちの方の 画面だけ .ja-prose） |
| 7 | ブラウザの 声が「Speed TPR!」を「ティー ピー アール」と よむ（こどもには いみが ない。ループ 2 の のこり） | 先生の 授業（7か所） | 小 | なおした（声だけ「Speed action」。字幕は そのまま） |
| 8 | loop8-voice の second・slow が L321 の むかしの 候補で ためして いた（いまは 1つ）→ アプリが 正しくても ✖ | scripts/loop8-voice.ts | 小（道具） | なおした（候補が 3つ ある L303） |
| 9 | ループ 8 の しごとが どこにも 書かれて いない（つぎの 人が わからない） | docs | 小 | なおした（この 表と PROGRESS） |
| 10 | QA で 1つ（L359）だけ かいわの はじめで とまる。PC が 重い ときだけ（ループ 2・7 と おなじ 形） | qa-play | 小 | 見て いる（1つだけで 2/2。なおして いない） |

### つぎの ループの 候補
- L359 の ような「重い ときだけ」の とまり: 失敗の スクリーンショットが のこらなかった（qa-play の 道具を なおす）。
- loop8-words の のこり: 1語の はつおんで その ことばを ふくむ 文でも「いえた」（38/10480）・「I'm 〇〇ing.」の 候補（5）。
- ほんものの iPhone / Android の 声・マイク（ループ 7 から）。パスワードの 道具（オーナーの 判断）。/map の TBT・LCP、/api/trial の 二重作成、`.btn` と px-*。

## ループ 7（2026-12-07）

QA（なおす 前の ビルド）: 種 2026120710 の 乱数で えらんだ レッスン 60 ＋ テスト 16 → 1回め **71/76**（`QA-loop7.md`）。おちた 5こ（L374・L600・L641・L648・L712）は、QA の とちゅうで vitest を 同時に うごかして PC が 重く なった とき（わたしの ミス。ループ 2 と おなじ）。おなじ ビルドで その 5こ だけ もういちど → **5/5**（`QA-loop7-retry.md`）。1つずつの 原因は しらべて いない。
いままでの ロボットは、画面が ずっと ついて いて、キーボードは 英語で、声が おわってから つぎを おす 子だった。そこで `scripts/loop7-device.ts`（**ほんものの スマホの つかいかた**: 電話が くる・画面が きえる・日本語キーボード・声の とちゅうで おす・マイクが きれる）を つくった → なおす 前 **0/16**、なおした あと **16/16**。
（なおす 前の 1回めは 2/16。passage と phonics は ロボットが 見のがして いたので、見かたを なおして おなじ ビルドで もういちど → どちらも ✖。なおした あとの wake は、まとめが はじまる 前に 見て いたので またせてから もういちど。）
なおした あとの ビルド: loop3-struggle **11/11**・べつの 種 2026120711 の QA **76/76**（1回で。`QA-loop7-after.md`）。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | さわらずに きいて いる あいだ、画面を つけて おく しくみが ない（スマホの 自動ロックで とちゅうで きえる） | 先生の 授業・まとめ・おはなし・テスト | 高 | なおした（Screen Wake Lock。さいごに さわってから 15分まで） |
| 2 | 電話・ほかの アプリで はなれて いる あいだに 時間切れの ❌ で すすむ | スピードリスニング・反射クイズ | 高 | なおした（時計を とめて、もどったら 声から） |
| 3 | はなれて いる あいだも 授業・まとめ・おはなしが すすむ（25秒で 2パート・12秒で 6行） | 先生・/recap・/library | 高 | なおした（とまって、もどったら その ところから） |
| 4 | 日本語キーボードの「。」で おわる 正しい 文が「つづりが ちがう」。5・6年の ボスは 30問の うち 12〜20問が 書く 問題。かなの まま「こたえる」と まちがいに なる | 書く 問題・テスト | 高 | なおした（「。」「、」を みとめる・かなの ときは キーボードの 案内） |
| 5 | 🎤 で きいて いる とちゅうに ことばを タップすると 2回 おくり、かってに また ききはじめる | かいわ | 高 | なおした |
| 6 | マイクが アプリの 声を きく（お手本の とちゅうで 🎤・いう ばんに 黒板の ことばを タップ）→ いわなくても「いえた」に なりうる | はつおん・先生 | 高 | なおした（声を とめてから きく） |
| 7 |「しつもんへ」を おしても 文章の 声が つづき、しつもんの 声が 4秒 おくれて かさなる | 5・6年「きいて よもう」 | 高 | なおした |
| 8 | 1回 電波で きけない・ことわると、読みなおすまで 🎤 が 出ない | はつおん・先生 | 中 | なおした（電波なら つぎの ことばで また・「マイクを もういちど ためす」） |
| 9 |「きいて うごこう」なのに 🔊 を おすまで 声が ない（字が よめない 子は うごけない） | うごこう | 中 | なおした（自分から ながれる） |
| 10 | 声の のこり 3つ: フォニックスの ことばが まざる・おはなしの クイズで まえの しつもんが ながれる・ちからだめしの「2回まで」が 電話で へる | フォニックス・/library・/yearly | 中 | なおした |

ついでに なおした（コードを 読んで 見つけた。ロボットでは ためして いない）: ブラウザの 声で 授業を「ていし」→「さいかい」すると その 文が とぶ・シールちょうの 声の かさなり・書きとりが Enter で さいてん できない（これは ロボットで 見た）・「きいて よもう」の まちがいに「わかった ▶」。

### つぎの ループの 候補
- ほんものの iPhone / Android で: 画面が きえないか（iOS 16.4 より 前・低電力モードでは きかない はず）・電話の あとに 声が もどるか。
- 下の ループ 6 の 候補（4月の 学年・登録前の 月の レポート・パスワードの 道具）と ループ 1〜4 の 候補は まだ。

## ループ 6（2026-12-07）

QA（なおす 前の ビルド）: 種 2026120708 の 乱数で えらんだ レッスン 60 ＋ テスト 16 → **76/76**（`QA-loop6.md`）。
いままでの ロボットは おうちの方の ページを「ひらけるか」しか 見て いなかった。そこで `scripts/loop6-parent.ts`（**おうちの方が ふつうに つかう**: 登録 → きょうだい → 設定 → 子どもに わたす → パスワードを 忘れた）を つくった → なおす 前 **1/15**、なおした あと **15/15**。
（「登録の あと」の 確認は あたらしい ボタンを さがすので、なおす 前は かならず ✖ に なる。もんだいだった ことは なおす 前の 画面を 目で 見て たしかめた。）
なおした あとの ビルド: loop5-months **18/18**・loop4-family **15/15**・べつの 種 2026120709 の QA **76/76**（`QA-loop6-after.md`）。
全画面: スマホ（360×780）で 1年・4年・6年の 子の 全画面: はみ出し・こわれた 絵・エラー 0（きかいの 確認・下の #4 の カードへ もどる なおしの 前の ビルド）。目で 見たのは なおした 画面だけ。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | おうちの方が 端末を 子どもに わたしても 10分 ひらいた まま。子どもが 暗証番号なしで 入れて、きょうだいの 記録を 消す ことも できた | 子どもの 画面 →「おうちの方」 | 高 | なおした（子どもを えらぶ・子どもの 画面に もどると しまる） |
| 2 | きょうだいの「6つの力のレーダー」を 見るだけで、その端末で あそぶ 子が かわる → つぎの レッスンが きょうだいの 記録に | /parent | 高 | なおした（おうちの方の ページの 中で 見る） |
| 3 | メールを 送れない いまの 本番の 設定でも、パスワードを 忘れた 方に「お送りしました」 | /forgot-password・メールの 追加 | 高 | なおした（準備中と いう）。**送れる ように するには OWNER-TODO の A-4** |
| 4 | はじめて 子どもを 追加した あと、見えるのは「パスワードの変更」。つぎに なにを するか わからない。編集の「保存しました」も 画面の 外（2,600px 上） | /parent | 高 | なおした（その子の カードへ もどる・お知らせは いつも 見える・「お子さまの画面で はじめる」） |
| 5 | ようすが 読めない（サーバーの エラー）と「まだお子さまが登録されていません」 | /parent | 高 | なおした（「消えたわけではありません」・もう一度読み込む） |
| 6 | 暗証番号から 10分で、設定の とちゅうでも しめ出される。時間ぎれの あとに 学習レポートを おすと、プログラムの 文字（JSON）だけの 画面 | /parent・PDF | 中 | なおした（さいごに つかってから 10分・暗証番号の 画面へ） |
| 7 | 電波が ない ときの ログアウトが、できて いないのに できた ように 見える | /parent | 中 | なおした |
| 8 | 1日の 回数を かえても すぐ 上は「上限なし」の まま・きょうだいの 回数を 同時に かえると どれかが きえる（同時に 3つ おくる × 10 で 10回） | /parent | 中 | なおした |
| 9 | はじめての 案内が 2人めの きょうだいに 出ない（ループ 5 の 候補） | /map | 中 | なおした（子どもごと） |
| 10 | えらんだ 顔が マップと ランキングに 出ない（ループ 5 の 候補）・フレンドを ふやす 画面が ないので「フレンド」の ランキングは いつも 自分だけ | /map・/ranking | 小 | なおした（えらんだ 顔・「かぞく」＝ きょうだい） |

### つぎの ループの 候補（コードか 画面を 見た だけ）
- 学年が 4月に すすまない（2027年 4月までに）。
- 登録する 前の 月の 学習レポート（中身は 0）も ならぶ。
- メールが とどかない あいだ、パスワードを 忘れた メール登録の 家族を 助ける 道具が /admin に ない。運営が どの 家族の アカウントにも 入れる 道具に なるので、オーナーに きかずに つくらなかった。
- 下の ループ 1〜4 の 候補（/map の TBT・LCP、iPhone の「friend」の 絵、`.btn` と px-*、体験中の サンプル レポート、おうちの方の ページの 改行、読み上げの のこり）は まだ。

## ループ 5（2026-12-07）

QA（なおす 前の ビルド）: 種 2026120706 の 乱数で えらんだ レッスン 60 ＋ テスト 16 → **76/76**（`QA-loop5.md`）。
いままでの ロボットは その日に はじめた 子だけ。そこで `scripts/loop5-months.ts`（**何週間・何か月も つかった 家族**: 休んだ・30日 ひらかなかった・ひとばん ひらいた まま・きょうだい・ぜんぶ おえた）を つくった → なおす 前 **2/18**、なおした あと **18/18**。
なおした あとの ビルド: loop4-family **15/15**・loop3-struggle **11/11**・べつの 種 2026120707 の QA **76/76**（`QA-loop5-after.md`）。
全画面: スマホ（360×780）で 1年・4年・6年の 子の 全画面: はみ出し・こわれた 絵・エラー 0（きかいの 確認）。目で 見たのは なおした 画面（ログインぎれ・クリア・テストの けっか・グラフ・ぜんぶ クリア）だけ。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | DB が いっしゅん とまると ログインの cookie が きえ、家族が ログアウトされる（単体テストで おきた。ブラウザでは ためして いない） | /api/auth/me | 高 | なおした |
| 2 | 30日 ひらかないと ログインが きれ、だまって おためしが Lv.1 から はじまる（きろくが きえた ように 見える） | /map・/lesson・/ | 高 | なおした（「おかえり！ ログインが きれたよ」） |
| 3 | 5日 休んでも「12日 れんぞく」の まま | マップ・ステータス・ランキング・おうちの方・PDF・/admin | 高 | なおした（0日。最長は のこる） |
| 4 | れんぞくの ボーナス（いちばん 大きな ごほうび）が 入って いるのに 画面に 出ない | クリア・テストの けっか | 高 | なおした |
| 5 | 60日を こえると「ちからの きろく」の グラフが 古い 60日で とまる | /dashboard | 高 | なおした（あたらしい 60日） |
| 6 | アリーナ・お宝だけ やった 日は れんぞくが きれる | アリーナ・お宝 | 中 | なおした（アリーナ 60% 以上・お宝 合格。お宝は ロボットで ためして いない） |
| 7 | マップを ひらいた まま つぎの 日に なると、きのうの まま（「あした ひらく」） | /map・/library | 中 | なおした（もどって きたら 読みなおす） |
| 8 | としょかんの よんだ しるし・スタンプが きょうだいで まざる | /library | 中 | なおした |
| 9 | きょうだいが レッスンを はじめると、まえの 子の「つづきから」が きえる | レッスン・テスト・ちからだめし | 中 | なおした（子どもごと。ロボットは レッスンだけ） |
| 10 | 小さい もの 3つ: 2つめ からの ボスでも「1〜30の そうまとめ」・はじめての 端末で おためし学習者が 2人 できる・1,200 ぜんぶ おえた 子に つぎの あそびが ない | /map | 小 | なおした |

### つぎの ループの 候補（コードか 画面を 見た だけ）
- はじめての 案内（つかいかた）は 端末ごと なので、2人めの きょうだいに 出ない。
- マップの ステータスと ランキングの 顔が、その子の えらんだ アバターに ならない。
- 学年が 4月に すすまない。
- 下の ループ 1〜4 の 候補（/map の TBT・LCP、iPhone の「friend」の 絵、`.btn` と px-*、体験中の サンプル レポート、おうちの方の ページの 改行、読み上げの のこり）は まだ。

## ループ 4（2026-12-07）

QA（なおす 前の ビルド）: 種 2026120704 の 乱数で えらんだ レッスン 60 ＋ テスト 16 → **76/76**（`QA-loop4.md`）。
ふつうに あそぶ ロボットでは 何も 出ないので、`scripts/loop4-family.ts`（**電波が わるい・きょうだいが いる・とちゅうで やめる 家族**）を つくった → なおす 前 **0/10**（9 シナリオ。下の #1〜9 は ぜんぶ ここで おきた）。
なおした あとの ビルド: loop4-family **15/15（5つは あとから 足した）**・loop3-struggle **11/11（画面の 位置を なおす 前の ビルド）**・べつの 種 2026120705 の QA **76/76（`QA-loop4-after.md`）**。
全画面: iPad よこ（1024×768）で 1年・6年の 子の 16 画面ずつ: はみ出し・こわれた 絵・エラー 0。目で 見たのは 1年の 子の ぶん。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | さいごの きろくの とき サーバーの DB が いっしゅん とまると、「クリア！」「ごうかく！」と 出るのに きろくが ない | レッスン・テスト | 高 | なおした（「もういちど おくる」） |
| 2 | べつの タブで きょうだいを えらぶと、はじめた 子の レッスンが きょうだいの きろくに なる | レッスン・テスト・ちからだめし | 高 | なおした（おくらずに「だれが あそぶ？」へ。えらびなおすと つづきから） |
| 3 | ちからだめしの さいごに 電波が きれると、けっかは この 端末だけ。DB（保護者の ページ）に 入らない | /yearly | 高 | なおした（「もういちど おくる」） |
| 4 | ちからだめしの とちゅうで 読みなおすと、はじめの 画面に もどる | /yearly | 高 | なおした（「つづきから」・2日） |
| 5 | テストの とちゅうで 読みなおすと 1問めに もどる（ボスは 30問） | /test | 高 | なおした（「つづきから」・1日） |
| 6 | 電波が きれた ガチャで、手に 入って いない モンスターが「でた！」→ あとで ずかんから きえる | /gacha | 高 | なおした（にせものを 出さない。サーバーに とどいて いたら 図鑑から ほんとうの 1ぴきを 見せる） |
| 7 | アリーナで ぜんぶ 正解 → 返事が とどかず「もういちど さいてん」→ 67% に さがり、コインは 2回 入る | アリーナ | 高 | なおした（出題した 問題で 採点・おなじ こたえは 1回だけ） |
| 8 | 返事が とどかず もういちど おくると「🪙 +0」（コインは 入って いる） | レッスン・テスト | 中 | なおした（入った ごほうびを 見せる） |
| 9 | 1日の 回数を きめた 家で、とどいた あとも「このまま つぎの レッスンに すすめるよ」 | クリアの 画面 | 中 | なおした（「また あした」） |
| 10 | テストの 採点を 8秒しか またない（レッスンは 20秒）・子どもへの エラーの 文に 漢字 | /test・API | 小 | なおした（コードを 読んで 見つけた。おきる ところは たしかめて いない） |

#7 の ついで: 送りなおさなくても、こたえて いる あいだに 時間が たつと べつの 問題で 採点される ことが ある（`scripts/loop4-arena-drift.ts` の 計算で 10分 あとに 300回中 1〜6回）→ 0回。ガチャを 2つの 端末で 同時に おした ときの コインの 二重づかいも ふせいだ（コードだけ。同時に おして たしかめては いない）。

### つぎの ループの 候補
- cookie の ない 端末で レッスンを じかに ひらくと、おためし学習者が いくつも できる ことが ある（コードを 読んだ だけ）。そのため #2 の たしかめは ログインした 子だけ。
- 「つづきから」は 端末に 1つずつ。きょうだいが おなじ 端末で つぎの レッスンを はじめると、まえの 子の つづきは きえる。
- 下の ループ 1〜3 の 候補（/map の TBT・LCP、iPhone の「friend」の 絵、`.btn` と px-*、体験中の サンプル レポート、おうちの方の ページの 改行、読み上げの のこり）は まだ。

## ループ 3（2026-12-07）

QA（なおす 前の ビルド）: 種 20261207 の 乱数（`scripts/qa-pick.ts`）で えらんだ レッスン 60 ＋ テスト 16 → **76/76**（1つの ビルドで ぜんぶ・`QA-loop3.md`）。
いままでの ロボットは 声が 5ms で おわり、ぜんぶ 正しく こたえるので、そこでは 何も 見つからなかった。そこで `scripts/loop3-struggle.ts`（ほんものに ちかい 速さの 声 ＋ まちがえる・連打する・読みなおす・マイクを ことわる 子）を つくった → なおす 前 **1/9**（下の #1〜5・#7）。
なおした あとの ビルド: loop3-struggle **11/11**（mash と sound は あとから 足した）・べつの 種 2026120702 で えらんだ 60 ＋ 16 → **76/76**（`QA-loop3-after.md`）。
全画面: iPad たて（768×1024）・よこむきの スマホ（780×360）で 16 画面ずつを 目で 見た。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | 反射クイズの 時間が 声の ながれて いる あいだも へる（きまり 6.25秒の はずが、きき おわってから 3.2秒） | スピード・テスト | 高 | なおした（声が おわってから。まつのは 7秒まで） |
| 2 | まえの 問題・カードの 声が つぎに かさなる（クイズで さいごの 1.2秒・🔊 を 連打すると つぎの カードで まえの ことば） | クイズ・カード・テスト | 高 | なおした |
| 3 | クイズが 0点でも そのまま すすみ、やりなおしは かいわの あと | /lesson | 高 | なおした（クイズの すぐ あとに、まちがえた 問題だけ） |
| 4 | とちゅうで 読みなおす・とじると、さいしょの ステップに もどる | /lesson | 高 | なおした（「つづきから」。この 端末に 1レッスン・2日） |
| 5 | マイクを ことわった・だまって いた 子が さきへ すすめない | アリーナ「はつおん」 | 高 | なおした（「いえたよ！」「つぎへ ▶」） |
| 6 | まちがえた ときの せつめいが 2.2秒で きえ、正しい 選択肢が わからない | クイズ | 高 | なおした（4〜10秒・「わかった ▶」・みどりの わく・もういちど 声） |
| 7 | テストに おちて「もういちど！」→ あたらしい 問題が とどくまで、まえの 1問めが 見えて こたえられる | テスト | 中 | なおした |
| 8 | 見出しの 絵が 大きく、なかみが 画面の 外 | iPad・よこむきの スマホ | 中 | なおした（高さの 4わりまで・よこむきは なし） |
| 9 | テストの かいせつに 🔊 が なく、うかっても ひらいた レッスンへの ボタンが ない | テストの けっか | 中 | なおした |
| 10 | 1・2年の かいわに 文字を うつ 欄が 出る（PLAN の きまりと ちがう） | /lesson の かいわ | 中 | なおした（L400 まで。えらぶ 文が ある とき） |

ついでに なおした: 🔊 つきの 選択肢の 🔊 が ボタンの 外に 出る・書く ステップの 自動なおし（autocorrect）・「。」。の かさなり・ちからだめしの 話す 問題で きこえなかった ときの ことば。
ねんの ため: テストの 2回 つづけて おす 対策（0.35秒）。なおす 前の ビルドで この もんだいは **出なかった** ので、上の 10 には 入れて いない。

### つぎの ループの 候補
- 「ちからだめし」（/yearly）は とちゅうで 読みなおすと きろくが きえる と 思われる（コードを 読んだ だけ。たしかめて いない）。
- 下の ループ 1・2 の 候補（/map の TBT・LCP、iPhone の「friend」の 絵、`.btn` と px-*、体験中の サンプル レポート、/api/trial の 二重作成、おうちの方の ページの 改行、読み上げの のこり）は まだ。

## ループ 2（2026-12-07）

QA: `qa-play --doc docs/final/QA-loop2.md`（あそびかたが かわった L4〜L719 から 20 ＋ まだ あそんで いない L747〜L1195 から 40 ＋ テスト 12 を えらんだ。ランダムから 手で えらんだ ので、まったくの ランダムでは ない）。
→ ループ 1 の ビルドで 63/72 → おちた 9こ（L4・L866・L912・L933・L944・L1061・L1140・L1149・L1176）の なかみ: DB・サーバーの エラー 2（L1140・L1149）、「問題の じゅんばんが ちがう」4（L866・L912・L944・L1061）、「正しく こたえたのに ❌」3（L4・L933 は 3秒を すこし こえた 時間切れ。L1176 は 586ms で、原因は わかって いない）。vitest を 同時に うごかして PC の メモリが ほとんど なかったので、その せいと 思われるが 1つずつは たしかめて いない。あたらしい ビルドで その 9こ だけ もういちど → 9/9。**72こ ぜんぶを 1つの ビルドで とおした わけでは ない**（`QA-loop2.md`・`QA-loop2-retry.md`）。
全画面: 本番 18 画面 ＋ あたらしい `scripts/loop2-screens.ts`（**とちゅうまで すすんだ 子** 1年 L35・4年 L612・6年 L1104 の 16 画面ずつ・360px）を 目で 見た。いままでの スクリーンショットは はじめての 子が ほとんどだった。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | 復習クエストを とばした 子は「ここ！」と きょうの クエストが いちばん 古い 復習の まま（Lesson 36 の 子の マップが Lesson 1 を さす） | マップ（pickCurrent） | 高 | なおした（さいきんの 5つ だけ。マップと API で おなじ 関数） |
| 2 | はじめての 子の マップが 自動で 下がり、エマせんせいの「はじめての きみへ」が 見えない | /map | 高 | なおした（1つも クリアして いない 子は 上から） |
| 3 | 色の クラスの ない ボタン（わかった・もういちど・ランキングの タブ など 27 か所）が 金の 上に クリーム色の 文字。どの タブを えらんで いるか わからない | ほぼ ぜんぶの 画面（.btn） | 高 | なおした（暗い ガラスに） |
| 4 | 先生が "pause here" "However, pause." と 声に 出す・字幕にも 出る（96 欄）。ループ 1 #5 の なおしは 先生の 授業の 声には とどいて いなかった | W36・W39・W40 | 中 | なおした（文を「...」に） |
| 5 | ブラウザの 声が「St-o-mp」「ba-na-na」「NOL」・発音記号を 文字で 読む | 先生の 授業 | 中 | なおした（声に わたす 文字だけ。前もって つくった 声の キーは かわらない） |
| 6 | 選択肢の ことばが まんなかで 切れる（「はくしゅ／。」「ともだち／に」「ピクニッ／クを」） | クイズ・テスト | 中 | なおした（いちばん ながい ことばで 文字の 大きさを きめる） |
| 7 | レッスンの はじめ、見出しの 絵が スマホの 画面の 4わりで 先生の「はじめる」が 画面の 外。ステップが かわっても 上に もどらない | /lesson | 中 | なおした |
| 8 | まだの ステージを おしても なにも おきない・「あした」は ブラウザの alert・読み上げソフトには「mini-1-5 AVAILABLE」 | マップ | 中 | なおした（わけを いう・名前を 日本語に・キーボード） |
| 9 | アリーナが 古い じゅんで 🔒 も ぜんぶ ならぶ（6年の 子で 画面 20まい ぶん）・モードの 名前が「ミック／ス」「はつお／ん」 | /arena | 中 | なおした（あたらしい じゅん・🔒 は つぎの 2つ） |
| 10 | こまかい 表示: Lv.221 でも「ゆうしゃ見習い」、「ふくしゅうクエスト 35〜35」「1 ／ 6」の 改行、としょかんの「Pre-A1」で 時間が 切れる、「カリキュラム進／捗」、白い シールが 見えない、404 の 漢字 | ステータス・テスト・としょかん・シールちょう | 小 | なおした |

ついでに なおした（なおした あとの 画面を 見て 見つけた）: 「よもう」の ステップで エマせんせいの カードが 空・問題の 大きな ことばが「Storytellin／g Night」と 切れる・絵だけの 選択肢が 小さい・アリーナの モードの 絵が 左に よる・クリア画面の ボタンの はばが ばらばら。

### つぎの ループの 候補
下の ループ 1 の 候補の うち、読み上げの 大文字の はく・ハイフン・IPA は ループ 2 の #5 で なおした。ほかは まだ。読み上げは「Zzz」「Speed TPR」なども のこって いる。

## ループ 1（2026-12-06）

QA: `qa-play --lessons <ランダム 60>`（FINAL 1 の `--all` が とどいて いなかった L746〜L1199 から 種 20261206 で 60 こ）＋ テスト 15（まとめ 4・ボス 4・アリーナ 3・ふくしゅう 4）。
→ 1回め 70/75（4こは PC が 重い ときの DB の エラーで 文が 空・1こは #6）→ なおして 5こ だけ もういちど → **75/75**。
全画面: 本番の 18 画面（360px・`docs/final/prod/`）・おうちの方・課金・あそびかた・大きい 文字の スクリーンショットを 目で 見た。

| # | もんだい | どこ | 重さ | じょうたい |
|---|---|---|---|---|
| 1 | スマホ（360px）で かなの ことばが まんなかで 切れる（「きょうのクエス／ト」「たんけん す／る」「ごほう／び」「スタン／プ」「くるっ／と まわっ／て。」「がっこうの テス／ト」）。こどもが 読みにくい | ほぼ ぜんぶの 子ども画面 | 高 | なおした（`word-break: keep-all` ＋ `overflow-wrap: anywhere` を base の レイヤーで。英語は 単語で、規約は `.ja-prose`〈Chrome は 文節〉） |
| 2 | レッスンの すすみぐあいの タブ（9〜10こ）が せまくて「せん／せい」「フォ／ニッ／クス」と 1〜2もじずつ たてに ならぶ | /lesson/[n] の 上 | 高 | なおした（640px 未満は いまの ステップだけ 名前・ほかは ほそい しるし〈名前は 読み上げ用に のこす〉・`aria-current="step"`） |
| 3 | ビリモの さいしょの ひとことが「Lesson 1 で『Look! Stop! Come here! Go!』を おぼえる」→ 今の Lesson 1 は「Hello! I'm Haru.」（内容と ちがう） | マップ・ステータス（companion） | 中 | なおした（テストで getLesson(1) と くらべる） |
| 4 | 料金ページ（保護者むけ）に 子どもの 下の メニュー と「おためしモード」の バーが 出る | /pricing | 中 | なおした（保護者の 画面の 一覧に 追加） |
| 5 | ブラウザの 読み上げ（声の ファイルが ない 1,133 レッスンは これ）が ト書き「(whispering)」や「…, pause here, …」（W36 の 32 か所）を そのまま 読む。内容レビューの ぜんぶの ワールドで 出た「cleanForSpeech で まとめて」の 一部 | 読み上げ（voice.ts） | 中 | なおした（ト書きは 読まない・pause here は 本当に 間を あける）。のこり（大文字の はく・1もじずつの つづり など）は 下 |
| 6 | 「おためしで あそぶ」の サーバー待ちが 4秒 だけ → よわい 電波・サーバーの 起動直後は cookie なしで マップを ひらき、マップの API が おためし学習者を いくつも つくる（qa-play L806 で 出た） | /welcome（auth/client.ts） | 中 | なおした（15秒・まって いる 間は「じゅんび しているよ…」） |
| 7 | こども（かな）の 画面に レベルの きごう「Pre-A1 → A1」「（Pre-A1）」が 出る（こどもには いみが ない・おうちの方の ページには ある） | /yearly・レッスンの 上 | 小 | なおした（かなの とき 出さない） |
| 8 | QA の 道具が DB の エラー（Prisma の 文は 改行で はじまる）を「とちゅうで 止まった: 」と 空で 出す → 原因が わからない | scripts/lib/e2eRobot.ts | 小（道具） | なおした（空でない 行・名前・スタック） |
| 9 | サーバー・DB に つながらない ときの しるしが「おためしモードで ひょうじちゅう」→ ログインした 子にも 出て、run19 からの「おためしモード」（おためし学習者）と まぎれる | OfflineNote（12 か所） | 小 | なおした（「いまは つながりにくいよ」。サーバーの DB が とまった ときにも 出るので「インターネットに つながって いない」とは いわない） |
| 10 | クイズ・テストの 解説で かっこが かさなる「ache（（ずきずき）いたむ）」（やくが「（木の）えだ」の ように かっこで はじまる 55 語。内容レビュー W26〜30 の BACKLOG） | クイズの ❌ の 解説・テストの ふりかえり | 小 | なおした（表示の とき「ache（ずきずき いたむ）」に） |

ついでに なおした: きょうの まとめ（/recap）の 章の タブも #2 と おなじ 形に・320px の 下の メニュー（ランキン／グ）と「おためしモー／ド」・確認の ロボットが まとめの ▶ を おす しゅんかんに じどう再生と かさなって とめて しまう（xbrowser）。

### つぎの ループの 候補（まだ）
- WebKit（Windows の Playwright）で「friend」の 絵 🧑‍🤝‍🧑 が 空白に 見える（/recap/1）。システムの 絵文字フォントの せいと 思われるが たしかめて いない → ほんものの iPhone で 見る。
- 読み上げの のこり（内容レビューの「声 C」）: 大文字の はく（FOOT・PER・NOL）、1もじずつの つづり（a s h）、「Choice A／B」、ハイフンの くぎり、IPA。声を つくる 1月の 前に。
- /map の TBT（1,200 ステージの JSON 260 KB・大きな SVG）と LCP（画面が ぜんぶ client 描画）。
- おうちの方の ページも 文節で 改行（いまは keep-all。長い 文が ある ところは `.ja-prose` を つける か）。
- `.btn` が Tailwind の px-* より つよい 件（見た目を くらべて から）。
- 体験中の 家族に サンプルの 学習レポートを 見せる（ワークブックは もう 見られる）。
- POST /api/trial が まにあわなかった ときの 二重作成を サーバー側でも ふせぐ（いまは 待ち時間で 対応）。
