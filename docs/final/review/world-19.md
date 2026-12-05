# FINAL 3 内容レビュー: ワールド19（レッスン 541〜570・ぜんぶ 小3）

- 日付: 2026-12-06
- やりかた: ワールド1〜18 と おなじ（3人 × 前半・後半）。おなじ なおしは きまり（`.tmp/review/w19-gen.cjs`）で ワールド19 の こどもが みる 欄に あてて、1 欄 1 なおしに まとめた。3年生の きまり（1・2年の かんたんな 漢字は よい・むずかしい 漢字は かな・文を よむ／かく かだいは なし）。なおした あと `w15-scan.cjs` で 1・2年 いがいの 漢字が こどもの 欄に のこって いない ことを たしかめた（のこり 0。〇 は ロールプレイの あなうめ）。
- 指摘 226（欄 146・2人 いじょう 60・客観 75）→ なおし **84 欄**（台本 `scripts/roleplay/world-19.ts` も おなじ ように）。指摘の ぜんぶは `findings-19.md`。

## おもな なおし
- **3年生に むずかしい 漢字（2〜3人・客観）**: 工房 → こうぼう（sceneJa・goalJa・会話・字幕・expressions・titleJa L555／L569・topic L569／L570 ぜんぶ。からくり工房 → からくり こうぼう）、機械 → きかい（L543）、講習 → こうしゅう（L551）、重ねて → かさねて（L547・L550 の tipJa、ワールド18 と おなじ）。topic の 文法の ことば（リード）: 3単現 → 3にんしょう たんすうの s（L541・ワールド13 と おなじ）、命令文 → めいれいの いいかた（L543・L566、ワールド14 と おなじ）。titleJa を かえたので `npx tsx scripts/curriculum-index.ts` で titles.json を つくりなおした。
- **かく かだい → いう（2〜3人）**: L555 きまりポスター の seg1 ゴール「Write three rules」→ Make、seg20 まとめ「write rules」→ make（ja は つくろう・いえて）、topic「かいて」→ かんがえて（リード）。L568 つくりかたカード の seg1 ゴール → Tell how to make something in four steps（ja つくりかたを いおう）、seg20「Great writing!」→ Great job! … tell how to make、seg0「writing a how-to card」→ making（A・おなじ レッスン）、topic → 4ステップで いう、sceneJa → カードを つくる（リード）。カードと いう おはなしは のこした（ワールド18 の L538 ガイドブック と おなじ）。
- **ほかの 2人 いじょう**: L551 seg0 字幕「ガジェット こうぼう」→ からくり こうぼう（A+B+C）、L569 reply「スパナ」→ レンチ（A+B+C）、L546 ロールプレイ「かどを おりさげて」→ したに おって、「push it slowly」→ Hold it here and throw it gently（レッスンの ひょうげん・reply は Whoosh!）、L552 turns[2]「Wait until they cool down」に You must（A+B）、L555 turns[1]「かしあわなければ」→ みんなで つかわなければ（reply も）、L550 reply「みんな だいすき だって」→ よろこんでたよ、L558 seg3「はこ」→ しかく、L559 seg8「まちがえたら ごめんね」→「ごめんね」と いう（エマ先生が あやまって いるように よめる）、L565 seg7 さいごの「Of course!」に Kiko says（字幕も）。
- **ほかの 客観（1人）**: L558 seg17「I rolled a four … tell your friend … You can move」→ Your friend rolled a four（つじつま・A）、L561 seg17「The something helps people something」→ Tell me how it helps people（A）、L552 seg9「M B at the end」→ plumber は おわりで ない ので M B.（C）、L551 expressions[2]・seg15「てぶくろも」→ てぶくろを（en に too なし・B）、L547 seg3「かけら」→ ぶぶん（B）、L565 seg8「なにか いう」→ なんの はつめいか いう（B）。

## なおさなかった おもな もの
- L562 turns[3] リコの「そらに えを かける きかい」（A+B・会話では キコの きかい）→ ロールプレイは べつの はなしで、こどもが「へやを そうじ」を えらぶので リコが おなじ ことを いうと かさなる。のこした（ワールド18 の L525 と おなじ）。
- L551 ビリモ「I don't have hair!」（A 1人・つじつま）→ かみを むすぶ きまりの あとの ビリモの じょうだん として なりたつ。会話の en は がくしゅう こうもく なので のこした。
- school.testPoints（L555・L568 の かける、B／A 1人）・teacherScript（L568 の write）・school.grammar（3単現・命令文）→ 親の 画面／中の メモで 2人の 指摘 なし（ワールド16〜18 と おなじ）。L555・L568 の tpr（Write the title・write step one）と seg8「タイトルを かく」→ tpr の まね・おはなしの 中の かく は のこした。
- なければ ならない → なきゃ いけない（L557・L560・L567・L569、B 1人）、ねじ／ネジ（L548・L549）、はね／つばさ（L546）、とって／ハンドル（L543）、うん＋いいですか（L554）、ペンキ→えのぐ（L553）、こうへい・えきたい の いいかえ（L559）、すばやく クイズ（L556）、Must is a strong yes（L552）、bike to school（L561）、a paper（L566）、ゴミ（L564）、piece of paper（L557）、e で おわる → r（L568 tipJa）、しっかり した（L544）、のこぎりは おとなと（L542）→ 1人の 好み。

## BACKLOG
- コードの クイズ（`quiz-template`・`src/lib/curriculum/w19Phonics.ts` ほか）: L547 解説「scan は みじかい 母音 ＋ 子音 1つ。n を 重ねて er で scanner」（A+B・重 と 母音・子音）→ ワールド15・16・18 と おなじ「みじかい おとで、さいごの もじが 1つ。n を かさねて」に。L564・L570 の ヒント「（bring の 過去形）」「（think の 過去形）」（A+B+C／B・過去形 は むずかしい 漢字）→ けすか「すぎた かたち」に。リードが コードを みる。
- 声（C だけ）: kw・skw（L556〜L560・L566・L568・L570、K-W と よまれる → kwuh など）、two Ts／Ns（L547・L550 → T's）、L548「Or at the end」（or と よまれる）・El-e-va-tor、L554「Say sul.」、L563「i n g」→ I N G、L565 seg1「〜の ために」・L570 seg1「by ～ing は 〜する ことで」の ～ → 声を つくる まえに まとめて。
- titleJa は L555・L569 を かえた（titles.json を つくりなおし）。

## なおした 欄（84）

| L | 欄 | before | after | 理由 |
|---:|---|---|---|---|
| 541 | `school.topic` | This machine makes toys.：きかいの はたらきを いう（3単現の ふくしゅう） | This machine makes toys.：きかいの はたらきを いう（3にんしょう たんすうの s の ふくしゅう） | objective(リード): 3年生に むずかしい 漢字（w15-scan の のこり・1・2年の 漢字 いがいは かなに）・文法の ことば（ワールド13 の 3にんしょう たんすう と おなじ） |
| 541 | `conversation.sceneJa` | 谷の むこう、からくり工房の とびらを あける | 谷の むこう、からくり こうぼうの とびらを あける | objective(A+B(+C)):3年生に むずかしい 漢字（1・2年の 漢字 いがいは かなに） |
| 541 | `conversation.aiTask.goalJa` | ハルと、工房の きかいを みて、This machine makes ～. / What does it do? で はたらきを いいあおう | ハルと、こうぼうの きかいを みて、This machine makes ～. / What does it do? で はたらきを いいあおう | objective(A+B(+C)):3年生に むずかしい 漢字（1・2年の 漢字 いがいは かなに） |
| 542 | `conversation.sceneJa` | 工房の どうぐだなで | こうぼうの どうぐだなで | objective(A+B(+C)):3年生に むずかしい 漢字（1・2年の 漢字 いがいは かなに） |
| 542 | `conversation.aiTask.goalJa` | リコと、工房の どうぐを ゆびさして、What's this tool? / It's used for ～ing. で つかいみちを せつめいしよう | リコと、こうぼうの どうぐを ゆびさして、What's this tool? / It's used for ～ing. で つかいみちを せつめいしよう | objective(A+B(+C)):3年生に むずかしい 漢字（1・2年の 漢字 いがいは かなに） |
| 543 | `school.topic` | Push this button. Then, turn it.：つかいかたを じゅんばんに せつめいする（命令文 ＋ Then） | Push this button. Then, turn it.：つかいかたを じゅんばんに せつめいする（めいれいの いいかた ＋ Then） | objective(リード): 3年生に むずかしい 漢字（w15-scan の のこり・1・2年の 漢字 いがいは かなに）・文法の ことば（ワールド14 の めいれいの いいかた と おなじ） |
| 543 | `conversation.sceneJa` | 工房の からくり機械の つかいかたを ならう | こうぼうの からくり きかいの つかいかたを ならう | objective(A+B(+C)):3年生に むずかしい 漢字（1・2年の 漢字 いがいは かなに） |
| 544 | `conversation.sceneJa` | 工房で、ネジを しめる | こうぼうで、ネジを しめる | objective(A+B(+C)):3年生に むずかしい 漢字（1・2年の 漢字 いがいは かなに） |
| 545 | `conversation.sceneJa` | 工房で、どうぐ あてクイズ | こうぼうで、どうぐ あてクイズ | objective(A+B(+C)):3年生に むずかしい 漢字（1・2年の 漢字 いがいは かなに） |
| 546 | `conversation.sceneJa` | 工房の さぎょうだいで、かみひこうきを つくる | こうぼうの さぎょうだいで、かみひこうきを つくる | objective(A+B(+C)):3年生に むずかしい 漢字（1・2年の 漢字 いがいは かなに） |
| 546 | `conversation.rolePlay.turns[1].answers[0].ja` | それから、かどを おりさげて。 | それから、かどを したに おって。 | A+B: expressions・tpr と おなじ やく（おりさげる は かたい） |
| 546 | `conversation.rolePlay.turns[3].answers[1].en` | Hold it here and push it slowly. | Hold it here and throw it gently. | A+B: かみひこうきは おしださない・この レッスンの ひょうげん Hold it here and throw it gently |
| 546 | `conversation.rolePlay.turns[3].answers[1].ja` | ここを もって、ゆっくり おしだしてね。 | ここを もって、そっと なげてね。 | A+B: おなじ |
| 546 | `conversation.rolePlay.turns[3].answers[1].reply.en` | OK! Slowly... It's flying! | OK! Whoosh! It's flying! | A+B: こたえに あわせる（answers[0] の Gently と かさならない ように） |
| 546 | `conversation.rolePlay.turns[3].answers[1].reply.ja` | よし！ ゆっくり… とんでる！ | よし！ ビューン！ とんでる！ | A+B: おなじ |
| 547 | `phonics.tipJa` | erase（けす）は e で おわるので r だけ: eraser。staple → stapler。cut は t を 重ねて cutter、scan は n を 重ねて scanner。 | erase（けす）は e で おわるので r だけ: eraser。staple → stapler。cut は t を かさねて cutter、scan は n を かさねて scanner。 | objective(A+B): 重 は 3年生の 漢字（ワールド18 と おなじ かさねる） |
| 547 | `teacher.segments[3].subtitleJa` | part。おおきな ものの ひとつの かけら。うでは ロボットの パーツ。part！ | part。おおきな ものの ひとつの ぶぶん。うでは ロボットの パーツ。part！ | objective(B): かけら は こわれた はへん（en は One piece of something bigger） |
| 550 | `phonics.tipJa` | -er と -or の ふりかえり: opener・cutter（er）、elevator・inventor（or）。cutter は t を 重ねる。 | -er と -or の ふりかえり: opener・cutter（er）、elevator・inventor（or）。cutter は t を かさねる。 | objective(A+B): 重 は 3年生の 漢字（ワールド18 と おなじ かさねる） |
| 550 | `conversation.sceneJa` | 工房で、つくりかたの はっぴょうかい | こうぼうで、つくりかたの はっぴょうかい | objective(A+B(+C)):3年生に むずかしい 漢字（1・2年の 漢字 いがいは かなに） |
| 550 | `conversation.rolePlay.turns[4].answers[1].reply.ja` | うん！ みんな だいすき だって！ | うん！ みんな とても よろこんでたよ！ | A+B: だいすき だって は つたえぎき（Everyone loved it!） |
| 551 | `school.expressions[2].ja` | てぶくろも つけなければ ならない？ ― うん、そうだよ。 | てぶくろを つけなければ ならない？ ― うん、そうだよ。 | objective(B): en に too が ない（クイズにも でる） |
| 551 | `conversation.sceneJa` | 工房の あんぜん講習 | こうぼうの あんぜん こうしゅう | objective(A+B(+C)):3年生に むずかしい 漢字（1・2年の 漢字 いがいは かなに） |
| 551 | `conversation.lines[0].ja` | きょうは わたしが 工房の おやかた。あんぜん講習へ ようこそ！ | きょうは わたしが こうぼうの おやかた。あんぜん こうしゅうへ ようこそ！ | objective(A+B(+C)):3年生に むずかしい 漢字（1・2年の 漢字 いがいは かなに） |
| 551 | `conversation.aiTask.goalJa` | リコと、工房の あんぜんの きまりを You have to ～. で つたえよう。Do I have to ～? と きかれたら Yes, you do. で こたえよう | リコと、こうぼうの あんぜんの きまりを You have to ～. で つたえよう。Do I have to ～? と きかれたら Yes, you do. で こたえよう | objective(A+B(+C)):3年生に むずかしい 漢字（1・2年の 漢字 いがいは かなに） |
| 551 | `teacher.segments[0].subtitleJa` | こんにちは、わかい はつめいかの みんな！ ガジェット こうぼうへ おかえり。きょうは わたしが こうぼうの おやかた。あんぜん こうしゅうへ ようこそ！ | こんにちは、わかい はつめいかの みんな！ からくり こうぼうへ おかえり。きょうは わたしが こうぼうの おやかた。あんぜん こうしゅうへ ようこそ！ | A+B+C: ほかの レッスンは ぜんぶ からくり こうぼう |
| 551 | `teacher.segments[15].subtitleJa` | 「てぶくろも つけなければ ならない？ ― うん、そうだよ。」 | 「てぶくろを つけなければ ならない？ ― うん、そうだよ。」 | objective(B): en に too が ない（クイズにも でる） |
| 552 | `school.expressions[2].ja` | 工房の なかを はしっては いけないよ。 | こうぼうの なかを はしっては いけないよ。 | objective(A+B(+C)):3年生に むずかしい 漢字（1・2年の 漢字 いがいは かなに） |
| 552 | `conversation.lines[6].ja` | それに 工房の なかを はしっては いけないよ。あるいてね、ビリモ！ | それに こうぼうの なかを はしっては いけないよ。あるいてね、ビリモ！ | objective(A+B(+C)):3年生に むずかしい 漢字（1・2年の 漢字 いがいは かなに） |
| 552 | `conversation.rolePlay.turns[2].answers[1].en` | Wait until they cool down. | You must wait until they cool down. | A+B: こたえに この レッスンの must を のこす |
| 552 | `conversation.rolePlay.turns[2].answers[1].ja` | さめるまで まってね。 | さめるまで またなければ いけないよ。 | A+B: おなじ（expressions と おなじ やく） |
| 552 | `teacher.segments[9].say` | Sound time! M B at the end. Close your lips, mmm. The B is silent. Thumb. Climb. Comb. Plumber. | Sound time! M B. Close your lips, mmm. The B is silent. Thumb. Climb. Comb. Plumber. | objective(C): plumber の mb は おわりで ない |
| 552 | `teacher.segments[9].subtitleJa` | おとの じかん！ おわりの mb。くちびるを とじて「ンー」。b は よまない。thumb、climb、comb、plumber。 | おとの じかん！ mb。くちびるを とじて「ンー」。b は よまない。thumb、climb、comb、plumber。 | objective(C): おなじ |
| 552 | `teacher.segments[9].subtitleEn` | Sound time! M B at the end. Close your lips, mmm. The B is silent. Thumb. Climb. Comb. Plumber. | Sound time! M B. Close your lips, mmm. The B is silent. Thumb. Climb. Comb. Plumber. | objective(C): plumber の mb は おわりで ない |
| 554 | `conversation.sceneJa` | 工房の おやかたに どうぐを かりる | こうぼうの おやかたに どうぐを かりる | objective(A+B(+C)):3年生に むずかしい 漢字（1・2年の 漢字 いがいは かなに） |
| 554 | `conversation.aiTask.goalJa` | リコと、工房の おやかたに May I use ～? と ていねいに きいて、どうぐを かりよう。かりたら Thank you! と いおう | リコと、こうぼうの おやかたに May I use ～? と ていねいに きいて、どうぐを かりよう。かりたら Thank you! と いおう | objective(A+B(+C)):3年生に むずかしい 漢字（1・2年の 漢字 いがいは かなに） |
| 555 | `titleJa` | 工房の きまりポスター | こうぼうの きまりポスター | objective(A+B(+C)):3年生に むずかしい 漢字（1・2年の 漢字 いがいは かなに） |
| 555 | `school.topic` | We must clean up. We have to share tools.：きまりを 3つ かいて ポスターに する（まとめ） | We must clean up. We have to share tools.：きまりを 3つ かんがえて ポスターに する（まとめ） | リード: 2〜3人の なおしに あわせて こどもの かだいを いう に（ワールド18 の L534・L538 と おなじ） |
| 555 | `conversation.sceneJa` | 工房の きまりポスターを つくる | こうぼうの きまりポスターを つくる | objective(A+B(+C)):3年生に むずかしい 漢字（1・2年の 漢字 いがいは かなに） |
| 555 | `conversation.lines[0].ja` | 工房の きまりポスターを つくりましょう。なにか アイデアは？ | こうぼうの きまりポスターを つくりましょう。なにか アイデアは？ | objective(A+B(+C)):3年生に むずかしい 漢字（1・2年の 漢字 いがいは かなに） |
| 555 | `conversation.aiTask.goalJa` | キコと、工房や きょうしつの きまりを We must ～. / We have to ～. / We should ～. で 3つ かんがえよう | キコと、こうぼうや きょうしつの きまりを We must ～. / We have to ～. / We should ～. で 3つ かんがえよう | objective(A+B(+C)):3年生に むずかしい 漢字（1・2年の 漢字 いがいは かなに） |
| 555 | `conversation.rolePlay.turns[1].answers[0].ja` | きまり その2：どうぐを かしあわなければ ならない。 | きまり その2：どうぐは みんなで つかわなければ ならない。 | A+B: share tools は ほかの 欄で みんなで つかう |
| 555 | `conversation.rolePlay.turns[1].answers[0].reply.ja` | そう！ かしあうのは だいじ！ | そう！ みんなで つかうのは だいじ！ | リード: こたえの なおしに あわせる |
| 555 | `teacher.segments[1].say` | Today's goal. Write three rules. We must clean up. We have to share tools. We should help each other. should は したほうが いい. | Today's goal. Make three rules. We must clean up. We have to share tools. We should help each other. should は したほうが いい. | A+B+C: 3年生にも 文を かく かだいは もとめない（いう に。tpr の まねは のこす） |
| 555 | `teacher.segments[1].subtitleJa` | きょうの ゴール。きまりを 3つ かこう。We must clean up。We have to share tools。We should help each other。should は「したほうが いい」。 | きょうの ゴール。きまりを 3つ つくろう。We must clean up。We have to share tools。We should help each other。should は「したほうが いい」。 | A+B+C: 3年生にも 文を かく かだいは もとめない（いう に。tpr の まねは のこす） |
| 555 | `teacher.segments[1].subtitleEn` | Today's goal. Write three rules. We must clean up. We have to share tools. We should help each other. | Today's goal. Make three rules. We must clean up. We have to share tools. We should help each other. | A+B+C: 3年生にも 文を かく かだいは もとめない（いう に。tpr の まねは のこす） |
| 555 | `teacher.segments[20].say` | What a great poster! You can write rules with must, have to and should, and read all the silent letters. Next, talk with Kiko! キコちゃん と おはなし してね. Bye-bye! | What a great poster! You can make rules with must, have to and should, and read all the silent letters. Next, talk with Kiko! キコちゃん と おはなし してね. Bye-bye! | A+B+C: 3年生にも 文を かく かだいは もとめない（いう に。tpr の まねは のこす） |
| 555 | `teacher.segments[20].subtitleJa` | すてきな ポスター！ must、have to、should で きまりを かけて、よまない もじも ぜんぶ よめたね。このあと キコちゃんと おはなし してね。ばいばい！ | すてきな ポスター！ must、have to、should で きまりが いえて、よまない もじも ぜんぶ よめたね。このあと キコちゃんと おはなし してね。ばいばい！ | A+B+C: 3年生にも 文を かく かだいは もとめない（いう に。tpr の まねは のこす） |
| 555 | `teacher.segments[20].subtitleEn` | What a great poster! You can write rules with must, have to and should, and read all the silent letters. Next, talk with Kiko! Bye-bye! | What a great poster! You can make rules with must, have to and should, and read all the silent letters. Next, talk with Kiko! Bye-bye! | A+B+C: 3年生にも 文を かく かだいは もとめない（いう に。tpr の まねは のこす） |
| 557 | `conversation.sceneJa` | 工房で つくった ボードゲームの ルールを せつめいする | こうぼうで つくった ボードゲームの ルールを せつめいする | objective(A+B(+C)):3年生に むずかしい 漢字（1・2年の 漢字 いがいは かなに） |
| 558 | `teacher.segments[3].subtitleJa` | space。ゲームばんの ひとつの はこ。1マス、2マス。space は「マス」。space！ | space。ゲームばんの ひとつの しかく。1マス、2マス。space は「マス」。space！ | A+B: はこ は いれもの。ゲームばんの マスは しかく |
| 558 | `teacher.segments[17].say` | Your turn! I rolled a four. One, two, three, four. Now tell your friend. It's your turn. You can move... spaces! | Your turn! Your friend rolled a four. One, two, three, four. Tell your friend. It's your turn. You can move... spaces! | objective(A): エマ先生が ふったのに ともだちに「4マス すすめる」と いう のは つじつまが あわない |
| 558 | `teacher.segments[17].subtitleJa` | あなたの ばん！ わたしは 4が でた。1、2、3、4。こんどは ともだちに いって。It's your turn. You can move… spaces！ | あなたの ばん！ ともだちは 4が でたよ。1、2、3、4。ともだちに いって。It's your turn. You can move… spaces！ | objective(A): おなじ |
| 558 | `teacher.segments[17].subtitleEn` | Your turn! I rolled a four. One, two, three, four. Now tell your friend. It's your turn. You can move... spaces! | Your turn! Your friend rolled a four. One, two, three, four. Tell your friend. It's your turn. You can move... spaces! | objective(A): エマ先生が ふったのに ともだちに「4マス すすめる」と いう のは つじつまが あわない |
| 559 | `teacher.segments[8].subtitleJa` | ポイント。どならない。That's not fair と おちついた こえで いう。それから Let's check the rules。まちがえたら ごめんね。ごめんねと いわれたら It's OK。 | ポイント。どならない。That's not fair と おちついた こえで いう。それから Let's check the rules。まちがえたら「ごめんね」と いう。「ごめんね」と いわれたら It's OK。 | objective(B)+A: エマ先生が あやまって いるように よめる（en は say sorry） |
| 561 | `conversation.sceneJa` | 工房の はつめいひん ギャラリー | こうぼうの はつめいひん ギャラリー | objective(A+B(+C)):3年生に むずかしい 漢字（1・2年の 漢字 いがいは かなに） |
| 561 | `teacher.segments[0].subtitleJa` | こんにちは、ちいさな はつめいかさん！ からくり工房へ おかえり。しーっ、ここは とくべつな へや。はつめいの ギャラリーだよ。さあ どうぞ！ | こんにちは、ちいさな はつめいかさん！ からくり こうぼうへ おかえり。しーっ、ここは とくべつな へや。はつめいの ギャラリーだよ。さあ どうぞ！ | objective(A+B(+C)):3年生に むずかしい 漢字（1・2年の 漢字 いがいは かなに） |
| 561 | `teacher.segments[17].say` | Your turn! Pick your favorite invention. The bicycle? The camera? The something helps people something. Go! | Your turn! Pick your favorite invention. The bicycle? The camera? Tell me how it helps people. Go! | objective(A): スライドの ～ を そのまま よんで いて 英語に ならない |
| 561 | `teacher.segments[17].subtitleEn` | Your turn! Pick your favorite invention. The bicycle? The camera? The something helps people something. Go! | Your turn! Pick your favorite invention. The bicycle? The camera? Tell me how it helps people. Go! | objective(A): スライドの ～ を そのまま よんで いて 英語に ならない |
| 564 | `conversation.sceneJa` | 工房の リサイクル ざいりょう おきばで | こうぼうの リサイクル ざいりょう おきばで | objective(A+B(+C)):3年生に むずかしい 漢字（1・2年の 漢字 いがいは かなに） |
| 565 | `conversation.sceneJa` | 工房の はつめいフェアで はっぴょうする | こうぼうの はつめいフェアで はっぴょうする | objective(A+B(+C)):3年生に むずかしい 漢字（1・2年の 漢字 いがいは かなに） |
| 565 | `teacher.segments[7].say` | Haru asks, Is it heavy? Kiko says, No, it isn't. It's made of an old bottle, so it's light. Birimo asks, Can it water flowers at my house, too? Of course! | Haru asks, Is it heavy? Kiko says, No, it isn't. It's made of an old bottle, so it's light. Birimo asks, Can it water flowers at my house, too? Kiko says, Of course! | objective(A)+C: 名前が ないと エマ先生の こたえに きこえる（会話では キコ） |
| 565 | `teacher.segments[7].subtitleJa` | ハルくん「おもいですか？」 キコちゃん「いいえ。ふるい ボトルで できているので、かるいです。」 ビリモ「ぼくの いえの はなにも みずを やれる？」 もちろん！ | ハルくん「おもいですか？」 キコちゃん「いいえ。ふるい ボトルで できているので、かるいです。」 ビリモ「ぼくの いえの はなにも みずを やれる？」 キコちゃん「もちろん！」 | objective(A)+C: おなじ |
| 565 | `teacher.segments[7].subtitleEn` | Haru asks, Is it heavy? Kiko says, No, it isn't. It's made of an old bottle, so it's light. Birimo asks, Can it water flowers at my house, too? Of course! | Haru asks, Is it heavy? Kiko says, No, it isn't. It's made of an old bottle, so it's light. Birimo asks, Can it water flowers at my house, too? Kiko says, Of course! | objective(A)+C: 名前が ないと エマ先生の こたえに きこえる（会話では キコ） |
| 565 | `teacher.segments[8].subtitleJa` | ポイント。3つの ステップ。なにか いう。なにに つかうか いう。どう つかうか いう。さいごに Any questions? と きこう。 | ポイント。3つの ステップ。なんの はつめいか いう。なにに つかうか いう。どう つかうか いう。さいごに Any questions? と きこう。 | objective(B): なにか いう は「なにか しゃべる」に よめる（en は Say what it is） |
| 566 | `school.topic` | Squeeze it. Turn it. Pull it.：からくりの なぞときで てじゅんを ためす（命令文の ふりかえり） | Squeeze it. Turn it. Pull it.：からくりの なぞときで てじゅんを ためす（めいれいの いいかたの ふりかえり） | objective(B)+リード: 3年生に むずかしい 漢字・文法の ことば（ワールド14 の めいれいの いいかた と おなじ） |
| 568 | `school.topic` | How to make a paper cup: First, ～.：つくりかたを 4ステップで かく（かく まとめ） | How to make a paper cup: First, ～.：つくりかたを 4ステップで いう（まとめ） | objective(B)+リード: こどもの かだいを いう に（seg1・seg20 と おなじ） |
| 568 | `conversation.sceneJa` | つくりかたカードを かく | つくりかたカードを つくる | リード: 2〜3人の なおしに あわせて こどもの かだいを いう に（ワールド18 の L534・L538 と おなじ） |
| 568 | `teacher.segments[0].say` | Hello, makers! Today we're writing a how-to card. A card that teaches anyone how to make something. Grab a square piece of paper! | Hello, makers! Today we're making a how-to card. A card that teaches anyone how to make something. Grab a square piece of paper! | objective(A)+リード: seg1・seg20 と おなじ（文を かく かだいに しない） |
| 568 | `teacher.segments[0].subtitleJa` | こんにちは、つくる ひとたち！ きょうは つくりかたカードを かくよ。だれにでも つくりかたを おしえる カード。しかくい かみを 1まい よういしてね！ | こんにちは、つくる ひとたち！ きょうは つくりかたカードを つくるよ。だれにでも つくりかたを おしえる カード。しかくい かみを 1まい よういしてね！ | objective(A)+リード: seg1・seg20 と おなじ（文を かく かだいに しない） |
| 568 | `teacher.segments[0].subtitleEn` | Hello, makers! Today we're writing a how-to card. A card that teaches anyone how to make something. Grab a square piece of paper! | Hello, makers! Today we're making a how-to card. A card that teaches anyone how to make something. Grab a square piece of paper! | objective(A)+リード: seg1・seg20 と おなじ（文を かく かだいに しない） |
| 568 | `teacher.segments[1].say` | Today's goal. Write a how-to card in four steps. First, next, then, finally. finally は さいごに. | Today's goal. Tell how to make something in four steps. First, next, then, finally. finally は さいごに. | A+B+C: 3年生にも 文を かく かだいは もとめない（いう に。tpr の まねは のこす） |
| 568 | `teacher.segments[1].subtitleJa` | きょうの ゴール。4つの ステップで つくりかたカードを かこう。First、Next、Then、Finally。finally は「さいごに」。 | きょうの ゴール。4つの ステップで つくりかたを いおう。First、Next、Then、Finally。finally は「さいごに」。 | A+B(+C): 3年生にも 文を かく かだいは もとめない（いう に。tpr の まねは のこす） |
| 568 | `teacher.segments[1].subtitleEn` | Today's goal. Write a how-to card in four steps. First, next, then, finally. | Today's goal. Tell how to make something in four steps. First, next, then, finally. | A+B+C: 3年生にも 文を かく かだいは もとめない（いう に。tpr の まねは のこす） |
| 568 | `teacher.segments[20].say` | Great writing! You can make a how-to card with first, next, then and finally. Next, talk with Birimo! ビリモ と おはなし してね. Bye-bye! | Great job! You can tell how to make something with first, next, then and finally. Next, talk with Birimo! ビリモ と おはなし してね. Bye-bye! | A+B+C: 3年生にも 文を かく かだいは もとめない（いう に。tpr の まねは のこす） |
| 568 | `teacher.segments[20].subtitleJa` | すばらしい カード！ First、Next、Then、Finally で つくりかたカードが かけるね。このあと ビリモと おはなし してね。ばいばい！ | すばらしい！ First、Next、Then、Finally で つくりかたが いえるね。このあと ビリモと おはなし してね。ばいばい！ | A+B(+C): 3年生にも 文を かく かだいは もとめない（いう に。tpr の まねは のこす） |
| 568 | `teacher.segments[20].subtitleEn` | Great writing! You can make a how-to card with first, next, then and finally. Next, talk with Birimo! Bye-bye! | Great job! You can tell how to make something with first, next, then and finally. Next, talk with Birimo! Bye-bye! | A+B+C: 3年生にも 文を かく かだいは もとめない（いう に。tpr の まねは のこす） |
| 569 | `titleJa` | からくり工房の ふりかえり | からくり こうぼうの ふりかえり | objective(A+B(+C)):3年生に むずかしい 漢字（1・2年の 漢字 いがいは かなに） |
| 569 | `school.topic` | have to / must / should / First, Next：工房の さよなら かたづけ（ふりかえり） | have to / must / should / First, Next：こうぼうの さよなら かたづけ（ふりかえり） | objective(A+B(+C)):3年生に むずかしい 漢字（1・2年の 漢字 いがいは かなに） |
| 569 | `conversation.sceneJa` | 工房の さよなら かたづけ | こうぼうの さよなら かたづけ | objective(A+B(+C)):3年生に むずかしい 漢字（1・2年の 漢字 いがいは かなに） |
| 569 | `conversation.lines[6].ja` | はつめいかさんへ。すてきな 工房を ありがとう！ | はつめいかさんへ。すてきな こうぼうを ありがとう！ | objective(A+B(+C)):3年生に むずかしい 漢字（1・2年の 漢字 いがいは かなに） |
| 569 | `conversation.rolePlay.turns[1].answers[0].reply.ja` | そう！ スパナは ここ。 | そう！ レンチは ここ。 | A+B+C: wrench は 会話・フォニックスで レンチ |
| 569 | `teacher.segments[0].subtitleJa` | やあ、みんな。からくり工房での じかんも もうすぐ おしまい。ピカピカに しよう。おかたづけの じかん！ | やあ、みんな。からくり こうぼうでの じかんも もうすぐ おしまい。ピカピカに しよう。おかたづけの じかん！ | objective(A+B(+C)):3年生に むずかしい 漢字（1・2年の 漢字 いがいは かなに） |
| 570 | `school.topic` | We made a dream machine together!：工房の ひろばで はつめいショー（ワールド19 の まとめ） | We made a dream machine together!：こうぼうの ひろばで はつめいショー（ワールド19 の まとめ） | objective(A+B(+C)):3年生に むずかしい 漢字（1・2年の 漢字 いがいは かなに） |
| 570 | `conversation.sceneJa` | 工房の ひろばで、ワールド19 はつめいショー | こうぼうの ひろばで、ワールド19 はつめいショー | objective(A+B(+C)):3年生に むずかしい 漢字（1・2年の 漢字 いがいは かなに） |
