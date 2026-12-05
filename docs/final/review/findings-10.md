# world 10: 指摘 160（欄 120・2人 いじょう 31・objective 50）

## L271 teacherScript  votes=2 OBJ
before: ワールド10 いのちの海へ ようこそ！「Where do sea turtles live?」で すんでいる ところを きこう。c は e・i・y の まえで「ス」！
- A* [objective] → ワールド10 いのちの うみへ ようこそ！「Where do sea turtles live?」で すんでいる ところを きこう。c は e・i・y の まえで「ス」！
    Kanji 海 in teacherScript; must be kanji-free (いのちの うみ as elsewhere).
- B* [objective] → ワールド10 いのちのうみへ ようこそ！「Where do sea turtles live?」で すんでいる ところを きこう。c は e・i・y の まえで「ス」！
    Kanji 海 in teacherScript; the world name is written いのちのうみ everywhere else.

## L275 conversation.rolePlay.turns[1].partner.ja  votes=3 OBJ
before: つぎ！ あしが 8ほん。うみに すんでいるよ。あててね！
- A* [objective] → つぎ！ あしが 8ぽん。うみに すんでいるよ。あててね！
    8本 is はっぽん; '8ほん' is wrong and inconsistent with 8ぽん in lines[4] and segments.
- B [consistency] → つぎ！ あしが 8ぽん。うみに すんでいるよ。あててね！
    The same lesson writes あしが 8ぽん (lines[4], segments). 8ほん is inconsistent and nudges a reading of はちほん.
- C [consistency] → つぎ！ あしが 8ぽん。うみに すんでいるよ。あててね！
    Same lesson writes 8ぽん (lines[4], seg4, seg7); 8本 is read はっぽん, so 8ほん is inconsistent and reads oddly.

## L279 teacher.segments[2].subtitleJa  votes=2 OBJ
before: food chain。だれが なにを たべるか、わの ように つながって いるよ。くさりみたいに てを つないで！ food chain は「たべものの つながり」。food chain！
- A [ja] → food chain。だれが なにを たべるか、くさりの ように つながって いるよ。くさりみたいに てを つないで！ food chain は「たべものの つながり」。food chain！
    A food chain is not a ring (わ); 'link by link' = くさりの ように, matching the next sentence.
- B* [ja] → food chain。だれが なにを たべるか、ひとつずつ つながって いるよ。くさりみたいに てを つないで！ food chain は「たべものの つながり」。food chain！
    'link by link' was translated as わの ように (like a ring/circle). A food chain is a line, not a loop, so this teaches the wrong picture.

## L282 conversation.rolePlay.turns[1].partner.en  votes=2 OBJ
before: My friend Lily lives in Australia. She goes to the beach at Christmas! What do you do at Christmas?
- A* [consistency] → Ms. Emma's niece Lily lives in Australia. She goes to the beach at Christmas! What do you do at Christmas?
    Lily is Ms. Emma's niece in this lesson; the partner (Birimo) calling her 'my friend' contradicts the scene.
- B* [consistency] → Ms. Emma's niece Lily lives in Australia. She goes to the beach at Christmas! What do you do at Christmas?
    This lesson sets Lily up as Ms. Emma's niece. Here the partner (Birimo) calls her 'my friend', which is a who-is-who mismatch.

## L282 conversation.rolePlay.turns[1].partner.ja  votes=2 OBJ
before: ともだちの リリーは オーストラリアに すんでいるよ。クリスマスには うみに いくんだって！ きみは クリスマスに なにを する？
- A* [consistency] → エマせんせいの めいっこの リリーは オーストラリアに すんでいるよ。クリスマスには うみに いくんだって！ きみは クリスマスに なにを する？
    Match EN fix: Lily is Ms. Emma's niece, not Birimo's friend.
- B* [consistency] → エマせんせいの めいっこの リリーは オーストラリアに すんでいるよ。クリスマスには うみに いくんだって！ きみは クリスマスに なにを する？
    Same fix as the en line: in this lesson Lily is Ms. Emma's niece, not the partner's friend.

## L285 teacherScript  votes=3 OBJ
before: せかいの こどもの 1日を はっぴょうしよう！「In Finland, children start school at seven.」 おわりの y の「イー」と「アイ」も ふりかえるよ。
- A* [objective] → せかいの こどもの 1にちを はっぴょうしよう！「In Finland, children start school at seven.」 おわりの y の「イー」と「アイ」も ふりかえるよ。
    Kanji 日 in teacherScript; use 1にち as in the title.
- B* [objective] → せかいの こどもの 1にちを はっぴょうしよう！「In Finland, children start school at seven.」 おわりの y の「イー」と「アイ」も ふりかえるよ。
    Kanji 日 in teacherScript; the lesson writes 1にち everywhere else.
- C* [objective] → せかいの こどもの 1にちを はっぴょうしよう！「In Finland, children start school at seven.」 おわりの y の「イー」と「アイ」も ふりかえるよ。
    Kanji 日 in teacherScript, which must be kanji-free. The rest of the lesson writes 1にち.

## L293 vocab[3].en  votes=2 OBJ
before: eco bag
- A* [en] → reusable bag
    'eco bag' is Japanese-made English; Americans say 'reusable bag' (US usage rule). Learning item, objective usage error
- B [en] → reusable bag
    'eco bag' is Japanese-made English (エコバッグ); US English says reusable bag. Teaching it as English is misleading; same issue in conversation/segments here and 'eco bags' in L296, L299, L300 (could use 'our own bags', already taught in L293)

## L296 school.expressions[2].en  votes=2 OBJ
before: We can use eco bags.
- A* [en] → We can use our own bags.
    'eco bag' is Japanese-made English, not US usage; 'our own bags' was already taught in L293. Learning item, objective usage error
- B [en] → We can use our own bags.
    'eco bag' is Japanese-made English; 'We can use our own bags.' is natural US English and already taught in L293 (update say/role-play lines that repeat it)

## L299 teacherScript  votes=3 OBJ
before: いのちの海 ふりかえり さんぽ！いきもの・せかいの くらし・おすすめ・できる ことを つなげよう。「In Japan, people eat fish. Let's keep the sea clean.」
- A* [objective] → いのちのうみ ふりかえり さんぽ！いきもの・せかいの くらし・おすすめ・できる ことを つなげよう。「In Japan, people eat fish. Let's keep the sea clean.」
    kanji 海 in teacherScript (must be kanji-free)
- B* [objective] → いのちのうみ ふりかえり さんぽ！いきもの・せかいの くらし・おすすめ・できる ことを つなげよう。「In Japan, people eat fish. Let's keep the sea clean.」
    Kanji 海 in teacherScript (must be kanji-free); everywhere else it is いのちのうみ
- C* [objective] → いのちのうみ ふりかえり さんぽ！いきもの・せかいの くらし・おすすめ・できる ことを つなげよう。「In Japan, people eat fish. Let's keep the sea clean.」
    Kanji 海 in teacherScript; must be kana-only and match いのちのうみ used elsewhere.

## L300 teacherScript  votes=3 OBJ
before: Congratulations! ワールド10 さいごの レッスン！まずは スピード TPR。そのあと 小6中盤 はっぴょうかい。いきもの・たべもの・せかい・おすすめ・できる こと、ぜんぶ つかおう！つぎは ボスせんだよ。
- A* [objective] → Congratulations! ワールド10 さいごの レッスン！まずは スピード TPR。そのあと おおきな はっぴょうかい。いきもの・たべもの・せかい・おすすめ・できる こと、ぜんぶ つかおう！つぎは ボスせんだよ。
    kanji 小6中盤 in teacherScript, and our child is a 2nd grader, not 6th
- B* [objective] → Congratulations! ワールド10 さいごの レッスン！まずは スピード TPR。そのあと おおきな はっぴょうかい。いきもの・たべもの・せかい・おすすめ・できる こと、ぜんぶ つかおう！つぎは ボスせんだよ。
    Kanji 小6中盤 in teacherScript, and 6th-grade framing is wrong for a 2nd-grade child
- C* [objective] → Congratulations! ワールド10 さいごの レッスン！まずは スピード TPR。そのあと ワールド10 はっぴょうかい。いきもの・たべもの・せかい・おすすめ・できる こと、ぜんぶ つかおう！つぎは ボスせんだよ。
    Kanji 小6中盤 in teacherScript, and the grade-6 framing is wrong for our child.

## L300 conversation.scene  votes=2 OBJ
before: The Grade 6 mid-year show on the Ocean of Life stage
- A* [objective] → The big show on the Ocean of Life stage
    child is a 2nd grader (L201-400); 'Grade 6' is the borrowed curriculum level, not the child's grade
- B* [objective] → The big show on the Ocean of Life stage
    Grade 6 framing is wrong for our 2nd-grade child

## L300 conversation.sceneJa  votes=2 OBJ
before: いのちのうみの ステージで 6ねんせいちゅうばん はっぴょうかい
- A* [objective] → いのちのうみの ステージで おおきな はっぴょうかい
    child is not a 6th grader; 6ねんせいちゅうばん is also an unnatural compound for a child
- B* [objective] → いのちのうみの ステージで おおきな はっぴょうかい
    Child-facing text says it is a 6th-grade show; the child is a 2nd grader. ちゅうばん is also a hard word

## L300 conversation.lines[0].en  votes=3 OBJ
before: Welcome to the Grade 6 mid-year show!
- A* [objective] → Welcome to our big show!
    child is a 2nd grader; telling them it is a Grade 6 show is wrong (matches L299 'See you at the big show!')
- B* [objective] → Welcome to our big show!
    Objective error for this product: Grade 6 is not the child's grade (school.grade is only the curriculum source); 'mid-year' is also hard for age 7
- C* [objective] → Welcome to the World 10 big show!
    Objective error: 'Grade 6' is wrong for our 2nd-grade child (school.grade is only the curriculum source).

## L300 conversation.lines[0].ja  votes=3 OBJ
before: 6ねんせいちゅうばん はっぴょうかいへ ようこそ！
- A* [objective] → おおきな はっぴょうかいへ ようこそ！
    match en fix; child is not a 6th grader
- B* [objective] → おおきな はっぴょうかいへ ようこそ！
    6th-grade framing wrong for 2nd-grade child; matches en fix
- C* [objective] → ワールド10の はっぴょうかいへ ようこそ！
    '6ねんせい' is wrong for our 2nd-grade child; also ちゅうばん is a hard word for a 7-year-old.

## L300 teacher.segments[0].say  votes=3 OBJ
before: Welcome, everyone, to the Grade 6 mid-year show! It's the very last lesson of World 10! ワールド10 さいごの はっぴょうかい！
- A* [objective] → Welcome, everyone, to our big show! It's the very last lesson of World 10! ワールド10 さいごの はっぴょうかい！
    child is a 2nd grader, not Grade 6
- B* [objective] → Welcome, everyone, to our big show! It's the very last lesson of World 10! ワールド10 さいごの はっぴょうかい！
    Ms. Emma tells a 2nd grader this is the Grade 6 show
- C* [objective] → Welcome, everyone, to the World 10 big show! It's the very last lesson of World 10! ワールド10 さいごの はっぴょうかい！
    Our child is a 2nd grader; calling it the 'Grade 6' show is wrong (school.grade is only the curriculum source). Also fix subtitleJa/En (6ねんせいちゅうばん), conversation.scene/sceneJa, school.topic.

## L300 teacher.segments[0].subtitleJa  votes=2 OBJ
before: みなさん、6ねんせいちゅうばん はっぴょうかいへ ようこそ！ ワールド10の ほんとうに さいごの レッスン！ ワールド10 さいごの はっぴょうかい！
- A* [objective] → みなさん、おおきな はっぴょうかいへ ようこそ！ ワールド10の ほんとうに さいごの レッスン！ ワールド10 さいごの はっぴょうかい！
    match say fix
- B* [objective] → みなさん、おおきな はっぴょうかいへ ようこそ！ ワールド10の ほんとうに さいごの レッスン！ ワールド10 さいごの はっぴょうかい！
    6th-grade framing wrong for 2nd-grade child

## L300 teacher.segments[0].subtitleEn  votes=2 OBJ
before: Welcome, everyone, to the Grade 6 mid-year show! It's the very last lesson of World 10!
- A* [objective] → Welcome, everyone, to our big show! It's the very last lesson of World 10!
    match say fix
- B* [objective] → Welcome, everyone, to our big show! It's the very last lesson of World 10!
    Matches say fix; Grade 6 framing wrong

## L300 teacher.segments[6].say  votes=3 OBJ
before: I say, Welcome to the Grade 6 mid-year show! Kiko is first. Sea turtles live in the sea. They are in danger. But we can help! だいじょうぶ。
- A* [objective] → I say, Welcome to our big show! Kiko is first. Sea turtles live in the sea. They are in danger. But we can help! だいじょうぶ。
    child is not a 6th grader; match conversation.lines[0] fix
- B* [objective] → I say, Welcome to our big show! Kiko is first. Sea turtles live in the sea. They are in danger. But we can help! だいじょうぶ。
    Grade 6 framing wrong for 2nd-grade child; matches conversation.lines[0] fix
- C* [objective] → I say, Welcome to the World 10 big show! Kiko is first. Sea turtles live in the sea. They are in danger. But we can help! だいじょうぶ。
    'Grade 6' is wrong for a 2nd-grade child. Fix subtitleJa/En the same.

## L300 teacher.segments[6].subtitleJa  votes=2 OBJ
before: わたし「6ねんせいちゅうばん はっぴょうかいへ ようこそ！」 トップバッターは キコちゃん。「ウミガメは うみに すんでいます。あぶない めに あっています。」 でも わたしたちに できる ことが ある！ だいじょうぶ。
- A* [objective] → わたし「おおきな はっぴょうかいへ ようこそ！」 トップバッターは キコちゃん。「ウミガメは うみに すんでいます。あぶない めに あっています。」 でも わたしたちに できる ことが ある！ だいじょうぶ。
    match say fix
- B* [objective] → わたし「おおきな はっぴょうかいへ ようこそ！」 トップバッターは キコちゃん。「ウミガメは うみに すんでいます。あぶない めに あっています。」 でも わたしたちに できる ことが ある！ だいじょうぶ。
    6th-grade framing wrong for 2nd-grade child

## L300 teacher.segments[6].subtitleEn  votes=2 OBJ
before: I say, Welcome to the Grade 6 mid-year show! Kiko is first. Sea turtles live in the sea. They are in danger. But we can help!
- A* [objective] → I say, Welcome to our big show! Kiko is first. Sea turtles live in the sea. They are in danger. But we can help!
    match say fix
- B* [objective] → I say, Welcome to our big show! Kiko is first. Sea turtles live in the sea. They are in danger. But we can help!
    Matches say fix

## L274 conversation.rolePlay.turns[3].answers[1].en  votes=2
before: We can use eco bags.
- A [en] → We can use cloth bags.
    'Eco bag' is Japanese English; Americans say reusable/cloth bags. 'cloth bags' is short and easy for a child.
- B [en] → We can use our own bags.
    'eco bag' is Japanese-made English (エコバッグ); US speakers say 'reusable bags' or 'our own bags'. The ja can stay エコバッグ.

## L274 teacher.segments[9].say  votes=2
before: Sound time! C with Y or E after it says s. Fancy. Cell. Prince. fancy は おしゃれ、prince は おうじさま。
- B [level] → Sound time! C with Y or E after it says s. Fancy. Cent. Cell. Prince. fancy は おしゃれ、prince は おうじさま。
    cent is in phonics.words (and teacherScript) but is never modeled aloud, so the child gets no input before it can come up in practice or the quiz. Either model it here or swap it out of phonics.words.
- C [tts] → Sound time! C with Y or E after it says ス. Fancy. Cell. Prince. fancy は おしゃれ、prince は おうじさま。
    Lone 's' is voiced as the letter name 'ess', not the /s/ sound.

## L278 conversation.rolePlay.turns[1].answers[1].en  votes=2
before: It's from Niigata! I can read it.
- A [level] → It's from Niigata! It's on the menu.
    1st graders cannot read a kanji menu; avoid a reading claim/task. Reuses Kiko's line from the dialog.
- B [level] → It's from Niigata! It's on the menu.
    A 1st grader cannot read a kanji lunch menu (新潟). Rules forbid reading-based tasks; reuse lines[2] 'It's on the lunch menu.' instead.

## L278 conversation.rolePlay.turns[1].answers[1].ja  votes=2
before: にいがたから だよ！ よめるよ。
- A [level] → にいがたから だよ！ こんだてひょうに かいてあるよ。
    Match the new EN (no reading claim).
- B [level] → にいがたから だよ！ こんだてひょうに かいてあるよ。
    Matches the revised en answer (no reading claim).

## L278 conversation.rolePlay.turns[1].answers[1].reply.en  votes=2
before: Great reading!
- A [level] → Good job finding it!
    Fits the revised answer; praise the specific thing without implying reading.
- B [level] → Great job! You found it!
    The reply has to fit the revised answer; drops the reading praise.

## L278 conversation.rolePlay.turns[1].answers[1].reply.ja  votes=2
before: じょうずに よめたね！
- A [level] → よく みつけたね！
    Match the revised reply.
- B [level] → よく みつけたね！
    Matches the revised reply.en.

## L280 teacher.segments[5].say  votes=3
before: Menu. The list of today's food. Read it! menu は こんだて。Menu!
- A [level] → Menu. The list of today's food. Let's look! menu は こんだて。Menu!
    No reading tasks for grade 1-2; 'Read it!' asks the child to read a menu.
- B [level] → Menu. The list of today's food. Let's look! menu は こんだて。Menu!
    'Read it!' asks a 1st grader to read a menu, which is a reading task the grade 1-2 rules forbid.
- C [level] → Menu. The list of today's food. Let's look! menu は こんだて。Menu!
    'Read it!' asks a 1st grader to read (no reading tasks). subtitleJa よんでみて！ should become みてみよう！ to match.

## L280 teacher.segments[5].subtitleEn  votes=2
before: Menu. The list of today's food. Read it! Menu!
- A [level] → Menu. The list of today's food. Let's look! Menu!
    Match the revised say.
- B [level] → Menu. The list of today's food. Let's look! Menu!
    Keeps the subtitle in step with the revised say.

## L280 teacher.segments[5].subtitleJa  votes=2
before: menu。きょうの たべものの リスト。よんでみて！ menu は「こんだて」。menu！
- A [level] → menu。きょうの たべものの リスト。みてみよう！ menu は「こんだて」。menu！
    Match the revised say (no reading task).
- B [level] → menu。きょうの たべものの リスト。みてみよう！ menu は「こんだて」。menu！
    Keeps the subtitle in step with the revised say (no reading task).

## L297 teacher.segments[6].subtitleJa  votes=2
before: ビリモ「ちきゅう クイズショーへ ようこそ！ だい1もん。ウミガメは どこに すんでいる？」 ブー！ ハルくんが ボタンを おす。「ウミガメは あたたかい うみに すんでいる！」 せいかい！
- A [ja] → ビリモ「ちきゅう クイズショーへ ようこそ！ だい1もん。ウミガメは どこに すんでいる？」 ピコーン！ ハルくんが ボタンを おす。「ウミガメは あたたかい うみに すんでいる！」 せいかい！
    In Japanese quiz shows ブー! is the wrong-answer buzzer; a child reads it as 'wrong' right before 'correct'. Use a buzz-in sound like ピコーン
- B [ja] → ビリモ「ちきゅう クイズショーへ ようこそ！ だい1もん。ウミガメは どこに すんでいる？」 ピコーン！ ハルくんが ボタンを おす。「ウミガメは あたたかい うみに すんでいる！」 せいかい！
    In Japanese quiz culture ブー！ is the 'wrong answer' buzzer; children will read it as Haru being wrong right before せいかい. Use a buzz-in sound like ピコーン！

## L297 teacher.segments[11].subtitleJa  votes=2
before: クイズの うごき！ よく かんがえて。うーん… つぎは ボタンを おして。ブー！ はやく おして！
- A [ja] → クイズの うごき！ よく かんがえて。うーん… つぎは ボタンを おして。ピコーン！ はやく おして！
    ブー! means 'wrong answer' to a Japanese child; use a buzz-in sound
- B [ja] → クイズの うごき！ よく かんがえて。うーん… つぎは ボタンを おして。ピコーン！ はやく おして！
    ブー！ means 'wrong' to a Japanese child; a buzz-in sound fits pressing the button

## L273 conversation.rolePlay.turns[3].answers[1].reply.en  votes=1 OBJ
before: Good try! That's pandas. Koalas eat leaves!
- A* [objective] → Good try! Pandas eat bamboo. Koalas eat leaves!
    'That's pandas' is ungrammatical/unnatural; say what pandas eat.

## L280 teacher.segments[9].say  votes=1 OBJ
before: Sound review! Look at the letter after G. Giant and page say j. Goat and bag say g. e、i、y なら ジ だよ。
- C* [tts] → Sound review! Look at the letter after G. Giant and page say ジ. Goat and bag say グ. e、i、y なら ジ だよ。
    TTS reads the lone 'g' as the letter name 'jee', so 'Goat and bag say g' is voiced as 'say jee', the exact opposite of the hard g being taught.

## L280 teacher.segments[10].say  votes=1 OBJ
before: J or G? Listen. Giant, j! Goat, g! Page, j! Bag, g! Your turn. Giant, goat, page, bag.
- C* [tts] → ジ or グ? Listen. Giant, ジ! Goat, グ! Page, ジ! Bag, グ! Your turn. Giant, goat, page, bag.
    'Goat, g! Bag, g!' is voiced 'jee', so the child hears a ジ sound for the hard-g words, and 'J or G?' sounds like 'jay or jee'. Voice the sounds as subtitleJa does.

## L281 teacher.segments[10].say  votes=1 OBJ
before: Blend it. h, a, pp, y, happy! b, a, b, y, baby! A happy baby with candy. So funny! Your turn. Happy, baby, candy, funny. わらって いってね。
- C* [tts] → Blend it. ハ、ア、プ、イー、happy! ブ、エイ、ブ、イー、baby! A happy baby with candy. So funny! Your turn. Happy, baby, candy, funny. わらって いってね。
    The lesson's point is that final y says イー, but TTS reads the lone 'y' as 'why'; lone 'a' in happy is read 'ay' and 'pp' gets spelled. Use the sounds.

## L282 teacher.segments[10].say  votes=1 OBJ
before: Listen. Sunny, puppy. They bounce! s, u, nn, y, sunny! A sunny puppy hears a story. Your turn. Sunny, puppy, story, body. リズムよく！
- C* [tts] → Listen. Sunny, puppy. They bounce! ス、ア、ン、イー、sunny! A sunny puppy hears a story. Your turn. Sunny, puppy, story, body. リズムよく！
    Lone 'y' is read 'why' (the opposite of the イー being taught), 'u' is read 'you', and 'nn' gets spelled. Use the sounds.

## L293 conversation.lines[1].en  votes=1 OBJ
before: We can use our own bags. I have an eco bag.
- A* [en] → We can use our own bags. I have a reusable bag.
    'eco bag' is not American English; match vocab fix

## L293 conversation.rolePlay.turns[0].answers[0].reply.en  votes=1 OBJ
before: Yes! Eco bags are great!
- A* [en] → Yes! Reusable bags are great!
    'eco bag' is not American English

## L293 conversation.rolePlay.turns[4].partner.en  votes=1 OBJ
before: I have an eco bag. Do you have one?
- A* [en] → I have a reusable bag. Do you have one?
    'eco bag' is not American English

## L293 teacher.segments[5].say  votes=1 OBJ
before: Eco bag. Your own bag for shopping. Eco bag! なんども つかえる ふくろ。
- A* [en] → Reusable bag. Your own bag for shopping. Reusable bag! なんども つかえる ふくろ。
    'eco bag' is not American English; match vocab fix

## L293 teacher.segments[5].subtitleEn  votes=1 OBJ
before: Eco bag. Your own bag for shopping. Eco bag!
- A* [en] → Reusable bag. Your own bag for shopping. Reusable bag!
    match say fix

## L293 teacher.segments[5].subtitleJa  votes=1 OBJ
before: eco bag。かいものに つかう じぶんの ふくろ。eco bag は「なんども つかえる ふくろ」。
- A* [en] → reusable bag。かいものに つかう じぶんの ふくろ。reusable bag は「なんども つかえる ふくろ」。
    match say fix

## L293 teacher.segments[6].say  votes=1 OBJ
before: I ask, Reduce, reuse, recycle! What can we do? Riko holds up her bag. We can use our own bags. I have an eco bag. かわいい ふくろ！
- A* [en] → I ask, Reduce, reuse, recycle! What can we do? Riko holds up her bag. We can use our own bags. I have a reusable bag. かわいい ふくろ！
    match conversation.lines[1] fix ('eco bag' is not American English)

## L293 teacher.segments[6].subtitleEn  votes=1 OBJ
before: I ask, Reduce, reuse, recycle! What can we do? Riko holds up her bag. We can use our own bags. I have an eco bag.
- A* [en] → I ask, Reduce, reuse, recycle! What can we do? Riko holds up her bag. We can use our own bags. I have a reusable bag.
    match say fix

## L296 conversation.lines[2].en  votes=1 OBJ
before: Next, what can we do? We can use eco bags.
- A* [en] → Next, what can we do? We can use our own bags.
    'eco bag' is not American English; match expression fix

## L296 conversation.rolePlay.turns[2].answers[0].en  votes=1 OBJ
before: We can use eco bags.
- A* [en] → We can use our own bags.
    'eco bag' is not American English

## L296 conversation.rolePlay.turns[4].answers[0].en  votes=1 OBJ
before: Sea turtles are in danger. We can use eco bags.
- A* [en] → Sea turtles are in danger. We can use our own bags.
    'eco bag' is not American English

## L296 teacher.segments[1].say  votes=1 OBJ
before: Today's goal. Make a speech in three steps. Sea turtles are in danger. We can use eco bags. Let's save the sea turtles. もんだい、できる こと、よびかけ。
- A* [en] → Today's goal. Make a speech in three steps. Sea turtles are in danger. We can use our own bags. Let's save the sea turtles. もんだい、できる こと、よびかけ。
    'eco bag' is not American English

## L296 teacher.segments[1].subtitleEn  votes=1 OBJ
before: Today's goal. Make a speech in three steps. Sea turtles are in danger. We can use eco bags. Let's save the sea turtles.
- A* [en] → Today's goal. Make a speech in three steps. Sea turtles are in danger. We can use our own bags. Let's save the sea turtles.
    match say fix

## L296 teacher.segments[7].say  votes=1 OBJ
before: Haru says, Next, what can we do? We can use eco bags. Riko finishes. Last, ask everyone to help. Let's save the sea turtles! さいごは よびかけ だね。
- A* [en] → Haru says, Next, what can we do? We can use our own bags. Riko finishes. Last, ask everyone to help. Let's save the sea turtles! さいごは よびかけ だね。
    'eco bag' is not American English

## L296 teacher.segments[7].subtitleEn  votes=1 OBJ
before: Haru says, Next, what can we do? We can use eco bags. Riko finishes. Last, ask everyone to help. Let's save the sea turtles!
- A* [en] → Haru says, Next, what can we do? We can use our own bags. Riko finishes. Last, ask everyone to help. Let's save the sea turtles!
    match say fix

## L296 teacher.segments[15].say  votes=1 OBJ
before: We can use eco bags.
- A* [en] → We can use our own bags.
    'eco bag' is not American English; match expression fix

## L296 teacher.segments[15].subtitleEn  votes=1 OBJ
before: We can use eco bags.
- A* [en] → We can use our own bags.
    match say fix

## L296 conversation.rolePlay.turns[4].partner.en  votes=1 OBJ
before: Now say the whole speech! Ready?
- B* [objective] → Now say your speech! Ready?
    The lesson teaches a 3-step speech, but both answer choices have only 2 of the 3 steps, so 'the whole speech' does not match the answers

## L296 conversation.rolePlay.turns[4].partner.ja  votes=1 OBJ
before: こんどは スピーチを ぜんぶ いって！ いい？
- B* [objective] → こんどは スピーチを いって みて！ いい？
    Same mismatch: ぜんぶ promised but answers contain only two of the three steps

## L299 conversation.lines[2].en  votes=1 OBJ
before: We can save water. We can use eco bags, too.
- A* [en] → We can save water. We can use our own bags, too.
    'eco bag' is Japanese-made English, not US usage

## L299 teacher.segments[7].say  votes=1 OBJ
before: Riko says, We can save water. We can use eco bags, too. And Birimo spins around. This island is my favorite place! ビリモ、うれしそう！
- A* [en] → Riko says, We can save water. We can use our own bags, too. And Birimo spins around. This island is my favorite place! ビリモ、うれしそう！
    'eco bag' is not American English; match conversation fix

## L299 teacher.segments[7].subtitleEn  votes=1 OBJ
before: Riko says, We can save water. We can use eco bags, too. And Birimo spins around. This island is my favorite place!
- A* [en] → Riko says, We can save water. We can use our own bags, too. And Birimo spins around. This island is my favorite place!
    match say fix

## L299 conversation.rolePlay.turns[5].answers[1].en  votes=1 OBJ
before: We can use eco bags.
- A* [en] → We can use our own bags.
    'eco bag' is not American English

## L300 conversation.rolePlay.turns[4].answers[1].en  votes=1 OBJ
before: We can use eco bags. Let's save the sea!
- A* [en] → We can use our own bags. Let's save the sea!
    'eco bag' is Japanese-made English, not US usage

## L300 school.topic  votes=1 OBJ
before: まとめ：6ねんせいちゅうばん はっぴょうかい（ワールド10 ぜんぶ）
- B* [objective] → まとめ：はっぴょうかい（ワールド10 ぜんぶ）
    Our child is a 2nd grader; calling it a 6th-grade mid-year show is wrong for the child (same rule as the earlier 3ねんせい はっぴょうかい fix)

## L271 teacher.segments[9].say  votes=1
before: Sound time! C often says k, like cat. But with E, I or Y after it, C says s! Ice. City. Rice. Pencil. cat の ク と ちがって ス の おと。
- C [tts] → Sound time! C often says ク, like cat. But with E, I or Y after it, C says ス! Ice. City. Rice. Pencil. cat の ク と ちがって ス の おと。
    TTS reads the lone 's' as the letter name 'ess' (starts with an e sound), which is the opposite of the /s/ being taught; 'k' becomes 'kay'. Voice the sounds as ス/ク as the subtitles do. Same issue in L272-L275 seg9 (separate findings).

## L271 teacher.segments[10].say  votes=1
before: Blend it. i, ce, ice! r, i, ce, rice! Your turn. Ice, city, rice, pencil.
- C [tts] → Blend it. アイ、ス、ice! ル、アイ、ス、rice! Your turn. Ice, city, rice, pencil.
    'ce,' is read as 'see' or spelled 'C E', and 'r,' as 'ar', so nothing blends. Use the sounds, as the W1/W7 blending lines were fixed; subtitles can keep i・ce.

## L272 conversation.rolePlay.turns[3].answers[1].en  votes=1
before: They live in the zoo, too!
- A [en] → They live in zoos, too!
    A US child says 'in zoos' for animals in general; 'the zoo' sounds like one specific zoo. Reply already says 'some live in zoos'.

## L272 teacher.segments[9].say  votes=1
before: Sound time! At the end of a word, C E says s. Face. Dance. Juice. Place. さいごの e は よまないよ。
- C [tts] → Sound time! At the end of a word, C E says ス. Face. Dance. Juice. Place. さいごの e は よまないよ。
    Lone 's' is voiced as the letter name 'ess', not the /s/ sound.

## L272 teacher.segments[10].say  votes=1
before: Blend it. f, a, ce, face! p, l, a, ce, place! A penguin with juice on its face! Your turn. Face, dance, juice, place.
- C [tts] → Blend it. フ、エイ、ス、face! プ、ル、エイ、ス、place! A penguin with juice on its face! Your turn. Face, dance, juice, place.
    Letter names 'eff, ay, see / pee, el' do not blend into face/place, and 'ce' is read as 'see'. Use the sounds; keep the letters in the subtitles.

## L273 conversation.lines[3].ja  votes=1
before: ささを たべるよ。1にちじゅう たべているの！
- B [consistency] → ささを たべるよ。いちにちじゅう たべているの！
    The role-play writes いちにちじゅう. A digit inside 一日中 reads oddly for a 6-year-old and may be misread. teacher.segments[7].subtitleJa quotes this line, so change it there too.

## L273 teacher.segments[8].say  votes=1
before: Here's the point. Ask, "What do," then the animal, then "eat?" Answer, "They eat," then the food. Where は ばしょ、What は なに だよ。
- C [ja] → Here's the point. Ask, "What do," then the animal, then "eat?" Answer, "They eat," then the food. Where は どこ、What は なに だよ。
    Say does not match subtitleJa (Where は「どこ」), and どこ/なに is the natural pair for a 1st grader.

## L273 teacher.segments[9].say  votes=1
before: Sound time! I C E and A C E. The C says s. Mice. Space. Slice. Race. ice は アイス、ace は エイス。
- C [tts] → Sound time! I C E and A C E. The C says ス. Mice. Space. Slice. Race. ice は アイス、ace は エイス。
    Lone 's' is voiced as the letter name 'ess', not the /s/ sound.

## L273 teacher.segments[10].say  votes=1
before: Blend it. m, ice, mice! sp, ace, space! Mice racing in space? Zoom! Your turn. Mice, space, slice, race.
- C [tts] → Blend it. ム、ice, mice! スプ、ace, space! Mice racing in space? Zoom! Your turn. Mice, space, slice, race.
    'm,' is read 'em' and 'sp,' is spelled 'S P' by TTS, so the onset does not blend with ice/ace. Voice the sounds.

## L274 conversation.rolePlay.turns[3].answers[1].ja  votes=1
before: エコバッグを つかえるよ。
- A [en] → ぬのの バッグを つかえるよ。
    Keep JA matched to 'cloth bags' (optional; エコバッグ is fine in Japanese if EN keeps a natural US term).

## L274 teacher.segments[10].say  votes=1
before: Blend it. f, a, n, cy, fancy! p, r, i, n, ce, prince! A fancy prince picks up trash! Your turn. Fancy, cell, prince.
- C [tts] → Blend it. フ、ア、ン、スィー、fancy! プ、ル、イ、ン、ス、prince! A fancy prince picks up trash! Your turn. Fancy, cell, prince.
    Lone 'a' and 'i' are read as long letter names (ay, eye), the wrong vowels for fancy/prince; 'cy'/'ce' become 'see why'/'see'. Use the sounds.

## L275 teacher.segments[9].say  votes=1
before: Sound review! Look at the letter after C. City and ice say s. Cat and cup say k. e、i、y なら ス だよ。
- C [tts] → Sound review! Look at the letter after C. City and ice say ス. Cat and cup say ク. e、i、y なら ス だよ。
    Lone 's'/'k' are voiced as letter names 'ess'/'kay', not the sounds being contrasted.

## L275 teacher.segments[10].say  votes=1
before: S or K? Listen. City, s! Cat, k! Ice, s! Cup, k! Your turn. City, cat, ice, cup.
- C [tts] → ス or ク? Listen. City, ス! Cat, ク! Ice, ス! Cup, ク! Your turn. City, cat, ice, cup.
    The whole activity is hearing /s/ vs /k/, but TTS will say 'ess'/'kay' after each word. Voice the sounds as the subtitleJa does.

## L276 teacher.segments[9].say  votes=1
before: New sound! G with E, I or Y after it says j. Giant. Page. Gem. Cage. go の グ と ちがって ジ の おと。
- B [level] → New sound! G with E, I or Y after it says j. Giant. Page. Gem. Cage. gem は ほうせき。go の グ と ちがって ジ の おと。
    gem is unknown to a 6-year-old and is never explained, while giant, page and cage all show up in TPR. Add a one-word meaning, as L274 does for fancy and prince.

## L276 teacher.segments[10].say  votes=1
before: Blend it. g, i, ant, giant! p, a, ge, page! A giant reads a tiny page! Your turn. Giant, page, gem, cage.
- C [tts] → Blend it. ジ、アイ、アント、giant! プ、エイ、ジ、page! A giant reads a tiny page! Your turn. Giant, page, gem, cage.
    'ge,' is read as 'gee' or spelled 'G E' and 'p,' as 'pee', so the target ジ sound is not heard. Use the sounds.

## L277 teacher.segments[10].say  votes=1
before: Blend it. h, u, ge, huge! st, a, ge, stage! A huge orange dances on the stage! Your turn. Huge, large, stage, orange.
- C [tts] → Blend it. ヒ、ユー、ジ、huge! スト、エイ、ジ、stage! A huge orange dances on the stage! Your turn. Huge, large, stage, orange.
    'st,' is read as 'Street/Saint', 'h,' as 'aitch' and 'ge' as 'gee'/'G E'. Use the sounds.

## L278 teacher.segments[2].say  votes=1
before: School lunch. We eat it together at school. Itadakimasu! school lunch は きゅうしょく。School lunch!
- C [tts] → School lunch. We eat it together at school. いただきます！ school lunch は きゅうしょく。School lunch!
    Romaji 'Itadakimasu' gets an English reading (eye-ta-da-ki-mass). Write it in hiragana so it is voiced as Japanese; subtitleEn can keep the romaji.

## L278 teacher.segments[10].say  votes=1
before: Blend it. g, y, m, gym! m, a, g, i, c, magic! A giraffe does magic in the gym! Your turn. Gym, magic, giraffe, energy.
- C [tts] → Blend it. ジ、イ、ム、gym! ム、ア、ジ、イ、ク、magic! A giraffe does magic in the gym! Your turn. Gym, magic, giraffe, energy.
    TTS says 'jee, why, em' and 'em, ay, jee, eye, see': the y and the final c come out as 'why'/'see', which contradicts the c=ク/s lessons just taught. Use the sounds.

## L278 teacher.segments[20].say  votes=1
before: Gochisousama! You can ask What's in the curry, and say The rice is from Niigata. gi と gy の ジ も よめたね。Next, talk with Riko! このあと リコちゃんと おはなし してみてね。Bye-bye!
- C [tts] → ごちそうさま！ You can ask What's in the curry, and say The rice is from Niigata. gi と gy の ジ も よめたね。Next, talk with Riko! このあと リコちゃんと おはなし してみてね。Bye-bye!
    Romaji 'Gochisousama' gets an English reading. Use hiragana in say (subtitleJa already has ごちそうさま).

## L279 teacher.segments[10].say  votes=1
before: Blend it. g, e, n, tle, gentle! b, r, i, dge, bridge! A gentle fox on a bridge! Your turn. Gentle, germ, ginger, bridge.
- C [tts] → Blend it. ジ、エ、ン、トゥル、gentle! ブ、ル、イ、ジ、bridge! A gentle fox on a bridge! Your turn. Gentle, germ, ginger, bridge.
    Lone 'e'/'i' are read 'ee'/'eye' (wrong vowels), and 'tle'/'dge' are garbled or spelled. Use the sounds.

## L280 quiz-template  votes=1
before: bag の g は「グ」（g と おなじ おと）。g の あとが e・i・y では ない ときは「グ」だよ。
- C [quiz] → bag の g は「グ」（go の g と おなじ おと）。g の あとが e・i・y では ない ときは「グ」だよ。
    For the hard-g answer the template explains g as 'the same sound as g', which says nothing. Give a key word, as the c/k template uses cat.

## L281 quiz-template  votes=1
before: 2つ いじょうの まとまりの ことばの おわりの y は「イー」が おおいよ。
- B [quiz] → happy や baby みたいに、ほかに ぼいんが ある ことばの おわりの y は「イー」が おおいよ。
    '2つ いじょうの まとまり' (syllables) means nothing to a 6-year-old. The suggested wording matches the 'ほかに ぼいんが あるか' rule taught in L283-284.

## L282 teacher.segments[7].say  votes=1
before: Yes! In Australia, Christmas is in summer. People go to the beach. Haru laughs. It's sunny and hot. Santa in shorts! はんズボンの サンタさん！
- C [tts] → I say, Yes! In Australia, Christmas is in summer. People go to the beach. Haru laughs. It's sunny and hot. Santa in shorts! はんズボンの サンタさん！
    The segment opens with an unattributed quote, so listening only, it is unclear who says 'Yes!'. Other segments use 'I say,' for Ms. Emma's own line.

## L283 teacher.segments[2].say  votes=1
before: Bow. Feet together, hands at your sides, and bend slowly. bow は おじぎ。Bow!
- C [tts] → Bow. Feet together, hands at your sides, and bend slowly. bow は おじぎ。Let's bow!
    Standalone 'Bow.' is often voiced /boʊ/ (ribbon, bow and arrow) and not /baʊ/. A verb frame helps; check the generated audio here and for the vocab/quiz audio of 'bow'.

## L283 teacher.segments[10].say  votes=1
before: Blend it. f, l, y, fly! s, k, y, sky! Fly in the sky! Don't cry, just try! Your turn. Fly, sky, cry, try. おおきな くちで アイ！
- C [tts] → Blend it. フ、ル、アイ、fly! ス、ク、アイ、sky! Fly in the sky! Don't cry, just try! Your turn. Fly, sky, cry, try. おおきな くちで アイ！
    'f, l' and 's, k' are voiced as the letter names 'eff, el' and 'ess, kay', so they do not blend. Use the sounds.

## L286 teacher.segments[9].say  votes=1
before: Sound time! L E at the end says ul. The E is quiet. Apple. Little. Table. Bubble. さいごの e は よまないよ。
- C [tts] → Sound time! L E at the end says ull. The E is quiet. Apple. Little. Table. Bubble. さいごの e は よまないよ。
    'ul' is not an English spelling TTS knows; it may be read as letters 'U L' or 'ool'. 'ull' (as in dull) gives /əl/. Update subtitleEn the same.

## L287 school.expressions[2].ja  votes=1
before: ためしてみて！
- B [consistency] → たべてみて！
    Same lesson teaches Try it! as たべてみて (seg 8, Birimo line, role-play); the item gloss ためしてみて is a different, stiffer phrase for the same target

## L287 teacher.segments[9].say  votes=1
before: Sound time! L E at the end says ul again. Candle. Puzzle. Bottle. Simple. おわりの le は ル。
- C [tts] → Sound time! L E at the end says ull again. Candle. Puzzle. Bottle. Simple. おわりの le は ル。
    'ul' may be read as letters or 'ool'; 'ull' reads as /əl/. Update subtitleEn the same.

## L288 conversation.rolePlay.turns[1].answers[1].reply.ja  votes=1
before: そう！ ひろばが ひろいの！
- A [ja] → そう！ はらっぱが ひろいの！
    ひろばが ひろい is a clumsy repetition; はらっぱ fits a soccer field in a park

## L288 teacher.segments[16].say  votes=1
before: Your turn! Think of a fun place. I recommend the... You can... ばしょの なまえは いわなくて いいよ。
- B [ja] → Your turn! Think of a fun place. I recommend the... You can... ほんとうの ばしょの なまえは いわなくて いいよ。
    'You don't have to say the place name' contradicts the task (I recommend the park = a place name); subtitle already says ほんとうの ばしょの なまえ (real names); say should match

## L288 teacher.segments[9].say  votes=1
before: Sound time! More L E words. It says ul. Turtle. Purple. Jungle. Eagle. おわりの le は ル。
- C [tts] → Sound time! More L E words. It says ull. Turtle. Purple. Jungle. Eagle. おわりの le は ル。
    'ul' may be read as letters or 'ool'; 'ull' reads as /əl/. Update subtitleEn the same.

## L288 teacher.segments[8].say  votes=1
before: Here's the point. "I recommend," then the place. "You can," then what to do there. "Too" means also. too は 〜も だよ。
- C [tts] → Here's the point. "I recommend," then the place. "You can," then what to do there. "Too" means also. too は「も」だよ。
    The wave dash 〜 in voiced text can be read aloud (から) or cause a glitch; drop it.

## L289 teacher.segments[17].say  votes=1
before: Your turn! Recommend a place and say why. I recommend the... You can... なまえは いわなくて いいよ。
- B [ja] → Your turn! Recommend a place and say why. I recommend the... You can... ほんとうの なまえは いわなくて いいよ。
    Confusing for a 6-year-old: the task is to name a place; the intent is 'no real/proper names' (privacy), as in L288 subtitle

## L289 conversation.aiTask.goalJa  votes=1
before: ハルと、I recommend ～. と You can ～. で おすすめと りゆうを つたえよう（ばしょの なまえは いわなくて OK）
- B [ja] → ハルと、I recommend ～. と You can ～. で おすすめと りゆうを つたえよう（ほんとうの ばしょの なまえは いわなくて OK）
    Same contradiction: recommending a place requires saying zoo/park; L288 goalJa correctly says ほんとうの…なまえ

## L289 teacher.segments[9].say  votes=1
before: Sound time! L E at the end says ul. Uncle. Tickle. Giggle. Needle. おわりの le は ル。
- C [tts] → Sound time! L E at the end says ull. Uncle. Tickle. Giggle. Needle. おわりの le は ル。
    'ul' may be read as letters or 'ool'; 'ull' reads as /əl/. Update subtitleEn the same.

## L289 teacher.segments[10].say  votes=1
before: Tick, le, tickle! Gig, gle, giggle! My uncle tickles me, and I giggle! Your turn. Uncle, tickle, giggle, needle. わらわないで いえるかな？
- C [tts] → Tick, ull, tickle! Gig, gle, giggle! My uncle tickles me, and I giggle! Your turn. Uncle, tickle, giggle, needle. わらわないで いえるかな？
    A lone 'le' will be read as French 'luh' or the letters 'L E', not /əl/. Subtitle can keep tick・le.

## L290 vocab[0].ja  votes=1
before: ずかん（えほん）
- B [consistency] → えほん
    picture book means えほん, not ずかん (illustrated encyclopedia); L286 already taught picture book = えほん, so the child gets two meanings for one word

## L290 teacher.segments[9].say  votes=1
before: Sound review! Candy, the Y says ee. Sky, the Y says eye. Little and purple, the L E says ul. y と le の ふりかえり！
- C [tts] → Sound review! Candy, the Y says ee. Sky, the Y says eye. Little and purple, the L E says ull. y と le の ふりかえり！
    'ul' may be read as letters or 'ool'; 'ull' reads as /əl/. Update subtitleEn the same.

## L290 teacher.segments[18].say  votes=1
before: Quiz time! Which word has the ul sound at the end? A, purple. Or B, candy. どっちかな？
- C [tts] → Quiz time! Which word has the ull sound at the end? A, purple. Or B, candy. どっちかな？
    'ul' may be read as letters or 'ool'; 'ull' reads as /əl/. Update subtitleEn the same.

## L290 teacher.segments[19].say  votes=1
before: It's A! Purple. The L E says ul. Candy ends with ee. Super reader! すごい！
- C [tts] → It's A! Purple. The L E says ull. Candy ends with ee. Super reader! すごい！
    'ul' may be read as letters or 'ool'; 'ull' reads as /əl/. Update subtitleEn the same.

## L291 conversation.rolePlay.turns[0].answers[1].ja  votes=1
before: すなはまを そうじしよう！
- B [consistency] → ビーチを そうじしよう！
    Target expression Let's clean the beach is glossed ビーチを そうじしましょう in the item, seg 15 and the conversation; the child's answer card should use the same familiar word, not the harder すなはま

## L291 quiz-template  votes=1
before: paw は「aw」。2つの もじで「オー」の おとに なるよ（aw と au は おなじ おと。みじかい a とは ちがう）。
- B [quiz] → paw は「aw」。2つの もじで「オー」の おとに なるよ（みじかい a とは ちがう）。
    In L291 au has not been taught yet (introduced in L292); mention 'aw と au は おなじ おと' only from L292 on (one new thing at a time)

## L291 teacher.segments[19].say  votes=1
before: It's B! Let's clean the beach. Let's invites your friends. You're a beach hero! せいかい！
- C [tts] → It's B! Let's clean the beach. The word Let's invites your friends. You're a beach hero! せいかい！
    Spoken aloud, 'Let's invites your friends' sounds like a grammar mistake; the quotation is invisible in audio. Update subtitleEn the same.

## L292 teacher.segments[12].say  votes=1
before: Pour some sauce on your rice. Mmm! And... pause. Freeze! Don't move! Hee hee, great statues! ぴたっと とまって。
- B [ja] → Pour some sauce on your food. Mmm! And... pause. Freeze! Don't move! Hee hee, great statues! ぴたっと とまって。
    ごはんに ソース (Worcester-type sauce on plain rice) is odd for a Japanese child; 'on your food' keeps the TPR (also update subtitles: ごはんに → たべものに / rice → food)

## L292 teacher.segments[3].say  votes=1
before: Teeth. Show me your teeth. Big smile! Teeth! は だよ。
- C [tts] → Teeth. Show me your teeth. Big smile! Teeth! はの こと だよ。
    A lone は will very likely be read as the particle 'wa', so the child hears 'wa da yo' instead of 'ha' (tooth).

## L292 teacher.segments[9].say  votes=1
before: Sound time! Remember aw? A and U make the same sound. Au! aw と おなじ オー。
- C [tts] → Sound time! Remember aw? A and U make the same sound. Aw! aw と おなじ オー。
    TTS tends to read 'Au!' as 'ow' (German/ouch) or as letters; 'Aw!' gives the target /ɔː/ sound. Subtitle can keep Au!

## L293 conversation.lines[0].ja  votes=1
before: へらす・くりかえし つかう・リサイクル！なにが できる？
- B [consistency] → へらす・もう いちど つかう・リサイクル！なにが できる？
    reuse is glossed もう いちど つかう in the items, segments 0/6/8/17-19 and quiz; くりかえし つかう here (and in title/role-play/closing) gives the child two different glosses for the same word

## L293 conversation.rolePlay.turns[0].answers[1].ja  votes=1
before: かんと ボトルを リサイクルしよう。
- B [consistency] → かんや びんを リサイクルしよう。
    Target expression gloss is かんや びんを リサイクルしましょう (item, conversation, seg 15); the child's answer card should match

## L294 teacher.segments[20].subtitleJa  votes=1
before: すばらしい、エネルギー セーバーの みんな！ We can walk or ride a bike. と Let's turn off the lights. が いえたね。aw、au、ew の ことばも よめたよ。このあと リコちゃんと おはなし してみてね。バイバイ！
- A [ja] → すばらしい、エネルギーを たいせつに する みんな！ We can walk or ride a bike. と Let's turn off the lights. が いえたね。aw、au、ew の ことばも よめたよ。このあと リコちゃんと おはなし してみてね。バイバイ！
    エネルギー セーバー is katakana English a 1st grader won't know; segment 0 already uses エネルギーを たいせつに する みんな

## L294 teacher.segments[5].say  votes=1
before: Car. Vroom, vroom! Hands on the wheel. Car!
- C [consistency] → Car. Vroom, vroom! Hands on the wheel. Car! くるま だよ。
    Only vocab segment in the lesson with no spoken Japanese meaning; subtitleJa shows car は「くるま」 but the child never hears it.

## L295 conversation.rolePlay.turns[1].answers[0].ja  votes=1
before: それは いい かんがえ！
- B [consistency] → それは いい アイデア！
    This answer is the lesson's target That's a good idea!, glossed それは いい アイデア everywhere else (item, seg 1/16/18/19); keep the same Japanese so the child links them

## L296 school.expressions[1].ja  votes=1
before: ウミガメは きけんな めに あっています。
- B [level] → ウミガメは あぶない めに あっています。
    seg 14 subtitle and all dialog use あぶない; きけんな めに あう is a harder, adult phrase and differs from what the child hears in the lesson

## L296 teacher.segments[9].say  votes=1
before: Sound review! Sometimes C says s, and G says j. c は ス、g は ジ。
- C [tts] → Sound review! Sometimes C sounds like the S in sun, and G sounds like the J in jam. c は ス、g は ジ。
    TTS reads single letters as names: 'C says ess', 'G says jay', which is not the sound being taught. Update subtitleEn the same.

## L297 teacher.segments[9].say  votes=1
before: Sound review! Sunny, the Y says ee. Cry, the Y says eye. Puzzle and eagle, L E says ul. おわりの y と le だよ。
- C [tts] → Sound review! Sunny, the Y says ee. Cry, the Y says eye. Puzzle and eagle, L E says ull. おわりの y と le だよ。
    'ul' may be read as letters or 'ool'; 'ull' reads as /əl/. Update subtitleEn the same.

## L299 conversation.rolePlay.turns[0].partner.ja  votes=1
before: しまを さんぽしよう！ みて、りょうせん！ きみは さかな すき？
- B [level] → しまを さんぽしよう！ みて、りょうしさんの ふね！ きみは さかな すき？
    りょうせん (漁船) is an adult kango a 6-7-year-old won't know in kana; りょうしさんの ふね is clear

## L299 teacher.segments[9].say  votes=1
before: Sound review! Rice, C says s. Gem, G says j. Baby, Y says ee. Bubble, L E says ul. 4つの おとを ふりかえろう。
- C [tts] → Sound review! Rice, C sounds like the S in sun. Gem, G sounds like the J in jam. Baby, Y says ee. Bubble, L E says ull. 4つの おとを ふりかえろう。
    Single letters 's'/'j' are read as letter names (ess/jay), and 'ul' may be read as letters; give TTS-safe sound cues. Update subtitleEn the same.

## L299 teacher.segments[18].say  votes=1
before: Quiz time! Bubble. What do the letters L E say? A, ul? Or B, lee? どっち？
- C [tts] → Quiz time! Bubble. What do the letters L E say? A, ull? Or B, lee? どっち？
    'ul' may be read as letters 'U L', making choice A unintelligible; 'ull' reads as /əl/. Update subtitleEn the same.

## L299 teacher.segments[19].say  votes=1
before: It's A, ul! Bubble, puzzle, eagle. Wonderful ears! せいかい！
- C [tts] → It's A, ull! Bubble, puzzle, eagle. Wonderful ears! せいかい！
    'ul' may be read as letters or 'ool'; 'ull' reads as /əl/. Update subtitleEn the same.

## L300 teacher.segments[9].say  votes=1
before: Grand sound review! C says s. G says j. Y says ee or eye. L E says ul. A W and A U say aw. E W says oo. ワールド10の おと ぜんぶ！
- C [tts] → Grand sound review! C sounds like the S in sun. G sounds like the J in jam. Y says ee or eye. L E says ull. A W and A U say aw. E W says oo. ワールド10の おと ぜんぶ！
    Single letters 's'/'j' are read as letter names (ess/jay), and 'ul' may be read as letters. Update subtitleEn the same.
