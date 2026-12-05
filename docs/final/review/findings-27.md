# world 27: 指摘 145（欄 110・2人 いじょう 29・objective 33）

## L781 conversation.rolePlay.turns[4].answers[0].reply.en  votes=3 OBJ
before: There are seven springs. Have fun!
- A* [consistency] → There are twelve springs. Have fun!
    The sign in this lesson says there are twelve warm springs in the village; seven contradicts it.
- B* [consistency] → There are twelve springs. Have fun!
    The sign in the same lesson says the village has twelve warm springs; seven contradicts it.
- C* [consistency] → There are twelve springs. Have fun!
    The lesson's sign (teacherScript) says there are twelve warm springs in the village; seven contradicts it.

## L781 conversation.rolePlay.turns[4].answers[0].reply.ja  votes=3 OBJ
before: いずみは 7つ あるのよ。たのしんでね！
- A* [consistency] → いずみは 12こ あるのよ。たのしんでね！
    Match the sign (twelve springs) and the corrected English.
- B* [consistency] → いずみは 12こ あるのよ。たのしんでね！
    Match the sign (twelve springs) and the corrected English reply.
- C* [consistency] → いずみは 12も あるのよ。たのしんでね！
    Same fix as reply.en: the sign says twelve springs, not seven.

## L791 teacher.segments[11].say  votes=3 OBJ
before: Let's move! Sit by the warm fire. Ahh, so warm! Now, sip some herbal tea. Phew, phew. Sip!
- A [en] → Let's move! Sit by the warm fire. Ahh, so warm! Now, sip some herbal tea. Blow, blow. Sip!
    'Phew' means relief in English; blowing on hot tea (ふー ふー) is 'Blow, blow.'
- B* [en] → Let's move! Sit by the warm fire. Ahh, so warm! Now, sip some herbal tea. Blow, blow. Sip!
    'Phew' means relief, not blowing on hot tea; the Japanese ふー、ふー and the tpr action (ふーふーして のむ) mean blowing.
- C [tts] → Let's move! Sit by the warm fire. Ahh, so warm! Now, sip some herbal tea. Blow, blow. Sip!
    Subtitle is ふー、ふー (blowing on hot tea), but TTS reads 'Phew' as a sigh of relief; 'Blow, blow' matches the action (update subtitleEn too).

## L791 teacher.segments[11].subtitleEn  votes=2 OBJ
before: Let's move! Sit by the warm fire. Ahh, so warm! Now, sip some herbal tea. Phew, phew. Sip!
- A [en] → Let's move! Sit by the warm fire. Ahh, so warm! Now, sip some herbal tea. Blow, blow. Sip!
    Keep subtitle matched to the say fix.
- B* [en] → Let's move! Sit by the warm fire. Ahh, so warm! Now, sip some herbal tea. Blow, blow. Sip!
    Keep the subtitle in line with the corrected say.

## L794 school.expressions[2].ja  votes=2 OBJ
before: ハルは すいようびから ずっと げんきに なったよ。
- A* [ja] → ハルは すいようびから ずっと げんきだよ。
    ずっと (continuing state) does not fit with なった (one-time change); 'has felt much better since Wednesday' = ずっと げんき.
- B* [ja] → ハルは すいようびから ずっと げんきだよ。
    「〜から ずっと げんきに なった」 is ungrammatical Japanese (ずっと + a one-time change); the continuing state is 「ずっと げんきだ」.

## L794 conversation.lines[2].ja  votes=2 OBJ
before: それに ハルは すいようびから ずっと げんきに なったね。
- A* [ja] → それに ハルは すいようびから ずっと げんきだね。
    Same unnatural ずっと + なった; match the expression fix.
- B* [ja] → それに ハルは すいようびから ずっと げんきだね。
    Same unnatural ずっと + なった; use the state form.

## L794 teacher.segments[16].subtitleJa  votes=2 OBJ
before: 「ハルくんは すいようびから ずっと げんきに なったよ。」
- A* [ja] → 「ハルくんは すいようびから ずっと げんきだよ。」
    Same unnatural ずっと + なった; match the expression fix.
- B* [ja] → 「ハルくんは すいようびから ずっと げんきだよ。」
    Same unnatural ずっと + なった.

## L798 conversation.aiTask.goalJa  votes=2 OBJ
before: リコが カピーおばあちゃんの やくを するよ。カピーおばあちゃんが はたらきすぎて つかれて いるよ。Why don't you ～? / Why don't we ～? で ていあん しよう
- A* [objective] → リコが カピーおばあちゃんの やくを するよ。カピーおばあちゃんが べんきょう しすぎて つかれて いるよ。Why don't you ～? / Why don't we ～? で ていあん しよう
    In the role-play Granny Capy has been studying health words for three hours. She has not been working.
- B* [objective] → リコが カピーおばあちゃんの やくを するよ。カピーおばあちゃんが べんきょう しすぎて つかれて いるよ。Why don't you ～? / Why don't we ～? で ていあん しよう
    Mismatch: in the starter and role-play, Granny Capy has been studying health words for three hours. She is not tired from working.

## L801 teacher.segments[19].say  votes=3 OBJ
before: It's A! Week means seven days. Kiko's speech is next week. Super listening!
- A* [en] → It's A! Week means seven days. Kiko's speech is next week. Super job!
    week and weak sound the same, so this quiz is answered by looking at the spelling on the board. Listening can't tell them apart, so 'Super listening!' doesn't fit.
- B* [objective] → It's A! Week means seven days. Kiko's speech is next week. Super thinking!
    week and weak sound the same, so the child can't answer by listening. The quiz is about spelling on the board. Update subtitleEn the same way.
- C* [objective] → It's A! Week means seven days. Kiko's speech is next week. Super reading!
    week and weak sound the same, so this quiz is answered by looking at the spelling on the board (seg18 says 'Look at the board'). Praising 'listening' does not fit; subtitleJa すばらしい ききとり should change too (e.g. よく みて えらべたね).

## L801 teacher.segments[19].subtitleJa  votes=2 OBJ
before: こたえは A！ week は 7にち。キコの スピーチは らいしゅうだね。すばらしい ききとり！
- A* [en] → こたえは A！ week は 7にち。キコの スピーチは らいしゅうだね。すばらしい！
    Must match the say line. The homophone quiz is not a listening task.
- B* [objective] → こたえは A！ week は 7にち。キコの スピーチは らいしゅうだね。よく かんがえたね！
    The homophone quiz cannot be answered by listening, so praising 'ききとり' is wrong.

## L802 conversation.lines[0].ja  votes=2 OBJ
before: しんぞうが すごく どきどき してる。スピーチが きんちょうするの。
- A* [ja] → しんぞうが すごく どきどき してる。スピーチで きんちょう してるの。
    スピーチが きんちょうする is ungrammatical (the speech isn't the one who is nervous). The role-play already uses スピーチで きんちょう してる.
- B* [ja] → しんぞうが すごく どきどき してる。スピーチで きんちょう してるの。
    「スピーチが きんちょうする」 is ungrammatical: the speech is not the one who is nervous. Use スピーチで (as in the role-play answer).

## L802 teacher.segments[6].subtitleJa  votes=2 OBJ
before: きいてね。キコちゃん「しんぞうが すごく どきどき してる。スピーチが きんちょうするの。」 わたし「ふかく いきを すって。5まで かぞえて。」
- A* [ja] → きいてね。キコちゃん「しんぞうが すごく どきどき してる。スピーチで きんちょう してるの。」 わたし「ふかく いきを すって。5まで かぞえて。」
    Same ungrammatical particle as conversation.lines[0].ja.
- B* [ja] → きいてね。キコちゃん「しんぞうが すごく どきどき してる。スピーチで きんちょう してるの。」 わたし「ふかく いきを すって。5まで かぞえて。」
    Same ungrammatical 「スピーチが きんちょうする」 as in lines[0].

## L808 teacher.segments[1].say  votes=3 OBJ
before: Today's goal. Write a letter of advice. Dear friend, you should try a morning walk. It's good for your body and your mind.
- A [level] → Today's goal. Give advice like in a letter. Dear friend, you should try a morning walk. It's good for your body and your mind.
    Grade 5 rule: the child should say a letter, not write one (the app can't check writing). Everything in the lesson is spoken anyway.
- B [level] → Today's goal. Give advice, like in a letter. Dear friend, you should try a morning walk. It's good for your body and your mind.
    Brief: for L801-1000, a child task of writing a letter should become a say/tell version (the app can't check writing). Kiko writing in the story is fine. Update subtitleEn the same way.
- C* [level] → Today's goal. Give advice like in a letter. Dear friend, you should try a morning walk. It's good for your body and your mind.
    For L801-1000 the brief turns 'write a letter' into a say/tell task, because the app cannot check writing. The lesson is spoken practice of letter phrases. subtitleJa (てがみを かこう) and subtitleEn need the same change.

## L808 teacher.segments[20].say  votes=3 OBJ
before: Wonderful writing! You can write a letter with kind advice and a reason. Next, go and talk with Birimo! See you!
- A [level] → Wonderful job! You can give kind advice and a reason, just like in a letter. Next, go and talk with Birimo! See you!
    The child only spoke in this lesson. Praising their 'writing' says they wrote a letter, which the product rules don't allow.
- B [level] → Wonderful work! You can give kind advice and a reason, just like in a letter. Next, go and talk with Birimo! See you!
    The wrap-up claims a writing skill the child never practiced (all the tasks were spoken). Update subtitleEn the same way.
- C* [level] → Wonderful work! You can give kind advice and a reason, just like in a letter. Next, go and talk with Birimo! See you!
    Same rule: the child did not write anything, so praising 'writing' and saying 'You can write a letter' does not fit. Make it a say/tell version; also update subtitleJa/En (てがみが かけるね).

## L795 teacher.segments[7].subtitleJa  votes=2
before: ハルくん「むずかしいけど だいすきです。」 キコちゃん「リコちゃん、あたらしい うたが あるのね。どのくらい れんしゅう したの？」 リコちゃん「3にちかん。むずかしいけど、わたしも だいすき！」
- A [consistency] → ハルくん「むずかしいけど だいすきです。」 キコちゃん「リコちゃん、あたらしい きょくが あるのね。どのくらい れんしゅう したの？」 リコちゃん「3にちかん。むずかしいけど、わたしも だいすき！」
    Riko's hobby is piano; the dialog ja says あたらしい きょく, so the subtitle should not switch to うた (a sung song).
- B [consistency] → ハルくん「むずかしいけど だいすきです。」 キコちゃん「リコちゃん、あたらしい きょくが あるのね。どのくらい れんしゅう して いるの？」 リコちゃん「3にちかん。むずかしいけど、わたしも だいすき！」
    Riko's new song is a piano piece (the dialog says きょく); うた suggests singing. Also, 'How long have you practiced' is an ongoing action, so して いるの, as in the conversation lines.

## L795 teacher.segments[18].subtitleJa  votes=2
before: クイズ！ リコちゃんは あたらしい うたを どのくらい れんしゅう した？ A、3ねんかん。B、3にちかん。かんがえて！
- A [consistency] → クイズ！ リコちゃんは あたらしい きょくを どのくらい れんしゅう した？ A、3ねんかん。B、3にちかん。かんがえて！
    Same as segment 7: Riko practices a piano piece (きょく), as in the dialog.
- B [consistency] → クイズ！ リコちゃんは あたらしい きょくを どのくらい れんしゅう して いる？ A、3ねんかん。B、3にちかん。かんがえて！
    Same as segment 7: piano piece = きょく, and the present perfect is ongoing (して いる).

## L796 teacher.segments[16].subtitleJa  votes=2
before: 「こかげで すこし やすんだ ほうが いいよ。」
- A [consistency] → 「ひかげで すこし やすんだ ほうが いいよ。」
    The target expression, vocab (shade = ひかげ) and quiz all use ひかげ; this Say-it subtitle switches to こかげ.
- B [consistency] → 「ひかげで すこし やすんだ ほうが いいよ。」
    The repeat-after-me subtitle should match school.expressions[2].ja and the quiz answer (ひかげ).

## L798 teacher.segments[18].say  votes=2
before: Quiz time! Birimo wants to walk with Riko, together. A, Why don't you go for a walk? B, Why don't we go for a walk? Think!
- A [en] → Quiz time! Birimo wants to go for a walk with Riko. A, Why don't you go for a walk? B, Why don't we go for a walk? Think!
    'walk with Riko, together' is redundant and sounds odd. 'with' already means together.
- C [en] → Quiz time! Birimo wants to go for a walk with Riko. A, Why don't you go for a walk? B, Why don't we go for a walk? Think!
    'walk with Riko, together' is redundant and the trailing 'together' gives the answer away; plain phrasing also flows better aloud.

## L799 conversation.rolePlay.turns[0].partner.en  votes=2
before: Let's pretend I'm Sleepy Squirrel. I sent a letter to the Ask Birimo! column. Can you read it for me?
- A [level] → Let's pretend I'm Sleepy Squirrel. I sent a letter to the Ask Birimo! column. Can you tell Birimo my problem for me?
    L799 is a 4th grader: no sentence-reading tasks. The child should say the problem, not read the letter aloud.
- B [level] → Let's pretend I'm Sleepy Squirrel. I sent a letter to the Ask Birimo! column. Can you say it for me?
    L799 is a 4th grader: no sentence-reading tasks. Make it a say task. The answers stay the same.

## L799 conversation.rolePlay.turns[0].partner.ja  votes=2
before: わたしが ねむい リスさんって ことに しよう。「ビリモに きいて！」コーナーに てがみを おくったの。かわりに よんで くれる？
- A [level] → わたしが ねむい リスさんって ことに しよう。「ビリモに きいて！」コーナーに てがみを おくったの。かわりに ビリモに つたえて くれる？
    Must match the en change (say it instead of reading it).
- B [level] → わたしが ねむい リスさんって ことに しよう。「ビリモに きいて！」コーナーに てがみを おくったの。かわりに いって くれる？
    Matches the say-version of partner.en (no reading task for a 4th grader).

## L799 conversation.aiTask.starterEn  votes=2
before: Let's pretend I'm Sleepy Squirrel. I sent a letter to the Ask Birimo! column. Can you read it for me?
- A [level] → Let's pretend I'm Sleepy Squirrel. I sent a letter to the Ask Birimo! column. Can you tell Birimo my problem for me?
    Same as the role-play opener. A grade-4 child should not get a read-aloud task.
- B [level] → Let's pretend I'm Sleepy Squirrel. I sent a letter to the Ask Birimo! column. Can you say it for me?
    Same as the role-play: grade 4 should not get a reading task. Keep it in sync with rolePlay turns[0].

## L803 school.expressions[2].ja  votes=2
before: かのじょに てがみを かけるよ。
- A [ja] → ミミに てがみを かけるよ。
    かのじょ is stiff translationese, and to kids it can mean 'girlfriend'. A Japanese teacher would use the name, as conversation.lines[3].ja already does.
- B [ja] → ミミに てがみを かけるよ。
    「かのじょ」 is stiff translationese and reads as 'girlfriend' to kids. The dialog already uses ミミに (lines[3].ja). Also fix segments[1] and [16].

## L803 teacher.segments[1].subtitleJa  votes=2
before: きょうの ゴール。かなしい ともだちに やさしい ことばを かけよう。「ときどき かなしく なっても いいんだよ。」「かのじょに てがみを かけるよ。」
- A [ja] → きょうの ゴール。かなしい ともだちに やさしい ことばを かけよう。「ときどき かなしく なっても いいんだよ。」「ミミに てがみを かけるよ。」
    Use the name instead of かのじょ, matching seg[7] and the dialog.
- B [ja] → きょうの ゴール。かなしい ともだちに やさしい ことばを かけよう。「ときどき かなしく なっても いいんだよ。」「ミミに てがみを かけるよ。」
    Same 「かのじょ」 issue. Match lines[3].ja.

## L803 teacher.segments[16].subtitleJa  votes=2
before: 「かのじょに てがみを かけるよ。」
- A [ja] → 「ミミに てがみを かけるよ。」
    Use the name instead of かのじょ, matching seg[7] and the dialog.
- B [ja] → 「ミミに てがみを かけるよ。」
    Same 「かのじょ」 issue. Match lines[3].ja.

## L808 teacher.segments[1].subtitleJa  votes=2
before: きょうの ゴール。アドバイスの てがみを かこう。「ともだちへ、あさの さんぽを して みると いいよ。からだにも こころにも いいよ。」
- A [level] → きょうの ゴール。てがみの ように アドバイスを いおう。「ともだちへ、あさの さんぽを して みると いいよ。からだにも こころにも いいよ。」
    Change the task from writing a letter to saying one, per the grade-5 rule.
- B [level] → きょうの ゴール。てがみの ことばで アドバイスを いおう。「ともだちへ、あさの さんぽを して みると いいよ。からだにも こころにも いいよ。」
    Say-version of the letter-writing goal (5th grade rule).

## L808 teacher.segments[20].subtitleJa  votes=2
before: すてきな てがみ！ やさしい アドバイスと りゆうの ある てがみが かけるね。このあと ビリモと おはなし してね！ バイバイ！
- A [level] → すばらしい！ てがみの ように、やさしい アドバイスと りゆうが いえるね。このあと ビリモと おはなし してね！ バイバイ！
    Must match the say line. Say it, don't write it.
- B [level] → すてきな てがみ！ てがみの ように、やさしい アドバイスと りゆうが いえるね。このあと ビリモと おはなし してね！ バイバイ！
    Say-version of the wrap-up (5th grade rule: no long writing task).

## L810 conversation.rolePlay.turns[0].answers[0].ja  votes=2
before: げんきな からだ、しあわせな こころ！
- A [consistency] → げんきな からだ、えがおの こころ！
    The motto is translated えがおの こころ in the expressions, dialog and subtitles. It should stay the same in the role-play.
- B [consistency] → げんきな からだ、えがおの こころ！
    The motto is translated えがおの こころ in the expression, dialog, subtitles and quiz. The child should see one fixed version of the motto.

## L810 conversation.rolePlay.turns[0].answers[1].ja  votes=2
before: あいことばは「げんきな からだ、しあわせな こころ！」だよ！
- A [consistency] → あいことばは「げんきな からだ、えがおの こころ！」だよ！
    Use the same motto translation as the rest of the lesson.
- B [consistency] → あいことばは「げんきな からだ、えがおの こころ！」だよ！
    Same motto translation mismatch (えがおの elsewhere).

## L810 conversation.rolePlay.turns[5].answers[0].ja  votes=2
before: げんきな からだ、しあわせな こころ！
- A [consistency] → げんきな からだ、えがおの こころ！
    Use the same motto translation as the rest of the lesson.
- B [consistency] → げんきな からだ、えがおの こころ！
    Same motto translation mismatch. Fix turns[5].answers[0].reply.ja and answers[1].reply.ja (same text) too.

## L781 quiz-template  votes=1 OBJ
before: ギリシャ語から きた ことばに おおい つづり（school・echo・stomach・ache）。k や ck では なく ch と かくよ。
- A* [quiz] → ギリシャ語から きた ことばに おおい つづり（school・echo・stomach・chorus）。k や ck では なく ch と かくよ。
    'ache' is a native English word, not from Greek (its ch spelling came from a mistaken link to Greek); use a real Greek-origin example.

## L782 quiz-template  votes=1 OBJ
before: ache（（ずきずき）いたむ・いたみ）の ch は「チ」では なく k の おと。ギリシャ語から きた ことばに おおい つづり（school・echo・stomach・ache）。k や ck では なく ch と かくよ。
- B* [quiz] → ache（（ずきずき）いたむ・いたみ）の ch は「チ」では なく k の おと。ch が k の おとに なる ことばは ほかにも あるよ（school・echo・stomach）。k や ck では なく ch と かくよ。
    ache is a native English word (Old English acan), not Greek; the template lists it as a Greek-origin example in every ch=/k/ explanation. Drop the Greek claim or drop ache from the example list.

## L790 teacher.segments[4].say  votes=1 OBJ
before: Only. Just a few. Not many. Only two! Only!
- B* [objective] → Only. Just that many, no more. Only two! Only!
    only does not mean 'just a few' (only one, only Haru, only ten minutes). Defining it as 'a few' teaches the wrong meaning; vocab.ja is ～だけ.

## L790 teacher.segments[4].subtitleEn  votes=1 OBJ
before: Only. Just a few. Not many. Only two! Only!
- B* [objective] → Only. Just that many, no more. Only two! Only!
    Keep the subtitle in line with the corrected say.

## L790 teacher.segments[4].subtitleJa  votes=1 OBJ
before: only。ほんの すこし。おおくない。2にん だけ！ only！
- B* [objective] → only。〜だけ。それより おおくない。2にん だけ！ only！
    only = ～だけ (matches vocab.ja), not ほんの すこし.

## L794 conversation.rolePlay.turns[2].answers[0].ja  votes=1 OBJ
before: ハルは すいようびから ずっと げんきに なって いるよ。
- B* [ja] → ハルは すいようびから ずっと げんきだよ。
    Same unnatural ずっと + なって いる; match the corrected expression.

## L794 teacher.segments[7].subtitleJa  votes=1 OBJ
before: リコちゃん「それに ハルくんは すいようびから ずっと げんきに なったね。」 ハルくん「うん！ ファーン先生と みんなの おかげ。」 ビリモ「それに ぼくは げつようびから まいにち カピーおばあちゃんの クッキーを たべて いるよ！」
- B* [ja] → リコちゃん「それに ハルくんは すいようびから ずっと げんきだね。」 ハルくん「うん！ ファーン先生と みんなの おかげ。」 ビリモ「それに ぼくは げつようびから まいにち カピーおばあちゃんの クッキーを たべて いるよ！」
    Same unnatural ずっと + なった.

## L794 teacher.segments[19].subtitleJa  votes=1 OBJ
before: こたえは B！「ハルくんは すいようびから ずっと げんきに なった。」 ファーン先生、ありがとう！ よく きいて いたね！
- B* [ja] → こたえは B！「ハルくんは すいようびから ずっと げんき。」 ファーン先生、ありがとう！ よく きいて いたね！
    Same unnatural ずっと + なった.

## L794 teacher.segments[8].say  votes=1 OBJ
before: Here's the point. Since Monday is the start. For five days is how long. One person? Haru has felt better.
- C* [objective] → Here's the point. Since Monday is the start. For five days is how long. One person? Say has. Haru has felt better.
    subtitleJa explains 'has を つかうよ' but the spoken line never says it; the clipped 'One person? Haru has felt better.' gives no cue what the point is (update subtitleEn too).

## L800 teacher.segments[18].say  votes=1 OBJ
before: Quiz time! Granny Capy has a headache. What's the best advice? A, Rest and tell a grown-up. B, Run up the mountain. Think!
- A* [objective] → Quiz time! Granny Capy has a headache. What's the best advice? A, Rest and tell Dr. Fern. B, Run up the mountain. Think!
    Granny Capy is a grown-up, so 'tell a grown-up' makes no sense for her. The dialog says to tell Dr. Fern.

## L800 teacher.segments[18].subtitleEn  votes=1 OBJ
before: Quiz time! Granny Capy has a headache. What's the best advice? A, Rest and tell a grown-up. B, Run up the mountain. Think!
- A* [objective] → Quiz time! Granny Capy has a headache. What's the best advice? A, Rest and tell Dr. Fern. B, Run up the mountain. Think!
    Must match the say line. Granny Capy is herself a grown-up.

## L800 teacher.segments[18].subtitleJa  votes=1 OBJ
before: クイズ！ カピーおばあちゃんは あたまが いたい。いちばん いい アドバイスは？ A、やすんで おとなに つたえる。B、やまを はしって のぼる。かんがえて！
- A* [objective] → クイズ！ カピーおばあちゃんは あたまが いたい。いちばん いい アドバイスは？ A、やすんで ファーン先生に つたえる。B、やまを はしって のぼる。かんがえて！
    Same logic fix as the say line. ファーン先生 matches conversation.lines[5].ja.

## L800 teacher.segments[19].say  votes=1 OBJ
before: It's A! Rest, drink some water, and tell a grown-up. That's good advice. Thank you!
- A* [objective] → It's A! Rest, drink some water, and tell Dr. Fern. That's good advice. Thank you!
    Granny Capy is the grown-up. The advice in the story is to tell Dr. Fern.

## L800 teacher.segments[19].subtitleEn  votes=1 OBJ
before: It's A! Rest, drink some water, and tell a grown-up. That's good advice. Thank you!
- A* [objective] → It's A! Rest, drink some water, and tell Dr. Fern. That's good advice. Thank you!
    Must match the say line.

## L800 teacher.segments[19].subtitleJa  votes=1 OBJ
before: こたえは A！ やすんで、おみずを のんで、おとなに つたえよう。いい アドバイスだね。ありがとう！
- A* [objective] → こたえは A！ やすんで、おみずを のんで、ファーン先生に つたえよう。いい アドバイスだね。ありがとう！
    Must match the say line.

## L801 teacher.segments[19].subtitleEn  votes=1 OBJ
before: It's A! Week means seven days. Kiko's speech is next week. Super listening!
- A* [en] → It's A! Week means seven days. Kiko's speech is next week. Super job!
    Must match the say line.

## L801 tpr[1].en  votes=1 OBJ
before: Hold your hands. You feel worried.
- B* [en] → Hold your hands together. You feel worried.
    'Hold your hands' does not mean clasping your own hands (it sounds like holding someone else's). The action is clasping in front of the chest. Update segments[11]/[13] say lines to match.

## L807 quiz-template  votes=1 OBJ
before: 解説: for two hours。for ＋ ながさ（two hours）で「〜の あいだ ずっと」。よむ ときは for を よわく みじかく「ファ」、two hours を つよく いう（for TEN YEARS）。from は I've ～ の 文では つかわない（from ～ to ～ の ときに つかう）。
- A* [quiz] → 解説: for two hours。for ＋ ながさ（two hours）で「〜の あいだ ずっと」。よむ ときは for を よわく みじかく「ファ」、two hours を つよく いう（for TWO HOURS）。from は この 文では つかわない（from ～ to ～ の ときに つかう）。
    The stress example (for TEN YEARS) doesn't match the item, and 'I've ～ の 文' doesn't match sentences like We've walked or Birimo has stayed (also in L809). The example should come from the item itself.

## L809 conversation.rolePlay.turns[3].answers[0].en  votes=1 OBJ
before: I'm a little tired. You should rest. Let's both sit down.
- A* [objective] → I'm a little tired, too. You should rest. Let's both sit down.
    The ja says わたしも (too). Without 'too' the child answers 'What should I do?' with their own tiredness, which doesn't follow.

## L782 teacher.segments[8].say  votes=1
before: Here's the point. What's wrong is a kind question. Answer, I have a headache. Then your friend says, That's too bad. And if you feel sick, always tell a grown-up.
- C [tts] → Here's the point. What's wrong? That's a kind question. Answer, I have a headache. Then your friend says, That's too bad. And if you feel sick, always tell a grown-up.
    Read aloud without quotes, 'What's wrong is a kind question' sounds like a broken statement; making the question its own sentence gives the right question intonation (update subtitleEn too).

## L784 teacher.segments[8].subtitleJa  votes=1
before: ポイント。since は「はじまり」。きのう ここから、いままで ずっと。Since yesterday. Since Monday. それと、ぐあいが わるい ときは すぐ おとなに つたえてね。
- B [ja] → ポイント。since は「はじまり」。きのう、ここから いままで ずっと。Since yesterday. Since Monday. それと、ぐあいが わるい ときは すぐ おとなに つたえてね。
    「きのう ここから」 reads as one odd phrase; a comma after きのう makes the gesture explanation (yesterday / from here / until now) clear.

## L784 teacher.segments[8].say  votes=1
before: Here's the point. Since means the start. Yesterday, here, until now. Since yesterday. Since Monday. And when you feel sick, tell a grown-up right away.
- C [tts] → Here's the point. Since means the start. From yesterday until now. Since yesterday. Since Monday. And when you feel sick, tell a grown-up right away.
    'Yesterday, here, until now.' only makes sense with a gesture; spoken by TTS it is a confusing fragment ('here' sounds like a place). 'From yesterday until now' says the idea clearly (update subtitleEn too).

## L785 teacher.segments[20].say  votes=1
before: Beautiful work! You can say, I hope you feel better soon. You can write, Get well soon! You have a kind heart. Next, go and talk with Kiko! See you!
- A [level] → Beautiful work! You can say, I hope you feel better soon. You can say, Get well soon! You have a kind heart. Next, go and talk with Kiko! See you!
    L781-800 children are 4th graders: no writing tasks; the lesson practices saying the get-well words.

## L785 teacher.segments[20].subtitleEn  votes=1
before: Beautiful work! You can say, I hope you feel better soon. You can write, Get well soon! You have a kind heart. Next, go and talk with Kiko! See you!
- A [level] → Beautiful work! You can say, I hope you feel better soon. You can say, Get well soon! You have a kind heart. Next, go and talk with Kiko! See you!
    Keep subtitle matched to the say fix (no writing task for 4th graders).

## L785 teacher.segments[20].subtitleJa  votes=1
before: すてきな できばえ！「はやく よく なると いいね。」と いえるね。「はやく げんきに なってね！」と かけるね。やさしい こころを もって いるね。このあと キコちゃんと おはなし してね！ またね！
- A [level] → すてきな できばえ！「はやく よく なると いいね。」と いえるね。「はやく げんきに なってね！」とも いえるね。やさしい こころを もって いるね。このあと キコちゃんと おはなし してね！ またね！
    Match the say fix: 'can say', not 'can write'.

## L785 conversation.rolePlay.turns[0].answers[0].ja  votes=1
before: はやく よく なってね！
- B [consistency] → はやく げんきに なってね！
    In expressions/segments Get well soon! = はやく げんきに なってね and I hope you feel better soon = はやく よく なると いいね. Here, where both answers appear side by side, the Japanese is swapped, blurring the two targets for the child.

## L785 conversation.rolePlay.turns[0].answers[1].ja  votes=1
before: はやく げんきに なると いいね。
- B [consistency] → はやく よく なると いいね。
    Use the same Japanese as school.expressions[0] for I hope you feel better soon, so it stays distinct from Get well soon!.

## L785 teacher.segments[10].say  votes=1
before: Clap the parts with me. Head-ache. Stom-ach-ache. Your turn! School. Stomach. Headache. Stomachache.
- C [tts] → Clap the parts with me. Head... ache. Stomach... ache. Your turn! School. Stomach. Headache. Stomachache.
    TTS ignores hyphens (no clap pauses) and the fragment 'ach' is easily misread (German 'ach' / 'atch'); explicit pauses between real word parts read cleanly.

## L785 teacher.segments[17].say  votes=1
before: Your turn! Think of someone you love. Make your own card message. I hope you, and then a happy wish!
- C [tts] → Your turn! Think of someone you love. Make your own card message. Start with I hope you, and add a happy wish. I hope you have a great day!
    'I hope you, and then a happy wish!' is read as a broken sentence by TTS (no quote marks to signal a frame); a framing verb plus one full model sentence is easy to say and copy (update subtitles too).

## L786 teacher.segments[6].say  votes=1
before: Kiko says, Look! Toto is doing exercises in the square. Birimo plays Toto. Come and join us! Touch your knees! Haru asks, This is fun. How often do you exercise, Toto?
- C [en] → Kiko says, Look! Toto is doing exercises in the square. Birimo plays Toto. Come and join us! Touch your knees! Haru says, This is fun! How often do you exercise, Toto?
    'Haru asks,' is followed by a statement, so the voice lands a question cue on 'This is fun.'; 'says' fits the line (update subtitleEn too).

## L787 teacher.segments[17].say  votes=1
before: Your turn! What time do you usually go to bed? Tell me. I usually go to bed at, and say your time.
- C [tts] → Your turn! What time do you usually go to bed? Tell me with your own time. I usually go to bed at nine.
    'I usually go to bed at, and say your time.' ends the model on a dangling 'at,' which TTS reads as a cut-off sentence; a complete model sentence is easier to hear and copy (update subtitles too).

## L788 conversation.rolePlay.turns[3].answers[1].reply.en  votes=1
before: Good! You bring home germs from outside.
- A [en] → Good! Germs can come home with you from outside.
    'You bring home germs' sounds like blaming the child; a US teacher would phrase it neutrally.

## L788 conversation.aiTask.goalJa  votes=1
before: ビリモが ファーン先生の しつもんの やくを するよ。ファーン先生の しつもんに、～ing is good for ～. / ～ing is important. の かたちで こたえよう
- B [ja] → ビリモが ファーン先生の やくを するよ。ファーン先生の しつもんに、～ing is good for ～. / ～ing is important. の かたちで こたえよう
    「しつもんの やくを する」 is unnatural Japanese; every other lesson says 「〜の やくを するよ」.

## L790 teacher.segments[3].say  votes=1
before: Most. Almost everyone. Seven out of eight. Most!
- A [en] → Most. More than half. Six out of eight. Most!
    The key result 'Most people sleep for nine hours or more' is six of eight; defining most as 'almost everyone' makes that result look wrong.

## L790 teacher.segments[3].subtitleEn  votes=1
before: Most. Almost everyone. Seven out of eight. Most!
- A [en] → Most. More than half. Six out of eight. Most!
    Keep subtitle matched to the say fix.

## L790 teacher.segments[3].subtitleJa  votes=1
before: most。ほとんど みんな。8にんの うち 7にん。most！
- A [en] → most。はんぶんより おおい。8にんの うち 6にん。most！
    Match the say fix (six of eight = most, as in the survey result).

## L790 teacher.segments[19].say  votes=1
before: It's A! Seven is a big number, so most. Wonderful!
- A [en] → It's A! Seven out of eight is almost everyone, so we say most. Wonderful!
    Seven is not 'a big number' by itself; what matters is seven out of eight. Clearer math logic for kids.

## L790 teacher.segments[19].subtitleEn  votes=1
before: It's A! Seven is a big number, so most. Wonderful!
- A [en] → It's A! Seven out of eight is almost everyone, so we say most. Wonderful!
    Keep subtitle matched to the say fix.

## L790 teacher.segments[19].subtitleJa  votes=1
before: こたえは A！ 7は おおい かず だから most。すばらしい！
- A [en] → こたえは A！ 8にんの うち 7にんは ほとんど みんな だから most。すばらしい！
    Match the say fix.

## L791 teacher.segments[2].say  votes=1
before: I live, you live. Your home is in a place. I live in a little house. I live here!
- A [en] → Live. Your home is where you live. I live in a little house. Live!
    'Your home is in a place' is not natural English; also follow the Word, definition, Word! pattern of the other vocab segments.

## L791 teacher.segments[2].subtitleEn  votes=1
before: I live, you live. Your home is in a place. I live in a little house. I live here!
- A [en] → Live. Your home is where you live. I live in a little house. Live!
    Keep subtitle matched to the say fix.

## L791 teacher.segments[2].subtitleJa  votes=1
before: わたしも あなたも live（すむ）。ある ばしょに いえが ある こと。わたしは ちいさな いえに すんで いるよ。ここに すんで いるの！
- A [ja] → live。いえが ある ところで くらす こと。わたしは ちいさな いえに すんで いるよ。live！
    Match the say fix; 'ある ばしょに いえが ある こと' is a stiff definition of すむ.

## L791 conversation.lines[5].ja  votes=1
before: あたたかい おゆ、あたたかい こころ！ さめる まえに おちゃを のみましょう。
- B [consistency] → あたたかい みず、あたたかい こころ！ さめる まえに おちゃを のみましょう。
    The village catchphrase is translated あたたかい みず、あたたかい こころ in L781 and in the closings; keep one version.

## L791 quiz-template  votes=1
before: 〔I've practiced judo ＿＿ six months.（6かげつ まえから ずっと）〕
- B [quiz] → 〔I've practiced judo ＿＿ six months.（6かげつかん ずっと）〕
    The Japanese hint 「〜まえから ずっと」 suggests a starting point, which steers the child to since; a for-item hint should state the length (〜かん ずっと).

## L792 conversation.rolePlay.turns[1].answers[1].en  votes=1
before: Yes, but sometimes I'm lazy.
- A [kid] → Yes, but sometimes I skip it.
    US teachers avoid having kids label themselves 'lazy'; 'skip it' also matches the ja さぼっちゃう better.

## L792 conversation.rolePlay.turns[1].answers[1].reply.en  votes=1
before: Ha ha! Everyone is lazy sometimes.
- A [kid] → Ha ha! Everyone takes a break sometimes.
    Warmer and fits the changed answer; avoids calling everyone lazy.

## L792 conversation.rolePlay.turns[2].partner.ja  votes=1
before: こんどは わたしに おなじ ことを きいて！
- B [consistency] → こんどは ぼくに おなじ ことを きいて！
    The same partner (Birimo playing Granny Capy) says ぼく in turn 0; switching to わたし mid-role-play is confusing.

## L793 conversation.rolePlay.turns[0].answers[0].reply.en  votes=1
before: Since Monday! She came to my morning exercises.
- B [consistency] → Since the morning exercises! She came to join us.
    Story timeline: the group arrived Monday afternoon (L794) and first met Toto at morning exercises after Haru got better (L786), so Toto cannot have known Riko since Monday.

## L793 conversation.rolePlay.turns[0].answers[1].reply.en  votes=1
before: Yes! I met her on Monday at my morning exercises.
- B [consistency] → Yes! I met her at my morning exercises.
    Same timeline problem: there were no Monday morning exercises with the group.

## L793 conversation.rolePlay.turns[4].answers[0].en  votes=1
before: Yes! Since Monday!
- B [consistency] → Yes! Since the morning exercises!
    Same timeline problem as turn 0; keeps the since + starting point target.

## L793 conversation.rolePlay.turns[4].answers[1].en  votes=1
before: Yes! Only five days, but it feels like forever!
- B [consistency] → Yes! Only a few days, but it feels like forever!
    Five days does not fit the timeline (L794 on Friday says the whole stay is five days, and they met Toto later in the week).

## L793 conversation.lines[5].ja  votes=1
before: いい ともだちは あたたかい いずみみたいね。あたたかい おゆ、あたたかい こころ！
- B [consistency] → いい ともだちは あたたかい いずみみたいね。あたたかい みず、あたたかい こころ！
    Use the same catchphrase translation as L781 and this lesson's closing (あたたかい みず).

## L793 quiz-template  votes=1
before: 〔I've had a cough ＿＿ three days.（3にち まえから ずっと）〕
- B [quiz] → 〔I've had a cough ＿＿ three days.（3にちかん ずっと）〕
    The hint 「3にち まえから」 points to since; a for-item hint should state the length (3にちかん).

## L794 tpr[1].ja  votes=1
before: ゆびで 5かを かぞえて。
- B [ja] → ゆびで 5にちぶん かぞえて。
    「5かを」 in kana is hard to parse (5か = いつか?) and unnatural; segment 11 already says 5にち. 「5にちぶん」 is clear.

## L795 conversation.rolePlay.turns[0].answers[1].en  votes=1
before: My hobby is the piano!
- A [en] → My hobby is playing the piano!
    A US child would say 'playing the piano' as a hobby; 'My hobby is the piano' sounds off.

## L796 teacher.segments[7].subtitleJa  votes=1
before: ハルくん「ビリモ、かおが まっか！ きょうは あついね。ぼうしを かぶった ほうが いいよ。」 ビリモ「あれれ、ぼうしは おやつの ふくろの なかだ！」 リコちゃん「みて、おおきな き！ こかげで すこし やすんだ ほうが いいよ。」
- B [consistency] → ハルくん「ビリモ、かおが まっか！ きょうは あついね。ぼうしを かぶった ほうが いいよ。」 ビリモ「あれれ、ぼうしは おやつの ふくろの なかだ！」 リコちゃん「みて、おおきな き！ ひかげで すこし やすんだ ほうが いいよ。」
    The target expression, vocab (shade = ひかげ), dialog and quiz all use ひかげ. Switching to こかげ here confuses which word matches 'shade'.

## L797 teacher.segments[8].subtitleJa  votes=1
before: ポイント。グッドの てで should。ぎゃくむきで shouldn't。ともだちを たすける ために やさしく いおうね。
- B [ja] → ポイント。おやゆびを うえに むけて should。したに むけて shouldn't。ともだちを たすける ために やさしく いおうね。
    「グッドの てで」「ぎゃくむきで」 is vague and unnatural. Say plainly: thumb up for should, thumb down for shouldn't.

## L798 teacher.segments[3].subtitleJa  votes=1
before: study。よんで まなぶ こと。ほんと ノート。study！
- A [ja] → study。よんで まなぶ こと。ほんや ノート。study！
    ほんと ノート reads as ほんと (= really) + notebook. ほんや avoids the misreading.

## L798 teacher.segments[17].say  votes=1
before: Your turn! Make a fun idea for you and a friend. Why don't we play outside?
- A [en] → Your turn! Think of a fun idea for you and a friend. Why don't we play outside?
    In English you 'think of' or 'come up with' an idea. 'Make an idea' is unnatural.

## L798 teacher.segments[17].subtitleEn  votes=1
before: Your turn! Make a fun idea for you and a friend. Why don't we play outside?
- A [en] → Your turn! Think of a fun idea for you and a friend. Why don't we play outside?
    Must match the say line. 'Think of an idea' is the natural phrase.

## L798 teacher.segments[18].subtitleEn  votes=1
before: Quiz time! Birimo wants to walk with Riko, together. A, Why don't you go for a walk? B, Why don't we go for a walk? Think!
- A [en] → Quiz time! Birimo wants to go for a walk with Riko. A, Why don't you go for a walk? B, Why don't we go for a walk? Think!
    Must match the fixed say line.

## L798 teacher.segments[8].say  votes=1
before: Here's the point. Why don't you is a gentle idea for a friend. Why don't we means, let's do it together!
- C [tts] → Here's the point. Why don't you, is a gentle idea for a friend. Why don't we, means, let's do it together!
    Read aloud, 'Why don't you is a gentle idea' sounds like a broken sentence; a comma after each quoted phrase gives TTS the pause that marks it as a quote (as L796 does with 'You should means,').

## L798 teacher.segments[19].say  votes=1
before: It's B! Why don't we means together. Fantastic!
- C [tts] → It's B! Why don't we, means together. Fantastic!
    Without a pause 'Why don't we means together' sounds like a broken question; a comma tells TTS it is a quoted phrase.

## L799 conversation.rolePlay.turns[0].answers[1].reply.en  votes=1
before: Thank you for reading it. I really need help!
- B [level] → Thank you for saying it. I really need help!
    Follows the change from reading to saying in the partner line.

## L799 conversation.rolePlay.turns[0].answers[1].reply.ja  votes=1
before: よんで くれて ありがとう。ほんとうに こまってるの！
- B [level] → いって くれて ありがとう。ほんとうに こまってるの！
    Follows the change from reading to saying in the partner line.

## L799 teacher.segments[1].say  votes=1
before: Today's goal. Ask for advice in a letter. What should I do? And give advice. You should read a book before bed.
- B [level] → Today's goal. Ask for advice, like in a letter. What should I do? And give advice. You should read a book before bed.
    A 4th grader should not get a letter-writing goal. Make it clear the child says the letter words aloud. Update subtitleEn the same way.

## L799 teacher.segments[1].subtitleJa  votes=1
before: きょうの ゴール。てがみで そうだん しよう。「どう したら いい？」 そして アドバイス しよう。「ねる まえに ほんを よむと いいよ。」
- B [level] → きょうの ゴール。てがみの ことばで そうだん しよう。「どう したら いい？」 そして アドバイス しよう。「ねる まえに ほんを よむと いいよ。」
    Matches the say-version of the goal: the child uses letter words aloud and does not write.

## L802 teacher.segments[10].subtitleJa  votes=1
before: nose。はなを さわって。knows。かのじょは こたえを しって いる。knows の k は ねむって いるよ。しーっ！ あなたの ばん。piece、peace、nose、knows。
- B [ja] → nose。はなを さわって。knows。あの子は こたえを しって いる。knows の k は ねむって いるよ。しーっ！ あなたの ばん。piece、peace、nose、knows。
    「かのじょ」 is translationese, and to children it often means 'girlfriend'. あの子 is natural, and 子 is an allowed kanji.

## L802 teacher.segments[8].say  votes=1
before: And Birimo? Me too! But my nose smells cake. Silly Birimo! Here's the point. In through your nose. Out slowly. Then say, I feel calm now.
- C [tts] → And Birimo says, Me too! But my nose smells cake. Silly Birimo! Here's the point. In through your nose. Out slowly. Then say, I feel calm now.
    Heard aloud with no speaker tag, 'Me too! But my nose smells cake' sounds like Ms. Emma's own line; every other quote in these segments uses 'X says,'.

## L803 teacher.segments[2].say  votes=1
before: Sad. Your face goes down. Maybe tears come. Boo hoo. Sad!
- A [en] → Sad. Your smile goes away. Maybe tears come. Boo hoo. Sad!
    'Your face goes down' is not natural English. A US teacher would say 'your smile goes away' or 'your mouth turns down'.

## L803 teacher.segments[2].subtitleEn  votes=1
before: Sad. Your face goes down. Maybe tears come. Boo hoo. Sad!
- A [en] → Sad. Your smile goes away. Maybe tears come. Boo hoo. Sad!
    Must match the say line.

## L803 teacher.segments[18].say  votes=1
before: Quiz time! You make cookies with it. Is it A, F L O U R? Or B, F L O W E R? Think!
- C [tts] → Quiz time! You make cookies with it. Is it A, F-L-O-U-R? Or B, F-L-O-W-E-R? Think!
    Space-separated capitals can be read by TTS as one word or merged with the 'A,' before them; hyphens make it spell the letters one by one.

## L805 teacher.segments[9].say  votes=1
before: Review time! Weak sounds just like week. Enjoy plus able. Enjoyable. Fun to do! For a long time. The word for is short and soft. For a long time.
- C [tts] → Review time! Weak sounds just like week. Enjoy plus able. Enjoyable. Fun to do! For a long time. The word, for, is short and soft. For a long time.
    Spoken, 'The word for is short' sounds like 'the word for [something]'. Commas around 'for' make TTS pause so it is heard as the word being named.

## L806 teacher.segments[8].say  votes=1
before: Here's the point. Say On and the day. Then I'm going to and your plan. On Friday, I'm going to stretch. Small steps make a healthy week.
- C [tts] → Here's the point. Say, On, and the day. Then say, I'm going to, and your plan. On Friday, I'm going to stretch. Small steps make a healthy week.
    Read aloud, 'Then I'm going to and your plan' sounds like Ms. Emma starting her own broken sentence; adding 'say' and commas marks the quoted parts.

## L807 teacher.segments[10].say  votes=1
before: For two hours. The word for is short and soft. Read plus able, readable. Peace sounds like piece. Your turn. Earache. Hour. For two hours. Readable. Peace.
- C [tts] → For two hours. The word, for, is short and soft. Read plus able, readable. Peace sounds like piece. Your turn. Earache. Hour. For two hours. Readable. Peace.
    Same problem: spoken 'The word for is short' sounds like 'the word for X'. Commas make TTS pause around the quoted word.

## L808 teacher.segments[1].subtitleEn  votes=1
before: Today's goal. Write a letter of advice. Dear friend, you should try a morning walk. It's good for your body and your mind.
- A [level] → Today's goal. Give advice like in a letter. Dear friend, you should try a morning walk. It's good for your body and your mind.
    Must match the say line.

## L808 teacher.segments[20].subtitleEn  votes=1
before: Wonderful writing! You can write a letter with kind advice and a reason. Next, go and talk with Birimo! See you!
- A [level] → Wonderful job! You can give kind advice and a reason, just like in a letter. Next, go and talk with Birimo! See you!
    Must match the say line.

## L808 teacher.segments[8].say  votes=1
before: Here's the point. Start with Dear. Give advice with You should. Say why with It's good for. Then end with Your friend and a name.
- C [tts] → Here's the point. Start with, Dear. Give advice with, You should. Say why with, It's good for. Then end with, Your friend, and a name.
    Spoken without pauses, 'Say why with It's good for.' and 'end with Your friend and a name' run together. Commas give TTS clear breaks before each quoted phrase.

## L809 teacher.segments[9].say  votes=1
before: Review time! Back plus ache. Backache. Climb. The B is sleeping. Shh! For a week. The word for is short and soft.
- C [tts] → Review time! Back plus ache. Backache. Climb. The B is sleeping. Shh! For a week. The word, for, is short and soft.
    Spoken, 'The word for is short' sounds like 'the word for [something]'. Commas make TTS pause around the quoted word.

## L810 conversation.rolePlay.turns[5].answers[0].reply.ja  votes=1
before: げんきな からだ、しあわせな こころ！
- A [consistency] → げんきな からだ、えがおの こころ！
    Use the same motto translation as the rest of the lesson.

## L810 conversation.rolePlay.turns[5].answers[1].reply.ja  votes=1
before: げんきな からだ、しあわせな こころ！
- A [consistency] → げんきな からだ、えがおの こころ！
    Use the same motto translation as the rest of the lesson.
