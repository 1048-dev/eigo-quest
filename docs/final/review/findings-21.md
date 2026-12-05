# world 21: 指摘 238（欄 137・2人 いじょう 64・objective 55）

## L601 quiz-template  votes=3 OBJ
before: dis は ことばの パーツ（接頭辞）だよ。
- A* [quiz] → dis は ことばの まえに つける パーツだよ。
    接頭辞 is grade 4+ kanji and grammar jargon for a 4th grader; appears in every dis- phonics explanation (L601-L605, L610)
- B* [quiz] → dis は ことばの まえに つく パーツだよ。
    接頭辞 is grade 4+ kanji and grammar jargon for a 4th grader; repeats in every dis- phonics_sound explanation (L601-605, L610).
- C* [quiz] → dis は ことばの まえに つける パーツだよ。
    接頭辞 is grade 4+ kanji and grammar jargon for a 4th grader; the same template repeats in every dis quiz explanation (L601-L610)

## L603 conversation.rolePlay.turns[0].answers[0].reply.en  votes=3 OBJ
before: Hi! I'm Kiko, from the music room.
- A* [consistency] → Hi! This is Kiko, from the music room.
    L602 explicitly teaches 'on the phone, don't say I'm ~, say This is ~'; the model caller breaks the rule one lesson later
- B* [consistency] → Hi! This is Kiko, from the music room.
    L602 explicitly teaches 'on the phone don't say I'm ~, say This is ~'; the partner model contradicts it one lesson later.
- C [consistency] → Hi! This is Kiko, from the music room.
    L602 taught that on the phone we say 'This is ~', not 'I'm ~'; the model caller should follow that

## L603 conversation.rolePlay.turns[0].answers[1].reply.en  votes=3 OBJ
before: Hello! I'm Kiko. I'm in the music room.
- A* [consistency] → Hello! This is Kiko. I'm in the music room.
    Same as above: phone self-introduction taught as This is ~ in L602
- B* [consistency] → Hello! This is Kiko. I'm in the music room.
    Same as above: phone self-introduction should model This is ~ as taught in L602.
- C [consistency] → Hello! This is Kiko. I'm in the music room.
    L602 phone rule: 'This is ~' rather than 'I'm ~' when naming yourself on the phone

## L607 teacher.segments[0].subtitleJa  votes=2 OBJ
before: もしもし、もしもし！ まって。きこえる？ きこえる？ ふう！ きょうは ビリモが ビデオ通話で こまってるの。たすけて あげよう！
- A* [objective] → もしもし、もしもし！ まって。きこえる？ きこえた？ ふう！ きょうは ビリモが ビデオ通話で こまってるの。たすけて あげよう！
    say has 'Can you hear me? Yes?' but subtitle repeats きこえる？ twice; the second should reflect 'Yes?'
- C* [ja] → もしもし、もしもし！ まって。きこえる？ きこえた？ ふう！ きょうは ビリモが ビデオ通話で こまってるの。たすけて あげよう！
    EN is 'Can you hear me? Yes? Phew!'; the JA repeats the question instead of the check 'Yes?'

## L607 teacher.segments[7].say  votes=2 OBJ
before: Birimo says, Like this? Can you hear me now? Haru says, Yes! Now I can hear you! Riko giggles. Can you turn on your camera, too? We can't see your face!
- A* [kid] → Birimo says, Like this? Can you hear me now? Haru says, Yes! Now I can hear you! Riko smiles. Can you turn on your camera, too? We can't see your face!
    The very next segment says 'Tell your friend kindly. Don't laugh.' The model character giggling at Birimo contradicts the lesson's point
- B [kid] → Birimo says, Like this? Can you hear me now? Haru says, Yes! Now I can hear you! Riko smiles. Can you turn on your camera, too? We can't see your face!
    The very next segment says 'Tell your friend kindly. Don't laugh.' Having Riko giggle at Birimo's mistake contradicts the lesson's message.

## L607 teacher.segments[7].subtitleEn  votes=2 OBJ
before: Birimo says, Like this? Can you hear me now? Haru says, Yes! Now I can hear you! Riko giggles. Can you turn on your camera, too? We can't see your face!
- A* [kid] → Birimo says, Like this? Can you hear me now? Haru says, Yes! Now I can hear you! Riko smiles. Can you turn on your camera, too? We can't see your face!
    Match the say fix
- B [kid] → Birimo says, Like this? Can you hear me now? Haru says, Yes! Now I can hear you! Riko smiles. Can you turn on your camera, too? We can't see your face!
    Keep subtitle matching the fixed say (Don't laugh rule).

## L607 teacher.segments[7].subtitleJa  votes=2 OBJ
before: ビリモ「こう？ これで きこえる？」 ハルくん「うん！ これで きこえるよ！」 リコちゃんが くすくす。「カメラも つけてくれる？ かおが みえないよ！」
- A* [kid] → ビリモ「こう？ これで きこえる？」 ハルくん「うん！ これで きこえるよ！」 リコちゃんが にっこり。「カメラも つけてくれる？ かおが みえないよ！」
    Match the say fix (don't laugh at a friend on mute)
- B [kid] → ビリモ「こう？ これで きこえる？」 ハルくん「うん！ これで きこえるよ！」 リコちゃんが にっこり。「カメラも つけてくれる？ かおが みえないよ！」
    Match the say fix; くすくす contradicts わらわないでね in the next segment.

## L611 conversation.aiTask.starterEn  votes=3 OBJ
before: Hi! I'm Kiko. May I speak to Riko, please?
- A* [consistency] → Hi! This is Kiko. May I speak to Riko, please?
    L602 teaches 'on the phone say This is ~, not I'm ~'; the model caller should follow it (conversation.lines[1] already does)
- B* [consistency] → Hi! This is Kiko. May I speak to Riko, please?
    Same as the role-play partner line.
- C [consistency] → Hi! This is Kiko. May I speak to Riko, please?
    L602 taught 'This is ~' (not 'I'm ~') on the phone; the model line (Kiko says 'This is Kiko' in this lesson's dialog) should match

## L611 conversation.rolePlay.turns[0].partner.en  votes=3 OBJ
before: Hi! I'm Kiko. May I speak to Riko, please?
- A* [consistency] → Hi! This is Kiko. May I speak to Riko, please?
    Same as starterEn
- B* [consistency] → Hi! This is Kiko. May I speak to Riko, please?
    Phone self-introduction was taught as This is ~ (L602), and the dialog in this same lesson has Kiko say 'This is Kiko.'
- C [consistency] → Hi! This is Kiko. May I speak to Riko, please?
    Same phone rule as L602 and this lesson's dialog line 'This is Kiko.'

## L611 teacher.segments[0].subtitleJa  votes=3 OBJ
before: リン リン！ みんな、こんにちは！ メッセージの とうへ おかえり。きょうは 5かい。でんわが たくさん なってる！ でも、いない ひとへの でんわも ある。どう する？ いっしょに みてみよう！
- A* [consistency] → リン リン！ みんな、こんにちは！ ことづての とうへ おかえり。きょうは 5かい。でんわが たくさん なってる！ でも、いない ひとへの でんわも ある。どう する？ いっしょに みてみよう！
    Tower of Messages is ことづての とう everywhere else in the world
- B* [consistency] → リン リン！ みんな、こんにちは！ ことづての とうへ おかえり。きょうは 5かい。でんわが たくさん なってる！ でも、いない ひとへの でんわも ある。どう する？ いっしょに みてみよう！
    The Tower of Messages is ことづての とう everywhere else in the world (L601-604).
- C* [consistency] → リン リン！ みんな、こんにちは！ ことづての とうへ おかえり。きょうは 5かい。でんわが たくさん なってる！ でも、いない ひとへの でんわも ある。どう する？ いっしょに みてみよう！
    The Tower of Messages is called ことづての とう everywhere else in this world

## L613 teacher.segments[8].say  votes=2 OBJ
before: Here's the point. After said, words go back in time. Is becomes was. Will becomes would. I'm busy turns into, He said he was busy.
- B* [objective] → Here's the point. After said, words go back in time. Am and is become was. Will becomes would. I'm busy turns into, He said he was busy.
    The example is I'm (am) busy, but the rule given is only 'is becomes was'; the teacherScript and testPoints say am/is → was.
- C [tts] → Here's the point. After said, words go back in time. Is becomes was. Will becomes would. I'm busy, turns into, He said he was busy.
    'I'm busy turns into' is heard as Ms. Emma saying she is busy; a comma marks the quote (update subtitleEn the same way)

## L614 teacher.segments[0].subtitleJa  votes=3 OBJ
before: みんな、こんにちは！ ゆうべの とりの かしゅ、すてき だったね？ きょうは とうの なかで ゲームを するよ。なまえは メッセージ リレー。ならぼう！
- A* [consistency] → みんな、こんにちは！ ゆうべの とりの かしゅ、すてき だったね？ きょうは とうの なかで ゲームを するよ。なまえは でんごん リレー。ならぼう！
    Game is でんごんリレー in the title, scene, and role-play
- B [consistency] → みんな、こんにちは！ ゆうべの とりの かしゅ、すてき だったね？ きょうは とうの なかで ゲームを するよ。なまえは でんごん リレー。ならぼう！
    The game is でんごんリレー in the title, sceneJa and role-play; keep one name.
- C [consistency] → みんな、こんにちは！ ゆうべの とりの かしゅ、すてき だったね？ きょうは とうの なかで ゲームを するよ。なまえは でんごんリレー。ならぼう！
    The game is called でんごんリレー in the title, scene and role-play

## L615 conversation.rolePlay.turns[1].answers[1].en  votes=2 OBJ
before: Your mom called. She said dinner is at six.
- A* [consistency] → Your mom called. She said dinner was at six.
    L613 teaches 'after said, is becomes was' and this review lesson's target is She said the meeting was at four; the model answer should follow the taught pattern
- B [consistency] → Your mom called. She said dinner was at six.
    L613 teaches 'after said, is becomes was' and every other model in L613-615 follows it; this review answer breaks the rule just taught.

## L615 teacher.segments[0].subtitleJa  votes=3 OBJ
before: おはよう、チームの みんな！ しごとの バッジを つけてね。きょうは まる 1にち メッセージセンターで はたらくよ。でんわ、てがみ、メモ。いこう！
- A* [consistency] → おはよう、チームの みんな！ しごとの バッジを つけてね。きょうは まる 1にち でんごんセンターで はたらくよ。でんわ、てがみ、メモ。いこう！
    Message Center is でんごんセンター in the title and in L611-L615
- B [consistency] → おはよう、チームの みんな！ しごとの バッジを つけてね。きょうは まる 1にち でんごんセンターで はたらくよ。でんわ、てがみ、メモ。いこう！
    The Message Center is でんごんセンター in the title, scene, role-play and L611-613.
- C [consistency] → おはよう、チームの みんな！ しごとの バッジを つけてね。きょうは まる 1にち でんごんセンターで はたらくよ。でんわ、てがみ、メモ。いこう！
    The Message Center is でんごんセンター in the title, L611-L612 and this lesson's scene

## L615 teacher.segments[5].subtitleJa  votes=3 OBJ
before: worker。はたらく ひと。きょうは あなたも メッセージセンターで はたらく ひと！ worker！
- A* [consistency] → worker。はたらく ひと。きょうは あなたも でんごんセンターで はたらく ひと！ worker！
    Same as segments[0]
- B [consistency] → worker。はたらく ひと。きょうは あなたも でんごんセンターで はたらく ひと！ worker！
    Same: keep でんごんセンター.
- C [consistency] → worker。はたらく ひと。きょうは あなたも でんごんセンターで はたらく ひと！ worker！
    Same name as everywhere else: でんごんセンター

## L616 quiz-template  votes=3 OBJ
before: 解説: うごきの ことば（pay＝はらう）に ment を つけると「〜する こと」の なまえの ことば。payment（しはらい）。ぼいん ＋ y は y の まま ment を つけるよ。
- A* [quiz] → 解説: うごきの ことば（pay＝はらう）に ment を つけると「〜する こと」の なまえの ことば。payment（しはらい）。a・e・o・u の すぐ あとの y は y の まま ment を つけるよ。
    Grammar jargon ぼいん (母音) must be child words at L601+ (same template in L617/L626 enjoyment).
- B* [quiz] → ay・oy の y は y の まま ment を つけるよ。
    ぼいん (母音) is grammar jargon the brief bans for L601-800; also seen in L617/L626 explanations.
- C* [quiz] → うごきの ことば（pay＝はらう）に ment を つけると「〜する こと」の なまえの ことば。payment（しはらい）。ay・oy の ように y の まえが a・o なら、y の まま ment を つけるよ。
    Phonics explanations (here and L617/L619/L621-L629: ぼいん, しいん) use vowel/consonant jargon that the grade-4 rule says to replace with child words.

## L619 quiz-template  votes=2 OBJ
before: 解説: ようすの ことば（lonely＝さびしい）に ness を つけると「〜さ」の なまえの ことば。loneliness（さびしさ）。しいん ＋ y で おわる ことばは y を i に かえて ness。
- A* [quiz] → 解説: ようすの ことば（lonely＝さびしい）に ness を つけると「〜さ」の なまえの ことば。loneliness（さびしさ）。l や p の あとの y で おわる ことばは y を i に かえて ness。
    Jargon しいん (子音) in child-facing explanation (also happiness item).
- B* [quiz] → happy・lonely の ように おわりの y は i に かえて ness を つけるよ。
    しいん (子音) is banned grammar jargon for 4th graders.

## L621 quiz-template  votes=2 OBJ
before: 解説: can I（〜しても いい？）は「キャナイ」の ように きこえる。n の おと（しいん）で おわる ことばの あとに i（ぼいん）で はじまる ことばが くると、つながって 1つの ことばの ように なるよ。
- A* [quiz] → 解説: can I（〜しても いい？）は「キャナイ」の ように きこえる。n の おとで おわる ことばの あとに i の おとで はじまる ことばが くると、つながって 1つの ことばの ように なるよ。
    Linking-sound template uses しいん/ぼいん jargon; same in L622-L625, L628, L629 linking items.
- B* [quiz] → n の おとで おわる ことばの あとに i で はじまる ことばが くると、つながって 1つの ことばの ように なるよ。
    Linking-sound explanation template uses しいん/ぼいん jargon (L621-625, L628, L629); just drop the parentheses.

## L621 phonics.tipJa  votes=3 OBJ
before: しいんで おわる ことばの あとに ぼいんで はじまる ことばが くると、つながって きこえる。hold on（ホウルドン）・can I（キャナイ）・come in（カミン）。
- A* [level] → d・n・m などの おとで おわる ことばの あとに、a・i・o などの おとで はじまる ことばが くると、つながって きこえる。hold on（ホウルドン）・can I（キャナイ）・come in（カミン）。
    子音/母音 jargon (in kana) must be child words at L601-800.
- B* [level] → ことばの おわりの おとと、つぎの ことばの はじめの あ・い・う・え・お の おとが つながって きこえる。hold on（ホウルドン）・can I（キャナイ）・come in（カミン）。
    しいん/ぼいん (子音/母音) is jargon the brief says to turn into child words.
- C* [ja] → d や n の ような おとで おわる ことばの あとに、a・i・u・e・o の おとで はじまる ことばが くると、つながって きこえる。hold on（ホウルドン）・can I（キャナイ）・come in（カミン）。
    しいん/ぼいん (consonant/vowel) is grammar jargon that the grade-4 rule says to replace with child words.

## L621 teacher.segments[1].say  votes=3 OBJ
before: Today's goal. Write an email in three parts. Start with, Dear Ms. Emma, How are you? Then tell your news. End with, Please write back soon.
- A* [level] → Today's goal. Learn the three parts of an email. Start with, Dear Ms. Emma, How are you? Then tell your news. End with, Please write back soon.
    Writing task for a 4th grader is not allowed; make the goal about knowing/saying the parts.
- B* [level] → Today's goal. Say an email out loud, in three parts. Start with, Dear Ms. Emma, How are you? Then tell your news. End with, Please write back soon.
    Brief: no sentence-writing tasks at L601-800; make the goal a say/tell version (the role-play is already spoken).
- C* [level] → Today's goal. Learn the three parts of an email. Start with, Dear Ms. Emma, How are you? Then tell your news. End with, Please write back soon.
    A grade-4 child should not get writing tasks; the lesson is really learning and saying the three parts.

## L621 teacher.segments[1].subtitleEn  votes=3 OBJ
before: Today's goal. Write an email in three parts. Start with, Dear Ms. Emma, How are you? Then tell your news. End with, Please write back soon.
- A* [level] → Today's goal. Learn the three parts of an email. Start with, Dear Ms. Emma, How are you? Then tell your news. End with, Please write back soon.
    Match say (no writing task).
- B* [level] → Today's goal. Say an email out loud, in three parts. Start with, Dear Ms. Emma, How are you? Then tell your news. End with, Please write back soon.
    Match the say fix (no writing task).
- C* [level] → Today's goal. Learn the three parts of an email. Start with, Dear Ms. Emma, How are you? Then tell your news. End with, Please write back soon.
    Keep subtitle in sync with the say fix.

## L621 teacher.segments[1].subtitleJa  votes=3 OBJ
before: きょうの ゴール。3つの ぶぶんで メールを かこう。はじめは「エマ先生へ おげんきですか？」。つぎに つたえたい こと。さいごは「また おへんじ ください」。
- A* [level] → きょうの ゴール。メールの 3つの ぶぶんを おぼえよう。はじめは「エマ先生へ おげんきですか？」。つぎに つたえたい こと。さいごは「また おへんじ ください」。
    Match say (no writing task).
- B* [level] → きょうの ゴール。3つの ぶぶんで メールを こえに だして いって みよう。はじめは「エマ先生へ おげんきですか？」。つぎに つたえたい こと。さいごは「また おへんじ ください」。
    Match the say fix (no writing task).
- C* [level] → きょうの ゴール。メールの 3つの ぶぶんを おぼえよう。はじめは「エマ先生へ おげんきですか？」。つぎに つたえたい こと。さいごは「また おへんじ ください」。
    Turn the writing task into a learn/say task, matching the say fix.

## L622 teacher.segments[0].say  votes=3 OBJ
before: Ding! Did you hear that? A new email! Ms. Emma wrote back to Kiko. Let's read it together in the tower study.
- A* [objective] → Ding! Did you hear that? A new email! I wrote back to Kiko. Let's check it out in the tower study!
    Ms. Emma is the speaker but refers to herself in third person; also avoid a reading task.
- B* [objective] → Ding! Did you hear that? A new email! I wrote back to Kiko. Let's read it together in the tower study.
    Ms. Emma is the speaker; she talks about herself in the third person (in L623 she says 'her email to me').
- C* [objective] → Ding! Did you hear that? A new email! I wrote back to Kiko. Let's read it together in the tower study.
    Ms. Emma is the speaker, so it is odd for her to call herself "Ms. Emma" in the third person (teacherScript says "Now I'll write back").

## L622 teacher.segments[0].subtitleEn  votes=3 OBJ
before: Ding! Did you hear that? A new email! Ms. Emma wrote back to Kiko. Let's read it together in the tower study.
- A* [objective] → Ding! Did you hear that? A new email! I wrote back to Kiko. Let's check it out in the tower study!
    Match say.
- B* [objective] → Ding! Did you hear that? A new email! I wrote back to Kiko. Let's read it together in the tower study.
    Match the say fix (wrong person).
- C* [objective] → Ding! Did you hear that? A new email! I wrote back to Kiko. Let's read it together in the tower study.
    Keep subtitle in sync with the say fix.

## L622 teacher.segments[0].subtitleJa  votes=3 OBJ
before: ピロン！ きこえた？ あたらしい メールだ！ エマ先生が キコちゃんに へんじを かいたよ。とうの しょさいで いっしょに よもう。
- A* [objective] → ピロン！ きこえた？ あたらしい メールだ！ わたしが キコちゃんに へんじを かいたよ。とうの しょさいで いっしょに みてみよう！
    Match say (speaker is Ms. Emma herself).
- B* [objective] → ピロン！ きこえた？ あたらしい メールだ！ わたしが キコちゃんに へんじを かいたよ。とうの しょさいで いっしょに よもう。
    Match the say fix (wrong person).
- C* [objective] → ピロン！ きこえた？ あたらしい メールだ！ わたしが キコちゃんに へんじを かいたよ。とうの しょさいで いっしょに よもう。
    Speaker is Ms. Emma herself; matches the say fix.

## L623 phonics.tipJa  votes=3 OBJ
before: leave a（リーヴァ）・take a（テイカ）・send it（センディット）・an email（アニーメイル）。a・it・email の ぼいんが まえの ことばと つながる。
- A* [level] → leave a（リーヴァ）・take a（テイカ）・send it（センディット）・an email（アニーメイル）。a・it・email の はじめの おとが まえの ことばと つながる。
    ぼいん jargon.
- B* [level] → leave a（リーヴァ）・take a（テイカ）・send it（センディット）・an email（アニーメイル）。a・it・email の はじめの おとが まえの ことばと つながる。
    ぼいん (母音) is banned jargon for 4th graders.
- C* [ja] → leave a（リーヴァ）・take a（テイカ）・send it（センディット）・an email（アニーメイル）。a・it・email の はじめの おとが まえの ことばと つながる。
    ぼいん (vowel) is jargon that the grade-4 rule says to replace with child words.

## L624 phonics.tipJa  votes=3 OBJ
before: log in（ロギン）・sign in（サイニン）・turn on（ターノン）・turn off（ターノフ）。in・on・off の ぼいんが まえの ことばと つながる。
- A* [level] → log in（ロギン）・sign in（サイニン）・turn on（ターノン）・turn off（ターノフ）。in・on・off の はじめの おとが まえの ことばと つながる。
    ぼいん jargon.
- B* [level] → log in（ロギン）・sign in（サイニン）・turn on（ターノン）・turn off（ターノフ）。in・on・off の はじめの おとが まえの ことばと つながる。
    ぼいん (母音) is banned jargon for 4th graders.
- C* [ja] → log in（ロギン）・sign in（サイニン）・turn on（ターノン）・turn off（ターノフ）。in・on・off の はじめの おとが まえの ことばと つながる。
    ぼいん (vowel) is jargon that the grade-4 rule says to replace with child words.

## L624 teacher.segments[14].say  votes=2 OBJ
before: Repeat after me. Don't share your home address online.
- A* [consistency] → Repeat after me. Don't share your address online.
    Repeat-after-me should match the target expression used in quizzes, dialog and recap.
- C [consistency] → Repeat after me. Don't share your address online.
    The repeat line should match the learning item and quiz ("Don't share your address online.").

## L624 teacher.segments[14].subtitleEn  votes=2 OBJ
before: Repeat after me. Don't share your home address online.
- A* [consistency] → Repeat after me. Don't share your address online.
    Match target expression.
- C [consistency] → Repeat after me. Don't share your address online.
    Keep subtitle in sync with the say fix.

## L625 phonics.tipJa  votes=3 OBJ
before: つながる おとの まとめ: hold on・check it out・take a message・log in。しいん ＋ ぼいんは つなげて いうと しぜんに きこえる。
- A* [level] → つながる おとの まとめ: hold on・check it out・take a message・log in。まえの ことばの さいごの おとと つぎの ことばの はじめの おとを つなげて いうと しぜんに きこえる。
    しいん/ぼいん jargon.
- B* [level] → つながる おとの まとめ: hold on・check it out・take a message・log in。ことばの おわりの おとと つぎの ことばの はじめの おとを つなげて いうと しぜんに きこえる。
    しいん/ぼいん is banned jargon for 4th graders.
- C* [ja] → つながる おとの まとめ: hold on・check it out・take a message・log in。まえの ことばの おわりの おとと つぎの ことばの はじめの おとを つなげて いうと しぜんに きこえる。
    しいん/ぼいん is jargon that the grade-4 rule says to replace with child words.

## L625 teacher.segments[1].say  votes=3 OBJ
before: Today's goal. Write a longer email. Start with, I'm writing to tell you about my trip. Use First, Then, and Also. And ask a question!
- A* [level] → Today's goal. Tell about a trip, like in a longer email. Start with, I'm writing to tell you about my trip. Use First, Then, and Also. And ask a question!
    No writing tasks for 4th graders; make it a tell task.
- B* [level] → Today's goal. Say a longer email out loud. Start with, I'm writing to tell you about my trip. Use First, Then, and Also. And ask a question!
    No sentence-writing tasks for the child; use a say version.
- C* [level] → Today's goal. Tell a longer email message. Start with, I'm writing to tell you about my trip. Use First, Then, and Also. And ask a question!
    A grade-4 child should not get writing tasks; the role-play has the child say the email aloud.

## L625 teacher.segments[1].subtitleEn  votes=3 OBJ
before: Today's goal. Write a longer email. Start with, I'm writing to tell you about my trip. Use First, Then, and Also. And ask a question!
- A* [level] → Today's goal. Tell about a trip, like in a longer email. Start with, I'm writing to tell you about my trip. Use First, Then, and Also. And ask a question!
    Match say.
- B* [level] → Today's goal. Say a longer email out loud. Start with, I'm writing to tell you about my trip. Use First, Then, and Also. And ask a question!
    Match the say fix.
- C* [level] → Today's goal. Tell a longer email message. Start with, I'm writing to tell you about my trip. Use First, Then, and Also. And ask a question!
    Keep subtitle in sync with the say fix.

## L625 teacher.segments[1].subtitleJa  votes=3 OBJ
before: きょうの ゴール。すこし ながい メールを かこう。はじめは「わたしの たびの ことを つたえたくて かいています」。First、Then、Also を つかって、しつもんも しよう！
- A* [level] → きょうの ゴール。すこし ながい メールの ように、たびの ことを つたえよう。はじめは「わたしの たびの ことを つたえたくて かいています」。First、Then、Also を つかって、しつもんも しよう！
    Match say.
- B* [level] → きょうの ゴール。すこし ながい メールを こえに だして いって みよう。はじめは「わたしの たびの ことを つたえたくて かいています」。First、Then、Also を つかって、しつもんも しよう！
    Match the say fix.
- C* [level] → きょうの ゴール。すこし ながい メールの ないようを いって みよう。はじめは「わたしの たびの ことを つたえたくて かいています」。First、Then、Also を つかって、しつもんも しよう！
    Turn the writing task into a say task, matching the say fix.

## L625 school.testPoints[1]  votes=2 OBJ
before: First, / Then, / Also, で 6〜8 ぶんの メールを かける
- A [level] → First, / Then, / Also, で できごとを じゅんばんに いえる
    Writing a 6-8 sentence email is a writing task beyond the grade-4 rule; make it a speaking goal.
- B* [level] → First, / Then, / Also, で できごとを じゅんばんに つたえられる
    Writing a 6-8 sentence email is a sentence-writing task, which is not allowed at L601-800.

## L625 conversation.aiTask.goalJa  votes=2 OBJ
before: とおい くにの ペンパル（ハル）と メールこうかん。I'm writing to tell you about ～. と First, / Then, / Also, で たびや さいきんの ことを つたえて、ハルにも しつもんしよう（ほんとうの なまえ・じゅうしょ・がっこうは いわなくて OK）
- A* [consistency] → ハルが とおい くにの ペンパル レオの やくを するよ。I'm writing to tell you about ～. と First, / Then, / Also, で たびや さいきんの ことを つたえて、レオにも しつもんしよう（ほんとうの なまえ・じゅうしょ・がっこうは いわなくて OK）
    Haru is a tower classmate, not the faraway pen pal; the partner speaks as Leo (mountains, skiing).
- B [consistency] → ハルが とおい くにの ペンパル（レオ）の やくを するよ。I'm writing to tell you about ～. と First, / Then, / Also, で たびや さいきんの ことを つたえて、レオにも しつもんしよう（ほんとうの なまえ・じゅうしょ・がっこうは いわなくて OK）
    Haru is the child's friend in the tower, not a faraway pen pal; the partner plays Leo (lives near the mountains, loves skiing).

## L626 quiz-template  votes=3 OBJ
before: [listen_choose] きこえた ことばの えを えらんでね → *😀 / 😴 / 🤩 / 😲 ／ 解説: 「emoji」は「えもじ」だよ。
- A* [quiz] → Do not make a picture item for 'emoji' (every choice is an emoji), or use non-emoji-like distractors that are not faces.
    All four choices are emojis, so the 'wrong' answers are also correct.
- B* [quiz] → For the word 'emoji', use a picture that is not itself one choice among other emoji faces (e.g. 📱💬), or skip listen_choose for this word.
    Every choice is an emoji, so all four answers are correct for 'emoji'.
- C* [quiz] → Every choice is an emoji, so all four are correct for "emoji". Leave emoji out of listen_choose, or use a non-face picture (e.g. 💬) and keep other face emoji out of the choices.
    The question has four correct answers, so the child cannot pick a single right one.

## L627 quiz-template  votes=3 OBJ
before: [listen_choose] きこえた ことばの えを えらんでね → 😰 / *🙂 / 😲 / 🔥 ／ 解説: 「face」は「かお」だよ。
- A* [quiz] → For 'face', do not use other face emojis (😰 😲) as distractors; use e.g. 🔥 / 📻 / 🌨️.
    😰 and 😲 are also faces, so there are three correct answers.
- B* [quiz] → Do not use face emojis (😰 😲 etc.) as distractors when the answer is 'face', or use a non-face picture for the answer.
    😰 and 😲 are also faces, so three choices are correct for 'face'.
- C* [quiz] → Do not show other face emoji (😰, 😲) as wrong choices when the answer is "face"; use non-face pictures as distractors.
    😰 and 😲 are faces too, so three of the choices are correct for "face".

## L627 conversation.rolePlay.turns[4].answers[0].reply.en  votes=3 OBJ
before: I like video calls because I can see my grandma's smile!
- A* [consistency] → I like email because I can read it again later!
    Partner is Kiko, whose opinion is email; 'grandma's smile / video calls' is Riko's line.
- B* [consistency] → I think email is better for long messages. I can read it again later!
    The partner is Kiko (goalJa), but this is Riko's opinion from the dialog; Kiko chose email.
- C* [consistency] → I think email is better for long messages. I can read it again later!
    The partner is Kiko, but this is Riko's opinion. In this lesson's dialog Kiko prefers email for long messages.

## L627 conversation.rolePlay.turns[4].answers[0].reply.ja  votes=3 OBJ
before: わたしは ビデオつうわが すき。おばあちゃんの えがおが みられる から！
- A* [consistency] → わたしは メールが すき。あとで よみなおせる から！
    Match fixed en (Kiko likes email).
- B* [consistency] → わたしは、ながい メッセージには メールが いいと おもう。あとで よみなおせる から！
    Match the en fix (Kiko's opinion is email).
- C* [consistency] → わたしは ながい メッセージには メールが いいと おもう。あとで よみなおせる から！
    Matches the en fix (Kiko's own opinion).

## L627 conversation.rolePlay.turns[4].answers[1].reply.en  votes=3 OBJ
before: Video calls! I can see my grandma's smile!
- A* [consistency] → Email! I can read it again later!
    Kiko's answer must match her opinion in the dialog (email), not Riko's.
- B* [consistency] → Email! I can read it again later!
    The child asks 'Kiko, what do you like best?'; Kiko liked email in the dialog, not video calls (that was Riko).
- C* [consistency] → Emails! I can read them again later!
    The child asks Kiko by name, but the reply gives Riko's opinion (video calls / grandma's smile).

## L627 conversation.rolePlay.turns[4].answers[1].reply.ja  votes=3 OBJ
before: ビデオつうわ！ おばあちゃんの えがおが みられるの！
- A* [consistency] → メール！ あとで よみなおせるの！
    Match fixed en.
- B* [consistency] → メール！ あとで よみなおせるの！
    Match the en fix.
- C* [consistency] → メール！ あとで よみなおせるの！
    Matches the en fix.

## L628 teacher.segments[1].say  votes=3 OBJ
before: Today's goal. Write a letter to your family. Say where you are, how you feel, and ask Pip kindly. Could you take this letter to my family?
- A* [level] → Today's goal. Tell your family your news, like in a letter. Say where you are, how you feel, and ask Pip kindly. Could you take this letter to my family?
    'Write a letter' is a banned task for 4th graders; make it a say/tell goal.
- B* [level] → Today's goal. Say a letter to your family out loud. Say where you are, how you feel, and ask Pip kindly. Could you take this letter to my family?
    Brief explicitly bans 'write a letter' tasks at L601-800; use a say version.
- C* [level] → Today's goal. Make a letter to your family, out loud. Say where you are, how you feel, and ask Pip kindly. Could you take this letter to my family?
    "Write a letter" is a writing task, which the brief bans for grade 4; the role-play is spoken.

## L628 teacher.segments[1].subtitleEn  votes=3 OBJ
before: Today's goal. Write a letter to your family. Say where you are, how you feel, and ask Pip kindly. Could you take this letter to my family?
- A* [level] → Today's goal. Tell your family your news, like in a letter. Say where you are, how you feel, and ask Pip kindly. Could you take this letter to my family?
    Match say.
- B* [level] → Today's goal. Say a letter to your family out loud. Say where you are, how you feel, and ask Pip kindly. Could you take this letter to my family?
    Match the say fix.
- C* [level] → Today's goal. Make a letter to your family, out loud. Say where you are, how you feel, and ask Pip kindly. Could you take this letter to my family?
    Keep subtitle in sync with the say fix.

## L628 teacher.segments[1].subtitleJa  votes=3 OBJ
before: きょうの ゴール。かぞくに てがみを かこう。いま どこに いるか、どんな きもちか を かいて、ピップに やさしく たのもう。「この てがみを かぞくに とどけて くれる？」
- A* [level] → きょうの ゴール。てがみの ように、かぞくに いまの ようすを つたえよう。いま どこに いるか、どんな きもちか を いって、ピップに やさしく たのもう。「この てがみを かぞくに とどけて くれる？」
    Match say (no writing task).
- B* [level] → きょうの ゴール。かぞくへの てがみを こえに だして いって みよう。いま どこに いるか、どんな きもちか を いって、ピップに やさしく たのもう。「この てがみを かぞくに とどけて くれる？」
    Match the say fix (no writing task).
- C* [level] → きょうの ゴール。かぞくへの てがみを こえに だして つくろう。いま どこに いるか、どんな きもちか を いって、ピップに やさしく たのもう。「この てがみを かぞくに とどけて くれる？」
    Turn the writing task into a say task, matching the say fix.

## L608 teacher.segments[4].subtitleJa  votes=3
before: signal。でんわを そらを とおして はこぶ もの。でんぱが つよいと、よく つながる！ signal！
- A [ja] → signal。そらを とおって でんわを はこぶ もの。でんぱが つよいと、よく つながる！ signal！
    Double を (でんわを そらを) is awkward Japanese
- B [ja] → signal。でんわの こえを そらを とおって はこぶ もの。でんぱが つよいと、よく つながる！ signal！
    でんわを…を とおして はこぶ is an awkward double-を construction; carrying the call's voice through the air is clearer for a child.
- C [ja] → signal。そらを とおって でんわを はこぶ もの。でんぱが つよいと、よく つながる！ signal！
    Two を in a row (でんわを そらを とおして) is awkward Japanese

## L611 teacher.segments[14].subtitleJa  votes=2
before: まねして いってね。「かのじょは いま でかけて います。」
- A [ja] → まねして いってね。「いま でかけて います。」
    かのじょは is translationese; a Japanese speaker drops the pronoun (as segments[1] already does)
- B [ja] → まねして いってね。「いま でかけて います。」
    かのじょは is translationese (and also means 'girlfriend'); a Japanese speaker drops the pronoun on the phone. segment[1] already uses いま でかけて います.

## L611 teacher.segments[20].say  votes=2
before: Great work, message takers! You can say she's out, take a message, and write a four-part note. Next, go and talk with Kiko! See you!
- A [level] → Great work, message takers! You can say she's out, take a message, and remember the four parts of a note. Next, go and talk with Kiko! See you!
    Grade-4 rule: no writing tasks; praise knowing the four parts instead of writing a note
- B [level] → Great work, message takers! You can say she's out, take a message, and remember the four parts of a note. Next, go and talk with Kiko! See you!
    Grade-4 rule: no writing tasks; claiming the child can write a note frames writing as the skill. Knowing the four parts is what was taught.

## L611 teacher.segments[20].subtitleEn  votes=2
before: Great work, message takers! You can say she's out, take a message, and write a four-part note. Next, go and talk with Kiko! See you!
- A [level] → Great work, message takers! You can say she's out, take a message, and remember the four parts of a note. Next, go and talk with Kiko! See you!
    Match the say fix
- B [level] → Great work, message takers! You can say she's out, take a message, and remember the four parts of a note. Next, go and talk with Kiko! See you!
    Match the say fix.

## L611 teacher.segments[20].subtitleJa  votes=2
before: よく できたね、でんごん がかりの みんな！ いない ことを つたえて、でんごんを うけて、4つの パーツの メモが かけるね。このあと キコちゃんと おはなし してね。またね！
- A [level] → よく できたね、でんごん がかりの みんな！ いない ことを つたえて、でんごんを うけて、メモの 4つの パーツも わかるね。このあと キコちゃんと おはなし してね。またね！
    Match the say fix
- B [level] → よく できたね、でんごん がかりの みんな！ いない ことを つたえて、でんごんを うけられるね。メモの 4つの パーツも わかったね。このあと キコちゃんと おはなし してね。またね！
    Match the say fix (no writing claim).

## L613 teacher.segments[1].subtitleJa  votes=2
before: きょうの ゴール。だれかが いった ことを つたえよう。「かれは いそがしいと いっていた。」「かのじょは あとで かけなおすと いっていた。」
- A [ja] → きょうの ゴール。だれかが いった ことを つたえよう。「いそがしいって いってたよ。」「あとで かけなおすって いってたよ。」
    かれは〜と いっていた is stiff translationese; match the natural style of school.expressions ja
- B [ja] → きょうの ゴール。だれかが いった ことを つたえよう。「いそがしいって いってたよ。」「あとで かけなおすって いってたよ。」
    Same: stiff かれ／かのじょ…と いっていた; use the natural spoken form used in the dialog.

## L613 teacher.segments[14].subtitleJa  votes=2
before: まねして いってね。「かれは いそがしいと いっていた。」
- A [consistency] → まねして いってね。「かれは いそがしいって いってたよ。」
    Use the same translation as school.expressions[0].ja
- B [ja] → まねして いってね。「いそがしいって いってたよ。」
    かれは…と いっていた is written translationese; natural child speech (as in the dialog ja) is いそがしいって いってたよ.

## L614 teacher.segments[19].say  votes=2
before: It's B! The bus leaves at nine. No flying bananas today. Great listening!
- A [en] → It's B! The bus leaves at nine. No bananas leaving at night! Great listening!
    The garbled message was 'the bananas leave at night', not flying bananas
- B [objective] → It's B! The bus leaves at nine. No bananas going out at night. Great listening!
    Nobody said the bananas fly; the garbled message was 'the bananas leave at night', so 'flying bananas' confuses the recap.

## L614 teacher.segments[19].subtitleEn  votes=2
before: It's B! The bus leaves at nine. No flying bananas today. Great listening!
- A [en] → It's B! The bus leaves at nine. No bananas leaving at night! Great listening!
    Match the say fix
- B [objective] → It's B! The bus leaves at nine. No bananas going out at night. Great listening!
    Match the say fix.

## L614 teacher.segments[19].subtitleJa  votes=2
before: こたえは B！ バスは 9じに でる。きょうは バナナは とばないよ。よく きけたね！
- A [en] → こたえは B！ バスは 9じに でる。よるに でかける バナナは いないよ。よく きけたね！
    Match the say fix
- B [objective] → こたえは B！ バスは 9じに でる。バナナは よるに でかけないよ。よく きけたね！
    Match the say fix.

## L617 teacher.segments[2].subtitleJa  votes=3
before: bath。おおきな よくそうに あたたかい おゆ。ああ、きもちいい！ bath！
- A [ja] → bath。おおきな おふろに あたたかい おゆ。ああ、きもちいい！ bath！
    よくそう (浴槽) is a stiff adult word for a 4th grader; おふろ is natural.
- B [level] → bath。おおきな ゆぶねに あたたかい おゆ。ああ、きもちいい！ bath！
    よくそう (浴槽) is an adult word a 9-year-old may not know; ゆぶね is the everyday word.
- C [ja] → bath。おおきな おふろに あたたかい おゆ。ああ、きもちいい！ bath！
    よくそう (浴槽) is a stiff adult word; おふろ is what a child would hear.

## L622 conversation.rolePlay.turns[2].partner.en  votes=2
before: Now write your reply! How do you start your email?
- A [level] → Now reply to me! How do you start your email?
    Avoid telling the child to write; the child says the reply.
- C [level] → Now let's make your reply! How do you start your email?
    This tells a grade-4 child to write; the role-play is spoken.

## L622 conversation.rolePlay.turns[2].partner.ja  votes=2
before: じゃあ、おへんじを かいて！ メールは どう はじめる？
- A [level] → じゃあ、おへんじ して！ メールは どう はじめる？
    Match en (no writing task).
- C [level] → じゃあ、おへんじを つくろう！ メールは どう はじめる？
    Matches the en fix (no writing task).

## L626 teacher.segments[9].say  votes=3
before: Word parts review! Dis means not. Dislike. Mis means wrong. Mistake. Pre means before. Preview. Ment makes a noun. Enjoyment.
- A [consistency] → Word parts review! Dis means not. Dislike. Mis means wrong. Mistake. Pre means before. Preview. Ment makes a naming word. Enjoyment.
    L616-618 teach 'naming word'; 'noun' is jargon the child was not given.
- B [level] → Word parts review! Dis means not. Dislike. Mis means wrong. Mistake. Pre means before. Preview. Ment makes a naming word. Enjoyment.
    Earlier lessons say 'naming word'; 'noun' is grammar jargon not taught before.
- C [consistency] → Word parts review! Dis means not. Dislike. Mis means wrong. Mistake. Pre means before. Preview. Ment makes a naming word. Enjoyment.
    Earlier lessons say "naming word"; "noun" is grammar jargon (also in L627/L628 seg 9).

## L626 teacher.segments[9].subtitleEn  votes=2
before: Word parts review! Dis means not. Dislike. Mis means wrong. Mistake. Pre means before. Preview. Ment makes a noun. Enjoyment.
- A [consistency] → Word parts review! Dis means not. Dislike. Mis means wrong. Mistake. Pre means before. Preview. Ment makes a naming word. Enjoyment.
    Match say.
- B [level] → Word parts review! Dis means not. Dislike. Mis means wrong. Mistake. Pre means before. Preview. Ment makes a naming word. Enjoyment.
    Match the say fix.

## L626 school.expressions[2].en  votes=2
before: You can use it when you're surprised.
- B [consistency] → You can use it when you're excited.
    This line explains the same star-eyes emoji that 'means I'm excited'; 'when you're surprised' contradicts it (the role-play says 'when you're excited'). Fix ja/segments[16] to match if changed.
- C [consistency] → You can use it when you're excited.
    Segments 14-16 describe one emoji (it means "I'm excited", has shiny eyes) and then say to use it when surprised, which contradicts itself. The role-play says "when you're excited". A learning-item change, so ja/subtitles would need to follow.

## L627 teacher.segments[9].say  votes=3
before: Word parts review! Tele means far. Telephone. Graph means write. Autograph. Ness makes a noun. Kindness. And linking. Hold on!
- A [consistency] → Word parts review! Tele means far. Telephone. Graph means write. Autograph. Ness makes a naming word. Kindness. And linking. Hold on!
    Use the taught term 'naming word' instead of 'noun'.
- B [level] → Word parts review! Tele means far. Telephone. Graph means write. Autograph. Ness makes a naming word. Kindness. And linking. Hold on!
    'noun' is jargon; earlier lessons say 'naming word'.
- C [consistency] → Word parts review! Tele means far. Telephone. Graph means write. Autograph. Ness makes a naming word. Kindness. And linking. Hold on!
    Use the established child term "naming word" instead of the jargon "noun".

## L627 teacher.segments[9].subtitleEn  votes=2
before: Word parts review! Tele means far. Telephone. Graph means write. Autograph. Ness makes a noun. Kindness. And linking. Hold on!
- A [consistency] → Word parts review! Tele means far. Telephone. Graph means write. Autograph. Ness makes a naming word. Kindness. And linking. Hold on!
    Match say.
- B [level] → Word parts review! Tele means far. Telephone. Graph means write. Autograph. Ness makes a naming word. Kindness. And linking. Hold on!
    Match the say fix.

## L628 teacher.segments[9].say  votes=3
before: Review time! Dis means not. Disagree. Photo means light. Photographer. Ment makes a noun. Excitement. And linking. Check it out!
- A [consistency] → Review time! Dis means not. Disagree. Photo means light. Photographer. Ment makes a naming word. Excitement. And linking. Check it out!
    Use the taught term 'naming word' instead of 'noun'.
- B [level] → Review time! Dis means not. Disagree. Photo means light. Photographer. Ment makes a naming word. Excitement. And linking. Check it out!
    'noun' is jargon; earlier lessons say 'naming word'.
- C [consistency] → Review time! Dis means not. Disagree. Photo means light. Photographer. Ment makes a naming word. Excitement. And linking. Check it out!
    Use the established child term "naming word" instead of the jargon "noun".

## L628 teacher.segments[9].subtitleEn  votes=2
before: Review time! Dis means not. Disagree. Photo means light. Photographer. Ment makes a noun. Excitement. And linking. Check it out!
- A [consistency] → Review time! Dis means not. Disagree. Photo means light. Photographer. Ment makes a naming word. Excitement. And linking. Check it out!
    Match say.
- B [level] → Review time! Dis means not. Disagree. Photo means light. Photographer. Ment makes a naming word. Excitement. And linking. Check it out!
    Match the say fix.

## L601 teacher.segments[9].subtitleJa  votes=1 OBJ
before: ポイント。every day は「なんども なんども」。こたえは I usually で。それから How about you? と きこう。
- B* [ja] → ポイント。every day は「まいにち」。まいにち くりかえす ことに つかうよ。こたえは I usually で。それから How about you? と きこう。
    Glossing every day as なんども なんども teaches a wrong meaning; every day = まいにち (habitual).

## L607 conversation.lines[1].en  votes=1 OBJ
before: (Birimo is talking, but there is no sound.)
- C* [tts] → ...
    A stage direction in a dialog line will be read aloud by Birimo's TTS voice; the scene is silence, so keep the explanation only in the ja line or the scene text

## L612 teacher.segments[7].subtitleJa  votes=1 OBJ
before: リコちゃんは もう ひとつ。「それと、えのぐが できたって つたえて もらえる？」 ビリモ「わかった！ かいておくね。」
- B* [ja] → リコちゃんは もう ひとつ。「それと、えのぐの じゅんびが できたって つたえて もらえる？」 ビリモ「わかった！ かいておくね。」
    えのぐが できた means the paint was made; 'the paint is ready' is えのぐの じゅんびが できた, as in conversation.lines[4].ja.

## L613 teacher.segments[8].subtitleEn  votes=1 OBJ
before: Here's the point. After said, words go back in time. Is becomes was. Will becomes would. I'm busy turns into, He said he was busy.
- B* [objective] → Here's the point. After said, words go back in time. Am and is become was. Will becomes would. I'm busy turns into, He said he was busy.
    Match the say fix.

## L613 teacher.segments[8].subtitleJa  votes=1 OBJ
before: ポイント。said の あとは ことばが すぎた かたちに なる。is は was に。will は would に。「I'm busy」は「He said he was busy.」に なるよ。
- B* [objective] → ポイント。said の あとは ことばが すぎた かたちに なる。am と is は was に。will は would に。「I'm busy」は「He said he was busy.」に なるよ。
    Match the say fix (am → was is the case in the example).

## L613 teacher.segments[19].say  votes=1 OBJ
before: It's B! After said, is becomes was. He said he was busy. Wonderful!
- B* [objective] → It's B! After said, am becomes was. He said he was busy. Wonderful!
    The quiz sentence is 'I am busy', so the change is am → was, not is → was.

## L613 teacher.segments[19].subtitleEn  votes=1 OBJ
before: It's B! After said, is becomes was. He said he was busy. Wonderful!
- B* [objective] → It's B! After said, am becomes was. He said he was busy. Wonderful!
    Match the say fix.

## L613 teacher.segments[19].subtitleJa  votes=1 OBJ
before: こたえは B！ said の あとは is が was に なる。He said he was busy. すばらしい！
- B* [objective] → こたえは B！ said の あとは am が was に なる。He said he was busy. すばらしい！
    Match the say fix.

## L613 teacher.segments[6].subtitleJa  votes=1 OBJ
before: きいてね。ビリモ「エマせんせい！ リコちゃんから でんわが あったよ。えのぐが できたって いってた。」 わたし「おしえて くれて ありがとう。ハルくんは どこ？」
- B* [ja] → きいてね。ビリモ「エマせんせい！ リコちゃんから でんわが あったよ。えのぐの じゅんびが できたって いってた。」 わたし「おしえて くれて ありがとう。ハルくんは どこ？」
    'The paint was ready' = えのぐの じゅんびが できた (as in conversation.lines[2].ja); えのぐが できた means the paint was made.

## L614 conversation.lines[1].en  votes=1 OBJ
before: (whispering) The bus leaves at nine.
- C* [tts] → The bus leaves at nine.
    TTS will read '(whispering)' aloud in Riko's voice; keep the direction only in the ja line

## L624 teacher.segments[14].subtitleJa  votes=1 OBJ
before: まねして いってね。「おうちの ばしょは ネットに のせないでね。」
- A* [consistency] → まねして いってね。「ネットに じゅうしょを のせないでね。」
    Match school.expressions[0].ja.

## L601 teacher.segments[9].say  votes=1
before: Here's the point. Every day means again and again. Answer with I usually. Then ask, How about you?
- C [tts] → Here's the point. Every day means again and again. Answer with, I usually. Then ask, How about you?
    'Answer with I usually.' runs together when voiced; a comma sets off the quoted phrase like 'Then ask, How about you?' (update subtitleEn the same way)

## L602 teacher.segments[8].say  votes=1
before: Here's the point. On the phone, people can't see your face. So don't say, I'm Haru. Say, This is Haru. And May I speak to is a polite way to ask for someone.
- C [tts] → Here's the point. On the phone, people can't see your face. So don't say, I'm Haru. Say, This is Haru. And, May I speak to, is a polite way to ask for someone.
    'And May I speak to is a polite way' is read as one run-on phrase by TTS; commas mark the quoted expression (update subtitleEn the same way)

## L603 teacher.segments[0].say  votes=1
before: Hi, everyone! Kiko has a new job today. She works at the front desk of the tower. Ring, ring! The phone is so busy!
- A [en] → Hi, everyone! Kiko has a new job today. She works at the front desk of the tower. Ring, ring! The phone keeps ringing!
    'The phone is busy' means the line is engaged in US English; a teacher would say 'The phone keeps ringing!'

## L603 teacher.segments[0].subtitleEn  votes=1
before: Hi, everyone! Kiko has a new job today. She works at the front desk of the tower. Ring, ring! The phone is so busy!
- A [en] → Hi, everyone! Kiko has a new job today. She works at the front desk of the tower. Ring, ring! The phone keeps ringing!
    Match the say fix

## L603 teacher.segments[0].subtitleJa  votes=1
before: みんな、やあ！ きょう キコちゃんは あたらしい しごと。とうの うけつけで はたらくよ。リンリン！ でんわが いそがしい！
- A [ja] → みんな、やあ！ きょう キコちゃんは あたらしい しごと。とうの うけつけで はたらくよ。リンリン！ でんわが なりっぱなし！
    でんわが いそがしい is unnatural; match the say fix

## L603 teacher.segments[1].say  votes=1
before: Today's goal. Help a caller. Hold on, please. I'll get her. And ask, Who's calling, please?
- C [tts] → Today's goal. Help a caller. Say, Hold on, please. I'll get her. And ask, Who's calling, please?
    Without 'Say,' it sounds like Ms. Emma herself is telling the child to hold on; matches 'And ask, ...' (update subtitleEn the same way)

## L603 teacher.segments[7].say  votes=1
before: Kiko runs. Riko! Ms. Emma is on the phone! Riko says, Thank you, Kiko. Hello, Ms. Emma. Thank you for waiting.
- C [tts] → Kiko runs and says, Riko! Ms. Emma is on the phone! Riko says, Thank you, Kiko. Hello, Ms. Emma. Thank you for waiting.
    Ms. Emma voicing 'Ms. Emma is on the phone!' with no speaker tag sounds like she is talking about herself; add the speaker like the rest of the segment (update subtitleEn the same way)

## L604 teacher.segments[1].say  votes=1
before: It's a wrong number! Today's goal. Answer kindly. I'm sorry. I think you have the wrong number.
- C [tts] → It's a wrong number! Today's goal. Answer kindly. Say, I'm sorry. I think you have the wrong number.
    Voiced without 'Say,' it sounds like Ms. Emma is apologizing to the child (update subtitleEn the same way)

## L604 teacher.segments[8].say  votes=1
before: Here's the point. I think makes your words soft and kind. One more rule. A stranger asks your name, or where you live? Don't tell. Say, Please wait, and get a grown-up.
- C [tts] → Here's the point. Adding, I think, makes your words soft and kind. One more rule. A stranger asks your name, or where you live? Don't tell. Say, Please wait, and get a grown-up.
    'I think makes your words' is heard as broken grammar when read aloud; mark the quoted phrase (update subtitleEn the same way)

## L604 teacher.segments[19].say  votes=1
before: It's B! I'm sorry and I think make it soft. So polite, like Birimo!
- C [tts] → It's B! The words, I'm sorry, and, I think, make it soft. So polite, like Birimo!
    'I'm sorry and I think make it soft' is heard as Ms. Emma apologizing; set the two phrases off (update subtitleEn the same way)

## L605 teacher.segments[1].say  votes=1
before: Today's goal. Hi, it's Kiko. Are you free on Saturday? Then invite your friend to play.
- C [tts] → Today's goal. Call a friend and say, Hi, it's Kiko. Are you free on Saturday? Then invite your friend to play.
    Ms. Emma's voice saying 'Hi, it's Kiko' with no lead-in sounds like she is Kiko (update subtitleEn the same way)

## L605 teacher.segments[6].say  votes=1
before: Kiko calls Riko. Hi, it's Kiko. Are you free on Saturday? Riko says, Hi, Kiko! Yes, I am. Why? Kiko says, Do you want to go to the park with me? There's a kite show.
- C [tts] → Kiko calls Riko and says, Hi, it's Kiko. Are you free on Saturday? Riko says, Hi, Kiko! Yes, I am. Why? Kiko says, Do you want to go to the park with me? There's a kite show.
    Kiko's first line has no speaker tag, unlike the rest; listeners cannot tell who speaks (update subtitleEn the same way)

## L605 teacher.segments[19].say  votes=1
before: It's A! Hi, it's Kiko sounds friendly. This is Kiko sounds polite. Both are good. So smart!
- C [tts] → It's A! Hi, it's Kiko, sounds friendly. This is Kiko, sounds polite. Both are good. So smart!
    'it's Kiko sounds friendly' / 'This is Kiko sounds polite' run together into odd sentences when voiced; commas give the needed pause (update subtitleEn the same way)

## L607 teacher.segments[1].say  votes=1
before: Today's goal. Help a friend kindly. You're on mute. Click the microphone. Then cheer, Now I can hear you!
- C [tts] → Today's goal. Help a friend kindly. Say, You're on mute. Click the microphone. Then cheer, Now I can hear you!
    Voiced without 'Say,' Ms. Emma seems to be telling the child they are on mute (update subtitleEn the same way)

## L607 teacher.segments[8].say  votes=1
before: Here's the point. Mute is a small problem. Tell your friend kindly. Don't laugh. You're on mute. Can you turn on your camera? Everybody makes mistakes!
- C [tts] → Here's the point. Mute is a small problem. Tell your friend kindly. Don't laugh. Just say, You're on mute. Or ask, Can you turn on your camera? Everybody makes mistakes!
    Right after 'Don't laugh.' the bare 'You're on mute.' sounds like it is said to the child; lead-ins make the model lines clear (update subtitleEn the same way)

## L609 teacher.segments[1].say  votes=1
before: Today's goal. Let me show you my room. Then tell where things are. On the left, there's a big bookshelf.
- C [tts] → Today's goal. Say, Let me show you my room. Then tell where things are. On the left, there's a big bookshelf.
    Voiced alone, 'Let me show you my room' sounds like Ms. Emma is starting to show her own room (update subtitleEn the same way)

## L609 teacher.segments[8].say  votes=1
before: Here's the point. Let me show you starts the tour. Then use left, right and next to. A real room or a dream room is fine. Keep your home's location secret.
- C [tts] → Here's the point. Start the tour with, Let me show you. Then use left, right and next to. A real room or a dream room is fine. Keep your home's location secret.
    'Let me show you starts the tour' is a garden-path sentence when heard; put the phrase at the end (update subtitleEn the same way)

## L610 conversation.rolePlay.turns[1].answers[0].en  votes=1
before: Really? It's nine in the morning here.
- A [en] → It's nine in the morning here. It's bright!
    Answering the question 'What time is it there?' with 'Really?' is unnatural; Really? already fits turns[3] and turns[4]

## L610 conversation.rolePlay.turns[1].answers[0].ja  votes=1
before: ほんと？ こっちは あさの 9じ だよ。
- A [en] → こっちは あさの 9じ だよ。あかるいよ！
    Match the en fix

## L610 conversation.rolePlay.turns[1].partner.en  votes=1
before: What time is it there?
- B [consistency] → Yes, it's night here! What time is it there?
    The child's answer starts with 'Really?', which reacts to surprising news, not to a plain question; giving the night fact right before makes Really? natural (target expression kept).

## L610 conversation.rolePlay.turns[1].partner.ja  votes=1
before: そっちは なんじ？
- B [consistency] → うん、こっちは よる だよ！ そっちは なんじ？
    Match the en fix.

## L610 teacher.segments[3].subtitleJa  votes=1
before: country。じぶんの はたを もつ おおきな くに。せかいには くにが たくさん ある。country！
- B [ja] → country。じぶんの はたが ある ところ。せかいには くにが たくさん ある。country！
    Defining country as おおきな くに is circular (country = くに) and says 'big', which the English 'a big land' implies but Japanese makes sound like only big countries count.

## L611 teacher.segments[7].say  votes=1
before: Kiko says, Yes, please. The bird show starts at five. Haru writes a note. Five o'clock, top floor. Sure. I'll tell her.
- C [tts] → Kiko says, Yes, please. The bird show starts at five. Haru writes a note and says, Five o'clock, top floor. Sure. I'll tell her.
    Haru's line has no speaker tag, so when voiced it sounds like narration by Ms. Emma (update subtitleEn the same way)

## L612 teacher.segments[14].subtitleJa  votes=1
before: まねして いってね。「おりかえし でんわするように かのじょに つたえて もらえますか？」
- B [ja] → まねして いってね。「おりかえし でんわするよう つたえて もらえますか？」
    かのじょに is stiff translationese; match school.expressions[0].ja, which the quiz uses.

## L612 teacher.segments[1].subtitleJa  votes=1
before: きょうの ゴール。ていねいに たのもう。「かのじょに おりかえし でんわするように つたえて もらえますか？」 こたえは「いいですよ。つたえておきます。」
- B [ja] → きょうの ゴール。ていねいに たのもう。「おりかえし でんわするよう つたえて もらえますか？」 こたえは「いいですよ。つたえておきます。」
    Same: drop the translationese かのじょに and match the expression's ja.

## L612 teacher.segments[6].say  votes=1
before: Listen. Riko calls Ms. Emma. That's me! Birimo answers. Sorry, she's out right now. Riko says, Could you tell her to call me back? Birimo says, No problem. I'll tell her.
- C [tts] → Listen. Riko calls Ms. Emma. That's me! Birimo answers, Sorry, she's out right now. Riko says, Could you tell her to call me back? Birimo says, No problem. I'll tell her.
    Right after 'That's me!', a separate 'Sorry, she's out right now.' sounds like Ms. Emma speaking; joining it to 'Birimo answers,' makes it Birimo's line (update subtitleEn the same way)

## L612 teacher.segments[8].say  votes=1
before: Here's the point. Could you is soft and polite. Tell her to, plus an action. Tell him, plus news. Could you tell him the party is at six?
- C [tts] → Here's the point. Could you, sounds soft and polite. Tell her to, plus an action. Tell him, plus news. Could you tell him the party is at six?
    'Could you is soft and polite' is heard as broken grammar; a comma marks the phrase (update subtitleEn the same way)

## L612 teacher.segments[9].say  votes=1
before: Word parts! Phone means sound or voice. P H says f. Microphone makes small sounds big. Headphones, sound on your head. Smartphone. Xylophone, a wooden sound. Ding, ding!
- C [tts] → Word parts! Phone means sound or voice. P and H make the f sound in fish. Microphone makes small sounds big. Headphones, sound on your head. Smartphone. Xylophone, a wooden sound. Ding, ding!
    'P H says f.' alone: TTS reads the bare f as a letter name or skips it; a key word makes the sound clear (update subtitleEn the same way)

## L612 teacher.segments[12].subtitleJa  votes=1
before: もっきんを たたいて。ディン ドン ディン！ つぎは わたしを ゆびさして「おりかえし でんわしてね！」
- C [ja] → もっきんを たたいて。ディン ドン ディン！ つぎは わたしを ゆびさして「おりかえし でんわしてね！」と いって。
    The sentence breaks off after the quote; EN is 'point to me and say, Call me back!'

## L613 teacher.segments[9].say  votes=1
before: Word parts! Graph means write or draw. P H says f. Photograph, drawing with light. Autograph, writing your own name. Paragraph, a group of sentences. Graphic, pictures and charts.
- C [tts] → Word parts! Graph means write or draw. P and H make the f sound in fish. Photograph, drawing with light. Autograph, writing your own name. Paragraph, a group of sentences. Graphic, pictures and charts.
    Same as L612: a bare 'f' is misread by TTS; use a key word (update subtitleEn the same way)

## L615 teacher.segments[3].say  votes=1
before: Envelope. A paper bag for a letter. Fold the letter, put it in, close it. Envelope!
- A [en] → Envelope. A paper holder for a letter. Fold the letter, put it in, close it. Envelope!
    A US teacher would not call an envelope a 'paper bag' (that means a grocery/lunch bag)

## L615 teacher.segments[3].subtitleEn  votes=1
before: Envelope. A paper bag for a letter. Fold the letter, put it in, close it. Envelope!
- A [en] → Envelope. A paper holder for a letter. Fold the letter, put it in, close it. Envelope!
    Match the say fix

## L615 teacher.segments[1].say  votes=1
before: Today's goal. Give a message. Here's a message for you. Ms. Emma called. She said the meeting was at four.
- C [tts] → Today's goal. Give a message. Say, Here's a message for you. Ms. Emma called. She said the meeting was at four.
    Ms. Emma voicing 'Ms. Emma called' with no lead-in is confusing; 'Say,' marks it as the child's model line (update subtitleEn the same way)

## L615 teacher.segments[8].say  votes=1
before: Here's the point. You learned it all. Can I take a message? Could you tell her? Someone called. She said. Messages connect people!
- C [tts] → Here's the point. You learned it all. Can I take a message? Could you tell her...? Someone called. She said... Messages connect people!
    'Could you tell her?' and 'She said.' read as complete but meaningless sentences; trailing dots give the open, unfinished intonation of a pattern (update subtitleEn the same way)

## L616 conversation.rolePlay.turns[2].answers[1].reply.ja  votes=1
before: まんがを よんで いたよ！ やくそく する！
- B [ja] → まんがを よんで いたよ！ ほんとうだってば！
    'I promise!' as insistence is not 'やくそく する' in Japanese; a child would say ほんとうだってば.

## L618 tpr[1].ja  votes=1
before: ゆきの ひとひらを つかまえて。
- B [ja] → ゆきを ひとつぶ つかまえて。
    ひとひら is literary; children say ゆきを ひとつぶ.

## L618 teacher.segments[9].say  votes=1
before: Word parts! Add n e s s to a describing word. Kind, kindness. Sad, sadness. Dark, darkness. Bright, brightness. Two S's at the end!
- C [tts] → Word parts! Add n e s s to a describing word. Kind, kindness. Sad, sadness. Dark, darkness. Bright, brightness. Two s letters at the end!
    TTS can misread "S's" (as "S S" or "esses" with a strange break); "two s letters" is read clearly.

## L619 teacher.segments[4].subtitleJa  votes=1
before: burn。あつすぎて、ながすぎた。たべものが くろく なる。たいへん！ burn！
- B [ja] → burn。あつい ところに ながく おきすぎると、たべものが くろく なる。たいへん！ burn！
    'あつすぎて、ながすぎた' is a word-for-word translation and does not make sense in Japanese.

## L620 school.expressions[0].ja  votes=1
before: ビリモは よんでいた。キコは えを かいていた。
- B [ja] → ビリモは ほんを よんでいた。キコは えを かいていた。
    'よんでいた' with no object sounds cut off in Japanese; English 'was reading' needs no object, Japanese does.

## L620 teacher.segments[8].say  votes=1
before: Captain Pip says, Sorry! My babies were so hungry. It's OK, Pip. Mystery solved! Let's bake a new pie for everyone, and for the birds, too.
- C [tts] → Captain Pip says, Sorry! My babies were so hungry. We say, It's OK, Pip. Mystery solved! Let's bake a new pie for everyone, and for the birds, too.
    When read aloud there is no cue that the quote has ended, so "It's OK, Pip" sounds like Pip talking to himself; "We say," marks the change of speaker.

## L620 teacher.segments[8].subtitleEn  votes=1
before: Captain Pip says, Sorry! My babies were so hungry. It's OK, Pip. Mystery solved! Let's bake a new pie for everyone, and for the birds, too.
- C [tts] → Captain Pip says, Sorry! My babies were so hungry. We say, It's OK, Pip. Mystery solved! Let's bake a new pie for everyone, and for the birds, too.
    Keep subtitle in sync with the say fix.

## L621 conversation.aiTask.goalJa  votes=1
before: ハルと、メールの はじめかたの れんしゅう。Dear ～, How are you? で はじめて、きょう つたえたい ことを 1つ いって、Please write back soon. で おわろう（ほんとうの なまえ・じゅうしょは かかなくて OK）
- A [consistency] → ハルと、メールの はじめかたの れんしゅう。Dear ～, How are you? で はじめて、きょう つたえたい ことを 1つ いって、Please write back soon. で おわろう（ほんとうの なまえ・じゅうしょは いわなくて OK）
    It is a speaking task; the safety note should say いわなくて like other lessons.

## L621 teacher.segments[8].say  votes=1
before: Birimo says, At the end, write Please write back soon! So, three parts. Hello at the top. News in the middle. Goodbye at the end!
- C [tts] → Birimo says, At the end, write, Please write back soon! So, three parts. Hello at the top. News in the middle. Goodbye at the end!
    Without a comma, TTS runs "write Please write" together; the pause marks where the quoted phrase starts.

## L621 teacher.segments[18].say  votes=1
before: Quiz time! Where does Please write back soon go? A, at the top. B, at the end. Think!
- C [tts] → Quiz time! Where does the line, Please write back soon, go? A, at the top. B, at the end. Think!
    Read aloud flat, "Where does Please write back soon go" is hard to follow; framing the phrase with pauses makes the question clear.

## L622 teacher.segments[8].say  votes=1
before: Here's the point. A good reply has three steps. Say thanks. Say something nice, like That sounds like fun! Then ask a question back.
- C [tts] → Here's the point. A good reply has three steps. Say thanks. Say something nice, like, That sounds like fun! Then ask a question back.
    Spoken without a pause, "like That sounds like fun" blurs together (like ... like); a comma separates the example.

## L622 teacher.segments[9].say  votes=1
before: Sound time! Little it loves to link. Check it out. Check-it-out! Pick it up. Pick-it-up! Think about it. Think-about-it!
- C [tts] → Sound time! The little word it loves to link. Check it out. Check-it-out! Pick it up. Pick-it-up! Think about it. Think-about-it!
    Heard aloud, "Little it loves to link" does not sound like it is about the word "it"; "the little word it" is clear.

## L624 teacher.segments[9].say  votes=1
before: Sound time! Computer words link, too. Log in. Log-in! Sign in. Sign-in! Turn on. Tur-non! Turn off. Tur-noff!
- C [tts] → Sound time! Computer words link, too. Log in. Log-in! Sign in. Sign-in! Turn on. Turnon! Turn off. Turnoff!
    TTS is likely to misread the made-up spellings "Tur-non" and "Tur-noff" (as "tur" plus "non"/"noff"); the solid forms are read as one linked sound.

## L625 conversation.lines[2].en  votes=1
before: He said he lived near the mountains. He loves skiing.
- A [en] → He says he lives near the mountains. He loves skiing.
    Backshifted 'said he lived' next to present 'loves' is confusing for kids and untaught; a US child says 'He says he lives'.

## L625 teacher.segments[6].say  votes=1
before: Let's listen. Haru says, I got an email from my pen pal, Leo! He said he lived near the mountains. He loves skiing.
- A [en] → Let's listen. Haru says, I got an email from my pen pal, Leo! He says he lives near the mountains. He loves skiing.
    Same tense fix as conversation.lines[2].

## L625 teacher.segments[6].subtitleEn  votes=1
before: Let's listen. Haru says, I got an email from my pen pal, Leo! He said he lived near the mountains. He loves skiing.
- A [en] → Let's listen. Haru says, I got an email from my pen pal, Leo! He says he lives near the mountains. He loves skiing.
    Match say.

## L625 conversation.rolePlay.turns[1].partner.en  votes=1
before: Tell me more! What did you do last weekend?
- A [en] → What did you do last weekend?
    The previous reply already ends with 'Tell me more!', so the partner repeats it back to back.

## L625 conversation.rolePlay.turns[1].partner.ja  votes=1
before: もっと おしえて！ せんしゅうまつは なにを したの？
- A [en] → せんしゅうまつは なにを したの？
    Match en.

## L626 teacher.segments[5].subtitleJa  votes=1
before: surprised。おっ！ くるって しらなかった。わあ！ surprised！
- B [ja] → surprised。おっ！ おもって いなかった ことが おきた。わあ！ surprised！
    'くるって しらなかった' is a literal translation of 'didn't know it was coming' and is unclear in Japanese.

## L626 teacher.segments[11].say  votes=1
before: Let's move! Make a surprised face. Oh! Now, make a sleepy face. Yaaawn.
- C [tts] → Let's move! Make a surprised face. Oh! Now, make a sleepy face. Yawn!
    TTS may read the stretched spelling "Yaaawn" oddly; "Yawn!" is read naturally.

## L628 teacher.segments[0].say  votes=1
before: Good morning, everyone! We are at the very top of the tower. Look! Captain Pip, our tower bird, is here. Coo! Let's write letters home.
- A [level] → Good morning, everyone! We are at the very top of the tower. Look! Captain Pip, our tower bird, is here. Coo! Let's send letters home.
    Avoid framing the lesson as a writing task.

## L628 teacher.segments[0].subtitleEn  votes=1
before: Good morning, everyone! We are at the very top of the tower. Look! Captain Pip, our tower bird, is here. Coo! Let's write letters home.
- A [level] → Good morning, everyone! We are at the very top of the tower. Look! Captain Pip, our tower bird, is here. Coo! Let's send letters home.
    Match say.

## L628 teacher.segments[0].subtitleJa  votes=1
before: みんな、おはよう！ いま とうの いちばん てっぺんに いるよ。みて！ とうの とり、キャプテン・ピップが きたよ。クルック！ おうちに てがみを かこう。
- A [level] → みんな、おはよう！ いま とうの いちばん てっぺんに いるよ。みて！ とうの とり、キャプテン・ピップが きたよ。クルック！ おうちに てがみを おくろう。
    Match say.

## L629 teacher.segments[0].subtitleJa  votes=1
before: こんにちは、とうの なかまたち！ ことづての とうで すごす じかんも もうすぐ おわり だよ。さよならの けんがくを しよう。1かいずつ！
- A [ja] → こんにちは、とうの なかまたち！ ことづての とうで すごす じかんも もうすぐ おわり だよ。さよならの けんがくを しよう。フロアを ひとつずつ！
    1かいずつ reads as 'one time each' (1回) rather than 'floor by floor'.

## L629 teacher.segments[1].say  votes=1
before: Today's goal. Remember the whole world. Phone talk, like May I speak to Captain Pip, please? And memories, like We were sleeping when the snow started.
- C [tts] → Today's goal. Look back at World 21. Phone talk, like, May I speak to Captain Pip, please? And memories, like, We were sleeping when the snow started.
    Heard aloud, "Remember the whole world" sounds like the whole planet; the added commas give pauses before the quoted examples.

## L629 teacher.segments[1].subtitleEn  votes=1
before: Today's goal. Remember the whole world. Phone talk, like May I speak to Captain Pip, please? And memories, like We were sleeping when the snow started.
- C [tts] → Today's goal. Look back at World 21. Phone talk, like, May I speak to Captain Pip, please? And memories, like, We were sleeping when the snow started.
    Keep subtitle in sync with the say fix.

## L630 conversation.lines[2].ja  votes=1
before: はい、はっきり！ばんぐみの ことを きいた とき、なにを していましたか？
- B [ja] → はい、はっきり きこえます！ばんぐみの ことを きいた とき、なにを していましたか？
    'はい、はっきり！' is cut off in Japanese; the role-play translates 'loud and clear' as はっきり きこえます.

## L630 teacher.segments[7].subtitleJa  votes=1
before: ハルくん「はい、はっきり！ ばんぐみの ことを きいた とき、なにを していましたか？」 ビリモ「バナナを たべてたよ！」
- B [ja] → ハルくん「はい、はっきり きこえます！ ばんぐみの ことを きいた とき、なにを していましたか？」 ビリモ「バナナを たべてたよ！」
    Same cut-off phrase; match the role-play wording.
