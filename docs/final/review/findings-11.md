# world 11: 指摘 345（欄 257・2人 いじょう 76・objective 102）

## L301 teacher.segments[0].say  votes=2 OBJ
before: Hello, my dreamers! Welcome to the City of Dreams! Look at all the tall shining towers. Today we start a very special book, a graduation album! そつぎょうアルバムを つくるよ。
- A* [level] → Hello, my dreamers! Welcome to the City of Dreams! Look at all the tall shining towers. Today we start a very special book, a class memory album! おもいでアルバムを つくるよ。
    Our child is a 2nd grader; 'our graduation album' assumes the class is graduating (6th grade). A US 2nd-grade class makes an end-of-year memory book/album.
- B [level] → Hello, my dreamers! Welcome to the City of Dreams! Look at all the tall shining towers. Today we start a very special book, a memory album! おもいでアルバムを つくるよ。
    L301-305 frame is the child's own graduation album (小6 topic); a 2nd grader is not graduating. 'memory album / おもいでアルバム' keeps the scene; same issue in L305 album lines and しゅうがくりょこう (えんそく fits age 7-8)

## L302 conversation.rolePlay.turns[4].answers[1].ja  votes=2 OBJ
before: つなひきが たのしかった。たのしかったよ！
- A* [ja] → つなひきが たのしかった。かったよ！
    Japanese repeats たのしかった twice in a row; match the revised en (We won!).
- B [ja] → つなひきが たのしかった。ちからいっぱい ひっぱったよ！
    Repeats たのしかった; match the en fix

## L306 conversation.lines[3].en  votes=3 OBJ
before: I want to run again in junior high!
- A* [level] → I want to run again next year!
    Kiko is the child's peer; 'run again in junior high' assumes the class is about to enter junior high, wrong for a 2nd grader.
- B* [objective] → I want to run again next year!
    Kiko is the child's classmate (2nd grade); 'junior high' assumes they are 6th graders (learning-item line, objective)
- C* [level] → I want to run again next year!
    Assumes the child's own grade (about to enter junior high). Our child is a 2nd grader. Matches the fix to segments[7].

## L306 conversation.lines[3].ja  votes=3 OBJ
before: ちゅうがくでも はしりたい！
- A* [level] → らいねんも はしりたい！
    Match en: ちゅうがく assumes the child's own grade.
- B* [objective] → らいねんも はしりたい！
    Same grade assumption; match en fix
- C* [level] → らいねんも はしりたい！
    Pairs with the lines[3].en fix. ちゅうがく assumes the child is a 6th grader.

## L306 teacher.segments[7].say  votes=3 OBJ
before: Riko says, Our class was the red team. We had a lot of fun. Kiko says, I want to run again in junior high! ちゅうがくでも はしりたいんだって。
- A* [level] → Riko says, Our class was the red team. We had a lot of fun. Kiko says, I want to run again next year! らいねんも はしりたいんだって。
    Junior high assumes a 6th-grade child; our child is a 2nd grader.
- B* [objective] → Riko says, Our class was the red team. We had a lot of fun. Kiko says, I want to run again next year! らいねんも はしりたいんだって。
    Junior high assumes 6th grade; match lines[3] fix
- C* [level] → Riko says, Our class was the red team. We had a lot of fun. Kiko says, I want to run again next year! らいねんも はしりたいんだって。
    Our children here are 2nd graders. 'Run again in junior high' makes the cast (and the child) about to finish elementary school. Update both subtitles and conversation.lines[3] to match.

## L306 teacher.segments[7].subtitleJa  votes=2 OBJ
before: リコちゃん「わたしたちの クラスは あかぐみ。とても たのしかった。」 キコちゃん「ちゅうがくでも はしりたい！」 ちゅうがくでも はしりたいんだって。
- A* [level] → リコちゃん「わたしたちの クラスは あかぐみ。とても たのしかった。」 キコちゃん「らいねんも はしりたい！」 らいねんも はしりたいんだって。
    Match say.
- B* [objective] → リコちゃん「わたしたちの クラスは あかぐみ。とても たのしかった。」 キコちゃん「らいねんも はしりたい！」 らいねんも はしりたいんだって。
    Match lines[3] fix

## L306 teacher.segments[7].subtitleEn  votes=2 OBJ
before: Riko says, Our class was the red team. We had a lot of fun. Kiko says, I want to run again in junior high!
- A* [level] → Riko says, Our class was the red team. We had a lot of fun. Kiko says, I want to run again next year!
    Match say.
- B* [objective] → Riko says, Our class was the red team. We had a lot of fun. Kiko says, I want to run again next year!
    Match lines[3] fix

## L313 conversation.rolePlay.turns[1].answers[0].reply.ja  votes=2 OBJ
before: わあ！ およぐのが つよいね！
- A* [ja] → わあ！ およぐのが とくいなんだね！
    およぐのが つよい is unnatural Japanese (literal 'strong swimmer'); とくい is the natural word.
- B* [ja] → わあ！ およぐの、すごいね！
    およぐのが つよい is not natural Japanese

## L316 teacher.segments[0].say  votes=3 OBJ
before: Hi, everybody! Look at this colorful club guide. So many clubs! Soon you'll start junior high school. Exciting, right? もうすぐ ちゅうがくせいだね。
- A* [objective] → Hi, everybody! Look at this colorful club guide. So many clubs! Someday you'll go to junior high school. Exciting, right? いつか ちゅうがくせいに なるんだね。
    Our child is a 2nd grader; 'Soon you'll start junior high' assumes a 6th grader. Update subtitleEn/subtitleJa to match.
- B* [objective] → Hi, everybody! Look at this colorful club guide. So many clubs! Someday you'll go to junior high school. Exciting, right? いつか ちゅうがくせいだね。
    Our child is in 2nd grade (age 7-8); junior high is years away, not 'soon' (BRIEF: no child-grade assumptions)
- C* [objective] → Hi, everybody! Look at this colorful club guide. So many clubs! Big kids join clubs in junior high school. Exciting, right? ちゅうがくせいに なると ぶかつが あるんだね。
    Our child is a 2nd grader; 'Soon you'll start junior high' / 'もうすぐ ちゅうがくせい' assumes the child's own grade.

## L316 conversation.lines[0].en  votes=2 OBJ
before: Junior high school is coming soon! What club do you want to join?
- A* [objective] → Look at this junior high club guide! What club do you want to join?
    Haru and Riko are the child's 2nd-grade peers; junior high is not 'coming soon'. Update .ja (ちゅうがっこうの ぶかつ ガイドよ。なにぶに はいりたい？) and segment 6 too.
- B* [objective] → Someday you'll go to junior high! What club do you want to join?
    Our child is in 2nd grade (age 7-8); junior high is years away, not 'soon' (BRIEF: no child-grade assumptions)

## L316 teacher.segments[0].subtitleJa  votes=2 OBJ
before: やあ、みんな！ この カラフルな ぶかつ しょうかいを みて。ぶかつが いっぱい！ もうすぐ ちゅうがっこうが はじまるね。わくわくするね！ もうすぐ ちゅうがくせいだね。
- B* [objective] → やあ、みんな！ この カラフルな ぶかつ しょうかいを みて。ぶかつが いっぱい！ いつか ちゅうがっこうに いくね。わくわくするね！ いつか ちゅうがくせいだね。
    Our child is in 2nd grade (age 7-8); junior high is years away, not 'soon' (BRIEF: no child-grade assumptions)
- C* [objective] → やあ、みんな！ この カラフルな ぶかつ しょうかいを みて。ぶかつが いっぱい！ ちゅうがっこうでは ぶかつに はいるんだよ。わくわくするね！ ちゅうがくせいに なると ぶかつが あるんだね。
    Match the say fix; child is not about to enter junior high.

## L316 teacher.segments[0].subtitleEn  votes=2 OBJ
before: Hi, everybody! Look at this colorful club guide. So many clubs! Soon you'll start junior high school. Exciting, right?
- B* [objective] → Hi, everybody! Look at this colorful club guide. So many clubs! Someday you'll go to junior high school. Exciting, right?
    Our child is in 2nd grade (age 7-8); junior high is years away, not 'soon' (BRIEF: no child-grade assumptions)
- C* [objective] → Hi, everybody! Look at this colorful club guide. So many clubs! Big kids join clubs in junior high school. Exciting, right?
    Match the say fix.

## L317 teacher.segments[2].say  votes=3 OBJ
before: Junior high student. That's you, very soon! ちゅうがくせい だよ。 Junior high student!
- A* [objective] → Junior high student. A big kid at junior high school! ちゅうがくせい だよ。 Junior high student!
    'That's you, very soon!' is wrong for a 2nd grader. Update subtitles (もうすぐ あなたの ことだよ -> ちゅうがっこうに かよう おにいさん・おねえさん だよ).
- B* [objective] → Junior high student. Big kids in junior high! ちゅうがくせい だよ。 Junior high student!
    Our child is in 2nd grade (age 7-8); junior high is years away, not 'soon' (BRIEF: no child-grade assumptions)
- C* [objective] → Junior high student. A big kid at junior high! ちゅうがくせい だよ。 Junior high student!
    Child is 7-8; 'That's you, very soon!' is false.

## L317 teacher.segments[2].subtitleJa  votes=2 OBJ
before: junior high student。もうすぐ あなたの ことだよ！ ちゅうがくせい だよ。junior high student！
- B* [objective] → junior high student。ちゅうがっこうの おにいさん、おねえさん！ ちゅうがくせい だよ。junior high student！
    Our child is in 2nd grade (age 7-8); junior high is years away, not 'soon' (BRIEF: no child-grade assumptions)
- C* [objective] → junior high student。ちゅうがっこうに かよう おにいさん、おねえさん！ ちゅうがくせい だよ。junior high student！
    Match the say fix; 'もうすぐ あなたの こと' is false for a 2nd grader.

## L317 teacher.segments[2].subtitleEn  votes=2 OBJ
before: Junior high student. That's you, very soon! Junior high student!
- B* [objective] → Junior high student. Big kids in junior high! Junior high student!
    Our child is in 2nd grade (age 7-8); junior high is years away, not 'soon' (BRIEF: no child-grade assumptions)
- C* [objective] → Junior high student. A big kid at junior high! Junior high student!
    Match the say fix.

## L320 conversation.rolePlay.closing.en  votes=2 OBJ
before: Great posters! I can't wait for junior high!
- A* [objective] → Great posters! The clubs look so fun!
    Our 2nd-grade child is not about to start junior high. Update .ja to すてきな ポスター！ ぶかつ、たのしそうだね！
- B* [objective] → Great posters! Junior high clubs look so fun!
    Our child is in 2nd grade (age 7-8); junior high is years away, not 'soon' (BRIEF: no child-grade assumptions)

## L321 teacher.segments[0].say  votes=3 OBJ
before: Hello, my wonderful friends! Graduation is coming soon. Today in the City of Dreams, we're writing thank-you cards. そつぎょうが ちかいね。
- A* [objective] → Hello, my wonderful friends! The school year is almost over. Today in the City of Dreams, we're writing thank-you cards. もうすぐ 1ねんが おわるね。
    Our child is a 2nd grader, not graduating. Update subtitles to match.
- B* [objective] → Hello, my wonderful friends! The school year is almost over. Today in the City of Dreams, we're writing thank-you cards. もうすぐ がくねんの おわりだね。
    Our child is in 2nd grade; elementary graduation is not coming for them (BRIEF: no child-grade assumptions)
- C* [objective] → Hello, my wonderful friends! The school year is almost over. Today in the City of Dreams, we're writing thank-you cards. もうすぐ 1ねんが おわるね。
    Ms. Emma tells a 2nd grader their graduation is near; keep the thank-you scene without the child's grade (conversation.lines[0] and rolePlay turn0 also say 'Graduation is coming').

## L321 conversation.lines[0].en  votes=2 OBJ
before: Graduation is coming. Let's write thank-you cards.
- A* [objective] → The school year is almost over. Let's write thank-you cards.
    Graduation assumes 6th grade. Update .ja to もうすぐ 1ねんが おわるわね。ありがとうカードを かきましょう。
- B* [objective] → The school year is almost over. Let's write thank-you cards.
    Our child is in 2nd grade; elementary graduation is not coming for them (BRIEF: no child-grade assumptions)

## L321 conversation.rolePlay.turns[0].partner.en  votes=2 OBJ
before: Graduation is coming. Let's write thank-you cards! Who do you want to thank?
- A* [objective] → The school year is almost over. Let's write thank-you cards! Who do you want to thank?
    Graduation assumes 6th grade; same for aiTask.starterEn. Update .ja (もうすぐ そつぎょう -> もうすぐ 1ねんが おわるね).
- B* [objective] → The school year is almost over. Let's write thank-you cards! Who do you want to thank?
    Our child is in 2nd grade; elementary graduation is not coming for them (BRIEF: no child-grade assumptions)

## L321 teacher.segments[0].subtitleJa  votes=2 OBJ
before: こんにちは、すてきな みんな！ もうすぐ そつぎょう。きょうは ゆめのみやこで ありがとうカードを かくよ。そつぎょうが ちかいね。
- B* [objective] → こんにちは、すてきな みんな！ もうすぐ がくねんの おわり。きょうは ゆめのみやこで ありがとうカードを かくよ。がくねんの おわりが ちかいね。
    Our child is in 2nd grade; elementary graduation is not coming for them (BRIEF: no child-grade assumptions)
- C* [objective] → こんにちは、すてきな みんな！ もうすぐ 1ねんが おわるよ。きょうは ゆめのみやこで ありがとうカードを かくよ。もうすぐ 1ねんが おわるね。
    Match the say fix.

## L321 teacher.segments[0].subtitleEn  votes=2 OBJ
before: Hello, my wonderful friends! Graduation is coming soon. Today in the City of Dreams, we're writing thank-you cards.
- B* [objective] → Hello, my wonderful friends! The school year is almost over. Today in the City of Dreams, we're writing thank-you cards.
    Our child is in 2nd grade; elementary graduation is not coming for them (BRIEF: no child-grade assumptions)
- C* [objective] → Hello, my wonderful friends! The school year is almost over. Today in the City of Dreams, we're writing thank-you cards.
    Match the say fix.

## L324 conversation.lines[2].en  votes=2 OBJ
before: I would like to see you again in junior high school.
- A* [objective] → I would like to see you again.
    Riko is the child's 2nd-grade peer, not leaving for junior high. Update .ja to また あいたいです。 and segment 7.
- B* [objective] → I would like to see you again.
    Riko is the child's classmate; 'see you again in junior high' means they are graduating now. Wrong for a 2nd grader; also matches item 'I would like to see you again.'

## L325 conversation.rolePlay.turns[5].answers[1].en  votes=2 OBJ
before: Let's sing the graduation song.
- A* [objective] → Let's sing a thank-you song.
    The child is a 2nd grader, not graduating; the lesson already has 'Sing a thank-you song'. Update .ja to ありがとうの うたを うたおう。
- B* [objective] → Let's sing the thank-you song.
    Our child is in 2nd grade; elementary graduation is not coming for them (BRIEF: no child-grade assumptions); also matches tpr 'Sing a thank-you song'

## L326 school.expressions[1].ja  votes=2 OBJ
before: わたしの いちばんの おもいでは しゅうがくりょこうです。
- A* [objective] → わたしの いちばんの おもいでは えんそくです。
    しゅうがくりょこう is a 6th-grade event a 2nd grader has not had; 'school trip' fits えんそく. Same in L326 lines[1].ja/rolePlay, L329 rolePlay turns[0].answers[1].ja, L330 expressions[1].ja/lines[2].ja/rolePlay/segments.
- B* [objective] → わたしの いちばんの おもいでは えんそくです。
    しゅうがくりょこう is the 6th-grade overnight trip a 2nd grader has never had; for this age 'school trip' = えんそく

## L330 teacherScript  votes=3 OBJ
before: Congratulations! ワールド11 さいごの レッスン！まずは スピード TPR。そのあと 小6 はっぴょうかい。おもいで・ゆめ・ぶかつ・ありがとう、ぜんぶ つかおう！つぎは ボスせんだよ。
- A* [objective] → Congratulations! ワールド11 さいごの レッスン！まずは スピード TPR。そのあと はっぴょうかい。おもいで・ゆめ・ぶかつ・ありがとう、ぜんぶ つかおう！つぎは ボスせんだよ。
    Kanji 小 in teacherScript and '小6' is not our 2nd-grade child's grade.
- B* [objective] → Congratulations! ワールド11 さいごの レッスン！まずは スピード TPR。そのあと ゆめの はっぴょうかい。おもいで・ゆめ・ぶかつ・ありがとう、ぜんぶ つかおう！つぎは ボスせんだよ。
    Kanji 小 in teacherScript (must be kanji-free), and a 6th-grade show assumes the child's grade
- C* [objective] → Congratulations! ワールド11 さいごの レッスン！まずは スピード TPR。そのあと はっぴょうかい。おもいで・ゆめ・ぶかつ・ありがとう、ぜんぶ つかおう！つぎは ボスせんだよ。
    Kanji 小 in teacherScript, and 小6 assumes the child's grade.

## L330 conversation.scene  votes=2 OBJ
before: The Grade 6 show on the City of Dreams stage
- A* [objective] → The big show on the City of Dreams stage
    Our child is a 2nd grader; 'Grade 6' is only the curriculum label.
- B* [objective] → The dream show on the City of Dreams stage
    Our child is in 2nd grade; a 'Grade 6 show' assumes the child's own grade (BRIEF names 小6 はっぴょうかい as wrong)

## L330 conversation.sceneJa  votes=2 OBJ
before: ゆめのみやこの ステージで 6ねんせい はっぴょうかい
- A* [objective] → ゆめのみやこの ステージで はっぴょうかい
    6ねんせい is wrong for our 2nd-grade child.
- B* [objective] → ゆめのみやこの ステージで ゆめの はっぴょうかい
    Our child is in 2nd grade; a 'Grade 6 show' assumes the child's own grade (BRIEF names 小6 はっぴょうかい as wrong)

## L330 conversation.lines[0].en  votes=2 OBJ
before: Welcome to the Grade 6 show! Let's hear your dream speeches.
- A* [objective] → Welcome to the big show! Let's hear your dream speeches.
    Grade 6 is wrong for our 2nd-grade child; update segment 6 too.
- B* [objective] → Welcome to the dream show! Let's hear your dream speeches.
    Our child is in 2nd grade; a 'Grade 6 show' assumes the child's own grade (BRIEF names 小6 はっぴょうかい as wrong)

## L330 conversation.lines[0].ja  votes=2 OBJ
before: 6ねんせい はっぴょうかいへ ようこそ！ゆめの スピーチを きかせてね。
- A* [objective] → はっぴょうかいへ ようこそ！ゆめの スピーチを きかせてね。
    6ねんせい is wrong for our 2nd-grade child; matches en fix.
- B* [objective] → ゆめの はっぴょうかいへ ようこそ！ゆめの スピーチを きかせてね。
    Our child is in 2nd grade; a 'Grade 6 show' assumes the child's own grade (BRIEF names 小6 はっぴょうかい as wrong)

## L330 conversation.aiTask.starterEn  votes=2 OBJ
before: Welcome to the Grade 6 show! I'm a little nervous. Are you ready?
- A* [objective] → Welcome to the big show! I'm a little nervous. Are you ready?
    Grade 6 is wrong for our 2nd-grade child.
- B* [objective] → Welcome to the dream show! I'm a little nervous. Are you ready?
    Our child is in 2nd grade; a 'Grade 6 show' assumes the child's own grade (BRIEF names 小6 はっぴょうかい as wrong)

## L330 conversation.rolePlay.turns[0].partner.en  votes=2 OBJ
before: Welcome to the Grade 6 show! I'm a little nervous. Are you ready?
- A* [objective] → Welcome to the big show! I'm a little nervous. Are you ready?
    Grade 6 is wrong for our 2nd-grade child.
- B* [objective] → Welcome to the dream show! I'm a little nervous. Are you ready?
    Our child is in 2nd grade; a 'Grade 6 show' assumes the child's own grade (BRIEF names 小6 はっぴょうかい as wrong)

## L330 conversation.rolePlay.turns[0].partner.ja  votes=2 OBJ
before: 6ねんせい はっぴょうかいへ ようこそ！ わたし、ちょっと どきどき してる。じゅんび いい？
- A* [objective] → はっぴょうかいへ ようこそ！ わたし、ちょっと どきどき してる。じゅんび いい？
    6ねんせい is wrong for our 2nd-grade child.
- B* [objective] → ゆめの はっぴょうかいへ ようこそ！ わたし、ちょっと どきどき してる。じゅんび いい？
    Our child is in 2nd grade; a 'Grade 6 show' assumes the child's own grade (BRIEF names 小6 はっぴょうかい as wrong)

## L330 teacher.segments[0].say  votes=3 OBJ
before: Congratulations, everyone! This is the last lesson of World 11. Welcome to the Grade 6 show on the City of Dreams stage! さいごの レッスン だよ！
- A* [objective] → Congratulations, everyone! This is the last lesson of World 11. Welcome to the big show on the City of Dreams stage! さいごの レッスン だよ！
    Grade 6 is wrong for our 2nd-grade child. Update subtitles (6ねんせい はっぴょうかい -> はっぴょうかい).
- B* [objective] → Congratulations, everyone! This is the last lesson of World 11. Welcome to the dream show on the City of Dreams stage! さいごの レッスン だよ！
    Our child is in 2nd grade; a 'Grade 6 show' assumes the child's own grade (BRIEF names 小6 はっぴょうかい as wrong)
- C* [objective] → Congratulations, everyone! This is the last lesson of World 11. Welcome to the big show on the City of Dreams stage! さいごの レッスン だよ！
    Welcoming a 2nd grader to 'the Grade 6 show' assumes the child's grade (slide.title 6ねんせい はっぴょうかい and seg6/conversation.lines[0] have the same issue).

## L330 teacher.segments[0].slide.title  votes=2 OBJ
before: 6ねんせい はっぴょうかい
- A* [objective] → はっぴょうかい
    6ねんせい is wrong for our 2nd-grade child.
- B* [objective] → ゆめの はっぴょうかい
    Our child is in 2nd grade; a 'Grade 6 show' assumes the child's own grade (BRIEF names 小6 はっぴょうかい as wrong)

## L330 teacher.segments[6].say  votes=2 OBJ
before: I say, Welcome to the Grade 6 show! Let's hear your dream speeches. Kiko goes first. My best memory is the music festival. My dream is to be a singer. Thank you for listening.
- A* [objective] → I say, Welcome to the big show! Let's hear your dream speeches. Kiko goes first. My best memory is the music festival. My dream is to be a singer. Thank you for listening.
    Grade 6 is wrong for our 2nd-grade child. Update subtitles too.
- B* [objective] → I say, Welcome to the dream show! Let's hear your dream speeches. Kiko goes first. My best memory is the music festival. My dream is to be a singer. Thank you for listening.
    Our child is in 2nd grade; a 'Grade 6 show' assumes the child's own grade (BRIEF names 小6 はっぴょうかい as wrong)

## L330 teacher.segments[5].say  votes=3 OBJ
before: Junior high school. Your next big step! ちゅうがっこう だよ。Junior high school!
- A* [objective] → Junior high school. The school after elementary school! ちゅうがっこう だよ。Junior high school!
    'Your next big step' tells a 2nd grader they are about to enter junior high. Update subtitles (つぎの おおきな いっぽ -> しょうがっこうの つぎの がっこう).
- B* [objective] → Junior high school. A school for big kids! ちゅうがっこう だよ。Junior high school!
    Our child is in 2nd grade (age 7-8); junior high is years away, not 'soon' (BRIEF: no child-grade assumptions)
- C* [objective] → Junior high school. A school for big kids! ちゅうがっこう だよ。Junior high school!
    For a 2nd grader junior high is not 'your next big step'.

## L330 teacher.segments[0].subtitleJa  votes=2 OBJ
before: おめでとう、みんな！ ワールド11 さいごの レッスン。ゆめのみやこの ステージ、6ねんせい はっぴょうかいへ ようこそ！ さいごの レッスン だよ！
- B* [objective] → おめでとう、みんな！ ワールド11 さいごの レッスン。ゆめのみやこの ステージ、ゆめの はっぴょうかいへ ようこそ！ さいごの レッスン だよ！
    Our child is in 2nd grade; a 'Grade 6 show' assumes the child's own grade (BRIEF names 小6 はっぴょうかい as wrong)
- C* [objective] → おめでとう、みんな！ ワールド11 さいごの レッスン。ゆめのみやこの ステージ、はっぴょうかいへ ようこそ！ さいごの レッスン だよ！
    Match the say fix.

## L330 teacher.segments[0].subtitleEn  votes=2 OBJ
before: Congratulations, everyone! This is the last lesson of World 11. Welcome to the Grade 6 show on the City of Dreams stage!
- B* [objective] → Congratulations, everyone! This is the last lesson of World 11. Welcome to the dream show on the City of Dreams stage!
    Our child is in 2nd grade; a 'Grade 6 show' assumes the child's own grade (BRIEF names 小6 はっぴょうかい as wrong)
- C* [objective] → Congratulations, everyone! This is the last lesson of World 11. Welcome to the big show on the City of Dreams stage!
    Match the say fix.

## L330 teacher.segments[5].subtitleJa  votes=2 OBJ
before: junior high school。つぎの おおきな いっぽ！ ちゅうがっこう だよ。junior high school！
- B* [objective] → junior high school。おにいさん、おねえさんの がっこう！ ちゅうがっこう だよ。junior high school！
    Our child is in 2nd grade (age 7-8); junior high is years away, not 'soon' (BRIEF: no child-grade assumptions)
- C* [objective] → junior high school。おにいさん、おねえさんの がっこう！ ちゅうがっこう だよ。junior high school！
    Match the say fix.

## L330 teacher.segments[5].subtitleEn  votes=2 OBJ
before: Junior high school. Your next big step! Junior high school!
- B* [objective] → Junior high school. A school for big kids! Junior high school!
    Our child is in 2nd grade (age 7-8); junior high is years away, not 'soon' (BRIEF: no child-grade assumptions)
- C* [objective] → Junior high school. A school for big kids! Junior high school!
    Match the say fix.

## L302 conversation.rolePlay.turns[4].answers[1].en  votes=2
before: I enjoyed tug-of-war. It was fun!
- A [en] → I enjoyed tug-of-war. We won!
    'I enjoyed' and 'It was fun' say the same thing twice; a second, different fact sounds natural.
- B [en] → I enjoyed tug-of-war. We pulled hard!
    'enjoyed' + 'It was fun' says the same thing twice; ja becomes たのしかった。たのしかったよ！

## L307 school.expressions[2].ja  votes=2
before: わたしたちは つかれたけど しあわせでした。
- A [ja] → わたしたちは つかれたけど うれしかったです。
    'happy' after sports day is うれしい/たのしい; しあわせ is stiff translationese. The role-play already uses うれしかった (consistency).
- B [ja] → わたしたちは つかれたけど うれしかったです。
    しあわせ for 'happy' after a race is translationese; role-play already uses つかれたけど うれしかった

## L307 conversation.lines[2].ja  votes=2
before: つかれたけど しあわせだった。
- A [ja] → つかれたけど うれしかった。
    Natural kid Japanese and consistent with rolePlay turns[2].answers[0].ja.
- B [consistency] → つかれたけど うれしかった。
    Same phrase is うれしかった in rolePlay turns[2]; keep one natural translation

## L307 teacher.segments[7].subtitleJa  votes=2
before: リコちゃんが にっこり。「つかれたけど しあわせだった。」 そして ビリモ「きょうそうの あと、ボクの くつ どろだらけだったよ！」 どろどろの くつ、あらおうね！
- A [ja] → リコちゃんが にっこり。「つかれたけど うれしかった。」 そして ビリモ「きょうそうの あと、ボクの くつ どろだらけだったよ！」 どろどろの くつ、あらおうね！
    Same しあわせ → うれしかった, consistent with lines[2].
- B [consistency] → リコちゃんが にっこり。「つかれたけど うれしかった。」 そして ビリモ「きょうそうの あと、ボクの くつ どろだらけだったよ！」 どろどろの くつ、あらおうね！
    Match lines[2] fix

## L307 teacher.segments[16].subtitleJa  votes=2
before: 「つかれたけど しあわせだったよ。」
- A [ja] → 「つかれたけど うれしかったよ。」
    Same しあわせ → うれしかった.
- B [consistency] → 「つかれたけど うれしかったよ。」
    Match lines[2] fix

## L308 conversation.rolePlay.turns[2].answers[1].reply.ja  votes=2
before: おとうさん、ほこらしかったのね！
- A [ja] → おとうさん、じまんに おもったのね！
    ほこらしい is a stiff, adult word for a 7-year-old; じまんに おもう is how a teacher would say 'proud' to a child.
- B [ja] → おとうさん、きみの こと じまんに おもったのね！
    ほこらしい is stiff, not a word a 7-year-old uses; じまんに おもう is natural

## L317 teacher.segments[20].say  votes=2
before: Super! You can say, I want to study English hard, and I want to make many friends. You read oldest and strongest, too! Next, talk with Haru! このあと ハルくんと おはなし してみてね。 Bye-bye!
- A [level] → Super! You can say, I want to study English hard, and I want to make many friends. You said oldest and strongest, too! Next, talk with Haru! このあと ハルくんと おはなし してみてね。 Bye-bye!
    No reading tasks for grade 1-2; the child said the words after Ms. Emma. Update subtitles (よめたね -> いえたね).
- B [level] → Super! You can say, I want to study English hard, and I want to make many friends. You said oldest and strongest, too! Next, talk with Haru! このあと ハルくんと おはなし してみてね。 Bye-bye!
    Grade 1-2 children are not asked to read; the summary should praise saying/hearing the words, not reading them

## L318 teacher.segments[20].say  votes=2
before: You did it! You can say, The soccer club is the biggest club. It's fun and exciting! You read biggest and hottest, too! Next, talk with Riko! このあと リコちゃんと おはなし してみてね。 See you!
- A [level] → You did it! You can say, The soccer club is the biggest club. It's fun and exciting! You said biggest and hottest, too! Next, talk with Riko! このあと リコちゃんと おはなし してみてね。 See you!
    No reading claims for grade 1-2; praise what they said. Update subtitles (よめたね -> いえたね).
- B [level] → You did it! You can say, The soccer club is the biggest club. It's fun and exciting! You said biggest and hottest, too! Next, talk with Riko! このあと リコちゃんと おはなし してみてね。 See you!
    Grade 1-2 children are not asked to read; the summary should praise saying/hearing the words, not reading them

## L319 teacher.segments[20].say  votes=2
before: Wow, what a day! You can ask, Can I try it? You can say, This is the happiest day. You read nicest and happiest, too! Next, talk with Kiko! このあと キコちゃんと おはなし してみてね。 See you!
- A [level] → Wow, what a day! You can ask, Can I try it? You can say, This is the happiest day. You said nicest and happiest, too! Next, talk with Kiko! このあと キコちゃんと おはなし してみてね。 See you!
    No reading claims for grade 1-2. Update subtitles (よめたね -> いえたね).
- B [level] → Wow, what a day! You can ask, Can I try it? You can say, This is the happiest day. You said nicest and happiest, too! Next, talk with Kiko! このあと キコちゃんと おはなし してみてね。 See you!
    Grade 1-2 children are not asked to read; the summary should praise saying/hearing the words, not reading them

## L321 teacher.segments[20].say  votes=2
before: Wonderful work today! You can say Thank you for your help. You can say I could swim 25 meters. And you can read could. Next, talk with Haru! このあと ハルくんと おはなし してみてね。See you!
- A [level] → Wonderful work today! You can say Thank you for your help. You can say I could swim 25 meters. And you know the silent L in could. Next, talk with Haru! このあと ハルくんと おはなし してみてね。See you!
    No reading claims for grade 1-2. Update subtitles (could も よめたね -> could の l は よまないって わかったね).
- B [level] → Wonderful work today! You can say Thank you for your help. You can say I could swim 25 meters. And you know the word could. Next, talk with Haru! このあと ハルくんと おはなし してみてね。See you!
    Grade 1-2 children are not asked to read; the summary should praise saying/hearing the words, not reading them

## L321 quiz-template  votes=2
before: もじを みたら すぐ よめるように しよう。
- A [quiz] → おとを きいたら すぐ わかるように しよう。
    Sight-word 解説 tells a grade 1-2 child to practice reading on sight; no reading tasks at this age (seen in L321-L325, L328).
- B [level] → おとを よく きいて、まねして いってみよう。
    Sight-word 解説 (all could/would/should/good/was/because items in L321-L328) tells a 1st/2nd grader to read words on sight; reading is not a task at this age. Keep it listening-based

## L323 teacher.segments[20].say  votes=2
before: So sweet today! You can say Thank you for being my friend. You can add a reason with because. And you can read because, why, so, but. Next, talk with Haru! このあと ハルくんと おはなし してみてね。See you soon!
- A [level] → So sweet today! You can say Thank you for being my friend. You can add a reason with because. And you can say because, why, so, but. Next, talk with Haru! このあと ハルくんと おはなし してみてね。See you soon!
    No reading claims for grade 1-2. Update subtitles (よめたね -> いえたね).
- B [level] → So sweet today! You can say Thank you for being my friend. You can add a reason with because. And you can say because, why, so, but. Next, talk with Haru! このあと ハルくんと おはなし してみてね。See you soon!
    Grade 1-2 children are not asked to read; the summary should praise saying/hearing the words, not reading them

## L324 teacher.segments[20].say  votes=2
before: What wonderful messages! You can say Because of you, I could speak English. You can say I would like to see you again. And you can read could, would, should and because. Next, talk with Birimo! このあと ビリモと おはなし してみてね。Bye-bye!
- A [level] → What wonderful messages! You can say Because of you, I could speak English. You can say I would like to see you again. And you can say could, would, should and because. Next, talk with Birimo! このあと ビリモと おはなし してみてね。Bye-bye!
    No reading claims for grade 1-2. Update subtitles (よめたね -> いえたね).
- B [level] → What wonderful messages! You can say Because of you, I could speak English. You can say I would like to see you again. And you can say could, would, should and because. Next, talk with Birimo! このあと ビリモと おはなし してみてね。Bye-bye!
    Grade 1-2 children are not asked to read; the summary should praise saying/hearing the words, not reading them

## L325 teacher.segments[10].say  votes=3
before: Read them fast with me. Could, would, because, said. One more time, faster! Your turn! はやく よめるかな？
- A [level] → Say them fast with me. Could, would, because, said. One more time, faster! Your turn! はやく いえるかな？
    Speed-reading task is not for grade 1-2; make it listen-and-say. Update subtitles.
- B [level] → Say them fast with me. Could, would, because, said. One more time, faster! Your turn! はやく いえるかな？
    A speed-reading drill is a reading task, not allowed for grade 1-2; make it a fast say-along
- C [level] → Say them fast with me. Could, would, because, said. One more time, faster! Your turn! はやく いえるかな？
    Grade 1-2 rule: no reading tasks; it is a listen-and-say drill (update subtitles: いっしょに はやく いおう / はやく いえるかな？).

## L325 teacher.segments[20].say  votes=2
before: Thank you for this party! You can say Thank you for teaching us English. You can say I would like to give you this message. And you can read could, would, because and said. Next, talk with Haru! このあと ハルくんと おはなし してみてね。See you!
- A [level] → Thank you for this party! You can say Thank you for teaching us English. You can say I would like to give you this message. And you can say could, would, because and said. Next, talk with Haru! このあと ハルくんと おはなし してみてね。See you!
    No reading claims for grade 1-2. Update subtitles (よめたね -> いえたね).
- B [level] → Thank you for this party! You can say Thank you for teaching us English. You can say I would like to give you this message. And you can say could, would, because and said. Next, talk with Haru! このあと ハルくんと おはなし してみてね。See you!
    Grade 1-2 children are not asked to read; the summary should praise saying/hearing the words, not reading them

## L326 conversation.rolePlay.turns[4].partner.en  votes=2
before: Now read your dream and your reason! Go!
- A [level] → Now say your dream and your reason! Go!
    No reading tasks for grade 1-2. Update .ja to ゆめと りゆうを いって みて！ どうぞ！
- B [level] → Now say your dream and your reason! Go!
    The child is asked to read; at this age it should be 'say'

## L326 teacher.segments[20].say  votes=3
before: Great writers today! You can tell your best memory. You can say My dream is to be a teacher. You can add a reason with because. And you can read walked, cleaned, started and singer. Next, talk with Riko! このあと リコちゃんと おはなし してみてね。See you!
- A [level] → Great speakers today! You can tell your best memory. You can say My dream is to be a teacher. You can add a reason with because. And you can say walked, cleaned, started and singer. Next, talk with Riko! このあと リコちゃんと おはなし してみてね。See you!
    The child spoke, not wrote or read (no reading/writing for grade 1-2). Update subtitles (かきて -> スピーカー, よめたね -> いえたね).
- B [level] → Great speech makers today! You can tell your best memory. You can say My dream is to be a teacher. You can add a reason with because. And you can say walked, cleaned, started and singer. Next, talk with Riko! このあと リコちゃんと おはなし してみてね。See you!
    Grade 1-2 children are not asked to read; the summary should praise saying/hearing the words, not reading them; the child did not write either
- C [level] → Great speakers today! You can tell your best memory. You can say My dream is to be a teacher. You can add a reason with because. And you can say walked, cleaned, started and singer. Next, talk with Riko! このあと リコちゃんと おはなし してみてね。See you!
    The child only spoke; 'writers'/'read' imply writing and reading tasks not allowed for grade 1-2 (update subtitles: すばらしい スピーカー / いえたね).

## L326 conversation.rolePlay.turns[1].answers[0].ja  votes=2
before: ぼくの ゆめは せんせいに なること。
- B [ja] → わたしの ゆめは せんせいに なること。
    The child's answer card uses boy-only ぼく, but girls pick it too; speech-style わたしの matches the item gloss (わたしの ゆめは…)
- C [kid] → ゆめは せんせいに なること。
    Child's answer forces boy pronoun ぼく; drop it so any child can say it.

## L326 conversation.rolePlay.turns[1].answers[1].ja  votes=2
before: ぼくの ゆめは じゅういに なること。
- B [ja] → わたしの ゆめは じゅういに なること。
    The child's answer card uses boy-only ぼく, but girls pick it too; speech-style わたしの matches the item gloss (わたしの ゆめは…)
- C [kid] → ゆめは じゅういに なること。
    Child's answer forces boy pronoun ぼく.

## L326 conversation.rolePlay.turns[1].answers[2].ja  votes=2
before: ぼくの ゆめは 〇〇 に なること。
- B [ja] → わたしの ゆめは 〇〇 に なること。
    The child's answer card uses boy-only ぼく, but girls pick it too; speech-style わたしの matches the item gloss (わたしの ゆめは…)
- C [kid] → ゆめは 〇〇 に なること。
    Child's answer forces boy pronoun ぼく.

## L326 conversation.rolePlay.turns[4].answers[0].ja  votes=2
before: ぼくの ゆめは じゅういに なること。どうぶつが だいすきだから。
- B [ja] → わたしの ゆめは じゅういに なること。どうぶつが だいすきだから。
    The child's answer card uses boy-only ぼく, but girls pick it too; speech-style わたしの matches the item gloss (わたしの ゆめは…)
- C [kid] → ゆめは じゅういに なること。どうぶつが だいすきだから。
    Child's answer forces boy pronoun ぼく.

## L326 conversation.rolePlay.turns[4].answers[1].ja  votes=2
before: ぼくの ゆめは せんせいに なること。こどもが すきだから。
- B [ja] → わたしの ゆめは せんせいに なること。こどもが すきだから。
    The child's answer card uses boy-only ぼく, but girls pick it too; speech-style わたしの matches the item gloss (わたしの ゆめは…)
- C [kid] → ゆめは せんせいに なること。こどもが すきだから。
    Child's answer forces boy pronoun ぼく.

## L327 conversation.lines[2].ja  votes=2
before: せいかい！かのじょは かしゅに なりたいんだね。つぎ。かれは バスケットボールぶに はいりたい。だれでしょう？
- A [ja] → せいかい！キコは かしゅに なりたいんだね。つぎ。この こは バスケットボールぶに はいりたい。だれでしょう？
    かのじょ/かれ is stiff translationese for kids (and かのじょ can mean girlfriend). Update segment 7 subtitleJa too.
- B [ja] → せいかい！キコは かしゅに なりたいんだね。つぎ。この おとこのこは バスケットボールぶに はいりたい。だれでしょう？
    To Japanese children かのじょ/かれ mean 'girlfriend/boyfriend'; translationese for a 7-year-old. Use the name or その おんなのこ/おとこのこ

## L327 teacher.segments[20].say  votes=2
before: What a show! You can say She wants to be a singer. You can ask Who wants to be a teacher? And you can read writer, runner, longest and nicest. Next, talk with Birimo! このあと ビリモと おはなし してみてね。Bye-bye!
- A [level] → What a show! You can say She wants to be a singer. You can ask Who wants to be a teacher? And you can say writer, runner, longest and nicest. Next, talk with Birimo! このあと ビリモと おはなし してみてね。Bye-bye!
    No reading claims for grade 1-2. Update subtitles (よめたね -> いえたね).
- B [level] → What a show! You can say She wants to be a singer. You can ask Who wants to be a teacher? And you can say writer, runner, longest and nicest. Next, talk with Birimo! このあと ビリモと おはなし してみてね。Bye-bye!
    Grade 1-2 children are not asked to read; the summary should praise saying/hearing the words, not reading them

## L328 conversation.rolePlay.turns[0].answers[0].ja  votes=2
before: みなさん、こんにちは。ぼくの ゆめに ついて はなします。
- B [ja] → みなさん、こんにちは。わたしの ゆめに ついて はなします。
    The child's answer card uses boy-only ぼく, but girls pick it too; speech-style わたしの matches the item gloss (わたしの ゆめは…); segment 14 already says わたしの ゆめに ついて
- C [kid] → みなさん、こんにちは。ゆめに ついて はなします。
    Child's answer forces boy pronoun ぼく.

## L328 conversation.rolePlay.turns[0].answers[1].ja  votes=2
before: ぼくの ゆめに ついて はなします。
- B [ja] → わたしの ゆめに ついて はなします。
    The child's answer card uses boy-only ぼく, but girls pick it too; speech-style わたしの matches the item gloss (わたしの ゆめは…); segment 14 already says わたしの ゆめに ついて
- C [kid] → ゆめに ついて はなします。
    Child's answer forces boy pronoun ぼく.

## L328 conversation.rolePlay.turns[1].answers[0].ja  votes=2
before: ぼくの ゆめは サッカーせんしゅに なること。
- B [ja] → わたしの ゆめは サッカーせんしゅに なること。
    The child's answer card uses boy-only ぼく, but girls pick it too; speech-style わたしの matches the item gloss (わたしの ゆめは…); segment 14 already says わたしの ゆめに ついて
- C [kid] → ゆめは サッカーせんしゅに なること。
    Child's answer forces boy pronoun ぼく.

## L328 conversation.rolePlay.turns[1].answers[1].ja  votes=2
before: ぼくの ゆめは かしゅに なること。
- B [ja] → わたしの ゆめは かしゅに なること。
    The child's answer card uses boy-only ぼく, but girls pick it too; speech-style わたしの matches the item gloss (わたしの ゆめは…); segment 14 already says わたしの ゆめに ついて
- C [kid] → ゆめは かしゅに なること。
    Child's answer forces boy pronoun ぼく.

## L328 conversation.rolePlay.turns[1].answers[2].ja  votes=2
before: ぼくの ゆめは 〇〇 に なること。
- B [ja] → わたしの ゆめは 〇〇 に なること。
    The child's answer card uses boy-only ぼく, but girls pick it too; speech-style わたしの matches the item gloss (わたしの ゆめは…); segment 14 already says わたしの ゆめに ついて
- C [kid] → ゆめは 〇〇 に なること。
    Child's answer forces boy pronoun ぼく.

## L328 conversation.rolePlay.turns[2].answers[0].ja  votes=2
before: うん！ ぼくの ゆめに ついて はなします。
- B [ja] → うん！ わたしの ゆめに ついて はなします。
    The child's answer card uses boy-only ぼく, but girls pick it too; speech-style わたしの matches the item gloss (わたしの ゆめは…); segment 14 already says わたしの ゆめに ついて
- C [kid] → うん！ ゆめに ついて はなします。
    Child's answer forces boy pronoun ぼく.

## L328 conversation.rolePlay.turns[3].answers[1].ja  votes=2
before: それが ぼくの ゆめです。きいて くれて ありがとう。
- B [ja] → それが わたしの ゆめです。きいて くれて ありがとう。
    The child's answer card uses boy-only ぼく, but girls pick it too; speech-style わたしの matches the item gloss (わたしの ゆめは…); segment 14 already says わたしの ゆめに ついて
- C [kid] → それが じぶんの ゆめです。きいて くれて ありがとう。
    Child's answer forces boy pronoun ぼく.

## L329 teacher.segments[20].say  votes=2
before: What a walk! You can tell your best memory and your dream. You can say I want to join the art club. And you can read helped, opened, dancer and biggest. Next, talk with Haru! このあと ハルくんと おはなし してみてね。See you!
- A [level] → What a walk! You can tell your best memory and your dream. You can say I want to join the art club. And you can say helped, opened, dancer and biggest. Next, talk with Haru! このあと ハルくんと おはなし してみてね。See you!
    No reading claims for grade 1-2. Update subtitles (よめたね -> いえたね).
- B [level] → What a walk! You can tell your best memory and your dream. You can say I want to join the art club. And you can say helped, opened, dancer and biggest. Next, talk with Haru! このあと ハルくんと おはなし してみてね。See you!
    Grade 1-2 children are not asked to read; the summary should praise saying/hearing the words, not reading them

## L330 teacher.segments[10].say  votes=3
before: And our sight words. Was, because. Read them all with me! Jumped, played, wanted, teacher, tallest, was, because. Your turn! ぜんぶ よめるかな？
- A [level] → And our sight words. Was, because. Say them all with me! Jumped, played, wanted, teacher, tallest, was, because. Your turn! ぜんぶ いえるかな？
    No reading tasks for grade 1-2; make it listen-and-say. Update subtitles.
- B [level] → And our sight words. Was, because. Say them all with me! Jumped, played, wanted, teacher, tallest, was, because. Your turn! ぜんぶ いえるかな？
    A read-them-all drill is a reading task, not allowed for grade 1-2; make it a say-along
- C [level] → And our sight words. Was, because. Say them all with me! Jumped, played, wanted, teacher, tallest, was, because. Your turn! ぜんぶ いえるかな？
    Grade 1-2 rule: no reading tasks; it is a listen-and-say drill (update subtitles the same way).

## L330 conversation.rolePlay.turns[2].answers[0].ja  votes=2
before: ぼくの ゆめは かしゅに なること。
- B [ja] → わたしの ゆめは かしゅに なること。
    The child's answer card uses boy-only ぼく, but girls pick it too; speech-style わたしの matches the item gloss (わたしの ゆめは…)
- C [kid] → ゆめは かしゅに なること。
    Child's answer forces boy pronoun ぼく.

## L330 conversation.rolePlay.turns[2].answers[1].ja  votes=2
before: ぼくの ゆめは サッカーせんしゅに なること。
- B [ja] → わたしの ゆめは サッカーせんしゅに なること。
    The child's answer card uses boy-only ぼく, but girls pick it too; speech-style わたしの matches the item gloss (わたしの ゆめは…)
- C [kid] → ゆめは サッカーせんしゅに なること。
    Child's answer forces boy pronoun ぼく.

## L330 conversation.rolePlay.turns[2].answers[2].ja  votes=2
before: ぼくの ゆめは 〇〇 に なること。
- B [ja] → わたしの ゆめは 〇〇 に なること。
    The child's answer card uses boy-only ぼく, but girls pick it too; speech-style わたしの matches the item gloss (わたしの ゆめは…)
- C [kid] → ゆめは 〇〇 に なること。
    Child's answer forces boy pronoun ぼく.

## L301 teacher.segments[0].subtitleJa  votes=1 OBJ
before: こんにちは、ゆめみる みんな！ ゆめのみやこへ ようこそ！ たかくて キラキラの タワーを みて。きょうは とくべつな ほん、そつぎょうアルバムを はじめるよ！ そつぎょうアルバムを つくるよ。
- A* [level] → こんにちは、ゆめみる みんな！ ゆめのみやこへ ようこそ！ たかくて キラキラの タワーを みて。きょうは とくべつな ほん、おもいでアルバムを はじめるよ！ おもいでアルバムを つくるよ。
    Match say: graduation album assumes the child's own grade (2nd grader is not graduating).

## L301 teacher.segments[0].subtitleEn  votes=1 OBJ
before: Hello, my dreamers! Welcome to the City of Dreams! Look at all the tall shining towers. Today we start a very special book, a graduation album!
- A* [level] → Hello, my dreamers! Welcome to the City of Dreams! Look at all the tall shining towers. Today we start a very special book, a class memory album!
    Match say: graduation album is wrong for a 2nd grader.

## L301 conversation.lines[0].en  votes=1 OBJ
before: Welcome to the City of Dreams! Let's make a graduation album.
- A* [level] → Welcome to the City of Dreams! Let's make a class memory album.
    Graduation album assumes the child's class is graduating (6th grade); our child is a 2nd grader.

## L301 conversation.lines[0].ja  votes=1 OBJ
before: ゆめのみやこへ ようこそ！そつぎょうアルバムを つくりましょう。
- A* [level] → ゆめのみやこへ ようこそ！おもいでアルバムを つくりましょう。
    Same as en: そつぎょう assumes 6th grade.

## L301 conversation.sceneJa  votes=1 OBJ
before: ゆめのみやこの はじめての ひ。そつぎょうアルバムづくり
- A* [level] → ゆめのみやこの はじめての ひ。おもいでアルバムづくり
    Graduation album assumes the child's own grade.

## L301 conversation.aiTask.starterEn  votes=1 OBJ
before: Welcome to the City of Dreams! Let's make our graduation album! What's your best memory?
- A* [level] → Welcome to the City of Dreams! Let's make our class memory album! What's your best memory?
    'Our graduation album' puts the 2nd-grade child in a graduating class.

## L301 conversation.rolePlay.turns[0].partner.en  votes=1 OBJ
before: Welcome to the City of Dreams! Let's make our graduation album! What's your best memory?
- A* [level] → Welcome to the City of Dreams! Let's make our class memory album! What's your best memory?
    'Our graduation album' puts the 2nd-grade child in a graduating class.

## L301 conversation.rolePlay.turns[0].partner.ja  votes=1 OBJ
before: ゆめのみやこへ ようこそ！ そつぎょうアルバムを つくろう！ きみの いちばんの おもいでは？
- A* [level] → ゆめのみやこへ ようこそ！ おもいでアルバムを つくろう！ きみの いちばんの おもいでは？
    Match en: そつぎょう assumes the child is graduating.

## L305 teacher.segments[0].say  votes=1 OBJ
before: Hi, superstars! Big day today. Our graduation album is almost finished! Let's finish it together! いっしょに かんせい させよう！
- A* [level] → Hi, superstars! Big day today. Our class memory album is almost finished! Let's finish it together! いっしょに かんせい させよう！
    Our child is a 2nd grader; 'our graduation album' assumes a graduating (6th-grade) class.

## L305 teacher.segments[0].subtitleJa  votes=1 OBJ
before: やあ、スーパースターの みんな！ きょうは だいじな ひ。そつぎょうアルバムが もうすぐ できあがるよ！ いっしょに しあげよう！ いっしょに かんせい させよう！
- A* [level] → やあ、スーパースターの みんな！ きょうは だいじな ひ。おもいでアルバムが もうすぐ できあがるよ！ いっしょに しあげよう！ いっしょに かんせい させよう！
    Match say: そつぎょう assumes the child's own grade.

## L305 teacher.segments[0].subtitleEn  votes=1 OBJ
before: Hi, superstars! Big day today. Our graduation album is almost finished! Let's finish it together!
- A* [level] → Hi, superstars! Big day today. Our class memory album is almost finished! Let's finish it together!
    Match say.

## L305 teacher.segments[0].slide.title  votes=1 OBJ
before: そつぎょうアルバムづくり
- A* [level] → おもいでアルバムづくり
    Graduation album assumes the child is graduating.

## L305 teacherScript  votes=1 OBJ
before: そつぎょうアルバムを かんせい させよう！What's your best memory? My best memory is ～. -ed の 3つの おとも ふりかえるよ。
- A* [level] → おもいでアルバムを かんせい させよう！What's your best memory? My best memory is ～. -ed の 3つの おとも ふりかえるよ。
    Keep consistent with the memory-album fix.

## L305 conversation.sceneJa  votes=1 OBJ
before: みんなで そつぎょうアルバムを かんせい させる
- A* [level] → みんなで おもいでアルバムを かんせい させる
    Graduation album assumes the child's own grade.

## L305 conversation.aiTask.goalJa  votes=1 OBJ
before: ハルと、そつぎょうアルバムに のせる いちばんの おもいでを、My best memory is ～. と した こと（-ed）で つたえよう
- A* [level] → ハルと、おもいでアルバムに のせる いちばんの おもいでを、My best memory is ～. と した こと（-ed）で つたえよう
    Graduation album assumes the child's own grade.

## L305 conversation.aiTask.starterEn  votes=1 OBJ
before: Our graduation album is almost done! What's your best memory?
- A* [level] → Our class memory album is almost done! What's your best memory?
    'Our graduation album' puts the 2nd grader in a graduating class.

## L305 conversation.rolePlay.turns[0].partner.en  votes=1 OBJ
before: Our graduation album is almost done! What's your best memory?
- A* [level] → Our class memory album is almost done! What's your best memory?
    'Our graduation album' puts the 2nd grader in a graduating class.

## L305 conversation.rolePlay.turns[0].partner.ja  votes=1 OBJ
before: そつぎょうアルバムが もうすぐ できるよ！ きみの いちばんの おもいでは？
- A* [level] → おもいでアルバムが もうすぐ できるよ！ きみの いちばんの おもいでは？
    Match en.

## L305 recap.highlightsJa[0]  votes=1 OBJ
before: そつぎょうアルバムが できたね
- A* [level] → おもいでアルバムが できたね
    Graduation album assumes the child's own grade.

## L305 teacher.segments[20].say  votes=1 OBJ
before: Our graduation album is done! You can ask What's your best memory, and answer with two sentences. You read all three E D sounds, too. Next, talk with Haru! このあと ハルくんと おはなし してみてね。See you next time!
- A* [level] → Our class memory album is done! You can ask What's your best memory, and answer with two sentences. You can say all three E D sounds, too. Next, talk with Haru! このあと ハルくんと おはなし してみてね。See you next time!
    Graduation album wrong for a 2nd grader; also 'read' implies a reading task (grade 1-2: say/hear).

## L305 teacher.segments[20].subtitleJa  votes=1 OBJ
before: そつぎょうアルバムが できたよ！ What's your best memory? と きいて、2つの ぶんで こたえられるね。-ed の 3つの おとも よめたね。このあと ハルくんと おはなし してみてね。また こんどね！
- A* [level] → おもいでアルバムが できたよ！ What's your best memory? と きいて、2つの ぶんで こたえられるね。-ed の 3つの おとも いえたね。このあと ハルくんと おはなし してみてね。また こんどね！
    Match say.

## L305 teacher.segments[20].subtitleEn  votes=1 OBJ
before: Our graduation album is done! You can ask What's your best memory, and answer with two sentences. You read all three E D sounds, too. Next, talk with Haru! See you next time!
- A* [level] → Our class memory album is done! You can ask What's your best memory, and answer with two sentences. You can say all three E D sounds, too. Next, talk with Haru! See you next time!
    Match say.

## L305 conversation.lines[2].ja  votes=1 OBJ
before: ぼくは しゅうがくりょこう。ならも たずねたよ。
- B* [objective] → ぼくは しゅうがくりょこう。ならを たずねたよ。
    ならも adds 'also' not in 'We visited Nara.'

## L305 teacher.segments[7].subtitleJa  votes=1 OBJ
before: ハルくん「ぼくは しゅうがくりょこう。ならも たずねたよ。」 ビリモが さけぶ。「ボクは おんがくかい。ドラムを たたいたよ！」 ビリモ、げんきだね！
- B* [objective] → ハルくん「ぼくは しゅうがくりょこう。ならを たずねたよ。」 ビリモが さけぶ。「ボクは おんがくかい。ドラムを たたいたよ！」 ビリモ、げんきだね！
    Same も/を mismatch as lines[2]

## L311 teacher.segments[5].say  votes=1 OBJ
before: Soccer player. Run, kick, and goal! Soccer player!
- A* [en] → Soccer player. Run, kick, and score! Soccer player!
    'goal' is not a verb in English; a US teacher says 'score' (or 'shoot, goal!').

## L311 teacher.segments[5].subtitleEn  votes=1 OBJ
before: Soccer player. Run, kick, and goal! Soccer player!
- A* [en] → Soccer player. Run, kick, and score! Soccer player!
    Match say: 'goal' used as a verb.

## L315 conversation.lines[5].ja  votes=1 OBJ
before: サッカーせんしゅ。ことしは まいにち サッカーを したよ。
- B* [objective] → サッカーせんしゅに なりたい。ことしは まいにち サッカーを したよ。
    en is the full target 'I want to be a soccer player.'; ja drops に なりたい

## L315 teacher.segments[7].subtitleJa  votes=1 OBJ
before: ビリモ「すてきな ゆめだね。ハルは？」 ハルくん「サッカーせんしゅ。ことしは まいにち サッカーを したよ。」 ハルくん、がんばったね！
- B* [objective] → ビリモ「すてきな ゆめだね。ハルは？」 ハルくん「サッカーせんしゅに なりたい。ことしは まいにち サッカーを したよ。」 ハルくん、がんばったね！
    Subtitle drops に なりたい from the target sentence the voice says

## L316 conversation.rolePlay.closing.en  votes=1 OBJ
before: Junior high will be so fun!
- A* [objective] → The clubs look so fun!
    Assumes the child is about to enter junior high. Update .ja to ぶかつ、すごく たのしそうだね！

## L316 conversation.lines[0].ja  votes=1 OBJ
before: もうすぐ ちゅうがくせいね。なにぶに はいりたい？
- B* [objective] → いつか ちゅうがくせいに なるね。なにぶに はいりたい？
    Our child is in 2nd grade (age 7-8); junior high is years away, not 'soon' (BRIEF: no child-grade assumptions)

## L316 teacher.segments[6].say  votes=1 OBJ
before: I ask, Junior high school is coming soon! What club do you want to join? Haru shouts, I want to join the basketball team! Riko says, I want to join the tennis team. I like tennis. ふたりとも げんき いっぱい！
- B* [objective] → I ask, Someday you'll go to junior high! What club do you want to join? Haru shouts, I want to join the basketball team! Riko says, I want to join the tennis team. I like tennis. ふたりとも げんき いっぱい！
    Our child is in 2nd grade (age 7-8); junior high is years away, not 'soon' (BRIEF: no child-grade assumptions); retells the conversation line

## L316 teacher.segments[6].subtitleJa  votes=1 OBJ
before: わたし「もうすぐ ちゅうがくせいね。なにぶに はいりたい？」 ハルくんは おおごえで「バスケットボールぶに はいりたい！」 リコちゃん「テニスぶに はいりたい。テニスが すきなの。」 ふたりとも げんき いっぱい！
- B* [objective] → わたし「いつか ちゅうがくせいに なるね。なにぶに はいりたい？」 ハルくんは おおごえで「バスケットボールぶに はいりたい！」 リコちゃん「テニスぶに はいりたい。テニスが すきなの。」 ふたりとも げんき いっぱい！
    Our child is in 2nd grade (age 7-8); junior high is years away, not 'soon' (BRIEF: no child-grade assumptions); retells the conversation line

## L316 teacher.segments[6].subtitleEn  votes=1 OBJ
before: I ask, Junior high school is coming soon! What club do you want to join? Haru shouts, I want to join the basketball team! Riko says, I want to join the tennis team. I like tennis.
- B* [objective] → I ask, Someday you'll go to junior high! What club do you want to join? Haru shouts, I want to join the basketball team! Riko says, I want to join the tennis team. I like tennis.
    Our child is in 2nd grade (age 7-8); junior high is years away, not 'soon' (BRIEF: no child-grade assumptions); retells the conversation line

## L320 conversation.rolePlay.closing.ja  votes=1 OBJ
before: すてきな ポスター！ ちゅうがっこうが まちどおしいね！
- B* [objective] → すてきな ポスター！ ちゅうがっこうの ぶかつ、たのしそうだね！
    Our child is in 2nd grade (age 7-8); junior high is years away, not 'soon' (BRIEF: no child-grade assumptions)

## L321 school.expressions[2].en  votes=1 OBJ
before: I could swim 25 meters.
- A* [en] → I can swim 25 meters now.
    Learning item, objective usage error: in American English 'I could swim 25 meters' means general past ability, not a newly gained skill or one-time achievement (ja: およげるように なりました). Natural: 'I can swim 25 meters now' / 'I was able to swim 25 meters.' Same misuse in conversation.lines[1], rolePlay turns[2]-[3], segments 1/8/16/20, and L324/L330 'Because of you, I could speak English'.

## L321 conversation.lines[1].en  votes=1 OBJ
before: Thank you for your help, Haru. I could swim 25 meters!
- A* [en] → Thank you for your help, Haru. I can swim 25 meters now!
    'I could swim' does not mean 'I managed to / now I can' in US English; a US child would say 'I can swim 25 meters now!' (also segment 6).

## L321 conversation.rolePlay.turns[3].partner.en  votes=1 OBJ
before: What could you do this year?
- A* [en] → What can you do now?
    'What could you do?' sounds like asking for suggestions/hypothetical options, not 'what did you learn to do'. Update .ja to いま なにが できるように なった？

## L321 conversation.lines[0].ja  votes=1 OBJ
before: そつぎょうが ちかいわね。ありがとうカードを かきましょう。
- B* [objective] → もうすぐ がくねんの おわりね。ありがとうカードを かきましょう。
    Our child is in 2nd grade; elementary graduation is not coming for them (BRIEF: no child-grade assumptions)

## L321 conversation.aiTask.starterEn  votes=1 OBJ
before: Graduation is coming. Let's write thank-you cards! Who do you want to thank?
- B* [objective] → The school year is almost over. Let's write thank-you cards! Who do you want to thank?
    Our child is in 2nd grade; elementary graduation is not coming for them (BRIEF: no child-grade assumptions)

## L321 conversation.rolePlay.turns[0].partner.ja  votes=1 OBJ
before: もうすぐ そつぎょう。ありがとうカードを かこう！ だれに ありがとうを いいたい？
- B* [objective] → もうすぐ がくねんの おわり。ありがとうカードを かこう！ だれに ありがとうを いいたい？
    Our child is in 2nd grade; elementary graduation is not coming for them (BRIEF: no child-grade assumptions)

## L323 teacher.segments[10].say  votes=1 OBJ
before: Here are its little helpers. Why, so, but. Short and strong! Because, why, so, but. Your turn! りゆうの ことば だよ。
- B* [ja] → Here are its little helpers. Why, so, but. Short and strong! Because, why, so, but. Your turn! よく つかう ことば だよ。
    why/so/but are not all 'reason words' (but = でも, why = question); the Japanese label is wrong for this set

## L323 teacher.segments[10].subtitleJa  votes=1 OBJ
before: なかまの ことばも あるよ。why、so、but。みじかくて つよい！ because、why、so、but。あなたの ばん！ りゆうの ことば だよ。
- B* [ja] → なかまの ことばも あるよ。why、so、but。みじかくて つよい！ because、why、so、but。あなたの ばん！ よく つかう ことば だよ。
    Same as say: but/why are not reason words

## L324 school.expressions[0].en  votes=1 OBJ
before: Because of you, I could speak English.
- A* [en] → Because of you, I can speak English.
    Learning item, objective usage error: 'I could speak English' means past ability, not 'now I am able to' (ja: はなせるように なりました). Same in conversation.lines[1], rolePlay, segments, and L330 lines[3].

## L324 conversation.rolePlay.turns[1].partner.en  votes=1 OBJ
before: Now write about you! What could you do because of her?
- A* [en] → Now write about you! What can you do now because of her?
    'What could you do because of her?' is unnatural/ambiguous in US English for 'what did you learn to do'.

## L324 vocab[0].en  votes=1 OBJ
before: message board
- A* [en] → group card
    Learning item, objective meaning error: in US English a 'message board' is a bulletin board or online forum, not a よせがき. Americans say 'a group card' / 'a card from all of us'. Also L325 tpr[0] 'Give the message board.'

## L324 conversation.lines[2].ja  votes=1 OBJ
before: ちゅうがくせいに なっても また あいたいです。
- B* [objective] → また あいたいです。
    Same: assumes the children are about to enter junior high

## L324 teacher.segments[7].say  votes=1 OBJ
before: Riko writes, I would like to see you again in junior high school. Then Birimo shouts, Shh! She's coming! We should hide it! わたし、なにも みてないよ！
- B* [objective] → Riko writes, I would like to see you again. Then Birimo shouts, Shh! She's coming! We should hide it! わたし、なにも みてないよ！
    Retells the conversation line; remove the junior-high assumption to match

## L324 teacher.segments[7].subtitleJa  votes=1 OBJ
before: リコちゃんが かく。「ちゅうがくせいに なっても また あいたいです。」 そこで ビリモが「しーっ！ せんせいが くるよ！ かくさなきゃ！」 わたし、なにも みてないよ！
- B* [objective] → リコちゃんが かく。「また あいたいです。」 そこで ビリモが「しーっ！ せんせいが くるよ！ かくさなきゃ！」 わたし、なにも みてないよ！
    Retells the conversation line; remove the junior-high assumption to match

## L324 teacher.segments[7].subtitleEn  votes=1 OBJ
before: Riko writes, I would like to see you again in junior high school. Then Birimo shouts, Shh! She's coming! We should hide it!
- B* [objective] → Riko writes, I would like to see you again. Then Birimo shouts, Shh! She's coming! We should hide it!
    Retells the conversation line; remove the junior-high assumption to match

## L325 conversation.rolePlay.turns[5].answers[1].ja  votes=1 OBJ
before: そつぎょうの うたを うたおう。
- B* [objective] → ありがとうの うたを うたおう。
    Our child is in 2nd grade; elementary graduation is not coming for them (BRIEF: no child-grade assumptions)

## L326 conversation.lines[1].ja  votes=1 OBJ
before: いちばんの おもいでは しゅうがくりょこう。たくさん あるいたよ。
- B* [objective] → いちばんの おもいでは えんそく。たくさん あるいたよ。
    しゅうがくりょこう is the 6th-grade overnight trip a 2nd grader has never had; for this age 'school trip' = えんそく

## L326 conversation.rolePlay.turns[0].answers[0].ja  votes=1 OBJ
before: いちばんの おもいでは しゅうがくりょこう。
- B* [objective] → いちばんの おもいでは えんそく。
    しゅうがくりょこう is the 6th-grade overnight trip a 2nd grader has never had; for this age 'school trip' = えんそく

## L326 teacher.segments[6].subtitleJa  votes=1 OBJ
before: まずは いちばんの おもいでから。ハルくんから。「いちばんの おもいでは しゅうがくりょこう。たくさん あるいたよ。」
- B* [objective] → まずは いちばんの おもいでから。ハルくんから。「いちばんの おもいでは えんそく。たくさん あるいたよ。」
    しゅうがくりょこう is the 6th-grade overnight trip a 2nd grader has never had; for this age 'school trip' = えんそく

## L326 teacher.segments[14].subtitleJa  votes=1 OBJ
before: まねして いってね。「わたしの いちばんの おもいでは しゅうがくりょこうです。」
- B* [objective] → まねして いってね。「わたしの いちばんの おもいでは えんそくです。」
    しゅうがくりょこう is the 6th-grade overnight trip a 2nd grader has never had; for this age 'school trip' = えんそく

## L329 conversation.rolePlay.turns[0].answers[1].ja  votes=1 OBJ
before: いちばんの おもいでは しゅうがくりょこう。
- B* [objective] → いちばんの おもいでは えんそく。
    しゅうがくりょこう is the 6th-grade overnight trip a 2nd grader has never had; for this age 'school trip' = えんそく

## L330 teacher.segments[6].subtitleJa  votes=1 OBJ
before: わたし「6ねんせい はっぴょうかいへ ようこそ！ ゆめの スピーチを きかせてね。」 キコちゃんから。「いちばんの おもいでは おんがくかい。わたしの ゆめは かしゅに なることです。きいてくれて ありがとう。」
- B* [objective] → わたし「ゆめの はっぴょうかいへ ようこそ！ ゆめの スピーチを きかせてね。」 キコちゃんから。「いちばんの おもいでは おんがくかい。わたしの ゆめは かしゅに なることです。きいてくれて ありがとう。」
    Our child is in 2nd grade; a 'Grade 6 show' assumes the child's own grade (BRIEF names 小6 はっぴょうかい as wrong)

## L330 teacher.segments[6].subtitleEn  votes=1 OBJ
before: I say, Welcome to the Grade 6 show! Let's hear your dream speeches. Kiko goes first. My best memory is the music festival. My dream is to be a singer. Thank you for listening.
- B* [objective] → I say, Welcome to the dream show! Let's hear your dream speeches. Kiko goes first. My best memory is the music festival. My dream is to be a singer. Thank you for listening.
    Our child is in 2nd grade; a 'Grade 6 show' assumes the child's own grade (BRIEF names 小6 はっぴょうかい as wrong)

## L330 school.expressions[1].ja  votes=1 OBJ
before: わたしの いちばんの おもいでは しゅうがくりょこうです。
- B* [objective] → わたしの いちばんの おもいでは えんそくです。
    しゅうがくりょこう is the 6th-grade overnight trip a 2nd grader has never had; for this age 'school trip' = えんそく

## L330 conversation.lines[2].ja  votes=1 OBJ
before: いちばんの おもいでは しゅうがくりょこう。ぼくの ゆめは サッカーせんしゅに なることです。
- B* [objective] → いちばんの おもいでは えんそく。ぼくの ゆめは サッカーせんしゅに なることです。
    しゅうがくりょこう is the 6th-grade overnight trip a 2nd grader has never had; for this age 'school trip' = えんそく

## L330 conversation.rolePlay.turns[1].answers[0].ja  votes=1 OBJ
before: いちばんの おもいでは しゅうがくりょこう。
- B* [objective] → いちばんの おもいでは えんそく。
    しゅうがくりょこう is the 6th-grade overnight trip a 2nd grader has never had; for this age 'school trip' = えんそく

## L330 teacher.segments[7].subtitleJa  votes=1 OBJ
before: ハルくん「いちばんの おもいでは しゅうがくりょこう。ぼくの ゆめは サッカーせんしゅに なることです。」 リコちゃん「エマせんせい、いろいろ ありがとう。せんせいの おかげで えいごが はなせるように なりました。」 もう、なみだが とまらない！
- B* [objective] → ハルくん「いちばんの おもいでは えんそく。ぼくの ゆめは サッカーせんしゅに なることです。」 リコちゃん「エマせんせい、いろいろ ありがとう。せんせいの おかげで えいごが はなせるように なりました。」 もう、なみだが とまらない！
    しゅうがくりょこう is the 6th-grade overnight trip a 2nd grader has never had; for this age 'school trip' = えんそく

## L330 teacher.segments[13].subtitleJa  votes=1 OBJ
before: まねして いってね。「わたしの いちばんの おもいでは しゅうがくりょこうです。」
- B* [objective] → まねして いってね。「わたしの いちばんの おもいでは えんそくです。」
    しゅうがくりょこう is the 6th-grade overnight trip a 2nd grader has never had; for this age 'school trip' = えんそく

## L301 teacher.segments[10].say  votes=1
before: Don't say jump-ed. Just jump, t, jumped! Walk, t, walked! Your turn. Jumped, walked, cooked, helped.
- C [tts] → Don't say jump-ed. Just jump, ト, jumped! Walk, ト, walked! Your turn. Jumped, walked, cooked, helped.
    A bare 't' in a blend is read as the letter name 'tee', so the voice teaches 'jump-tee'. Use the kana sound ト from the tip (same approach as W1 blends). Subtitle can keep jump・t.

## L302 conversation.rolePlay.turns[2].answers[1].ja  votes=1
before: うん！ ぼくたちの チームが かった！
- A [kid] → うん！ わたしたちの チームが かった！
    Child answer should not force a boy's ぼく; other child answers in this lesson are neutral. (or drop the pronoun: うん！ チームが かった！)

## L302 school.expressions[1].ja  votes=1
before: リレーを たのしみました。
- B [ja] → リレーが たのしかったです。
    たのしみました reads as 'looked forward to'; lines/role-play already use リレーが たのしかった

## L302 teacher.segments[10].say  votes=1
before: Feel your throat buzz. Play, d, played! Clean, d, cleaned! Your turn. Played, cleaned, opened, called.
- C [tts] → Feel your throat buzz. Play, ド, played! Clean, ド, cleaned! Your turn. Played, cleaned, opened, called.
    A bare 'd' is read as the letter name 'dee' ('play-dee'), the opposite of the one-beat ending being taught. Use the kana sound ド.

## L303 teacher.segments[20].say  votes=1
before: What a trip! You can ask What did you do, and say We visited Kyoto. You can read wanted and painted, too. Next, talk with Birimo! このあと ビリモと おはなし してみてね。He wants to hear about your trip. See you!
- A [level] → What a trip! You can ask What did you do, and say We visited Kyoto. You can say wanted and painted, too. Next, talk with Birimo! このあと ビリモと おはなし してみてね。He wants to hear about your trip. See you!
    Grade 1-2 rule: no reading tasks; praise saying/hearing the words, not reading them.

## L303 teacher.segments[20].subtitleEn  votes=1
before: What a trip! You can ask What did you do, and say We visited Kyoto. You can read wanted and painted, too. Next, talk with Birimo! He wants to hear about your trip. See you!
- A [level] → What a trip! You can ask What did you do, and say We visited Kyoto. You can say wanted and painted, too. Next, talk with Birimo! He wants to hear about your trip. See you!
    Match say: no reading for grade 1-2.

## L303 teacher.segments[20].subtitleJa  votes=1
before: すてきな たびだったね！ What did you do? と きいて、We visited Kyoto. と いえるね。wanted や painted も よめたね。このあと ビリモと おはなし してみてね。ビリモは きみの たびの はなしを ききたいって。またね！
- A [level] → すてきな たびだったね！ What did you do? と きいて、We visited Kyoto. と いえるね。wanted や painted も いえたね。このあと ビリモと おはなし してみてね。ビリモは きみの たびの はなしを ききたいって。またね！
    Match say: いえた instead of よめた (no reading for grade 1-2).

## L304 conversation.rolePlay.turns[0].answers[0].ja  votes=1
before: これは うんどうかいの ぼく。
- A [kid] → これは うんどうかいの ときの しゃしん。
    Child answers here all use ぼく; girls must say these too. Neutral wording.

## L304 conversation.rolePlay.turns[0].answers[1].ja  votes=1
before: これは うみに いった ときの ぼく。
- A [kid] → これは うみに いった ときの しゃしん。
    Avoid boy-only ぼく in a child answer.

## L304 conversation.rolePlay.turns[0].answers[2].ja  votes=1
before: これは 〇〇 の ときの ぼく。
- A [kid] → これは 〇〇 の ときの しゃしん。
    Avoid boy-only ぼく in a child answer.

## L304 conversation.rolePlay.turns[3].answers[0].ja  votes=1
before: これは どうぶつえんの ぼく。たのしかった！
- A [kid] → これは どうぶつえんの しゃしん。たのしかった！
    Avoid boy-only ぼく in a child answer.

## L304 conversation.rolePlay.turns[3].answers[1].ja  votes=1
before: これは こうえんの ぼく。はれてたよ。
- A [kid] → これは こうえんの しゃしん。はれてたよ。
    Avoid boy-only ぼく in a child answer.

## L304 school.expressions[2].ja  votes=1
before: たくさん れんしゅうが ひつようでした。
- A [ja] → たくさん れんしゅうしました。
    れんしゅうが ひつようでした is stiff translationese for a 7-year-old; たくさん れんしゅうしました carries the meaning naturally.

## L304 teacher.segments[8].say  votes=1
before: Here's the point. Say, This is me at the music festival. Then add how it was. It was fun! It was ～ で きもちも いえるよ。
- C [tts] → Here's the point. Say, This is me at the music festival. Then add how it was. It was fun! It was の あとで きもちも いえるよ。
    The wave dash ～ in voiced text may be read aloud (から) or cause a glitch. Drop it.

## L304 teacher.segments[9].say  votes=1
before: Sound time! E D has three sounds. Washed, t. Smiled, d. Needed, id. Danced, t. まえの おとで きまるよ。
- C [tts] → Sound time! E D has three sounds. Washed, ト. Smiled, ド. Needed, id. Danced, ト. まえの おとで きまるよ。
    'Washed, t.' is voiced 'washed, tee', which sounds like the word ends in 'tee'. Use the kana sounds ト/ド that the subtitle and tip use ('id' already reads correctly).

## L305 recap.highlightsJa[2]  votes=1
before: -ed の 3つの おと（ト・ド・イド）を よみわけたよ
- A [level] → -ed の 3つの おと（ト・ド・イド）を ききわけたよ
    No reading for grade 1-2; the lesson practices hearing/saying the three sounds.

## L305 teacher.segments[18].say  votes=1
before: Quiz time! Which sentence is right? A, I play the drums yesterday. Or B, I played the drums. Which one?
- B [quiz] → Quiz time! Which sentence is right? A, I play the drums yesterday. Or B, I played the drums yesterday. Which one?
    Only A has 'yesterday', so the choices differ in two ways; make it a clean play/played minimal pair

## L305 teacher.segments[18].subtitleEn  votes=1
before: Quiz time! Which sentence is right? A, I play the drums yesterday. Or B, I played the drums. Which one?
- B [quiz] → Quiz time! Which sentence is right? A, I play the drums yesterday. Or B, I played the drums yesterday. Which one?
    Match say fix

## L305 teacher.segments[18].subtitleJa  votes=1
before: クイズ！ ただしい ぶんは どっち？ A は I play the drums yesterday. B は I played the drums. どっちかな？
- B [quiz] → クイズ！ ただしい ぶんは どっち？ A は I play the drums yesterday. B は I played the drums yesterday. どっちかな？
    Match say fix

## L305 teacher.segments[9].say  votes=1
before: Review time! Three E D sounds. Jumped and cooked, t. Played and cleaned, d. Wanted, id. ト・ド・イド！
- C [tts] → Review time! Three E D sounds. Jumped and cooked, ト. Played and cleaned, ド. Wanted, id. ト・ド・イド！
    Bare 't' / 'd' are voiced as the letter names 'tee' / 'dee', which clash with the ト・ド said right after. Use the kana sounds.

## L305 teacher.segments[10].say  votes=1
before: Tiny t, pinch your fingers. Extra beat, clap! Your turn. Jumped, played, wanted.
- C [consistency] → Tiny t, pinch your fingers. Buzzy d, touch your throat. Extra beat, clap! Your turn. Jumped, played, wanted.
    This review gives gestures for two of the three -ed sounds, but 'played' (the d sound) gets none. Add the buzzy d from L302/L304. Update both subtitles to match.

## L305 teacher.segments[19].say  votes=1
before: It's B! I played the drums. It's the past, so we add E D. Boom, boom, perfect! すぎた ことは -ed だね。
- C [tts] → It's B! I played the drums. It's the past, so we add E D. Boom, boom, perfect! すぎた ことは E D だね。
    In the Japanese part '-ed' can be read as 'マイナス' / 'エド'. Write E D the way the English part says it.

## L306 conversation.rolePlay.turns[1].answers[1].ja  votes=1
before: ぼくも あかぐみ だったよ！
- A [kid] → わたしも あかぐみ だったよ！
    Child answer forces boy's ぼく; partner Riko uses わたし, and girls take this answer too (or neutral: あかぐみ だったよ！ いっしょだね！).

## L306 teacher.segments[9].say  votes=1
before: Sight word time! W A S says was. The A sounds almost like o. Was. Watch out! S A W is saw. Same letters, but backwards! もじが ぎゃくだよ。
- A [en] → Sight word time! W A S says was. The A sounds like a short u, wuz. Was. Watch out! S A W is saw. Same letters, but backwards! もじが ぎゃくだよ。
    In American English 'was' is /wʌz/ (wuz), as phonics.sounds says; 'almost like o' teaches a British-style vowel.

## L307 teacher.segments[9].say  votes=1
before: Sight word time! W E R E says were. Two Es, but just a short were. Were. Not where! Where is a different sound. 「ワー」と みじかくね。
- C [tts] → Sight word time! W E R E says were. Two E's, but just a short were. Were. Not where! Where is a different sound. 「ワー」と みじかくね。
    TTS can read 'Es' as the syllable 'ess' or 'es'. 'E's' is read as the plural letter name 'ees'.

## L308 teacher.segments[17].say  votes=1
before: Your turn! What did someone say to you? My friend said... ニックネームでも いいよ。
- B [ja] → Your turn! What did someone say to you? My friend said... ほんとうの ことで なくても いいよ。
    'Nickname is OK' does not fit 'My friend said...' (no name is asked); confusing

## L308 teacher.segments[17].subtitleJa  votes=1
before: あなたの ばん！ だれかに なんて いわれた？ My friend said…。ニックネームでも いいよ。
- B [ja] → あなたの ばん！ だれかに なんて いわれた？ My friend said…。ほんとうの ことで なくても いいよ。
    Match say fix

## L308 teacher.segments[18].say  votes=1
before: Quiz time! How do we read S A I D? A, sayed. Or B, said. Which one?
- C [tts] → Quiz time! How do we read S A I D? A, セイド. Or B, said. Which one?
    TTS may read the non-word 'sayed' as the name 'Sayed' (sigh-ed) or even as 'said', so A and B could sound the same. Say the wrong reading in kana, as the subtitle does.

## L309 vocab[1].ja  votes=1
before: ひとびと
- B [ja] → ひとたち
    ひとびと is bookish for a 7-year-old; lines use ひとが たくさん

## L309 teacher.segments[3].say  votes=1
before: People. Moms, dads, kids, everyone! Look, so many! people は ひとびと。People!
- B [ja] → People. Moms, dads, kids, everyone! Look, so many! people は ひとたち。People!
    Match vocab fix

## L309 teacher.segments[3].subtitleJa  votes=1
before: people。ママ、パパ、こども、みんな！ みて、こんなに いっぱい！ people は「ひとびと」。people！
- B [ja] → people。ママ、パパ、こども、みんな！ みて、こんなに いっぱい！ people は「ひとたち」。people！
    Match vocab fix

## L310 conversation.rolePlay.turns[5].partner.en  votes=1
before: Let's read our news together! Ready?
- A [level] → Let's say our news together! Ready?
    The child speaks the answer; asking a 2nd grader to 'read' the news is a reading task.

## L310 conversation.rolePlay.turns[5].partner.ja  votes=1
before: いっしょに ニュースを よもう！ いい？
- A [level] → いっしょに ニュースを いおう！ いい？
    Match en: say, not read.

## L311 teacher.segments[7].subtitleJa  votes=1
before: キコちゃんは うたいながら「わたしは かしゅに なりたい！ ラララ！」 ビリモは「ぼくは くもに なりたい！」 くも？ どんな ゆめでも すてきだね。
- A [consistency] → キコちゃんは うたいながら「わたしは かしゅに なりたい！ ラララ！」 ビリモは「ボクは くもに なりたい！」 くも？ どんな ゆめでも すてきだね。
    Birimo's voice is written ボク everywhere else (L303, L305, L307, L314).

## L311 teacher.segments[9].say  votes=1
before: Sound time! E R at the end says er, soft and short. Teach, teacher. Play, player. -er は ～する ひと だよ。
- C [tts] → Sound time! E R at the end says er, soft and short. Teach, teacher. Play, player. E R が つくと、「する ひと」に なるよ。
    '-er' may be read as 'マイナス' and the wave dash ～ may be read aloud or glitch. Use E R as in the English part, with no symbols.

## L311 teacher.segments[18].say  votes=1
before: Quiz time! Who sings on the stage? A, a singer. Or B, a helper. どっちかな？
- C [tts] → Quiz time! Who sings on the stage? A, singer. Or B, helper. どっちかな？
    'A, a singer' puts two a's together, and TTS often reads both as the letter 'ay' ('ay, ay singer'). The subtitle already shows A「singer」 B「helper」.

## L312 teacher.segments[20].say  votes=1
before: Fantastic! You can ask why, and answer with because. You can read baker and driver, too! Next, talk with Birimo! このあと ビリモと おはなし してみてね。 Bye-bye!
- A [level] → Fantastic! You can ask why, and answer with because. You can say baker and driver, too! Next, talk with Birimo! このあと ビリモと おはなし してみてね。 Bye-bye!
    Grade 1-2: no reading tasks; praise saying the words.

## L312 teacher.segments[20].subtitleEn  votes=1
before: Fantastic! You can ask why, and answer with because. You can read baker and driver, too! Next, talk with Birimo! Bye-bye!
- A [level] → Fantastic! You can ask why, and answer with because. You can say baker and driver, too! Next, talk with Birimo! Bye-bye!
    Match say.

## L312 teacher.segments[20].subtitleJa  votes=1
before: すばらしい！ why で きいて、because で こたえられるね。baker と driver も よめたね！ このあと ビリモと おはなし してみてね。バイバイ！
- A [level] → すばらしい！ why で きいて、because で こたえられるね。baker と driver も いえたね！ このあと ビリモと おはなし してみてね。バイバイ！
    Match say.

## L312 teacher.segments[9].say  votes=1
before: Sound time! Bake ends in E. Take away the E, add E R. Bake, baker. Drive, driver. e を とって -er だよ。
- C [tts] → Sound time! Bake ends in E. Take away the E, add E R. Bake, baker. Drive, driver. e を とって E R だよ。
    The hyphen in '-er' in the Japanese part may be read as 'マイナス'. Say E R as the English part does.

## L313 teacher.segments[20].say  votes=1
before: Way to go! You can say your dream. You can say, I practice running every day. You can read swimmer and runner, too! Next, talk with Haru! このあと ハルくんと おはなし してみてね。 See you!
- A [level] → Way to go! You can say your dream. You can say, I practice running every day. You can say swimmer and runner, too! Next, talk with Haru! このあと ハルくんと おはなし してみてね。 See you!
    Grade 1-2: no reading tasks.

## L313 teacher.segments[20].subtitleEn  votes=1
before: Way to go! You can say your dream. You can say, I practice running every day. You can read swimmer and runner, too! Next, talk with Haru! See you!
- A [level] → Way to go! You can say your dream. You can say, I practice running every day. You can say swimmer and runner, too! Next, talk with Haru! See you!
    Match say.

## L313 teacher.segments[20].subtitleJa  votes=1
before: やったね！ ゆめと I practice running every day. が いえたね。swimmer と runner も よめたね！ このあと ハルくんと おはなし してみてね。またね！
- A [level] → やったね！ ゆめと I practice running every day. が いえたね。swimmer と runner も いえたね！ このあと ハルくんと おはなし してみてね。またね！
    Match say.

## L313 conversation.lines[2].ja  votes=1
before: わたしは まいにち すいえいの れんしゅう。スイマーに なりたいの。
- B [consistency] → わたしは まいにち すいえいの れんしゅう。すいえいの せんしゅに なりたいの。
    スイマー is unfamiliar to a 7-year-old; role-play translates swimmer as すいえいの せんしゅ

## L313 teacher.segments[7].subtitleJa  votes=1
before: キコちゃん「わたしは まいにち すいえいの れんしゅう。スイマーに なりたいの。」 わたしは「れんしゅうで つよく なるわ。がんばってね！」
- B [consistency] → キコちゃん「わたしは まいにち すいえいの れんしゅう。すいえいの せんしゅに なりたいの。」 わたしは「れんしゅうで つよく なるわ。がんばってね！」
    Match lines[2] fix

## L314 conversation.rolePlay.turns[4].answers[1].ja  votes=1
before: ぼくの ゆめは そらより おおきい！
- A [kid] → わたしの ゆめは そらより おおきい！
    Child answer forces boy's ぼく; partner is Riko and girls take this answer too (school.expressions uses わたしの).

## L314 teacher.segments[8].say  votes=1
before: Here's the point. When I'm older means when I'm a grown-up. And E R means more. Fast, faster. -er は もっと だよ。
- C [tts] → Here's the point. When I'm older means when I'm a grown-up. And E R means more. Fast, faster. E R は もっと だよ。
    The hyphen in '-er' may be read as 'マイナス'. Use E R as in the English part.

## L314 teacher.segments[9].say  votes=1
before: Sound time! Remember teacher? E R can mean a person. But E R has another job! It means more. Tall, taller. Fast, faster. -er には 2つの いみが あるよ。
- C [tts] → Sound time! Remember teacher? E R can mean a person. But E R has another job! It means more. Tall, taller. Fast, faster. E R には 2つの いみが あるよ。
    The hyphen in '-er' may be read as 'マイナス'. Use E R as in the English part.

## L314 teacher.segments[10].say  votes=1
before: Big, bigger. Two Gs! Old, older. Your turn. Taller, faster, bigger, older.
- C [tts] → Big, bigger. Two G's! Old, older. Your turn. Taller, faster, bigger, older.
    TTS may read 'Gs' as the letters 'G S' or as 'gees/jeez'. 'G's' is read clearly as the plural letter name.

## L315 conversation.rolePlay.turns[3].answers[1].reply.en  votes=1
before: Yes! Because I love music!
- A [en] → Yes! I love music!
    A stand-alone 'Because...' answering a yes/no question sounds odd; 'because' should follow a why-question.

## L315 conversation.rolePlay.turns[3].answers[1].reply.ja  votes=1
before: うん！ おんがくが だいすきだから！
- A [ja] → うん！ おんがくが だいすきなの！
    Match revised en.

## L315 teacher.segments[20].say  votes=1
before: What a show! You did a dream interview with reasons. You read E R and E D words, too! Next, talk with Kiko! このあと キコちゃんと おはなし してみてね。 See you!
- A [level] → What a show! You did a dream interview with reasons. You said E R and E D words, too! Next, talk with Kiko! このあと キコちゃんと おはなし してみてね。 See you!
    Grade 1-2: no reading tasks.

## L315 teacher.segments[20].subtitleEn  votes=1
before: What a show! You did a dream interview with reasons. You read E R and E D words, too! Next, talk with Kiko! See you!
- A [level] → What a show! You did a dream interview with reasons. You said E R and E D words, too! Next, talk with Kiko! See you!
    Match say.

## L315 teacher.segments[20].subtitleJa  votes=1
before: すてきな ばんぐみ！ りゆうも いれて ゆめ インタビューが できたね。er と ed の ことばも よめたね！ このあと キコちゃんと おはなし してみてね。またね！
- A [level] → すてきな ばんぐみ！ りゆうも いれて ゆめ インタビューが できたね。er と ed の ことばも いえたね！ このあと キコちゃんと おはなし してみてね。またね！
    Match say.

## L315 recap.highlightsJa[2]  votes=1
before: -er（ひと・もっと）と -ed を よみわけたよ
- A [level] → -er（ひと・もっと）と -ed を ききわけたよ
    No reading for grade 1-2.

## L315 teacher.segments[10].say  votes=1
before: And E D means the past. Play, played. -ed は すぎた こと。 Your turn. Teacher, baker, swimmer, taller, played.
- C [tts] → And E D means the past. Play, played. E D は すぎた こと。Your turn. Teacher, baker, swimmer, taller, played.
    '-ed' in the Japanese part may be read as 'マイナス エド'. Use E D, which was just said in English.

## L316 teacher.segments[8].say  votes=1
before: Here's the point. Say the before the club. I want to join the tennis team. the を わすれずに。
- C [tts] → Here's the point. Say the word the before the club name. I want to join the tennis team. the を わすれずに。
    'Say the before the club' is unparseable when heard (bare 'the' reads as an article); add 'the word' (update subtitleEn the same way).

## L316 teacher.segments[9].say  votes=1
before: Sound time! E S T at the end means the most. Tall, tallest. Fast, fastest. -est は いちばん だよ。
- C [tts] → Sound time! E S T at the end means the most. Tall, tallest. Fast, fastest. est は いちばん だよ。
    Leading hyphen in the Japanese part may be voiced as 'マイナス'/'hyphen'.

## L317 teacher.segments[20].subtitleJa  votes=1
before: すごい！ I want to study English hard. と I want to make many friends. が いえたね。oldest と strongest も よめたね！ このあと ハルくんと おはなし してみてね。バイバイ！
- B [level] → すごい！ I want to study English hard. と I want to make many friends. が いえたね。oldest と strongest も いえたね！ このあと ハルくんと おはなし してみてね。バイバイ！
    Grade 1-2 children are not asked to read; the summary should praise saying/hearing the words, not reading them

## L317 teacher.segments[20].subtitleEn  votes=1
before: Super! You can say, I want to study English hard, and I want to make many friends. You read oldest and strongest, too! Next, talk with Haru! Bye-bye!
- B [level] → Super! You can say, I want to study English hard, and I want to make many friends. You said oldest and strongest, too! Next, talk with Haru! Bye-bye!
    Grade 1-2 children are not asked to read; the summary should praise saying/hearing the words, not reading them

## L317 teacher.segments[9].say  votes=1
before: Sound time! E S T means the most, again! The ending is soft. Old, oldest. Cold, coldest. -est は いちばん。
- C [tts] → Sound time! E S T means the most, again! The ending is soft. Old, oldest. Cold, coldest. est は いちばん。
    Leading hyphen may be voiced as 'マイナス'.

## L318 phonics.tipJa  votes=1
before: みじかい ぼいんの ことばは もじを 2つに して -est。big → biggest、hot → hottest、wet → wettest、sad → saddest。
- B [level] → big や hot みたいな みじかい ことばは もじを 2つに して -est。big → biggest、hot → hottest、wet → wettest、sad → saddest。
    ぼいん (vowel) is grammar jargon a 7-year-old doesn't know; use examples, as segment 9 does

## L318 teacher.segments[20].subtitleJa  votes=1
before: できたね！ The soccer club is the biggest club. It's fun and exciting! が いえたね。biggest と hottest も よめたね！ このあと リコちゃんと おはなし してみてね。またね！
- B [level] → できたね！ The soccer club is the biggest club. It's fun and exciting! が いえたね。biggest と hottest も いえたね！ このあと リコちゃんと おはなし してみてね。またね！
    Grade 1-2 children are not asked to read; the summary should praise saying/hearing the words, not reading them

## L318 teacher.segments[20].subtitleEn  votes=1
before: You did it! You can say, The soccer club is the biggest club. It's fun and exciting! You read biggest and hottest, too! Next, talk with Riko! See you!
- B [level] → You did it! You can say, The soccer club is the biggest club. It's fun and exciting! You said biggest and hottest, too! Next, talk with Riko! See you!
    Grade 1-2 children are not asked to read; the summary should praise saying/hearing the words, not reading them

## L318 teacher.segments[9].say  votes=1
before: Sound time! Short words like big and hot. Double the last letter, then add E S T. Big, biggest. Hot, hottest. もじを 2つに して -est。
- C [tts] → Sound time! Short words like big and hot. Double the last letter, then add E S T. Big, biggest. Hot, hottest. もじを 2つに して est。
    Leading hyphen may be voiced as 'マイナス'.

## L319 teacher.segments[20].subtitleJa  votes=1
before: わあ、すてきな いちにち！ Can I try it? と きけるね。This is the happiest day. と いえるね。nicest と happiest も よめたね！ このあと キコちゃんと おはなし してみてね。またね！
- B [level] → わあ、すてきな いちにち！ Can I try it? と きけるね。This is the happiest day. と いえるね。nicest と happiest も いえたね！ このあと キコちゃんと おはなし してみてね。またね！
    Grade 1-2 children are not asked to read; the summary should praise saying/hearing the words, not reading them

## L319 teacher.segments[20].subtitleEn  votes=1
before: Wow, what a day! You can ask, Can I try it? You can say, This is the happiest day. You read nicest and happiest, too! Next, talk with Kiko! See you!
- B [level] → Wow, what a day! You can ask, Can I try it? You can say, This is the happiest day. You said nicest and happiest, too! Next, talk with Kiko! See you!
    Grade 1-2 children are not asked to read; the summary should praise saying/hearing the words, not reading them

## L321 teacher.segments[20].subtitleJa  votes=1
before: きょうも すばらしかった！ Thank you for your help. が いえるね。I could swim 25 meters. も いえるね。could も よめたね。このあと ハルくんと おはなし してみてね。またね！
- B [level] → きょうも すばらしかった！ Thank you for your help. が いえるね。I could swim 25 meters. も いえるね。could も おぼえたね。このあと ハルくんと おはなし してみてね。またね！
    Grade 1-2 children are not asked to read; the summary should praise saying/hearing the words, not reading them

## L321 teacher.segments[20].subtitleEn  votes=1
before: Wonderful work today! You can say Thank you for your help. You can say I could swim 25 meters. And you can read could. Next, talk with Haru! See you!
- B [level] → Wonderful work today! You can say Thank you for your help. You can say I could swim 25 meters. And you know the word could. Next, talk with Haru! See you!
    Grade 1-2 children are not asked to read; the summary should praise saying/hearing the words, not reading them

## L321 teacher.segments[9].say  votes=1
before: Sight word time! Could. Here's a secret. The L is silent! Shh! l は よまないよ。
- C [tts] → Sight word time! Could. Here's a secret. The L is silent! Shh! L は よまないよ。
    A lone lowercase 'l' in Japanese text can be misread (as '1' or skipped); uppercase L is read エル reliably and matches the subtitle.

## L321 conversation.rolePlay.turns[3].answers[1].ja  votes=1
before: ぼくも 25メートル およげたよ！
- C [kid] → おなじだね！ 25メートル およげたよ！
    Child's answer forces boy pronoun ぼく; girls take this lesson too.

## L322 vocab[2].ja  votes=1
before: はなたば
- B [en] → はな
    flowers means はな; はなたば is 'bouquet'. The quiz then teaches flowers = はなたば as the word's meaning (segment 4 says the same)

## L322 teacher.segments[8].say  votes=1
before: Here's the point. With friends, I want to is fine. But I would like to is more polite. Perfect for teachers! would で ていねいに なるよ。
- C [tts] → Here's the point. With friends, say, I want to. With teachers, say, I would like to. It's more polite! would で ていねいに なるよ。
    'I want to is fine' / 'I would like to is more polite' are garden-path sentences when heard without quotes; split into clear quoted frames (update subtitleEn the same way).

## L322 teacher.segments[10].say  votes=1
before: A short sound, like a tiny u. Look, foot. Lips small and round. Would, wood, look, foot. Your turn! くちを ちいさく まるく。
- C [tts] → A short, soft sound. Look, foot. Lips small and round. Would, wood, look, foot. Your turn! くちを ちいさく まるく。
    TTS reads 'a tiny u' as the letter name 'you', which is not the /ʊ/ sound being taught.

## L323 teacher.segments[20].subtitleJa  votes=1
before: きょうは とても やさしい じかんだったね！ Thank you for being my friend. が いえるね。because で りゆうも つけられるね。because、why、so、but も よめたね。このあと ハルくんと おはなし してみてね。またね！
- B [level] → きょうは とても やさしい じかんだったね！ Thank you for being my friend. が いえるね。because で りゆうも つけられるね。because、why、so、but も いえたね。このあと ハルくんと おはなし してみてね。またね！
    Grade 1-2 children are not asked to read; the summary should praise saying/hearing the words, not reading them

## L323 teacher.segments[20].subtitleEn  votes=1
before: So sweet today! You can say Thank you for being my friend. You can add a reason with because. And you can read because, why, so, but. Next, talk with Haru! See you soon!
- B [level] → So sweet today! You can say Thank you for being my friend. You can add a reason with because. And you can say because, why, so, but. Next, talk with Haru! See you soon!
    Grade 1-2 children are not asked to read; the summary should praise saying/hearing the words, not reading them

## L324 teacher.segments[1].say  votes=1
before: Today's goal. Write a message for a teacher. Because of you, I could do it! せんせいへの メッセージを つくろう。
- B [level] → Today's goal. Make a message for a teacher. Because of you, I could do it! せんせいへの メッセージを つくろう。
    Writing is not a task for 2nd graders; the lesson actually practices saying the message

## L324 teacher.segments[1].subtitleJa  votes=1
before: きょうの ゴール。せんせいへの メッセージを かこう。せんせいの おかげで できたよ！ せんせいへの メッセージを つくろう。
- B [level] → きょうの ゴール。せんせいへの メッセージを つくろう。せんせいの おかげで できたよ！ せんせいへの メッセージを つくろう。
    Writing is not a task for 2nd graders; the lesson actually practices saying the message

## L324 teacher.segments[1].subtitleEn  votes=1
before: Today's goal. Write a message for a teacher. Because of you, I could do it!
- B [level] → Today's goal. Make a message for a teacher. Because of you, I could do it!
    Writing is not a task for 2nd graders; the lesson actually practices saying the message

## L324 teacher.segments[20].subtitleJa  votes=1
before: すてきな メッセージ！ Because of you, I could speak English. が いえるね。I would like to see you again. も いえるね。could、would、should、because も よめたね。このあと ビリモと おはなし してみてね。バイバイ！
- B [level] → すてきな メッセージ！ Because of you, I could speak English. が いえるね。I would like to see you again. も いえるね。could、would、should、because も いえたね。このあと ビリモと おはなし してみてね。バイバイ！
    Grade 1-2 children are not asked to read; the summary should praise saying/hearing the words, not reading them

## L324 teacher.segments[20].subtitleEn  votes=1
before: What wonderful messages! You can say Because of you, I could speak English. You can say I would like to see you again. And you can read could, would, should and because. Next, talk with Birimo! Bye-bye!
- B [level] → What wonderful messages! You can say Because of you, I could speak English. You can say I would like to see you again. And you can say could, would, should and because. Next, talk with Birimo! Bye-bye!
    Grade 1-2 children are not asked to read; the summary should praise saying/hearing the words, not reading them

## L324 recap.highlightsJa[2]  votes=1
before: could・would・should・because を よめたよ
- B [level] → could・would・should・because を いえたよ
    Grade 1-2 children are not asked to read; the summary should praise saying/hearing the words, not reading them

## L324 teacher.segments[9].say  votes=1
before: Sight word review! Could, would, should. Silent L, all three! And because, be, cause. l は よまないよ。
- C [tts] → Sight word review! Could, would, should. Silent L, all three! L は よまないよ。 And because, be, cause.
    'l は よまないよ' lands right after 'because' (which has no L), confusing the listener; move it next to could/would/should and use uppercase L (reorder subtitleJa the same way).

## L325 teacher.segments[10].subtitleJa  votes=1
before: いっしょに はやく よもう。could、would、because、said。もう いちど、もっと はやく！ あなたの ばん！ はやく よめるかな？
- B [level] → いっしょに はやく いおう。could、would、because、said。もう いちど、もっと はやく！ あなたの ばん！ はやく いえるかな？
    A speed-reading drill is a reading task, not allowed for grade 1-2; make it a fast say-along

## L325 teacher.segments[10].subtitleEn  votes=1
before: Read them fast with me. Could, would, because, said. One more time, faster! Your turn!
- B [level] → Say them fast with me. Could, would, because, said. One more time, faster! Your turn!
    A speed-reading drill is a reading task, not allowed for grade 1-2; make it a fast say-along

## L325 teacher.segments[20].subtitleJa  votes=1
before: パーティーを ありがとう！ Thank you for teaching us English. が いえるね。I would like to give you this message. も いえるね。could、would、because、said も よめたね。このあと ハルくんと おはなし してみてね。またね！
- B [level] → パーティーを ありがとう！ Thank you for teaching us English. が いえるね。I would like to give you this message. も いえるね。could、would、because、said も いえたね。このあと ハルくんと おはなし してみてね。またね！
    Grade 1-2 children are not asked to read; the summary should praise saying/hearing the words, not reading them

## L325 teacher.segments[20].subtitleEn  votes=1
before: Thank you for this party! You can say Thank you for teaching us English. You can say I would like to give you this message. And you can read could, would, because and said. Next, talk with Haru! See you!
- B [level] → Thank you for this party! You can say Thank you for teaching us English. You can say I would like to give you this message. And you can say could, would, because and said. Next, talk with Haru! See you!
    Grade 1-2 children are not asked to read; the summary should praise saying/hearing the words, not reading them

## L325 recap.highlightsJa[2]  votes=1
before: could、would、because、said を すぐに よめたよ
- B [level] → could、would、because、said を すぐに いえたよ
    Grade 1-2 children are not asked to read; the summary should praise saying/hearing the words, not reading them

## L325 teacher.segments[18].say  votes=1
before: Quiz time! How do you read S, A, I, D? A, said, like red. Or B, sayed, like day. どっちかな？
- C [tts] → Quiz time! How do you say S, A, I, D? A, like red. Or B, like day. どっちかな？
    'sayed' is not a word; TTS may voice it as 'say-ed' (2 syllables) so the wrong option is not heard as intended; also avoid 'read' task wording (update subtitleEn).

## L325 teacher.segments[18].subtitleEn  votes=1
before: Quiz time! How do you read S, A, I, D? A, said, like red. Or B, sayed, like day.
- C [tts] → Quiz time! How do you say S, A, I, D? A, like red. Or B, like day.
    Match the say fix.

## L326 conversation.rolePlay.turns[4].partner.ja  votes=1
before: ゆめと りゆうを よんで みて！ どうぞ！
- B [level] → ゆめと りゆうを いって みて！ どうぞ！
    Same: say, not read

## L326 teacher.segments[0].say  votes=1
before: Hello, dreamers! Welcome to the City of Dreams library. Today, we write dream speeches! としょかんでは こごえでね。
- B [level] → Hello, dreamers! Welcome to the City of Dreams library. Today, we make dream speeches! としょかんでは こごえでね。
    Writing is not a task for 2nd graders; the speech is built orally

## L326 teacher.segments[0].subtitleJa  votes=1
before: こんにちは、ゆめを もつ みんな！ ゆめのみやこの としょかんへ ようこそ。きょうは ゆめの スピーチを かくよ！ としょかんでは こごえでね。
- B [level] → こんにちは、ゆめを もつ みんな！ ゆめのみやこの としょかんへ ようこそ。きょうは ゆめの スピーチを つくるよ！ としょかんでは こごえでね。
    Writing is not a task for 2nd graders; the speech is built orally

## L326 teacher.segments[0].subtitleEn  votes=1
before: Hello, dreamers! Welcome to the City of Dreams library. Today, we write dream speeches!
- B [level] → Hello, dreamers! Welcome to the City of Dreams library. Today, we make dream speeches!
    Writing is not a task for 2nd graders; the speech is built orally

## L326 teacher.segments[20].subtitleJa  votes=1
before: きょうは すばらしい かきてだったね！ いちばんの おもいでが いえるね。My dream is to be a teacher. も いえるね。because で りゆうも つけられるね。walked、cleaned、started、singer も よめたね。このあと リコちゃんと おはなし してみてね。またね！
- B [level] → きょうは すてきな スピーチが できたね！ いちばんの おもいでが いえるね。My dream is to be a teacher. も いえるね。because で りゆうも つけられるね。walked、cleaned、started、singer も いえたね。このあと リコちゃんと おはなし してみてね。またね！
    Grade 1-2 children are not asked to read; the summary should praise saying/hearing the words, not reading them; the child did not write either

## L326 teacher.segments[20].subtitleEn  votes=1
before: Great writers today! You can tell your best memory. You can say My dream is to be a teacher. You can add a reason with because. And you can read walked, cleaned, started and singer. Next, talk with Riko! See you!
- B [level] → Great speech makers today! You can tell your best memory. You can say My dream is to be a teacher. You can add a reason with because. And you can say walked, cleaned, started and singer. Next, talk with Riko! See you!
    Grade 1-2 children are not asked to read; the summary should praise saying/hearing the words, not reading them; the child did not write either

## L326 recap.highlightsJa[2]  votes=1
before: walked、cleaned、started、singer を よみわけたよ
- B [level] → walked、cleaned、started、singer を ききわけたよ
    Grade 1-2 children are not asked to read; the summary should praise saying/hearing the words, not reading them

## L326 teacher.segments[9].say  votes=1
before: Sound review! E D at the end has three sounds. Walked, t. Cleaned, d. Started, id. ト、ド、イド！
- C [tts] → Sound review! E D at the end has three sounds. Walked, ト. Cleaned, ド. Started, イド. ト、ド、イド！
    TTS reads 't', 'd', 'id' as letter names 'tee', 'dee', 'I.D.', the opposite of the sounds taught; use the kana sounds.

## L327 school.expressions[0].ja  votes=1
before: かのじょは かしゅに なりたいと おもっています。
- B [ja] → その おんなのこは かしゅに なりたいと おもっています。
    To Japanese children かのじょ/かれ mean 'girlfriend/boyfriend'; translationese for a 7-year-old. Use the name or その おんなのこ/おとこのこ

## L327 school.expressions[2].ja  votes=1
before: かれは バスケットボールぶに はいりたいと おもっています。
- B [ja] → その おとこのこは バスケットボールぶに はいりたいと おもっています。
    To Japanese children かのじょ/かれ mean 'girlfriend/boyfriend'; translationese for a 7-year-old. Use the name or その おんなのこ/おとこのこ

## L327 teacher.segments[7].subtitleJa  votes=1
before: ビリモ「せいかい！ かのじょは かしゅに なりたいんだね。つぎ。かれは バスケットボールぶに はいりたい。だれでしょう？」 リコちゃん「ハル！ いちばん はやい ランナーでもあるよ。」 ハルくん、てれてる！
- B [ja] → ビリモ「せいかい！ キコは かしゅに なりたいんだね。つぎ。この おとこのこは バスケットボールぶに はいりたい。だれでしょう？」 リコちゃん「ハル！ いちばん はやい ランナーでもあるよ。」 ハルくん、てれてる！
    To Japanese children かのじょ/かれ mean 'girlfriend/boyfriend'; translationese for a 7-year-old. Use the name or その おんなのこ/おとこのこ

## L327 teacher.segments[14].subtitleJa  votes=1
before: まねして いってね。「かのじょは かしゅに なりたいと おもっています。」
- B [ja] → まねして いってね。「その おんなのこは かしゅに なりたいと おもっています。」
    To Japanese children かのじょ/かれ mean 'girlfriend/boyfriend'; translationese for a 7-year-old. Use the name or その おんなのこ/おとこのこ

## L327 teacher.segments[16].subtitleJa  votes=1
before: 「かれは バスケットボールぶに はいりたいと おもっています。」
- B [ja] → 「その おとこのこは バスケットボールぶに はいりたいと おもっています。」
    To Japanese children かのじょ/かれ mean 'girlfriend/boyfriend'; translationese for a 7-year-old. Use the name or その おんなのこ/おとこのこ

## L327 teacher.segments[20].subtitleJa  votes=1
before: すてきな ショーだった！ She wants to be a singer. が いえるね。Who wants to be a teacher? と きけるね。writer、runner、longest、nicest も よめたね。このあと ビリモと おはなし してみてね。バイバイ！
- B [level] → すてきな ショーだった！ She wants to be a singer. が いえるね。Who wants to be a teacher? と きけるね。writer、runner、longest、nicest も いえたね。このあと ビリモと おはなし してみてね。バイバイ！
    Grade 1-2 children are not asked to read; the summary should praise saying/hearing the words, not reading them

## L327 teacher.segments[20].subtitleEn  votes=1
before: What a show! You can say She wants to be a singer. You can ask Who wants to be a teacher? And you can read writer, runner, longest and nicest. Next, talk with Birimo! Bye-bye!
- B [level] → What a show! You can say She wants to be a singer. You can ask Who wants to be a teacher? And you can say writer, runner, longest and nicest. Next, talk with Birimo! Bye-bye!
    Grade 1-2 children are not asked to read; the summary should praise saying/hearing the words, not reading them

## L327 recap.highlightsJa[2]  votes=1
before: writer、runner、longest、nicest を よめたよ
- B [level] → writer、runner、longest、nicest を いえたよ
    Grade 1-2 children are not asked to read; the summary should praise saying/hearing the words, not reading them

## L328 recap.highlightsJa[2]  votes=1
before: was、there、would、because を すぐに よめたよ
- B [level] → was、there、would、because を すぐに いえたよ
    Grade 1-2 children are not asked to read; the summary should praise saying/hearing the words, not reading them

## L329 teacher.segments[20].subtitleJa  votes=1
before: すてきな おさんぽ！ いちばんの おもいでと ゆめが いえるね。I want to join the art club. も いえるね。helped、opened、dancer、biggest も よめたね。このあと ハルくんと おはなし してみてね。またね！
- B [level] → すてきな おさんぽ！ いちばんの おもいでと ゆめが いえるね。I want to join the art club. も いえるね。helped、opened、dancer、biggest も いえたね。このあと ハルくんと おはなし してみてね。またね！
    Grade 1-2 children are not asked to read; the summary should praise saying/hearing the words, not reading them

## L329 teacher.segments[20].subtitleEn  votes=1
before: What a walk! You can tell your best memory and your dream. You can say I want to join the art club. And you can read helped, opened, dancer and biggest. Next, talk with Haru! See you!
- B [level] → What a walk! You can tell your best memory and your dream. You can say I want to join the art club. And you can say helped, opened, dancer and biggest. Next, talk with Haru! See you!
    Grade 1-2 children are not asked to read; the summary should praise saying/hearing the words, not reading them

## L329 recap.highlightsJa[2]  votes=1
before: helped、opened、dancer、biggest を よみわけたよ
- B [level] → helped、opened、dancer、biggest を ききわけたよ
    Grade 1-2 children are not asked to read; the summary should praise saying/hearing the words, not reading them

## L329 teacher.segments[9].say  votes=1
before: Sound review! E D. Helped ends with t. Opened ends with d. Helped, opened. ト と ド！
- C [tts] → Sound review! E D. Helped ends with ト. Opened ends with ド. Helped, opened. ト と ド！
    TTS voices 't'/'d' as letter names 'tee'/'dee', not the ending sounds.

## L329 teacher.segments[18].say  votes=1
before: Quiz time! Listen to the end. Helped. Is it A, t, or B, d? どっちかな？
- C [tts] → Quiz time! Listen to the end. Helped. Is it A, ト? Or B, ド? どっちかな？
    'A, t, or B, d' is heard as a string of letter names (ay, tee, bee, dee); confusing and not the sounds (update subtitleEn the same way).

## L329 teacher.segments[19].say  votes=1
before: It's A, t! Helped. Sharp and quick. Super ears! いい みみ！
- C [tts] → It's A, ト! Helped. Sharp and quick. Super ears! いい みみ！
    'A, t' is voiced 'ay, tee'; use the sound (update subtitleEn the same way).

## L330 teacher.segments[10].subtitleJa  votes=1
before: そして サイトワード。was、because。いっしょに ぜんぶ よもう！ jumped、played、wanted、teacher、tallest、was、because。あなたの ばん！ ぜんぶ よめるかな？
- B [level] → そして サイトワード。was、because。いっしょに ぜんぶ いおう！ jumped、played、wanted、teacher、tallest、was、because。あなたの ばん！ ぜんぶ いえるかな？
    A read-them-all drill is a reading task, not allowed for grade 1-2; make it a say-along

## L330 teacher.segments[10].subtitleEn  votes=1
before: And our sight words. Was, because. Read them all with me! Jumped, played, wanted, teacher, tallest, was, because. Your turn!
- B [level] → And our sight words. Was, because. Say them all with me! Jumped, played, wanted, teacher, tallest, was, because. Your turn!
    A read-them-all drill is a reading task, not allowed for grade 1-2; make it a say-along

## L330 recap.highlightsJa[2]  votes=1
before: -ed・-er・-est と サイトワードを よみわけられたよ。ワールド12では 1ねんの そうふくしゅうを するよ！
- B [level] → -ed・-er・-est と サイトワードを ききわけられたよ。ワールド12では 1ねんの そうふくしゅうを するよ！
    Grade 1-2 children are not asked to read; the summary should praise saying/hearing the words, not reading them

## L330 teacher.segments[9].say  votes=1
before: Big sound review! E D has three sounds. Jumped, t. Played, d. Wanted, id. Teacher, a person. Tallest, the most. ト、ド、イド！
- C [tts] → Big sound review! E D has three sounds. Jumped, ト. Played, ド. Wanted, イド. Teacher, a person. Tallest, the most. ト、ド、イド！
    TTS reads 't', 'd', 'id' as letter names 'tee', 'dee', 'I.D.'; use the kana sounds.

## L330 teacher.segments[17].say  votes=1
before: Last quiz of World 11! Which word ends with id? A, played. Or B, wanted. どっちかな？
- C [tts] → Last quiz of World 11! Which word ends with イド? A, played. Or B, wanted. どっちかな？
    'id' may be voiced as 'I.D.' or the word 'id', not the /ɪd/ ending (update subtitleEn the same way).

## L330 conversation.rolePlay.turns[0].answers[1].ja  votes=1
before: うん、でも ぼくも ちょっと どきどき する。
- C [kid] → うん。でも じつは ちょっと どきどき する。
    Child's answer forces boy pronoun ぼく.
