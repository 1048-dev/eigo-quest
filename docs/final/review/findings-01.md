# world 01: 指摘 132（欄 94・2人 いじょう 37・objective 27）

## L5 teacher.segments[9].say  votes=2 OBJ
before: もう ひとつ。t-i-p は tip。そして s-a-t は sat。おとを かえると、ちがう ことばに なるんだね。おもしろい！
- A* [objective] → もう ひとつ。t-i-p は tip。そして t-a-p は tap。まんなかの おとを かえると、ちがう ことばに なるんだね。おもしろい！
    tip vs sat share no sounds, so the example does not show 'change one sound, get a new word' (subtitleJa talks about changing one sound); tip/tap does
- B [level] → もう ひとつ。s-a-t は sat。そして s-i-t は sit。まんなかの おとを かえると、ちがう ことばに なるんだね。おもしろい！
    tip vs sat changes every sound, so it doesn't show 'change one sound, get a new word'; sat/sit is a real minimal pair (and is used in the quiz).

## L5 teacher.segments[9].subtitleEn  votes=2 OBJ
before: tip, sat
- A* [objective] → tip, tap
    Match the corrected minimal-pair example in say
- B [level] → sat, sit
    Match the minimal-pair fix in the say line.

## L11 phonics.sounds  votes=2 OBJ
before: /ɒ/
- A* [en] → /ɑ/
    /ɒ/ is the British short o; in American English (product standard) octopus/ox/on use /ɑ/, which also matches the tip 'アに ちかい おと'. (seg[8].say reads the symbol too)
- B* [objective] → /ɑ/
    /ɒ/ is the British vowel; in American English short o (on, off, ox, octopus) is /ɑ/, which also fits the tip 「アに ちかい」.

## L24 teacher.segments[18].say  votes=2 OBJ
before: きょうは あそびの ことばと Let's play で ともだちを さそえたね。Throw, catch, kick も げんきいっぱい。w の おとも ばっちり！ このあと ハルくんを あそびに さそって みてね。See you later!
- A* [objective] → きょうは あそびの ことばと Let's play で ともだちを さそえたね。Throw, catch, kick も げんきいっぱい。w の おとも ばっちり！ このあと キコちゃんと あそんで みてね。See you later!
    The role-play partner is Kiko (aiTask.goalJa キコと), not Haru; also in the role-play the partner invites the child, so 'invite' does not fit.
- B* [objective] → きょうは あそびの ことばと Let's play で ともだちを さそえたね。Throw, catch, kick も げんきいっぱい。w の おとも ばっちり！ このあと キコちゃんを あそびに さそって みてね。See you later!
    Wrong partner: the role-play partner is Kiko (aiTask.goalJa キコと), not Haru.

## L24 teacher.segments[18].subtitleJa  votes=2 OBJ
before: きょうは あそびの ことばと Let's play ～. が できたね。w の おとも ばっちり！ このあと ハルくんを あそびに さそって みてね。またね！
- A* [objective] → きょうは あそびの ことばと Let's play ～. が できたね。w の おとも ばっちり！ このあと キコちゃんと あそんで みてね。またね！
    Wrong partner name: the role-play is with Kiko.
- B* [objective] → きょうは あそびの ことばと Let's play ～. が できたね。w の おとも ばっちり！ このあと キコちゃんを あそびに さそって みてね。またね！
    Wrong partner: the role-play is with Kiko.

## L24 teacher.segments[18].subtitleEn  votes=2 OBJ
before: Awesome! Invite Haru to play next. See you later!
- A* [objective] → Awesome! Play with Kiko next. See you later!
    Wrong partner name: the role-play is with Kiko.
- B* [objective] → Awesome! Invite Kiko to play next. See you later!
    Wrong partner: the role-play is with Kiko.

## L26 quiz-template  votes=2 OBJ
before: [phonics_sound] さいしょの おとは どれ？ → *b / c / f / e ／ 解説: box は「b」の おとで はじまるよ。x は ことばの おわりで「クス」。box, fox, six！
- A* [quiz] → For an end-of-word focus like x, ask 'さいごの おとは どれ？' with x as the answer (e.g. box → *x), or skip phonics_sound for this lesson.
    The lesson's sound x is word-final, so asking the first sound (b, f, s, m) never tests x, and the explanation about x does not match the answer.
- B* [quiz] → When the focus sound is word-final (x), ask about the last sound: さいごの おとは どれ？ → *x ／ 解説: box は「x」の おと「クス」で おわるよ。
    None of the x-lesson phonics questions test x: they ask for the first sound (b/f/s/m), while the 解説 talks about x at the end. This is confusing and does not check the target.

## L27 teacher.segments[18].say  votes=2 OBJ
before: きょうは run, jump, swim, dance, sing を おぼえて、I can で できる ことを いえたね。y の おとも げんきいっぱい！ このあと ハルくんに できる ことを じまん してみてね。See you!
- A* [objective] → きょうは run, jump, swim, dance, sing を おぼえて、I can で できる ことを いえたね。y の おとも げんきいっぱい！ このあと ビリモに できる ことを じまん してみてね。See you!
    The role-play partner is Birimo (goalJa ビリモと; partner says 'Yes, I can! Look! I'm flying!'), not Haru.
- B* [objective] → きょうは run, jump, swim, dance, sing を おぼえて、I can で できる ことを いえたね。y の おとも げんきいっぱい！ このあと ビリモに できる ことを じまん してみてね。See you!
    Wrong partner: the role-play is with Birimo (goalJa ビリモと, 'Can you fly?'), not Haru.

## L27 teacher.segments[18].subtitleJa  votes=2 OBJ
before: きょうは うごきの ことばと I can ～. が できたね。y の おとも ばっちり！ このあと ハルくんに できる ことを じまん してね。またね！
- A* [objective] → きょうは うごきの ことばと I can ～. が できたね。y の おとも ばっちり！ このあと ビリモに できる ことを じまん してね。またね！
    Wrong partner name: the role-play is with Birimo.
- B* [objective] → きょうは うごきの ことばと I can ～. が できたね。y の おとも ばっちり！ このあと ビリモに できる ことを じまん してね。またね！
    Wrong partner: the role-play is with Birimo.

## L27 teacher.segments[18].subtitleEn  votes=2 OBJ
before: You can do it! Tell Haru what you can do next. See you!
- A* [objective] → Great job! Tell Birimo what you can do next. See you!
    Wrong partner name (Birimo); also 'You can do it!' is encouragement before a task, not wrap-up praise, and the say does not contain it.
- B* [objective] → You can do it! Tell Birimo what you can do next. See you!
    Wrong partner: the role-play is with Birimo.

## L29 teacher.segments[18].say  votes=2 OBJ
before: きょうは please, thank you, you're welcome の まほうの ことばを つかえたね。qu の クワッも じょうず。あしたから おうちでも つかって みてね。このあと リコちゃんと おやつの じかんに おはなし してね。Bye-bye!
- A* [objective] → きょうは please, thank you, you're welcome の まほうの ことばを つかえたね。qu の クワッも じょうず。あしたから おうちでも つかって みてね。このあと キコちゃんと おやつの じかんに おはなし してね。Bye-bye!
    The role-play partner is Kiko (goalJa キコと; answers 'Thank you, Kiko!'), not Riko.
- B* [objective] → きょうは please, thank you, you're welcome の まほうの ことばを つかえたね。qu の クワッも じょうず。あしたから おうちでも つかって みてね。このあと キコちゃんと おやつの じかんに おはなし してね。Bye-bye!
    Wrong partner: the role-play is with Kiko (goalJa キコと, 'Thank you, Kiko!'), not Riko.

## L29 teacher.segments[18].subtitleJa  votes=2 OBJ
before: きょうは まほうの マナーの ことばが つかえたね。qu の おとも じょうず。おうちでも つかって みてね。このあと リコちゃんと おはなし してね。バイバイ！
- A* [objective] → きょうは まほうの マナーの ことばが つかえたね。qu の おとも じょうず。おうちでも つかって みてね。このあと キコちゃんと おはなし してね。バイバイ！
    Wrong partner name: the role-play is with Kiko.
- B* [objective] → きょうは まほうの マナーの ことばが つかえたね。qu の おとも じょうず。おうちでも つかって みてね。このあと キコちゃんと おはなし してね。バイバイ！
    Wrong partner: the role-play is with Kiko.

## L29 teacher.segments[18].subtitleEn  votes=2 OBJ
before: Well done! Have snack time with Riko next. Bye-bye!
- A* [objective] → Well done! Have snack time with Kiko next. Bye-bye!
    Wrong partner name: the role-play is with Kiko.
- B* [objective] → Well done! Have snack time with Kiko next. Bye-bye!
    Wrong partner: the role-play is with Kiko.

## L3 teacher.segments[0].say  votes=2
before: Good morning! おはよう、みんな。きのうは Goodbye. を ならったね。きょうは あった ときに「げんき？」と きく ことばを れんしゅう するよ。
- A [consistency] → Good morning! おはよう、みんな。まえの レッスンでは Goodbye. を ならったね。きょうは あった ときに「げんき？」と きく ことばを れんしゅう するよ。
    'きのう' assumes L2 was done yesterday; L2/L4 say 'まえの レッスン'
- B [consistency] → Good morning! おはよう、みんな。まえの レッスンでは Goodbye. を ならったね。きょうは あった ときに「げんき？」と きく ことばを れんしゅう するよ。
    The previous lesson was not necessarily yesterday; L2 and other lessons say まえの レッスン.

## L3 teacher.segments[0].subtitleJa  votes=2
before: おはよう！ きのうは「さようなら」を ならったね。きょうは「げんき？」の ききかただよ。
- A [consistency] → おはよう！ まえは「さようなら」を ならったね。きょうは「げんき？」の ききかただよ。
    Same 'きのう' assumption; the child may not have done L2 yesterday
- B [consistency] → おはよう！ まえは「さようなら」を ならったね。きょうは「げんき？」の ききかただよ。
    Same as the say line: the child may not have done L2 yesterday.

## L5 recap.highlightsJa[2]  votes=2
before: あしたは まとめテスト。がんばろう！
- A [consistency] → つぎは まとめテスト。がんばろう！
    'あした' assumes the next session is tomorrow; children study on their own schedule
- B [consistency] → つぎは まとめテスト。がんばろう！
    The test gate comes right after this lesson, not necessarily tomorrow.

## L5 teacher.segments[6].say  votes=3
before: さいごは See you, Riko! Bye-bye! で おわかれ。あいさつ、なまえ、きもち、おわかれ。ぜんぶ つながると、ちゃんとした かいわに なるね。Hello. I'm Kiko. I'm happy.
- A [level] → さいごは See you, Riko! Bye-bye! で おわかれ。あいさつ、なまえ、きもち、おわかれ。ぜんぶ つながると、ちゃんとした かいわに なるね。キコちゃんなら、こう いうよ。Hello. I'm Kiko. I'm happy.
    Kiko's line appears with no lead-in right after the Birimo/Riko dialog; child can't tell who is speaking or why
- B [level] → さいごは See you, Riko! Bye-bye! で おわかれ。あいさつ、なまえ、きもち、おわかれ。ぜんぶ つながると、ちゃんとした かいわに なるね。キコちゃんも じこしょうかい するよ。Hello. I'm Kiko. I'm happy.
    Kiko's line appears with no lead-in right after the Riko/Birimo dialog, so the child can't tell who is speaking or why.
- C [tts] → さいごは See you, Riko! Bye-bye! で おわかれ。あいさつ、なまえ、きもち、おわかれ。ぜんぶ つながると、ちゃんとした かいわに なるね。キコちゃんなら こう いうよ。Hello. I'm Kiko. I'm happy.
    Emma's voice ends with 'I'm Kiko' and no lead-in, so it sounds as if Emma calls herself Kiko. Add a short lead-in that says it is Kiko's line.

## L8 conversation.rolePlay.turns[2].answers[1].reply.en  votes=2
before: Right! One funny nose!
- A [kid] → Right! One little nose!
    Calling the child's real nose 'funny' can feel like teasing; a US teacher would keep it kind
- B [kid] → Right! One cute nose!
    The child is pointing at their own nose; calling it 'funny' can feel like teasing.

## L8 conversation.rolePlay.turns[2].answers[1].reply.ja  votes=2
before: そうだね！ おもしろい はなが 1つ！
- A [kid] → そうだね！ かわいい はなが 1つ！
    Match the softened English; avoid calling the child's nose おもしろい
- B [kid] → そうだね！ かわいい はなが 1つ！
    Same as the EN reply: 「おもしろい はな」 about the child's own nose can sound like teasing.

## L12 teacher.segments[8].say  votes=2
before: k の ことばも いってみよう。kite, key. kite は「たこ」、key は「かぎ」。こえを ださずに、いきだけで「クッ」だよ。
- A [consistency] → k の ことばも いってみよう。kite, key. kite は そらに あげる「たこ」、key は「かぎ」。こえを ださずに、いきだけで「クッ」だよ。
    L11 just taught octopus = 'たこ'; plain 'たこ' for kite is ambiguous for a 6-year-old
- B [ja] → k の ことばも いってみよう。kite, key. kite は そらに あげる「たこ」、key は「かぎ」。こえを ださずに、いきだけで「クッ」だよ。
    In L11 octopus = 「たこ」; with no kanji, kite = 「たこ」 is ambiguous. Say which たこ.

## L12 teacher.segments[8].subtitleJa  votes=2
before: kite（たこ）、key（かぎ）。いきだけで「クッ」。
- A [consistency] → kite（そらに あげる たこ）、key（かぎ）。いきだけで「クッ」。
    Disambiguate kite from octopus (also 'たこ' in L11)
- B [ja] → kite（そらに あげる たこ）、key（かぎ）。いきだけで「クッ」。
    Separates kite (たこ) from octopus (たこ, L11) in kana-only text.

## L12 conversation.rolePlay.turns[1].answers[0].ja  votes=2
before: これは じぶんの はな。
- A [ja] → これは わたしの はな。
    Japanese children don't say 'じぶんの はな' for 'my nose'; expressions[0].ja uses 'わたしの'
- B [ja] → これは わたしの はな。
    No child says 「じぶんの はな」 about their own nose; school.expressions[0].ja already uses 「わたしの はなです」.

## L12 conversation.rolePlay.turns[1].answers[1].ja  votes=2
before: これは じぶんの くち。
- A [ja] → これは わたしの くち。
    Same: 'じぶんの' is unnatural for 'my'; match expressions[0].ja
- B [ja] → これは わたしの くち。
    Same: 「じぶんの」 is unnatural first-person speech; match the lesson's 「わたしの」.

## L12 conversation.rolePlay.turns[1].answers[2].ja  votes=2
before: これは じぶんの 〇〇。
- A [ja] → これは わたしの 〇〇。
    Same: 'じぶんの' is unnatural for 'my'; match expressions[0].ja
- B [ja] → これは わたしの 〇〇。
    Same: 「じぶんの」 is unnatural first-person speech; match the lesson's 「わたしの」.

## L13 conversation.rolePlay.turns[0].answers[1].reply.en  votes=2
before: No, it's a pencil! Look!
- A [kid] → Oh, it's a pencil! Look!
    A flat 'No,' to a child's guess is discouraging (the child couldn't see in the bag); keep it gentle
- B [kid] → Good guess! It's a pencil! Look!
    The child is guessing an unseen item, so a flat 'No' feels like failure; rephrase as a near-miss, as turns[1].answers[2] does.

## L13 conversation.rolePlay.turns[1].answers[1].reply.en  votes=2
before: No, it's a book! Look!
- A [kid] → Oh, it's a book! Look!
    Same: avoid a flat 'No,' after a guessing-game answer
- B [kid] → Good guess! It's a book! Look!
    Same: don't answer a child's reasonable guess with 'No'.

## L15 conversation.rolePlay.turns[0].answers[0].ja  votes=2
before: じぶんの ばん！
- A [ja] → わたしの ばん！
    'じぶんの ばん' is unnatural for 'My turn!'; vocab/expressions use 'わたしの ばん'
- B [ja] → わたしの ばん！
    A child would not say 「じぶんの ばん！」; vocab, the expression, and the recap all give My turn! = 「わたしの ばん！」.

## L15 conversation.rolePlay.turns[0].partner.ja  votes=2
before: 「エマが いいました」ゲームを しよう！ だれから？
- A [consistency] → 「エマせんせいが いいました」ゲームを しよう！ だれから？
    The game is named 'エマせんせいが いいました' everywhere else; kids calling the teacher just 'エマ' is also off
- B [consistency] → 「エマせんせいが いいました」ゲームを しよう！ だれから？
    The rest of the lesson calls the game 「エマせんせいが いいました」; kids calling the teacher plain 「エマ」 is also impolite in Japanese.

## L15 conversation.rolePlay.turns[1].answers[0].ja  votes=2
before: エマが いいました、あたまを さわって！
- A [consistency] → エマせんせいが いいました、あたまを さわって！
    Match the game name used in expressions/lines/segments
- B [consistency] → エマせんせいが いいました、あたまを さわって！
    Match school.expressions and the dialog (「エマせんせいが いいました」).

## L15 conversation.rolePlay.turns[1].answers[1].ja  votes=2
before: エマが いいました、ほんを ひらいて！
- A [consistency] → エマせんせいが いいました、ほんを ひらいて！
    Match the game name used in expressions/lines/segments
- B [consistency] → エマせんせいが いいました、ほんを ひらいて！
    Match school.expressions and the dialog (「エマせんせいが いいました」).

## L15 conversation.rolePlay.turns[2].answers[0].reply.ja  votes=2
before: あーん！ あっ！「エマが いいました」って いってない！
- A [consistency] → あーん！ あっ！「エマせんせいが いいました」って いってない！
    Match the game name used in expressions/lines/segments
- B [consistency] → あーん！ あっ！「エマせんせいが いいました」って いってない！
    Match the game name used everywhere else in the lesson.

## L17 teacher.segments[6].say  votes=2
before: It's a lion. は「ライオンだよ」。elephant の ように ア、エ、イ、オ、ウ の おとで はじまる ときは an に なって It's an elephant. It's big! は「おおきい！」、It's small. は「ちいさい」。おおきい ときは りょうてを ひろげて、ちいさい ときは ゆびで ちょっぴり。からだも つかうと たのしいよ。
- B [level] → It's a lion. は「ライオンだよ」。elephant の ように はじめが ア・イ・ウ・エ・オ に にた おとの ときは an に なって It's an elephant. It's big! は「おおきい！」、It's small. は「ちいさい」。おおきい ときは りょうてを ひろげて、ちいさい ときは ゆびで ちょっぴり。からだも つかうと たのしいよ。
    'ア、エ、イ、オ、ウ' is the a-e-i-o-u letter order in katakana: an odd order for a Japanese child, and 'u'→ウ is misleading (umbrella starts with an ア-like sound). Say 'similar to the vowel sounds' in the familiar order.
- C [tts] → It's a lion. は「ライオンだよ」。elephant の ように ア、エ、イ、オ、ウ の おとで はじまる ときは an に なるよ。It's an elephant. そして It's big! は「おおきい！」、It's small. は「ちいさい」。おおきい ときは りょうてを ひろげて、ちいさい ときは ゆびで ちょっぴり。からだも つかうと たのしいよ。
    No sentence break before the English example ('an に なって It's an elephant.'), and 'It's big!' runs straight on from it, so the ear hears 'It's an elephant. It's big!' as one example. Adding a break and そして gives a clean pause.

## L23 teacher.segments[4].say  votes=2
before: grandma. grandma は「おばあちゃん」。grandpa. grandpa は「おじいちゃん」。こしを まげて、つえを つく まねを しても いいね。grandma, grandpa.
- B [kid] → grandma. grandma は「おばあちゃん」。grandpa. grandpa は「おじいちゃん」。にっこり てを ふる まねを しても いいね。grandma, grandpa.
    Acting out a bent back and a cane is an age stereotype. Grandparents of 6-year-olds are usually active, and children may copy it as a mocking gesture.
- C [kid] → grandma. grandma は「おばあちゃん」。grandpa. grandpa は「おじいちゃん」。grandma, grandpa.
    Acting out grandparents as bent over with a cane is an age stereotype; many children's grandparents are active. Dropping that one sentence is the smallest fix.

## L29 conversation.rolePlay.turns[0].partner.ja  votes=2
before: おやつの じかん！ クッキーと キャンディーが あるよ。どっちが いい？
- A [consistency] → おやつの じかん！ クッキーと あめが あるよ。どっちが いい？
    candy is taught as あめ in vocab, lines and subtitles; the role-play switches to キャンディー.
- B [consistency] → おやつの じかん！ クッキーと あめが あるよ。どっちが いい？
    candy is taught as あめ (vocab, seg[4], dialog, quiz). Switching to キャンディー in the role-play gives the child two labels for one new word.

## L29 conversation.rolePlay.turns[0].answers[1].ja  votes=2
before: キャンディーを ください。
- A [consistency] → あめを ください。
    Match the taught translation of candy (あめ).
- B [consistency] → あめを ください。
    Same word should get the same translation: candy = あめ elsewhere in the lesson.

## L29 conversation.rolePlay.turns[0].answers[1].reply.ja  votes=2
before: はい！ キャンディーね。
- A [consistency] → はい！ あめね。
    Match the taught translation of candy (あめ).
- B [consistency] → はい！ あめね。
    candy = あめ elsewhere in the lesson.

## L30 tpr[0].action  votes=2
before: Session 1 の 4つの めいれいを はやく
- A [kid] → さいしょの レッスンの 4つの めいれいを はやく
    'Session 1' is internal English jargon in a child-facing action hint; the say calls it さいしょの レッスン.
- B [ja] → さいしょの レッスンの 4つの めいれいを はやく
    'Session 1' is internal English jargon a 1st grader cannot read. The teacher's say text already calls it さいしょの レッスン.

## L11 teacher.segments[8].subtitleEn  votes=1 OBJ
before: /ɒ/ /ɒ/ on, off
- B* [objective] → /ɑ/ /ɑ/ on, off
    The on-screen IPA should show the US vowel /ɑ/, not British /ɒ/.

## L18 conversation.lines[3].ja  votes=1 OBJ
before: ううん。いちごが すき。
- B* [consistency] → ううん、すきじゃない。いちごが すき。
    EN has 'No, I don't.' but the JA drops すきじゃない. The expression item and seg[5] subtitle both translate it as ううん、すきじゃない。

## L20 teacher.segments[0].say  votes=1 OBJ
before: Hello, everyone! What a nice day! きょうは まとめの レッスン。おべんとうを もって、こうえんへ ピクニックに いこう！ワールドの まとめの ひだから、これまでの ちからを ぜんぶ だしてみよう。
- A* [consistency] → Hello, everyone! What a nice day! きょうは まとめの レッスン。おべんとうを もって、こうえんへ ピクニックに いこう！ここまでの まとめの ひだから、これまでの ちからを ぜんぶ だしてみよう。
    L20 is a mid-world review; World 1 ends at L30 (Grand Review), so calling this the world's review is wrong.

## L20 teacher.segments[17].say  votes=1 OBJ
before: きょうは ピクニックで I like や Do you like を つかって、Thank you. も いえたね。hat や bed も よめた。ワールドの まとめ、だいせいこう！ このあと ビリモが サンドイッチを もって まってるよ。いっしょに ピクニックを してみてね。ここまで つづけた じぶんを、いっぱい ほめて あげてね。See you!
- A* [consistency] → きょうは ピクニックで I like や Do you like を つかって、Thank you. も いえたね。hat や bed も よめた。まとめの レッスン、だいせいこう！ このあと ビリモが サンドイッチを もって まってるよ。いっしょに ピクニックを してみてね。ここまで つづけた じぶんを、いっぱい ほめて あげてね。See you!
    Same issue: World 1 continues to L30, so this is not the world's review.

## L20 teacher.segments[1].subtitleJa  votes=1 OBJ
before: きょうの ゴール：I like ～. / Do you like ～? / ～, please. を ピクニックで つかう。
- B* [objective] → きょうの ゴール：I like ～. / Do you like ～? / Thank you. を ピクニックで つかう。
    The voiced line says 'I like, Do you like, そして Thank you.' but the subtitle says ～, please. Also, please is never practiced in this lesson.

## L20 teacher.segments[1].subtitleEn  votes=1 OBJ
before: Today's goal: I like ～. / Do you like ～? / ～, please.
- B* [objective] → Today's goal: I like ～. / Do you like ～? / Thank you.
    Mismatch with the say text (Thank you, not please). This lesson has no please practice.

## L20 teacher.segments[1].say  votes=1 OBJ
before: きょうの ゴールは、これまでの ことばを つなげて つかうこと。I like, Do you like, そして Thank you. ピクニックで ぜんぶ つかってみよう。
- C* [objective] → きょうの ゴールは、これまでの ことばを つなげて つかうこと。I like, Do you like, そして please. ピクニックで ぜんぶ つかってみよう。
    The voiced goal says 'Thank you' but subtitleJa/subtitleEn and school.grammar list '〜, please.' as the third point. The say and subtitle do not match.

## L22 teacher.segments[7].say  votes=1 OBJ
before: おとの じかん。きょうは j。くちびるを すこし まえに だして「ヂュ」。/dʒ/, /dʒ/, jam, jet. jam は「ジャム」、jet は「ジェットき」。
- C* [tts] → おとの じかん。きょうは j。くちびるを すこし まえに だして「ヂュ」。/j/, /j/, jam, jet. jam は「ジャム」、jet は「ジェットき」。
    The IPA 'dʒ' stays after the slashes are removed (ʒ is not an ASCII letter), so TTS reads 'd' plus an unknown symbol. Other lessons use the plain letter (/r/, /h/), so use /j/ here too.

## L22 teacher.segments[8].say  votes=1 OBJ
before: もっと いくよ。jump, jelly. jump は ぴょんと とぶ、jelly は ぷるぷるの「ゼリー」。さいしょの /dʒ/ を つよく いってみてね。
- C* [tts] → もっと いくよ。jump, jelly. jump は ぴょんと とぶ、jelly は ぷるぷるの「ゼリー」。さいしょの「ヂュ」を つよく いってみてね。
    The IPA '/dʒ/' would be misread aloud (the ʒ symbol). The subtitle already says「ヂュ」, so say the same.

## L24 teacher.segments[15].say  votes=1 OBJ
before: あなたの ばん。なにで あそびたい？ Let's play のあとに、tag でも blocks でも、すきな あそびを いれて さそってみて。
- B* [objective] → あなたの ばん。なにで あそびたい？ Let's play のあとに、tag でも catch でも、すきな あそびを いれて さそってみて。
    This tells the child to say 'Let's play blocks.', which is ungrammatical (it should be 'play with blocks', as in the role-play). Use catch, which fits the frame.

## L24 teacher.segments[15].subtitleJa  votes=1 OBJ
before: あなたの ばん。Let's play ～. の ～に すきな あそび（tag・blocks など）を いれて さそおう。
- B* [objective] → あなたの ばん。Let's play ～. の ～に すきな あそび（tag・catch など）を いれて さそおう。
    'Let's play blocks.' is ungrammatical. Use catch to match the say text fix.

## L27 teacher.segments[7].say  votes=1 OBJ
before: おとの じかん。きょうは y。「イ」の くちから すぐ つぎの おとへ「ィヤ」。/j/, /j/, yes, yellow. yes は「はい」、yellow は「きいろ」。
- C* [tts] → おとの じかん。きょうは y。「イ」の くちから すぐ つぎの おとへ「ィヤ」。/y/, /y/, yes, yellow. yes は「はい」、yellow は「きいろ」。
    IPA /j/ becomes 'j, j' once the slashes are removed, so in the y lesson the child hears 'jay, jay' (the letter J from L22). Use the letter being taught, as other lessons do. subtitleEn '/j/ /j/' has the same problem.

## L28 quiz-template  votes=1 OBJ
before: [listen_choose] きこえた ことばの えを えらんでね → 🍰 / 🎉 / *🎂 / 🎁 ／ 解説: 「birthday」は「たんじょうび」だよ。
- A* [quiz] → Do not show 🍰 (cake) and 🎂 (birthday) in the same question, or use a different picture for birthday (e.g. 🥳).
    🎂 is a cake too, so a child who hears 'cake' or 'birthday' cannot tell 🎂 from 🍰; two choices mean the same thing.

## L30 conversation.rolePlay.turns[0].answers[0].reply.ja  votes=1 OBJ
before: また あえて うれしい！
- A* [objective] → あえて うれしい！
    EN/JA mismatch: the English is 'Great to see you!' with no 'again'.

## L1 teacher.segments[8].say  votes=1
before: a は くちを よこに ひらいて「ア」。エに ちかい おとだよ。/æ/, /æ/, ant, apple. ant は「あり」、apple は「りんご」。
- C [tts] → a は くちを よこに ひらいて「ア」。エに ちかい おとだよ。ア、ア、ant, apple. ant は「あり」、apple は「りんご」。
    cleanForSpeech strips only the slashes, so the TTS engine receives the bare IPA letter 'æ, æ,' and may misread it or skip it. Use the kana sound the child is told to make.

## L1 teacher.segments[9].say  votes=1
before: からだを うごかそう！ せんせいの こえを きいたら すぐ うごいてね。Look! りょうてで めがねを つくって まえを みる。Stop! その ばで ピタッと とまる。
- C [ja] → からだを うごかそう！ せんせいの こえを きいたら すぐ うごいてね。Look! りょうてで めがねを つくって まえを みてね。Stop! その ばで ピタッと とまってね。
    The dictionary-form endings みる。/とまる。 sound like stage directions read aloud, not like Emma talking to the child. Segment 10 of the same lesson uses 〜てね.

## L2 conversation.rolePlay.turns[2].partner.ja  votes=1
before: みて！ わたしの バス！ バイバイ！
- B [ja] → みて！ バスが きた！ バイバイ！
    「わたしの バス」 sounds like Kiko owns the bus; 'My bus!' here means the bus she rides has arrived.

## L3 teacher.segments[10].say  votes=1
before: panda と pizza も p の おとで はじまるよ。panda, pizza. おいしそうだね。
- C [ja] → panda と pizza も p の おとで はじまるよ。panda, pizza. pizza、おいしそうだね。
    Spoken right after 'panda, pizza', おいしそうだね sounds as if the panda looks tasty too. Say which word it means.

## L3 teacher.segments[20].say  votes=1
before: こたえは I'm great! Good morning! は あさの あいさつだったね。ばっちり！
- C [tts] → こたえは I'm great! だよ。Good morning! は あさの あいさつだったね。ばっちり！
    Aloud, 'I'm great! Good morning!' runs together like one English greeting, so the child cannot hear where the answer ends. Close the answer with だよ, as other lessons do.

## L4 conversation.rolePlay.turns[0].answers[0].reply.en  votes=1
before: Lunchtime is soon!
- A [en] → It's almost lunchtime!
    'Lunchtime is soon' sounds stiff; an American child would say 'It's almost lunchtime!'

## L5 conversation.rolePlay.turns[1].answers[2].reply.ja  votes=1
before: あら！ ジュースを どうぞ！
- A [consistency] → あらら！ ジュースを どうぞ！
    Birimo uses ぼく; 'あら' sounds like an adult woman. L4 Birimo says 'あらら！'

## L5 teacher.segments[7].say  votes=1
before: おとを つなげて ことばに しよう。s, a, t. ゆっくり つなげると、s-a-t, sat! つぎは s-i-t, sit!
- C [tts] → おとを つなげて ことばに しよう。スー、ア、トゥッ。ゆっくり つなげると、sat! つぎは スー、イ、トゥッ、sit!
    TTS reads 's, a, t' and 's-a-t' as letter names (ess-ay-tee), which is the opposite of sound blending. Use the taught sounds. L5 seg8, seg9, seg18 and L10 seg7, seg8 have the same issue.

## L7 teacher.segments[3].say  votes=1
before: purple は「むらさき」。ぶどうの いろ。purple. くちびるを まるく して、パー。
- B [level] → purple は「むらさき」。ぶどうの いろ。purple. くちびるを まるく して、もう いちど、purple.
    The katakana 「パー」 models a Japanese /pa:/; purple's vowel is r-colored /ɝ/, so this teaches the katakana-English pronunciation.

## L7 teacher.segments[19].say  votes=1
before: こたえは Me too! Pop! は ふうせんが われる おとだったね。だいせいかい！
- C [tts] → こたえは Me too! だよ。Pop! は ふうせんが われる おとだったね。だいせいかい！
    Aloud, 'Me too! Pop!' runs together, so the answer is not clearly separated from the wrong choice. Close the answer with だよ.

## L8 teacher.segments[18].say  votes=1
before: クイズ！ せんせいが てを 4かい たたくよ。パン、パン、パン、パン。How many? three? それとも four?
- A [quiz] → クイズ！ せんせいが てを たたくよ。かぞえてね。パン、パン、パン、パン。How many? three? それとも four?
    Saying '4かい' up front gives the count away; the answer praises 'よく きいて いたね', so the child should count the claps

## L8 teacher.segments[2].say  votes=1
before: ゆびを 1ぽん たてて、one. 2ほんで two. 3ぼんで three. ゆびを みせながら いってね。
- C [tts] → ゆびを いっぽん たてて、one. 2ほんで two. 3ぼんで three. ゆびを みせながら いってね。
    When a digit is joined to a kana counter, Japanese TTS can read '1ぽん' as いちぽん. Writing the reading in kana removes the risk.

## L9 teacher.segments[2].say  votes=1
before: six は 6。ゆびを 6ぽん。six. seven は 7。seven. しっかり くちを うごかしてね。
- C [tts] → six は 6。ゆびを ろっぽん。six. seven は 7。seven. しっかり くちを うごかしてね。
    TTS can read '6ぽん' as ろくぽん instead of ろっぽん. Write the reading in kana.

## L11 teacher.segments[8].subtitleJa  votes=1
before: o は くちを たてに おおきく あけて「オ」（アに ちかい）。on（うえに）、off（はなれて）。
- B [ja] → o は くちを たてに おおきく あけて「オ」（アに ちかい）。on（オン）、off（オフ）。
    「はなれて」 for off means nothing to a 6-year-old; オン/オフ (switches) are familiar loanwords.

## L11 teacher.segments[8].say  votes=1
before: おとの じかん。o は くちを たてに おおきく あけて「オ」。アに ちかい おとだよ。おいしゃさんに のどを みせる ときの くち。/ɒ/, /ɒ/, on, off.
- C [tts] → おとの じかん。o は くちを たてに おおきく あけて「オ」。アに ちかい おとだよ。おいしゃさんに のどを みせる ときの くち。オ、オ、on, off.
    After the slashes are stripped, the bare IPA 'ɒ' goes to TTS and may be misread. /ɒ/ is also the British vowel; the US vowel in on/off is /ɑ/.

## L13 conversation.rolePlay.turns[0].answers[1].reply.ja  votes=1
before: ざんねん、えんぴつ だよ！ ほら！
- B [kid] → おしい！ えんぴつ だよ！ ほら！
    Match the softened EN reply to the child's guess.

## L13 conversation.rolePlay.turns[1].answers[1].reply.ja  votes=1
before: ざんねん、ほん だよ！ ほら！
- B [kid] → おしい！ ほん だよ！ ほら！
    Match the softened EN reply to the child's guess.

## L14 conversation.rolePlay.turns[2].answers[1].reply.ja  votes=1
before: やった！ きょうりょく！
- B [ja] → やった！ いっしょに やろう！
    「きょうりょく」 is a hard word for a 1st grader and odd as an exclamation; use a simple phrase.

## L14 teacher.segments[7].say  votes=1
before: おとの じかん。u は くちを ちいさく あけて、かるく「ア」。びっくりした ときの「アッ」だよ。/ʌ/, /ʌ/, umbrella, up.
- C [tts] → おとの じかん。u は くちを ちいさく あけて、かるく「ア」。びっくりした ときの「アッ」だよ。アッ、アッ、umbrella, up.
    After the slashes are stripped, the bare IPA 'ʌ' goes to TTS and may be misread or dropped.

## L14 teacher.segments[8].say  votes=1
before: under は「した」。てを したに さげて、under. us は「わたしたち」。us. u の おとは ちいさく みじかく、が コツだよ。
- C [tts] → under は「した」。てを したに さげて、under. us は「わたしたち」。us! u の おとは ちいさく みじかく、が コツだよ。
    The text 'us. u の' matches the 'us.u' pattern the brief warns about: TTS may read it as 'U.S.' or as the letter 'you'. Ending the word with ! breaks it up.

## L15 teacher.segments[11].subtitleJa  votes=1
before: ほんを とじて。すわって。はなを さわって…は Emma says なし！
- B [objective] → エマせんせいが いいました、ほんを とじて。エマせんせいが いいました、すわって。はなを さわって…は Emma says なし！
    The subtitle drops 'Emma says' from the first two commands, which is the whole point of the game, so it reads as if none of them had it.

## L15 teacher.segments[7].say  votes=1
before: おとの ふくしゅう。o, c, k, e, u を つなげて よむよ。c, u, p, cup. d, o, g, dog. ゆっくり つなげて みてね。
- C [tts] → おとの ふくしゅう。o, c, k, e, u を つなげて よむよ。クッ、アッ、プッ、cup. ドゥッ、オ、グッ、dog. ゆっくり つなげて みてね。
    TTS reads 'c, u, p' as the letter names 'see, you, pee', so it does not blend into cup and 'pee' may make kids giggle. Use the taught sounds (クッ, アッ, プッ, ドゥッ, グッ).

## L15 teacher.segments[8].say  votes=1
before: まだまだ いくよ。p, e, n, pen. s, u, n, sun. k, i, d, kid. ぜんぶ よめたら、すごい！
- C [tts] → まだまだ いくよ。プッ、エ、ンー、pen. スー、アッ、ンー、sun. クッ、イ、ドゥッ、kid. ぜんぶ よめたら、すごい！
    TTS reads the comma-separated letters as letter names (pee-ee-en, ess-you-en, kay-eye-dee), so they do not blend into the word. Use the sounds taught in L1-L14.

## L17 teacher.segments[18].say  votes=1
before: きょうは どうぶつえんで lion, elephant, monkey, panda, giraffe に あえたね。It's big! It's small. も いえたし、h の「ハッ」も ばっちり。このあと ハルくんと どうぶつえんを まわってみてね。What's this? と きかれたら It's a で こたえよう。どうぶつえんに いったら、ほんものの どうぶつにも いってみてね。See you!
- C [ja] → きょうは どうぶつえんで lion, elephant, monkey, panda, giraffe に あえたね。It's big! It's small. も いえたし、h の「ハッ」も ばっちり。このあと ハルくんと どうぶつえんを まわってみてね。What's this? と きかれたら It's a で こたえよう。どうぶつえんで ほんものの どうぶつを みたら、It's big! と いってみてね。See you!
    In hiragana 'いったら … いってみてね' sounds like 'go' and 'say' back to back, and 'say to the animals' is unclear. The fix keeps it kanji-free and makes clear what to say.

## L18 teacher.segments[2].say  votes=1
before: くだものの ことば。apple は「りんご」。りんごを もつ まねで、apple. banana は「バナナ」。えいごでは NA を つよく、banana.
- C [tts] → くだものの ことば。apple は「りんご」。りんごを もつ まねで、apple. banana は「バナナ」。えいごでは まんなかの「ナ」を つよく、banana.
    The all-caps 'NA' is not removed as stress markup (whole-word caps are kept), so TTS may spell it out as 'N-A'. Saying it in katakana is safe.

## L18 teacher.segments[18].say  votes=1
before: きょうは くだものの ことばと、Do you like の ききかたを ならったね。Yes, I do. No, I don't. で こたえも ばっちり。b の「ブッ」も いえたよ。このあと キコちゃんが くだものを もって まってるよ。すきか どうか こたえてあげてね。おうちの ひとにも Do you like ～? と きいてみてね。See you!
- C [tts] → きょうは くだものの ことばと、Do you like の ききかたを ならったね。Yes, I do. No, I don't. で こたえも ばっちり。b の「ブッ」も いえたよ。このあと キコちゃんが くだものを もって まってるよ。すきか どうか こたえてあげてね。おうちの ひとにも Do you like bananas? と きいてみてね。See you!
    The 〜 placeholder is turned into a pause when spoken, so the voice says 'Do you like ...?' with nothing after 'like'. A real example sounds natural.

## L19 phonics.tipJa  votes=1
before: f は うわの はで したくちびるを かるく かんで「フー」。
- B [ja] → f は うえの はで したくちびるを かるく かんで「フー」。
    The same lesson's seg[7] say/subtitle use うえの は, which is the natural reading for 1st graders; うわの は is unusual. This tip also shows in the quiz 解説.

## L20 quiz-template  votes=1
before: [phonics_sound] さいしょの おとは どれ？ → *b ／ 解説: bed は「b」の おとで はじまるよ。r h b f を つかって よもう。h-a-t → hat！
- B [quiz] → In review lessons (several focus letters), build the 解説 from the tip of the lesson that taught that letter: 解説: bed は「b」の おとで はじまるよ。b は p と おなじ くちで、こえを だして「ブッ」。
    The 解説 for a b-word talks about h-a-t → hat, which confuses a child who just missed the b sound. L25 has the same problem ('leg は l… v-a-n → van！').

## L22 teacher.segments[16].subtitleJa  votes=1
before: クイズ！ ゆきの ひで さむい とき、いうのは「あつい」と「さむい」の どっち？
- A [ja] → クイズ！ ゆきの ひ、さむい ときに いうのは「あつい」と「さむい」の どっち？
    'ゆきの ひで さむい とき' is awkward Japanese.

## L22 teacher.segments[6].say  votes=1
before: Put on your は「～を きて」「～を かぶって」。うしろに ふくの ことばを つけるだけ。Put on your hat. そして さむい ときは It's cold! あつい ときは It's hot. だよ。
- B [level] → Put on your は「～を きて」「～を かぶって」「～を はいて」。うしろに ふくの ことばを つけるだけ。Put on your hat. そして さむい ときは It's cold! あつい ときは It's hot. だよ。
    The role-play and seg[15] use Put on your socks/shoes, which is はいて in Japanese, but はいて is never explained. Japanese children use three different verbs here, so all three should be given.

## L22 teacher.segments[6].subtitleJa  votes=1
before: Put on your ～. は「～を きて／かぶって」。さむい ときは It's cold!、あつい ときは It's hot.
- B [level] → Put on your ～. は「～を きて／かぶって／はいて」。さむい ときは It's cold!、あつい ときは It's hot.
    Same as the say text: socks/shoes need はいて, and the child is asked to use them.

## L23 teacher.segments[6].say  votes=1
before: This is my は「これは わたしの ～です」。しゃしんを ゆびさして、This is my mom. しらない ひとが いたら Who's this? と きいてみよう。
- C [kid] → This is my は「これは わたしの ～です」。しゃしんを ゆびさして、This is my mom. しゃしんに わからない ひとが いたら Who's this? と きいてみよう。
    For a 6-year-old, 'しらない ひと' means a stranger. 'If there is a stranger, ask Who's this?' goes against stranger-safety teaching. Say that the person is in a photo.

## L25 teacher.segments[12].subtitleJa  votes=1
before: まねして いってね。「はれです。」
- B [consistency] → まねして いってね。「はれだよ。」
    L21 taught It's sunny. as はれだよ。 (expression item and subtitles), and this lesson's own item uses はれだね. はれです is a new, stiffer rendering in a review lesson.

## L26 teacher.segments[7].say  votes=1
before: おとの じかん。きょうは x。x は ことばの おわりで「クス」と いうよ。/ks/, /ks/, box, fox. box は「はこ」、fox は「きつね」。
- C [tts] → おとの じかん。きょうは x。x は ことばの おわりで「クス」と いうよ。「クス」、「クス」、box, fox. box は「はこ」、fox は「きつね」。
    The slashes are removed, leaving 'ks, ks', which TTS will spell as 'K S' or mangle. The katakana sound already taught here reads correctly.

## L28 teacher.segments[3].say  votes=1
before: present. present は「プレゼント」。リボンの ついた はこを さしだして、present. candle. candle は「ろうそく」。ゆびを 1ぽん たてて、candle.
- C [tts] → present. present は「プレゼント」。リボンの ついた はこを さしだして、present. candle. candle は「ろうそく」。ゆびを いっぽん たてて、candle.
    Japanese TTS often misreads a digit plus counter, '1ぽん', as 'いちぽん'. Writing it in hiragana avoids that.

## L28 teacher.segments[18].say  votes=1
before: きょうは パーティーの ことばを おぼえて、Happy birthday! で おいわい できたね。How old are you? も ばっちり。z の ブーンも じょうず！ このあと キコちゃんの パーティーで おはなし してね。See you!
- C [consistency] → きょうは パーティーの ことばを おぼえて、Happy birthday! で おいわい できたね。How old are you? も ばっちり。z の「ズー」も じょうず！ このあと キコちゃんの パーティーで おはなし してね。See you!
    The lesson teaches z as「ズー」. 'ブーン' in the recap sounds like a b sound (taught as「ブッ」) and does not match the rest of the lesson.

## L29 teacher.segments[1].say  votes=1
before: きょうの ゴール。ひとつめ、～, please. で ていねいに たのめる こと。ふたつめ、Thank you. と You're welcome. で おれいを いったり、こたえたり できる こと。
- C [tts] → きょうの ゴール。ひとつめ、A cookie, please. の ように ていねいに たのめる こと。ふたつめ、Thank you. と You're welcome. で おれいを いったり、こたえたり できる こと。
    When spoken, the leading 〜 becomes a pause, so the voice says 'ひとつめ、..., please. で'. A real example reads naturally.

## L29 teacher.segments[7].say  votes=1
before: おとの じかん。きょうは qu。q と u は ふたつで ひとつ。「クワッ」と いうよ。/kw/, /kw/, queen, quiz. queen は「じょおうさま」、quiz は「クイズ」。
- C [tts] → おとの じかん。きょうは qu。q と u は ふたつで ひとつ。「クワッ」と いうよ。「クワッ」、「クワッ」、queen, quiz. queen は「じょおうさま」、quiz は「クイズ」。
    The slashes are removed, leaving 'kw, kw', which TTS will spell as 'K W'. The katakana sound taught in this same segment reads correctly.

## L30 teacher.segments[8].say  votes=1
before: スピード TPR！ さいしょの レッスンの よっつの ことば、おぼえてる？ どんどん はやく なるよ。Look! Stop! Come here! Go!
- A [kid] → スピード チャレンジ！ さいしょの レッスンの よっつの ことば、おぼえてる？ どんどん はやく なるよ。Look! Stop! Come here! Go!
    'TPR' is teacher jargon a child would not know; every other lesson calls this スピード チャレンジ.

## L30 teacher.segments[8].subtitleJa  votes=1
before: スピード TPR！ さいしょに ならった「みて！ とまって！ きて！ いって！」を はやく！
- A [kid] → スピード チャレンジ！ さいしょに ならった「みて！ とまって！ きて！ いって！」を はやく！
    Same jargon ('TPR') in child-facing subtitle.

## L30 recap.highlightsJa[0]  votes=1
before: スピード TPR で ワールド1の めいれいを ぜんぶ ふくしゅう
- A [kid] → スピード チャレンジで ワールド1の めいれいを ぜんぶ ふくしゅう
    Child-facing recap should not use the term 'TPR'.

## L30 teacher.segments[17].subtitleJa  votes=1
before: ワールド1 おめでとう！ あいさつ・すきな もの・できる ことを えいごで いえるように なったね。26の おとも ぜんぶ ならったよ。このあと ハルくんと じこしょうかいを してね。あしたは ボスせん。せんせいは あなたが ほこらしいよ！ またね！
- A [ja] → ワールド1 おめでとう！ あいさつ・すきな もの・できる ことを えいごで いえるように なったね。26の おとも ぜんぶ ならったよ。このあと ハルくんと じこしょうかいを してね。あしたは ボスせん。せんせいは とっても うれしいよ！ またね！
    'あなたが ほこらしい' is translationese of 'I'm so proud of you'; a Japanese teacher would say とっても うれしい (which the say already uses).

## L30 recap.highlightsJa[2]  votes=1
before: 26の おとを ぜんぶ ならったよ。ワールド2では おとを つなげて よむよ！
- B [consistency] → 26の おとを ぜんぶ ならったよ。ワールド2では もっと おとを つなげて よむよ！
    The child already blended sounds in L20 (h-a-t → hat) and L25 (v-a-n → van), so 'in World 2 we will blend' sounds like something new. もっと keeps the progression accurate.
