# world 08: 指摘 171（欄 110・2人 いじょう 42・objective 45）

## L211 teacherScript  votes=3 OBJ
before: ワールド8 スタート！たびだちの道で みちあんないを しよう。「Where is the station?」で ばしょを たずねるよ。こまったら Excuse me. から はじめよう。
- A* [objective] → ワールド8 スタート！たびだちのみちで みちあんないを しよう。「Where is the station?」で ばしょを たずねるよ。こまったら Excuse me. から はじめよう。
    Kanji 道 in teacherScript; the subtitles already write たびだちのみち.
- B* [objective] → ワールド8 スタート！たびだちのみちで みちあんないを しよう。「Where is the station?」で ばしょを たずねるよ。こまったら Excuse me. から はじめよう。
    Kanji 道 in teacherScript; must be kana-only (subtitles already use たびだちのみち).
- C* [objective] → ワールド8 スタート！たびだちのみちで みちあんないを しよう。「Where is the station?」で ばしょを たずねるよ。こまったら Excuse me. から はじめよう。
    Kanji 道 in teacherScript (must be kanji-free)

## L211 teacher.segments[0].say  votes=2 OBJ
before: Hello, explorers! Welcome to World 8, the Road of Journeys! Where does this long road go? Let's walk it together! ワールド8、たびだちの道へ ようこそ！
- A [tts] → Hello, explorers! Welcome to World 8, the Road of Journeys! Where does this long road go? Let's walk it together! ワールド8、たびだちの みちへ ようこそ！
    Kanji 道 in voiced line could be read どう; subtitle uses みち.
- C* [tts] → Hello, explorers! Welcome to World 8, the Road of Journeys! Where does this long road go? Let's walk it together! ワールド8、たびだちの みちへ ようこそ！
    Kanji 道 in voiced line (TTS may read どう); subtitle already uses みち

## L213 teacher.segments[8].say  votes=2 OBJ
before: Here's the point. On your right means on the right side as you walk. You can also say, You can see it on your right. your は あるく ひとから みた みぎ だよ。
- B* [objective] → Here's the point. On your right means on the right side as you walk. You can also say, You can see it on your right. your right は あるく ひとから みた みぎ だよ。
    Explanation says 'your' means 'right'; it is 'your right' that means the walker's right. Misleading for a 6-year-old.
- C [ja] → Here's the point. On your right means on the right side as you walk. You can also say, You can see it on your right. on your right は あるく ひとから みた みぎ だよ。
    'your は ... みぎ' sounds like 'your' means right; the phrase on your right is what means the walker's right

## L215 teacherScript  votes=3 OBJ
before: まとめの 日！たびびとを たすけよう。Where is ～? に Go straight. Turn left. It's on your right. を つなげて こたえるよ。
- A* [objective] → まとめの ひ！たびびとを たすけよう。Where is ～? に Go straight. Turn left. It's on your right. を つなげて こたえるよ。
    Kanji 日 in teacherScript.
- B* [objective] → まとめの ひ！たびびとを たすけよう。Where is ～? に Go straight. Turn left. It's on your right. を つなげて こたえるよ。
    Kanji 日 in teacherScript; must be kana-only.
- C* [objective] → まとめの ひ！たびびとを たすけよう。Where is ～? に Go straight. Turn left. It's on your right. を つなげて こたえるよ。
    Kanji 日 in teacherScript

## L216 teacher.segments[10].say  votes=3 OBJ
before: Blend it. h, ou, se, house! m, ou, se, mouse! A mouse in my house! Eek! ねずみが いる！ Your turn. Out, house, mouse, cloud!
- A* [objective] → Blend it. h, ou, s, house! m, ou, s, mouse! A mouse in my house! Eek! ねずみが いる！ Your turn. Out, house, mouse, cloud!
    House/mouse end in one /s/ sound; a US teacher blends h-ow-s, and TTS may read 'se' as 'see' or 'S E'.
- B [level] → Blend it. h, ou, s, house! m, ou, s, mouse! A mouse in my house! Eek! ねずみが いる！ Your turn. Out, house, mouse, cloud!
    Blending unit 'se' suggests a 'セ' sound (and TTS may read it so); the final sound is just /s/ with silent e. Use 's' as in other blends.
- C [tts] → Blend it. h, ow, s, house! m, ow, s, mouse! A mouse in my house! Eek! ねずみが いる！ Your turn. Out, house, mouse, cloud!
    TTS will read 'se' as 'see/say' and 'ou' as 'oh-you', so the blend is not heard; voice the sounds (ow, s); subtitle can keep h・ou・se

## L218 conversation.rolePlay.turns[1].answers[0].reply.en  votes=2 OBJ
before: It's 500 yen.
- A* [consistency] → The pizza is 800 yen. The ice cream is 300 yen.
    Nothing at this stand costs 500 yen (pizza 800, ice cream 300 in the other answers and the dialog); 'it' is unclear after the child chose either item.
- B* [objective] → The pizza is 800 yen. The ice cream is 300 yen.
    Only pizza (800) and ice cream (300) are on sale; 'It's 500 yen' matches neither and contradicts the other answers in the same turn.

## L218 conversation.rolePlay.turns[1].answers[0].reply.ja  votes=2 OBJ
before: 500えんです。
- A* [consistency] → ピザは 800えん、アイスクリームは 300えんです。
    Match the corrected English reply; 500 yen contradicts the stand's prices.
- B* [objective] → ピザは 800えん、アイスクリームは 300えんです。
    Match the corrected English reply; 500 yen fits no item in this stand.

## L220 teacherScript  votes=3 OBJ
before: レストランごっこの 日！てんいんさんと おきゃくさんに わかれて、ちゅうもん → ねだん → しはらい まで やってみよう。
- A* [objective] → レストランごっこの ひ！てんいんさんと おきゃくさんに わかれて、ちゅうもん → ねだん → しはらい まで やってみよう。
    Kanji 日 in teacherScript.
- B* [objective] → レストランごっこの ひ！てんいんさんと おきゃくさんに わかれて、ちゅうもん → ねだん → しはらい まで やってみよう。
    Kanji 日 in teacherScript; must be kana-only.
- C* [objective] → レストランごっこの ひ！てんいんさんと おきゃくさんに わかれて、ちゅうもん、ねだん、しはらい まで やってみよう。
    Kanji 日 in teacherScript (arrows also replaced)

## L222 teacher.segments[12].subtitleEn  votes=2 OBJ
before: At the temple, Put your hands together. Then, Eat noodles with chopsticks. Slurp!
- A* [en] → At the temple, put your hands together. Then, eat noodles with chopsticks. Slurp!
    Capital P and E mid-sentence.
- C* [en] → At the temple, put your hands together. Then, eat noodles with chopsticks. Slurp!
    Capital letters mid-sentence after a comma

## L225 teacherScript  votes=3 OBJ
before: まとめの 日！にほん しょうかいガイドに なろう。In Japan, we have ～. You can ～. It's ～. を つなげて はなすよ。
- A* [objective] → まとめの ひ！にほん しょうかいガイドに なろう。In Japan, we have ～. You can ～. It's ～. を つなげて はなすよ。
    Kanji 日 in teacherScript.
- B* [objective] → まとめの ひ！にほん しょうかいガイドに なろう。In Japan, we have ～. You can ～. It's ～. を つなげて はなすよ。
    Kanji 日 in teacherScript; must be kana-only.
- C* [objective] → まとめの ひ！にほん しょうかいガイドに なろう。In Japan, we have ～. You can ～. It's ～. を つなげて はなすよ。
    Kanji 日 in teacherScript

## L225 teacher.segments[0].say  votes=2 OBJ
before: Good morning, tour guides! Today is a big day. We're making a video tour of Japan for friends abroad! きょうは まとめの 日。にほん ツアーを しよう！
- A [tts] → Good morning, tour guides! Today is a big day. We're making a video tour of Japan for friends abroad! きょうは まとめの ひ。にほん ツアーを しよう！
    Kanji 日 in voiced line could be read にち; subtitle and L215 use まとめの ひ.
- C* [tts] → Good morning, tour guides! Today is a big day. We're making a video tour of Japan for friends abroad! きょうは まとめの ひ。にほん ツアーを しよう！
    Kanji 日 in voiced line; TTS may read it にち; subtitle uses ひ

## L230 teacherScript  votes=3 OBJ
before: まとめの 日！ヒーロー しょうかいポスターを つくって はっぴょうしよう。This is my hero. から はじめるよ。
- A* [objective] → まとめの ひ！ヒーロー しょうかいポスターを つくって はっぴょうしよう。This is my hero. から はじめるよ。
    Kanji 日 in teacherScript; must be kanji-free.
- B* [objective] → まとめの ひ！ヒーロー しょうかいポスターを つくって はっぴょうしよう。This is my hero. から はじめるよ。
    Kanji 日 in teacherScript (must be kanji-free).
- C* [objective] → まとめの ひ！ヒーロー しょうかいポスターを つくって はっぴょうしよう。This is my hero. から はじめるよ。
    Kanji 日 in teacherScript; the brief says to keep it kanji-free.

## L230 teacher.segments[7].say  votes=2 OBJ
before: Great speech, Riko! Next is Birimo. This is my hero. He is kind. He is good at cooking. It's our school cook! ビリモ らしいね！
- A* [objective] → Great speech, Riko! Next is Birimo. Birimo says, This is my hero. He is kind. He is good at cooking. He's our school cook! ビリモ らしいね！
    No speaker change marked: it sounds as if Ms. Emma says 'This is my hero'. Add 'Birimo says,' as in other segments; 'He's' fits a person better than 'It's'.
- C [tts] → Great speech, Riko! Next is Birimo. Birimo says, This is my hero. He is kind. He is good at cooking. It's our school cook! ビリモ らしいね！
    With one voice reading it, 'Next is Birimo. This is my hero.' sounds like Ms. Emma calling Birimo her own hero. Other segments add a 'X says,' tag when the speaker changes.

## L235 teacherScript  votes=3 OBJ
before: まとめの 日！まちの ガイドブックを かんせい させよう。ある もの・ない もの・できる ことを つなげるよ。
- A* [objective] → まとめの ひ！まちの ガイドブックを かんせい させよう。ある もの・ない もの・できる ことを つなげるよ。
    Kanji 日 in teacherScript.
- B* [objective] → まとめの ひ！まちの ガイドブックを かんせい させよう。ある もの・ない もの・できる ことを つなげるよ。
    Kanji 日 in teacherScript.
- C* [objective] → まとめの ひ！まちの ガイドブックを かんせい させよう。ある もの・ない もの・できる ことを つなげるよ。
    Kanji 日 in teacherScript; it must be kanji-free.

## L236 teacher.segments[1].say  votes=3 OBJ
before: Today's goal. Make a hero speech with four sentences. Who is it? What are they like? What can they do? How do they help? 4つの 文で スピーチを つくろう。
- A* [objective] → Today's goal. Make a hero speech with four sentences. Who is it? What are they like? What can they do? How do they help? 4つの ぶんで スピーチを つくろう。
    Kanji 文 in voiced Japanese (subtitle already uses ぶん); TTS may also misread it.
- B* [objective] → Today's goal. Make a hero speech with four sentences. Who is it? What are they like? What can they do? How do they help? 4つの ぶんで スピーチを つくろう。
    Kanji 文 in say (subtitle uses ぶん); also avoids TTS reading it as もん.
- C* [tts] → Today's goal. Make a hero speech with four sentences. Who is it? What are they like? What can they do? How do they help? 4つの ぶんで スピーチを つくろう。
    Kanji 文 in voiced, child-facing text. TTS may read it ふみ or もん, and kanji is not allowed. The subtitle already has ぶん.

## L236 teacherScript  votes=3 OBJ
before: スピーチを つくろう。① My hero is ～. ② せいかく ③ できる こと ④ ヒーローの わけ。4つの 文で OK！
- A* [objective] → スピーチを つくろう。① My hero is ～. ② せいかく ③ できる こと ④ ヒーローの わけ。4つの ぶんで OK！
    Kanji 文 in teacherScript.
- B* [objective] → スピーチを つくろう。① My hero is ～. ② せいかく ③ できる こと ④ ヒーローの わけ。4つの ぶんで OK！
    Kanji 文 in teacherScript.
- C* [objective] → スピーチを つくろう。① My hero is ～. ② せいかく ③ できる こと ④ ヒーローの わけ。4つの ぶんで OK！
    Kanji 文 in teacherScript; it must be kanji-free.

## L238 teacherScript  votes=3 OBJ
before: クイズショーの 日！ちゅうもん・ねだん・にほん しょうかいの もんだいが でるよ。わかったら ボタンを おしてね。
- A* [objective] → クイズショーの ひ！ちゅうもん・ねだん・にほん しょうかいの もんだいが でるよ。わかったら ボタンを おしてね。
    Kanji 日 in teacherScript.
- B* [objective] → クイズショーの ひ！ちゅうもん・ねだん・にほん しょうかいの もんだいが でるよ。わかったら ボタンを おしてね。
    Kanji 日 in teacherScript.
- C* [objective] → クイズショーの ひ！ちゅうもん・ねだん・にほん しょうかいの もんだいが でるよ。わかったら ボタンを おしてね。
    Kanji 日 in teacherScript; it must be kanji-free.

## L239 teacher.segments[0].say  votes=3 OBJ
before: Lights on! Tomorrow is the big Grade 5 show. Today is our rehearsal on the outdoor stage. あしたは ほんばん、ドキドキ するね！
- A* [objective] → Lights on! Tomorrow is the big show. Today is our rehearsal on the outdoor stage. あしたは ほんばん、ドキドキ するね！
    Child is a 2nd grader; 'Grade 5 show' tells them it's a 5th-grade event (brief: grade labels must not reach the child).
- B* [objective] → Lights on! Tomorrow is the big show. Today is our rehearsal on the outdoor stage. あしたは ほんばん、ドキドキ するね！
    Our child is a 2nd grader; calling it a Grade 5 show is wrong for them (school.grade is only the curriculum source).
- C* [objective] → Lights on! Tomorrow is the big show. Today is our rehearsal on the outdoor stage. あしたは ほんばん、ドキドキ するね！
    Our child is a 2nd grader. 'Grade 5 show' (subtitleJa: 5ねんせいの はっぴょうかい) tells them this is 5th-grade work, which the brief says is wrong. Drop the grade here and in both subtitles.

## L239 teacher.segments[0].subtitleJa  votes=2 OBJ
before: ライト オン！ あしたは 5ねんせいの はっぴょうかい。きょうは やがいステージで リハーサル だよ。あしたは ほんばん、ドキドキ するね！
- A* [objective] → ライト オン！ あしたは おおきな はっぴょうかい。きょうは やがいステージで リハーサル だよ。あしたは ほんばん、ドキドキ するね！
    Remove 5ねんせい (child is not a 5th grader).
- B* [objective] → ライト オン！ あしたは はっぴょうかい。きょうは やがいステージで リハーサル だよ。あしたは ほんばん、ドキドキ するね！
    Remove the 5th-grade label (child is in grade 2).

## L239 teacher.segments[0].subtitleEn  votes=2 OBJ
before: Lights on! Tomorrow is the big Grade 5 show. Today is our rehearsal on the outdoor stage.
- A* [objective] → Lights on! Tomorrow is the big show. Today is our rehearsal on the outdoor stage.
    Keep subtitle in sync; remove grade label.
- B* [objective] → Lights on! Tomorrow is the big show. Today is our rehearsal on the outdoor stage.
    Match say fix.

## L239 school.expressions[0].ja  votes=3 OBJ
before: わたしの スピーチを きいてください。
- A* [objective] → わたしの ヒーローに ついて はなします。
    Meaning mismatch: 'Let me tell you about my hero' is not 'please listen to my speech'. The role-play already uses わたしの ヒーローに ついて はなします; align (also segments[1]/[14] subtitleJa, lines[1].ja).
- B* [objective] → わたしの ヒーローに ついて はなします。
    EN/JA meaning mismatch: 'Let me tell you about my hero' ≠ 'please listen to my speech'; the role-play already translates it as ヒーローに ついて はなします.
- C* [objective] → わたしの ヒーローに ついて はなします。
    Wrong meaning: 'Let me tell you about my hero.' does not mean 'please listen to my speech'. The role-play already translates it as わたしの ヒーローに ついて はなします. segments[1]/[14].subtitleJa and lines[1].ja copy the wrong meaning and should change to match.

## L239 teacher.segments[14].subtitleJa  votes=2 OBJ
before: まねして いってね。「わたしの スピーチを きいてください。」
- A* [objective] → まねして いってね。「わたしの ヒーローに ついて はなします。」
    Subtitle does not match 'Let me tell you about my hero.'
- B* [consistency] → まねして いってね。「わたしの ヒーローに ついて はなします。」
    Match expressions fix.

## L240 teacherScript  votes=2 OBJ
before: Congratulations! ワールド8 さいごの レッスン！まずは スピード TPR。そのあと 小5 はっぴょうかい。みちあんない・にほん しょうかい・ヒーロー・まち、ぜんぶ つかおう！つぎは ボスせんだよ。
- A* [objective] → Congratulations! ワールド8 さいごの レッスン！まずは スピード TPR。そのあと はっぴょうかい。みちあんない・にほん しょうかい・ヒーロー・まち、ぜんぶ つかおう！つぎは ボスせんだよ。
    Kanji 小 and a grade label (小5) in teacherScript.
- B* [objective] → Congratulations! ワールド8 さいごの レッスン！まずは スピード TPR。そのあと はっぴょうかい。みちあんない・にほん しょうかい・ヒーロー・まち、ぜんぶ つかおう！つぎは ボスせんだよ。
    Kanji 小 and a 5th-grade label for a 2nd-grade child.

## L240 conversation.lines[0].en  votes=3 OBJ
before: Welcome to the Grade 5 show!
- A* [objective] → Welcome to the big show!
    Grade 5 label shown/voiced to a 2nd grader.
- B* [objective] → Welcome to the big show!
    Objective content error: tells a 2nd grader this is a Grade 5 show.
- C* [objective] → Welcome to the big show!
    Objective error (learning item): this tells a 2nd-grade child it is a 5th-grade show. Also fix lines[0].ja (5ねんせい はっぴょうかいへ ようこそ！ → はっぴょうかいへ ようこそ！) and sceneJa.

## L240 conversation.lines[0].ja  votes=2 OBJ
before: 5ねんせい はっぴょうかいへ ようこそ！
- A* [objective] → はっぴょうかいへ ようこそ！
    Remove 5ねんせい.
- B* [objective] → はっぴょうかいへ ようこそ！
    Match en fix.

## L240 conversation.sceneJa  votes=2 OBJ
before: たびだちのみちの ゴールで 5ねんせい はっぴょうかい
- A* [objective] → たびだちのみちの ゴールで はっぴょうかい
    Grade label in child-facing scene text.
- B* [objective] → たびだちのみちの ゴールで はっぴょうかい
    Child is a 2nd grader; drop the 5th-grade label.

## L240 teacher.segments[0].say  votes=3 OBJ
before: Congratulations, travelers! We made it to the end of the Road of Journeys! Welcome to the Grade 5 show! たびだちの みちの ゴール だよ！
- A* [objective] → Congratulations, travelers! We made it to the end of the Road of Journeys! Welcome to the big show! たびだちの みちの ゴール だよ！
    Grade 5 label voiced to a 2nd grader.
- B* [objective] → Congratulations, travelers! We made it to the end of the Road of Journeys! Welcome to the big show! たびだちの みちの ゴール だよ！
    Grade 5 label is wrong for our 2nd-grade child.
- C* [objective] → Congratulations, travelers! We made it to the end of the Road of Journeys! Welcome to the big show! たびだちの みちの ゴール だよ！
    'Grade 5 show' is wrong for a 2nd-grade child (brief: school.grade is only the curriculum source). Fix subtitleJa (5ねんせい はっぴょうかい → おおきな はっぴょうかい) and subtitleEn to match.

## L240 teacher.segments[0].subtitleJa  votes=2 OBJ
before: たびびとの みんな、おめでとう！ たびだちのみちの さいごまで きたよ！ 5ねんせい はっぴょうかいへ ようこそ！ たびだちの みちの ゴール だよ！
- A* [objective] → たびびとの みんな、おめでとう！ たびだちのみちの さいごまで きたよ！ はっぴょうかいへ ようこそ！ たびだちの みちの ゴール だよ！
    Remove 5ねんせい.
- B* [objective] → たびびとの みんな、おめでとう！ たびだちのみちの さいごまで きたよ！ はっぴょうかいへ ようこそ！ たびだちの みちの ゴール だよ！
    Match say fix.

## L240 teacher.segments[0].subtitleEn  votes=2 OBJ
before: Congratulations, travelers! We made it to the end of the Road of Journeys! Welcome to the Grade 5 show!
- A* [objective] → Congratulations, travelers! We made it to the end of the Road of Journeys! Welcome to the big show!
    Keep subtitle in sync; remove grade label.
- B* [objective] → Congratulations, travelers! We made it to the end of the Road of Journeys! Welcome to the big show!
    Match say fix.

## L227 teacher.segments[8].say  votes=2
before: Here's the point. A man or a boy is he. A woman or a girl is she. He is strong and kind. and で 2つ つなげても いいよ。
- A [en] → Here's the point. For a man or a boy, say he. For a woman or a girl, say she. He is strong and kind. and で 2つ つなげても いいよ。
    'A man or a boy is he' is not how a US teacher would phrase it; 'For a man or a boy, say he' is clear and natural.
- C [en] → Here's the point. For a man or a boy, say he. For a woman or a girl, say she. He is strong and kind. and で 2つ つなげても いいよ。
    Read aloud, 'A man or a boy is he.' sounds backwards and stiff, and 'is he' sounds like the start of a question. 'For a man or a boy, say he.' is clear and reads smoothly.

## L227 teacher.segments[19].say  votes=2
before: It's B! She is brave. A woman is she. You're brave, too, for trying! ちょうせん した あなたも ゆうかん！
- A [en] → It's B! She is brave. For a woman, we say she. You're brave, too, for trying! ちょうせん した あなたも ゆうかん！
    'A woman is she' is unnatural English; 'For a woman, we say she.'
- C [en] → It's B! She is brave. For a woman, say she. You're brave, too, for trying! ちょうせん した あなたも ゆうかん！
    Same problem as seg 8: 'A woman is she.' is inverted and sounds like a question when voiced.

## L227 conversation.rolePlay.turns[4].answers[1].en  votes=2
before: Pink! She is so pretty!
- A [kid] → Pink! She is so cool!
    Lesson is about a hero's character (brave/strong/kind/cool); praising a female hero only for being pretty is gender-stereotyped. 'Cool' is a lesson word.
- B [kid] → Pink! She is so cool!
    Red=super hero for 'he' vs pink=pretty for 'she' is a gender stereotype in a lesson about brave/strong heroes; 'cool' is this lesson's vocab.

## L227 conversation.rolePlay.turns[4].answers[1].ja  votes=2
before: ピンク！ とても かわいいよ！
- A [kid] → ピンク！ とても かっこいいよ！
    Match the EN fix.
- B [kid] → ピンク！ とても かっこいいよ！
    Match the en fix.

## L231 conversation.rolePlay.turns[0].answers[1].ja  votes=2
before: まちには すてきな うみべが あるよ。
- A [consistency] → まちには すてきな はまべが あるよ。
    beach is taught as はまべ in vocab, expressions and segments; role-play switches to うみべ.
- B [consistency] → まちには すてきな はまべが あるよ。
    beach is taught as はまべ in this lesson's vocab, expressions and segments; role-play switches to うみべ.

## L231 teacher.segments[17].say  votes=3
before: Your turn! What's in your town? We have a something in our town. まちの なまえは いわなくて いいよ。
- A [en] → Your turn! What's in your town? We have a... in our town. まちの なまえは いわなくて いいよ。
    'We have a something' is not natural English; US teachers leave a pause (as other lessons do with 'My hero is...').
- B [en] → Your turn! What's in your town? We have a... in our town. まちの なまえは いわなくて いいよ。
    'We have a something' is an unnatural model sentence children may repeat verbatim; use a pause slot.
- C [en] → Your turn! What's in your town? We have a... in our town. まちの なまえは いわなくて いいよ。
    'We have a something' is not natural English, and the child may repeat it word for word. Use the pause frame from L234/L235 ('Our town is... You can...').

## L231 teacher.segments[17].subtitleEn  votes=2
before: Your turn! What's in your town? We have a something in our town.
- A [en] → Your turn! What's in your town? We have a... in our town.
    Keep subtitle in sync with the say fix.
- B [en] → Your turn! What's in your town? We have a... in our town.
    Match say fix.

## L232 teacher.segments[17].say  votes=3
before: Your turn! We have a something, but we don't have a something. まちの なまえは いわなくて いいよ。
- A [en] → Your turn! We have a..., but we don't have a... まちの なまえは いわなくて いいよ。
    'We have a something' is unnatural; use a pause as in other lessons.
- B [en] → Your turn! We have a..., but we don't have a... まちの なまえは いわなくて いいよ。
    'a something' is an unnatural model children may copy; use pause slots.
- C [en] → Your turn! We have a..., but we don't have a... まちの なまえは いわなくて いいよ。
    'a something ... a something' is unnatural and a mouthful to say, and the child may copy it. Use the pause frame used elsewhere ('We have a... in our town').

## L232 teacher.segments[17].subtitleEn  votes=2
before: Your turn! We have a something, but we don't have a something.
- A [en] → Your turn! We have a..., but we don't have a...
    Keep subtitle in sync with the say fix.
- B [en] → Your turn! We have a..., but we don't have a...
    Match say fix.

## L233 teacher.segments[17].say  votes=3
before: Your turn! What do you want in your town? I want a something. I like something. ゆめの アイデアで いいよ！
- A [en] → Your turn! What do you want in your town? I want a... I like... ゆめの アイデアで いいよ！
    'I want a something. I like something.' is unnatural; use pauses as in other lessons.
- B [en] → Your turn! What do you want in your town? I want a... I like... ゆめの アイデアで いいよ！
    'I want a something' is an unnatural model children may copy; use pause slots.
- C [en] → Your turn! What do you want in your town? I want a... I like... ゆめの アイデアで いいよ！
    'I want a something. I like something.' is unnatural model English. Use the '...' pause frame as in L234/L235.

## L233 teacher.segments[17].subtitleEn  votes=2
before: Your turn! What do you want in your town? I want a something. I like something.
- A [en] → Your turn! What do you want in your town? I want a... I like...
    Keep subtitle in sync with the say fix.
- B [en] → Your turn! What do you want in your town? I want a... I like...
    Match say fix.

## L235 conversation.rolePlay.turns[2].answers[0].ja  votes=3
before: ううん、ないよ。でも のうじょうが あるよ。
- A [consistency] → ううん、ないよ。でも ぼくじょうが あるよ。
    farm is taught as ぼくじょう in vocab/expressions/segments; role-play switches to のうじょう (and reply too).
- B [consistency] → ううん、ないよ。でも ぼくじょうが あるよ。
    farm is taught as ぼくじょう in this lesson (vocab, expressions, segments); role-play switches to のうじょう.
- C [consistency] → ううん、ないよ。でも ぼくじょうが あるよ。
    This lesson's vocab, lines, subtitles and quiz translate farm as ぼくじょう; only here (and in the reply) it is のうじょう.

## L235 conversation.rolePlay.turns[2].answers[0].reply.ja  votes=3
before: のうじょう！ すき！
- A [consistency] → ぼくじょう！ すき！
    Same term as the lesson's farm = ぼくじょう.
- B [consistency] → ぼくじょう！ すき！
    Same word as vocab (ぼくじょう).
- C [consistency] → ぼくじょう！ すき！
    Use the same word for farm as the vocab (ぼくじょう).

## L212 teacher.segments[11].subtitleEn  votes=1 OBJ
before: Let's move! Stand up. Walk straight. One, two, three steps. Now, turn right. Then, Turn left.
- A* [en] → Let's move! Stand up. Walk straight. One, two, three steps. Now, turn right. Then, turn left.
    Capital T in the middle of a sentence (Now, turn right. Then, Turn left.).

## L212 teacher.segments[12].subtitleEn  votes=1 OBJ
before: And, Turn around! Spin and look behind you. Hello, wall!
- A* [en] → And turn around! Spin and look behind you. Hello, wall!
    Capital T mid-sentence and unneeded comma after And.

## L213 teacher.segments[8].subtitleJa  votes=1 OBJ
before: ポイント。on your right は「あるいて いる ひとの みぎがわ」。You can see it on your right.「みぎがわに みえますよ」とも いえるよ。your は あるく ひとから みた みぎ だよ。
- B* [objective] → ポイント。on your right は「あるいて いる ひとの みぎがわ」。You can see it on your right.「みぎがわに みえますよ」とも いえるよ。your right は あるく ひとから みた みぎ だよ。
    Same as say: 'your' alone does not mean みぎ; match the corrected say.

## L215 teacher.segments[12].subtitleEn  votes=1 OBJ
before: We found the zoo! Take a photo. Say cheese! Click! Then, Wave goodbye.
- A* [en] → We found the zoo! Take a photo. Say cheese! Click! Then, wave goodbye.
    Capital W mid-sentence.

## L216 teacher.segments[11].subtitleEn  votes=1 OBJ
before: Let's play restaurant! Sit down, please. Now, open the menu. Then, Point to the picture.
- A* [en] → Let's play restaurant! Sit down, please. Now, open the menu. Then, point to the picture.
    Capital P mid-sentence.

## L218 teacher.segments[12].subtitleEn  votes=1 OBJ
before: Pay at the counter. Here! Then, Say it out loud. Ice cream, please!
- A* [en] → Pay at the counter. Here! Then, say it out loud. Ice cream, please!
    Capital S mid-sentence.

## L219 teacher.segments[12].subtitleEn  votes=1 OBJ
before: Put the money in your wallet. Zip it up! Then, Bow and say thank you.
- A* [en] → Put the money in your wallet. Zip it up! Then, bow and say thank you.
    Capital B mid-sentence.

## L220 teacher.segments[12].subtitleEn  votes=1 OBJ
before: Now you're the customer. Eat with a spoon. Mmm! Then, Say thank you with a smile.
- A* [en] → Now you're the customer. Eat with a spoon. Mmm! Then, say thank you with a smile.
    Capital S mid-sentence.

## L230 teacher.segments[7].subtitleEn  votes=1 OBJ
before: Great speech, Riko! Next is Birimo. This is my hero. He is kind. He is good at cooking. It's our school cook!
- A* [objective] → Great speech, Riko! Next is Birimo. Birimo says, This is my hero. He is kind. He is good at cooking. He's our school cook!
    Keep subtitle in sync with the say fix (speaker attribution).

## L234 phonics.tipJa  votes=1 OBJ
before: ie の「アイ」 その2。skies、flies、spies、cries。y で おわる ことばに s が つくと ie に かわるよ（sky → skies）。
- A* [objective] → ie の「アイ」 その2。skies、flies、spies、cries。sky や fly の y は、s が つくと ie に かわるよ（sky → skies）。
    Overgeneralized rule: boy/toy (taught in L228) end in y but become boys/toys. Limit it to sky/fly-type words.

## L239 school.topic  votes=1 OBJ
before: まとめ：5ねんせい はっぴょうかいの リハーサル
- A* [objective] → まとめ：はっぴょうかいの リハーサル
    Grade label (5ねんせい) in topic text that may be shown to a 2nd grader.

## L239 teacher.segments[1].subtitleJa  votes=1 OBJ
before: きょうの ゴール。スピーチを じょうずに はじめて、じょうずに おわろう。「わたしの スピーチを きいてください。」「きいてくれて ありがとう。」 はじめと おわりの ことば だよ。
- B* [consistency] → きょうの ゴール。スピーチを じょうずに はじめて、じょうずに おわろう。「わたしの ヒーローに ついて はなします。」「きいてくれて ありがとう。」 はじめと おわりの ことば だよ。
    Match expressions fix (meaning of Let me tell you about my hero).

## L239 conversation.lines[1].ja  votes=1 OBJ
before: ぼくの スピーチを きいてください。ぼくの ヒーローは コーチ。つよくて やさしい。きいてくれて ありがとう。
- B* [consistency] → ぼくの ヒーローに ついて はなします。ぼくの ヒーローは コーチ。つよくて やさしい。きいてくれて ありがとう。
    Match expressions fix.

## L239 teacher.segments[6].subtitleJa  votes=1 OBJ
before: わたし「れんしゅうしよう。ハル、さいしょは あなた。」 ハルくんが でてくる。「ぼくの スピーチを きいてください。ぼくの ヒーローは コーチ。つよくて やさしい。きいてくれて ありがとう。」 ヒーローは コーチ、かっこいい！
- B* [consistency] → わたし「れんしゅうしよう。ハル、さいしょは あなた。」 ハルくんが でてくる。「ぼくの ヒーローに ついて はなします。ぼくの ヒーローは コーチ。つよくて やさしい。きいてくれて ありがとう。」 ヒーローは コーチ、かっこいい！
    Match expressions fix.

## L240 conversation.scene  votes=1 OBJ
before: The Grade 5 show at the end of the Road of Journeys
- A* [objective] → The big show at the end of the Road of Journeys
    Grade label in scene text.

## L240 school.topic  votes=1 OBJ
before: まとめ：5ねんせい はっぴょうかい（ワールド8 ぜんぶ）
- A* [objective] → まとめ：はっぴょうかい（ワールド8 ぜんぶ）
    Grade label (5ねんせい) in topic text.

## L212 teacher.segments[18].subtitleJa  votes=1
before: クイズ！ ビリモは みぎての ほうへ いきたいよ。なんて いう？ A「Turn right.」 B「Turn left.」 どっちかな？
- A [ja] → クイズ！ ビリモは みぎの ほうへ いきたいよ。なんて いう？ A「Turn right.」 B「Turn left.」 どっちかな？
    みぎての ほう is odd for a direction; the English says go to the right.

## L215 teacher.segments[8].say  votes=1
before: Here's the point. First the way, then the place. Go straight. Turn left. It's on your right. ほうこう → ばしょ の じゅんばん。And say, Have a nice trip!
- C [tts] → Here's the point. First the way, then the place. Go straight. Turn left. It's on your right. ほうこう、それから ばしょ の じゅんばん。And say, Have a nice trip!
    Arrow symbol in voiced line; TTS may read it (やじるし) or drop it with no pause

## L217 conversation.rolePlay.turns[2].answers[0].ja  votes=1
before: いいえ、けっこうです。
- B [consistency] → いいえ、だいじょうぶです。
    Same lesson teaches 'No, thank you.' as いいえ、だいじょうぶです (expressions[2], seg 7, seg 19); けっこうです is stiff for a 6-year-old and inconsistent.

## L218 teacher.segments[3].say  votes=1
before: Hundred. One, zero, zero. Make a big circle! hundred は ひゃく。Five hundred は 500。Hundred!
- C [tts] → Hundred. One, zero, zero. Make a big circle! hundred は ひゃく。Five hundred は ごひゃく。Hundred!
    Digit 500 right after English may be voiced as 'five hundred', giving 'Five hundred は five hundred'; spell the Japanese reading

## L218 teacher.segments[8].say  votes=1
before: Here's the point. Ask, How much is it? Or name the food. How much is the pizza? Answer with yen. The pizza is 800 yen. 800 は eight hundred だよ。
- C [tts] → Here's the point. Ask, How much is it? Or name the food. How much is the pizza? Answer with yen. The pizza is 800 yen. はっぴゃく は eight hundred だよ。
    Bare 800 after English sentence may be read 'eight hundred は eight hundred'; spell はっぴゃく so the contrast is heard

## L219 conversation.rolePlay.turns[0].answers[0].ja  votes=1
before: それで ぜんぶです、ありがとう。
- B [consistency] → いじょうです、ありがとう。
    Target expression 'That's all, thank you.' is taught as いじょうです、ありがとう in expressions, dialog and subtitles; keep the same translation in the role-play.

## L219 teacher.segments[9].say  votes=1
before: Sound time! O, U says ow. Ground. Proud. Couch. Pouch. ch で おわる ことばも あるよ。Ch, ch, like a train!
- C [tts] → Sound time! O, U says ow. Ground. Proud. Couch. Pouch. ch で おわる ことばも あるよ。Choo, choo, like a train!
    'Ch, ch' is likely spelled out as 'C H, C H' by TTS; 'Choo, choo' gives the ch sound and the train image (subtitleEn to match)

## L219 teacher.segments[19].say  votes=1
before: It's A! Here you are. Anything else? は おみせの ひとの ことば。Excellent!
- C [tts] → It's A! Here you are. B の Anything else? は おみせの ひとの ことば。Excellent!
    Heard aloud, 'Here you are. Anything else?' runs together like Emma asking a question; 'B の' marks it as the other choice

## L220 conversation.rolePlay.turns[2].answers[1].ja  votes=1
before: いいえ、けっこうです。いくらですか？
- B [consistency] → いいえ、だいじょうぶです。いくらですか？
    'No, thank you.' was taught as いいえ、だいじょうぶです in L217; けっこうです is stiff for a 1st grader.

## L220 teacher.segments[8].say  votes=1
before: Here's the point. Order, ask the price, then pay. I'd like... How much is it? Here you are. ちゅうもん → ねだん → しはらい の じゅんばん！
- C [tts] → Here's the point. Order, ask the price, then pay. I'd like... How much is it? Here you are. ちゅうもん、ねだん、しはらい の じゅんばん！
    Arrow symbols in voiced line; TTS may read or skip them without pauses

## L220 teacher.segments[19].say  votes=1
before: It's A! Enjoy your meal! How much is it? は おきゃくさんの ことば。You're a star waiter!
- C [tts] → It's A! Enjoy your meal! B の How much is it? は おきゃくさんの ことば。You're a star waiter!
    Aloud, 'Enjoy your meal! How much is it?' sounds like Emma asking the price; 'B の' marks it as the other choice

## L223 teacher.segments[19].say  votes=1
before: It's A! In July. Months use in. Boom! Your answer sparkles! つきの まえは いつも in だね。
- B [level] → It's A! In July. Months use in. Boom! Your answer sparkles! つきの まえは in だね。
    'いつも' overgeneralizes; dates like 'on July 7' use on, and children will meet that later. Drop いつも.

## L223 teacher.segments[10].say  votes=1
before: Blend it. ow, l, owl! fl, ow, er, flower! An owl with a flower on a tower! Your turn. Owl, clown, flower, tower! とうの うえの ふくろうが おはなを もってる！
- C [tts] → Blend it. ow, l, owl! fl, ow, er, flower! An owl with a flower on a tower! とうの うえの ふくろうが おはなを もってる！ Your turn. Owl, clown, flower, tower!
    Japanese gloss comes after the child's repeat cue and talks over the turn; put it right after the silly sentence

## L224 teacher.segments[4].subtitleJa  votes=1
before: mochi。ねばねばの おもち。のびる、のびる！ もち。mochi！
- B [ja] → mochi。よく のびる おもち。のびる、のびる！ もち。mochi！
    ねばねば evokes natto-like sliminess, not mochi; Japanese children describe mochi as のびる/もちもち.

## L224 teacher.segments[5].subtitleJa  votes=1
before: chewy。もぐ、もぐ、もぐ。なかなか のみこめない！ chewy は「もちもち」。chewy！
- B [kid] → chewy。もぐ、もぐ、もぐ。なんども かむよ！ chewy は「もちもち」。chewy！
    'なかなか のみこめない' with mochi hints at choking (a real mochi hazard for children); 'It takes a long time' is better rendered as chewing many times.

## L224 teacher.segments[10].say  votes=1
before: Blend it. h, ow, l, howl! Like a wolf. Awooo! gr, ow, l, growl! Grrr! Your turn. Crowd, growl, howl, power! オオカミ みたいに！
- C [tts] → Blend it. h, ow, l, howl! Like a wolf. オオカミ みたいに！ Awooo! gr, ow, l, growl! Grrr! Your turn. Crowd, growl, howl, power!
    'オオカミ みたいに' dangles after the repeat list, far from 'Like a wolf'; move it next to the wolf line

## L226 conversation.rolePlay.turns[3].answers[0].reply.en  votes=1
before: Ha ha! I know that one!
- A [kid] → Ha ha! A robot cat! Cool!
    'I know that one!' points to a specific famous copyrighted character (robot cat); keep it generic, no brand allusion.

## L226 conversation.rolePlay.turns[3].answers[0].reply.ja  votes=1
before: あはは！ しってる！
- A [kid] → あはは！ ロボットの ねこ！ かっこいい！
    Match the EN fix; avoid implying a known brand character.

## L226 teacher.segments[18].say  votes=1
before: Quiz time! You want to know a friend's hero. What do you ask? A, Who is your hero? Or B, Why is your hero? どっちかな？
- B [level] → Quiz time! You want to know a friend's hero. What do you ask? A, Who is your hero? Or B, Where is your hero? どっちかな？
    Option B 'Why is your hero?' is ungrammatical English read aloud to beginners; use a grammatical wrong-meaning distractor (Who is for people still explains it).

## L226 teacher.segments[18].subtitleJa  votes=1
before: クイズ！ ともだちの ヒーローを しりたい。なんて きく？ A「Who is your hero?」 B「Why is your hero?」 どっちかな？
- B [level] → クイズ！ ともだちの ヒーローを しりたい。なんて きく？ A「Who is your hero?」 B「Where is your hero?」 どっちかな？
    Match the say fix (avoid showing ungrammatical model sentence).

## L226 teacher.segments[18].subtitleEn  votes=1
before: Quiz time! You want to know a friend's hero. What do you ask? A, Who is your hero? Or B, Why is your hero?
- B [level] → Quiz time! You want to know a friend's hero. What do you ask? A, Who is your hero? Or B, Where is your hero?
    Match the say fix.

## L227 teacher.segments[8].subtitleEn  votes=1
before: Here's the point. A man or a boy is he. A woman or a girl is she. He is strong and kind.
- A [en] → Here's the point. For a man or a boy, say he. For a woman or a girl, say she. He is strong and kind.
    Keep subtitle in sync with the say fix.

## L227 teacher.segments[19].subtitleEn  votes=1
before: It's B! She is brave. A woman is she. You're brave, too, for trying!
- A [en] → It's B! She is brave. For a woman, we say she. You're brave, too, for trying!
    Keep subtitle in sync with the say fix.

## L227 teacher.segments[10].say  votes=1
before: Blend it. j, oi, n, join! v, oi, ce, voice! Use your big voice! Your turn. Soil, join, noise, voice! おおきな こえで！
- C [tts] → Blend it. j, oi, n, join! v, oi, s, voice! Use your big voice! Your turn. Soil, join, noise, voice! おおきな こえで！
    TTS reads the letters 'ce' as 'see-ee' or 'kay', not the /s/ sound the blend needs. Voice the sound (s) and keep v・oi・ce in the subtitle only.

## L228 teacher.segments[8].subtitleJa  votes=1
before: ポイント。is good at の あとに もの。He is good at soccer. can の あとに うごき。She can sing. 2つの いいかたが あるよ。
- B [level] → ポイント。is good at の あとに とくいな こと。He is good at soccer. can の あとに うごき。She can sing. 2つの いいかたが あるよ。
    'もの' (object) is misleading: soccer is not a thing to a 6-year-old, and the lesson also uses good at running/cooking/drawing.

## L228 teacher.segments[19].say  votes=1
before: It's A! He is good at soccer. Don't forget is. Goal! You scored! is を わすれないでね。
- C [tts] → It's A! He is good at soccer. Don't forget the word is. Goal! You scored! is を わすれないでね。
    Spoken, 'Don't forget is.' sounds like a broken sentence because the listener can't hear the quotes around 'is'. 'the word is' makes it clear.

## L229 vocab[0].ja  votes=1
before: ひとびと
- B [ja] → ひとたち
    ひとびと is stiff written Japanese a 1st grader would not use; ひとたち (or ひと) is natural child speech.

## L229 teacher.segments[2].say  votes=1
before: People. Lots of men, women and children. people は ひとびと。People!
- B [ja] → People. Lots of men, women and children. people は ひとたち。People!
    Match vocab fix; ひとびと is too stiff for a 6-year-old.

## L229 teacher.segments[2].subtitleJa  votes=1
before: people。おとこの ひと、おんなの ひと、こども、たくさん。people は「ひとびと」。people！
- B [ja] → people。おとこの ひと、おんなの ひと、こども、たくさん。people は「ひとたち」。people！
    Match vocab fix.

## L230 vocab[2].ja  votes=1
before: いしゃ
- B [ja] → おいしゃさん
    Bare いしゃ is adult/blunt; children say おいしゃさん, which the same lesson's dialog and subtitles already use (L229 too).

## L230 school.expressions[1].ja  votes=1
before: かのじょは いしゃ。びょうきの ひとを たすけます。
- B [consistency] → かのじょは おいしゃさん。びょうきの ひとを たすけます。
    Dialog line says おいしゃさん for the same sentence; use the child-natural word consistently.

## L230 teacher.segments[4].say  votes=1
before: Doctor. Say ah! Doctors help sick people. doctor は いしゃ。Doctor!
- B [ja] → Doctor. Say ah! Doctors help sick people. doctor は おいしゃさん。Doctor!
    Match vocab fix.

## L230 teacher.segments[4].subtitleJa  votes=1
before: doctor。「あーん」して！ おいしゃさんは びょうきの ひとを たすけるよ。doctor は「いしゃ」。doctor！
- B [ja] → doctor。「あーん」して！ おいしゃさんは びょうきの ひとを たすけるよ。doctor は「おいしゃさん」。doctor！
    Match vocab fix; the line itself already says おいしゃさん.

## L230 teacher.segments[15].subtitleJa  votes=1
before: 「かのじょは いしゃ。びょうきの ひとを たすけます。」
- B [consistency] → 「かのじょは おいしゃさん。びょうきの ひとを たすけます。」
    Match expressions fix.

## L231 conversation.rolePlay.turns[0].answers[1].reply.ja  votes=1
before: うみべ！ いいなあ！
- B [consistency] → はまべ！ いいなあ！
    Same word as vocab (はまべ).

## L231 conversation.rolePlay.turns[3].partner.ja  votes=1
before: うみべも あるよ。よるは とっても きれい！ きみは うみべが すき？
- B [consistency] → はまべも あるよ。よるは とっても きれい！ きみは はまべが すき？
    Same word as vocab (はまべ).

## L231 teacher.segments[10].say  votes=1
before: Blend it. n, igh, t, night! l, igh, t, light! よるの あかり！ Your turn. High, night, light, right.
- C [tts] → Blend it. n, eye, t, night! l, eye, t, light! よるの あかり！ Your turn. High, night, light, right.
    TTS will read 'igh' as letters (I-G-H) or as 'ig', so the blend doesn't come out as night. Voice the sound 'eye' (seg 9 already says 'I, G, H says eye') and keep n・igh・t in the subtitle.

## L232 conversation.rolePlay.turns[2].partner.en  votes=1
before: We don't have a candy shop! That's sad! What don't you have?
- A [en] → We don't have a candy shop! That's sad! What doesn't your town have?
    'What don't you have?' is ambiguous and odd for a child; 'What doesn't your town have?' matches the ja (きみの まちには なにが ない？).

## L232 teacher.segments[10].say  votes=1
before: Blend it. br, igh, t, bright! fl, igh, t, flight! きらきら ひかる ひこうき！ Your turn. Bright, flight, sight, tight.
- C [tts] → Blend it. br, eye, t, bright! fl, eye, t, flight! きらきら ひかる ひこうき！ Your turn. Bright, flight, sight, tight.
    'igh' will be spelled out or read as 'ig' by TTS. Voice the sound 'eye' and keep the letters on screen.

## L233 teacher.segments[10].say  votes=1
before: Blend it. p, ie, pie! t, ie, tie! fr, ie, s, fries! ビリモの だいすきな もの！ Your turn. Pie, tie, lie, fries.
- C [tts] → Blend it. p, eye, pie! t, eye, tie! fr, eye, s, fries! ビリモの だいすきな もの！ Your turn. Pie, tie, lie, fries.
    TTS may read a bare 'ie' as 'i.e.' or 'ee', which is the wrong sound for the blend. Voice 'eye' (seg 9: 'I, E says eye') and keep p・ie in the subtitle.

## L234 teacher.segments[10].say  votes=1
before: Blend it. sk, ie, s, skies! fl, ie, s, flies! A kite flies in the skies! たこが そらを とぶよ。Your turn. Skies, flies, spies, cries.
- C [tts] → Blend it. sk, eye, s, skies! fl, eye, s, flies! A kite flies in the skies! たこが そらを とぶよ。Your turn. Skies, flies, spies, cries.
    A bare 'ie' may be read as 'i.e.' or 'ee' by TTS. Voice the sound 'eye' and keep sk・ie・s in the subtitle.

## L235 conversation.rolePlay.turns[0].partner.ja  votes=1
before: こんにちは！ わたしは りょこうしゃ。きみの まちには なにが ある？
- B [ja] → こんにちは！ わたしは おきゃくさん。きみの まちには なにが ある？
    りょこうしゃ is a stiff adult word a 1st grader won't know; visitor is taught as おきゃくさん in this lesson.

## L235 teacher.segments[5].say  votes=1
before: There. Point far away. Over there! there は そこで。There!
- B [level] → There. That place. Point to it! there は そこで。There!
    Gesture 'point far away / Over there!' teaches あそこ, but the gloss and target use is そこで (the place just mentioned: You can play soccer there); confusing for a beginner.

## L235 teacher.segments[5].subtitleJa  votes=1
before: there。とおくを ゆびさして。あそこ！ there は「そこで」。there！
- B [level] → there。その ばしょ。ゆびさして！ there は「そこで」。there！
    Match say fix; あそこ vs そこで mismatch in the same line.

## L235 teacher.segments[5].subtitleEn  votes=1
before: There. Point far away. Over there! There!
- B [level] → There. That place. Point to it! There!
    Match say fix.

## L237 vocab[2].ja  votes=1
before: くかく（ブロック）
- B [level] → ブロック（みちの ひとくぎり）
    くかく is an adult word a 6-7-year-old doesn't know, so the gloss gives no help; lead with ブロック and a child-level explanation.

## L237 teacher.segments[4].say  votes=1
before: Block. From one street to the next street. Block! block は くかく。
- B [level] → Block. From one street to the next street. Block! block は ブロック、みちの ひとくぎり。
    Match vocab fix; くかく is unknown to a 1st grader.

## L237 teacher.segments[4].subtitleJa  votes=1
before: block。みちから つぎの みちまでの ひとくぎり。block！ block は「くかく」。
- B [level] → block。みちから つぎの みちまでの ひとくぎり。block！ block は「ブロック」。
    Match vocab fix.

## L238 teacher.segments[18].say  votes=1
before: Final question! One rice ball is 200 yen. You'd like three. How much is it? A, 600 yen. Or B, 400 yen. どっちかな？
- A [en] → Final question! One rice ball is 200 yen. You want three. How much is that? A, 600 yen. Or B, 400 yen. どっちかな？
    'You'd like three' is stilted for a narrated situation; 'You want three. How much is that?' is what a US teacher would say.

## L238 teacher.segments[18].subtitleEn  votes=1
before: Final question! One rice ball is 200 yen. You'd like three. How much is it? A, 600 yen. Or B, 400 yen.
- A [en] → Final question! One rice ball is 200 yen. You want three. How much is that? A, 600 yen. Or B, 400 yen.
    Keep subtitle in sync with the say fix.

## L240 teacher.segments[18].subtitleJa  votes=1
before: ワールド8 さいごの クイズ！ house と cow に ある おとは？ A は oy、B は ow。よく きいてね。どっちかな？
- B [quiz] → ワールド8 さいごの クイズ！ house と cow に ある おとは？ A は「オイ」、B は「アウ」。よく きいてね。どっちかな？
    Written as spellings, 'ow' looks wrong for house (spelled ou); show the options as sounds so the answer fits both words.

## L240 teacher.segments[19].subtitleJa  votes=1
before: こたえは B の ow！ house、cow。あなたは ワールド8の チャンピオン！ ワールド8 クリア！
- B [quiz] → こたえは B の「アウ」！ house の ou も、cow の ow も「アウ」。あなたは ワールド8の チャンピオン！ ワールド8 クリア！
    Clarify that house uses ou (not ow) for the same sound, so the child isn't taught a wrong spelling.
