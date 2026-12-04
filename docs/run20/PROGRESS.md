# Run 20 progress

## 2026-12-04 B（ロールプレイ台本の 形・エンジン・シミュレーション）＋ A の お手本（ワールド1 L1〜30）

### やった こと
- **データの 形**（`src/lib/domain/types.ts`）: `conversation.rolePlay = { partner, turns[], closing }`。
  1ターン = 相手の セリフ（en/ja）＋ 子どもの こたえ 2〜3こ（en/ja ＋ その こたえへの 相手の 反応 reply）＋ 任意の `other`（候補と ちがう ことを いった ときの ひとこと）。
  `〇〇` は 子どもが じぶんの ことば（なまえ・すきな もの）を 入れる ところ（I'm 〇〇. / I like 〇〇.）。
- **エンジン**（`roleplay.ts` の `rolePlayFromData`、`engine.ts` の `scriptedRolePlayReply`・`matchedOptionIndex`・`conversationMaxTurns`）:
  - `rolePlay` が あれば それを つかい、なければ run19 の くみたて（`buildRolePlay`）に もどる（フォールバックは そのまま）。
  - 候補に あたった → その 候補の reply ＋ つぎの セリフ。ちがう ことを いった → `other`（なければ「Oh, I see!」）＋ つぎの セリフ（ほめない）。だまった → 1かい だけ お手本。
  - 候補の えらびかた: ほかの 候補に ない ことば（red / blue）が あう ものを えらぶ。「I like green.」は「I like white balloons.」に せず〇〇 の 候補へ。「I'm Ken.」は「Hello! I'm 〇〇.」にも あう。同じ わりあいなら あった ことばが おおい ほう（"How are you, Riko?"）。
  - 相手（`pickConversationPartner`）は 台本の partner。さいだい ターンは 台本の ターン数 ＋ 2（6〜8）。API の 履歴は 12 → 20 まで のこす（さいだい 8 ターンでも 状態が きえない）。
  - 返事に `suggestionsJa`（候補の 日本語）を たした。かいわ 画面は 最初の ひとことの 日本語と 候補の 日本語を 出す。〇〇 が なまえ いがいの ときは「〇〇 には きみの こたえを いれてね」。きこえない ときの お手本の 読みあげで 〇〇 を 読まない。
- **シミュレーション**（`simulate.ts` の `rolePlayDataIssues`・`implausibleAnswer`・`simulateScripted`。check:data の conversation と vitest で うごく。**新しい きまりは rolePlay の ある レッスン だけ**、ほかは run19 の チェックの まま）:
  - 子どもの 候補が すぐ まえの 相手の セリフへの こたえに なって いるか（しつもんの 形 → こたえの 形: What color → いろ、How many → かず、Do you → Yes/No/I…、A or B → どちらか、Here you are → Thank、I'm sorry → That's OK、「I like Fridays. Your turn!」→「I like ～」 など）。しつもんでも よびかけでも ない セリフの あとの 候補も だめ。
  - ターン数（L1〜200 は 3〜4、それより あとは 4〜6）・候補 2〜3・日本語が ある・L1〜400 は 漢字なし。
  - なまえ: 相手が ほかの なまえを 名のらない・子どもを キャラの なまえで よばない（「Great job, Haru!」）・子どもが 相手 いがいの キャラに よびかけない・相手が じぶんを 3人称で いわない。「World 6」「Lesson 900」など ワールドの 話は どこにも 入れない。
  - 目標の 表現が ぜんぶ どこかの 候補に 出る・半分 いじょうの ターンに 目標の 候補が ある。
  - 子ども 6とおり（いつも 1・2・3 ばんめ／タップで〇〇の まま／だまる／ちがう こと）で すすめ、えらんだ 候補への 反応が かえる・台本の ターン数で おわる・候補を いえば その 候補だと わかる ことを しらべる。
  - QA の 例（L900 の「Congratulations on 900 lessons!」、L150 の「It's ten o'clock…」、「Great job, Haru!」、「Let's go to World 6!」）を みつける ことを テストで たしかめた（`tests/run20-roleplay.test.ts`）。
- **ワールド1（L1〜30）の 台本**（お手本）: `scripts/roleplay/world-01.ts` に 書き、`npm run roleplay:merge -- 1` で world-01.json に 入れた（aiTask.starterEn も 台本の さいしょの セリフに そろえる）。
  小1 なので 3〜4 ターン（3ターン 27・4ターン 3）。相手は いままでの 相手（goalJa の なまえ）と おなじ。日本語は ひらがな・カタカナ だけ。
  JSON と 元の ファイルが ずれて いないかは テストで しらべる。
- **3人レビュー**（run9 の 方法・A 先生／B ESL 専門家／C 声優 を べつべつに）: 2人 いじょうの 指摘 と 客観的な まちがい だけ なおした（38 か所）。きろくは `docs/run20/changes/world-01.md`。

### きめた こと
- 候補と ちがう ことを いった ときは「お手本を もう いちど」では なく、BRIEF の とおり やさしい ひとことで つぎへ すすむ（だまった ときだけ お手本）。ほめことばは つかわない。
- L2（さよならの レッスン）では とちゅうでも Goodbye! を いうので、とちゅうの さよならの チェックは「See you next time」だけに した。
- 〇〇 の 候補が 1ターンに 2つ あっても よい（Hello! I'm 〇〇. / Hi! I'm 〇〇.）。どちらに あたるかは 〇〇 の まえの ことばで きめる。
- L9 の 1〜10 を かぞえる 候補（10語）は lint の 文の 長さ warn が 出るが、かぞえる ことが この レッスンの 目標なので のこした。
- 新しい セリフの 音声は ブラウザの TTS（ElevenLabs は 来月 `npm run tts:generate` で ない ものだけ 作る）。

### たしかめた こと
- tsc: エラー 0。next build: 成功。check:data: 問題の ある データ 0（レッスン 1,200・問題 442,953）。english:lint: error 0（新しい セリフの warn は L3 の かたい 表現を なおし、L9 の かぞえる 候補 1つ だけ のこる）。
- vitest: 1かいめの ぜんぶ 実行で 3031/3032 成功（のこり 1つは 1,200 レッスンの かいわ テストが 重い PC で 30 秒を こえた → その テストだけ 120 秒に した）。
  2かいめの ぜんぶ 実行（next build と ならべて）では 重い テスト 4つ（絵を えらぶ 問題・選択肢・check:emoji・パスワード再設定）が 120 秒 などで 時間切れ。
  4つとも ひとつずつ 実行すると 成功（1かいめの ぜんぶ 実行でも 成功して いた）ので、PC の 重さに よる 時間切れで、今回の 変更の せいでは ない。
- check:all の e2e・a11y・links・render（本物の DB・ブラウザ）は 今回 うごかして いない。

### つぎ
- A: ワールド2 から 1 ワールドずつ `scripts/roleplay/world-NN.ts` を 書いて 3人レビュー → merge（小2 L201〜 は 4〜6 ターン）。
- C（選択肢の 意味の かさなり）・D（小1〜2 の 画面の 漢字）は まだ。

## 2026-12-04 A（ワールド2〜4・L31〜120 の ロールプレイ台本）

### やった こと
- `scripts/roleplay/world-02.ts`・`world-03.ts`・`world-04.ts` に 台本を 書き、`npm run roleplay:merge -- 2 / 3 / 4` で world-02〜04.json に 入れた（aiTask.starterEn も 台本の さいしょの セリフに）。
  - 小1 なので 3〜4 ターン。QA で「かいわが みじかい」と いわれたので、ワールド1 より 4ターンを ふやした（ワールド2: 3ターン 10・4ターン 20／ワールド3: 13・17／ワールド4: 7・23）。
  - 1ターン 2〜3 の こたえ、こたえ ごとに 相手の 反応。相手は いままでの 相手（goalJa の なまえ）と おなじ。日本語は ひらがな・カタカナ だけ。
  - しつもんの 目標（What do you like? / What's your name? / What letter is this? / Who are you? など）は「Now you ask me!」の ターンで 子どもが きく。
- **3人レビュー**（run9 の 方法・A 先生／B ESL 専門家／C 声優 を べつべつに）: 2人 いじょうの 指摘 と 客観的な まちがい だけ なおした。
  きろくは `docs/run20/changes/world-02.md`（17 か所）・`world-03.md`（14 行・16 か所）・`world-04.md`（12 行）。
  例: L109 みちを しって いる フクロウの「Come with me!」が ぎゃく、TTS が 1もじずつ よむ おそれの ある「Grr!」→「Roar!」、L67・69・70 の「Here's … Here you are.」の くりかえし など。
- english:lint の phrasebook error 9（ステージ1 では「Here you go」で なく「Here you are」）を なおした（L37・L60・L92・L95・L98。子どもの 候補は「Sure! Here's M.」「OK! Here's T.」「OK! Here are the scissors.」に して ほかの 候補と かさならないように）。
  L84 の 反応「Wow, nice!」→「Oh, nice!」（L6 の「Wow. Nice」との 書きかたの ゆれ warn）。
- `tests/run20-roleplay.test.ts`: JSON と 台本ファイルが おなじかを ワールド1〜4（120 レッスン）で しらべ、L1〜120 が ぜんぶ 台本つき・3〜4 ターンで ある ことを たしかめる ように した。
- `docs/phrasebook.md` を `npm run phrasebook:doc` で 作りなおした（新しい セリフが ふえたため）。

### きめた こと
- 3つの ワールドを 1つずつ べつの 作業で 同時に 書き、それぞれ チェックが 0 に なるまで なおしてから レビューした（ワールドごとに 書いて レビューする やりかたは BRIEF の まま）。
- チェックの きまりに あわせた 書きかた:
  - 「Where…?」の あとに「Let's go to the ～.」だけの こたえは おかない（to が ばしょの ことばに 入って いない）。
  - 「This is my friend, Riko.」は 子どもへの よびかけと みなされるので つかわない。
  - 「Do you…?」で はじまる セリフの あとは Yes/No で はじまる こたえに する。L80 の「Do you want a star or a heart?」は「A star or a heart?」に した。
  - 「What's this?」の あとでは「I don't know.」「Hint, please.」が こたえと みなされないので、L101・102・105 は セリフの さいごに「Guess!」を つけた。
  - 同じ ターンの 候補が「too」「so」の ような みじかい ことばしか ちがわないと、いっても その 候補に ならない（L34・67・79・113）ので、ことばを かえた。
- チェックの きまり（`simulate.ts`）は 今回 かえて いない。

### たしかめた こと
- ワールド2・3・4 の シミュレーション（rolePlayDataIssues ＋ simulateScripted）: どれも 問題 0。`roleplay:merge -- N --check` も 一致。
- check:data: 問題の ある データ 0（レッスン 1,200・問題 442,953）。english:lint: error 0／warn 458（前回と おなじ。新しい セリフの warn は L9 の かぞえる 候補 だけ）。
- tsc: エラー 0。next build: 成功。
- vitest: ぜんぶ 実行で 3031/3032 成功。のこりの 1つ（check:emoji の テスト）は 重い PC での 時間切れ（前回と おなじ）で、ひとつだけ 実行すると 成功した（6/6）。
  1かいめの ぜんぶ 実行では phrasebook.md が ふるい ことも 見つかったので、作りなおして 成功（28/28）。
- check:all の e2e・a11y・links・render（本物の DB・ブラウザ）は 今回も うごかして いない。

### つぎ
- A: ワールド5（L121〜150）から。小2 の L201〜 は 4〜6 ターン。
- C（選択肢の 意味の かさなり）・D（小1〜2 の 画面の 漢字）は まだ。

## 2026-12-04 A（ワールド5〜7・L121〜210 の ロールプレイ台本）

### やった こと
- `scripts/roleplay/world-05.ts`・`world-06.ts`・`world-07.ts` に 台本を 書き、`npm run roleplay:merge -- 5 / 6 / 7` で world-05〜07.json に 入れた（aiTask.starterEn も 台本の さいしょの セリフに）。
  - ターン数: ワールド5 は 4ターン 30、ワールド6 も 4ターン 30（小1 の はんい 3〜4。QA の「みじかい」を うけて ぜんぶ 4）。
    ワールド7 は L181〜200（小1）が 4ターン 20、L201〜210（小2）が 5ターン 10（小2 の はんい 4〜6）。
  - 1ターン 2〜3 の こたえ、こたえ ごとに 相手の 反応。相手は いままでの 相手（goalJa の なまえ）。日本語は ひらがな・カタカナ だけ（L1〜400）。
  - L200・L210 も「おめでとう 200」「World 8 へ」などは 入れず、その ばめんの なかの かいわに した。
- **3人レビュー**（run9 の 方法・A 先生／B ESL 専門家／C 声優 を べつべつに）: 2人 いじょうの 指摘 と 客観的な まちがい だけ なおした。
  きろくは `docs/run20/changes/world-05.md`（9 か所 ＋ lint 2）・`world-06.md`（13 か所）・`world-07.md`（8 か所 ＋ lint 3 グループ）。
  例: L127 ドッジボールを えらんだ 子に「Run, run! Catch me!」→「Are you tired?」、L139 TTS が よみにくい「Shh!」→「Quiet!」、L154 もじの レッスンで まぎらわしい「letter for Grandma」→「card」、L199「I think so, too!」（ステージ1 の lint error）→「Yes! So pretty!」。
- ぜんぶ の テストで みつかった **ワールド6 の きまり**（小1 では 3人称の 動詞 has / says / likes / wants / goes / eats / does を まだ つかわない）に あわせ、ワールド6 の 台本 13 か所・ワールド5 の 2 か所（The clock says …）を なおした（changes に 追記）。
  ワールド7 は He / She の 3人称が 目標（Where does she work? など）なので そのまま。
- `scripts/roleplay-sim.ts`: JSON に 入れる まえに 台本ファイルを シミュレーション（`npx tsx scripts/roleplay-sim.ts N`）。問題の かずと ターン数の うちわけを 出す。
  （さいしょ `roleplay-check.ts` と したが、`-check.ts` は 本物の DB の チェック用の 名まえで 時間制限の テストに かかるので 名まえを かえた。）
- `tests/run20-roleplay.test.ts`: JSON と 台本ファイルの 一致を ワールド1〜7（210 レッスン）に ひろげ、L1〜200 は 3〜4・L201〜210 は 4〜6 ターンで ある ことを たしかめる。
- `docs/phrasebook.md` を 作りなおした。

### きめた こと
- 3つの ワールドを べつの 作業で 同時に 書き、それぞれ シミュレーションが 0 に なってから 3人レビュー → merge（ワールドごとに 書いて レビューする やりかたは BRIEF の まま）。
- チェックに あわせた 書きかた（`simulate.ts` は かえて いない）:
  - 「Yes, I do. / No, I don't.」の 目標（L193）は 相手が 2つ つづけて きき、子どもが「Yes, I do. No, I don't.」と こたえる。
  - 「He is a ～. / She is a ～.」の 目標は「What's his job? / What's her job?」の あとで こたえ、「Who is he?」は「Now you ask me!」の ターンで 子どもが きく。
  - 相手が じぶんの なまえを いう ときは「I'm Haru.」（「My name is Haru.」は 3人称と みなされる）。
  - 「A or B?」は セリフの さいごを えらぶ 形に（L157「How many desserts? One or two?」）。「Now you ask me!」は セリフの さいごに おく。
  - かずや ようびの こたえが いる ターンでは 〇〇 の 候補を おかない。
- english:lint の warn が 1つ ふえた（458 → 459）。L182 の「R-I-K-O」（なまえの つづりを いう レッスン）と「Riko」の 書きかたの ゆれ なので、のこした。

### たしかめた こと
- ワールド5・6・7 の シミュレーション: どれも 問題 0。`roleplay:merge -- N --check` も 一致。
- check:data: 問題の ある データ 0（レッスン 1,200・問題 442,953）。english:lint: error 0／warn 459。
- tsc: エラー 0。vitest: ぜんぶ 実行で 3032/3032 成功（114 ファイル）。next build: 成功。
- check:all の e2e・a11y・links・render（本物の DB・ブラウザ）は 今回も うごかして いない。新しい セリフの 音声は ブラウザの TTS（「R-I-K-O」の よみかたは まだ 耳で たしかめて いない）。

### つぎ
- A: ワールド8（L211〜240）から。小2 なので 4〜6 ターン。
- C（選択肢の 意味の かさなり）・D（小1〜2 の 画面の 漢字）は まだ。

## 2026-12-04 A（ワールド8〜10・L211〜300 の ロールプレイ台本）

### やった こと
- `scripts/roleplay/world-08.ts`・`world-09.ts`・`world-10.ts` に 台本を 書き、`npm run roleplay:merge -- 8 / 9 / 10` で world-08〜10.json に 入れた（aiTask.starterEn も 台本の さいしょの セリフに）。
  - 小2 なので 4〜6 ターン。ワールド8: 5ターン 27・6ターン 3（L220・L235・L240）／ワールド9: 5ターン 25・6ターン 5（L245・L260・L265・L269・L270）／
    ワールド10: 5ターン 27・6ターン 3（L297・L299・L300）。ふくしゅう・はっぴょうの レッスンを 6ターンに した。
  - 1ターン 2〜3 の こたえ、こたえ ごとに 相手の 反応。相手は いままでの 相手（goalJa の なまえ）。日本語は ひらがな・カタカナ だけ（L1〜400。くにや けんの なまえも かな）。
  - L240・L270・L300（ワールドの おわり）も「Let's go to World 9/10/11!」は 入れず、はっぴょうかいの なかの かいわに した。
  - ほんとうの なまえ・まちの なまえを いわなくて よい レッスン（L231〜236・L280・L288・L289 など）は、〇〇 を なまえや ばしょの なまえに しない（すきな もの・とくいな こと だけ）。
- **3人レビュー**（run9 の 方法・A 先生／B ESL 専門家／C 声優 を べつべつの エージェントで）: 2人 いじょうの 指摘 と 客観的な まちがい だけ なおした。
  きろくは `docs/run20/changes/world-08.md`（20 か所）・`world-09.md`（15 か所）・`world-10.md`（24 か所）。
  例: L212・L215 の つぎの セリフが 1つめの こたえの あと でしか つながらない、L238 の クイズの てんすうが 3てんを とばす、L267 の「だれが どこへ いった？」を 2人から えらぶ 形に、
  L254 フランスパンは soft → crunchy、L275 イカは「ten arms」→「ten legs」、L300 すいぞくかんの クジラ → イルカ、「Brr」「Mmm」「Eek」など TTS が よみにくい ことばを けした。
- merge の あとの english:lint で なおした もの: L277 の「Tochigi」（辞書に ない spelling error）→「Shizuoka」、1文が 8語を こえる 相手の セリフ（L212・L223・L252・L271・L274・L283）を みじかく、
  L248 の「film」（uk-word）→「record」。それぞれの changes に 追記。
- `tests/run20-roleplay.test.ts`: JSON と 台本ファイルの 一致を ワールド1〜10（300 レッスン）に ひろげ、L1〜300 が ぜんぶ 台本つき・ターン数が はんいに ある ことを たしかめる。
- `docs/phrasebook.md` を 作りなおした。

### きめた こと
- 3つの ワールドを べつの エージェントで 同時に 書いた。エージェントは シェルが つかえなかった ので、シミュレーションは メインで うごかして 結果を つたえた（ワールドごとに 書いて レビューする やりかたは BRIEF の まま）。
- チェックに あわせた 書きかた（`simulate.ts` は かえて いない）:
  - 「Where…?」の あとは in / at / there / it's などが いる ので、「Go straight.」だけ・「I want to go to Italy.」・「I went to the sea.」は おかない。
    みちあんないは「…Can you help me?」で おわらせて「Sure! Go straight.」、いきたい くには「Which country do you want to visit?」、なつやすみは「What did you do in summer?」と きく。
  - 「～ is from ～.」の 目標は「Where is ～ from?」の あと（It's from ～. は OK）か、「Ask me!」の ターンで 子どもが きく。
  - 「What can you do?」の こたえは I can だけ なので、We can の 目標は「What can we do?」「How can we ～?」で きく。
  - 「Now you ask me!」「Your turn!」の まえに「I like / I want / I'm ～.」の 文を おかない（子どもが おなじ 形で こたえる きまりに なる）。L233 だけ わざと「I want ～. Your turn!」。
  - 相手の 反応の 文（4語 いじょう）を つぎの ターンの 候補と おなじに しない（L234・L295 で 見つかった）。
- english:lint の warn が 459 → 468 に ふえた。のこりは 目標の 文 そのもの（L232「We have a park, but we don't have a zoo.」10語、L250「In Japan, we take off our shoes at school.」9語）など、
  ステージ1 の 1文 8語を こえる sentence-length warn なので のこした。

### たしかめた こと
- ワールド8・9・10 の シミュレーション（`npx tsx scripts/roleplay-sim.ts N`）: どれも 問題 0。
- check:data: 問題の ある データ 0（レッスン 1,200・問題 442,953）。english:lint: error 0／warn 468。
- tsc: エラー 0。vitest: ぜんぶ 実行で 3032/3032 成功（114 ファイル）。next build: 成功。
- check:all の e2e・a11y・links・render（本物の DB・ブラウザ）は 今回も うごかして いない。新しい セリフの 音声は ブラウザの TTS（けんの なまえ Ehime・Niigata などの よみかたは まだ 耳で たしかめて いない）。

### つぎ
- A: ワールド11（L301〜330）から。小2（〜L400）は 4〜6 ターン・日本語は かな だけ。
- C（選択肢の 意味の かさなり）・D（小1〜2 の 画面の 漢字）は まだ。

## 2026-12-04 A（ワールド11〜13・L301〜390 の ロールプレイ台本）

### やった こと
- `scripts/roleplay/world-11.ts`・`world-12.ts`・`world-13.ts` に 台本を 書き、`npm run roleplay:merge -- 11 / 12 / 13` で world-11〜13.json に 入れた（aiTask.starterEn も 台本の さいしょの セリフに）。
  - 小2 なので 4〜6 ターン。ワールド11: 5ターン 24・6ターン 6（L305・L310・L320・L325・L329・L330）／ワールド12: 5ターン 26・6ターン 4（L340・L350・L355・L360）／
    ワールド13: 5ターン 26・6ターン 4（L370・L375・L385・L390）。ふりかえり・はっぴょうの レッスンを 6ターンに した。
  - 1ターン 2〜3 の こたえ、こたえ ごとに 相手の 反応。相手は いままでの 相手（goalJa の なまえ）。日本語は ひらがな・カタカナ だけ（L1〜400）。
  - L330・L360・L390 も「World 12」「360 レッスン おめでとう」などは 入れず、その ばめんの なかの かいわに した。
  - ほんとうの なまえ・がっこうの なまえを いわなくて よい レッスンでは 〇〇 を なまえや ばしょに しない。先生は「our teacher」「she」で よぶ（「Ms. Emma」を 候補に 入れると よびかけの チェックに かかる）。
- **3人レビュー**（run9 の 方法・A 先生／B ESL 専門家／C 声優 を べつべつの エージェントで。こんかいは 1人が 3ワールド ぜんぶを みた）: 2人 いじょうの 指摘 と 客観的な まちがい だけ なおした。
  きろくは `docs/run20/changes/world-11.md`（17 か所）・`world-12.md`（15 か所）・`world-13.md`（11 か所）。
  例: L306「おなじ クラスなのに ちがう くみ」、L319 ふくすうの いしょうに「Can I try it?」、L325「Please read it!」が 2かい つづく、L328 キコの ゆめが writer（L311・L315 では singer）、
  L329 ハルの ゆめが サッカー（L316 では バスケットボール）、L358 うんどうかいを えらんだ あとの「Where did you go?」、L379 子どもが きいた しつもんを リコが くりかえす・あさ／よるの くいちがい。
- merge の あとの english:lint で なおした もの: phrasebook error 11（ステージ1 では「Do you want to」「I agree」「See you again」を つかわない → 「Is your dream to be ～?」「Will you ～?」「Me too!」「See you next time!」）、
  1文 9〜10語の 相手の セリフ・おわり・候補 9つを 8語 いかに。
- **エンジンの こまかい なおし**（`engine.ts` の `fillTemplate`）: 目標「～ said, ～.」（L308・L310）で、～ の ところが "…"（引用）で はじまると つかった ことに ならなかった。
  " で はじまっても よい ように して、台本も レッスンの 本文と おなじ "Well done!" の 書きかたに した。テストを 1つ たした。
- `tests/run20-roleplay.test.ts`: JSON と 台本ファイルの 一致を ワールド1〜13（390 レッスン）に ひろげ、L1〜390 が ぜんぶ 台本つき・ターン数が はんいに ある ことを たしかめる。
- `docs/phrasebook.md` を 作りなおした。

### きめた こと
- 3つの ワールドを べつの エージェントで 同時に 書いた（こんかいは エージェントも シミュレーションを うごかせた）。レビューも 3人を 同時に、なおしは メインで まとめて いれた。
- チェックに あわせた 書きかた（`simulate.ts` は かえて いない）:
  - 相手の セリフが「Thank you!」で おわると 子どもの こたえは「You're welcome」の 形で ないと いけない（L377 の おみせやさんごっこ）。カードを わたす ときは「This is for you!」で おわらせる（L323）。
  - 子どもが きく 目標（Who catches ～? など）と 相手が きく ターンが おなじ しつもんに なる ときは、子どもの しつもんへの 反応を「Good question! Let's find out!」に して こたえを さきに いわない（L379）。
  - 「How do you feel?」の あとは happy / I'm の こたえだけ、「Which ～ do you like?」の あとは I like だけ なので、ほかの こたえに したい ときは ききかたを かえた（L316・L319）。
  - 1つの 候補が ほかの 候補を ふくむ（"All aboard!" と "All aboard! Let's go!"）と いっても その 候補に ならないので、ことばを かえた。
- english:lint の warn は 468 → 473。のこりは 目標の 文 そのもの（L314「When I'm older, I want to be a ～.」9語 など）なので のこした。
- 子どもの 候補の 日本語の 一人称が ワールド11 は「ぼく」、ワールド12・13 は「わたし」が おおい。スタイルの ちがいと して そろえて いない。

### たしかめた こと
- ワールド11・12・13 の シミュレーション（`npx tsx scripts/roleplay-sim.ts N`）: どれも 問題 0。`roleplay:merge -- N --check` も 一致。
- check:data: 問題の ある データ 0（レッスン 1,200・問題 442,953）。english:lint: error 0／warn 473。
- tsc: エラー 0。vitest: ぜんぶ 実行で 3032/3032 成功（114 ファイル。その あと たした テスト 1つ を 入れた run20-roleplay も 14/14 成功）。next build: 成功。
- check:all の e2e・a11y・links・render（本物の DB・ブラウザ）は 今回も うごかして いない。新しい セリフの 音声は ブラウザの TTS。

### つぎ
- A: ワールド14（L391〜420）から。L391〜400 は 小2（4〜6 ターン・日本語は かな だけ）、L401〜 は 小3。
- C（選択肢の 意味の かさなり）・D（小1〜2 の 画面の 漢字）は まだ。

## 2026-12-05 A（ワールド14〜16・L391〜480 の ロールプレイ台本）

### やった こと
- `scripts/roleplay/world-14.ts`・`world-15.ts`・`world-16.ts` に 台本を 書き、`npm run roleplay:merge -- 14 / 15 / 16` で world-14〜16.json に 入れた（aiTask.starterEn も 台本の さいしょの セリフに）。
  - 4〜6 ターン。ワールド14: 5ターン 23・6ターン 7（L395・L400・L405・L410・L415・L419・L420）／ワールド15: 5ターン 23・6ターン 7（L425・L430・L435・L440・L445・L449・L450）／
    ワールド16: 5ターン 22・6ターン 8（L455・L460・L465・L470・L475・L476・L479・L480）。ふりかえり・はっぴょうの レッスンを 6ターンに した。
  - 1ターン 2〜3 の こたえ、こたえ ごとに 相手の 反応。相手は いままでの 相手（goalJa の なまえ）。
  - 日本語: L391〜400（小2）は ひらがな・カタカナ だけ。L401〜480（小3）も ルールでは 漢字を つかえるが、いままでと おなじ かな だけの 書きかたに そろえた。
  - L400（400 かい きねん）・L420・L450・L480（ワールドの おわり）も「400」「World 15」などは 入れず、その ばめんの なかの かいわに した。ねだんは ぜんぶ 円。
  - なまえ・じゅうしょを いわなくて よい レッスン（L417・L420・L425・L445・L450・L455・L457・L472・L475・L478・L480）では 〇〇 を なまえや ばしょに しない（たべもの・すきな こと・みつけた もの だけ）。
- **3人レビュー**（run9 の 方法・A 先生／B ESL 専門家／C 声優 を べつべつの エージェントで。1人が 2〜3 ワールドを みた）: 2人 いじょうの 指摘 と 客観的な まちがい だけ なおした。
  きろくは `docs/run20/changes/world-14.md`（24 行）・`world-15.md`（19 行 ＋ lint 1）・`world-16.md`（22 行）。
  こんかい おおかった 指摘:
  - 反応が しつもんで おわるのに、つぎの セリフが べつの しつもんで こたえられない（L459「Did you play on the swings?」→「Was it fun?」など 10 か所 いじょう）。
  - 1つの えらびかたでしか でて こない もの（いぬ・はこ・にんじん・りんご）を つぎの セリフで いう（L402・L408・L436・L440・L448・L466・L468・L473）。
  - 反応と つぎの セリフを つなげて よむと おなじ ことばが 2かい（「Here you go. Here you go.」「Oh, nice! Oh, nice!」「Great start! Great start!」）。
  - かず・事実: L397 の たなの かず、L439 の ちがいの かず、L432 サッカーで「Good catch!」、L441 テントの「Stay away from the door!」、L477 きの うえの ぼうしを「caught」。
  - TTS が よみにくい「Phew」「Ooh」、L476 の「Buy?」（Bye に きこえる）。
- merge の あとの english:lint で なおした もの: L448 の あたらしい 反応の 書きかたの ゆれ（「Aww! So cute!」→「Aww, so cute!」）。
- `tests/run20-roleplay.test.ts`: JSON と 台本ファイルの 一致を ワールド1〜16（480 レッスン）に ひろげ、L1〜480 が ぜんぶ 台本つき・ターン数が はんいに ある ことを たしかめる。
- `docs/phrasebook.md` を 作りなおした。

### きめた こと
- 3つの ワールドを べつの エージェントで 同時に 書いた。ワールド14 の エージェントが とちゅうで とまった ので、つづきを たのんだ（ワールド15・16 の レビューは さきに はじめた）。
  エージェントの english:lint は 許可が なく うごかせなかった ワールドが あったので、lint は メインで まとめて うごかした。
- レビューの なおしで「客観的な まちがい」に 入れた もの: えらびかたに よって つながらない セリフ・こたえの ない しつもん・つなげて よむと おなじ ことばの くりかえし・日本語の 意味の ずれ・漢字。
- チェックに あわせた 書きかた（`simulate.ts` は かえて いない）:
  - 「Do you have any ～?」「Is it ～?」「Was it / Were you ～?」「Did you ～?」の あとは Yes/No で はじまる こたえ（「Yes, a little.」「No. Sorry, we don't have any.」）。
  - 「Yes, I was. / No, I wasn't.」（L464）・「Yes, I am! / No, I'm not.」（L446）は 相手が 2つ つづけて きき、子どもが 2つ つづけて こたえる（L193 と おなじ）。
  - 「Where…?」の あとは in / at / there / it's などが いる。「To the wall painting!」は とおらないので「I went to the wall painting. It's so old!」（L479）。
    「Where did you go…?」の 目標は「What did you do last weekend?」で きき、子どもが「Now you ask me!」の ターンで きく（L459・L460）。
  - 子どもの 候補で ほかの キャラの なまえを 文の はじめに おくと よびかけに なる（L423「Haru! And …」→「Second is Haru! …」）。Ms. Emma は 候補に 入れない（「Ms.」で 文が きれる）。
  - 「How many」の こたえの かずに thousand は 入って いないので、L397 は「Now guess the number of books!」→「A thousand books!」に した。
  - 「I'm ～ing now.」（L431）は 動詞と now の あいだに ことばを 入れない。「〇〇, please.」だけの 候補は いっても あたらないので「I'd like 〇〇, please.」（L408）。
- english:lint の warn は 473 の まま（ふえて いない）。

### たしかめた こと
- ワールド14・15・16 の シミュレーション（`npx tsx scripts/roleplay-sim.ts N`）: どれも 問題 0。merge も した。
- check:data: 問題の ある データ 0（レッスン 1,200・問題 442,953）。english:lint: error 0／warn 473。
- tsc: エラー 0。vitest: ぜんぶ 実行で 3033/3033 成功（114 ファイル）。next build: 成功。
- check:all の e2e・a11y・links・render（本物の DB・ブラウザ）は 今回も うごかして いない。新しい セリフの 音声は ブラウザの TTS。

### つぎ
- A: ワールド17（L481〜510）から。小3（4〜6 ターン）。
- C（選択肢の 意味の かさなり）・D（小1〜2 の 画面の 漢字）は まだ。

## 2026-12-05 A（ワールド17〜19・L481〜570 の ロールプレイ台本）

### やった こと
- `scripts/roleplay/world-17.ts`・`world-18.ts`・`world-19.ts` に 台本を 書き、`npm run roleplay:merge -- 17 / 18 / 19` で world-17〜19.json に 入れた（aiTask.starterEn も 台本の さいしょの セリフに）。
  - 小3・4〜6 ターン。どの ワールドも 5ターン 23・6ターン 7。6ターンは ふりかえり・はっぴょう・ワールドの おわりの レッスン
    （ワールド17: L485・L490・L495・L500・L505・L509・L510／ワールド18: L515・L520・L525・L530・L535・L539・L540／ワールド19: L545・L550・L555・L560・L565・L569・L570）。
  - 1ターン 2〜3 の こたえ、こたえ ごとに 相手の 反応。相手は goalJa の なまえ。日本語は いままでと おなじ かな だけ。
  - L500（500 かい きねん の ケーキ パーティー）・L510・L540・L570 も「500」「World 18」などは 入れず、その ばめんの なかの かいわに した。
  - なまえ・じゅうしょを いわなくて よい レッスン（L503・L504・L508・L538・L540・L560 など）では 〇〇 を なまえや ばしょに しない。
- **3人レビュー**（run9 の 方法・A 先生／B ESL 専門家／C 声優 を べつべつの エージェントで。ワールド17 は 3人、ワールド18・19 は べつの 3人が 2ワールドを みた）:
  2人 いじょうの 指摘 と 客観的な まちがい だけ なおした。きろくは `docs/run20/changes/world-17.md`（22 行）・`world-18.md`（14 行）・`world-19.md`（20 行）。
  こんかい おおかった 指摘:
  - えらびかたに よって つながらない セリフ（L485 の まとめが それまでの えらびかたと ちがう、L495 で ちきゅうを あてた あとに「つき」と まちがえる、L536 で 子どもが いった どうぶつの アイデアを あとで また いう、L570 にじの あとに「おまつりの おと」）。
  - 反応と つぎの セリフで おなじ ことばを 2かい（L490 show、L492 Saturn×3、L493 on the wall、L533 three、L509 look）。
  - 話の むじゅん（L557 ルールの せつめいの とちゅうで あそぶ、L559 ハルが じぶんで ルールを いって から「3まいで いい」、L554 たのんで いない はさみを ことわる、L551 かみの けと ゴーグル）。
  - 比較の まちがい（L515 2つで the tallest、L516 more と いちばん）、アメリカ英語で 15ど（15°F）、文法（L504「And you don't forget, too」、L508「What do you hope?」）。
  - TTS が よみにくい「Hmm」「Aww」「Hehe」と、wind／wound（かぜ・けが と よまれる）。
  - 日本語の 意味の ずれ（L509「なつかしく なる」→「おわかれ するのが さびしい」、L534「ほんと」、L561「ひとが みえる」、L563 by ～ing が めいれいに）。
- merge の あとの english:lint: L506 の 反応を レッスン本文と おなじ「Wow, you got a line!」に そろえた。
- `tests/run20-roleplay.test.ts`: JSON と 台本ファイルの 一致を ワールド1〜19（570 レッスン）に ひろげ、L1〜570 が ぜんぶ 台本つき・ターン数が はんいに ある ことを たしかめる。
- `docs/phrasebook.md` を 作りなおした。

### きめた こと
- 3つの ワールドを べつの エージェントで 同時に 書いた。ワールド18・19 の エージェントは いちど ファイルを 書かずに とまったので つづきを たのんだ。
  ワールド19 の エージェントは コマンドが うごかせず シミュレーションを メインで うごかした（問題 0）。レビューは ワールド17 を さきに はじめ、なおしは メインで まとめて いれた。
- レビューの 指摘で、レッスンの 場面と 台本の ずれ（L547 かんむり／場面は ロボット、L567 オルゴール／場面は ゆめの きかい、L556 つかれて いる のが ビリモ／場面は キコ）は 1人だけの 指摘で、
  目標の 表現は つかえて いて レッスンの なかでは つじつまが あうので なおさなかった。
- チェックに あわせた 書きかた（`simulate.ts` は かえて いない）:
  - 相手の セリフが「Can you ～?」「Do you want ～?」で おわると Yes/No の こたえが いる。L549 は「Let's find out. Ask me something!」、L554 は「Oh, you're looking at my scissors! … Sorry!」に した。
  - 目標の 文（L548「Then, wind it up.」）は TTS の よみまちがいが あっても 候補に のこす。もう 1つの 候補だけ「turn the key three times」に した。
  - 目標「You're the best friend.」は「You're the best friend ever!」でも つかった ことに なる（L537）。
  - 「Was it ～?」の あとは Yes/No で はじめる ので、L521「Yes! It was as big as a bus!」は のこした。
- english:lint の warn は 473 → 474。ふえた 1つは L569 の「thank-you note」（ただしい 書きかた）と「thank you」の ゆれ なので のこした。

### たしかめた こと
- ワールド17・18・19 の シミュレーション（`npx tsx scripts/roleplay-sim.ts N`）: どれも 問題 0。merge も した。
- check:data: 問題の ある データ 0（レッスン 1,200・問題 442,953）。english:lint: error 0／warn 474。
- tsc: エラー 0。vitest: ぜんぶ 実行で 3032/3033（おちた 1つは phrasebook.md の 作りなおし まえ）→ `npm run phrasebook:doc` の あと phrasebook・run20-roleplay の テスト 42/42 成功。next build: 成功。
- check:all の e2e・a11y・links・render（本物の DB・ブラウザ）は 今回も うごかして いない。新しい セリフの 音声は ブラウザの TTS。

### つぎ
- A: ワールド20（L571〜600）から。小3（4〜6 ターン）。L601〜 は 小4。
- C（選択肢の 意味の かさなり）・D（小1〜2 の 画面の 漢字）は まだ。
