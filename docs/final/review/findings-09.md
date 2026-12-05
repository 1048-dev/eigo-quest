# world 09: 指摘 201（欄 117・2人 いじょう 59・objective 59）

## L241 teacherScript  votes=3 OBJ
before: ワールド9 そらの大陸へ ようこそ！きょうから 小6。「I'm good at drawing.」で とくいな ことを いおう。ar は くちを おおきく「アー」！
- A* [objective] → ワールド9 そらの たいりくへ ようこそ！「I'm good at drawing.」で とくいな ことを いおう。ar は くちを おおきく「アー」！
    Kanji 大陸 in teacherScript; 'きょうから 小6' tells our 2nd-grade child they are now in 6th grade.
- B* [objective] → ワールド9 そらの たいりくへ ようこそ！「I'm good at drawing.」で とくいな ことを いおう。ar は くちを おおきく「アー」！
    Kanji 大陸 in teacherScript; 'きょうから 小6' states a school grade that is not the child's grade (child is a 2nd grader).
- C* [objective] → ワールド9 そらの たいりくへ ようこそ！「I'm good at drawing.」で とくいな ことを いおう。ar は くちを おおきく「アー」！
    Kanji 大陸 in teacherScript (must be kanji-free); 'きょうから 小6' tells the child it is now 6th grade, which is wrong for our 2nd graders.

## L244 teacher.segments[18].say  votes=3 OBJ
before: Quiz time! Kiko says, My favorite season is spring. You love spring, too. Look at the spelling. A, Me too! Or B, Me, two! どっちかな？
- A* [quiz] → Quiz time! Kiko says, My favorite season is spring. You love spring, too. What do you say? A, Me too! Or B, Thank you! どっちかな？
    Spoken aloud, 'Me too' and 'Me, two' sound exactly the same, so the voiced quiz can't be answered by ear. It is also a spelling (reading) task, which grade 1-2 rules don't allow.
- B* [level] → Quiz time! Kiko says, My favorite season is spring. You love spring, too. What do you say? A, Me too! Or B, Thank you! どっちかな？
    Spelling quiz: 'Me too' and 'Me, two' sound identical when voiced, so the quiz can only be solved by reading English spelling, which grade 1-2 rules forbid. Use a meaning-based choice instead.
- C* [tts] → Quiz time! Kiko says, My favorite season is spring. You love spring, too. What do you say? A, Me too! Or B, Thank you! どっちかな？
    Spoken aloud, 'Me too' and 'Me, two' sound exactly the same, so a child who only listens cannot answer. The quiz also depends on reading spelling, which breaks the no-reading rule. Update subtitleJa/subtitleEn to match.

## L244 teacher.segments[18].subtitleJa  votes=2 OBJ
before: クイズ！ キコちゃん「すきな きせつは はる。」 あなたも はるが すき。つづりを みてね。A「Me too!」 B「Me, two!」 どっちかな？
- A* [quiz] → クイズ！ キコちゃん「すきな きせつは はる。」 あなたも はるが すき。なんて いう？ A「Me too!」 B「Thank you!」 どっちかな？
    Matches the fix to the say line: the spelling quiz can't be heard and needs reading.
- B* [level] → クイズ！ キコちゃん「すきな きせつは はる。」 あなたも はるが すき。なんて いう？ A「Me too!」 B「Thank you!」 どっちかな？
    Match the say fix (no reading-only spelling quiz).

## L244 teacher.segments[18].subtitleEn  votes=2 OBJ
before: Quiz time! Kiko says, My favorite season is spring. You love spring, too. Look at the spelling. A, Me too! Or B, Me, two!
- A* [quiz] → Quiz time! Kiko says, My favorite season is spring. You love spring, too. What do you say? A, Me too! Or B, Thank you!
    Matches the fix to the say line: the spelling quiz can't be heard and needs reading.
- B* [level] → Quiz time! Kiko says, My favorite season is spring. You love spring, too. What do you say? A, Me too! Or B, Thank you!
    Match the say fix.

## L244 teacher.segments[19].say  votes=3 OBJ
before: It's A! T O O means also. T W O is the number two. Tricky! Good eye! つづりに ちゅうい！
- A* [quiz] → It's A! Me too! means I like it, too. Great listening! おなじ ときは Me too!
    The answer explanation has to match the new quiz that can be answered by ear.
- B* [level] → It's A! Me too! means I like it, too. Good job! おなじ ときは Me too!
    Answer must follow the new meaning-based quiz; spelling explanation (T O O / T W O) is a reading task for 6-year-olds.
- C* [tts] → It's A! Me too! You both love spring. Good listening! おなじ ときは Me too!
    Goes with the seg18 fix. The spelled-out letters 'T O O' / 'T W O' are a reading task and easy for TTS to misread. Update the subtitles to match.

## L244 teacher.segments[19].subtitleJa  votes=2 OBJ
before: こたえは A！ too は「〜も」。two は かずの 2。ひっかけ だったね！ よく みてたね！ つづりに ちゅうい！
- A* [quiz] → こたえは A！ Me too! は「わたしも！」。よく きけたね！ おなじ ときは Me too!
    The answer explanation has to match the new quiz that can be answered by ear.
- B* [level] → こたえは A！ Me too! は「わたしも」。よく できたね！ おなじ ときは Me too!
    Match the say fix.

## L244 teacher.segments[19].subtitleEn  votes=2 OBJ
before: It's A! T O O means also. T W O is the number two. Tricky! Good eye!
- A* [quiz] → It's A! Me too! means I like it, too. Great listening!
    The answer explanation has to match the new quiz that can be answered by ear.
- B* [level] → It's A! Me too! means I like it, too. Good job!
    Match the say fix.

## L248 teacher.segments[0].say  votes=3 OBJ
before: Lights, camera, action! Today Haru is making a video. A day at sky school! ビデオで がっこうの 1日を しょうかい！
- A* [objective] → Lights, camera, action! Today Haru is making a video. A day at sky school! ビデオで がっこうの 1にちを しょうかい！
    Kanji 日 in a voiced line (TTS may read 1日 as ついたち). The subtitle already says 1にち.
- B* [objective] → Lights, camera, action! Today Haru is making a video. A day at sky school! ビデオで がっこうの 1にちを しょうかい！
    Kanji 日 in voiced text; TTS may read 1日 as ついたち. Subtitle already uses 1にち.
- C* [objective] → Lights, camera, action! Today Haru is making a video. A day at sky school! ビデオで がっこうの 1にちを しょうかい！
    Kanji 日 in say. TTS may read 1日 as ついたち ('the 1st of the month'). The subtitle already has 1にち.

## L256 teacher.segments[7].say  votes=2 OBJ
before: Kiko says, I went camping with my family. We saw many stars. Birimo says, I went to a summer fair! ビリモは わたあめ だね！
- A* [objective] → Kiko says, I went camping with my family. We saw many stars. Birimo says, I went to a summer fair! ビリモは なつまつり だね！
    Birimo's line says nothing about cotton candy (that only comes later in the role-play), so 'ビリモは わたあめ' comes out of nowhere.
- B [consistency] → Kiko says, I went camping with my family. We saw many stars. Birimo says, I went to a summer fair! ビリモは なつまつり だね！
    Cotton candy has not been mentioned yet; Birimo only said 'summer fair', so the comment confuses the child

## L256 teacher.segments[7].subtitleJa  votes=2 OBJ
before: キコちゃん「かぞくと キャンプに いったよ。ほしが たくさん みえたの。」 ビリモ「ぼくは なつまつりに いったよ！」 ビリモは わたあめ だね！
- A* [objective] → キコちゃん「かぞくと キャンプに いったよ。ほしが たくさん みえたの。」 ビリモ「ぼくは なつまつりに いったよ！」 ビリモは なつまつり だね！
    Same as say: cotton candy is not in Birimo's line.
- B [consistency] → キコちゃん「かぞくと キャンプに いったよ。ほしが たくさん みえたの。」 ビリモ「ぼくは なつまつりに いったよ！」 ビリモは なつまつり だね！
    Same as say: cotton candy not mentioned yet

## L260 teacher.segments[19].say  votes=3 OBJ
before: It's A! That's nice! A friendly reply is fun. Great host! あいづち、ばっちり！
- A* [consistency] → It's A! That's nice! A friendly reply is fun. Great listener! あいづち、ばっちり！
    Birimo is the host; the child is the guest (seg 17 'You're on the show!' / あなたが ゲスト). Praise the listening reply instead.
- B* [consistency] → It's A! That's nice! A friendly reply is fun. Great listener! あいづち、ばっちり！
    The child is the guest (seg17 'あなたが ゲスト'), Birimo is the host
- C* [consistency] → It's A! That's nice! A friendly reply is fun. Great guest! あいづち、ばっちり！
    The child is the guest on the talk show (seg17: あなたが ゲスト; Birimo is the host), not the host.

## L260 teacher.segments[19].subtitleJa  votes=3 OBJ
before: こたえは A！「いいね！」 やさしい へんじは たのしいね。すてきな しかいしゃ！ あいづち、ばっちり！
- A* [consistency] → こたえは A！「いいね！」 やさしい へんじは たのしいね。じょうずな ききかた！ あいづち、ばっちり！
    The child is not the しかいしゃ; Birimo is.
- B* [consistency] → こたえは A！「いいね！」 やさしい へんじは たのしいね。すてきな ききて！ あいづち、ばっちり！
    Same: the child is not the host
- C* [consistency] → こたえは A！「いいね！」 やさしい へんじは たのしいね。すてきな ゲスト！ あいづち、ばっちり！
    Same as say: the child is the guest, Birimo is the host.

## L260 teacher.segments[19].subtitleEn  votes=3 OBJ
before: It's A! That's nice! A friendly reply is fun. Great host!
- A* [consistency] → It's A! That's nice! A friendly reply is fun. Great listener!
    Match say; the child is the guest, not the host.
- B* [consistency] → It's A! That's nice! A friendly reply is fun. Great listener!
    Match the say fix
- C* [consistency] → It's A! That's nice! A friendly reply is fun. Great guest!
    Same as say: the child is the guest, Birimo is the host.

## L263 teacher.segments[3].say  votes=3 OBJ
before: Swimming. Kick your legs, move your arms. Splash, splash! Swimming!
- A* [consistency] → Swimming. Kick your legs, move your arms. Splash, splash! Swimming! およぐこと。
    subtitleJa ends with およぐこと but the voiced line has no Japanese meaning; every other vocab segment says it.
- B [level] → Swimming. Kick your legs, move your arms. Splash, splash! Swimming! およぐこと。
    Voiced vocab intro gives no Japanese meaning
- C* [objective] → Swimming. Kick your legs, move your arms. Splash, splash! Swimming! およぐこと。
    subtitleJa ends with およぐこと。 but say never voices it; every other vocab segment voices the Japanese meaning.

## L263 teacher.segments[8].say  votes=2 OBJ
before: Here's the point. Say "I enjoyed" and a fun thing. Swimming, the fireworks, a barbecue. ふたり なら I を We に かえてね。
- A* [objective] → Here's the point. Say "I enjoyed" and a fun thing. Swimming, the fireworks, a barbecue. みんなで した ときは I を We に かえてね。
    'ふたり なら' suggests We is only for exactly two people; the example (Riko with her family) is a group.
- B [level] → Here's the point. Say "I enjoyed" and a fun thing. Swimming, the fireworks, a barbecue. みんなで した ときは I を We に かえてね。
    'ふたり なら' suggests We is only for two people; Riko's 'We' is her family

## L263 teacher.segments[8].subtitleJa  votes=2 OBJ
before: ポイント。I enjoyed の あとに たのしい こと。swimming、the fireworks、a barbecue。ふたり なら I を We に かえてね。
- A* [objective] → ポイント。I enjoyed の あとに たのしい こと。swimming、the fireworks、a barbecue。みんなで した ときは I を We に かえてね。
    Match say: We is for any group, not only two people.
- B [level] → ポイント。I enjoyed の あとに たのしい こと。swimming、the fireworks、a barbecue。みんなで した ときは I を We に かえてね。
    Same as say

## L265 teacher.segments[1].say  votes=3 OBJ
before: Today's goal. Join four sentences into one diary. I went to... I saw... I ate... I enjoyed... 4つの 文を つなげて はっぴょう しよう。
- A* [objective] → Today's goal. Join four sentences into one diary. I went to... I saw... I ate... I enjoyed... 4つの ぶんを つなげて はっぴょう しよう。
    Kanji 文 in the voiced Japanese (the subtitle already has ぶん).
- B* [objective] → Today's goal. Join four sentences into one diary. I went to... I saw... I ate... I enjoyed... 4つの ぶんを つなげて はっぴょう しよう。
    Kanji in say (TTS may misread 文)
- C* [objective] → Today's goal. Join four sentences into one diary. I went to... I saw... I ate... I enjoyed... 4つの ぶんを つなげて はっぴょう しよう。
    Kanji 文 in voiced child-facing text (subtitleJa already uses ぶん); TTS could also read it as もん.

## L265 teacher.segments[5].say  votes=3 OBJ
before: Day. From morning to night. The sun comes up and goes down. Day! 1日。
- A* [objective] → Day. From morning to night. The sun comes up and goes down. Day! 1にち。
    Kanji 日; TTS may also read 1日 as ついたち.
- B* [objective] → Day. From morning to night. The sun comes up and goes down. Day! 1にち。
    Kanji in say; TTS may read 1日 as ついたち
- C* [tts] → Day. From morning to night. The sun comes up and goes down. Day! 1にち。
    TTS reads a standalone 1日 as ついたち (first of the month); also kanji. Use 1にち like subtitleJa.

## L265 teacher.segments[17].say  votes=3 OBJ
before: Your turn! Your own diary. I went to... I saw... I ate... It doesn't have to be true. You can make it up! ゆめの 1日でも いいよ。
- A* [objective] → Your turn! Your own diary. I went to... I saw... I ate... It doesn't have to be true. You can make it up! ゆめの 1にちでも いいよ。
    Kanji 日 (could be read ついたち).
- B* [objective] → Your turn! Your own diary. I went to... I saw... I ate... It doesn't have to be true. You can make it up! ゆめの 1にちでも いいよ。
    Kanji in say; TTS may read ついたち
- C* [tts] → Your turn! Your own diary. I went to... I saw... I ate... It doesn't have to be true. You can make it up! ゆめの 1にちでも いいよ。
    1日 can be read ついたち by TTS, and it is kanji; subtitleJa already uses 1にち.

## L265 teacherScript  votes=3 OBJ
before: えにっきの はっぴょう！ went・saw・ate・enjoyed を つかって、1日の おもいでを はなそう。or と ar の ききわけも！
- A* [objective] → えにっきの はっぴょう！ went・saw・ate・enjoyed を つかって、1にちの おもいでを はなそう。or と ar の ききわけも！
    Kanji 日 in teacherScript.
- B* [objective] → えにっきの はっぴょう！ went・saw・ate・enjoyed を つかって、1にちの おもいでを はなそう。or と ar の ききわけも！
    Kanji in teacherScript
- C* [objective] → えにっきの はっぴょう！ went・saw・ate・enjoyed を つかって、1にちの おもいでを はなそう。or と ar の ききわけも！
    Kanji 日 in teacherScript (must be kanji-free).

## L265 teacher.segments[4].say  votes=2 OBJ
before: Picture. Draw a square in the air. Click! Picture!
- B* [objective] → Picture. Draw a square in the air. Picture! え。
    Camera 'Click!' makes picture look like photo (L260 photo = しゃしん with Click!), but picture here = え; also no Japanese meaning voiced
- C* [objective] → Picture. Draw a square in the air. Click! Picture! え。
    subtitleJa ends with え。 but say does not voice the meaning.

## L266 teacherScript  votes=3 OBJ
before: おもいで スピーチを つくろう！「Let me tell you about my summer.」で はじめて、First・Then で つなげよう。r の つく母音の 2音節語も よむよ。
- A* [objective] → おもいで スピーチを つくろう！「Let me tell you about my summer.」で はじめて、First・Then で つなげよう。r の つく ぼいんの ながい ことばも 2つに わけて よむよ。
    Kanji 母音・音節語 in teacherScript.
- B* [objective] → おもいで スピーチを つくろう！「Let me tell you about my summer.」で はじめて、First・Then で つなげよう。r の つく ぼいんの、2つに わけて よむ ことばも よむよ。
    Kanji (母音・音節語) in teacherScript
- C* [objective] → おもいで スピーチを つくろう！「Let me tell you about my summer.」で はじめて、First・Then で つなげよう。r の つく ぼいんの 2つに わける ことばも よむよ。
    Kanji 母音・音節語 in teacherScript (must be kanji-free).

## L267 teacher.segments[4].say  votes=2 OBJ
before: Answer. Light bulb! I know it! Answer!
- B [level] → Answer. Light bulb! I know it! Answer! こたえ。
    Voiced vocab intro gives no Japanese meaning
- C* [objective] → Answer. Light bulb! I know it! Answer! こたえ。
    subtitleJa ends with こたえ。 but say does not voice the meaning.

## L268 teacher.segments[7].say  votes=3 OBJ
before: Haru claps. Good job, Kiko! Your voice was clear. Birimo jumps up. My turn! Let me tell you about my summer! ビリモ、やる気 まんまん！
- A* [objective] → Haru claps. Good job, Kiko! Your voice was clear. Birimo jumps up. My turn! Let me tell you about my summer! ビリモ、やるき まんまん！
    Kanji 気 in voiced Japanese (subtitle already has やるき).
- B* [objective] → Haru claps. Good job, Kiko! Your voice was clear. Birimo jumps up. My turn! Let me tell you about my summer! ビリモ、やるき まんまん！
    Kanji in say (subtitle already has やるき)
- C* [objective] → Haru claps. Good job, Kiko! Your voice was clear. Birimo jumps up. My turn! Let me tell you about my summer! ビリモ、やるき まんまん！
    Kanji 気 in voiced child-facing text; subtitleJa already uses やるき.

## L269 teacher.segments[0].say  votes=3 OBJ
before: Hi, everyone! Today we take a review walk around the Sky Continent. Clouds under our feet! そらの大陸を ふりかえり さんぽ！
- A* [objective] → Hi, everyone! Today we take a review walk around the Sky Continent. Clouds under our feet! そらのたいりくを ふりかえり さんぽ！
    Kanji 大陸 in voiced Japanese.
- B* [objective] → Hi, everyone! Today we take a review walk around the Sky Continent. Clouds under our feet! そらのたいりくを ふりかえり さんぽ！
    Kanji in say
- C* [objective] → Hi, everyone! Today we take a review walk around the Sky Continent. Clouds under our feet! そらの たいりくを ふりかえり さんぽ！
    Kanji 大陸 in voiced child-facing text; subtitleJa uses そらのたいりく.

## L269 teacher.segments[1].say  votes=3 OBJ
before: Today's goal. Join three things. What you're good at, your day, and your dream trip. とくいな こと、1日、いきたい ところ。3つを つなげて はなそう。
- A* [objective] → Today's goal. Join three things. What you're good at, your day, and your dream trip. とくいな こと、1にち、いきたい ところ。3つを つなげて はなそう。
    Kanji 日 (TTS may read ついたち).
- B* [objective] → Today's goal. Join three things. What you're good at, your day, and your dream trip. とくいな こと、1にち、いきたい ところ。3つを つなげて はなそう。
    Kanji in say; TTS may read ついたち
- C* [tts] → Today's goal. Join three things. What you're good at, your day, and your dream trip. とくいな こと、1にち、いきたい ところ。3つを つなげて はなそう。
    1日 may be read ついたち by TTS, and it is kanji; subtitleJa uses 1にち.

## L269 teacherScript  votes=3 OBJ
before: ワールド9の ふりかえり！じこしょうかい・1日・いきたい くにを つなげよう。air・ear・ar・or の ききわけも！
- A* [objective] → ワールド9の ふりかえり！じこしょうかい・1にち・いきたい くにを つなげよう。air・ear・ar・or の ききわけも！
    Kanji 日 in teacherScript.
- B* [objective] → ワールド9の ふりかえり！じこしょうかい・1にち・いきたい くにを つなげよう。air・ear・ar・or の ききわけも！
    Kanji in teacherScript
- C* [objective] → ワールド9の ふりかえり！じこしょうかい・1にち・いきたい くにを つなげよう。air・ear・ar・or の ききわけも！
    Kanji 日 in teacherScript.

## L269 conversation.lines[4].en  votes=3 OBJ
before: Everyone is ready for the Grade 6 show!
- A* [objective] → Everyone is ready for the big show!
    Our child is a 2nd grader; 'Grade 6 show' is the borrowed curriculum label, not the child's grade (objective error in a learning line).
- B* [objective] → Everyone is ready for the big show!
    Learning-item line, but objective error: our child is a 2nd grader, not in Grade 6
- C* [objective] → Everyone is ready for the big show!
    Child-facing line says Grade 6; our child is a 2nd grader. Also update .ja: 6ねんせいの はっぴょうかい -> はっぴょうかい.

## L269 conversation.lines[4].ja  votes=2 OBJ
before: みんな 6ねんせいの はっぴょうかいの じゅんび ばっちり！
- A* [objective] → みんな はっぴょうかいの じゅんび ばっちり！
    The child is not in 6th grade.
- B* [objective] → みんな はっぴょうかいの じゅんび ばっちり！
    Child is a 2nd grader; 6ねんせい is wrong for them

## L269 teacher.segments[7].say  votes=3 OBJ
before: Kiko says, I usually get up at seven. I want to go to Canada! Birimo cheers, Everyone is ready for the Grade 6 show! みんな じゅんび ばっちり！
- A* [objective] → Kiko says, I usually get up at seven. I want to go to Canada! Birimo cheers, Everyone is ready for the big show! みんな じゅんび ばっちり！
    The child is a 2nd grader, not Grade 6.
- B* [objective] → Kiko says, I usually get up at seven. I want to go to Canada! Birimo cheers, Everyone is ready for the big show! みんな じゅんび ばっちり！
    Child is a 2nd grader
- C* [objective] → Kiko says, I usually get up at seven. I want to go to Canada! Birimo cheers, Everyone is ready for the big show! みんな じゅんび ばっちり！
    Our child is a 2nd grader; "Grade 6 show" is wrong for them (school.grade is only the borrowed topic). Use "the big show" as in the role-play; update subtitleEn/subtitleJa (6ねんせいの はっぴょうかい -> はっぴょうかい) too.

## L269 teacher.segments[7].subtitleJa  votes=2 OBJ
before: キコちゃん「わたしは たいてい 7じに おきるよ。カナダへ いきたい！」 ビリモ「みんな 6ねんせいの はっぴょうかいの じゅんび ばっちり！」 みんな じゅんび ばっちり！
- A* [objective] → キコちゃん「わたしは たいてい 7じに おきるよ。カナダへ いきたい！」 ビリモ「みんな はっぴょうかいの じゅんび ばっちり！」 みんな じゅんび ばっちり！
    The child is not in 6th grade.
- B* [objective] → キコちゃん「わたしは たいてい 7じに おきるよ。カナダへ いきたい！」 ビリモ「みんな はっぴょうかいの じゅんび ばっちり！」 みんな じゅんび ばっちり！
    Child is a 2nd grader

## L269 teacher.segments[7].subtitleEn  votes=2 OBJ
before: Kiko says, I usually get up at seven. I want to go to Canada! Birimo cheers, Everyone is ready for the Grade 6 show!
- A* [objective] → Kiko says, I usually get up at seven. I want to go to Canada! Birimo cheers, Everyone is ready for the big show!
    The child is not in Grade 6.
- B* [objective] → Kiko says, I usually get up at seven. I want to go to Canada! Birimo cheers, Everyone is ready for the big show!
    Child is a 2nd grader

## L269 teacher.segments[3].say  votes=2 OBJ
before: Museum. A big building full of old and famous things. Shh, quiet! Museum! びじゅつかん。
- A* [objective] → Museum. A big building full of famous paintings and art. Shh, quiet! Museum! びじゅつかん。
    'Old and famous things' describes はくぶつかん, but the gloss is びじゅつかん (art museum, for the France paintings line).
- B* [objective] → Museum. A big building full of famous paintings. Shh, quiet! Museum! びじゅつかん。
    Description is a general museum (はくぶつかん) but the gloss is びじゅつかん; match it to art

## L269 teacher.segments[3].subtitleJa  votes=2 OBJ
before: museum。ふるい ものや ゆうめいな ものが いっぱいの たてもの。しーっ、しずかに！ museum！ びじゅつかん。
- A* [objective] → museum。ゆうめいな えが いっぱいの たてもの。しーっ、しずかに！ museum！ びじゅつかん。
    Description must match びじゅつかん.
- B* [objective] → museum。ゆうめいな えが いっぱいの たてもの。しーっ、しずかに！ museum！ びじゅつかん。
    Same as say

## L269 teacher.segments[3].subtitleEn  votes=2 OBJ
before: Museum. A big building full of old and famous things. Shh, quiet! Museum!
- A* [objective] → Museum. A big building full of famous paintings and art. Shh, quiet! Museum!
    Match say.
- B* [objective] → Museum. A big building full of famous paintings. Shh, quiet! Museum!
    Match the say fix

## L270 teacherScript  votes=3 OBJ
before: Congratulations! ワールド9 さいごの レッスン！まずは スピード TPR。そのあと 小6前半 はっぴょうかい。じこしょうかい・1日・いきたい くに・なつの おもいで、ぜんぶ つかおう！つぎは ボスせんだよ。
- A* [objective] → Congratulations! ワールド9 さいごの レッスン！まずは スピード TPR。そのあと はっぴょうかい。じこしょうかい・1にち・いきたい くに・なつの おもいで、ぜんぶ つかおう！つぎは ボスせんだよ。
    Kanji 小6前半・日, and the child is not in 6th grade.
- B* [objective] → Congratulations! ワールド9 さいごの レッスン！まずは スピード TPR。そのあと はっぴょうかい。じこしょうかい・1にち・いきたい くに・なつの おもいで、ぜんぶ つかおう！つぎは ボスせんだよ。
    Kanji in teacherScript and the child is not in grade 6
- C* [objective] → Congratulations! ワールド9 さいごの レッスン！まずは スピード TPR。そのあと はっぴょうかい。じこしょうかい・1にち・いきたい くに・なつの おもいで、ぜんぶ つかおう！つぎは ボスせんだよ。
    Kanji (前半, 日) in teacherScript, and the grade-6 label is not our child's grade.

## L270 conversation.sceneJa  votes=2 OBJ
before: そらのたいりくの てっぺんで 6ねんせいぜんはん はっぴょうかい
- A* [objective] → そらのたいりくの てっぺんで はっぴょうかい
    The child is a 2nd grader; '6ねんせい' is only the curriculum label.
- B* [objective] → そらのたいりくの てっぺんで はっぴょうかい
    Child is a 2nd grader; also hard word ぜんはん

## L270 conversation.lines[0].en  votes=3 OBJ
before: Welcome to the Grade 6 show!
- A* [objective] → Welcome to the big show!
    Objective: the child is a 2nd grader, not Grade 6 (the role-play already says 'the big show').
- B* [objective] → Welcome to the big show!
    Learning-item line, but objective error: child is a 2nd grader
- C* [objective] → Welcome to the big show!
    Child-facing line says Grade 6; our child is a 2nd grader. Also .ja 6ねんせい はっぴょうかいへ -> はっぴょうかいへ, and sceneJa 6ねんせいぜんはん.

## L270 conversation.lines[0].ja  votes=2 OBJ
before: 6ねんせい はっぴょうかいへ ようこそ！
- A* [objective] → はっぴょうかいへ ようこそ！
    The child is not in 6th grade.
- B* [objective] → はっぴょうかいへ ようこそ！
    Child is a 2nd grader

## L270 teacher.segments[0].say  votes=3 OBJ
before: Congratulations, everyone! The last lesson of World 9! Welcome to the Grade 6 show! そらの大陸の てっぺんで はっぴょうかい だよ！
- A* [objective] → Congratulations, everyone! The last lesson of World 9! Welcome to the big show! そらのたいりくの てっぺんで はっぴょうかい だよ！
    Wrong grade for our child, and kanji 大陸 in voiced Japanese.
- B* [objective] → Congratulations, everyone! The last lesson of World 9! Welcome to the big show! そらのたいりくの てっぺんで はっぴょうかい だよ！
    Child is a 2nd grader; kanji 大陸 in say
- C* [objective] → Congratulations, everyone! The last lesson of World 9! Welcome to the big show! そらの たいりくの てっぺんで はっぴょうかい だよ！
    Grade 6 is wrong for our 2nd-grade child, and 大陸 is kanji in voiced text. Update subtitles (6ねんせい はっぴょうかい -> はっぴょうかい) to match.

## L270 teacher.segments[0].subtitleJa  votes=2 OBJ
before: みなさん、おめでとう！ ワールド9 さいごの レッスン！ 6ねんせい はっぴょうかいへ ようこそ！ そらのたいりくの てっぺんで はっぴょうかい だよ！
- A* [objective] → みなさん、おめでとう！ ワールド9 さいごの レッスン！ はっぴょうかいへ ようこそ！ そらのたいりくの てっぺんで はっぴょうかい だよ！
    The child is not in 6th grade.
- B* [objective] → みなさん、おめでとう！ ワールド9 さいごの レッスン！ はっぴょうかいへ ようこそ！ そらのたいりくの てっぺんで はっぴょうかい だよ！
    Child is a 2nd grader

## L270 teacher.segments[0].subtitleEn  votes=2 OBJ
before: Congratulations, everyone! The last lesson of World 9! Welcome to the Grade 6 show!
- A* [objective] → Congratulations, everyone! The last lesson of World 9! Welcome to the big show!
    The child is not in Grade 6.
- B* [objective] → Congratulations, everyone! The last lesson of World 9! Welcome to the big show!
    Child is a 2nd grader

## L270 teacher.segments[1].say  votes=3 OBJ
before: Today's goal. Use all of World 9 in one show! とくいな こと、1日、いきたい ところ、なつの おもいで。ぜんぶ つなげよう！
- A* [objective] → Today's goal. Use all of World 9 in one show! とくいな こと、1にち、いきたい ところ、なつの おもいで。ぜんぶ つなげよう！
    Kanji 日 (TTS may read ついたち).
- B* [objective] → Today's goal. Use all of World 9 in one show! とくいな こと、1にち、いきたい ところ、なつの おもいで。ぜんぶ つなげよう！
    Kanji in say; TTS may read ついたち
- C* [tts] → Today's goal. Use all of World 9 in one show! とくいな こと、1にち、いきたい ところ、なつの おもいで。ぜんぶ つなげよう！
    1日 may be read ついたち by TTS, and it is kanji; subtitleJa uses 1にち.

## L270 teacher.segments[5].say  votes=3 OBJ
before: Grade. Your year at school. You're in sixth grade! Grade! がくねん。
- A* [objective] → Grade. Your year at school. You're in second grade! Grade! がくねん。
    Lessons 201-400 are taken by 2nd graders; telling them 'You're in sixth grade' is wrong.
- B* [objective] → Grade. Your year at school. Grade! がくねん。
    Tells our 2nd grader they are in sixth grade
- C* [objective] → Grade. Your year at school. You're in second grade! Grade! がくねん。
    Our child (L201-400) is a 2nd grader, not 6th; update subtitleEn and subtitleJa (いまは 6ねんせい -> いまは 2ねんせい) too.

## L270 teacher.segments[5].subtitleJa  votes=2 OBJ
before: grade。がっこうの がくねん。いまは 6ねんせい！ grade！ がくねん。
- A* [objective] → grade。がっこうの がくねん。いまは 2ねんせい！ grade！ がくねん。
    The child is a 2nd grader.
- B* [objective] → grade。がっこうの がくねん。grade！ がくねん。
    Child is a 2nd grader

## L270 teacher.segments[5].subtitleEn  votes=2 OBJ
before: Grade. Your year at school. You're in sixth grade! Grade!
- A* [objective] → Grade. Your year at school. You're in second grade! Grade!
    The child is a 2nd grader.
- B* [objective] → Grade. Your year at school. Grade!
    Child is a 2nd grader

## L270 teacher.segments[7].say  votes=3 OBJ
before: Haru is next. I went to the sea with my family. It was fun. I saw a starfish! Then Riko. I usually get up at six thirty. I always eat lunch with my friends. なつの おもいでと 1日の おはなし だね。
- A* [objective] → Haru is next. I went to the sea with my family. It was fun. I saw a starfish! Then Riko. I usually get up at six thirty. I always eat lunch with my friends. なつの おもいでと 1にちの おはなし だね。
    Kanji 日 in voiced Japanese.
- B* [objective] → Haru is next. I went to the sea with my family. It was fun. I saw a starfish! Then Riko. I usually get up at six thirty. I always eat lunch with my friends. なつの おもいでと 1にちの おはなし だね。
    Kanji in say; TTS may read ついたち
- C* [tts] → Haru is next. I went to the sea with my family. It was fun. I saw a starfish! Then Riko. I usually get up at six thirty. I always eat lunch with my friends. なつの おもいでと 1にちの おはなし だね。
    1日 may be read ついたち by TTS, and it is kanji; subtitleJa uses 1にち.

## L270 teacher.segments[8].subtitleJa  votes=2 OBJ
before: ポイント。まいにちの ことは I usually。きょねんの なつの ことは I went と It was。いつもの ことと すぎた ことを つかいわけよう。
- A* [objective] → ポイント。まいにちの ことは I usually。この なつの ことは I went と It was。いつもの ことと すぎた ことを つかいわけよう。
    The world is set right after summer vacation (2nd term); 'last summer' here means the summer just over, not きょねん (last year).
- B* [objective] → ポイント。まいにちの ことは I usually。なつやすみの ことは I went と It was。いつもの ことと すぎた ことを つかいわけよう。
    きょねん is wrong: the summer just ended (2nd term started in L258)

## L270 teacher.segments[17].subtitleJa  votes=2 OBJ
before: さいごの クイズ！ ハルくんが きょねんの なつの おはなしを するよ。A「I go to the sea. It is fun.」 B「I went to the sea. It was fun.」 どっちかな？
- A* [objective] → さいごの クイズ！ ハルくんが この なつの おはなしを するよ。A「I go to the sea. It is fun.」 B「I went to the sea. It was fun.」 どっちかな？
    Haru's summer is the vacation that just ended, not last year's.
- B* [objective] → さいごの クイズ！ ハルくんが なつやすみの おはなしを するよ。A「I go to the sea. It is fun.」 B「I went to the sea. It was fun.」 どっちかな？
    きょねん is wrong: the summer just ended

## L246 conversation.rolePlay.turns[1].answers[0].reply.en  votes=2
before: Me too! I'm so sleepy!
- A [consistency] → Oh! Kiko is sleepy in the morning, too!
    Birimo gets up at five and loves the morning sky (he just said so); Kiko is the sleepy one. Him saying he is so sleepy contradicts that.
- B [consistency] → Oh no! Let's stretch and wake up!
    The partner is Birimo, who gets up at five and loves the morning sky; saying he is always very sleepy contradicts his line.

## L246 conversation.rolePlay.turns[1].answers[0].reply.ja  votes=2
before: ぼくも！ すごく ねむい！
- A [consistency] → キコも あさは ねむいって！
    Matches the EN fix: Birimo isn't sleepy in the morning.
- B [consistency] → あらら！ のびを して めを さまそう！
    Match the en fix.

## L251 conversation.rolePlay.turns[4].answers[0].reply.ja  votes=2
before: はい、きっぷです！
- A [ja] → はい、チケットです！
    A plane ticket at the airport is a チケット, not a train-style きっぷ. This also matches the vocab ticket = チケット.
- B [consistency] → はい、チケットです！
    Plane ticket is チケット (vocab 'ticket' = チケット in L255); きっぷ suggests a train ticket.

## L255 conversation.rolePlay.turns[4].partner.ja  votes=2
before: いいね！ きっぷを 1まい ください！
- A [consistency] → いいね！ チケットを 1まい ください！
    This lesson's vocab and model dialog use チケット for ticket; きっぷ is inconsistent and sounds like a train ticket.
- B [consistency] → いいね！ チケットを 1まい ください！
    This lesson's vocab and dialog translate ticket as チケット (lines[3], segment[3]); keep the same word.

## L255 conversation.rolePlay.turns[4].answers[1].ja  votes=2
before: きっぷです！ たのしんで きてね！
- A [consistency] → チケットです！ たのしんで きてね！
    Same as above: ticket = チケット in this lesson.
- B [consistency] → チケットです！ たのしんで きてね！
    en says 'ticket'; vocab ticket = チケット in this lesson.

## L255 conversation.rolePlay.turns[1].answers[1].en  votes=2
before: Let's go to Africa! You can see lions there.
- A [kid] → Let's go to Kenya! You can see lions there.
    In a 'suggest a country' lesson, offering Africa as if it were a country repeats a common stereotype; name a real country.
- B [objective] → Let's go to Kenya! You can see lions there.
    The task is to suggest a country; Africa is a continent (this world itself teaches 'continent'), which models a fact error.

## L255 conversation.rolePlay.turns[1].answers[1].ja  votes=2
before: アフリカに いきましょう！ そこでは ライオンが みられます。
- A [kid] → ケニアに いきましょう！ そこでは ライオンが みられます。
    Matches the EN fix (Africa is a continent, not a country).
- B [objective] → ケニアに いきましょう！ そこでは ライオンが みられます。
    Match the en fix.

## L262 teacher.segments[19].subtitleJa  votes=2
before: こたえは A！「かきごおりを たべたよ。」 もう おわった ことだから ate。スイートな せいかい！ もう たべた から ate だね。
- A [ja] → こたえは A！「かきごおりを たべたよ。」 もう おわった ことだから ate。よく できました！ もう たべた から ate だね。
    'スイートな せいかい' is a literal translation of the 'Sweet job!' pun and makes no sense to a Japanese 1st/2nd grader.
- B [ja] → こたえは A！「かきごおりを たべたよ。」 もう おわった ことだから ate。すてきな せいかい！ もう たべた から ate だね。
    「スイートな せいかい」 is translationese a 1st/2nd grader won't understand

## L264 conversation.rolePlay.turns[2].answers[0].reply.ja  votes=2
before: ぼくじょうで うしと あそんだよ！
- A [consistency] → のうじょうで うしと あそんだよ！
    The same line (farm) is のうじょう in conversation.lines[3] and in the segments; keep one word.
- B [consistency] → のうじょうで うしと あそんだよ！
    'farm' is のうじょう in lines[3] and segments; keep one translation

## L268 teacher.segments[10].subtitleJa  votes=2
before: car、fork、her、bird、nurse。かのじょの ことりが くるまで かんごしさんの ところへ！ あなたの ばん。car、fork、her、bird、nurse。
- A [ja] → car、fork、her、bird、nurse。あの この ことりが くるまで かんごしさんの ところへ！ あなたの ばん。car、fork、her、bird、nurse。
    'かのじょの' is translationese (and also means 'girlfriend'); a Japanese teacher would not say it to a 1st/2nd grader.
- B [ja] → car、fork、her、bird、nurse。おんなの この ことりが くるまで かんごしさんの ところへ！ あなたの ばん。car、fork、her、bird、nurse。
    「かのじょの」 is stiff translationese for a 7-year-old

## L243 conversation.rolePlay.turns[1].partner.en  votes=1 OBJ
before: My birthday is June second. When is your birthday?
- B* [consistency] → My birthday is March third. When is your birthday?
    The partner is Kiko, but June 2nd is Riko's birthday in this same lesson's dialog (lines[2]); two characters sharing the date reads as a mix-up.

## L243 conversation.rolePlay.turns[1].partner.ja  votes=1 OBJ
before: わたしの たんじょうびは 6がつ ふつか。きみの たんじょうびは いつ？
- B* [consistency] → わたしの たんじょうびは 3がつ みっか。きみの たんじょうびは いつ？
    Match the en fix: Kiko's birthday should not duplicate Riko's June 2nd.

## L259 tpr[2].en  votes=1 OBJ
before: Change gear.
- A* [en] → Shift gears.
    'Change gear' is British usage; American English says 'Shift gears.' (segments 11-13 would follow; 'gears' still keeps the ear sound).

## L262 teacher.segments[9].say  votes=1 OBJ
before: Sound review! E R, I R, U R. Three spellings, one sound, er! Lips small and relaxed. ぜんぶ アー だよ。
- B* [consistency] → Sound review! E R, I R, U R. Three spellings, one sound, er! Lips small and relaxed. ぜんぶ ア～ だよ。
    er/ir/ur is 「ア～」 in tipJa, quiz 解説 and L264/L268; 「アー」 is used for ar, so this blurs the ar/ur contrast

## L262 teacher.segments[9].subtitleJa  votes=1 OBJ
before: おとの ふりかえり！ er、ir、ur。つづりは 3つ、おとは 1つ。「アー」！ くちは ちいさく、ちからを ぬいて。ぜんぶ「アー」だよ。
- B* [consistency] → おとの ふりかえり！ er、ir、ur。つづりは 3つ、おとは 1つ。「ア～」！ くちは ちいさく、ちからを ぬいて。ぜんぶ「ア～」だよ。
    Same as say: er/ir/ur should be 「ア～」, not ar's 「アー」

## L264 teacher.segments[17].subtitleEn  votes=1 OBJ
before: Your turn! On Sunday, I played... / I watched... It doesn't have to be true. You can make it up!
- B* [objective] → Your turn! On Sunday, I played... Or I watched... It doesn't have to be true. You can make it up!
    subtitleEn does not match say ('Or I watched...'); slash shown to child

## L265 teacher.segments[4].subtitleJa  votes=1 OBJ
before: picture。そらに しかくを かいて。カシャ！ picture！ え。
- B* [objective] → picture。そらに しかくを かいて。picture！ え。
    Match the say fix: camera sound contradicts picture = え

## L265 teacher.segments[4].subtitleEn  votes=1 OBJ
before: Picture. Draw a square in the air. Click! Picture!
- B* [objective] → Picture. Draw a square in the air. Picture!
    Match the say fix

## L267 teacher.segments[9].say  votes=1 OBJ
before: Sound review! E R says er, like summer. A I R says air. E A R says ear. er は アー、air は エア、ear は イア。
- B* [consistency] → Sound review! E R says er, like summer. A I R says air. E A R says ear. er は ア～、air は エア、ear は イア。
    er is 「ア～」 in L264/L268/L270 and quiz 解説; 「アー」 is ar

## L267 teacher.segments[9].subtitleJa  votes=1 OBJ
before: おとの ふりかえり！ er は summer の「アー」。air は「エア」。ear は「イア」。er は「アー」、air は「エア」、ear は「イア」。
- B* [consistency] → おとの ふりかえり！ er は summer の「ア～」。air は「エア」。ear は「イア」。er は「ア～」、air は「エア」、ear は「イア」。
    Same as say

## L245 conversation.rolePlay.turns[2].answers[1].reply.en  votes=1
before: Ha ha! No! I'm good at running!
- A [kid] → Ha ha! Good guess! I'm good at running!
    Laughing and then 'No!' at the child's guess feels harsh. A gentle 'Good guess!' keeps it warm.

## L245 conversation.rolePlay.turns[2].answers[1].reply.ja  votes=1
before: あはは！ ちがうよ！ はしるのが とくいなんだ！
- A [kid] → あはは！ おしい！ はしるのが とくいなんだ！
    Matches the EN softening.

## L246 teacher.segments[18].say  votes=1
before: Quiz time! Birimo gets up at five. A, I get up in five. Or B, I get up at five. どっちかな？
- A [quiz] → Quiz time! Birimo gets up at five. A, I get up on five. Or B, I get up at five. どっちかな？
    'I get up in five' is correct casual English (meaning in five minutes), so the wrong choice isn't clearly wrong. 'On five' is clearly wrong.

## L246 teacher.segments[18].subtitleJa  votes=1
before: クイズ！ ビリモは 5じに おきる。A「I get up in five.」 B「I get up at five.」 どっちかな？
- A [quiz] → クイズ！ ビリモは 5じに おきる。A「I get up on five.」 B「I get up at five.」 どっちかな？
    Matches the fix to the say line.

## L246 teacher.segments[18].subtitleEn  votes=1
before: Quiz time! Birimo gets up at five. A, I get up in five. Or B, I get up at five.
- A [quiz] → Quiz time! Birimo gets up at five. A, I get up on five. Or B, I get up at five.
    Matches the fix to the say line.

## L246 teacher.segments[12].say  votes=1
before: Ride a horse. Giddy up! Now, use a fork. Poke, poke! パカパカ！
- C [tts] → Ride a horse. Giddy up! パカパカ！ Now, use a fork. Poke, poke!
    Awkward join: the horse sound パカパカ comes right after the fork action, so the listener links it to the wrong action. Move it next to the horse. Subtitles would follow.

## L247 teacher.segments[12].say  votes=1
before: Uh-oh, thunder! Hide from the storm. Crouch down! Now, point north. Up, up! あたまを かかえて、しゃがんで！
- C [tts] → Uh-oh, thunder! Hide from the storm. Crouch down! あたまを かかえて、しゃがんで！ Now, point north. Up, up!
    Awkward join: 'cover your head and crouch' is said after 'point north, up, up', so the child hears crouch while pointing up. Move it next to the storm action.

## L248 teacher.segments[8].say  votes=1
before: Here's the point. Always means every time. Sometimes means some days. Put it right after I. I always... I sometimes... I の あとに おくよ。
- B [level] → Here's the point. Always means every time. Sometimes means some days. Never means not one time. Put it right after I. I always... I sometimes... I の あとに おくよ。
    'never' is a target expression (I never forget my homework) but is never explained or listed in vocab; add one short explanation (subtitles to match: ネバーは「いちども ない」).

## L248 conversation.lines[3].ja  votes=1
before: しゅくだいは ぜったい わすれないわよね？
- B [ja] → しゅくだいは ぜったい わすれないよね？
    '〜わよね' is stiff/old-fashioned for Ms. Emma; segment[7] subtitle already renders this line as 'わすれないよね？'.

## L248 teacher.segments[7].say  votes=1
before: Kiko says, I sometimes read books in the library after lunch. I ask, And you never forget your homework, right? Birimo laughs. Ha ha! I sometimes forget it! ビリモ、こら！
- B [kid] → Kiko says, I sometimes read books in the library after lunch. I ask, And you never forget your homework, right? Birimo laughs. Ha ha! I sometimes forget it! ビリモったら！
    'こら！' is a scolding interjection; Ms. Emma is warm and calm. 'ビリモったら！' keeps the playful tease (subtitleJa to match).

## L248 teacher.segments[11].say  votes=1
before: Let's move! Pop the popcorn. Pop, pop, pop! Now, say good morning. Big smile! てを パッと ひらいて！
- C [tts] → Let's move! Pop the popcorn. Pop, pop, pop! てを パッと ひらいて！ Now, say good morning. Big smile!
    Awkward join: 'open your hands' (the popcorn action) is said after the good-morning command. Move it next to popcorn.

## L250 conversation.aiTask.examples  votes=1
before: I usually eat lunch in our classroom.
- A [en] → I usually eat lunch in my classroom.
    'I ... our classroom' is an awkward mix; the role-play answer already says 'in my classroom'.

## L250 teacher.segments[18].say  votes=1
before: Quiz time! Which sound is in park? A, "ar," like car. Or B, "or," like corn. どっちかな？
- C [tts] → Quiz time! Which sound is in park? A, "ar," like car. B, "or," like corn. どっちかな？
    Read aloud as 'Or B, or, like corn', the word 'or' is heard twice in a row and the choice is confusing. Drop the joining 'Or'.

## L251 conversation.rolePlay.turns[1].answers[1].reply.en  votes=1
before: Australia! Koalas are so cute!
- A [en] → Australia! I want to see koalas!
    The next partner line opens with 'Koalas are so cute!' too, so Kiko says the same sentence twice in a row.

## L251 conversation.rolePlay.turns[1].answers[1].reply.ja  votes=1
before: オーストラリア！ コアラ、かわいいよね！
- A [en] → オーストラリア！ コアラが みたいの！
    Matches the EN fix (avoid repeating the next line).

## L252 teacher.segments[10].say  votes=1
before: Blend it. b, ir, d, bird! g, ir, l, girl! first は いちばん。Your turn. Bird, girl, shirt, first.
- C [tts] → Blend it. b, er, d, bird! g, er, l, girl! first は いちばん。Your turn. Bird, girl, shirt, first.
    On its own, 'ir' is likely voiced as 'ear' or 'I R' rather than the /ɜːr/ sound. Writing it as 'er' in say gives the right sound (the lesson says ir sounds like er). The subtitle can keep ir.

## L253 teacher.segments[9].say  votes=1
before: Sound time! U R says er, too. Er, ir, ur, all the same! Turn. Nurse. Purple. Hurt. くちを ちいさく ア～。
- C [tts] → Sound time! U R says er, too. E R, I R, U R, all the same! Turn. Nurse. Purple. Hurt. くちを ちいさく ア～。
    On their own, 'ir' and 'ur' are likely misread ('ur' as 'your' or 'you are'). Use the letter names, as other lessons do.

## L253 teacher.segments[10].say  votes=1
before: Blend it. t, ur, n, turn! pur, ple, purple! A purple nurse? Funny! nurse は かんごしさん。Your turn. Turn, nurse, purple, hurt.
- C [tts] → Blend it. t, er, n, turn! pur, ple, purple! A purple nurse? Funny! nurse は かんごしさん。Your turn. Turn, nurse, purple, hurt.
    On its own, 'ur' is likely voiced as 'your' or 'you are'. Write it as 'er' (the same sound) in say. The subtitle keeps ur.

## L254 teacher.segments[10].say  votes=1
before: Listen. Her, sir, fur. They rhyme! b, ur, s, t, burst. Pop! burst は はじける。Your turn. Her, sir, fur, burst.
- C [tts] → Listen. Her, sir, fur. They rhyme! b, er, s, t, burst. Pop! burst は はじける。Your turn. Her, sir, fur, burst.
    On its own, 'ur' is likely voiced as 'your' or 'you are'. Write it as 'er' (the same sound) in say.

## L254 teacher.segments[20].say  votes=1
before: What a show! You can say "It's a beautiful country" and "Canada is famous for maple syrup." er, ir, ur も よめたね。Next, talk with Kiko! このあと キコちゃんと おはなし してみてね。Bye for now!
- C [tts] → What a show! You can say "It's a beautiful country" and "Canada is famous for maple syrup." E R, I R, U R も よめたね。Next, talk with Kiko! このあと キコちゃんと おはなし してみてね。Bye for now!
    'er, ir, ur' inside Japanese is likely voiced as a filler 'えー' or as garbled words. Letter names read reliably.

## L255 teacher.segments[20].say  votes=1
before: You're a star agent! You can ask "Where do you want to go?" Then suggest with "Let's go to" and "You can." er, ir, ur も ばっちり。Next, talk with Kiko! このあと キコちゃんと おはなし してみてね。Have a nice trip!
- C [tts] → You're a star agent! You can ask "Where do you want to go?" Then suggest with "Let's go to" and "You can." E R, I R, U R も ばっちり。Next, talk with Kiko! このあと キコちゃんと おはなし してみてね。Have a nice trip!
    'er, ir, ur' inside Japanese is likely voiced as a filler or garbled. Letter names read reliably.

## L256 conversation.rolePlay.turns[2].answers[0].ja  votes=1
before: うん！ わたしも なつまつりに いったよ。
- A [kid] → うん！ なつまつりに いったよ。おなじだね！
    The child's answer forces a girl's 'わたし'; boys pick this too. Keep the 'too' feeling without a gendered pronoun.

## L257 teacher.segments[2].say  votes=1
before: Was. "Is" is now. "Was" is before. Point behind you! was は 〜だった。Was!
- C [tts] → Was. "Is" is now. "Was" is before. Point behind you! was は だった。Was!
    TTS may read the wave dash 〜 aloud (e.g. as から); drop the symbol in voiced text.

## L257 teacher.segments[10].say  votes=1
before: Clap the parts. Air, port, airport! Fair, y, fairy! Hair, cut, haircut! A fairy at the airport? Cute! Your turn. Stairs, airport, fairy, haircut.
- C [tts] → Clap the parts. Air, port, airport! Fair, ee, fairy! Hair, cut, haircut! A fairy at the airport? Cute! Your turn. Stairs, airport, fairy, haircut.
    TTS reads the lone letter "y" as "why", which teaches the wrong sound for the end of fairy; say is audio only, so spell the sound.

## L258 teacher.segments[8].say  votes=1
before: Here's the point. "How was your summer?" asks about feelings. Answer, It was great! Then ask more. Did you go anywhere? どこにも いかなくても It was fun. で いいよ。
- C [tts] → Here's the point. "How was your summer?" asks about feelings. Answer, It was great! Then ask more. Did you go anywhere? どこにも いかなくても It was fun で いいよ。
    The period after "fun." makes TTS stop fully and then read a dangling "で"; remove it so the line joins smoothly.

## L259 teacher.segments[18].say  votes=1
before: Quiz time! Haru flew in the sky. How did he go? A, I went there by plane. Or B, I went there with plane. どっちかな？
- B [level] → Quiz time! Haru went to Okinawa. What does he say? A, I went there by plane. Or B, I went there with plane. どっちかな？
    'flew' is an untaught irregular past and 'How did he go?' does not fit first-person choices

## L259 teacher.segments[18].subtitleEn  votes=1
before: Quiz time! Haru flew in the sky. How did he go? A, I went there by plane. Or B, I went there with plane.
- B [level] → Quiz time! Haru went to Okinawa. What does he say? A, I went there by plane. Or B, I went there with plane.
    Match the say fix

## L259 teacher.segments[8].say  votes=1
before: Here's the point. With tells who. With my family. By tells how. By plane, by train, by car. with は 〜と いっしょに、by は 〜で。
- C [tts] → Here's the point. With tells who. With my family. By tells how. By plane, by train, by car. with は だれと いっしょに、by は なにで。
    Wave dashes 〜 in voiced text may be read aloud by TTS; rephrase without symbols (matches "With tells who / By tells how").

## L262 teacher.segments[4].say  votes=1
before: Sweet. Like candy. Make a happy face. Mmm, sweet!
- B [level] → Sweet. Like candy. Make a happy face. Mmm, sweet! あまい。
    Voiced vocab intro gives no Japanese meaning (all other vocab segments do); audio-only child misses it

## L263 conversation.rolePlay.turns[0].answers[1].ja  votes=1
before: わたしも はなびを たのしんだよ。
- A [kid] → はなびを たのしんだよ。おなじだね！
    The child's answer forces a girl's 'わたし'; boys pick this too. Keep the 'too' feeling without a gendered pronoun.

## L264 teacher.segments[5].say  votes=1
before: Movie. A story on a big screen. Popcorn, please! Movie!
- B [level] → Movie. A story on a big screen. Popcorn, please! Movie! えいが。
    Voiced vocab intro gives no Japanese meaning

## L266 teacher.segments[0].say  votes=1
before: Shh, welcome to the sky library. So many books, floating in the clouds! Today we're writing memory speeches. としょかんでは しずかに ね。
- A [level] → Shh, welcome to the sky library. So many books, floating in the clouds! Today we're making memory speeches. としょかんでは しずかに ね。
    Our 2nd graders do not write in English; the lesson is spoken (the Japanese already says つくる).

## L266 teacher.segments[0].subtitleEn  votes=1
before: Shh, welcome to the sky library. So many books, floating in the clouds! Today we're writing memory speeches.
- A [level] → Shh, welcome to the sky library. So many books, floating in the clouds! Today we're making memory speeches.
    Match say: the speech is made orally, not written.

## L266 teacher.segments[20].say  votes=1
before: Great writing! You can start a speech and use "First" and "Then." starfish も thirsty も よめたね。Next, talk with Riko! このあと リコちゃんと おはなし してみてね。Bye for now!
- A [level] → Great work! You can start a speech and use "First" and "Then." starfish も thirsty も よめたね。Next, talk with Riko! このあと リコちゃんと おはなし してみてね。Bye for now!
    The child did no writing; praise the spoken speech.

## L266 teacher.segments[20].subtitleEn  votes=1
before: Great writing! You can start a speech and use "First" and "Then." Next, talk with Riko! Bye for now!
- A [level] → Great work! You can start a speech and use "First" and "Then." Next, talk with Riko! Bye for now!
    Match say.

## L266 teacher.segments[3].say  votes=1
before: Wonderful. Very, very good! Sparkle your fingers. Wonderful!
- B [level] → Wonderful. Very, very good! Sparkle your fingers. Wonderful! すばらしい。
    Voiced vocab intro gives no Japanese meaning

## L266 teacher.segments[9].say  votes=1
before: Sound review! Long words, cut in two. Star, fish. Short, cut. Sun, burn. Thirs, ty. 2つに わけて よもう。r の ある ところを さがしてね！
- C [tts] → Sound review! Long words, cut in two. Star, fish. Short, cut. Sun, burn. Thirs, tee. 2つに わけて よもう。r の ある ところを さがしてね！
    TTS will spell "ty" as letters (tee-why) or say "tie"; say is audio only, so write the sound.

## L267 teacher.segments[8].say  votes=1
before: Here's the point. Ask, Who went to the zoo? Short answer, Riko did! Long answer, Riko went to the zoo. みじかく いうなら ～ did だよ。
- C [tts] → Here's the point. Ask, Who went to the zoo? Short answer, Riko did! Long answer, Riko went to the zoo. みじかく いうなら Riko did だよ。
    The symbol ～ in voiced text may be read aloud by TTS (から/なみ); use the example name instead.

## L268 teacher.segments[4].say  votes=1
before: Audience. The people who watch and listen. Wave to the audience! Audience!
- B [level] → Audience. The people who watch and listen. Wave to the audience! Audience! みている ひと。
    New, hard word with no Japanese meaning in the voiced line

## L268 teacher.segments[11].say  votes=1
before: Let's rehearse! Speak loudly. Hello, everyone! Now, speak slowly. Hel... lo... ev... ery... one. カメさんの はやさで。
- C [tts] → Let's rehearse! Speak loudly. Hello, everyone! Now, speak slowly. Hellooo... everyyy... one. カメさんの はやさで。
    TTS cannot voice fragments like "ev" / "ery" naturally (may spell letters); write the slow version as stretched words instead.

## L269 teacher.segments[4].say  votes=1
before: Painting. A picture made with paint and a brush. Swish, swish! Painting!
- B [level] → Painting. A picture made with paint and a brush. Swish, swish! Painting! かいが。
    Voiced vocab intro gives no Japanese meaning

## L270 conversation.rolePlay.closing.en  votes=1
before: What a great show! I'm so proud of you!
- A [en] → What a great show! You did it!
    The partner is Riko, a classmate; 'I'm so proud of you' sounds like a parent or teacher, not a peer.

## L270 conversation.rolePlay.closing.ja  votes=1
before: すばらしい はっぴょうかい！ とても ほこらしいよ！
- A [ja] → すばらしい はっぴょうかい！ よく がんばったね！
    'ほこらしいよ' is stiff translationese a child would not say to a friend.

## L270 teacher.segments[3].say  votes=1
before: Show. A big event. Everyone watches you shine! Show!
- B [level] → Show. A big event. Everyone watches you shine! Show! はっぴょうかい。
    Voiced vocab intro gives no Japanese meaning

## L270 teacher.segments[8].say  votes=1
before: Here's the point. For every day, say "I usually." For last summer, say "I went" and "It was." いつもの ことと すぎた ことを つかいわけよう。
- B [objective] → Here's the point. For every day, say "I usually." For summer vacation, say "I went" and "It was." いつもの ことと すぎた ことを つかいわけよう。
    World is set right after this summer's vacation (2nd term); 'last summer' reads as a year ago

## L270 teacher.segments[8].subtitleEn  votes=1
before: Here's the point. For every day, say "I usually." For last summer, say "I went" and "It was."
- B [objective] → Here's the point. For every day, say "I usually." For summer vacation, say "I went" and "It was."
    Match the say fix

## L270 teacher.segments[17].say  votes=1
before: Final quiz! Haru talks about last summer. A, I go to the sea. It is fun. B, I went to the sea. It was fun. どっちかな？
- B [objective] → Final quiz! Haru talks about his summer vacation. A, I go to the sea. It is fun. B, I went to the sea. It was fun. どっちかな？
    Same: the summer just ended

## L270 teacher.segments[17].subtitleEn  votes=1
before: Final quiz! Haru talks about last summer. A, I go to the sea. It is fun. B, I went to the sea. It was fun.
- B [objective] → Final quiz! Haru talks about his summer vacation. A, I go to the sea. It is fun. B, I went to the sea. It was fun.
    Match the say fix
