# FINAL 3 内容レビュー: ワールド27（レッスン 781〜810・781〜800 は 小4／801〜810 は 小5）

- 日付: 2026-12-06
- やりかた: ワールド1〜26 と おなじ（3人 × 前半・後半）。なおしは `.tmp/review/w27-gen.cjs` で つくり（from/to で 一部 なおし）、`content-review-apply` で あてた。L781〜800 は 4年生の きまり（1〜3年の 漢字は よい・`w21-scan.cjs`）、L801〜810 は 5年生の きまり（1〜4年の 漢字は よい・みじかい 文を よむのは よい・ながい てがみ／にっきを かく かだいは いう に・`w27-scan.cjs`）。どちらの スキャンも なおす まえも あとも こどもの 欄に のこった 漢字 なし（〇 は ロールプレイの あなうめ だけ）。母音・子音 などの ことばも なし。こどもを 6年生／ちゅうがくせいに する ことばも なかった。
- 指摘 145（欄 110・2人 いじょう 29・客観 33）→ なおし **64 欄**（64 なおし。台本 `scripts/roleplay/world-27.ts` も おなじ ように）。指摘の ぜんぶは `findings-27.md`。

## おもな なおし
- **つじつま・いみの まちがい（客観）**: L781 ロールプレイ「いずみは 7つ」→ 12こ（かんばんは twelve warm springs・3人）。L791 seg11「Phew, phew. Sip!」→ Blow, blow.（phew は ほっと する こえ・ふーふーは blow・3人）。L801 seg19「Super listening!／すばらしい ききとり」→ Super job!／よく みて えらべたね（week と weak は おなじ おと・3人）。L798 goalJa「はたらきすぎて」→ べんきょう しすぎて（ロールプレイと あわせる）。L800 seg18・seg19「tell a grown-up／おとなに つたえる」→ Dr. Fern／ファーン先生（カピーおばあちゃんは おとな・lines[5]）。L790 seg4「Only. Just a few.／ほんの すこし」→ Just that many, no more.／〜だけ（only の いみ）。L793 ロールプレイ: トトと あったのは「げつようびの あさの たいそう」→ すいようび（げつようびは ごごに ついた・あさの たいそうは ハルが げんきに なった すいようびから）、「Only five days」→ a few days。L794 seg8「One person? Haru has felt better.」→ Talking about one friend? Say has.（subtitleJa の has が こえに ない・I も ひとり）。
- **しぜんな にほんご（客観・2人）**: L794「すいようびから ずっと げんきに なった」→ ずっと げんきだ（6か所）。L802「スピーチが きんちょうする」→ スピーチで きんちょう してる（2か所）。
- **よむ／かく かだい → いう（学年の きまり・2〜3人）**: L799（4年生）ロールプレイ・AI「Can you read it for me?」→ Can you say it to Birimo for me?（Thank you for saying it も）、seg1「Ask for advice in a letter」→ like in a letter。L808（5年生）seg1「Write a letter of advice」→ Give advice, like in a letter、seg20「Wonderful writing! You can write a letter…」→ Wonderful work! You can give kind advice and a reason, just like in a letter.（ja も）。
- **ことばを そろえる（2人）**: L795 リコの「あたらしい うた」→ きょく（ピアノ・lines[4].ja）・して いるの。L796「こかげ」→ ひかげ（shade・ならう 文）。L803「かのじょに てがみを かけるよ」→ ミミに（3か所）。L810 あいことば「しあわせな こころ」→ えがおの こころ（ロールプレイ 5か所）。L798 seg18「walk with Riko, together」→ go for a walk with Riko。

## なおさなかった おもな もの
- L809 ロールプレイ「I'm a little tired. You should rest.」に too を たす（A・ja は わたしも）: ならう 文 そのもので、かえると ロールプレイで ならう 文が つかえなく なる（roleplay-sim で たしかめて もどした）。
- L808 tpr「Write your letter.」・seg11・seg13（かく まね の うごき）、seg0「letter writers」、キコが てがみを かく おはなしは のこした（こどもが ながい 文を つくる かだい では ない）。L785「You can write, Get well soon!」（A 1人・カードに みじかい ことばを かく レッスン）。
- 1人の 指摘（このみ・ことばの そろえ）: L785 ロールプレイの ja の いれかわり（B）、L790 most の いみ・seven is a big number（A）、L791 seg2 live の せつめい（A）・あたたかい おゆ／みず（B）、L792 lazy（A）・わたし／ぼく（B）、L794 tpr「5かを」（B）、L795 My hobby is the piano（A）、L797 グッドの て（B）、L798 ほんと ノート（A）・Make a fun idea（A）、L788（A・B）、L801 tpr Hold your hands（B・ならう ことば）、L802 seg10 かのじょ（B）・seg8（C）、L803 Your face goes down（A）、L784 seg8（B・C）。
- C だけの 声の 指摘（The word, for, ／ Why don't you, の コンマ・F L O U R・Head-ache など）: 下の BACKLOG。

## BACKLOG
- **コードの クイズ（`quiz-template`）**: L781・L782 解説「ギリシャ語から きた ことばに おおい つづり（school・echo・stomach・ache）」→ ache は もともとの 英語（ギリシャ語 では ない）・れいから ache を はずす（A・B・客観）。L807（L809 も）解説「for TEN YEARS」が もんだいの ことばと ちがう・「I've ～ の 文」が We've／has の 文に あわない（A）。L791・L793 の for の もんだいの ヒント「6かげつ まえから ずっと」「3にち まえから ずっと」→ 6かげつかん／3にちかん（まえから は since に みちびく・B）。
- 声（C だけ）: L782 seg8「What's wrong is a kind question」、L784 seg8「Yesterday, here, until now」、L785 seg10「Head-ache. Stom-ach-ache」・seg17「I hope you, and then…」、L786 seg6「Haru asks, This is fun.」、L787 seg17「…go to bed at, and say your time」、L798 seg8・seg19「Why don't we means」、L803 seg18「F L O U R」、L805・L807・L809「The word for is short」、L806 seg8・L808 seg8 の いいはじめの コンマ → 声を つくる まえに まとめて。

## なおした 欄（64 欄・64 なおし）

| L | 欄 | before | after | 理由 |
|---:|---|---|---|---|
| 781 | `conversation.rolePlay.turns[4].answers[0].reply.en` | There are seven springs. Have fun! | There are twelve springs. Have fun! | objective(A+B+C): かんばんでは いずみは 12こ（teacherScript） |
| 781 | `conversation.rolePlay.turns[4].answers[0].reply.ja` | いずみは 7つ あるのよ。たのしんでね！ | いずみは 12こ あるのよ。たのしんでね！ | objective(A+B+C): おなじ |
| 791 | `teacher.segments[11].say` | Let's move! Sit by the warm fire. Ahh, so warm! Now, sip some herbal tea. Phew, phew. Sip! | Let's move! Sit by the warm fire. Ahh, so warm! Now, sip some herbal tea. Blow, blow. Sip! | objective(B)+A+C: Phew は ほっと する こえ。あつい おちゃを ふーふー するのは Blow（tpr の うごき） |
| 791 | `teacher.segments[11].subtitleEn` | Let's move! Sit by the warm fire. Ahh, so warm! Now, sip some herbal tea. Phew, phew. Sip! | Let's move! Sit by the warm fire. Ahh, so warm! Now, sip some herbal tea. Blow, blow. Sip! | objective(B)+A+C: Phew は ほっと する こえ。あつい おちゃを ふーふー するのは Blow（tpr の うごき） |
| 794 | `school.expressions[2].ja` | ハルは すいようびから ずっと げんきに なったよ。 | ハルは すいようびから ずっと げんきだよ。 | objective(A+B): 「ずっと げんきに なった」は へんな にほんご（ずっと げんき） |
| 794 | `conversation.lines[2].ja` | それに ハルは すいようびから ずっと げんきに なったね。 | それに ハルは すいようびから ずっと げんきだね。 | objective(A+B): 「ずっと げんきに なった」は へんな にほんご（ずっと げんき） |
| 794 | `teacher.segments[16].subtitleJa` | 「ハルくんは すいようびから ずっと げんきに なったよ。」 | 「ハルくんは すいようびから ずっと げんきだよ。」 | objective(A+B): 「ずっと げんきに なった」は へんな にほんご（ずっと げんき） |
| 794 | `teacher.segments[7].subtitleJa` | リコちゃん「それに ハルくんは すいようびから ずっと げんきに なったね。」 ハルくん「うん！ ファーン先生と みんなの おかげ。」 ビリモ「それに ぼくは げつようびから まいにち カピーおばあちゃんの クッキーを たべて いるよ！」 | リコちゃん「それに ハルくんは すいようびから ずっと げんきだね。」 ハルくん「うん！ ファーン先生と みんなの おかげ。」 ビリモ「それに ぼくは げつようびから まいにち カピーおばあちゃんの クッキーを たべて いるよ！」 | objective(B): おなじ |
| 794 | `teacher.segments[19].subtitleJa` | こたえは B！「ハルくんは すいようびから ずっと げんきに なった。」 ファーン先生、ありがとう！ よく きいて いたね！ | こたえは B！「ハルくんは すいようびから ずっと げんき。」 ファーン先生、ありがとう！ よく きいて いたね！ | objective(B): おなじ |
| 794 | `conversation.rolePlay.turns[2].answers[0].ja` | ハルは すいようびから ずっと げんきに なって いるよ。 | ハルは すいようびから ずっと げんきだよ。 | objective(B): おなじ |
| 794 | `teacher.segments[8].say` | Here's the point. Since Monday is the start. For five days is how long. One person? Haru has felt better. | Here's the point. Since Monday is the start. For five days is how long. Talking about one friend? Say has. Haru has felt better. | objective(C): subtitleJa の「has を つかうよ」が こえに ない。I も ひとり なので one friend に（ワールド26 L755 と おなじ） |
| 794 | `teacher.segments[8].subtitleEn` | Here's the point. Since Monday is the start. For five days is how long. One person? Haru has felt better. | Here's the point. Since Monday is the start. For five days is how long. Talking about one friend? Say has. Haru has felt better. | objective(C): subtitleJa の「has を つかうよ」が こえに ない。I も ひとり なので one friend に（ワールド26 L755 と おなじ） |
| 794 | `teacher.segments[8].subtitleJa` | ポイント。since Monday は はじまり。for five days は ながさ。ひとりの ときは？ Haru has felt better と has を つかうよ。 | ポイント。since Monday は はじまり。for five days は ながさ。ともだち ひとりの ことを いう ときは？ Haru has felt better と has を つかうよ。 | objective(C): おなじ |
| 798 | `conversation.aiTask.goalJa` | リコが カピーおばあちゃんの やくを するよ。カピーおばあちゃんが はたらきすぎて つかれて いるよ。Why don't you ～? / Why don't we ～? で ていあん しよう | リコが カピーおばあちゃんの やくを するよ。カピーおばあちゃんが べんきょう しすぎて つかれて いるよ。Why don't you ～? / Why don't we ～? で ていあん しよう | objective(A+B): ロールプレイの カピーおばあちゃんは 3じかん べんきょう して いる |
| 801 | `teacher.segments[19].say` | It's A! Week means seven days. Kiko's speech is next week. Super listening! | It's A! Week means seven days. Kiko's speech is next week. Super job! | objective(A+B+C): week と weak は おなじ おと。こくばんを みて えらぶ クイズ なので ききとり では ない |
| 801 | `teacher.segments[19].subtitleEn` | It's A! Week means seven days. Kiko's speech is next week. Super listening! | It's A! Week means seven days. Kiko's speech is next week. Super job! | objective(A+B+C): week と weak は おなじ おと。こくばんを みて えらぶ クイズ なので ききとり では ない |
| 801 | `teacher.segments[19].subtitleJa` | こたえは A！ week は 7にち。キコの スピーチは らいしゅうだね。すばらしい ききとり！ | こたえは A！ week は 7にち。キコの スピーチは らいしゅうだね。よく みて えらべたね！ | objective(A+B+C): おなじ |
| 802 | `conversation.lines[0].ja` | しんぞうが すごく どきどき してる。スピーチが きんちょうするの。 | しんぞうが すごく どきどき してる。スピーチで きんちょう してるの。 | objective(A+B): 「スピーチが きんちょうする」は へん（ロールプレイは スピーチで きんちょう してる） |
| 802 | `teacher.segments[6].subtitleJa` | きいてね。キコちゃん「しんぞうが すごく どきどき してる。スピーチが きんちょうするの。」 わたし「ふかく いきを すって。5まで かぞえて。」 | きいてね。キコちゃん「しんぞうが すごく どきどき してる。スピーチで きんちょう してるの。」 わたし「ふかく いきを すって。5まで かぞえて。」 | objective(A+B): 「スピーチが きんちょうする」は へん（ロールプレイは スピーチで きんちょう してる） |
| 790 | `teacher.segments[4].say` | Only. Just a few. Not many. Only two! Only! | Only. Just that many, no more. Only two! Only! | objective(B): only は「ほんの すこし」では ない（vocab は ～だけ） |
| 790 | `teacher.segments[4].subtitleEn` | Only. Just a few. Not many. Only two! Only! | Only. Just that many, no more. Only two! Only! | objective(B): only は「ほんの すこし」では ない（vocab は ～だけ） |
| 790 | `teacher.segments[4].subtitleJa` | only。ほんの すこし。おおくない。2にん だけ！ only！ | only。〜だけ。それより おおくない。2にん だけ！ only！ | objective(B): おなじ |
| 800 | `teacher.segments[18].say` | Quiz time! Granny Capy has a headache. What's the best advice? A, Rest and tell a grown-up. B, Run up the mountain. Think! | Quiz time! Granny Capy has a headache. What's the best advice? A, Rest and tell Dr. Fern. B, Run up the mountain. Think! | objective(A): カピーおばあちゃんは おとな なので「おとなに つたえる」は へん（lines[5] は ファーン先生） |
| 800 | `teacher.segments[18].subtitleEn` | Quiz time! Granny Capy has a headache. What's the best advice? A, Rest and tell a grown-up. B, Run up the mountain. Think! | Quiz time! Granny Capy has a headache. What's the best advice? A, Rest and tell Dr. Fern. B, Run up the mountain. Think! | objective(A): カピーおばあちゃんは おとな なので「おとなに つたえる」は へん（lines[5] は ファーン先生） |
| 800 | `teacher.segments[18].subtitleJa` | クイズ！ カピーおばあちゃんは あたまが いたい。いちばん いい アドバイスは？ A、やすんで おとなに つたえる。B、やまを はしって のぼる。かんがえて！ | クイズ！ カピーおばあちゃんは あたまが いたい。いちばん いい アドバイスは？ A、やすんで ファーン先生に つたえる。B、やまを はしって のぼる。かんがえて！ | objective(A): カピーおばあちゃんは おとな なので「おとなに つたえる」は へん（lines[5] は ファーン先生） |
| 800 | `teacher.segments[19].say` | It's A! Rest, drink some water, and tell a grown-up. That's good advice. Thank you! | It's A! Rest, drink some water, and tell Dr. Fern. That's good advice. Thank you! | objective(A): カピーおばあちゃんは おとな なので「おとなに つたえる」は へん（lines[5] は ファーン先生） |
| 800 | `teacher.segments[19].subtitleEn` | It's A! Rest, drink some water, and tell a grown-up. That's good advice. Thank you! | It's A! Rest, drink some water, and tell Dr. Fern. That's good advice. Thank you! | objective(A): カピーおばあちゃんは おとな なので「おとなに つたえる」は へん（lines[5] は ファーン先生） |
| 800 | `teacher.segments[19].subtitleJa` | こたえは A！ やすんで、おみずを のんで、おとなに つたえよう。いい アドバイスだね。ありがとう！ | こたえは A！ やすんで、おみずを のんで、ファーン先生に つたえよう。いい アドバイスだね。ありがとう！ | objective(A): カピーおばあちゃんは おとな なので「おとなに つたえる」は へん（lines[5] は ファーン先生） |
| 793 | `conversation.rolePlay.turns[0].answers[0].reply.en` | Since Monday! She came to my morning exercises. | Since Wednesday! She came to my morning exercises. | objective(B): げつようびは ごごに ついた（L794）。トトの あさの たいそうは ハルが げんきに なった すいようび（L786・L794） |
| 793 | `conversation.rolePlay.turns[0].answers[0].reply.ja` | げつようび から！ ぼくの あさの たいそうに きて くれたんだ。 | すいようび から！ ぼくの あさの たいそうに きて くれたんだ。 | objective(B): げつようびは ごごに ついた（L794）。トトの あさの たいそうは ハルが げんきに なった すいようび（L786・L794） |
| 793 | `conversation.rolePlay.turns[0].answers[1].reply.en` | Yes! I met her on Monday at my morning exercises. | Yes! I met her on Wednesday at my morning exercises. | objective(B): げつようびは ごごに ついた（L794）。トトの あさの たいそうは ハルが げんきに なった すいようび（L786・L794） |
| 793 | `conversation.rolePlay.turns[0].answers[1].reply.ja` | うん！ げつようびに あさの たいそうで あったんだ。 | うん！ すいようびに あさの たいそうで あったんだ。 | objective(B): げつようびは ごごに ついた（L794）。トトの あさの たいそうは ハルが げんきに なった すいようび（L786・L794） |
| 793 | `conversation.rolePlay.turns[4].answers[0].en` | Yes! Since Monday! | Yes! Since Wednesday! | objective(B): げつようびは ごごに ついた（L794）。トトの あさの たいそうは ハルが げんきに なった すいようび（L786・L794） |
| 793 | `conversation.rolePlay.turns[4].answers[0].ja` | うん！ げつようび から！ | うん！ すいようび から！ | objective(B): げつようびは ごごに ついた（L794）。トトの あさの たいそうは ハルが げんきに なった すいようび（L786・L794） |
| 793 | `conversation.rolePlay.turns[4].answers[1].en` | Yes! Only five days, but it feels like forever! | Yes! Only a few days, but it feels like forever! | objective(B): げつようびは ごごに ついた（L794）。トトの あさの たいそうは ハルが げんきに なった すいようび（L786・L794） |
| 793 | `conversation.rolePlay.turns[4].answers[1].ja` | うん！ まだ 5かかん だけど、ずっと まえから みたい！ | うん！ まだ 2、3にち だけど、ずっと まえから みたい！ | objective(B): げつようびは ごごに ついた（L794）。トトの あさの たいそうは ハルが げんきに なった すいようび（L786・L794） |
| 799 | `conversation.aiTask.starterEn` | Let's pretend I'm Sleepy Squirrel. I sent a letter to the Ask Birimo! column. Can you read it for me? | Let's pretend I'm Sleepy Squirrel. I sent a letter to the Ask Birimo! column. Can you say it to Birimo for me? | A+B: 4年生に 文を よむ かだいは しない（かわりに いう） |
| 799 | `conversation.rolePlay.turns[0].partner.en` | Let's pretend I'm Sleepy Squirrel. I sent a letter to the Ask Birimo! column. Can you read it for me? | Let's pretend I'm Sleepy Squirrel. I sent a letter to the Ask Birimo! column. Can you say it to Birimo for me? | A+B: 4年生に 文を よむ かだいは しない（かわりに いう） |
| 799 | `conversation.rolePlay.turns[0].partner.ja` | わたしが ねむい リスさんって ことに しよう。「ビリモに きいて！」コーナーに てがみを おくったの。かわりに よんで くれる？ | わたしが ねむい リスさんって ことに しよう。「ビリモに きいて！」コーナーに てがみを おくったの。かわりに ビリモに いって くれる？ | A+B: 4年生に 文を よむ かだいは しない（かわりに いう） |
| 799 | `conversation.rolePlay.turns[0].answers[1].reply.en` | Thank you for reading it. I really need help! | Thank you for saying it. I really need help! | B: おなじ |
| 799 | `conversation.rolePlay.turns[0].answers[1].reply.ja` | よんで くれて ありがとう。ほんとうに こまってるの！ | いって くれて ありがとう。ほんとうに こまってるの！ | B: おなじ |
| 799 | `teacher.segments[1].say` | Today's goal. Ask for advice in a letter. What should I do? And give advice. You should read a book before bed. | Today's goal. Ask for advice, like in a letter. What should I do? And give advice. You should read a book before bed. | B（ロールプレイと おなじ きまり）: 4年生は てがみを かかずに いう |
| 799 | `teacher.segments[1].subtitleEn` | Today's goal. Ask for advice in a letter. What should I do? And give advice. You should read a book before bed. | Today's goal. Ask for advice, like in a letter. What should I do? And give advice. You should read a book before bed. | B（ロールプレイと おなじ きまり）: 4年生は てがみを かかずに いう |
| 799 | `teacher.segments[1].subtitleJa` | きょうの ゴール。てがみで そうだん しよう。「どう したら いい？」 そして アドバイス しよう。「ねる まえに ほんを よむと いいよ。」 | きょうの ゴール。てがみの ことばで そうだん しよう。「どう したら いい？」 そして アドバイス しよう。「ねる まえに ほんを よむと いいよ。」 | B: おなじ |
| 808 | `teacher.segments[1].say` | Today's goal. Write a letter of advice. Dear friend, you should try a morning walk. It's good for your body and your mind. | Today's goal. Give advice, like in a letter. Dear friend, you should try a morning walk. It's good for your body and your mind. | A+B+C: 5年生に ながい てがみを かく かだいは しない（いう） |
| 808 | `teacher.segments[1].subtitleEn` | Today's goal. Write a letter of advice. Dear friend, you should try a morning walk. It's good for your body and your mind. | Today's goal. Give advice, like in a letter. Dear friend, you should try a morning walk. It's good for your body and your mind. | A+B+C: 5年生に ながい てがみを かく かだいは しない（いう） |
| 808 | `teacher.segments[1].subtitleJa` | きょうの ゴール。アドバイスの てがみを かこう。「ともだちへ、あさの さんぽを して みると いいよ。からだにも こころにも いいよ。」 | きょうの ゴール。てがみの ように アドバイスを いおう。「ともだちへ、あさの さんぽを して みると いいよ。からだにも こころにも いいよ。」 | A+B: おなじ |
| 808 | `teacher.segments[20].say` | Wonderful writing! You can write a letter with kind advice and a reason. Next, go and talk with Birimo! See you! | Wonderful work! You can give kind advice and a reason, just like in a letter. Next, go and talk with Birimo! See you! | A+B+C: こどもは かいて いない（いう） |
| 808 | `teacher.segments[20].subtitleEn` | Wonderful writing! You can write a letter with kind advice and a reason. Next, go and talk with Birimo! See you! | Wonderful work! You can give kind advice and a reason, just like in a letter. Next, go and talk with Birimo! See you! | A+B+C: こどもは かいて いない（いう） |
| 808 | `teacher.segments[20].subtitleJa` | すてきな てがみ！ やさしい アドバイスと りゆうの ある てがみが かけるね。このあと ビリモと おはなし してね！ バイバイ！ | すばらしい！ てがみの ように、やさしい アドバイスと りゆうが いえるね。このあと ビリモと おはなし してね！ バイバイ！ | A+B: おなじ |
| 795 | `teacher.segments[7].subtitleJa` | ハルくん「むずかしいけど だいすきです。」 キコちゃん「リコちゃん、あたらしい うたが あるのね。どのくらい れんしゅう したの？」 リコちゃん「3にちかん。むずかしいけど、わたしも だいすき！」 | ハルくん「むずかしいけど だいすきです。」 キコちゃん「リコちゃん、あたらしい きょくが あるのね。どのくらい れんしゅう して いるの？」 リコちゃん「3にちかん。むずかしいけど、わたしも だいすき！」 | A+B: リコは ピアノの きょく（lines[4].ja） |
| 795 | `teacher.segments[18].subtitleJa` | クイズ！ リコちゃんは あたらしい うたを どのくらい れんしゅう した？ A、3ねんかん。B、3にちかん。かんがえて！ | クイズ！ リコちゃんは あたらしい きょくを どのくらい れんしゅう して いる？ A、3ねんかん。B、3にちかん。かんがえて！ | A+B: おなじ |
| 796 | `teacher.segments[16].subtitleJa` | 「こかげで すこし やすんだ ほうが いいよ。」 | 「ひかげで すこし やすんだ ほうが いいよ。」 | A+B: ならう 文・vocab（shade）・クイズは ひかげ |
| 796 | `teacher.segments[7].subtitleJa` | ハルくん「ビリモ、かおが まっか！ きょうは あついね。ぼうしを かぶった ほうが いいよ。」 ビリモ「あれれ、ぼうしは おやつの ふくろの なかだ！」 リコちゃん「みて、おおきな き！ こかげで すこし やすんだ ほうが いいよ。」 | ハルくん「ビリモ、かおが まっか！ きょうは あついね。ぼうしを かぶった ほうが いいよ。」 ビリモ「あれれ、ぼうしは おやつの ふくろの なかだ！」 リコちゃん「みて、おおきな き！ ひかげで すこし やすんだ ほうが いいよ。」 | B: おなじ（lines[4].ja も ひかげ） |
| 798 | `teacher.segments[18].say` | Quiz time! Birimo wants to walk with Riko, together. A, Why don't you go for a walk? B, Why don't we go for a walk? Think! | Quiz time! Birimo wants to go for a walk with Riko. A, Why don't you go for a walk? B, Why don't we go for a walk? Think! | A+C: with と together が かさなる・こたえの ヒントに なる |
| 798 | `teacher.segments[18].subtitleEn` | Quiz time! Birimo wants to walk with Riko, together. A, Why don't you go for a walk? B, Why don't we go for a walk? Think! | Quiz time! Birimo wants to go for a walk with Riko. A, Why don't you go for a walk? B, Why don't we go for a walk? Think! | A+C: with と together が かさなる・こたえの ヒントに なる |
| 803 | `school.expressions[2].ja` | かのじょに てがみを かけるよ。 | ミミに てがみを かけるよ。 | A+B: かのじょ は ほんやくちょう（lines[3].ja は ミミに） |
| 803 | `teacher.segments[1].subtitleJa` | きょうの ゴール。かなしい ともだちに やさしい ことばを かけよう。「ときどき かなしく なっても いいんだよ。」「かのじょに てがみを かけるよ。」 | きょうの ゴール。かなしい ともだちに やさしい ことばを かけよう。「ときどき かなしく なっても いいんだよ。」「ミミに てがみを かけるよ。」 | A+B: おなじ |
| 803 | `teacher.segments[16].subtitleJa` | 「かのじょに てがみを かけるよ。」 | 「ミミに てがみを かけるよ。」 | A+B: おなじ |
| 810 | `conversation.rolePlay.turns[0].answers[0].ja` | げんきな からだ、しあわせな こころ！ | げんきな からだ、えがおの こころ！ | A+B: あいことばは ほかで「えがおの こころ」 |
| 810 | `conversation.rolePlay.turns[0].answers[1].ja` | あいことばは「げんきな からだ、しあわせな こころ！」だよ！ | あいことばは「げんきな からだ、えがおの こころ！」だよ！ | A+B: あいことばは ほかで「えがおの こころ」 |
| 810 | `conversation.rolePlay.turns[5].answers[0].ja` | げんきな からだ、しあわせな こころ！ | げんきな からだ、えがおの こころ！ | A+B: あいことばは ほかで「えがおの こころ」 |
| 810 | `conversation.rolePlay.turns[5].answers[0].reply.ja` | げんきな からだ、しあわせな こころ！ | げんきな からだ、えがおの こころ！ | A+B: あいことばは ほかで「えがおの こころ」 |
| 810 | `conversation.rolePlay.turns[5].answers[1].reply.ja` | げんきな からだ、しあわせな こころ！ | げんきな からだ、えがおの こころ！ | A+B: あいことばは ほかで「えがおの こころ」 |

## リードの あとの なおし
- クイズの 解説（コード・b11cd6a）: ギリシャ語の 例から ache を はずして chorus に、for の 問題の ヒントを「6かげつかん ずっと」など「〜かん」に（since は「〜から」の まま）。
- w27a の C（声優）は 1人目が ざっと よんだ だけ だったので、もう1人に ぜんぶ よみなおして もらった（6 → 10 指摘）。
