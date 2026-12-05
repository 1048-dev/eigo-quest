# world 04: 指摘 170（欄 139・2人 いじょう 26・objective 25）

## L101 teacher.segments[0].say  votes=3 OBJ
before: Hello, everyone! Welcome to Riddle Mountain! きょうから なぞなぞ山の たんけん だよ。くらい どうくつの なかに、ふしぎな はこが ひとつ。なにが はいってるのかな？ ドキドキ するね。
- A* [consistency] → Hello, everyone! Welcome to Riddle Mountain! きょうは なぞなぞ山の どうくつを たんけん だよ。くらい どうくつの なかに、ふしぎな はこが ひとつ。なにが はいってるのかな？ ドキドキ するね。
    'きょうから' says the Riddle Mountain trip starts today, but the children have been on Riddle Mountain since L91.
- B* [consistency] → Hello, everyone! Welcome to the riddle cave! きょうは なぞなぞやまの どうくつに きたよ。くらい どうくつの なかに、ふしぎな はこが ひとつ。なにが はいってるのかな？ ドキドキ するね。
    The Riddle Mountain trip started in L91 (welcome already given); 'きょうから … たんけん' is wrong at L101. The scene is the riddle cave.
- C* [consistency] → Hello, everyone! Welcome to the riddle cave! きょうは なぞなぞやまの どうくつを たんけん だよ。くらい どうくつの なかに、ふしぎな はこが ひとつ。なにが はいってるのかな？ ドキドキ するね。
    Children arrived at Riddle Mountain in L91, so 'Welcome to Riddle Mountain / きょうから' contradicts L91-100; also kanji 山 may be read さん by TTS.

## L101 conversation.rolePlay.turns[2].partner.en  votes=2 OBJ
before: Now look! What's this? It's soft and small.
- A* [objective] → Now touch this one! What's this? It's soft and small.
    It is a mystery-box guessing game; if the child can look, there is nothing to guess. 'Soft' is also a touch clue.
- B* [objective] → Now touch this! What's this? It's soft and small.
    If the child can look, it is no guessing game, and 'soft' is a touch hint. The mystery box game is about touching.

## L101 conversation.rolePlay.turns[2].partner.ja  votes=2 OBJ
before: こんどは みて！ これ なあに？ やわらかくて ちいさいよ。
- A* [objective] → こんどは これを さわって！ これ なあに？ やわらかくて ちいさいよ。
    Same logic fix as the English line (touch, not look, in a mystery box).
- B* [objective] → こんどは これを さわって！ これ なあに？ やわらかくて ちいさいよ。
    Matches the en change (touch, not look).

## L103 teacher.segments[16].say  votes=2 OBJ
before: Your turn! すきな どうぶつを ひとつ おもいうかべて。Is it a... で、おうちの ひとに きいてみよう。
- A* [objective] → Your turn! おうちの ひとに どうぶつを ひとつ おもいうかべて もらってね。Is it a... で きいて、あててみよう。
    Broken game logic: the child thinks of the animal and then asks the family 'Is it a ...?'; the one who asks must be the one guessing.
- B* [objective] → Your turn! おうちの ひとに、どうぶつを ひとつ おもいうかべて もらってね。Is it a... で きいて、あててみよう。
    Broken logic: if the child thinks of the animal, the child cannot ask 'Is it a ...?' about it. The family member should think of it and the child guesses.

## L103 teacher.segments[16].subtitleJa  votes=2 OBJ
before: あなたの ばん！ すきな どうぶつを おもいうかべて、Is it a ～? で きいてみよう。
- A* [objective] → あなたの ばん！ おうちの ひとが おもいうかべた どうぶつを、Is it a ～? で きいて あててみよう。
    Same logic fix as the say line.
- B* [objective] → あなたの ばん！ おうちの ひとが おもいうかべた どうぶつを、Is it a ～? で きいて あててみよう。
    Matches the say fix (the child guesses, someone else thinks of the animal).

## L105 teacher.segments[0].say  votes=2 OBJ
before: Boys and girls! Welcome to the big show! きょうは なぞなぞ山の ステージで、ヒントクイズ たいかい！ ライトが キラキラ。みんな、じゅんびは いいかな？
- A [kid] → Hello, everyone! Welcome to the big show! きょうは なぞなぞ山の ステージで、ヒントクイズ たいかい！ ライトが キラキラ。みんな、じゅんびは いいかな？
    Many US schools now avoid gendered 'Boys and girls'; 'everyone' (used in every other lesson) includes all children.
- C* [tts] → Boys and girls! Welcome to the big show! きょうは なぞなぞやまの ステージで、ヒントクイズ たいかい！ ライトが キラキラ。みんな、じゅんびは いいかな？
    Kanji 山 in voiced line; TTS may read なぞなぞさん. Subtitle uses なぞなぞやま.

## L106 teacher.segments[6].say  votes=3 OBJ
before: Let's read a picture book. Turn the page. エマ先生が よみはじめるよ。Rustle, rustle... Who are you? くさむらで ガサガサ。リコちゃんが きいたよ。
- A [consistency] → Let's read a picture book. Turn the page. エマせんせいが よみはじめるよ。Rustle, rustle... Who are you? くさむらで ガサガサ。リコちゃんが きいたよ。
    Kanji 先生; the subtitles and other lessons write エマせんせい. Same in L107 seg7, L108 seg0, L109 seg0, L110 seg7 say.
- B* [ja] → Let's read a picture book. Turn the page. エマせんせいが よみはじめるよ。Rustle, rustle... Who are you? くさむらで ガサガサ。リコちゃんが きいたよ。
    Kanji in voiced/child-facing Japanese; keep hiragana (エマせんせい) as in subtitles.
- C* [objective] → Let's read a picture book. Turn the page. エマせんせいが よみはじめるよ。Rustle, rustle... Who are you? くさむらで ガサガサ。リコちゃんが きいたよ。
    Kanji 先生 in voiced Japanese; everywhere else (subtitles, other lines) it is written エマせんせい.

## L107 teacher.segments[7].say  votes=2 OBJ
before: Squeak! Are you a mouse, Birimo? Yes, I am! Squeak, squeak! ビリモは ねずみ。さいごに エマ先生。Are you a cat, Haru? Yes, I am. Meow!
- B* [ja] → Squeak! Are you a mouse, Birimo? Yes, I am! Squeak, squeak! ビリモは ねずみ。さいごに エマせんせい。Are you a cat, Haru? Yes, I am. Meow!
    Kanji in voiced/child-facing Japanese; keep hiragana (エマせんせい) as in subtitles.
- C* [objective] → Squeak! Are you a mouse, Birimo? Yes, I am! Squeak, squeak! ビリモは ねずみ。さいごに エマせんせい。Are you a cat, Haru? Yes, I am. Meow!
    Kanji 先生 in voiced Japanese; everywhere else (subtitles, other lines) it is written エマせんせい.

## L108 teacher.segments[0].say  votes=2 OBJ
before: Quack, quack! Guess who! ふふ、エマ先生 だよ。きょうは カーテンの うしろから、どうぶつの なきごえクイズ！ だれの こえか、よーく きいてね。
- B* [ja] → Quack, quack! Guess who! ふふ、エマせんせい だよ。きょうは カーテンの うしろから、どうぶつの なきごえクイズ！ だれの こえか、よーく きいてね。
    Kanji in voiced/child-facing Japanese; keep hiragana (エマせんせい) as in subtitles.
- C* [objective] → Quack, quack! Guess who! ふふ、エマせんせい だよ。きょうは カーテンの うしろから、どうぶつの なきごえクイズ！ だれの こえか、よーく きいてね。
    Kanji 先生 in voiced Japanese; everywhere else (subtitles, other lines) it is written エマせんせい.

## L109 teacher.segments[0].say  votes=2 OBJ
before: Story time! Come and sit with me, everyone. きょうは エマ先生の よみきかせ。おはなしは、ちいさな ねずみの もりの たび。さあ、はじまり はじまり。
- B* [ja] → Story time! Come and sit with me, everyone. きょうは エマせんせいの よみきかせ。おはなしは、ちいさな ねずみの もりの たび。さあ、はじまり はじまり。
    Kanji in voiced/child-facing Japanese; keep hiragana (エマせんせい) as in subtitles.
- C* [objective] → Story time! Come and sit with me, everyone. きょうは エマせんせいの よみきかせ。おはなしは、ちいさな ねずみの もりの たび。さあ、はじまり はじまり。
    Kanji 先生 in voiced Japanese; everywhere else (subtitles, other lines) it is written エマせんせい.

## L110 teacher.segments[7].say  votes=2 OBJ
before: Let's go together! The end! ビリモが さいごの セリフ。Wonderful play! Take a bow. エマ先生も おおきな はくしゅ！
- B* [ja] → Let's go together! The end! ビリモが さいごの セリフ。Wonderful play! Take a bow. エマせんせいも おおきな はくしゅ！
    Kanji in voiced/child-facing Japanese; keep hiragana (エマせんせい) as in subtitles.
- C* [objective] → Let's go together! The end! ビリモが さいごの セリフ。Wonderful play! Take a bow. エマせんせいも おおきな はくしゅ！
    Kanji 先生 in voiced Japanese; everywhere else (subtitles, other lines) it is written エマせんせい.

## L111 teacher.segments[0].say  votes=3 OBJ
before: Hello, everyone! Welcome to the Riddle Mountain Zoo! みんな、こんにちは！ きょうは なぞなぞ山どうぶつえんを キコちゃんたちと おさんぽ するよ。どんな どうぶつに あえるかな？
- A* [tts] → Hello, everyone! Welcome to the Riddle Mountain Zoo! みんな、こんにちは！ きょうは なぞなぞやまどうぶつえんを キコちゃんたちと おさんぽ するよ。どんな どうぶつに あえるかな？
    Kanji 山 in a compound name can be read さん by TTS (なぞなぞさん); subtitle and slide use なぞなぞやま.
- B* [ja] → Hello, everyone! Welcome to the Riddle Mountain Zoo! みんな、こんにちは！ きょうは なぞなぞやまどうぶつえんを キコちゃんたちと おさんぽ するよ。どんな どうぶつに あえるかな？
    Kanji 山 in say; subtitle and slide already use なぞなぞやま.
- C* [objective] → Hello, everyone! Welcome to the Riddle Mountain Zoo! みんな、こんにちは！ きょうは なぞなぞやまどうぶつえんを キコちゃんたちと おさんぽ するよ。どんな どうぶつに あえるかな？
    Kanji 山 in voiced Japanese; TTS may read it さん (なぞなぞさん). The subtitle and slide write なぞなぞやま.

## L116 vocab[3].en  votes=2 OBJ
before: hotdog
- A* [en] → hot dog
    Standard US spelling of the food is two words, "hot dog" ("hotdog" as one word is a slang verb). The role-play in this same lesson already writes "hot dog(s)", so the lesson is inconsistent. If the compound-word phonics set must keep a closed compound, swap hotdog for e.g. cupcake there.
- B [en] → hot dog
    US standard spelling of the food is "hot dog" (two words); the lesson mixes "hotdog" (vocab, lines[2], segments) with "hot dogs" (rolePlay). If the one-word form is kept for the compound-word phonics, at least make lines/rolePlay consistent.

## L117 conversation.rolePlay.turns[1].partner.en  votes=2 OBJ
before: Look! Here's my other treasure. What's this?
- A* [consistency] → Look! Here's Kiko's treasure. What's this?
    Partner is Haru, but the heart rock is Kiko's treasure in the dialog and the lesson quiz (ハートの いしは キコちゃん); Haru claiming it as his own contradicts the story.
- B* [consistency] → Look! Here's Kiko's treasure. What's this?
    The heart rock is Kiko's treasure (lines[2], quiz answer in segments[18]); Haru calling it 'my other treasure' contradicts the lesson.

## L117 conversation.rolePlay.turns[1].partner.ja  votes=2 OBJ
before: みて！ ぼくの もう ひとつの たからもの。これ なあに？
- A* [consistency] → みて！ キコの たからもの。これ なあに？
    Match the EN fix: the heart rock belongs to Kiko, not Haru.
- B* [consistency] → みて！ キコの たからもの。これ なあに？
    Same fix in Japanese.

## L120 teacher.segments[0].say  votes=3 OBJ
before: Welcome to the presentation! We made it to the top of Riddle Mountain! なぞなぞ山の ちょうじょうに ついたよ。きょうは ワールド4の そうふくしゅう、小3 はっぴょうかい！
- A* [objective] → Welcome to the presentation! We made it to the top of Riddle Mountain! なぞなぞやまの ちょうじょうに ついたよ。きょうは ワールド4の そうふくしゅう、はっぴょうかい！
    Tells a 1st grader this is a 3rd-grade (小3) show, and kanji 山/小3 risk TTS misreading (さん/しょうさん). Subtitle already drops 小3.
- B* [ja] → Welcome to the presentation! We made it to the top of Riddle Mountain! なぞなぞやまの ちょうじょうに ついたよ。きょうは ワールド4の そうふくしゅう、はっぴょうかい！
    Kanji (山, 小3) and a grade label said to 1st graders; subtitleJa already drops 小3.
- C* [objective] → Welcome to the presentation! We made it to the top of Riddle Mountain! なぞなぞやまの ちょうじょうに ついたよ。きょうは ワールド4の そうふくしゅう、はっぴょうかい！
    Kanji 山 (TTS may read さん) and a grade label 小3 spoken to a 1st grader (TTS reads しょうさん). The subtitle already says only はっぴょうかい.

## L120 teacher.segments[0].slide.title  votes=2 OBJ
before: 3ねんせい はっぴょうかい
- A* [objective] → ワールド4 はっぴょうかい
    Child-facing slide says "3rd-grade presentation"; the child is a 1st grader.
- B* [level] → ワールド4 はっぴょうかい
    "3ねんせい" tells a 1st grader this is a 3rd-grade show; school.grade is only the borrowed curriculum topic.

## L120 conversation.sceneJa  votes=2 OBJ
before: なぞなぞやまの ちょうじょうで 3ねんせい はっぴょうかい
- A* [objective] → なぞなぞやまの ちょうじょうで はっぴょうかい
    Grade label (3ねんせい) is wrong for a 1st-grade child (conversation.scene "The Grade 3 presentation" should also drop "Grade 3").
- B* [level] → なぞなぞやまの ちょうじょうで ワールド4 はっぴょうかい
    Same grade label problem in child-facing scene text.

## L93 conversation.rolePlay.turns[3].answers[0].reply.en  votes=2
before: The ropeway station! Let's go!
- A [en] → The cable car station! Let's go!
    'Ropeway' is not American English; US kids say 'cable car' (the scene and Ms. Emma's lines already say cable car).
- B [en] → The cable car station! Let's go!
    'Ropeway' is not American English; the scene and Ms. Emma already say 'cable car'.

## L100 conversation.lines[3].ja  votes=2
before: まあ、はたと ハート！ありがとう。きにいったわ！
- A [ja] → わあ、はたと ハート！ありがとう。きにいったよ！
    まあ…〜わ is old-fashioned feminine speech, not Ms. Emma's usual voice (だよ/ね); stiff translationese.
- B [consistency] → まあ、はたと ハート！ありがとう。きにいったよ！
    Ms. Emma uses neutral 〜だよ/〜よ elsewhere; the feminine 'わ' breaks her voice and the L99 translation 'きにいったよ！'.

## L100 teacher.segments[7].subtitleJa  votes=2
before: キコ「エマせんせい！ これ どうぞ。ありがとうカードだよ。」せんせい「まあ、はたと ハート！ ありがとう。きにいったわ！」とっても うれしい！
- A [consistency] → キコ「エマせんせい！ これ どうぞ。ありがとうカードだよ。」せんせい「わあ、はたと ハート！ ありがとう。きにいったよ！」とっても うれしい！
    Same fix as conversation.lines[3].ja so subtitle and dialog match Ms. Emma's voice.
- B [consistency] → キコ「エマせんせい！ これ どうぞ。ありがとうカードだよ。」せんせい「まあ、はたと ハート！ ありがとう。きにいったよ！」とっても うれしい！
    Same as the dialog line: keep Ms. Emma's neutral voice.

## L100 conversation.rolePlay.turns[1].answers[1].reply.en  votes=2
before: Nice! She helps us a lot!
- A [kid] → Nice! The nurse helps us a lot!
    Avoid assuming the school nurse is female (gender stereotype); the child never said 'she'.
- B [kid] → Nice! The nurse helps us a lot!
    Avoid assuming the school nurse is a woman (gender stereotype); the ja is already neutral.

## L105 teacher.segments[11].say  votes=3
before: Oops, wrong answer! Try again. ゆびを いっぽん たてて、もう いっかい。Cheer for the winner. りょうてを あげて、おうえん！
- A [kid] → Oops! Try again. ゆびを いっぽん たてて、もう いっかい。Cheer for the winner. りょうてを あげて、おうえん！
    Ms. Emma should never say 'wrong'; 'Oops! Try again.' keeps the TPR setup without it.
- B [kid] → Oops! Good try! Try again. ゆびを いっぽん たてて、もう いっかい。Cheer for the winner. りょうてを あげて、おうえん！
    Ms. Emma should not say 'wrong'; L104 just taught 'Good try!' for this exact situation.
- C [kid] → Oops! Try again. ゆびを いっぽん たてて、もう いっかい。Cheer for the winner. りょうてを あげて、おうえん！
    The brief says Ms. Emma never says 'Wrong'; 'Oops! Try again.' keeps the TPR setup.

## L105 teacher.segments[11].subtitleEn  votes=2
before: Oops, wrong answer! Try again. Cheer for the winner.
- A [kid] → Oops! Try again. Cheer for the winner.
    Match the say line.
- B [kid] → Oops! Good try! Try again. Cheer for the winner.
    Matches the say change.

## L110 school.expressions[0].ja  votes=2
before: こんにちは！ぼくは かえる。
- A [consistency] → こんにちは！かえるだよ。
    This is the child's own self-introduction line (used in quiz and repeat-after-me); boy-only ぼく excludes girls. L106 and the role-play here use neutral "〜だよ".
- B [consistency] → こんにちは！かえるだよ。
    Boy-only ぼく in a target expression every child repeats (and in quiz choices); L110 lines[1]/rolePlay already use かえるだよ, L106 uses neutral forms.

## L110 teacher.segments[14].subtitleJa  votes=2
before: まねして いってね。「こんにちは！ ぼくは かえる。」
- A [consistency] → まねして いってね。「こんにちは！ かえるだよ。」
    The child repeats this line; keep it gender-neutral like the role-play answer.
- B [consistency] → まねして いってね。「こんにちは！ かえるだよ。」
    Child repeats this line; avoid boy-only ぼく, match lines[1].ja.

## L91 teacher.segments[0].say  votes=1 OBJ
before: Hello, everyone! Welcome to Riddle Mountain! ワールド4 なぞなぞ山へ ようこそ！ おおきな いしの もんが あるよ。よく みると、もじが ほってある！
- C* [tts] → Hello, everyone! Welcome to Riddle Mountain! ワールド4 なぞなぞやまへ ようこそ！ おおきな いしの もんが あるよ。よく みると、もじが ほってある！
    Kanji 山 in voiced line; TTS may read なぞなぞさん. Subtitle already uses なぞなぞやま.

## L102 teacher.segments[10].say  votes=1 OBJ
before: Sound time! dr は d と r を くっつけて、「ジュル」に ちかい おと。Dr, dr, dr. Like a drum!
- C* [tts] → Sound time! dr は d と r を くっつけて、「ジュル」に ちかい おと。Drip, drop, drum! Like a drum!
    'Dr' is the standard abbreviation for Doctor; TTS will say 'Doctor, doctor, doctor'. Use real dr words.

## L103 teacher.segments[8].say  votes=1 OBJ
before: Sound time! fr は「フル」、gr は「グル」。fr は うえの はで したくちびるに かるく さわって、フッ。Fr, fr. Gr, gr.
- C* [tts] → Sound time! fr は「フル」、gr は「グル」。fr は うえの はで したくちびるに かるく さわって、フッ。Frog, from. Grab, grin.
    'Fr' is a common abbreviation (Father/Friday/French) and TTS may expand it; 'Gr' may be spelled out. Use the lesson words.

## L104 teacher.segments[5].say  votes=1 OBJ
before: Look at the shadow. What's this? エマ先生が クイズを だすよ。Is it a train? ハルくん、ざんねん。Good try! It's big. It's on the road. おおきくて、どうろに いるよ。
- C* [consistency] → Look at the shadow. What's this? せんせいが クイズを だすよ。Is it a train? ハルくん、ざんねん。Good try! It's big. It's on the road. おおきくて、どうろに いるよ。
    Kanji 先生 in a voiced line, and Emma calls herself by name in the third person while narrating; elsewhere she says せんせい / I.

## L111 teacher.segments[6].subtitleJa  votes=1 OBJ
before: 「へびを みて！」「ながいね。とても ながい！」very を いれると「とっても」。
- B* [consistency] → 「へびを みて！」「ながいね。とても ながい！」very を いれると「とても」。
    Subtitle quotes the line as「とても ながい」but then says very = 「とっても」; expressions[2].ja uses とても. Same in say.

## L116 conversation.lines[2].en  votes=1 OBJ
before: I like hotdogs! I can run fast.
- A* [en] → I like hot dogs! I can run fast.
    US spelling is "hot dogs"; role-play turn[1] in the same lesson uses "hot dogs" (also update seg7 subtitleEn).

## L119 teacher.segments[19].subtitleJa  votes=1 OBJ
before: いい しつもん！ しつもんも こたえも できたね。このあと ハルくんと おはなし してみてね。バイバイ！
- B* [objective] → いい しつもん！ しつもんも こたえも できたね。このあと ハルくんの はっぴょうを きいて、しつもん してみてね。バイバイ！
    Subtitle says 'ハルくんと おはなし' but say tells the child to listen to Haru's presentation and ask questions (the role-play task).

## L91 teacher.segments[3].say  votes=1
before: Alphabet. A から Z までの もじを ぜんぶ あわせて、alphabet。ぜんぶで 26こ あるよ。Alphabet!
- C [tts] → Alphabet. A から Z までの もじを ぜんぶ あわせて、alphabet。ぜんぶで にじゅうろっこ あるよ。Alphabet!
    Digit+counter 26こ is often misread (にじゅうろくこ); spell the reading for TTS.

## L91 teacher.segments[11].say  votes=1
before: Let's move! Stand up straight. せすじを ぴんと のばして。Step forward. まえに 1ぽ、すすんでね。
- C [tts] → Let's move! Stand up straight. せすじを ぴんと のばして。Step forward. まえに いっぽ、すすんでね。
    1ぽ is likely read いちぽ by TTS; write いっぽ.

## L92 conversation.rolePlay.turns[3].answers[0].en  votes=1
before: Yes! B, please.
- B [consistency] → Yes! S, please.
    This lesson is about N-Z; B is from the A-M lesson and the partner only had N, Q, Z. Use a letter from N-Z (S).

## L92 conversation.rolePlay.turns[3].answers[0].ja  votes=1
before: うん！ B を ください。
- B [consistency] → うん！ S を ください。
    Must match the en change (N-Z letter).

## L92 conversation.rolePlay.turns[3].answers[0].reply.en  votes=1
before: Here you are! B is for bear!
- B [consistency] → Here you are! S is for sun!
    Must match the answer change to S (N-Z focus).

## L92 conversation.rolePlay.turns[3].answers[0].reply.ja  votes=1
before: はい、どうぞ！ B は bear の B！
- B [consistency] → はい、どうぞ！ S は sun の S！
    Must match the reply.en change.

## L92 teacher.segments[6].say  votes=1
before: Haru has cards. What do you want, Kiko? Q, please! Q is for queen. Here you are. ハルくんが「なにが ほしい？」と きくと、キコちゃんは Q を えらんだよ。
- C [tts] → Haru has cards. What do you want, Kiko? Kiko says, Q, please! Q is for queen. Haru says, Here you are. ハルくんが「なにが ほしい？」と きくと、キコちゃんは Q を えらんだよ。
    One voice reads three speakers' lines with no cue; listener cannot tell who says what. Other lessons use 'X says,'.

## L92 teacher.segments[19].say  votes=1
before: Thank you! Here you are. と わたされたら、えがおで Thank you だね。Perfect! You're a card master!
- C [tts] → Thank you! が せいかい。Here you are. と わたされたら、えがおで Thank you だね。Perfect! You're a card master!
    Read aloud, 'Thank you! Here you are.' runs together as if Emma is thanking and handing something; a short Japanese break marks the answer first.

## L93 teacher.segments[1].say  votes=1
before: Today's goal. Find letters and say, I see a T. みつけた もじを I see a で つたえよう。Where is the S? と きかれたら、Here! だよ。
- C [tts] → Today's goal. Find letters and say, I see a T. みつけた もじを I see a... で つたえよう。Where is the S? と きかれたら、Here! だよ。
    'I see a で' makes TTS read the bare article as the letter A (エーで). Use the 'a...' pause form used elsewhere in the file.

## L93 teacher.segments[6].say  votes=1
before: In the cable car, Riko says, Look at the signs! I see a T. Haru says, T is for taxi. I see a B. B is for bus! ふたりとも、みつけた もじを I see a で いったね。
- C [tts] → In the cable car, Riko says, Look at the signs! I see a T. Haru says, T is for taxi. I see a B. B is for bus! ふたりとも、みつけた もじを I see a... で いったね。
    Bare 'a で' is read as the letter A by TTS; add the pause.

## L93 teacher.segments[18].say  votes=1
before: Your turn! へやの なかや まどの そとに、もじは あるかな？ みつけたら I see a で いってみよう。
- C [tts] → Your turn! へやの なかや まどの そとに、もじは あるかな？ みつけたら I see a... で いってみよう。
    Bare 'a で' is read as the letter A by TTS; add the pause.

## L94 teacher.segments[17].say  votes=1
before: Your turn! つくりたい もじを ひとつ きめて、Let's make a で ともだちを さそってみよう。
- C [tts] → Your turn! つくりたい もじを ひとつ きめて、Let's make a... で ともだちを さそってみよう。
    Bare 'a で' is read as the letter A by TTS; especially confusing in a letters lesson.

## L95 conversation.rolePlay.turns[1].answers[0].reply.en  votes=1
before: Thank you! C, A, T. Cat!
- A [consistency] → Thank you! Now we have C, A, T. Cat!
    Kiko just gave the child C or A, so she alone can't have C, A, T; 'we' makes it a shared word (matches 'Our word is cat!' later).

## L95 teacher.segments[17].say  votes=1
before: Your turn! あなたの なまえの さいしょの もじは なに？ ニックネームでも いいよ。その もじを please で たのんでみよう。
- B [level] → Your turn! ほしい もじを ひとつ えらんでね。なまえの さいしょの もじでも いいよ。その もじを please で たのんでみよう。
    1st graders do not know romaji, so most cannot find the first letter of their (Japanese) name. Make it optional.

## L95 teacher.segments[17].subtitleJa  votes=1
before: あなたの ばん！ なまえの さいしょの もじは なに？ ニックネームでも いいよ。その もじを ～, please. で たのんでみよう。
- B [level] → あなたの ばん！ ほしい もじを ひとつ えらんでね。なまえの さいしょの もじでも いいよ。その もじを ～, please. で たのんでみよう。
    Matches the say change; romaji initial is too hard for age 6.

## L95 teacher.segments[7].say  votes=1
before: Riko says, A, please. And T, please! Here you are. Thank you! C, A, T. Cat! 3まい そろって、cat が できたね。
- C [tts] → Riko says, A, please. And T, please! Haru says, Here you are. Riko says, Thank you! C, A, T. Cat! 3まい そろって、cat が できたね。
    Speaker switches (Riko/Haru/Riko) are not cued, so one voice sounds like Riko says all of it.

## L96 conversation.rolePlay.turns[1].partner.ja  votes=1
before: これは？ へんが 3つ あるよ！
- B [level] → これは？ まっすぐな せんが 3ぼん あるよ！
    'へん' (side) is a later math term a 1st grader may not know; the reply already counts '1、2、3 ぼん', so 'せんが 3ぼん' fits it.

## L96 teacher.segments[18].say  votes=1
before: Your turn! ほし、ハート、まる、さんかく。どれが ほしい？ A と please で はさんで、たのんでみよう。
- C [tts] → Your turn! ほし、ハート、まる、さんかく。どれが ほしい？ A star, please. の ように、たのんでみよう。
    'A と please' is voiced as エーと, which sounds like the filler ええと, and the 'sandwich' idea is hard to hear; a model sentence is clearer.

## L97 teacher.segments[2].say  votes=1
before: Square. square は しかく。かどが 4つ、へんの ながさも ぜんぶ おなじ だよ。Square!
- B [level] → Square. square は しかく。かどが 4つ、まわりの せんの ながさも ぜんぶ おなじ だよ。Square!
    'へん' is a math term not yet known by a 6-year-old; say it with everyday words.

## L97 teacher.segments[2].subtitleJa  votes=1
before: square は「しかく」。かどが 4つ、へんの ながさも ぜんぶ おなじ。
- B [level] → square は「しかく」。かどが 4つ、まわりの せんの ながさも ぜんぶ おなじ。
    Matches the say change.

## L97 teacher.segments[6].say  votes=1
before: Birimo says, Welcome! Stars, hearts and squares! Riko says, Two red hearts, please. Here you are. Two red hearts! かず、いろ、かたちの じゅんばんだね。
- C [tts] → Birimo says, Welcome! Stars, hearts and squares! Riko says, Two red hearts, please. Birimo says, Here you are. Two red hearts! かず、いろ、かたちの じゅんばんだね。
    Without a cue, 'Here you are' sounds like Riko's line.

## L98 conversation.rolePlay.turns[2].answers[0].ja  votes=1
before: のりを ちょうだい。
- B [consistency] → のりを かして。
    'Glue, please.' is taught as 'のりを かして。' in this lesson (expressions, dialog, subtitles); keep the same Japanese for the child's answer.

## L98 teacher.segments[9].say  votes=1
before: Sound time! fl と gl。fl は「フル」、gl は「グル」。どっちも さいごは l の したを うえに つけるよ。
- C [ja] → Sound time! fl と gl。fl は「フル」、gl は「グル」。どっちも さいごの l は、したの さきを うえに つけるよ。
    Heard aloud, 'l の したを うえに' sounds like 'the bottom of l goes up'; other lessons say したの さきを うえに.

## L99 conversation.rolePlay.turns[1].partner.en  votes=1
before: Now give your card to me!
- A [kid] → Do you have a card for me?
    Demanding a gift sounds bossy for a lesson about kind giving; a US child would ask gently.

## L99 conversation.rolePlay.turns[1].partner.ja  votes=1
before: こんどは きみの カードを わたしてね！
- A [kid] → わたしにも カード ある？
    Match the softer English line (asking, not demanding a present).

## L99 conversation.rolePlay.turns[0].answers[0].ja  votes=1
before: ありがとう。すき！
- B [consistency] → ありがとう。きにいったよ！
    Target expression 'Thank you. I like it!' is translated 'ありがとう。きにいったよ！' everywhere else in the lesson.

## L99 conversation.rolePlay.turns[1].answers[1].ja  votes=1
before: キコに これ、どうぞ！
- B [ja] → キコ、これ どうぞ！
    'キコに これ、どうぞ' is stiff translationese; a child calls the name first: 'キコ、これ どうぞ！'.

## L99 teacher.segments[8].say  votes=1
before: Haru says, Riko, this is for you. It's a plum. Riko says, Thank you, Haru! Let's slide on the sled! It's a で、なにを あげたか つたえられるよ。
- C [tts] → Haru says, Riko, this is for you. It's a plum. Riko says, Thank you, Haru! Let's slide on the sled! It's a... で、なにを あげたか つたえられるよ。
    Bare 'a で' is read as the letter A by TTS; add the pause.

## L100 teacher.segments[7].say  votes=1
before: Then Kiko comes to me. Ms. Emma! This is for you. It's a thank-you card. Oh, a flag and a heart! Thank you. I like it! わあ、せんせい とっても うれしい！
- C [tts] → Then Kiko comes to me. Kiko says, Ms. Emma! This is for you. It's a thank-you card. I say, Oh, a flag and a heart! Thank you. I like it! わあ、せんせい とっても うれしい！
    Emma voices both Kiko's and her own line with no cue; sounds like Emma calling herself 'Ms. Emma'.

## L100 teacher.segments[8].say  votes=1
before: Birimo says, You're welcome! Clap, clap! ここが ポイント。This is for you の あとに、It's a で なんの カードか つたえると、もっと すてきだよ。
- C [tts] → Birimo says, You're welcome! Clap, clap! ここが ポイント。This is for you の あとに、It's a... で なんの カードか つたえると、もっと すてきだよ。
    Bare 'a で' is read as the letter A by TTS; add the pause.

## L101 conversation.rolePlay.turns[1].answers[1].reply.en  votes=1
before: No! It's a crab! Look!
- A [kid] → Good guess! It's a crab! Look!
    The child's guess (spider has legs) fits the hint; a warm partner says 'Good guess!' rather than a flat 'No!' to the child's answer.

## L101 conversation.rolePlay.turns[1].answers[1].reply.ja  votes=1
before: ちがう！ カニだよ！ ほら！
- A [kid] → おしい！ カニだよ！ ほら！
    Match the softened English reply.

## L101 conversation.rolePlay.turns[2].answers[1].reply.en  votes=1
before: No! It's a toy mouse! Squeak!
- A [kid] → Good guess! It's a toy mouse! Squeak!
    A ball is a reasonable guess for 'soft and small'; praise the try instead of 'No!'.

## L101 conversation.rolePlay.turns[2].answers[1].reply.ja  votes=1
before: ちがう！ ねずみの おもちゃ！ チュー！
- A [kid] → おしい！ ねずみの おもちゃ！ チュー！
    Match the softened English reply.

## L101 teacher.segments[0].subtitleJa  votes=1
before: みんな、こんにちは！ なぞなぞやまへ ようこそ！ くらい どうくつに、ふしぎな はこが ひとつ。なにが はいってるかな？
- B [consistency] → みんな、こんにちは！ なぞなぞの どうくつへ ようこそ！ くらい どうくつに、ふしぎな はこが ひとつ。なにが はいってるかな？
    Matches the say change; the children have been on Riddle Mountain since L91.

## L101 teacher.segments[0].subtitleEn  votes=1
before: Hello, everyone! Welcome to Riddle Mountain!
- B [consistency] → Hello, everyone! Welcome to the riddle cave!
    Matches the say change.

## L101 teacher.segments[1].say  votes=1
before: Today's goal. What's this? It's a crab. きょうは、これ なあに？ と きいて、It's a で こたえる れんしゅう。わからない ときは、I don't know. で だいじょうぶ！
- C [tts] → Today's goal. What's this? It's a crab. きょうは、これ なあに？ と きいて、It's a... で こたえる れんしゅう。わからない ときは、I don't know. で だいじょうぶ！
    Bare 'a で' is read as the letter A by TTS; add the pause (seg17 already uses It's a...).

## L101 teacher.segments[19].say  votes=1
before: I don't know! わからない ときは、しょうじきに いえば いいんだよ。なかみが わかったら、It's a で こたえようね。Great thinking!
- C [tts] → I don't know! わからない ときは、しょうじきに いえば いいんだよ。なかみが わかったら、It's a... で こたえようね。Great thinking!
    Bare 'a で' is read as the letter A by TTS; add the pause.

## L102 conversation.rolePlay.turns[0].answers[0].ja  votes=1
before: ヒントを ちょうだい。
- B [consistency] → ヒントを ください。
    'Hint, please.' is taught as 'ヒントを ください。' (expressions, dialog, segments that say please = ていねい); keep the child's answer the same.

## L103 teacher.segments[1].say  votes=1
before: Today's goal. Is it a frog? Yes, it is. No, it isn't. きょうは、Is it a で あてる しつもん。そうなら Yes, it is. ちがうなら No, it isn't. だよ。
- C [tts] → Today's goal. Is it a frog? Yes, it is. No, it isn't. きょうは、Is it a... で あてる しつもん。そうなら Yes, it is. ちがうなら No, it isn't. だよ。
    Bare 'a で' is read as the letter A by TTS; add the pause (seg16 already uses Is it a...).

## L104 conversation.lines[4].ja  votes=1
before: ブッブー！
- A [ja] → プップー！
    In a Japanese quiz, ブッブー is the 'wrong answer' buzzer; a truck horn is プップー. Kids will hear it as 'wrong'.

## L104 conversation.rolePlay.turns[2].partner.ja  votes=1
before: きいて！ ブッブー！ なんだろう？
- A [ja] → きいて！ プップー！ なんだろう？
    ブッブー sounds like the quiz 'wrong' buzzer; use the horn sound プップー.

## L104 teacher.segments[4].subtitleJa  votes=1
before: truck は「トラック」、ブッブー！ train は「でんしゃ」、ガタンゴトン！
- A [ja] → truck は「トラック」、プップー！ train は「でんしゃ」、ガタンゴトン！
    ブッブー reads as the 'wrong answer' buzzer in a quiz lesson; horn is プップー.

## L104 teacher.segments[6].subtitleJa  votes=1
before: リコちゃん「もう 1つ ヒントを ください。」 エマせんせい「ブッブー！」 キコちゃん「わかった！ トラックだ！」
- A [ja] → リコちゃん「もう 1つ ヒントを ください。」 エマせんせい「プップー！」 キコちゃん「わかった！ トラックだ！」
    Here it looks like Ms. Emma buzzes Riko as wrong right after she asks for a hint; use the horn sound プップー.

## L104 conversation.rolePlay.turns[1].answers[0].ja  votes=1
before: もう ひとつ ヒントを ちょうだい。
- B [consistency] → もう ひとつ ヒントを ください。
    'One more hint, please.' is taught as 'もう 1つ ヒントを ください。'; keep the child's answer the same.

## L104 conversation.rolePlay.turns[1].answers[1].ja  votes=1
before: ヒント ちょうだい！
- B [consistency] → ヒントを ください！
    'Hint, please.' = 'ヒントを ください' since L102.

## L104 conversation.rolePlay.turns[3].answers[1].ja  votes=1
before: もう ひとつ ヒントを ちょうだい。
- B [consistency] → もう ひとつ ヒントを ください。
    Same target expression; keep the taught translation.

## L105 teacher.segments[0].subtitleEn  votes=1
before: Boys and girls! Welcome to the big show!
- A [kid] → Hello, everyone! Welcome to the big show!
    Match the say line.

## L105 teacher.segments[11].subtitleJa  votes=1
before: あっ、ちがった！ もう いちど やって。かった ひとを おうえん しよう！
- B [kid] → あっ、おしい！ もう いちど やって。かった ひとを おうえん しよう！
    Matches the say change ('Good try!' = 'おしい！' as taught in L104).

## L105 conversation.rolePlay.turns[1].answers[1].reply.en  votes=1
before: Close! It's a crab!
- B [consistency] → Good try! It's a crab!
    A fish is not 'close' to a crab; the ja is 'おしい！', which the previous lesson taught as 'Good try!'.

## L105 conversation.rolePlay.turns[0].answers[0].ja  votes=1
before: ヒントを ちょうだい。
- B [consistency] → ヒントを ください。
    'Hint, please.' is 'ヒントを ください。' in this lesson's expressions and dialog.

## L105 conversation.rolePlay.turns[2].answers[1].ja  votes=1
before: ヒントを ちょうだい。
- B [consistency] → ヒントを ください。
    Same target expression; keep the taught translation.

## L106 conversation.rolePlay.turns[2].answers[0].reply.en  votes=1
before: Yes! Hello, Squirrel!
- B [en] → Oh! Hello, Squirrel!
    "Yes!" answers a yes/no question, but the partner asked "Who lives here?" (open question, no right answer); models a wrong reply pattern.

## L106 conversation.rolePlay.turns[2].answers[0].reply.ja  votes=1
before: そう！ こんにちは、リスさん！
- B [en] → あっ！ こんにちは、リスさん！
    Match the EN fix.

## L106 conversation.rolePlay.turns[2].answers[1].reply.en  votes=1
before: Yes! Hello, Monkey!
- B [en] → Oh! Hello, Monkey!
    Same: "Yes!" does not answer "Who lives here?".

## L106 conversation.rolePlay.turns[2].answers[1].reply.ja  votes=1
before: そう！ こんにちは、おさるさん！
- B [en] → あっ！ こんにちは、おさるさん！
    Match the EN fix.

## L106 teacher.segments[8].say  votes=1
before: Who は「だれ」。Who are you? で「あなたは だれ？」。こたえは I'm a の あとに どうぶつの なまえ。あいさつ するなら、Hello, Rabbit! と よびかけてね。
- C [tts] → Who は「だれ」。Who are you? で「あなたは だれ？」。こたえは I'm a rabbit みたいに、さいごに どうぶつの なまえ。あいさつ するなら、Hello, Rabbit! と よびかけてね。
    A bare article 'a' right before Japanese (or a comma) is often read as the letter name 'エー' by TTS. Using a full example phrase avoids the stray 'a'.

## L106 teacher.segments[7].say  votes=1
before: I'm a rabbit. Hop, hop! でてきたのは、うさぎの キコちゃん。Who are you? I'm a bird. Tweet, tweet! I'm on a twig. ビリモは、えだの うえの とり だね。
- C [tts] → I'm a rabbit. Hop, hop! でてきたのは、うさぎの キコちゃん。ハルくんが きくよ。Who are you? I'm a bird. Tweet, tweet! I'm on a twig. ビリモは、えだの うえの とり だね。
    With no cue, the listener hears Kiko's line and then 'Who are you?' and thinks Kiko is asking. The subtitle shows Haru. Segment 6 uses the same kind of cue (リコちゃんが きいたよ).

## L107 conversation.rolePlay.turns[0].answers[0].reply.en  votes=1
before: Hello, kitty! Meow!
- A [kid] → Hi, kitty! Meow!
    "Hello, kitty!" reads and sounds like the brand name Hello Kitty to any US parent/teacher; avoid brand echoes.

## L107 conversation.rolePlay.turns[0].answers[0].reply.ja  votes=1
before: こんにちは、ねこちゃん！ ニャー！
- A [consistency] → やあ、ねこちゃん！ ニャー！
    Keep JA in line with the EN change away from "Hello, kitty!".

## L107 teacher.segments[1].say  votes=1
before: Today's goal. Are you a cat? Yes, I am. No, I'm not. あなたは ねこ？ と きいて、そうなら Yes, I am. ちがうなら No, I'm not. で こたえるよ。
- C [tts] → Today's goal. Are you a cat? Yes, I am. No, I'm not. あなたは ねこ？ と きいて、そうなら Yes, I am. ちがうなら No, I'm not で こたえるよ。
    A period right before a Japanese particle makes TTS end the sentence, pause, and start again on the particle (risk of は→'ha', or a choppy stray particle). Same issue as in the W3b TTS findings.

## L107 teacher.segments[8].say  votes=1
before: Are you は「あなたは 〜？」。そうなら Yes, I am. ちがうなら No, I'm not. そのあとに I'm a dog. と ほんとうの こたえを いうと、もっと よく つたわるよ。
- C [tts] → Are you は「あなたは 〜？」。そうなら Yes, I am. ちがうなら No, I'm not. そのあとに I'm a dog と ほんとうの こたえを いうと、もっと よく つたわるよ。
    A period right before a Japanese particle makes TTS end the sentence, pause, and start again on the particle (risk of は→'ha', or a choppy stray particle). Same issue as in the W3b TTS findings.

## L107 teacher.segments[17].say  votes=1
before: Your turn! Are you a cat? あなたは ねこ？ じぶんの おめんを きめて、Yes, I am. か No, I'm not. で こたえてね。
- C [tts] → Your turn! Are you a cat? あなたは ねこ？ じぶんの おめんを きめて、Yes, I am か No, I'm not で こたえてね。
    A period right before a Japanese particle makes TTS end the sentence, pause, and start again on the particle (risk of は→'ha', or a choppy stray particle). Same issue as in the W3b TTS findings.

## L108 teacher.segments[8].say  votes=1
before: Guess who! は「だれでしょう？」。クイズを だす ときの あいことば だよ。こたえる ときは Are you a...? さいごに I'm a duck. と しょうたいを あかそう。
- C [tts] → Guess who! は「だれでしょう？」。クイズを だす ときの あいことば だよ。こたえる ときは Are you a...? さいごに I'm a duck と しょうたいを あかそう。
    A period right before a Japanese particle makes TTS end the sentence, pause, and start again on the particle (risk of は→'ha', or a choppy stray particle). Same issue as in the W3b TTS findings.

## L109 teacher.segments[19].subtitleJa  votes=1
before: こたえは Come with me! てまねき して さそおう。おはなしの じょうずな よみて だね！
- B [ja] → こたえは Come with me! てまねき して さそおう。おはなしが じょうずだね！
    "おはなしの じょうずな よみて" is stiff translationese for a 6-year-old; simple praise matches "wonderful storyteller".

## L109 teacher.segments[9].say  votes=1
before: Sound time! きょうは 3つの おとの ブレンドに チャレンジ。s-t-r で str、s-p-r で spr、s-c-r で scr。Str, spr, scr.
- C [tts] → Sound time! きょうは 3つの おとの ブレンドに チャレンジ。s と t と r、s と p と r、s と c と r を くっつけるよ。
    Bare clusters are read unpredictably by TTS ('str' is a common abbreviation for 'street'; 'spr'/'scr' get spelled or mangled), and 's-t-r' may be read with 'minus'. The next segment says the real words. Same fix as the L90 letter-list finding.

## L109 teacher.segments[8].say  votes=1
before: Come with me! は「いっしょに おいで」。てまねきを しながら いおう。Let's go together. は「いっしょに いこう」。みんなを さそう ときに つかうよ。
- C [tts] → Come with me! は「いっしょに おいで」。てまねきを しながら いおう。Let's go together は、「いっしょに いこう」。みんなを さそう ときに つかうよ。
    A period right before a Japanese particle makes TTS end the sentence, pause, and start again on the particle (risk of は→'ha', or a choppy stray particle). Same issue as in the W3b TTS findings.

## L109 teacher.segments[6].say  votes=1
before: Here is a little mouse in the forest. I'm a mouse. Who are you? Hoo, hoo! I'm an owl. Come with me! ふくろうの ハルくんが、いっしょに おいでって さそったよ。
- C [tts] → Here is a little mouse in the forest. ねずみの キコちゃんが きくよ。I'm a mouse. Who are you? Hoo, hoo! I'm an owl. Come with me! ふくろうの ハルくんが、いっしょに おいでって さそったよ。
    Narration, Kiko and Haru run together with no voice cue, so it sounds as if the narrator says 'I'm a mouse'. A short cue makes the change of speaker clear.

## L110 teacher.segments[1].say  votes=1
before: Today's goal. Who are you? I'm a frog. Are you a bear? No, I'm not. この ユニットで ならった ことばで、みんなで げきを するよ。
- A [consistency] → Today's goal. Who are you? I'm a frog. Are you a bear? No, I'm not. この ワールドで ならった ことばで、みんなで げきを するよ。
    "ユニット" appears nowhere else for children; the course says ワールド (seg9 of this lesson says ワールド4).

## L110 teacher.segments[9].say  votes=1
before: Sound time! ワールド4の ブレンドを まぜて よむよ。st, sw, cl, fr, tw, str. 2つ、3つの おとを くっつけてね。
- C [tts] → Sound time! ワールド4の ブレンドを まぜて よむよ。2つ、3つの おとを くっつけてね。
    Bare list of letter clusters: TTS reads 'st' as 'street/saint' and 'str' as 'street', the others as letter names. The next segment says the real words and the subtitleEn keeps the list. Same fix as the L90 finding.

## L110 teacher.segments[8].say  votes=1
before: げきの ポイント。でてきたら Hello! I'm a frog. と じこしょうかい。Who are you? や Are you a...? で きいて、Yes か No で こたえる。おおきな こえで、なりきろう！
- C [tts] → げきの ポイント。でてきたら Hello! I'm a frog と じこしょうかい。Who are you? や Are you a...? で きいて、Yes か No で こたえる。おおきな こえで、なりきろう！
    A period right before a Japanese particle makes TTS end the sentence, pause, and start again on the particle (risk of は→'ha', or a choppy stray particle). Same issue as in the W3b TTS findings.

## L111 conversation.rolePlay.turns[3].answers[1].reply.en  votes=1
before: No, look! It's short! Ha ha!
- A [kid] → Hmm, look again! It's short!
    "No" plus laughing right after the child's answer feels like laughing at the child; a US teacher would redirect gently.

## L111 conversation.rolePlay.turns[3].answers[1].reply.ja  votes=1
before: ちがうよ、みて！ みじかいよ！ あはは！
- A [kid] → うーん、よく みて！ みじかいよ！
    Match the gentler EN reply.

## L111 teacher.segments[6].say  votes=1
before: Let's watch. Kiko says, Look at the snake! Haru says, It's long. It's very long! へびを みて、ながいね、とっても ながい！ very を いれると「とっても」に なるよ。
- B [consistency] → Let's watch. Kiko says, Look at the snake! Haru says, It's long. It's very long! へびを みて、ながいね、とっても ながい！ very を いれると「とても」に なるよ。
    Match expressions[2].ja and the subtitle line (とても ながい).

## L111 teacher.segments[8].say  votes=1
before: Sound time! s の ブレンドの ふりかえり だよ。s と つぎの おとを ぴったり くっつけて よもう。St, sn, sw, sk.
- C [tts] → Sound time! s の ブレンドの ふりかえり だよ。s と つぎの おとを ぴったり くっつけて よもう。
    'St' on its own is read 'Saint' or 'Street' by TTS. The next segment says the words.

## L111 teacher.segments[9].say  votes=1
before: St-u-ck, stuck. Sn-u-g, snug. Sw-i-ng, swing. Sk-u-nk, skunk. さいごの ck、ng、nk も わすれずにね。Your turn!
- C [tts] → S, t, u, ck... stuck. S, n, u, g... snug. S, w, i, ng... swing. S, k, u, nk... skunk. さいごの ck、ng、nk も わすれずにね。Your turn!
    The hyphen chunks are risky for TTS ('St-u-ck' can become 'Saint/Street u ck', 'Dr' becomes 'Doctor', 'Fl' Florida). World 4a uses the comma style ('b, l, o, ck, block!'), which TTS reads cleanly.

## L111 teacher.segments[16].say  votes=1
before: Your turn. ちかくの ものを みてね。えんぴつ？ かみのけ？ ながかったら It's long. みじかかったら It's short. と いってみよう。
- C [tts] → Your turn. ちかくの ものを みてね。えんぴつ？ かみのけ？ ながかったら It's long、みじかかったら It's short と いってみよう。
    A period right before a Japanese particle makes TTS end the sentence, pause, and start again on the particle (risk of は→'ha', or a choppy stray particle). Same issue as in the W3b TTS findings.

## L111 teacher.segments[19].say  votes=1
before: Great walk! きょうは It's long. と It's short. で どうぶつの ようすが いえたね。s の ブレンドも ばっちり。このあと キコちゃんと おはなし してみてね。See you!
- C [tts] → Great walk! きょうは It's long と It's short で どうぶつの ようすが いえたね。s の ブレンドも ばっちり。このあと キコちゃんと おはなし してみてね。See you!
    A period right before a Japanese particle makes TTS end the sentence, pause, and start again on the particle (risk of は→'ha', or a choppy stray particle). Same issue as in the W3b TTS findings.

## L112 teacher.segments[9].say  votes=1
before: Sl-o-th, sloth. Fl-a-sh, flash. Cl-u-ck, cluck. Bl-u-sh, blush. さいごの th、sh、ck も よめるね。Your turn!
- C [tts] → S, l, o, th... sloth. F, l, a, sh... flash. C, l, u, ck... cluck. B, l, u, sh... blush. さいごの th、sh、ck も よめるね。Your turn!
    The hyphen chunks are risky for TTS ('St-u-ck' can become 'Saint/Street u ck', 'Dr' becomes 'Doctor', 'Fl' Florida). World 4a uses the comma style ('b, l, o, ck, block!'), which TTS reads cleanly.

## L112 teacher.segments[16].say  votes=1
before: Your turn. すきな どうぶつを おもいうかべて。おおきい？ ちいさい？ なにいろ？ It's small and brown. みたいに いってみよう。
- C [tts] → Your turn. すきな どうぶつを おもいうかべて。おおきい？ ちいさい？ なにいろ？ It's small and brown みたいに いってみよう。
    A period right before a Japanese particle makes TTS end the sentence, pause, and start again on the particle (risk of は→'ha', or a choppy stray particle). Same issue as in the W3b TTS findings.

## L112 teacher.segments[7].say  votes=1
before: Kiko says, Look at the sloth. It's small. It's slow. なまけものは ちいさくて ゆっくり。せんせいが ねずみは おおきい？ って きくと、ビリモが No! It's small. Very, very small!
- C [ja] → Kiko says, Look at the sloth. It's small. It's slow. なまけものは ちいさくて ゆっくり。エマせんせいが、ねずみは おおきい？ って きくと、ビリモが No! It's small. Very, very small!
    'せんせいが ねずみは' puts two particles back to back, which is hard to read aloud and parse (TTS runs it together). A comma and the usual name エマせんせい fix the rhythm.

## L113 conversation.lines[4].en  votes=1
before: Ha ha! You're slow, Birimo.
- A [kid] → Ha ha! Nice try, Birimo! You're slow.
    Ms. Emma laughing and flatly contradicting Birimo sounds like teasing; a US teacher would soften it. Keeps "slow" for the quiz.

## L113 conversation.lines[4].ja  votes=1
before: あはは！ビリモは ゆっくりよ。
- A [kid] → あはは！ おしい、ビリモ！ ゆっくりだよ。
    Match the softened EN line.

## L113 teacher.segments[8].say  votes=1
before: Sound time! r の ブレンドの ふりかえり。くちびるを まるく して、したは どこにも つけないで r。Cr, dr, tr, fr.
- C [tts] → Sound time! r の ブレンドの ふりかえり。くちびるを まるく して、したは どこにも つけないで r。
    'Dr' on its own is read 'Doctor' by TTS; 'Cr'/'Fr' may become letter names or abbreviations. The next segment says the words.

## L113 teacher.segments[9].say  votes=1
before: Cr-a-sh, crash. Dr-i-nk, drink. Tr-u-nk, trunk. trunk は ぞうの はな だよ。Fr-o-st, frost. Your turn!
- C [tts] → C, r, a, sh... crash. D, r, i, nk... drink. T, r, u, nk... trunk. trunk は ぞうの はな だよ。F, r, o, st... frost. Your turn!
    The hyphen chunks are risky for TTS ('St-u-ck' can become 'Saint/Street u ck', 'Dr' becomes 'Doctor', 'Fl' Florida). World 4a uses the comma style ('b, l, o, ck, block!'), which TTS reads cleanly.

## L113 teacher.segments[16].say  votes=1
before: Your turn. すきな どうぶつを ひとつ えらんで。はやい？ ゆっくり？ つよい？ It's fast. みたいに いってみよう。
- C [tts] → Your turn. すきな どうぶつを ひとつ えらんで。はやい？ ゆっくり？ つよい？ It's fast みたいに いってみよう。
    A period right before a Japanese particle makes TTS end the sentence, pause, and start again on the particle (risk of は→'ha', or a choppy stray particle). Same issue as in the W3b TTS findings.

## L114 teacher.segments[8].say  votes=1
before: Sound time! いろいろな ブレンドを しわけよう。さいしょの 2つの おとを くっつけるよ。St, bl, tr, tw.
- C [tts] → Sound time! いろいろな ブレンドを しわけよう。さいしょの 2つの おとを くっつけるよ。
    'St' on its own is read 'Saint' or 'Street' by TTS. The next segment says the words.

## L114 teacher.segments[9].say  votes=1
before: St-o-mp, stomp. Bl-i-nk, blink. Tr-o-t, trot. Tw-i-st, twist. tw は くちびるを まるく つきだしてね。Your turn!
- C [tts] → S, t, o, mp... stomp. B, l, i, nk... blink. T, r, o, t... trot. T, w, i, st... twist. tw は くちびるを まるく つきだしてね。Your turn!
    The hyphen chunks are risky for TTS ('St-u-ck' can become 'Saint/Street u ck', 'Dr' becomes 'Doctor', 'Fl' Florida). World 4a uses the comma style ('b, l, o, ck, block!'), which TTS reads cleanly.

## L114 teacher.segments[7].say  votes=1
before: Haru says, My turn! It's big. It's strong. It's gray. Birimo says, It's an elephant! ヒントは It's を つかって、すこしずつ だすのが コツ。こたえは It's a の あとに どうぶつの なまえ だよ。
- C [tts] → Haru says, My turn! It's big. It's strong. It's gray. Birimo says, It's an elephant! ヒントは It's を つかって、すこしずつ だすのが コツ。こたえは It's a snake みたいに、さいごに どうぶつの なまえ だよ。
    A bare article 'a' right before Japanese (or a comma) is often read as the letter name 'エー' by TTS. Using a full example phrase avoids the stray 'a'.

## L115 teacher.segments[16].say  votes=1
before: Your turn, guide! すきな どうぶつを ひとつ えらんで、This is a、It's、It can の じゅんばんで しょうかい してね。
- C [tts] → Your turn, guide! すきな どうぶつを ひとつ えらんで、This is、It's、It can の じゅんばんで しょうかい してね。
    A bare article 'a' right before Japanese (or a comma) is often read as the letter name 'エー' by TTS. Using a full example phrase avoids the stray 'a'.

## L116 teacher.segments[17].say  votes=1
before: Quiz time! 「わたしは ゆうひが すき」は どっち？ I like the sunset. それとも I can swim.
- C [tts] → Quiz time! 「わたしは ゆうひが すき」は どっち？ I like the sunset? それとも I can swim?
    This is a choice question, but both options end with a period, so TTS reads them flat like statements and the quiz ends without a question tone. Other quizzes use '...? Or ...?'.

## L117 teacher.segments[16].say  votes=1
before: Your turn. あなたの たからものは なに？ えや おもちゃ でも いいよ。This is my treasure. から はじめて、なにか、なにいろかも いってね。
- C [tts] → Your turn. あなたの たからものは なに？ えや おもちゃ でも いいよ。This is my treasure から はじめて、なにか、なにいろかも いってね。
    A period right before a Japanese particle makes TTS end the sentence, pause, and start again on the particle (risk of は→'ha', or a choppy stray particle). Same issue as in the W3b TTS findings.

## L117 teacher.segments[7].say  votes=1
before: Kiko says, This is my treasure. It's a rock. It's a heart rock! Birimo says, Wow, a heart! Nice! ただの いしでも、だいじなら たからもの。It's a で なにか、It's で いろや ようす だよ。
- C [tts] → Kiko says, This is my treasure. It's a rock. It's a heart rock! Birimo says, Wow, a heart! Nice! ただの いしでも、だいじなら たからもの。It's a shell で なにか、It's pink で いろや ようす だよ。
    A bare article 'a' right before Japanese (or a comma) is often read as the letter name 'エー' by TTS. Using a full example phrase avoids the stray 'a'. The example is Riko's line from this lesson.

## L118 conversation.rolePlay.turns[2].answers[0].reply.en  votes=1
before: Louder! Great!
- A [en] → Great! Now say it louder!
    Order is odd (correction before praise, and the line right before already praised loudness); US teachers praise first, then coach.

## L118 conversation.rolePlay.turns[2].answers[0].reply.ja  votes=1
before: もっと おおきく！ いいね！
- A [en] → いいね！ もっと おおきな こえで いってみて！
    Match the EN reorder (praise first).

## L118 teacher.segments[1].say  votes=1
before: Today's goal. Cheer for your friends. You can do it! それから、はっぴょうの ときの おねがい、Speak loudly, please. と One more time! が わかるように なろう。
- C [tts] → Today's goal. Cheer for your friends. You can do it! それから、はっぴょうの ときの おねがい、Speak loudly, please と、One more time が わかるように なろう。
    A period right before a Japanese particle makes TTS end the sentence, pause, and start again on the particle (risk of は→'ha', or a choppy stray particle). Same issue as in the W3b TTS findings.

## L118 teacher.segments[19].say  votes=1
before: Great practice today! You can do it! で おうえん できたね。Speak loudly, please. も わかったよ。このあと リコちゃんと おはなし してみてね。See you!
- C [tts] → Great practice today! You can do it! で おうえん できたね。Speak loudly, please も わかったよ。このあと リコちゃんと おはなし してみてね。See you!
    A period right before a Japanese particle makes TTS end the sentence, pause, and start again on the particle (risk of は→'ha', or a choppy stray particle). Same issue as in the W3b TTS findings.

## L119 teacher.segments[0].subtitleJa  votes=1
before: みんな、やあ！ おかの うえ。いい ながめ！ リコちゃんの はっぴょうが おわったよ。はくしゅ！ きょうは しつもんタイム！
- A [ja] → やあ、みんな！ おかの うえ。いい ながめ！ リコちゃんの はっぴょうが おわったよ。はくしゅ！ きょうは しつもんタイム！
    "みんな、やあ！" is unnatural word order; L113 uses the natural "やあ、みんな！".

## L119 teacher.segments[16].say  votes=1
before: Your turn. What color do you like? あなたの すきな いろで こたえてね。I like blue. みたいに いってみよう。
- C [tts] → Your turn. What color do you like? あなたの すきな いろで こたえてね。I like blue みたいに いってみよう。
    A period right before a Japanese particle makes TTS end the sentence, pause, and start again on the particle (risk of は→'ha', or a choppy stray particle). Same issue as in the W3b TTS findings.

## L119 teacher.segments[17].say  votes=1
before: Quiz time! リコちゃんに Do you like snakes? と きいたら、なんて こたえた？ Yes, I do! それとも No, I don't.
- C [tts] → Quiz time! リコちゃんに Do you like snakes? と きいたら、なんて こたえた？ Yes, I do? それとも No, I don't?
    Choice question read as two statements (flat ending on 'No, I don't.'), so the child does not hear that a choice is being asked. Other quizzes end the options with '?'.

## L120 conversation.scene  votes=1
before: The Grade 3 presentation at the top of Riddle Mountain
- B [level] → The World 4 presentation at the top of Riddle Mountain
    Keep scene consistent with sceneJa; no grade label for 1st-grade learners.

## L120 school.topic  votes=1
before: まとめ：3ねんせい はっぴょうかい（ワールド4 ぜんぶ）
- B [level] → まとめ：はっぴょうかい（ワールド4 ぜんぶ）
    If shown, "3ねんせい" mislabels the child; grade belongs only in school.grade.

## L120 conversation.rolePlay.turns[0].partner.en  votes=1
before: Welcome to the show on the mountaintop! Who are you?
- B [en] → Welcome to the show on the mountaintop! What's your name?
    "Who are you?" was taught for animal role-play; said to a classmate introducing themselves it sounds blunt. aiTask.starterEn has the same line.

## L120 conversation.rolePlay.turns[0].partner.ja  votes=1
before: やまの てっぺんの はっぴょうかいへ ようこそ！ あなたは だれ？
- B [en] → やまの てっぺんの はっぴょうかいへ ようこそ！ なまえは？
    Match the EN fix.

## L120 teacher.segments[8].say  votes=1
before: Sound time! ワールド4の おとの そうまとめ。さいしょの ブレンド、st, cl, fr, tw. Stop. Clap. Frog. Twin.
- C [tts] → Sound time! ワールド4の おとの そうまとめ。さいしょの ブレンドから。Stop. Clap. Frog. Twin.
    Bare cluster list ('st' read as 'street/saint'). The words Stop, Clap, Frog, Twin right after carry the sounds; this matches subtitleJa.

## L120 teacher.segments[4].say  votes=1
before: Presentation. ながい ことばだね。pre-sen-ta-tion。presentation は はっぴょう。Presentation!
- C [tts] → Presentation. ながい ことばだね。pre, sen, ta, tion。presentation は はっぴょう。Presentation!
    TTS reads the hyphens unpredictably (as 'minus', or by gluing the parts back together), so the syllables are lost. The comma style is used elsewhere for splitting words (Sun, set).
