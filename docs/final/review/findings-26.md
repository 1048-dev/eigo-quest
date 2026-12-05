# world 26: 指摘 178（欄 120・2人 いじょう 54・objective 49）

## L762 teacher.segments[2].say  votes=2 OBJ
before: Suddenly. Very fast, with no warning. I'm walking, walking… boom! Suddenly!
- A [en] → Suddenly. All at once, with no warning. I'm walking, walking… boom! Suddenly!
    'Suddenly' means unexpectedly, not 'very fast'; a US teacher would define it as 'all at once' / 'when you don't expect it'.
- B* [objective] → Suddenly. All at once, with no warning. I'm walking, walking… boom! Suddenly!
    'Very fast' defines quickly, not suddenly; children may confuse the two words

## L762 teacher.segments[2].subtitleEn  votes=2 OBJ
before: Suddenly. Very fast, with no warning. I'm walking, walking… boom! Suddenly!
- A [en] → Suddenly. All at once, with no warning. I'm walking, walking… boom! Suddenly!
    Keep subtitle identical to the corrected say.
- B* [objective] → Suddenly. All at once, with no warning. I'm walking, walking… boom! Suddenly!
    Match the fixed say

## L762 teacher.segments[2].subtitleJa  votes=2 OBJ
before: suddenly。すごく はやく、いきなり。あるいて、あるいて… ドーン！ suddenly！
- A [ja] → suddenly。きゅうに、いきなり。あるいて、あるいて… ドーン！ suddenly！
    すごく はやく (very fast) is not the meaning of suddenly; きゅうに matches 'all at once'.
- B* [objective] → suddenly。きゅうに、いきなり。あるいて、あるいて… ドーン！ suddenly！
    すごく はやく means 'very fast', not 'suddenly' (vocab: とつぜん)

## L763 teacher.segments[10].subtitleJa  votes=2 OBJ
before: コンマは みじかい ひとやすみ。てん みっつは ながい ひとやすみ。あなたの ばん！「ドアが… しまってる！」と ことり。「よかった、かぎが あるよ」と ことり。
- A* [objective] → コンマは みじかい ひとやすみ。てん みっつは ながい ひとやすみ。あなたの ばん！「ドアに… かぎが かかってる！」と ことり。「よかった、かぎが あるよ」と ことり。
    'locked' is かぎが かかってる (as in L764 vocab), not しまってる (closed); the next line 'I have a key' only makes sense if it is locked.
- B* [objective] → コンマは みじかい ひとやすみ。てん みっつは ながい ひとやすみ。あなたの ばん！「ドアに… かぎが かかってる！」と ことり。「よかった、かぎが あるよ」と ことり。
    locked = かぎが かかって いる (vocab in L764), not しまってる (= closed); the next line about the key only makes sense if the door is locked

## L765 teacher.segments[9].subtitleJa  votes=2 OBJ
before: おとの じかん！ しるしの ふりかえり。「たすけて！」と おひめさま。つよい きもち！「げきを かこう」と リコちゃん。みじかい ひとやすみ。「ドアが… しまってる！」 ながい ひとやすみ！
- A* [objective] → おとの じかん！ しるしの ふりかえり。「たすけて！」と おひめさま。つよい きもち！「げきを かこう」と リコちゃん。みじかい ひとやすみ。「ドアに… かぎが かかってる！」 ながい ひとやすみ！
    'locked' = かぎが かかってる, not しまってる (closed); same mismatch as L763.
- B* [objective] → おとの じかん！ しるしの ふりかえり。「たすけて！」と おひめさま。つよい きもち！「げきを かこう」と リコちゃん。みじかい ひとやすみ。「ドアに… かぎが かかってる！」 ながい ひとやすみ！
    locked = かぎが かかって いる, not しまってる (closed); keep it the same as L764 vocab

## L765 conversation.rolePlay.turns[1].answers[1].en  votes=2 OBJ
before: At the beginning, a dragon took a music box from the village.
- A* [consistency] → At the beginning, a dragon took a music box from the town.
    The story (L762 script, this lesson's outline) says the dragon took 'the town's music box'; 'village' contradicts it.
- C [consistency] → At the beginning, a dragon took the music box from the town.
    The story everywhere else says it was the town's music box (L762 and L765 outlines), not a village's. The ja (むらから → まちから) and the reply 'The poor village!' / むらの ひと should change to town / まちの ひと too.

## L767 quiz-template  votes=2 OBJ
before: MONDAY を つよく いうと、「monday の ところが だいじ・ほかと ちがう」と つたわる。
- A* [quiz] → MONDAY を つよく いうと、「Monday の ところが だいじ・ほかと ちがう」と つたわる。
    The template lowercases the stressed word, so the day name shows up as 'monday'. Proper nouns (Monday, Riko) must keep their capital letter.
- B* [quiz] → MONDAY を つよく いうと、「Monday の ところが だいじ・ほかと ちがう」と つたわる。
    The phonics_sound explanation template lowercases the stressed word; proper nouns (Monday, Riko, I) must keep their capital letter, so the help text teaches a wrong spelling. Lowercase only common words.

## L771 teacher.segments[7].say  votes=3 OBJ
before: Birimo asks, What else do we need? My dragon wings! Kiko says, I can sew the cape. I'll use red cloth. Else means other things. What else? Tell me more!
- A* [objective] → Birimo says, What about my dragon wings? Kiko says, I can sew the cape. I'll use red cloth. What else do we need? Else means other things. What else? Tell me more!
    This doesn't match the dialog. Birimo's line is 'What about my dragon wings?', and he never says 'What else do we need?'. The target phrase stays in, said by Ms. Emma.
- B* [objective] → Birimo asks, What about my dragon wings? Kiko says, I can sew the cape. I'll use red cloth. To ask for more things, say, What else do we need? Else means other things.
    Misquote: in conversation.lines[3] Birimo says 'What about my dragon wings?', not 'What else do we need?'. Quote him correctly, then teach the target separately.
- C* [consistency] → Birimo asks, What about my dragon wings? Kiko says, I can sew the cape. I'll use red cloth. What else do we need? Else means other things. Tell me more!
    In conversation.lines[3] Birimo says 'What about my dragon wings?', not 'What else do we need?'; the narration puts words in his mouth and the self-answer 'My dragon wings!' sounds odd aloud. Update subtitleJa/En to match.

## L771 teacher.segments[7].subtitleEn  votes=2 OBJ
before: Birimo asks, What else do we need? My dragon wings! Kiko says, I can sew the cape. I'll use red cloth. Else means other things. What else? Tell me more!
- A* [objective] → Birimo says, What about my dragon wings? Kiko says, I can sew the cape. I'll use red cloth. What else do we need? Else means other things. What else? Tell me more!
    Same change as say.
- B* [objective] → Birimo asks, What about my dragon wings? Kiko says, I can sew the cape. I'll use red cloth. To ask for more things, say, What else do we need? Else means other things.
    Match the say fix (correct quote of the dialog).

## L771 teacher.segments[7].subtitleJa  votes=2 OBJ
before: ビリモ「ほかに なにが いる？ ぼくの ドラゴンの はね！」 キコちゃん「わたし、マントを ぬえるよ。あかい ぬのを つかうね。」 else は「ほかの もの」。What else？ は「もっと おしえて！」だよ。
- A* [objective] → ビリモ「ぼくの ドラゴンの はねは？」 キコちゃん「わたし、マントを ぬえるよ。あかい ぬのを つかうね。」 ほかに なにが いる？ else は「ほかの もの」。What else？ は「もっと おしえて！」だよ。
    Matches conversation.lines[3].ja (Birimo: ぼくの ドラゴンの はねは？).
- B* [objective] → ビリモ「ぼくの ドラゴンの はねは？」 キコちゃん「わたし、マントを ぬえるよ。あかい ぬのを つかうね。」 ほかに いる ものを きく ときは What else do we need?。else は「ほかの もの」だよ。
    Match the say fix; the dialog line is ぼくの ドラゴンの はねは？.

## L774 conversation.aiTask.goalJa  votes=2 OBJ
before: げきの まんなかを みのがした リコに、おはなしを すぎた ことの いいかたで つたえよう（The princess opened the gate. など）
- A* [objective] → リコが ルルの やくを するよ。げきの まんなかを みのがした ルルに、おはなしを すぎた ことの いいかたで つたえよう（The princess opened the gate. など）
    This breaks the story: Riko plays the princess in this very show (lines[1], lines[3]), so she can't have missed the middle. Use the 'Let's pretend I'm Lulu' pattern from L767. Lulu is in the audience.
- B* [objective] → リコが ルルの やくを するよ。げきの まんなかを みのがした ルルに、おはなしを すぎた ことの いいかたで つたえよう（The princess opened the gate. など）
    Broken logic: Riko played the princess in this very show (lines, segments 6-7), so she cannot have missed the middle. Use the established 'Let's pretend I'm …' pattern (L767: Lulu).

## L774 conversation.aiTask.starterEn  votes=2 OBJ
before: I saw the start of the play. A princess and a knight climbed a tall tower. Then I had to leave!
- A* [objective] → Let's pretend I'm Lulu. I saw the start of the play. A princess and a knight climbed a tall tower. Then I had to leave!
    Riko starred in the play, so she can't be the one who left. She plays Lulu instead.
- B* [objective] → Let's pretend I'm Lulu. I saw the start of the play. A princess and a knight climbed a tall tower. Then I had to leave!
    Riko was on stage as the princess; she must be playing an audience member who left.

## L774 conversation.rolePlay.turns[0].partner.en  votes=2 OBJ
before: I saw the start of the play. A princess and a knight climbed a tall tower. Then I had to leave!
- A* [objective] → Let's pretend I'm Lulu. I saw the start of the play. A princess and a knight climbed a tall tower. Then I had to leave!
    Same fix as starterEn.
- B* [objective] → Let's pretend I'm Lulu. I saw the start of the play. A princess and a knight climbed a tall tower. Then I had to leave!
    Same as starterEn: Riko (the princess) cannot have missed the play.

## L774 conversation.rolePlay.turns[0].partner.ja  votes=2 OBJ
before: げきの はじめは みたの。おひめさまと きしが たかい とうに のぼったの。そこで でなくちゃ いけなくて！
- A* [objective] → わたしが ルルって ことに しよう。げきの はじめは みたの。おひめさまと きしが たかい とうに のぼったの。そこで でなくちゃ いけなくて！
    Same fix as starterEn.
- B* [objective] → わたしが ルルって ことに しよう。げきの はじめは みたの。おひめさまと きしが たかい とうに のぼったの。そこで でなくちゃ いけなくて！
    Match the en fix.

## L774 teacher.segments[6].subtitleJa  votes=2 OBJ
before: ハルくんは ナレーター。「ある ひ、おひめさまと きしが たかい とうに のぼりました。」 リコちゃんが ノック。「ドアが しまってる！」 キコちゃんが とんで くる。「かぎを みつけたよ！」 リコちゃん「おひめさまは もんを あけました。じゆうだ！」
- A* [objective] → ハルくんは ナレーター。「ある ひ、おひめさまと きしが たかい とうに のぼりました。」 つぎに どう なったの？ あかりが きえたんだ！ リコちゃんが ノック。「ドアが しまってる！」 キコちゃんが とんで くる。「かぎを みつけたよ！」 リコちゃん「おひめさまは もんを あけました。じゆうだ！」
    Same change as say.
- B* [objective] → ハルくんは ナレーター。「ある ひ、おひめさまと きしが たかい とうに のぼりました。」 リコちゃんが ノック。「ドアに かぎが かかってる！」 キコちゃんが とんで くる。「かぎを みつけたよ！」 リコちゃん「おひめさまは もんを あけました。じゆうだ！」
    Same meaning fix: locked = かぎが かかってる.

## L774 teacher.segments[7].say  votes=3 OBJ
before: What happened next? The lights went out! Birimo the dragon says, Please stay. I was so lonely. In the end, they played music together. A happy ending!
- A* [objective] → What happened next? Birimo the dragon says, Please stay. I was so lonely. In the end, they played music together. A happy ending!
    The lights going out after the princess is free breaks the story order. That line moves to segment 6.
- B* [objective] → What happened next? The dragon came! Birimo the dragon says, Please stay. I was so lonely. In the end, they played music together. A happy ending!
    Story order: segment 6 already ended with the gate opening; in the story the lights went out before the key was found (teacherScript, role-play). 'What happened next? The lights went out!' after the escape breaks the plot.
- C* [objective] → What happened next? Birimo the dragon says, Please stay. I was so lonely. In the end, they played music together. A happy ending!
    Seg 6 already ends with the gate opening; in the play (teacherScript) the lights go out BEFORE the key/gate, so 'next, the lights went out' breaks the story order. The target line is still practiced in seg 14. Update subtitleJa/En to match.

## L774 teacher.segments[7].subtitleEn  votes=2 OBJ
before: What happened next? The lights went out! Birimo the dragon says, Please stay. I was so lonely. In the end, they played music together. A happy ending!
- A* [objective] → What happened next? Birimo the dragon says, Please stay. I was so lonely. In the end, they played music together. A happy ending!
    Same change as say.
- B* [objective] → What happened next? The dragon came! Birimo the dragon says, Please stay. I was so lonely. In the end, they played music together. A happy ending!
    Match the say fix (story order).

## L774 teacher.segments[7].subtitleJa  votes=2 OBJ
before: つぎに どう なったの？ あかりが きえたんだ！ ドラゴンの ビリモ「いかないで。ずっと さびしかったんだ。」 さいごに、みんなで いっしょに おんがくを ならしました。ハッピーエンド！
- A* [objective] → つぎに どう なったの？ ドラゴンの ビリモ「いかないで。ずっと さびしかったんだ。」 さいごに、みんなで いっしょに おんがくを ならしました。ハッピーエンド！
    Same change as say.
- B* [objective] → つぎに どう なったの？ ドラゴンが きたんだ！ ドラゴンの ビリモ「いかないで。ずっと さびしかったんだ。」 さいごに、みんなで いっしょに おんがくを ならしました。ハッピーエンド！
    Match the say fix (story order).

## L776 quiz-template  votes=2 OBJ
before: -ed の excited は「（ひとが）わくわく して いる」きもち。excite は e で おわるので、d だけ つける（exciteed では ない）。
- A* [quiz] → -ed の excited は「（ひとが）わくわく して いる」きもち。excite は e で おわるので、d だけ つける（excitted でも exciteed でも ない）。
    The explanation rules out 'exciteed', but the wrong choice the child actually saw is 'excitted'. The 解説 should name the shown distractor.
- B* [quiz] → -ed の excited は「（ひとが）わくわく して いる」きもち。excite は e で おわるので、d だけ つける（excitted や exciteed では ない）。
    The wrong choice shown is 'excitted', but the help explains 'exciteed', which is not a choice. The help must cover the distractor shown (or change the distractor to exciteed).

## L777 teacher.segments[1].say  votes=2 OBJ
before: Today's goal. Write a script. First the name, then the line. Narrator: One day, a fox found a magic hat. Fox: Look at my new hat!
- A* [level] → Today's goal. Make a script. First the name, then the line. Narrator: One day, a fox found a magic hat. Fox: Look at my new hat!
    Grade-4 rule: no writing tasks for the child; use make/say versions. The app can't check writing.
- B [level] → Today's goal. Make a script. First the name, then the line. Narrator: One day, a fox found a magic hat. Fox: Look at my new hat!
    L777 is a 4th grader: no writing tasks ('write a script', 8-10 lines). The app can't check writing; make it a spoken 'make a script' task.

## L777 teacher.segments[1].subtitleEn  votes=2 OBJ
before: Today's goal. Write a script. First the name, then the line. Narrator: One day, a fox found a magic hat. Fox: Look at my new hat!
- A* [level] → Today's goal. Make a script. First the name, then the line. Narrator: One day, a fox found a magic hat. Fox: Look at my new hat!
    Same change as say.
- B [level] → Today's goal. Make a script. First the name, then the line. Narrator: One day, a fox found a magic hat. Fox: Look at my new hat!
    Match the say fix.

## L777 teacher.segments[1].subtitleJa  votes=2 OBJ
before: きょうの ゴール。だいほんを かこう。まず なまえ、それから セリフ。ナレーター：ある ひ、キツネが まほうの ぼうしを みつけました。キツネ：「みて、ぼくの あたらしい ぼうし！」
- A* [level] → きょうの ゴール。だいほんを つくろう。まず なまえ、それから セリフ。ナレーター：ある ひ、キツネが まほうの ぼうしを みつけました。キツネ：「みて、ぼくの あたらしい ぼうし！」
    Same change as say: no writing task for a 4th grader.
- B [level] → きょうの ゴール。だいほんを つくろう。まず なまえ、それから セリフ。ナレーター：ある ひ、キツネが まほうの ぼうしを みつけました。キツネ：「みて、ぼくの あたらしい ぼうし！」
    Match the say fix (つくろう, not かこう).

## L777 teacher.segments[19].say  votes=3 OBJ
before: Super writing! You can write a narrator's line and a character's line. Try eight to ten lines at home. Next, go and talk with Haru! See you!
- A* [level] → Super job! You can make a narrator's line and a character's line. Try making eight to ten lines at home. Next, go and talk with Haru! See you!
    Writing 8-10 lines at home is a long writing task, which the grade-4 rule doesn't allow.
- B [level] → Super job! You can make a narrator's line and a character's line. Try telling your story to your family at home. Next, go and talk with Haru! See you!
    Homework to write 8-10 lines is a long writing task for a 4th grader; give a say/tell version.
- C* [level] → Super writing! You can write a narrator's line and a character's line. At home, make up eight to ten lines and act them out! Next, go and talk with Haru! See you!
    L777 is a 4th grader: long writing homework the app cannot check goes against the grade rule; turn it into a make-up-and-say task. Update subtitleJa ('おうちで 8〜10 ぎょう かいて みてね') to match.

## L777 teacher.segments[19].subtitleEn  votes=2 OBJ
before: Super writing! You can write a narrator's line and a character's line. Try eight to ten lines at home. Next, go and talk with Haru! See you!
- A* [level] → Super job! You can make a narrator's line and a character's line. Try making eight to ten lines at home. Next, go and talk with Haru! See you!
    Same change as say.
- B [level] → Super job! You can make a narrator's line and a character's line. Try telling your story to your family at home. Next, go and talk with Haru! See you!
    Match the say fix.

## L777 teacher.segments[19].subtitleJa  votes=2 OBJ
before: すばらしい かきかた！ ナレーターの セリフと とうじょうじんぶつの セリフが かけるね。おうちで 8〜10 ぎょう かいて みてね。このあと ハルくんと おはなし してね！ バイバイ！
- A* [level] → すばらしい！ ナレーターの セリフと とうじょうじんぶつの セリフが つくれるね。おうちで 8〜10 ぎょう つくって みてね。このあと ハルくんと おはなし してね！ バイバイ！
    Same change as say.
- B [level] → すばらしい！ ナレーターの セリフと とうじょうじんぶつの セリフが つくれるね。おうちの ひとに じぶんの おはなしを きかせて みてね。このあと ハルくんと おはなし してね！ バイバイ！
    Match the say fix.

## L777 conversation.aiTask.goalJa  votes=2 OBJ
before: ハルと いっしょに みじかい だいほんを つくろう。Narrator: One day, ～. と とうじょうじんぶつの セリフを かこう
- A* [level] → ハルと いっしょに みじかい だいほんを つくろう。Narrator: One day, ～. と とうじょうじんぶつの セリフを かんがえて いって みよう
    The AI talk is spoken. Asking a 4th grader to write lines is a writing task.
- B [level] → ハルと いっしょに みじかい だいほんを つくろう。Narrator: One day, ～. と とうじょうじんぶつの セリフを かんがえて いって みよう
    The AI task is spoken; asking a 4th grader to write lines is a writing task the app can't check.

## L777 conversation.rolePlay.turns[3].partner.en  votes=2 OBJ
before: What does the fox say first? Write the name, then the line.
- A* [level] → What does the fox say first? Say the name, then the line.
    The child answers out loud, so 'write' doesn't match what happens and breaks the no-writing rule.
- B [level] → What does the fox say first? Say the name, then the line.
    In the role-play the child says the line; 'write' is a writing task for a 4th grader.

## L777 conversation.rolePlay.turns[3].partner.ja  votes=2 OBJ
before: キツネは さいしょに なんて いう？ なまえを かいて、それから セリフを かいてね。
- A* [level] → キツネは さいしょに なんて いう？ なまえを いって、それから セリフを いってね。
    Same change as en.
- B [level] → キツネは さいしょに なんて いう？ なまえを いって、それから セリフを いってね。
    Match the en fix.

## L777 conversation.rolePlay.turns[4].partner.en  votes=2 OBJ
before: Now write the next character's line!
- A* [level] → Now make the next character's line!
    The child says the answer, so this should not be a writing task.
- B [level] → Now make the next character's line!
    Spoken, not written (grade 4).

## L777 conversation.rolePlay.turns[4].partner.ja  votes=2 OBJ
before: こんどは つぎの とうじょうじんぶつの セリフを かいて！
- A* [level] → こんどは つぎの とうじょうじんぶつの セリフを かんがえて！
    Same change as en.
- B [level] → こんどは つぎの とうじょうじんぶつの セリフを かんがえて！
    Match the en fix.

## L777 conversation.rolePlay.closing.en  votes=2 OBJ
before: Let's read our script out loud!
- A* [level] → Let's act out our script!
    Reading sentences aloud is not allowed at grade 4. Acting it out fits the theater world.
- B [level] → Let's act out our script!
    Reading a script aloud is a sentence-reading task, not allowed until grade 5 (L801+); acting it out keeps the idea.

## L777 conversation.rolePlay.closing.ja  votes=2 OBJ
before: だいほんを こえに だして よもう！
- A* [level] → だいほんを えんじて みよう！
    Same change as en.
- B [level] → だいほんを えんじて みよう！
    Match the en fix.

## L780 teacher.segments[8].say  votes=3 OBJ
before: World 26 sound review! Voice up! I did it! I N G is the thing. The show is exciting. E D is how I feel. I'm surprised! A comma is a short pause. Good idea, said Ms. Emma.
- A* [en] → World 26 sound review! Voice up! I did it! I N G is the thing that makes you feel it. The show is exciting. E D is how I feel. I'm surprised! A comma is a short pause. Good idea, said Ms. Emma.
    'I N G is the thing.' is a cut-off sentence with no meaning. Use the full rule as in L777/L779.
- B [en] → World 26 sound review! Voice up! I did it! I N G is for the thing that makes you feel that way. The show is exciting. E D is how I feel. I'm surprised! A comma is a short pause. Good idea, said Ms. Emma.
    'I N G is the thing.' is a cut-off, meaningless explanation; finish it as in the earlier reviews.
- C [consistency] → World 26 sound review! Voice up! I did it! I N G is the thing that makes you feel it. The show is exciting. E D is how I feel. I'm surprised! A comma is a short pause. Good idea, said Ms. Emma.
    'I N G is the thing.' is the mnemonic cut short and sounds meaningless aloud; L777 and L779 say the full 'is the thing that makes you feel it'. Update subtitleEn to match.

## L780 teacher.segments[8].subtitleEn  votes=2 OBJ
before: World 26 sound review! Voice up! I did it! I N G is the thing. The show is exciting. E D is how I feel. I'm surprised! A comma is a short pause. Good idea, said Ms. Emma.
- A* [en] → World 26 sound review! Voice up! I did it! I N G is the thing that makes you feel it. The show is exciting. E D is how I feel. I'm surprised! A comma is a short pause. Good idea, said Ms. Emma.
    Same change as say.
- B [en] → World 26 sound review! Voice up! I did it! I N G is for the thing that makes you feel that way. The show is exciting. E D is how I feel. I'm surprised! A comma is a short pause. Good idea, said Ms. Emma.
    Match the say fix.

## L763 conversation.lines[5].ja  votes=2
before: すてき！ まず じけん。それから うまい ぐあいに たすけ。いい おはなしね。
- B [ja] → すてき！ まず じけん。それから うんよく たすけが くる。いい おはなしね。
    うまい ぐあいに たすけ is awkward; luckily is taught as うんよく / よかった ことに
- C [ja] → すてき！ まず じけん。それから、よかった ことに たすけが くる。いい おはなしね。
    'うまい ぐあいに たすけ' is stiff and unnatural; also use the same よかった ことに as the rest of the lesson for 'luckily'.

## L766 conversation.rolePlay.turns[2].answers[0].ja  votes=2
before: この セリフを いって みて。「わたしは じゆう！」
- A [consistency] → この セリフを いって みて。「じゆうだ！」
    The same target expression is translated 「じゆうだ！」 everywhere else (expressions, segments, quiz).
- B [consistency] → この セリフを いって みて。「じゆうだ！」
    Target expression Try this line: "I'm free!" is translated 「じゆうだ！」 everywhere else in the lesson (school.expressions, segments, quiz); keep the same Japanese for the same target line.

## L769 teacher.segments[1].say  votes=2
before: Today's goal. Read stage directions and move. Walk to the center. Then, look up. Enter from the left, and exit to the right.
- A [level] → Today's goal. Follow stage directions and move. Walk to the center. Then, look up. Enter from the left, and exit to the right.
    Grade-4 rule: no sentence-reading tasks. The child really listens and moves, so 'follow' fits the activity and keeps the scene.
- B [level] → Today's goal. Follow stage directions and move. Walk to the center. Then, look up. Enter from the left, and exit to the right.
    L769 is a 4th grader: no sentence-reading tasks. The child follows directions they hear (Mr. Hoot reads them in the AI task), so make the goal 'follow' instead of 'read'.

## L769 teacher.segments[1].subtitleEn  votes=2
before: Today's goal. Read stage directions and move. Walk to the center. Then, look up. Enter from the left, and exit to the right.
- A [level] → Today's goal. Follow stage directions and move. Walk to the center. Then, look up. Enter from the left, and exit to the right.
    Same change as say.
- B [level] → Today's goal. Follow stage directions and move. Walk to the center. Then, look up. Enter from the left, and exit to the right.
    Match the say fix (no sentence-reading task for a 4th grader).

## L769 teacher.segments[1].subtitleJa  votes=2
before: きょうの ゴール。ト書きを よんで うごこう。「まんなかまで あるいて。それから、うえを みて。」「ひだりから でて きて、みぎへ さがって。」
- A [level] → きょうの ゴール。ト書きの とおりに うごこう。「まんなかまで あるいて。それから、うえを みて。」「ひだりから でて きて、みぎへ さがって。」
    Matches the 'follow' change, so there is no reading task.
- B [level] → きょうの ゴール。ト書きの とおりに うごこう。「まんなかまで あるいて。それから、うえを みて。」「ひだりから でて きて、みぎへ さがって。」
    Match the say fix (follow, not read).

## L769 teacher.segments[20].say  votes=2
before: What great actors! You can read stage directions and move. You can enter from the left and exit to the right. And you can ask, What does it say here? Next, go and talk with Haru! See you!
- A [level] → What great actors! You can follow stage directions. You can enter from the left and exit to the right. And you can ask, What does it say here? Next, go and talk with Haru! See you!
    The wrap-up should match the goal: following, not reading, for grade 4.
- B [level] → What great actors! You can follow stage directions and move. You can enter from the left and exit to the right. And you can ask, What does it say here? Next, go and talk with Haru! See you!
    Same as segment 1: a 4th grader is not given a sentence-reading task; 'follow' keeps the lesson.

## L769 teacher.segments[20].subtitleEn  votes=2
before: What great actors! You can read stage directions and move. You can enter from the left and exit to the right. And you can ask, What does it say here? Next, go and talk with Haru! See you!
- A [level] → What great actors! You can follow stage directions. You can enter from the left and exit to the right. And you can ask, What does it say here? Next, go and talk with Haru! See you!
    Same change as say.
- B [level] → What great actors! You can follow stage directions and move. You can enter from the left and exit to the right. And you can ask, What does it say here? Next, go and talk with Haru! See you!
    Match the say fix.

## L769 teacher.segments[20].subtitleJa  votes=2
before: すてきな やくしゃたち！ ト書きを よんで うごけるね。ひだりから でて、みぎへ さがれるね。「ここには なんて かいて ある？」と きけるね。このあと ハルくんと おはなし してね！ またね！
- A [level] → すてきな やくしゃたち！ ト書きの とおりに うごけるね。ひだりから でて、みぎへ さがれるね。「ここには なんて かいて ある？」と きけるね。このあと ハルくんと おはなし してね！ またね！
    Same change as say.
- B [level] → すてきな やくしゃたち！ ト書きの とおりに うごけるね。ひだりから でて、みぎへ さがれるね。「ここには なんて かいて ある？」と きけるね。このあと ハルくんと おはなし してね！ またね！
    Match the say fix.

## L770 teacher.segments[10].subtitleJa  votes=2
before: こんどは しるし。「だれだ？」と ドラゴンが きいた。はてなは なかに 入れる。「あ… ありがとう」と ドラゴン。ながい ひとやすみ。あなたの ばん！
- A [ja] → こんどは しるし。「だれだ？」と ドラゴンが きいた。はてなは なかに 入れる。「あ… ありがとう」と ドラゴン。… で ながく まを とるよ。あなたの ばん！
    'ひとやすみ' means taking a rest, not a pause in speech. The lesson elsewhere says '… で まを とる'.
- B [ja] → こんどは しるし。「だれだ？」と ドラゴンが きいた。はてなは なかに 入れる。「あ… ありがとう」と ドラゴン。… で ながく まを とるよ。あなたの ばん！
    'A long pause' as ながい ひとやすみ sounds like a rest break. The tipJa already uses … で まを とって; use the same idea so the child connects … with a pause.

## L770 conversation.rolePlay.turns[0].answers[0].ja  votes=2
before: わたしだよ、ともだちの！
- B [ja] → わたしだよ、あなたの ともだちだよ！
    わたしだよ、ともだちの！ is a broken word order a child would not say. Match the target translation (〜、きみの/あなたの ともだちだよ！).
- C [ja] → わたしだよ、あなたの ともだちだよ！
    'ともだちの！' is a dangling, unnatural phrase and drops 'your'; the lesson's own ja is 'ぼくだよ、きみの ともだちだよ！'. Same fix for turns[3].answers[0].ja and turns[4] replies.

## L771 conversation.lines[2].ja  votes=2
before: それと けんも。だんボールで つくって いい？
- A [ja] → それと けんも。ダンボールで つくって いい？
    The usual spelling is ダンボール, and the role-play reply in this lesson already uses ダンボール.
- B [consistency] → それと けんも。ダンボールで つくって いい？
    だんボール (mixed script) vs ダンボール in the role-play; the usual kana spelling is ダンボール.

## L771 teacher.segments[6].subtitleJa  votes=2
before: みて！ キコちゃんが クリスタルの かんむりを もって いるよ。リコちゃん「きれい！ あとは きしの マントが いるね。」 ハルくん「それと けんも。だんボールで つくって いい？」
- A [ja] → みて！ キコちゃんが クリスタルの かんむりを もって いるよ。リコちゃん「きれい！ あとは きしの マントが いるね。」 ハルくん「それと けんも。ダンボールで つくって いい？」
    Uses the same spelling, ダンボール.
- B [consistency] → みて！ キコちゃんが クリスタルの かんむりを もって いるよ。リコちゃん「きれい！ あとは きしの マントが いるね。」 ハルくん「それと けんも。ダンボールで つくって いい？」
    Same spelling fix (ダンボール).

## L773 vocab[0].ja  votes=2
before: うん
- A [quiz] → うん（ラッキー）
    A bare 'うん' reads as 'yeah'. In the meaning quiz the child sees 'luck ＝ うん', which is confusing without a hint.
- B [quiz] → うん（ラッキー）
    A bare うん reads as 'yes' to a child; in the meaning quiz the choice うん is confusing. Add a cue.

## L777 conversation.rolePlay.turns[3].answers[0].ja  votes=2
before: キツネ「わたしの あたらしい ぼうしを みて！」
- A [consistency] → キツネ「みて、ぼくの あたらしい ぼうし！」
    The fox is 'he' (reply: He's so proud!) and uses ぼく everywhere else (expressions[1].ja, segments). Use the same translation as the target expression.
- B [consistency] → キツネ「みて、ぼくの あたらしい ぼうし！」
    The target line Fox: "Look at my new hat!" is 「みて、ぼくの あたらしい ぼうし！」 everywhere else, and the reply calls the fox 'He'. Keep the same translation.

## L777 conversation.rolePlay.turns[3].answers[1].ja  votes=2
before: キツネ「こんにちは！ わたしの ぼうし、すき？」
- A [consistency] → キツネ「こんにちは！ ぼくの ぼうし、すき？」
    The fox is male and uses ぼく elsewhere in the lesson.
- B [consistency] → キツネ「こんにちは！ ぼくの ぼうし、すき？」
    The fox is ぼく (he) elsewhere in the lesson and in the reply.

## L777 teacher.segments[9].subtitleJa  votes=2
before: ing は きもちに させる もの。The story is interesting! そして p を ぱっと。Pink paper props pop on the purple stage！
- A [ja] → ing は ひとを その きもちに させる もの。The story is interesting! そして p を ぱっと。Pink paper props pop on the purple stage！
    'きもちに させる もの' is broken Japanese. The quiz 解説 wording is 'ひとを そういう きもちに させる'.
- B [ja] → ing は、その きもちに させる ものや ことに つかうよ。The story is interesting! そして p を ぱっと。Pink paper props pop on the purple stage！
    ing は きもちに させる もの is unclear to a child (ing is not a thing). Say that -ing is used for the thing that causes the feeling.

## L779 teacher.segments[8].subtitleJa  votes=2
before: おとの ふりかえり！ こえを あげて、きもちを こめて。Thank you so much! The show was amazing。ing は きもちに させる もの。びっくりマークは なかに いれるよ。"We're free!" shouted the friends。
- A [ja] → おとの ふりかえり！ こえを あげて、きもちを こめて。Thank you so much! The show was amazing。ing は ひとを その きもちに させる もの。びっくりマークは なかに いれるよ。"We're free!" shouted the friends。
    Same broken phrase 'きもちに させる もの' as in L777.
- B [ja] → おとの ふりかえり！ こえを あげて、きもちを こめて。Thank you so much! The show was amazing。ing は、その きもちに させる ものや ことに つかうよ。びっくりマークは なかに いれるよ。"We're free!" shouted the friends。
    Same unclear Japanese as L777 (ing は … もの).

## L779 conversation.rolePlay.turns[4].partner.ja  votes=2
before: フートさんが、やまの むこうに いずみの むらが あるって。いって みたい？
- A [consistency] → フートさんが、やまの むこうに いずみの さとが あるって。いって みたい？
    'Village of Springs' is いずみの さと in conversation.lines[3], segment 7 and L780.
- B [consistency] → フートさんが、やまの むこうに いずみの さとが あるって。いって みたい？
    Village of Springs is いずみの さと in lines[3], segments[7] and L780 (the next world's name); keep the same name.

## L780 conversation.rolePlay.turns[4].partner.ja  votes=2
before: きいて！ げきじょうも いってる。プレイ、プレイ、プレイ！ こだまは どう なった？
- A [consistency] → きいて！ げきじょうも いってる。げき、げき、げき！ こだまは どう なった？
    The same echo is translated げき… げき… げき！ in conversation.lines[2].ja and segment 6. 'プレイ' does not mean 'a play' to a Japanese child.
- B [consistency] → きいて！ げきじょうも いってる。げき… げき… げき！ こだまは どう なった？
    The same echo is げき… げき… げき！ in lines[2] and segments[6]; katakana プレイ also suggests a 'play/game' meaning.

## L780 conversation.rolePlay.closing.ja  votes=2
before: やくを もどそう！ ぼくは ビリモに もどるよ。なんて わくわく する ショー！ きみを ほこらしく おもうよ！
- A [ja] → やくを もどそう！ ぼくは ビリモに もどるよ。なんて わくわく する ショー！ ほんとうに よく がんばったね！
    'きみを ほこらしく おもう' is stiff translationese for 'I'm so proud of you'. A Japanese teacher or friend would say 'よく がんばったね'.
- B [ja] → やくを もどそう！ ぼくは ビリモに もどるよ。なんて わくわく する ショー！ ほんとうに よく がんばったね！
    きみを ほこらしく おもうよ is stiff translationese for 'I'm so proud of you'; a Japanese child or teacher would say よく がんばったね.

## L755 teacher.segments[8].say  votes=1 OBJ
before: Here's the point. One person? Add s. Riko plays. Haru plays. And the knight is a great role. Haru smiles. I'll be the best knight ever!
- B* [objective] → Here's the point. Talking about one friend? Add s. Riko plays. Haru plays. And the knight is a great role. Haru smiles. I'll be the best knight ever!
    'One person → add s' is wrong as a rule: I is one person too, and Kiko says 'I play the little bird' in this same lesson. Limit it to talking about someone else

## L755 teacher.segments[8].subtitleEn  votes=1 OBJ
before: Here's the point. One person? Add s. Riko plays. Haru plays. And the knight is a great role. Haru smiles. I'll be the best knight ever!
- B* [objective] → Here's the point. Talking about one friend? Add s. Riko plays. Haru plays. And the knight is a great role. Haru smiles. I'll be the best knight ever!
    Keep the subtitle matching the fixed say (I play has no s)

## L755 teacher.segments[8].subtitleJa  votes=1 OBJ
before: ポイント。ひとり なら s を つける。Riko plays、Haru plays。それに きしも すてきな やく。ハルくんが にっこり。「さいこうの きしに なるよ！」
- B* [objective] → ポイント。ともだち ひとりの ことを いう ときは s を つける。Riko plays、Haru plays。それに きしも すてきな やく。ハルくんが にっこり。「さいこうの きしに なるよ！」
    ひとり なら s overgeneralizes; with I there is no s (I play the little bird in the same lesson)

## L755 teacher.segments[19].say  votes=1 OBJ
before: It's B! Haru plays the knight. One person, add s. Congratulations, you got it!
- B* [objective] → It's B! Haru plays the knight. One friend, add s. Congratulations, you got it!
    Same overgeneralized rule (I is one person but takes no s)

## L755 teacher.segments[19].subtitleEn  votes=1 OBJ
before: It's B! Haru plays the knight. One person, add s. Congratulations, you got it!
- B* [objective] → It's B! Haru plays the knight. One friend, add s. Congratulations, you got it!
    Match the fixed say

## L755 teacher.segments[19].subtitleJa  votes=1 OBJ
before: こたえは B！ Haru plays the knight。ひとり なら s を つける。おめでとう、せいかい！
- B* [objective] → こたえは B！ Haru plays the knight。ともだち ひとりの ことなら s を つける。おめでとう、せいかい！
    Same overgeneralized rule; the child would wrongly produce 'I plays'

## L757 conversation.rolePlay.turns[4].answers[1].en  votes=1 OBJ
before: I like the tower scene!
- A* [consistency] → I like the forest scene!
    Mr. Hoot's old play (read this lesson) has a dark forest, not a tower; the tower only appears in the friends' new play from L761-762. The reply 'a little scary' fits the dark forest.

## L757 conversation.rolePlay.turns[4].answers[1].ja  votes=1 OBJ
before: とうの ばめんが すき！
- A* [consistency] → もりの ばめんが すき！
    Match the EN fix: the old play has a dark forest scene, the tower belongs to the later new play.

## L765 conversation.rolePlay.turns[1].answers[1].ja  votes=1 OBJ
before: はじめに、ドラゴンが むらから オルゴールを とりました。
- A* [consistency] → はじめに、ドラゴンが まちから オルゴールを とりました。
    Town, not village, to match the story.

## L765 conversation.rolePlay.turns[1].answers[1].reply.en  votes=1 OBJ
before: Oh no! The poor village!
- A* [consistency] → Oh no! The poor town!
    Town, not village, to match the story.

## L765 conversation.rolePlay.turns[1].answers[1].reply.ja  votes=1 OBJ
before: たいへん！ むらの ひとが かわいそう！
- A* [consistency] → たいへん！ まちの ひとが かわいそう！
    Town, not village, to match the story.

## L774 teacher.segments[6].say  votes=1 OBJ
before: Haru is the narrator. One day, a princess and a knight climbed a tall tower. Riko knocks. The door is locked! Kiko flies in. I found the key! Riko says, The princess opened the gate. I'm free!
- A* [objective] → Haru is the narrator. One day, a princess and a knight climbed a tall tower. What happened next? The lights went out! Riko knocks. The door is locked! Kiko flies in. I found the key! Riko says, The princess opened the gate. I'm free!
    The story order is wrong. In the play the lights go out BEFORE the locked door, the key and the gate (teacherScript program). Segment 7 puts it after 'I'm free!', so move it here.

## L774 teacher.segments[6].subtitleEn  votes=1 OBJ
before: Haru is the narrator. One day, a princess and a knight climbed a tall tower. Riko knocks. The door is locked! Kiko flies in. I found the key! Riko says, The princess opened the gate. I'm free!
- A* [objective] → Haru is the narrator. One day, a princess and a knight climbed a tall tower. What happened next? The lights went out! Riko knocks. The door is locked! Kiko flies in. I found the key! Riko says, The princess opened the gate. I'm free!
    Same change as say.

## L774 conversation.lines[1].ja  votes=1 OBJ
before: ドアが しまってる！ だれか いますか？
- B* [objective] → ドアに かぎが かかってる！ だれか いますか？
    'The door is locked' is かぎが かかってる; しまってる means only 'closed'. The role-play already says ドアに かぎが かかって いた.

## L777 conversation.lines[2].en  votes=1 OBJ
before: A fox and a rabbit. The fox says, 'Look at my new hat!'
- A* [en] → A fox and a rabbit. The fox says, "Look at my new hat!"
    American English uses double quotation marks for a quote that isn't nested. This world is teaching quotation marks, so the model line should be correct.

## L753 teacher.segments[19].subtitleJa  votes=1
before: こたえは B！ Oh no… I forgot my lines. やさしくて かなしい こえ。だいじょうぶ、ビリモ。みんなで たすけるよ！ よく できたね！
- B [ja] → こたえは B！ Oh no… I forgot my lines. しずかで かなしい こえ。だいじょうぶ、ビリモ。みんなで たすけるよ！ よく できたね！
    'soft' voice here means quiet; やさしくて reads as 'kind', which does not fit a sad voice (the quiz answer is ↘ ひくく しずかに)

## L754 conversation.lines[3].ja  votes=1
before: ぼくは けんの たたかいが とくい。でも ほえる ことも できるよ。ガオー！
- B [ja] → ぼくは けんで たたかうのが とくい。でも ほえる ことも できるよ。ガオー！
    けんの たたかいが とくい is stiff translationese; the target pattern good at ~ing maps naturally to ～するのが とくい

## L757 teacher.segments[10].say  votes=1
before: Interest is easy. Just add. Interested ends with id. Interested, interesting. Your turn! Excited. Exciting. Interested. Interesting.
- C [tts] → Interest is easy. Just add. Listen to the end. Interes-ted. Interested, interesting. Your turn! Excited. Exciting. Interested. Interesting.
    TTS will read the bare 'id' as 'I.D.' or the word 'id', not the /ɪd/ ending; let the child hear the ending in the word itself (subtitleEn should match).

## L757 teacher.segments[10].subtitleEn  votes=1
before: Interest is easy. Just add. Interested ends with id. Interested, interesting. Your turn! Excited. Exciting. Interested. Interesting.
- C [tts] → Interest is easy. Just add. Listen to the end. Interes-ted. Interested, interesting. Your turn! Excited. Exciting. Interested. Interesting.
    Keep subtitleEn identical to the fixed say.

## L758 school.expressions[2].ja  votes=1
before: おきゃくさんは びっくり かんしん するよ。
- B [ja] → おきゃくさんは「すごい！」って おどろくよ。
    びっくり かんしん する is not natural Japanese; a child would say 「すごい！」って おどろく for amazed

## L758 conversation.lines[4].ja  votes=1
before: うたと ダンス！ おきゃくさんは びっくり かんしん するわね。
- B [ja] → うたと ダンス！ おきゃくさんは「すごい！」って おどろくわね。
    Same unnatural びっくり かんしん; keep it the same as the expression

## L758 teacher.segments[8].subtitleJa  votes=1
before: わたしは「うたと ダンス！ おきゃくさんは びっくり かんしん するわ。」 audience は みて いる ひとたちの こと。ポイント。How about の あとは ing。How about adding a song?
- B [ja] → わたしは「うたと ダンス！ おきゃくさんは『すごい！』って おどろくわ。」 audience は みて いる ひとたちの こと。ポイント。How about の あとは ing。How about adding a song?
    Same unnatural びっくり かんしん

## L758 teacher.segments[16].subtitleJa  votes=1
before: 「おきゃくさんは びっくり かんしん するよ。」
- B [ja] → 「おきゃくさんは『すごい！』って おどろくよ。」
    Same unnatural びっくり かんしん; match the expression

## L758 teacher.segments[0].say  votes=1
before: Yawn... Oh! Hello, everyone! Sorry. The king in our play talks and talks and talks. Zzz. Let's fix it today!
- C [tts] → Ahh... Oh! Hello, everyone! Sorry. The king in our play talks and talks and talks. So sleepy! Let's fix it today!
    TTS reads the stage directions aloud: 'Yawn' as the word and 'Zzz' as 'zee zee zee' or a buzz. A sound and a short phrase read naturally (subtitleEn should match; subtitleJa can stay).

## L761 phonics.tipJa  votes=1
before: セリフは " " で はさむ。"Let's write a play," said Riko. の ように、said の まえの , は " の なかに 入れる。Kiko said, "I have an idea." の ように said が まえの ときは , の あとに " で はじめる。
- B [level] → " " の なかは その ひとが いった ことば。"Let's write a play," said Riko. は「げきを かこう」と リコが いった、の いみ。" " の なかは その ひとの こえで、said Riko は ナレーターの こえで いって みよう。
    Comma-inside-quotes placement is a writing rule; L601-800 children have no sentence reading/writing tasks. Make it a listen-and-say tip (character voice vs narrator voice)

## L762 phonics.tipJa  votes=1
before: ! や ? も " の なかに 入れる。"Help!" shouted the princess.・"Who's there?" asked the dragon. said の かわりに shouted（さけんだ）・cried・asked・yelled を つかうと、きもちが つたわるよ。
- B [level] → " " の なかの ! や ? は きもちの しるし。"Help!" shouted the princess. は おおきな こえで、"Who's there?" asked the dragon. は きく こえで いおう。said の かわりに shouted（さけんだ）・cried（さけんだ）・asked（きいた）・yelled（さけんだ）を つかうと、きもちが つたわるよ。
    Placing ! and ? inside quotes is a writing convention, too much for a 4th grader with no writing tasks; reframe as voice. cried/asked/yelled also had no Japanese help

## L762 teacher.segments[7].say  votes=1
before: Riko says, Ooh, exciting! I'll shout, Help! in the dark. Birimo says, And I'll ask, Who's there? in a big dragon voice. Don't worry. He's a silly, friendly dragon!
- C [tts] → Riko says, Ooh, exciting! In the dark, I'll shout, Help! Birimo says, And in a big dragon voice, I'll ask, Who's there? Don't worry. He's a silly, friendly dragon!
    The '!' and '?' in the middle of a sentence make TTS end the sentence there, so 'in the dark.' and 'in a big dragon voice.' come out as stray fragments. Put the quoted word last (subtitleEn should match).

## L762 teacher.segments[7].subtitleEn  votes=1
before: Riko says, Ooh, exciting! I'll shout, Help! in the dark. Birimo says, And I'll ask, Who's there? in a big dragon voice. Don't worry. He's a silly, friendly dragon!
- C [tts] → Riko says, Ooh, exciting! In the dark, I'll shout, Help! Birimo says, And in a big dragon voice, I'll ask, Who's there? Don't worry. He's a silly, friendly dragon!
    Keep subtitleEn identical to the fixed say.

## L764 teacher.segments[9].subtitleJa  votes=1
before: おとの じかん！ しるしを ぜんぶ つかおう。「じゆうだ！」と みんなが さけんだ。「だれか いますか？」と おひめさまが よんだ。しるしは なかに 入れるよ！
- B [ja] → おとの じかん！ しるしを ぜんぶ つかおう。「じゆうだ！」と みんなが さけんだ。「だれか いますか？」と おひめさまが よびかけた。しるしは なかに 入れるよ！
    In kana, よんだ is easy to read as 読んだ (read), especially in a lesson about written lines; よびかけた is clear for called

## L764 phonics.tipJa  votes=1
before: まとめて つかおう: "We're free!"（! は " の なか）・"Is anyone there?"（? も なか）・"Oh… thank you,"（… で まを とる）・The dragon said, "Please stay."（said が まえなら , の あとに "）。
- B [level] → まとめて いって みよう: "We're free!" は げんきに さけぶ こえ、"Is anyone there?" は よびかける こえ、"Oh… thank you," は … で すこし まを とって、The dragon said, "Please stay." は ちいさな さびしい こえで。
    Quote and comma placement is a writing rule beyond L601-800 (no writing tasks); keep the marks as cues for how to say each line

## L766 conversation.rolePlay.turns[3].answers[0].en  votes=1
before: No. Say it with feeling!
- A [kid] → Not quite. Say it with feeling!
    A flat 'No.' to a partner's acting sounds blunt; US classroom feedback would be 'Not quite.' Keeps the target expression.

## L766 conversation.rolePlay.turns[3].answers[0].ja  votes=1
before: ううん。きもちを こめて いって！
- A [kid] → もう ちょっと！ きもちを こめて いって！
    Matches the softer 'Not quite.' fix.

## L766 teacher.segments[19].say  votes=1
before: It's A! She feels really happy. So say, I'm free! with a big smile. Great acting!
- C [tts] → It's A! She feels really happy. So smile big and say, I'm free! Great acting!
    TTS ends the sentence at 'I'm free!' and reads 'with a big smile.' as a stray fragment; put the manner before the quoted line (subtitleEn/Ja follow).

## L767 teacher.segments[12].say  votes=1
before: Say hello in a big voice. Hello! Now say it slowly. Hel… lo…
- C [tts] → Say hello in a big voice. Hello! Now say it slowly. Hel-lo.
    'Hel…' alone is likely voiced as 'hell' followed by a separate 'low'; the hyphenated 'Hel-lo' (as used in L776 seg 11) keeps it one slowed word. Update subtitleEn to match.

## L769 vocab[1].ja  votes=1
before: （ぶたいに）でる・はいる
- B [quiz] → （ぶたいに）でて くる
    enter and exit are both glossed with でる, so in the meaning quiz the two choices overlap and confuse the child. Use でて くる (enter) vs さがる (exit), as the segments already do.

## L769 vocab[2].ja  votes=1
before: （ぶたいから）さがる・でる
- B [quiz] → （ぶたいから）さがる
    Remove the shared でる so exit and enter are not confusable choices in the quiz (see vocab[1]).

## L769 conversation.rolePlay.turns[1].partner.en  votes=1
before: Now let's switch! You read, and I'll act. What does it say next?
- B [level] → Now let's switch! You tell me, and I'll act. What does it say next?
    Do not frame the 4th grader's turn as a reading task; the child just says the direction.

## L769 conversation.rolePlay.turns[1].partner.ja  votes=1
before: こんどは こうたい しよう！ きみが よんで、ぼくが うごくね。つぎは なんて かいて ある？
- B [level] → こんどは こうたい しよう！ きみが おしえて、ぼくが うごくね。つぎは なんて かいて ある？
    Match the en fix.

## L769 conversation.rolePlay.turns[0].partner.ja  votes=1
before: ぼくが フートさんって ことに しよう。これが だいほん。トがきの とおりに うごいて みよう！ さいしょの トがきを きいて みて！
- B [consistency] → ぼくが フートさんって ことに しよう。これが だいほん。ト書きの とおりに うごいて みよう！ さいしょの ト書きを きいて みて！
    The lesson writes ト書き everywhere else (書 is a grade-2 kanji, fine at L769); the role-play switches to トがき. Use one spelling.

## L769 conversation.rolePlay.turns[0].answers[1].ja  votes=1
before: さいしょの トがきは なに？
- B [consistency] → さいしょの ト書きは なに？
    Same word spelled the same way as in the rest of the lesson (ト書き).

## L769 conversation.rolePlay.turns[4].partner.ja  votes=1
before: これで ばめんが すてきに なったね。トがきの とおりに うごくの、たのしかった？
- B [consistency] → これで ばめんが すてきに なったね。ト書きの とおりに うごくの、たのしかった？
    Same word spelled the same way as in the rest of the lesson (ト書き).

## L769 conversation.rolePlay.closing.ja  votes=1
before: トがきが あると ばめんが よく なるね！
- B [consistency] → ト書きが あると ばめんが よく なるね！
    Same word spelled the same way as in the rest of the lesson (ト書き).

## L769 conversation.lines[5].ja  votes=1
before: かんぺき！ ト書きの とおりに うごくと、ばめんが とても よく みえるわ。
- B [ja] → かんぺき！ ト書きの とおりに うごくと、ばめんが とても すてきに なるね。
    よく みえる is ambiguous (easy to see vs looks good) and the old-fashioned 〜わ doesn't match Ms. Emma's voice elsewhere (〜ね/〜よ). 'the scene looks great' = すてきに なる.

## L770 conversation.rolePlay.turns[3].answers[0].ja  votes=1
before: わたしだよ、ともだちの！ オルゴールを かえしに きたよ。
- B [ja] → わたしだよ、あなたの ともだちだよ！ オルゴールを かえしに きたよ。
    Same unnatural word order as turns[0]; use the natural form.

## L770 conversation.rolePlay.turns[4].answers[0].reply.ja  votes=1
before: わたしだよ、ともだちの！
- B [ja] → わたしだよ、あなたの ともだちだよ！
    Same unnatural word order; use the natural form.

## L770 conversation.rolePlay.turns[4].answers[1].reply.ja  votes=1
before: そう！ わたしだよ、ともだちの！
- B [ja] → そう！ わたしだよ、あなたの ともだちだよ！
    Same unnatural word order; use the natural form.

## L770 teacher.segments[11].say  votes=1
before: Let's move! Knock on the door. Knock, knock. Now, ask, Who's there? in a deep voice.
- C [tts] → Let's move! Knock on the door. Knock, knock. Now, ask in a deep voice, Who's there?
    After the '?' TTS starts a new sentence, so 'in a deep voice.' comes out as an orphan fragment; move the manner before the quoted line (subtitleEn follows).

## L770 teacher.segments[20].say  votes=1
before: What a scene! You can act, Who's there? It's me, your friend! with feeling. You can say, Let's try that scene again. Next, go and talk with Riko! See you!
- C [tts] → What a scene! You can act with feeling. Who's there? It's me, your friend! You can say, Let's try that scene again. Next, go and talk with Riko! See you!
    'with feeling.' after the '!' of the quoted line is read as a dangling fragment; put it before the quoted lines (subtitleEn follows).

## L771 teacher.segments[9].say  votes=1
before: Now P. Close your lips, then pop! P, p. Slowly first. Pink paper props pop on the purple stage. Faster! Pip packs puppets in purple paper!
- C [tts] → Now the P sound. Close your lips, then pop! Puh, puh. Slowly first. Pink paper props pop on the purple stage. Faster! Pip packs puppets in purple paper!
    TTS reads 'P, p.' as the letter name 'pee, pee' (not the /p/ pop, and kids will giggle); a sound spelling gives the actual burst.

## L772 school.expressions[1].ja  votes=1
before: この ドレスで あるくのは むずかしい。 ― こまかく あるいてね。
- A [ja] → この ドレスで あるくのは むずかしい。 ― ちいさな ほはばで あるいてね。
    'こまかく あるく' is odd for 'take small steps'. The role-play already uses 'ちいさな ほはばで あるいて'.

## L772 conversation.rolePlay.turns[4].answers[0].reply.en  votes=1
before: For me, too! I didn't fall once!
- A [en] → Me too! I didn't fall once!
    When a child answers 'It was so much fun!', an American kid says 'Me too!', not 'For me, too!'.

## L772 teacher.segments[19].say  votes=1
before: Bravo! You can say, It's fun to, and, It's hard to. And mistakes are OK. Keep going! Next, go and talk with Birimo! See you!
- C [tts] → Bravo! You can say, It's fun to act, and, It's hard to walk. And mistakes are OK. Keep going! Next, go and talk with Birimo! See you!
    'It's fun to, and, It's hard to.' ends on a bare 'to' and sounds cut off when voiced; complete the frames with the lesson's verbs (subtitleEn follows).

## L773 conversation.lines[0].ja  votes=1
before: てが ふるえてる。すごく きんちょう する。
- B [ja] → てが ふるえてる。すごく きんちょう してる。
    'I'm so nervous' (right now) is きんちょう してる; きんちょう する sounds like a general habit.

## L773 teacher.segments[6].subtitleJa  votes=1
before: リコちゃんが ささやく。「てが ふるえてる。すごく きんちょう する。」 キコちゃんが てを にぎる。「しんこきゅう して。リコなら できるよ！」 きんちょう するのは ふつうの ことだよ。
- B [ja] → リコちゃんが ささやく。「てが ふるえてる。すごく きんちょう してる。」 キコちゃんが てを にぎる。「しんこきゅう して。リコなら できるよ！」 きんちょう するのは ふつうの ことだよ。
    Same fix as conversation.lines[0].ja.

## L774 school.expressions[2].ja  votes=1
before: さいごに、みんなで いっしょに おんがくを ならしました。
- A [ja] → さいごに、みんなで いっしょに えんそう しました。
    'おんがくを ならす' is unnatural Japanese for 'played music'. 'えんそう する' is natural and easy (same for the subtitles and role-play that repeat it).

## L776 teacher.segments[7].say  votes=1
before: Kiko says, Next time, we should speak more slowly. The point? Say the good part first. Then say, Next time, we should. Kind and helpful!
- C [tts] → Kiko says, Next time, we should speak more slowly. The point? Say the good part first. Then say, Next time, we should… Kind and helpful!
    With a period, TTS reads 'we should.' with a final falling tone, like a finished sentence; an ellipsis signals an open frame (subtitleEn follows).

## L777 conversation.lines[5].en  votes=1
before: Wonderful! Write the name, then the line. Try eight to ten lines.
- B [level] → Wonderful! Say the name, then the line. Try eight to ten lines.
    Grade-4 rule (no writing tasks). Learning-item line, so a minimal change: write → say.

## L777 conversation.lines[5].ja  votes=1
before: すてき！ なまえを かいて、それから セリフ。8〜10 ぎょう かいて みてね。
- B [level] → すてき！ なまえを いって、それから セリフ。セリフを 8〜10こ つくって みてね。
    Match the en fix (spoken, not written).

## L777 teacher.segments[9].say  votes=1
before: I N G is the thing that makes you feel it. The story is interesting! And pop your P. Pink paper props pop on the purple stage!
- B [en] → I N G is for the thing that makes you feel that way. The story is interesting! And pop your P. Pink paper props pop on the purple stage!
    'I N G is the thing that makes you feel it' is unclear English; -ing describes the thing that causes the feeling.

## L777 teacher.segments[9].subtitleEn  votes=1
before: I N G is the thing that makes you feel it. The story is interesting! And pop your P. Pink paper props pop on the purple stage!
- B [en] → I N G is for the thing that makes you feel that way. The story is interesting! And pop your P. Pink paper props pop on the purple stage!
    Match the say fix.

## L779 teacher.segments[2].subtitleJa  votes=1
before: enjoy。する ことが すきで、しあわせな きもち。わたしは よむのを たのしむ。enjoy！
- A [ja] → enjoy。する ことが すきで、しあわせな きもち。わたしは ほんを よむのが たのしい。enjoy！
    'よむのを たのしむ' is stiff translationese. The lesson's own pattern is '～のが たのしい'.

## L779 teacher.segments[8].say  votes=1
before: Sound review! Voice up, full of feeling. Thank you so much! The show was amazing. I N G is the thing that makes you feel it. And the exclamation mark goes inside. We're free! shouted the friends.
- B [en] → Sound review! Voice up, full of feeling. Thank you so much! The show was amazing. I N G is for the thing that makes you feel that way. And the exclamation mark goes inside. We're free! shouted the friends.
    Same unclear -ing explanation as L777; clearer wording.

## L779 teacher.segments[8].subtitleEn  votes=1
before: Sound review! Voice up, full of feeling. Thank you so much! The show was amazing. I N G is the thing that makes you feel it. And the exclamation mark goes inside. We're free! shouted the friends.
- B [en] → Sound review! Voice up, full of feeling. Thank you so much! The show was amazing. I N G is for the thing that makes you feel that way. And the exclamation mark goes inside. We're free! shouted the friends.
    Match the say fix.

## L780 conversation.rolePlay.turns[0].answers[0].reply.en  votes=1
before: You're welcome! It was wonderful!
- A [en] → Thank YOU! It was wonderful!
    When performers say 'Thank you for watching', an audience member doesn't answer 'You're welcome'. A US speaker says 'Thank YOU!' or 'My pleasure!'.

## L780 conversation.rolePlay.turns[0].answers[0].reply.ja  votes=1
before: どういたしまして！ すばらしかったよ！
- A [ja] → こちらこそ ありがとう！ すばらしかったよ！
    Matches the en fix. 'どういたしまして' is just as odd in Japanese here.

## L780 teacher.segments[8].subtitleJa  votes=1
before: ワールド26 の おとの ふりかえり！ こえを あげて！ I did it! ing は きもちに させる もの。The show is exciting。ed は じぶんの きもち。I'm surprised! コンマは みじかい ま。"Good idea," said Ms. Emma。
- B [ja] → ワールド26 の おとの ふりかえり！ こえを あげて！ I did it! ing は、その きもちに させる ものや ことに つかうよ。The show is exciting。ed は じぶんの きもち。I'm surprised! コンマは みじかい ま。"Good idea," said Ms. Emma。
    Same unclear Japanese -ing explanation.
