# world 12: 指摘 274（欄 190・2人 いじょう 60・objective 65）

## L331 conversation.rolePlay.closing.en  votes=2 OBJ
before: Junior high is going to be fun! Let's go in!
- A* [objective] → This school is going to be fun! Let's go in!
    Assumes the 2nd-grade child is entering junior high; keep the visit framing.
- B* [objective] → This school looks fun! Let's go in!
    Tells the 2nd-grade child that junior high (their own next school) is starting; the scene is only a visit.

## L331 conversation.rolePlay.closing.ja  votes=2 OBJ
before: ちゅうがっこう、たのしく なりそう！ なかに はいろう！
- A* [objective] → この がっこう、たのしく なりそう！ なかに はいろう！
    Same as closing.en: implies the child's own junior high start.
- B* [objective] → この がっこう、たのしそう！ なかに はいろう！
    Matches the EN fix; avoids implying the child is starting junior high.

## L331 teacherScript  votes=2 OBJ
before: ワールド12「えいごのおうこく」へ ようこそ！ここでは 1ねんの そうふくしゅうを するよ。きょうは I am ～. と You are ～. ちゅうがっこうの にゅうがくしきで じこしょうかいしよう！
- A* [objective] → ワールド12「えいごのおうこく」へ ようこそ！ここでは これまでの そうふくしゅうを するよ。きょうは I am ～. と You are ～. ちゅうがっこうの にゅうがくしきを みに いって、じこしょうかいしよう！
    '1ねんの そうふくしゅう' (junior-high year-1 review) and 'at our entrance ceremony' assume the child is a junior-high student.
- B* [objective] → ワールド12「えいごのおうこく」へ ようこそ！ここでは これまでの そうふくしゅうを するよ。きょうは I am ～. と You are ～. ちゅうがっこうの にゅうがくしきを みに いって、じこしょうかいしよう！
    '1ねんの そうふくしゅう' (junior-high year-1 review) and 'entrance ceremony self-intro' assume the child is entering junior high; our child is a 2nd grader visiting the scene.

## L333 teacher.segments[20].say  votes=3 OBJ
before: You're ready for junior high! You can ask Are you ready, and answer Yes, I am, or No, I'm not. You can ask Is he your brother, too. Next, talk with Haru! このあと ハルくんと おはなし してみてね。See you!
- A* [objective] → You're ready for the first class! You can ask Are you ready, and answer Yes, I am, or No, I'm not. You can ask Is he your brother, too. Next, talk with Haru! このあと ハルくんと おはなし してみてね。See you!
    Tells a 2nd grader they are ready for junior high (their own grade assumed); update subtitleEn likewise.
- B* [objective] → You're ready for class! You can ask Are you ready, and answer Yes, I am, or No, I'm not. You can ask Is he your brother, too. Next, talk with Haru! このあと ハルくんと おはなし してみてね。See you!
    Addresses the 2nd-grade child as if they are about to enter junior high.
- C* [level] → You're ready for class! You can ask Are you ready, and answer Yes, I am, or No, I'm not. You can ask Is he your brother, too. Next, talk with Haru! このあと ハルくんと おはなし してみてね。See you!
    Tells our 2nd-grade child they are ready for junior high (assumes the child's own grade). subtitleEn and subtitleJa (ちゅうがっこうの じゅんび → じゅぎょうの じゅんび) need the same change.

## L333 teacher.segments[20].subtitleJa  votes=2 OBJ
before: ちゅうがっこうの じゅんび ばっちり！ Are you ready? と きいて、Yes, I am. / No, I'm not. で こたえられるね。Is he your brother? も きけるね。このあと ハルくんと おはなし してみてね。またね！
- A* [objective] → はじめての じゅぎょうの じゅんび ばっちり！ Are you ready? と きいて、Yes, I am. / No, I'm not. で こたえられるね。Is he your brother? も きけるね。このあと ハルくんと おはなし してみてね。またね！
    Match the say fix; do not assume the child is going to junior high.
- B* [objective] → じゅぎょうの じゅんび ばっちり！ Are you ready? と きいて、Yes, I am. / No, I'm not. で こたえられるね。Is he your brother? も きけるね。このあと ハルくんと おはなし してみてね。またね！
    Same as say: child is not preparing for junior high.

## L338 conversation.rolePlay.closing.en  votes=2 OBJ
before: Let's join a club together soon!
- A* [objective] → Let's try more clubs together!
    Tells a 2nd grader they will join a junior-high club soon (their own grade assumed).
- B* [objective] → Clubs are fun! Let's come again!
    Promises the 2nd-grade child will join a junior high club soon; assumes the child's grade.

## L338 conversation.rolePlay.closing.ja  votes=2 OBJ
before: もうすぐ いっしょに ぶかつに はいろうね！
- A* [objective] → もっと いっしょに ぶかつを みに いこうね！
    Match the en fix.
- B* [objective] → ぶかつって たのしいね！ また こようね！
    Matches EN fix.

## L341 teacher.segments[10].say  votes=3 OBJ
before: Read in chunks. I wake up at six. I ride my bike. I get home at five. まとまりで よもう！
- A* [level] → Listen and say. I wake up at six. I ride my bike. I get home at five. まねして いってね！
    Sentence reading (音読) is not allowed for grade 1-2; make it listen-and-repeat. Update subtitleEn likewise.
- B* [level] → Listen and say. I wake up at six. I ride my bike. I get home at five. まねして いってね！
    Sentence reading task for a 2nd grader; listen-and-repeat keeps the same sentences and sounds.
- C* [level] → Say it in chunks. I wake up at six. I ride my bike. I get home at five. まねして いってね！
    Reading whole sentences aloud (音読) is a reading task, which the grade 1-2 rules don't allow. Make it listen-and-say. Same change needed in subtitleJa and subtitleEn.

## L341 teacher.segments[10].subtitleJa  votes=2 OBJ
before: まとまりで よもう。I wake up at six. I ride my bike. I get home at five. まとまりで よもう！
- A* [level] → きいて まねしよう。I wake up at six. I ride my bike. I get home at five. まねして いってね！
    Match the say fix (no sentence reading).
- B* [level] → きいて まねしよう。I wake up at six. I ride my bike. I get home at five. まねして いってね！
    Same as say.

## L341 phonics.tipJa  votes=2 OBJ
before: おんどくに ちょうせん！「I wake up at six. I ride my bike. I get home at five.」みたいに まとまりで よもう。wake・time・ride・home の おわりの e は よまないで、まえの ぼいんを なまえで よむよ。
- A* [level] → 「I wake up at six. I ride my bike. I get home at five.」を きいて、まねして いってみよう。wake・time・ride・home の おわりの e は よまないで、まえの ぼいんを なまえで よむよ。
    Sentence 音読 is not a grade 1-2 task.
- B* [level] → wake・time・ride・home の おわりの e は よまないで、まえの ぼいんを なまえで よむよ。「I wake up at six. I ride my bike.」も きいて まねして いってみよう。
    Sentence 音読 is a reading task, not allowed for grade 1-2 (L201-400); turn it into listen-and-say.

## L341 teacherScript  votes=2 OBJ
before: ちゅうがっこうの 1にちを しらべよう！What time do you get up? I get up at six thirty. きょうから みじかい ぶんの おんどくにも ちょうせんするよ。
- A* [level] → ちゅうがっこうの 1にちを しらべよう！What time do you get up? I get up at six thirty. みじかい ぶんを きいて まねする れんしゅうも するよ。
    Introduces sentence 音読, which is not allowed for grade 1-2.
- B* [level] → ちゅうがっこうの 1にちを しらべよう！What time do you get up? I get up at six thirty. みじかい ぶんを きいて まねする れんしゅうも するよ。
    Introduces sentence reading-aloud, which the grade 1-2 rules forbid.

## L342 teacher.segments[10].say  votes=3 OBJ
before: Now read in chunks. I take a train. I walk down the street. Teachers teach here. Train, street, teach, road! つっかえずに よもう。
- A* [level] → Now listen and say. I take a train. I walk down the street. Teachers teach here. Train, street, teach, road! まねして いってね。
    Sentence reading is not allowed for grade 1-2; make it listen-and-repeat. Update subtitleEn likewise.
- B* [level] → Now listen and say. I take a train. I walk down the street. Teachers teach here. Train, street, teach, road! まねして いってね。
    Fluent sentence reading ('つっかえずに よもう') is too hard and against the grade 1-2 rules.
- C* [level] → Now say it in chunks. I take a train. I walk down the street. Teachers teach here. Train, street, teach, road! まねして いってね。
    Reading sentences aloud is a reading task, which isn't allowed for 2nd graders. Make it listen-and-say. Subtitles need the same change.

## L342 teacher.segments[10].subtitleJa  votes=2 OBJ
before: まとまりで よもう。I take a train. I walk down the street. Teachers teach here. train、street、teach、road！ つっかえずに よもう。
- A* [level] → きいて まねしよう。I take a train. I walk down the street. Teachers teach here. train、street、teach、road！ まねして いってね。
    Match the say fix.
- B* [level] → きいて まねしよう。I take a train. I walk down the street. Teachers teach here. train、street、teach、road！ まねして いってね。
    Same as say.

## L342 phonics.tipJa  votes=2 OBJ
before: おんどく：「I take a train. I walk down the street. Teachers teach here.」。ai は「エイ」、ee と ea は「イー」、oa は「オウ」。2つの もじで 1つの おと！
- A* [level] → きいて まねしよう：「I take a train. I walk down the street. Teachers teach here.」。ai は「エイ」、ee と ea は「イー」、oa は「オウ」。2つの もじで 1つの おと！
    Sentence 音読 is not a grade 1-2 task.
- B* [level] → ai は「エイ」、ee と ea は「イー」、oa は「オウ」。2つの もじで 1つの おと！「I take a train.」も きいて まねして いってみよう。
    Sentence 音読 is a reading task, not allowed for grade 1-2.

## L343 teacher.segments[10].say  votes=3 OBJ
before: Now read in chunks. I go to school. I clean my room. I go out of the house. School, room, house, out! ぶんの なかでも おなじ よみかた！
- A* [level] → Now listen and say. I go to school. I clean my room. I go out of the house. School, room, house, out! ぶんの なかでも おなじ おと！
    Sentence reading is not allowed for grade 1-2; make it listen-and-repeat. Update subtitleEn likewise.
- B* [level] → Now listen and say. I go to school. I clean my room. I go out of the house. School, room, house, out! ぶんの なかでも おなじ おと！
    Sentence reading task for a 2nd grader; make it listen-and-repeat.
- C* [level] → Now say it in chunks. I go to school. I clean my room. I go out of the house. School, room, house, out! ぶんの なかでも おなじ おと！
    Reading sentences aloud is a reading task, which isn't allowed for 2nd graders. Make it listen-and-say. Subtitles need the same change.

## L343 teacher.segments[10].subtitleJa  votes=2 OBJ
before: まとまりで よもう。I go to school. I clean my room. I go out of the house. school、room、house、out！ ぶんの なかでも おなじ よみかた！
- A* [level] → きいて まねしよう。I go to school. I clean my room. I go out of the house. school、room、house、out！ ぶんの なかでも おなじ おと！
    Match the say fix.
- B* [level] → きいて まねしよう。I go to school. I clean my room. I go out of the house. school、room、house、out！ ぶんの なかでも おなじ おと！
    Same as say.

## L343 phonics.tipJa  votes=2 OBJ
before: おんどく：「I go to school. I clean my room. I go out of the house.」。oo は「ウー」、ou は「アウ」。ぶんの なかでも おなじ よみかた！
- A* [level] → きいて まねしよう：「I go to school. I clean my room. I go out of the house.」。oo は「ウー」、ou は「アウ」。ぶんの なかでも おなじ おと！
    Sentence 音読 is not a grade 1-2 task.
- B* [level] → oo は「ウー」、ou は「アウ」。「I go to school. I go out of the house.」も きいて まねして いってみよう！
    Sentence 音読 is a reading task, not allowed for grade 1-2.

## L344 teacher.segments[10].say  votes=3 OBJ
before: Now read in chunks. My first sport is soccer. We play in the park. Turn and kick! Park, sport, first, turn! かっこよく よもう！
- A* [level] → Now listen and say. My favorite sport is soccer. First, we run in the park. Turn and kick! Park, sport, first, turn! かっこよく いってみよう！
    Sentence reading not allowed for grade 1-2; also 'My first sport is soccer' is unnatural English (keeps sport/first/park/turn). Update subtitleEn likewise.
- B* [level] → Now listen and say. My first sport is soccer. We play in the park. Turn and kick! Park, sport, first, turn! かっこよく いおう！
    Sentence reading task for a 2nd grader; make it listen-and-repeat.
- C* [level] → Now say it in chunks. My first sport is soccer. We play in the park. Turn and kick! Park, sport, first, turn! かっこよく いおう！
    Reading sentences aloud is a reading task, which isn't allowed for 2nd graders. Make it listen-and-say. Subtitles need the same change.

## L344 teacher.segments[10].subtitleJa  votes=2 OBJ
before: まとまりで よもう。My first sport is soccer. We play in the park. Turn and kick! park、sport、first、turn！ かっこよく よもう！
- A* [level] → きいて まねしよう。My favorite sport is soccer. First, we run in the park. Turn and kick! park、sport、first、turn！ かっこよく いってみよう！
    Match the say fix.
- B* [level] → きいて まねしよう。My first sport is soccer. We play in the park. Turn and kick! park、sport、first、turn！ かっこよく いおう！
    Same as say.

## L344 phonics.tipJa  votes=2 OBJ
before: おんどく：「My first sport is soccer. We play in the park. Turn and kick!」。ar は「アー」、or は「オー」、ir と ur は「ア～」。
- A* [level] → きいて まねしよう：「My favorite sport is soccer. First, we run in the park. Turn and kick!」。ar は「アー」、or は「オー」、ir と ur は「ア～」。
    Sentence 音読 is not a grade 1-2 task; same English fix as seg 10.
- B* [level] → ar は「アー」、or は「オー」、ir と ur は「ア～」。「We play in the park. Turn and kick!」も きいて まねして いってみよう。
    Sentence 音読 is a reading task, not allowed for grade 1-2.

## L345 teacher.segments[10].say  votes=3 OBJ
before: Now read like a speech. Good morning! My name is Riko. I eat lunch at noon. I like green. はっきり よもう。
- A* [level] → Now say it like a speech. Good morning! My name is Riko. I eat lunch at noon. I like green. はっきり いってみよう。
    Sentence reading is not allowed for grade 1-2; make it listen-and-say. Update subtitleEn likewise.
- B* [level] → Now say it like a speech. Good morning! My name is Riko. I eat lunch at noon. I like green. はっきり いおう。
    Sentence reading task for a 2nd grader; make it listen-and-say.
- C* [level] → Now say it like a speech. Good morning! My name is Riko. I eat lunch at noon. I like green. はっきり いおう。
    Reading a passage aloud is a reading task, which isn't allowed for 2nd graders. Make it listen-and-say. Subtitles need the same change.

## L345 teacher.segments[10].subtitleJa  votes=2 OBJ
before: スピーチみたいに よもう。Good morning! My name is Riko. I eat lunch at noon. I like green. はっきり よもう。
- A* [level] → スピーチみたいに いってみよう。Good morning! My name is Riko. I eat lunch at noon. I like green. はっきり いってみよう。
    Match the say fix.
- B* [level] → スピーチみたいに いおう。Good morning! My name is Riko. I eat lunch at noon. I like green. はっきり いおう。
    Same as say.

## L345 phonics.tipJa  votes=2 OBJ
before: ふりかえりおんどく：「Good morning! My name is Riko. I eat lunch at noon. I like green.」 a_e・ee・oo・or を ぶんの なかで よもう。
- A* [level] → ふりかえり：「Good morning! My name is Riko. I eat lunch at noon. I like green.」を きいて まねしよう。a_e・ee・oo・or の おとに きを つけてね。
    Sentence 音読 is not a grade 1-2 task.
- B* [level] → ふりかえり：a_e の name、ee の green、oo の noon、or の morning。「Good morning! I eat lunch at noon.」も きいて まねして いってみよう。
    Sentence 音読 is a reading task, not allowed for grade 1-2.

## L345 teacherScript  votes=2 OBJ
before: まとめの かい！わたしの 1にちを スピーチしよう。I get up at ～. After school, ～. I go to bed at ～. みじかい ぶんしょうを おんどくしてから はなそう！
- A* [level] → まとめの かい！わたしの 1にちを スピーチしよう。I get up at ～. After school, ～. I go to bed at ～. みじかい ぶんを きいて まねしてから はなそう！
    Sentence/passage 音読 is not allowed for grade 1-2.
- B* [level] → まとめの かい！わたしの 1にちを スピーチしよう。I get up at ～. After school, ～. I go to bed at ～. みじかい ぶんを きいて まねしてから はなそう！
    Reading a short passage aloud is a reading task, against grade 1-2 rules.

## L351 quiz-template  votes=2 OBJ
before: もじを みたら すぐ よめるように しよう。
- A [quiz] → 🔊で なんども きいて、まねして いってみよう。
    Sight-word explanation (L351-356) asks a 2nd grader to read on sight; no reading tasks at grade 1-2.
- B* [quiz] → what は「ワット」。w の あとでも a は「ア」に ちかい おとだよ（want の「オ」とは ちがう）。
    The explanation contradicts itself: it says a sounds like オ but writes the word as ワット. The want/what 'w + a = オ' line was copied onto what (seen in L351 and L354).
- B [level] → 🔊で なんども きいて、まねして いってみよう。
    This sight-word explanation ending (L351-356) asks the child to read on sight. Grade 1-2 has no reading tasks, so a listen-and-repeat prompt fits better.

## L353 conversation.rolePlay.turns[4].answers[0].reply.ja  votes=2 OBJ
before: わたしも！ カレーは さいこう！
- A* [consistency] → ぼくも！ カレーは さいこう！
    Partner here is Haru, who uses ぼく (his other replies in this role-play say ぼくも).
- B* [consistency] → ぼくも！ カレーは さいこう！
    The partner is Haru, who says ぼく (turns[0] reply: ぼくも！). わたしも is the wrong voice for him.

## L357 conversation.rolePlay.turns[4].answers[0].ja  votes=3 OBJ
before: ぶかつに はいりたい。
- A* [level] → サッカーチームに はいりたい。
    ぶかつ assumes junior high; wrong for a 2nd grader. Matches the en fix.
- B* [objective] → クラブに はいりたい。
    ぶかつ is junior-high club activity. A 2nd grader will not join a ぶかつ next year (BRIEF names 部活 as wrong for this child). クラブ matches 'join a club'.
- C* [objective] → クラブに はいりたい。
    ぶかつ is junior-high club activity; the child is a 2nd grader talking about next year

## L358 conversation.rolePlay.turns[3].answers[0].reply.ja  votes=2 OBJ
before: いちばんの おもいでは たなばた まつり！
- A [consistency] → いちばんの おもいでは ほしまつり！
    star festival is ほしまつり everywhere else in this lesson (expressions, lines, slides).
- B* [consistency] → いちばんの おもいでは ほしまつり！
    The lesson teaches 'star festival' = ほしまつり (expressions, lines, segments). Changing it to たなばた まつり here breaks the EN/JA match the child just learned.

## L358 conversation.rolePlay.turns[3].answers[1].reply.ja  votes=2 OBJ
before: たなばた まつりに いったの。きれい だったよ！
- A [consistency] → ほしまつりに いったの。きれい だったよ！
    star festival is ほしまつり everywhere else in this lesson.
- B* [consistency] → ほしまつりに いったの。きれい だったよ！
    Same as above. 'We went to the star festival' is ほしまつりに いきました everywhere else in the lesson.

## L360 school.expressions[2].en  votes=3 OBJ
before: See you in junior high school!
- A* [level] → See you next year!
    Our child is a 2nd grader who continues to L361+; "see you in junior high" assumes the child is a 6th grader (objective per brief).
- B* [objective] → See you on the next adventure!
    The child at L360 is a 2nd grader, not a 6th grader heading to junior high. This assumes the child's own grade (BRIEF: wrong). The new line also fits the lesson's ending, where a new map starts a new adventure.
- C* [objective] → See you next year!
    The child finishing L360 is a 2nd grader, not going to junior high (objective error even in a learning item)

## L360 school.expressions[2].ja  votes=3 OBJ
before: ちゅうがっこうで また あおう！
- A* [level] → らいねんも また あおう！
    Same: junior high assumes the child's own grade is 6.
- B* [objective] → つぎの ぼうけんで また あおう！
    Matches the fixed en. 'See you in junior high' is wrong for a 7-8-year-old.
- C* [objective] → らいねんも また あおう！
    Matches the fixed expression; the child is a 2nd grader

## L360 vocab[2].en  votes=2 OBJ
before: junior high school
- A* [level] → next year
    Vocab built on the child going to junior high; wrong for a 2nd grader.
- B* [objective] → adventure
    'Junior high school, your next big adventure' assumes a 6th grader. Swap in 'adventure', which the closing scene already uses.

## L360 vocab[2].ja  votes=2 OBJ
before: ちゅうがっこう
- A* [level] → らいねん
    Matches vocab[2].en fix.
- B* [objective] → ぼうけん
    Matches the fixed vocab en.

## L360 conversation.lines[4].en  votes=3 OBJ
before: See you in junior high school! Let's speak English every day!
- A* [level] → See you next year! Let's speak English every day!
    Junior high assumes the child is a 6th grader; our child is in 2nd grade.
- B* [objective] → See you on the next adventure! Let's speak English every day!
    Our 2nd-grade child is not going to junior high. Matches the fixed school.expressions[2].
- C* [objective] → See you next year! Let's speak English every day!
    Assumes the child is moving to junior high; child is a 2nd grader

## L360 conversation.lines[4].ja  votes=3 OBJ
before: ちゅうがっこうで また あおう！まいにち えいごを はなそうね！
- A* [level] → らいねんも また あおう！まいにち えいごを はなそうね！
    Matches lines[4].en fix.
- B* [objective] → つぎの ぼうけんで また あおう！まいにち えいごを はなそうね！
    Matches the fixed en.
- C* [objective] → らいねんも また あおう！まいにち えいごを はなそうね！
    Matches the fixed English line; child is a 2nd grader

## L360 teacher.segments[4].say  votes=3 OBJ
before: Junior high school. Your next big adventure! ちゅうがっこう だよ。Junior high school!
- A* [level] → Next year. Your next big adventure! らいねん だよ。Next year!
    Tells a 2nd grader junior high is their next step; follow the vocab fix.
- B* [objective] → Adventure. A big, exciting trip to a new place! ぼうけん だよ。Adventure!
    Telling a 2nd grader that junior high is their next step is wrong. Introduces the replacement vocab word.
- C* [objective] → Junior high school. A school for big kids, after elementary school! ちゅうがっこう だよ。Junior high school!
    'Your next big adventure' tells a 2nd grader they go to junior high next; talk about it as older kids' school (update subtitleJa/En: つぎの おおきな ぼうけん → しょうがっこうの あとに いく、おにいさん・おねえさんの がっこう)

## L360 teacher.segments[4].subtitleJa  votes=2 OBJ
before: junior high school。つぎの おおきな ぼうけん！ ちゅうがっこう だよ。junior high school！
- A* [level] → next year。つぎの おおきな ぼうけん！ らいねん だよ。next year！
    Sync with say fix.
- B* [objective] → adventure。あたらしい ばしょへの わくわくする たび！ ぼうけん だよ。adventure！
    Matches the fixed say.

## L360 teacher.segments[4].subtitleEn  votes=2 OBJ
before: Junior high school. Your next big adventure! Junior high school!
- A* [level] → Next year. Your next big adventure! Next year!
    Sync with say fix.
- B* [objective] → Adventure. A big, exciting trip to a new place! Adventure!
    Matches the fixed say.

## L360 teacher.segments[7].say  votes=3 OBJ
before: Kiko says, I went to many places with you. Thank you for a wonderful year! And Birimo shouts, See you in junior high school! Let's speak English every day! なみだが でちゃう！
- A* [level] → Kiko says, I went to many places with you. Thank you for a wonderful year! And Birimo shouts, See you next year! Let's speak English every day! なみだが でちゃう！
    Sync with lines[4] fix (no junior high for a 2nd grader).
- B* [objective] → Kiko says, I went to many places with you. Thank you for a wonderful year! And Birimo shouts, See you on the next adventure! Let's speak English every day! なみだが でちゃう！
    Matches the fixed conversation.lines[4]. Junior high is wrong for a 2nd grader.
- C* [objective] → Kiko says, I went to many places with you. Thank you for a wonderful year! And Birimo shouts, See you next year! Let's speak English every day! なみだが でちゃう！
    Follows the fixed Birimo line; child is a 2nd grader

## L360 teacher.segments[7].subtitleJa  votes=3 OBJ
before: キコちゃん「みんなと いろんな ところへ いったね。すばらしい 1ねんを ありがとう！」 そして ビリモが さけぶ。「ちゅうがっこうで また あおう！ まいにち えいごを はなそうね！」 なみだが でちゃう！
- A* [level] → キコちゃん「みんなと いろんな ところへ いったね。すばらしい 1ねんを ありがとう！」 そして ビリモが さけぶ。「らいねんも また あおう！ まいにち えいごを はなそうね！」 なみだが でちゃう！
    Sync with lines[4] fix.
- B* [objective] → キコちゃん「みんなと いろんな ところへ いったね。すばらしい 1ねんを ありがとう！」 そして ビリモが さけぶ。「つぎの ぼうけんで また あおう！ まいにち えいごを はなそうね！」 なみだが でちゃう！
    Matches the fixed say.
- C* [objective] → キコちゃん「みんなと いろんな ところへ いったね。すばらしい 1ねんを ありがとう！」 そして ビリモが さけぶ。「らいねんも また あおう！ まいにち えいごを はなそうね！」 なみだが でちゃう！
    Follows the fixed Birimo line

## L360 teacher.segments[7].subtitleEn  votes=3 OBJ
before: Kiko says, I went to many places with you. Thank you for a wonderful year! And Birimo shouts, See you in junior high school! Let's speak English every day!
- A* [level] → Kiko says, I went to many places with you. Thank you for a wonderful year! And Birimo shouts, See you next year! Let's speak English every day!
    Sync with lines[4] fix.
- B* [objective] → Kiko says, I went to many places with you. Thank you for a wonderful year! And Birimo shouts, See you on the next adventure! Let's speak English every day!
    Matches the fixed say.
- C* [objective] → Kiko says, I went to many places with you. Thank you for a wonderful year! And Birimo shouts, See you next year! Let's speak English every day!
    Follows the fixed Birimo line

## L360 teacher.segments[15].say  votes=3 OBJ
before: See you in junior high school!
- A* [level] → See you next year!
    Sync with school.expressions[2] fix.
- B* [objective] → See you on the next adventure!
    Repeat-after-me of the fixed school.expressions[2].
- C* [objective] → See you next year!
    Repeat-after-me of the fixed expression; child is a 2nd grader

## L360 teacher.segments[15].subtitleJa  votes=3 OBJ
before: 「ちゅうがっこうで また あおう！」
- A* [level] → 「らいねんも また あおう！」
    Sync with school.expressions[2] fix.
- B* [objective] → 「つぎの ぼうけんで また あおう！」
    Matches the fixed expression.
- C* [objective] → 「らいねんも また あおう！」
    Follows the fixed expression

## L360 teacher.segments[15].subtitleEn  votes=3 OBJ
before: See you in junior high school!
- A* [level] → See you next year!
    Sync with school.expressions[2] fix.
- B* [objective] → See you on the next adventure!
    Matches the fixed expression.
- C* [objective] → See you next year!
    Follows the fixed expression

## L334 conversation.rolePlay.turns[4].partner.en  votes=2
before: Our poster is almost done! Read it to me!
- A [level] → Our poster is almost done! Tell me about it!
    Asks the child to read sentences; grade 1-2 has no reading tasks. The answers are spoken anyway.
- B [level] → Our poster is almost done! Tell me about your friend!
    'Read it to me' is a reading task, not allowed for grade 1-2; the answers are spoken intros anyway.

## L334 conversation.rolePlay.turns[4].partner.ja  votes=2
before: ポスターが もうすぐ できるよ！ よんで きかせて！
- A [level] → ポスターが もうすぐ できるよ！ どんな ポスターか おしえて！
    Match the en fix (no reading request).
- B [level] → ポスターが もうすぐ できるよ！ ともだちの こと、おしえて！
    Matches EN fix; removes reading-aloud request.

## L346 teacher.segments[9].say  votes=2
before: Reading time! E D has three sounds. Played, d. Watched, t. Visited, id. Enjoyed, d. ド・ト・イド だよ。
- A [level] → Sound time! E D has three sounds. Played, d. Watched, t. Visited, id. Enjoyed, d. ド・ト・イド だよ。
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).
- C [tts] → Reading time! E D has three sounds. Played, ド. Watched, ト. Visited, イド. Enjoyed, ド. ド・ト・イド だよ。
    TTS reads lone 'd', 't', 'id' as letter names (dee/tee) or the word 'id', not the -ed sounds; katakana gives the intended sound

## L346 teacher.segments[10].say  votes=3
before: Now read in chunks. I visited my grandma. We played on the beach. We watched fireworks. Played, watched, visited, enjoyed! さいごの おとに ちゅうい！
- A [level] → Now say it in chunks. I visited my grandma. We played on the beach. We watched fireworks. Played, watched, visited, enjoyed! さいごの おとに ちゅうい！
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).
- B [level] → Now listen and say. I visited my grandma. We played on the beach. We watched fireworks. Played, watched, visited, enjoyed! さいごの おとに ちゅうい！
    Reading sentences aloud is a reading task, and grade 1-2 has none. Listen-and-say keeps the same sentences and the -ed practice. subtitleJa/En (まとまりで よもう / read in chunks) should change to match.
- C [level] → Now say it with me. I visited my grandma. We played on the beach. We watched fireworks. Played, watched, visited, enjoyed! さいごの おとに ちゅうい！
    Sentence reading task for a 2nd grader (no reading tasks); make it listen-and-say (update subtitles: まとまりで よもう → いっしょに いってみよう)

## L347 teacher.segments[9].say  votes=2
before: Reading time! C and G can be soft. Before E, I or Y, C says s. City, dance. G says j. Page, giant. ス と ジ の やわらかい おと！
- A [level] → Sound time! C and G can be soft. Before E, I or Y, C says s. City, dance. G says j. Page, giant. ス と ジ の やわらかい おと！
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).
- C [tts] → Reading time! C and G can be soft. Before E, I or Y, C says ス. City, dance. G says ジ. Page, giant. ス と ジ の やわらかい おと！
    TTS reads 's' as 'ess' and 'j' as 'jay' (letter names), the opposite of the sound being taught

## L347 teacher.segments[10].say  votes=3
before: Now read in chunks. I saw a giant panda in the city. I drew it on this page. City, dance, page, giant! やさしく よもう。
- A [level] → Now say it in chunks. I saw a giant panda in the city. I drew it on this page. City, dance, page, giant! やさしく いおう。
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).
- B [level] → Now listen and say. I saw a giant panda in the city. I drew it on this page. City, dance, page, giant! やさしく いってみよう。
    Sentence reading is not allowed for 2nd graders. Make it listen-and-say (and change the subtitles to match).
- C [level] → Now say it with me. I saw a giant panda in the city. I drew it on this page. City, dance, page, giant! やさしく いおう。
    Sentence reading task for a 2nd grader; make it listen-and-say (update subtitles to match)

## L348 teacher.segments[9].say  votes=2
before: Reading time! Y at the end. Happy, ee. Fly, eye. And L E at the end is a soft l. Little, table. y は イー か アイ だよ。
- A [level] → Sound time! Y at the end. Happy, ee. Fly, eye. And L E at the end is a soft l. Little, table. y は イー か アイ だよ。
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).
- C [tts] → Reading time! Y at the end. Happy, イー. Fly, アイ. And L E at the end is a soft ル. Little, table. y は イー か アイ だよ。
    TTS reads 'ee' as 'E E' and 'l' as 'el'; katakana gives the intended sounds

## L348 teacher.segments[10].say  votes=3
before: Now read in chunks. We ate a little cake at the table. I was happy. Happy, fly, little, table! たのしく よもう。
- A [level] → Now say it in chunks. We ate a little cake at the table. I was happy. Happy, fly, little, table! たのしく いおう。
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).
- B [level] → Now listen and say. We ate a little cake at the table. I was happy. Happy, fly, little, table! たのしく いってみよう。
    Sentence reading is not allowed for 2nd graders. Make it listen-and-say (and change the subtitles to match).
- C [level] → Now say it with me. We ate a little cake at the table. I was happy. Happy, fly, little, table! たのしく いおう。
    Sentence reading task for a 2nd grader; make it listen-and-say (update subtitles to match)

## L349 teacher.segments[9].say  votes=2
before: Reading time! A W and A U say aw, like a big yawn. Saw, August. E W says oo. Drew, flew. オー と ウー だよ。
- A [level] → Sound time! A W and A U say aw, like a big yawn. Saw, August. E W says oo. Drew, flew. オー と ウー だよ。
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).
- C [tts] → Reading time! A W and A U say オー, like a big yawn. Saw, August. E W says ウー. Drew, flew. オー と ウー だよ。
    TTS may spell out 'oo' (O O / double o) and read 'aw' unpredictably; katakana gives the sound

## L349 teacher.segments[10].say  votes=3
before: Now read in chunks. In August, I saw the sea. I drew a picture. The birds flew away. Saw, August, drew, flew! ゆっくり よもう。
- A [level] → Now say it in chunks. In August, I saw the sea. I drew a picture. The birds flew away. Saw, August, drew, flew! ゆっくり いおう。
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).
- B [level] → Now listen and say. In August, I saw the sea. I drew a picture. The birds flew away. Saw, August, drew, flew! ゆっくり いってみよう。
    Sentence reading is not allowed for 2nd graders. Make it listen-and-say (and change the subtitles to match).
- C [level] → Now say it with me. In August, I saw the sea. I drew a picture. The birds flew away. Saw, August, drew, flew! ゆっくり いおう。
    Sentence reading task for a 2nd grader; make it listen-and-say (update subtitles to match)

## L350 teacher.segments[10].say  votes=3
before: Now read in chunks. It was sunny. We jumped and ran. I ate rice balls. I can draw it in my diary. いっきに よもう！
- A [level] → Now say it in chunks. It was sunny. We jumped and ran. I ate rice balls. I can draw it in my diary. いっきに いおう！
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).
- B [level] → Now listen and say. It was sunny. We jumped and ran. I ate rice balls. I can draw it in my diary. いっきに いってみよう！
    Sentence reading is not allowed for 2nd graders. Make it listen-and-say (and change the subtitles to match).
- C [level] → Now say it with me. It was sunny. We jumped and ran. I ate rice balls. I can draw it in my diary. いっきに いおう！
    Sentence reading task for a 2nd grader; make it listen-and-say (update subtitles to match)

## L354 teacher.segments[10].say  votes=2
before: Fast reading! I point, you read. Why! Where! Who! How! When! What!
- A [level] → Speed round! I point, you say it. Why! Where! Who! How! When! What!
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).
- B [level] → Fast echo! I say it, you say it. Why! Where! Who! How! When! What!
    'I point, you read' is a timed reading task, which grade 1-2 doesn't have. A fast echo keeps the speed game. subtitleJa (ゆびさしたら よんでね) should change to match.

## L356 teacher.segments[10].subtitleJa  votes=2
before: ちいさな パーティーの おはなし。キコちゃんは みんな しあわせだったと いった。たのしかった！ いっしょに よもう。was、were、said、they。
- A [level] → ちいさな パーティーの おはなし。キコちゃんは みんな しあわせだったと いった。たのしかった！ いっしょに いおう。was、were、said、they。
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).
- B [ja] → ちいさな パーティーの おはなし。キコちゃんは「みんな うれしそうだった」って いったよ。たのしかった！ いっしょに いってみよう。was、were、said、they。
    〜しあわせだったと いった is stiff written translationese for a 7-year-old. Also changes よもう to listen-and-say (no reading for grade 1-2).

## L357 teacher.segments[0].subtitleJa  votes=2
before: パーティーの ひ、おめでとう、みんな！ うーん、あまい においが する。あそこを みて！ おおきな ケーキ！ おおきな ケーキ！
- B [ja] → みんな、きょうは パーティーの ひ だよ！ うーん、あまい においが する。あそこを みて！ おおきな ケーキ！ おおきな ケーキ！
    'Happy party day' translated word for word as パーティーの ひ、おめでとう is stiff. No Japanese teacher congratulates kids on a party day.
- C [ja] → パーティーの ひ、おめでとう、みんな！ うーん、あまい においが する。あそこを みて！ おおきな ケーキ！
    Same phrase shown twice in a row in the subtitle

## L360 conversation.rolePlay.turns[1].answers[1].en  votes=2
before: I can read and write English words.
- A [level] → I can say lots of English words.
    Grade 1-2 children are not taught reading/writing in this course; the claim doesn't fit what they did.
- B [level] → I can say lots of English words.
    Grade 1-2 children in this product do no reading or writing tasks, so the child would be making a claim they can't back up. Saying words is what they actually practiced.

## L360 conversation.rolePlay.turns[1].answers[1].ja  votes=2
before: えいごの ことばが よめるし かけるよ。
- A [level] → えいごの ことばが たくさん いえるよ。
    Matches en fix.
- B [level] → えいごの ことばが たくさん いえるよ。
    Matches the fixed en.

## L333 teacher.segments[20].subtitleEn  votes=1 OBJ
before: You're ready for junior high! You can ask Are you ready, and answer Yes, I am, or No, I'm not. You can ask Is he your brother, too. Next, talk with Haru! See you!
- B* [objective] → You're ready for class! You can ask Are you ready, and answer Yes, I am, or No, I'm not. You can ask Is he your brother, too. Next, talk with Haru! See you!
    Keep subtitle matched to say.

## L334 teacher.segments[19].say  votes=1 OBJ
before: It's B, likes! She likes music. One person, add an S. Super! s を わすれずに！
- B* [objective] → It's B, likes! She likes music. With he or she, add an S. Super! s を わすれずに！
    'One person, add an S' is a wrong rule (I is one person too: I like); seg[8] correctly says he/she.

## L334 teacher.segments[19].subtitleJa  votes=1 OBJ
before: こたえは B、likes！ She likes music. ひとりなら s を つける。すごい！ s を わすれずに！
- B* [objective] → こたえは B、likes！ She likes music. he や she なら s を つける。すごい！ s を わすれずに！
    Same wrong rule; 'ひとりなら' would make the child say *I likes.

## L334 teacher.segments[19].subtitleEn  votes=1 OBJ
before: It's B, likes! She likes music. One person, add an S. Super!
- B* [objective] → It's B, likes! She likes music. With he or she, add an S. Super!
    Keep subtitle matched to the corrected say.

## L335 conversation.rolePlay.turns[1].answers[1].reply.en  votes=1 OBJ
before: Cool! You can join a club!
- B* [objective] → Cool! Let's play together!
    Tells the 2nd-grade child they can join a (junior high) club; assumes the child's grade.

## L335 conversation.rolePlay.turns[1].answers[1].reply.ja  votes=1 OBJ
before: いいね！ ぶかつに はいれるね！
- B* [objective] → いいね！ いっしょに あそぼう！
    Matches EN fix; ぶかつ assumes the child is in junior high.

## L340 conversation.rolePlay.turns[1].answers[1].ja  votes=1 OBJ
before: ううん、はしれない。でも およげるよ。
- A* [objective] → ううん、はやくは はしれない。でも およげるよ。
    'はしれない' means 'I can't run (at all)'; the question was 'Can you run fast?'.

## L340 conversation.rolePlay.closing.en  votes=1 OBJ
before: Good luck in your club! Let's have bread to celebrate!
- B* [objective] → Great choice! Let's have bread to celebrate!
    'Good luck in your club' treats the 2nd-grade child as a junior high club member.

## L340 conversation.rolePlay.closing.ja  votes=1 OBJ
before: ぶかつ、がんばってね！ パンで おいわいしよう！
- B* [objective] → じょうずに えらべたね！ パンで おいわいしよう！
    Matches EN fix.

## L341 recap.highlightsJa[2]  votes=1 OBJ
before: wake・time・home・ride の おんどく！ おわりの e は よまない
- A* [level] → wake・time・home・ride！ おわりの e は よまない
    Remove 音読 (sentence reading) from the child-facing recap.

## L341 teacher.segments[10].subtitleEn  votes=1 OBJ
before: Read in chunks. I wake up at six. I ride my bike. I get home at five.
- B* [level] → Listen and say. I wake up at six. I ride my bike. I get home at five.
    Keep subtitle matched to say.

## L342 recap.highlightsJa[2]  votes=1 OBJ
before: train・street・teach・road の おんどく！ 2つの もじで 1つの おと
- A* [level] → train・street・teach・road！ 2つの もじで 1つの おと
    Remove 音読 from the child-facing recap.

## L342 teacher.segments[10].subtitleEn  votes=1 OBJ
before: Now read in chunks. I take a train. I walk down the street. Teachers teach here. Train, street, teach, road!
- B* [level] → Now listen and say. I take a train. I walk down the street. Teachers teach here. Train, street, teach, road!
    Keep subtitle matched to say.

## L343 recap.highlightsJa[2]  votes=1 OBJ
before: school・room・house・out の おんどく！
- A* [level] → school・room・house・out の おと！
    Remove 音読 from the child-facing recap.

## L343 teacher.segments[10].subtitleEn  votes=1 OBJ
before: Now read in chunks. I go to school. I clean my room. I go out of the house. School, room, house, out!
- B* [level] → Now listen and say. I go to school. I clean my room. I go out of the house. School, room, house, out!
    Keep subtitle matched to say.

## L344 recap.highlightsJa[2]  votes=1 OBJ
before: park・sport・first・turn の おんどく！
- A* [level] → park・sport・first・turn の おと！
    Remove 音読 from the child-facing recap.

## L344 teacher.segments[10].subtitleEn  votes=1 OBJ
before: Now read in chunks. My first sport is soccer. We play in the park. Turn and kick! Park, sport, first, turn!
- B* [level] → Now listen and say. My first sport is soccer. We play in the park. Turn and kick! Park, sport, first, turn!
    Keep subtitle matched to say.

## L345 recap.highlightsJa[2]  votes=1 OBJ
before: name・green・noon・morning の ふりかえりおんどく
- A* [level] → name・green・noon・morning の おとの ふりかえり
    Remove 音読 from the child-facing recap.

## L345 teacher.segments[10].subtitleEn  votes=1 OBJ
before: Now read like a speech. Good morning! My name is Riko. I eat lunch at noon. I like green.
- B* [level] → Now say it like a speech. Good morning! My name is Riko. I eat lunch at noon. I like green.
    Keep subtitle matched to say.

## L357 conversation.rolePlay.turns[4].answers[0].en  votes=1 OBJ
before: I want to join a club.
- A* [level] → I want to join a soccer team.
    Our child is a 2nd grader going into 3rd grade; school clubs (ぶかつ) assume junior high.

## L359 teacher.segments[7].say  votes=1 OBJ
before: Birimo has a question, too. How do you say pan in English? Then he answers it himself. Bread! じぶんで こたえちゃった！
- C* [tts] → Birimo has a question, too. How do you say パン in English? Then he answers it himself. Bread! じぶんで こたえちゃった！
    English TTS reads 'pan' as the English word pan (frying pan), so the joke and the meaning are lost; write it in katakana

## L331 teacher.segments[9].say  votes=1
before: Sight word time! Are. Was. Were. All friends of am and is. Careful! The word where is different. ウェア じゃないよ。
- C [tts] → Sight word time! Are. Was. Were. All friends of am and is. Careful! The word where is different. were は ウェア じゃないよ。
    Spoken right after 'where', 'ウェア じゃないよ' sounds like 'where' is not said ウェア, which is wrong. Naming 'were' makes it clear.

## L333 conversation.rolePlay.turns[4].answers[0].reply.en  votes=1
before: OK! Let's run!
- A [kid] → OK! Let's go in!
    A US teacher would not model running to class in the hallway; keep it safe.

## L333 conversation.rolePlay.turns[4].answers[0].reply.ja  votes=1
before: よし！ はしろう！
- A [kid] → よし！ なかに はいろう！
    Match the en fix (no running in school hallways).

## L334 teacher.segments[1].say  votes=1
before: Today's goal. Introduce a friend with more details. This is my friend. She likes music. He can run fast. he・she なら likes の s！
- C [tts] → Today's goal. Introduce a friend with more details. This is my friend. She likes music. He can run fast. he や she なら、likes の s！
    TTS gives '・' between English words no pause, so it can come out as 'heshe'. Spoken や plus a comma reads clearly.

## L334 teacher.segments[8].say  votes=1
before: Here's the point. I like music. She likes music. For he or she, add an S. With can, no S. He can run. ひとりの he・she は s を つけてね。
- C [tts] → Here's the point. I like music. She likes music. For he or she, add an S. With can, no S. He can run. he や she の ときは s を つけてね。
    'he・she' runs together in TTS. Also 'ひとりの he・she' is odd, because he and she always mean one person.

## L336 teacher.segments[17].say  votes=1
before: Your turn! Do you like basketball? Yes, I do, or No, I don't. Then, I like... どんな ぶかつでも いいよ。
- B [ja] → Your turn! Do you like basketball? Yes, I do, or No, I don't. Then, I like... すきな ものなら なんでも いいよ。
    The child completes 'I like...' with a sport/thing, not a club; a 2nd grader has no ぶかつ.

## L336 teacher.segments[17].subtitleJa  votes=1
before: あなたの ばん！ バスケは すき？ Yes, I do. か No, I don't. それから I like…。どんな ぶかつでも いいよ。
- B [ja] → あなたの ばん！ バスケは すき？ Yes, I do. か No, I don't. それから I like…。すきな ものなら なんでも いいよ。
    Same as say.

## L336 teacher.segments[10].say  votes=1
before: Bad, min, ton. Pi, a, no. Now put them together. Basketball, volleyball, badminton, piano. Your turn!
- C [tts] → Bad, min, ton. Pee, ah, no. Now put them together. Basketball, volleyball, badminton, piano. Your turn!
    English TTS reads 'Pi' as 'pie' and a lone 'a' as 'uh/ay', so the syllables don't match how piano is said. The subtitle can keep the spelling pi・a・no.

## L337 conversation.rolePlay.turns[0].answers[0].reply.en  votes=1
before: Wow! You're fast!
- A [objective] → Wow! Cool!
    'I can type my name' says nothing about speed; the praise doesn't fit the answer.

## L337 conversation.rolePlay.turns[0].answers[0].reply.ja  votes=1
before: すごい！ はやいね！
- A [objective] → すごい！ かっこいい！
    Match the en fix.

## L337 teacher.segments[9].say  votes=1
before: Clap the parts! Com, pu, ter. Ba, na, na. Three parts each. Say the strong part loud. ba NA na! つよい ところに きを つけて。
- C [tts] → Clap the parts! Com, pu, ter. Ba, na, na. Three parts each. Say the strong part loud. ba-NA-na! つよい ところに きを つけて。
    TTS can spell a separate all-caps 'NA' as the letters N-A. Hyphens keep it as one word with stress (check the audio).

## L337 teacher.segments[18].say  votes=1
before: Quiz time! Where is the strong part? A, BA na na. Or B, ba NA na. Which one?
- C [tts] → Quiz time! Where is the strong part? A, BA-na-na. Or B, ba-NA-na. Which one?
    Separate all-caps syllables 'BA' and 'NA' may be read as letters (B-A, N-A), which ruins the stress quiz. Hyphenate, and check the audio.

## L337 teacher.segments[19].say  votes=1
before: It's B! ba NA na. Banana! You sound like a native speaker! えいごらしい ひびき！
- C [tts] → It's B! ba-NA-na. Banana! You sound like a native speaker! えいごらしい ひびき！
    Same problem as the other segments: all-caps 'NA' may be spelled out as letters by TTS.

## L338 teacher.segments[9].say  votes=1
before: Big words today! Four claps each. Wa, ter, mel, on. Hel, i, cop, ter. てを 4かい たたこう！
- C [tts] → Big words today! Four claps each. Wa, ter, mel, on. Hel, ih, cop, ter. てを 4かい たたこう！
    A lone 'i' is read as the pronoun 'eye', giving 'Hel, eye, cop, ter', which is wrong for helicopter.

## L338 teacher.segments[10].say  votes=1
before: Cal, cu, la, tor. Cat, er, pil, lar. Now say them fast. Watermelon, helicopter, calculator, caterpillar. Your turn!
- C [tts] → Cal, cue, lay, tor. Cat, er, pil, lar. Now say them fast. Watermelon, helicopter, calculator, caterpillar. Your turn!
    TTS may read 'cu' as 'see-you' or 'koo' and 'la' as 'lah'. Calculator is cal-cu-LAY-tor, so the parts should sound like that.

## L339 teacher.segments[7].say  votes=1
before: Haru says, I can't draw well, but I like colors. His picture is a big rainbow blob. Riko claps. It's fantastic! I like your flowers, Kiko. ハルくんの にじも すてき！
- A [kid] → Haru says, I can't draw well, but I like colors. His picture is a big, bright rainbow. Riko claps. It's fantastic! I like your flowers, Kiko. ハルくんの にじも すてき！
    'Blob' sounds like teasing a child's art; a warm US teacher would describe it kindly. Update subtitleEn likewise.

## L339 teacher.segments[7].subtitleJa  votes=1
before: ハルくん「えは にがてだけど、いろは すき。」 ハルくんの えは おおきな にじいろの かたまり。リコちゃんが はくしゅ。「すばらしい！ キコの おはなの え、すてき！」 ハルくんの にじも すてき！
- A [kid] → ハルくん「えは にがてだけど、いろは すき。」 ハルくんの えは おおきな にじ。リコちゃんが はくしゅ。「すばらしい！ キコの おはなの え、すてき！」 ハルくんの にじも すてき！
    Match the say fix.

## L339 teacher.segments[9].say  votes=1
before: Count the parts! Pen, cil. Two. Fan, tas, tic. Three. Beau, ti, ful. Three. El, e, va, tor. Four! ことばで かずが ちがうよ。
- C [tts] → Count the parts! Pen, sil. Two. Fan, tas, tic. Three. Byoo, ti, ful. Three. El, e, vay, tor. Four! ことばで かずが ちがうよ。
    TTS reads 'Beau' as 'bow/boh' (it should be byoo), 'cil' may come out as 'kil', and 'va' as 'vah'. The subtitles can keep the spellings.

## L340 teacher.segments[1].say  votes=1
before: Today's goal. Answer, Do you like tennis? And, Can you cook? Then choose a club. I want to join the basketball club! do・can・want を ぜんぶ つかおう。
- C [tts] → Today's goal. Answer, Do you like tennis? And, Can you cook? Then choose a club. I want to join the basketball club! do、can、want を ぜんぶ つかおう。
    '・' between English words gives no pause in TTS, so it can come out as 'docanwant'. Commas give clear pauses.

## L342 teacher.segments[3].say  votes=1
before: Floor. First floor, second floor, third floor. Up, up, up! floor は なんかいの かい。 Floor!
- C [tts] → Floor. First floor, second floor, third floor. Up, up, up! floor は 1かい、2かいの かい だよ。 Floor!
    Heard aloud without the subtitle's quote marks, 'なんかいの かい' sounds like nonsense ('how many times'). Real examples make the meaning clear.

## L342 teacher.segments[9].say  votes=1
before: Reading time! Two letters, one sound. A I says ay, train. E E and E A say ee, street, teach. O A says oh, road. ふたつの もじで ひとつの おと！
- C [tts] → Reading time! Two letters, one sound. A I says A, like train. E E and E A say E, like street, teach. O A says O, like road. ふたつの もじで ひとつの おと！
    English TTS often reads 'ay' as 'eye', which teaches the wrong sound. Using the letter names (A / E / O) gives exactly the long vowel.

## L343 teacher.segments[2].say  votes=1
before: Lunch. Rice, soup and milk. Itadakimasu! lunch は きゅうしょく。 Lunch!
- C [tts] → Lunch. Rice, soup and milk. いただきます！ lunch は きゅうしょく。 Lunch!
    Romaji 'Itadakimasu' inside an English run is likely read with an English accent ('eye-ta-da...'). Kana makes TTS say it in Japanese.

## L346 conversation.rolePlay.turns[4].answers[1].reply.en  votes=1
before: Me too! Let's play again!
- A [en] → Me too! Let's play together!
    "Again" implies Riko and the child already played tennis together; "together" fits.

## L346 conversation.rolePlay.turns[4].answers[1].reply.ja  votes=1
before: わたしも！ また やろうね！
- A [en] → わたしも！ いっしょに やろうね！
    Keep in sync with the en fix (play together, not again).

## L346 phonics.tipJa  votes=1
before: おんどく：「I visited my grandma. We played on the beach. We watched fireworks.」 played（ド）、watched（ト）、visited（イド）、enjoyed（ド）。-ed の 3つの おとを おもいだそう！
- A [level] → いってみよう：「I visited my grandma. We played on the beach. We watched fireworks.」 played（ド）、watched（ト）、visited（イド）、enjoyed（ド）。-ed の 3つの おとを おもいだそう！
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L346 teacher.segments[9].subtitleJa  votes=1
before: おんどくの じかん！ -ed には 3つの おとが あるよ。played は「ド」。watched は「ト」。visited は「イド」。enjoyed は「ド」。ド・ト・イド だよ。
- A [level] → おとの じかん！ -ed には 3つの おとが あるよ。played は「ド」。watched は「ト」。visited は「イド」。enjoyed は「ド」。ド・ト・イド だよ。
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L346 teacher.segments[9].subtitleEn  votes=1
before: Reading time! E D has three sounds. Played, d. Watched, t. Visited, id. Enjoyed, d.
- A [level] → Sound time! E D has three sounds. Played, d. Watched, t. Visited, id. Enjoyed, d.
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L346 teacher.segments[10].subtitleJa  votes=1
before: まとまりで よもう。I visited my grandma. We played on the beach. We watched fireworks. played、watched、visited、enjoyed！ さいごの おとに ちゅうい！
- A [level] → まとまりで いおう。I visited my grandma. We played on the beach. We watched fireworks. played、watched、visited、enjoyed！ さいごの おとに ちゅうい！
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L346 teacher.segments[10].subtitleEn  votes=1
before: Now read in chunks. I visited my grandma. We played on the beach. We watched fireworks. Played, watched, visited, enjoyed!
- A [level] → Now say it in chunks. I visited my grandma. We played on the beach. We watched fireworks. Played, watched, visited, enjoyed!
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L346 teacher.segments[20].say  votes=1
before: What a sunny lesson! You can ask, Where did you go? You can say, I went to... and I played... And you read three E D sounds! Next, talk with Riko! このあと リコちゃんと おはなし してみてね。 Bye-bye!
- A [level] → What a sunny lesson! You can ask, Where did you go? You can say, I went to... and I played... And you said three E D sounds! Next, talk with Riko! このあと リコちゃんと おはなし してみてね。 Bye-bye!
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L346 teacher.segments[20].subtitleJa  votes=1
before: おひさまみたいな じゅぎょう！「どこへ いった？」と きけるよ。I went to と I played が いえるよ。-ed の 3つの おとも よめたね！ このあと リコちゃんと おはなし してみてね。バイバイ！
- A [level] → おひさまみたいな じゅぎょう！「どこへ いった？」と きけるよ。I went to と I played が いえるよ。-ed の 3つの おとも いえたね！ このあと リコちゃんと おはなし してみてね。バイバイ！
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L346 teacher.segments[20].subtitleEn  votes=1
before: What a sunny lesson! You can ask, Where did you go? You can say, I went to... and I played... And you read three E D sounds! Next, talk with Riko! Bye-bye!
- A [level] → What a sunny lesson! You can ask, Where did you go? You can say, I went to... and I played... And you said three E D sounds! Next, talk with Riko! Bye-bye!
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L347 phonics.tipJa  votes=1
before: おんどく：「I saw a giant panda in the city. I drew it on this page.」 c の あとに e・i・y で「ス」、g の あとに e・i・y で「ジ」。
- A [level] → いってみよう：「I saw a giant panda in the city. I drew it on this page.」 c の あとに e・i・y で「ス」、g の あとに e・i・y で「ジ」。
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L347 teacher.segments[9].subtitleJa  votes=1
before: おんどくの じかん！ c と g は やわらかく なる ことが あるよ。e・i・y の まえで c は「ス」。city、dance。g は「ジ」。page、giant。ス と ジ の やわらかい おと！
- A [level] → おとの じかん！ c と g は やわらかく なる ことが あるよ。e・i・y の まえで c は「ス」。city、dance。g は「ジ」。page、giant。ス と ジ の やわらかい おと！
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L347 teacher.segments[9].subtitleEn  votes=1
before: Reading time! C and G can be soft. Before E, I or Y, C says s. City, dance. G says j. Page, giant.
- A [level] → Sound time! C and G can be soft. Before E, I or Y, C says s. City, dance. G says j. Page, giant.
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L347 teacher.segments[10].subtitleJa  votes=1
before: まとまりで よもう。I saw a giant panda in the city. I drew it on this page. city、dance、page、giant！ やさしく よもう。
- A [level] → まとまりで いおう。I saw a giant panda in the city. I drew it on this page. city、dance、page、giant！ やさしく いおう。
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L347 teacher.segments[10].subtitleEn  votes=1
before: Now read in chunks. I saw a giant panda in the city. I drew it on this page. City, dance, page, giant!
- A [level] → Now say it in chunks. I saw a giant panda in the city. I drew it on this page. City, dance, page, giant!
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L347 teacher.segments[20].say  votes=1
before: Click! A photo of you all, smiling! You can ask, What did you see? You can say, I saw... and It was... And you read soft C and G! Next, talk with Kiko! このあと キコちゃんと おはなし してみてね。 See you!
- A [level] → Click! A photo of you all, smiling! You can ask, What did you see? You can say, I saw... and It was... And you said soft C and G! Next, talk with Kiko! このあと キコちゃんと おはなし してみてね。 See you!
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L347 teacher.segments[20].subtitleJa  votes=1
before: カシャッ！ みんなの えがおの しゃしん！「なにを みた？」と きけるよ。I saw と It was が いえるよ。やわらかい c と g も よめたね！ このあと キコちゃんと おはなし してみてね。またね！
- A [level] → カシャッ！ みんなの えがおの しゃしん！「なにを みた？」と きけるよ。I saw と It was が いえるよ。やわらかい c と g も いえたね！ このあと キコちゃんと おはなし してみてね。またね！
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L347 teacher.segments[20].subtitleEn  votes=1
before: Click! A photo of you all, smiling! You can ask, What did you see? You can say, I saw... and It was... And you read soft C and G! Next, talk with Kiko! See you!
- A [level] → Click! A photo of you all, smiling! You can ask, What did you see? You can say, I saw... and It was... And you said soft C and G! Next, talk with Kiko! See you!
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L348 phonics.tipJa  votes=1
before: おんどく：「We ate a little cake at the table. I was happy.」 happy の y は「イー」、fly の y は「アイ」、little・table の -le は かるく「ル」。
- A [level] → いってみよう：「We ate a little cake at the table. I was happy.」 happy の y は「イー」、fly の y は「アイ」、little・table の -le は かるく「ル」。
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L348 recap.highlightsJa[2]  votes=1
before: happy・fly・little・table の おんどく！
- A [level] → happy・fly・little・table の おと！
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L348 teacher.segments[9].subtitleJa  votes=1
before: おんどくの じかん！ おわりの y。happy は「イー」。fly は「アイ」。そして おわりの le は かるい「ル」。little、table。y は イー か アイ だよ。
- A [level] → おとの じかん！ おわりの y。happy は「イー」。fly は「アイ」。そして おわりの le は かるい「ル」。little、table。y は イー か アイ だよ。
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L348 teacher.segments[9].subtitleEn  votes=1
before: Reading time! Y at the end. Happy, ee. Fly, eye. And L E at the end is a soft l. Little, table.
- A [level] → Sound time! Y at the end. Happy, ee. Fly, eye. And L E at the end is a soft l. Little, table.
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L348 teacher.segments[10].subtitleJa  votes=1
before: まとまりで よもう。We ate a little cake at the table. I was happy. happy、fly、little、table！ たのしく よもう。
- A [level] → まとまりで いおう。We ate a little cake at the table. I was happy. happy、fly、little、table！ たのしく いおう。
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L348 teacher.segments[10].subtitleEn  votes=1
before: Now read in chunks. We ate a little cake at the table. I was happy. Happy, fly, little, table!
- A [level] → Now say it in chunks. We ate a little cake at the table. I was happy. Happy, fly, little, table!
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L348 teacher.segments[20].say  votes=1
before: Yum, what a tasty lesson! You can ask, What did you eat? You can say, I ate... and It was delicious. And you read happy, fly, little and table! Next, talk with Birimo! このあと ビリモと おはなし してみてね。 Bye-bye!
- A [level] → Yum, what a tasty lesson! You can ask, What did you eat? You can say, I ate... and It was delicious. And you said happy, fly, little and table! Next, talk with Birimo! このあと ビリモと おはなし してみてね。 Bye-bye!
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L348 teacher.segments[20].subtitleJa  votes=1
before: おいしい じゅぎょうだったね！「なにを たべた？」と きけるよ。I ate と It was delicious が いえるよ。happy、fly、little、table も よめたね！ このあと ビリモと おはなし してみてね。バイバイ！
- A [level] → おいしい じゅぎょうだったね！「なにを たべた？」と きけるよ。I ate と It was delicious が いえるよ。happy、fly、little、table も いえたね！ このあと ビリモと おはなし してみてね。バイバイ！
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L348 teacher.segments[20].subtitleEn  votes=1
before: Yum, what a tasty lesson! You can ask, What did you eat? You can say, I ate... and It was delicious. And you read happy, fly, little and table! Next, talk with Birimo! Bye-bye!
- A [level] → Yum, what a tasty lesson! You can ask, What did you eat? You can say, I ate... and It was delicious. And you said happy, fly, little and table! Next, talk with Birimo! Bye-bye!
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L349 phonics.tipJa  votes=1
before: おんどく：「In August, I saw the sea. I drew a picture. The birds flew away.」 aw・au は「オー」、ew は「ウー」。
- A [level] → いってみよう：「In August, I saw the sea. I drew a picture. The birds flew away.」 aw・au は「オー」、ew は「ウー」。
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L349 recap.highlightsJa[2]  votes=1
before: saw・August・drew・flew の おんどく！
- A [level] → saw・August・drew・flew の おと！
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L349 teacher.segments[9].subtitleJa  votes=1
before: おんどくの じかん！ aw と au は「オー」、おおきな あくびみたいに。saw、August。ew は「ウー」。drew、flew。オー と ウー だよ。
- A [level] → おとの じかん！ aw と au は「オー」、おおきな あくびみたいに。saw、August。ew は「ウー」。drew、flew。オー と ウー だよ。
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L349 teacher.segments[9].subtitleEn  votes=1
before: Reading time! A W and A U say aw, like a big yawn. Saw, August. E W says oo. Drew, flew.
- A [level] → Sound time! A W and A U say aw, like a big yawn. Saw, August. E W says oo. Drew, flew.
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L349 teacher.segments[10].subtitleJa  votes=1
before: まとまりで よもう。In August, I saw the sea. I drew a picture. The birds flew away. saw、August、drew、flew！ ゆっくり よもう。
- A [level] → まとまりで いおう。In August, I saw the sea. I drew a picture. The birds flew away. saw、August、drew、flew！ ゆっくり いおう。
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L349 teacher.segments[10].subtitleEn  votes=1
before: Now read in chunks. In August, I saw the sea. I drew a picture. The birds flew away. Saw, August, drew, flew!
- A [level] → Now say it in chunks. In August, I saw the sea. I drew a picture. The birds flew away. Saw, August, drew, flew!
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L349 teacher.segments[20].say  votes=1
before: Three cheers for you! You can ask, How was it? You can say, It was fun, and We had a stage show. And you read saw, August, drew and flew! Next, talk with Haru! このあと ハルくんと おはなし してみてね。 See you!
- A [level] → Three cheers for you! You can ask, How was it? You can say, It was fun, and We had a stage show. And you said saw, August, drew and flew! Next, talk with Haru! このあと ハルくんと おはなし してみてね。 See you!
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L349 teacher.segments[20].subtitleJa  votes=1
before: みんなに フレー、フレー、フレー！「どうだった？」と きけるよ。It was fun や We had a stage show が いえるよ。saw、August、drew、flew も よめたね！ このあと ハルくんと おはなし してみてね。またね！
- A [level] → みんなに フレー、フレー、フレー！「どうだった？」と きけるよ。It was fun や We had a stage show が いえるよ。saw、August、drew、flew も いえたね！ このあと ハルくんと おはなし してみてね。またね！
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L349 teacher.segments[20].subtitleEn  votes=1
before: Three cheers for you! You can ask, How was it? You can say, It was fun, and We had a stage show. And you read saw, August, drew and flew! Next, talk with Haru! See you!
- A [level] → Three cheers for you! You can ask, How was it? You can say, It was fun, and We had a stage show. And you said saw, August, drew and flew! Next, talk with Haru! See you!
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L349 teacher.segments[8].say  votes=1
before: Here's the point. How was asks for a feeling. Answer, It was fun! It was exciting! It was great! どうだった？ には きもちで こたえよう。
- C [tts] → Here's the point. How was it? That asks for a feeling. Answer, It was fun! It was exciting! It was great! どうだった？ には きもちで こたえよう。
    Spoken without quotes, 'How was asks for a feeling' sounds like a broken sentence; make the question a sentence of its own

## L349 teacher.segments[19].say  votes=1
before: It's A! How was wants a feeling. Exciting! You're on fire! ナイス！
- C [tts] → It's A! That question wants a feeling. Exciting! You're on fire! ナイス！
    'How was wants a feeling' is garbled when heard aloud (no quotes in audio)

## L350 phonics.tipJa  votes=1
before: ふりかえりおんどく：「It was sunny. We jumped and ran. I ate rice balls. I can draw it in my diary.」 jumped（ト）、rice（ス）、sunny（イー）、draw（オー）。
- A [level] → ふりかえり：「It was sunny. We jumped and ran. I ate rice balls. I can draw it in my diary.」 jumped（ト）、rice（ス）、sunny（イー）、draw（オー）。
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L350 teacher.segments[10].subtitleJa  votes=1
before: まとまりで よもう。It was sunny. We jumped and ran. I ate rice balls. I can draw it in my diary. いっきに よもう！
- A [level] → まとまりで いおう。It was sunny. We jumped and ran. I ate rice balls. I can draw it in my diary. いっきに いおう！
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L350 teacher.segments[10].subtitleEn  votes=1
before: Now read in chunks. It was sunny. We jumped and ran. I ate rice balls. I can draw it in my diary.
- A [level] → Now say it in chunks. It was sunny. We jumped and ran. I ate rice balls. I can draw it in my diary.
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L350 teacher.segments[20].say  votes=1
before: That's our show! You can talk about your year with went, saw, ate and was. You read jumped, rice, sunny and draw, too! Next, talk with Riko! このあと リコちゃんと おはなし してみてね。 Thanks for watching, see you!
- A [level] → That's our show! You can talk about your year with went, saw, ate and was. You said jumped, rice, sunny and draw, too! Next, talk with Riko! このあと リコちゃんと おはなし してみてね。 Thanks for watching, see you!
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L350 teacher.segments[20].subtitleJa  votes=1
before: ばんぐみは ここまで！ went、saw、ate、was で 1ねんの ことを はなせるね。jumped、rice、sunny、draw も よめたね！ このあと リコちゃんと おはなし してみてね。みてくれて ありがとう、またね！
- A [level] → ばんぐみは ここまで！ went、saw、ate、was で 1ねんの ことを はなせるね。jumped、rice、sunny、draw も いえたね！ このあと リコちゃんと おはなし してみてね。みてくれて ありがとう、またね！
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L350 teacher.segments[20].subtitleEn  votes=1
before: That's our show! You can talk about your year with went, saw, ate and was. You read jumped, rice, sunny and draw, too! Next, talk with Riko! Thanks for watching, see you!
- A [level] → That's our show! You can talk about your year with went, saw, ate and was. You said jumped, rice, sunny and draw, too! Next, talk with Riko! Thanks for watching, see you!
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L350 teacher.segments[9].say  votes=1
before: Sound review! Jumped, the E D says t. Rice, soft C says s. Sunny, Y says ee. Draw, A W says aw. 4つの おとを ふりかえろう！
- C [tts] → Sound review! Jumped, the E D says ト. Rice, soft C says ス. Sunny, Y says イー. Draw, A W says オー. 4つの おとを ふりかえろう！
    TTS reads 't', 's', 'ee' as letter names; katakana gives the intended sounds

## L350 teacher.segments[0].subtitleJa  votes=1
before: ライト！ ミュージック！ 1ねんの トークショーへ ようこそ！ ことし 1ねんを ふりかえろう！ 1ねんを ふりかえろう！
- C [ja] → ライト！ ミュージック！ 1ねんの トークショーへ ようこそ！ ことし 1ねんを ふりかえろう！
    Same phrase shown twice in a row in the subtitle

## L351 phonics.tipJa  votes=1
before: who は「フー」。wh だけど「フ」と よむ とくべつな ことば！ what は「ワット」。want（ウォント）・how（ハウ）と くらべて よもう。
- A [level] → who は「フー」。wh だけど「フ」と よむ とくべつな ことば！ what は「ワット」。want（ウォント）・how（ハウ）と くらべて いおう。
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L351 teacher.segments[9].subtitleJa  votes=1
before: サイトワードの じかん！ w・h・o で who。wh で はじまるけど、ふくろうみたいに「フー」と よむよ。w・h・a・t で what。who は「フー」だよ。
- A [level] → サイトワードの じかん！ w・h・o で who。wh で はじまるけど、ふくろうみたいに「フー」と いうよ。w・h・a・t で what。who は「フー」だよ。
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L352 phonics.tipJa  votes=1
before: when は「ウェン」、where は「ウェア」。then（ゼン）・there（ゼア）と にてるね。wh は「ウ」、th は したを かるく かんで よもう。
- A [level] → when は「ウェン」、where は「ウェア」。then（ゼン）・there（ゼア）と にてるね。wh は「ウ」、th は したを かるく かんで いおう。
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L353 teacher.segments[17].subtitleJa  votes=1
before: あなたの ばん！ すきな きせつを えらんで。I like summer because…。どんな りゆうでも いいよ！ どんな りゆうでも いいよ。
- C [ja] → あなたの ばん！ すきな きせつを えらんで。I like summer because…。どんな りゆうでも いいよ！
    Same sentence shown twice in a row in the subtitle

## L354 conversation.rolePlay.turns[1].answers[0].ja  votes=1
before: ブラジルに いきたい。そこで サッカーが みられるから。
- A [ja] → ブラジルに いきたい。そこで サッカーが みられるよ。
    en has no "because"; から adds a reason clause that is not in the English line.

## L354 conversation.rolePlay.turns[1].answers[1].ja  votes=1
before: ハワイに いきたい。そこで およげるから。
- A [ja] → ハワイに いきたい。そこで およげるよ。
    en has no "because"; から adds a reason clause that is not in the English line.

## L354 recap.highlightsJa[2]  votes=1
before: who・what・when・where・why・how を よめたね
- A [level] → who・what・when・where・why・how を いえたね
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L354 teacher.segments[10].subtitleJa  votes=1
before: はやよみ！ わたしが ゆびさしたら よんでね。why！ where！ who！ how！ when！ what！
- A [level] → スピード ラウンド！ わたしが ゆびさしたら いってね。why！ where！ who！ how！ when！ what！
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L354 teacher.segments[10].subtitleEn  votes=1
before: Fast reading! I point, you read. Why! Where! Who! How! When! What!
- A [level] → Speed round! I point, you say it. Why! Where! Who! How! When! What!
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L354 school.expressions[1].ja  votes=1
before: 1ねんは どうでしたか。― さいこうでした。
- B [consistency] → ことしは どうでしたか。― さいこうでした。
    For a 2nd grader, 1ねん easily reads as 'first grade'. The role-play in this lesson already says ことしは どうだった？ for the same question.

## L354 conversation.lines[5].ja  votes=1
before: ビリモ、1ねんは どうだった？
- B [consistency] → ビリモ、ことしは どうだった？
    Same as expressions[1]: ことし is clearer for a 2nd grader and matches the role-play wording.

## L354 teacher.segments[6].say  votes=1
before: I say, Final round! Use all six question words. Kiko starts. Haru, where do you want to go? I want to go to Brazil. Why do you want to go to Brazil? Because I like soccer!
- C [tts] → I say, Final round! Use all six question words. Kiko starts. Haru, where do you want to go? Haru says, I want to go to Brazil. Kiko asks, Why do you want to go to Brazil? Haru says, Because I like soccer!
    One voice reads four lines with no speaker tags; listeners cannot tell who asks and who answers (other segments use 'Haru says')

## L355 teacher.segments[10].say  votes=1
before: Read them with me! Friend, people, who, why. Faster! Friend, people, who, why. Great!
- A [level] → Say them with me! Friend, people, who, why. Faster! Friend, people, who, why. Great!
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L355 teacher.segments[10].subtitleJa  votes=1
before: いっしょに よもう！ friend、people、who、why。もっと はやく！ friend、people、who、why。いいね！
- A [level] → いっしょに いおう！ friend、people、who、why。もっと はやく！ friend、people、who、why。いいね！
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L355 teacher.segments[10].subtitleEn  votes=1
before: Read them with me! Friend, people, who, why. Faster! Friend, people, who, why. Great!
- A [level] → Say them with me! Friend, people, who, why. Faster! Friend, people, who, why. Great!
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L356 teacher.segments[10].say  votes=1
before: A tiny party story. Kiko said they were happy. It was fun! Now read with me. Was, were, said, they.
- A [level] → A tiny party story. Kiko said they were happy. It was fun! Now say them with me. Was, were, said, they.
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L356 teacher.segments[10].subtitleEn  votes=1
before: A tiny party story. Kiko said they were happy. It was fun! Now read with me. Was, were, said, they.
- A [level] → A tiny party story. Kiko said they were happy. It was fun! Now say them with me. Was, were, said, they.
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L356 quiz-template  votes=1
before: were は「ワー」。e が 2つ あるけど みじかく よむよ。where とは ちがう おと。もじを みたら すぐ よめるように しよう。
- B [quiz] → were は「ワー」。where（ウェア）とは ちがう おとだよ。
    'e が 2つ あるけど みじかく よむ' is confusing. The e's are not a team, and ワー is a long sound, not a short one (L356).

## L357 phonics.tipJa  votes=1
before: ふりかえり。cake（a_e）・rain（ai）・tree（ee）・moon（oo）。マジック e と ぼいんチーム、1ねんで たくさん よめるように なったね！
- A [level] → ふりかえり。cake（a_e）・rain（ai）・tree（ee）・moon（oo）。マジック e と ぼいんチーム、1ねんで たくさん いえるように なったね！
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L357 teacher.segments[10].say  votes=1
before: Read with me! Cake, rain, tree, moon. Cake and rain have the same sound! Your turn! Cake, rain, tree, moon.
- A [level] → Say them with me! Cake, rain, tree, moon. Cake and rain have the same sound! Your turn! Cake, rain, tree, moon.
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L357 teacher.segments[10].subtitleJa  votes=1
before: いっしょに よもう！ cake、rain、tree、moon。cake と rain は おなじ おと！ あなたの ばん！ cake、rain、tree、moon。
- A [level] → いっしょに いおう！ cake、rain、tree、moon。cake と rain は おなじ おと！ あなたの ばん！ cake、rain、tree、moon。
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L357 teacher.segments[10].subtitleEn  votes=1
before: Read with me! Cake, rain, tree, moon. Cake and rain have the same sound! Your turn! Cake, rain, tree, moon.
- A [level] → Say them with me! Cake, rain, tree, moon. Cake and rain have the same sound! Your turn! Cake, rain, tree, moon.
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L357 conversation.rolePlay.turns[0].answers[1].en  votes=1
before: I can read English books.
- B [level] → I can sing English songs.
    A 7-year-old in a no-reading course can't claim to read English books. Singing is real for them and still uses the target 'I can ~.'

## L357 conversation.rolePlay.turns[0].answers[1].ja  votes=1
before: えいごの ほんが よめるよ。
- B [level] → えいごの うたが うたえるよ。
    Matches the fixed en.

## L357 teacher.segments[9].say  votes=1
before: Vowel review! Cake. Magic e makes the letter a say its name. Rain. A and i team up. Tree. Double e says ee. Moon. Double o says oo. ながい おと だね。
- C [tts] → Vowel review! Cake. Magic E makes the letter A say its name. Rain. A and I team up. Tree. Double E says イー. Moon. Double O says ウー. ながい おと だね。
    TTS reads 'ee'/'oo' as letters or 'double o', and lowercase 'a' as the article 'uh'; capital letter names and katakana sounds read cleanly

## L358 teacher.segments[10].say  votes=1
before: Read with me! Star, corn, summer, hair. Now faster! Star, corn, summer, hair!
- A [level] → Say them with me! Star, corn, summer, hair. Now faster! Star, corn, summer, hair!
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L358 teacher.segments[10].subtitleJa  votes=1
before: いっしょに よもう！ star、corn、summer、hair。もっと はやく！ star、corn、summer、hair！
- A [level] → いっしょに いおう！ star、corn、summer、hair。もっと はやく！ star、corn、summer、hair！
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L358 teacher.segments[10].subtitleEn  votes=1
before: Read with me! Star, corn, summer, hair. Now faster! Star, corn, summer, hair!
- A [level] → Say them with me! Star, corn, summer, hair. Now faster! Star, corn, summer, hair!
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L358 teacher.segments[9].say  votes=1
before: R sound review! Star, ar. Corn, or. Summer, er. Hair, air. The R changes the vowel sound. r で おとが かわるね。
- C [tts] → R sound review! Star, A R. Corn, O R. Summer, E R. Hair, A I R. The R changes the vowel sound. r で おとが かわるね。
    TTS reads 'or' as the word or, 'er' as a hesitation 'uh', 'air' as the word air; spelling the letters is clear and the word carries the sound

## L359 teacher.segments[10].say  votes=1
before: Read with me! Helped, singer, biggest, city, happy. Your turn, super fast! Helped, singer, biggest, city, happy!
- A [level] → Say them with me! Helped, singer, biggest, city, happy. Your turn, super fast! Helped, singer, biggest, city, happy!
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L359 teacher.segments[10].subtitleJa  votes=1
before: いっしょに よもう！ helped、singer、biggest、city、happy。あなたの ばん、ちょう はやく！ helped、singer、biggest、city、happy！
- A [level] → いっしょに いおう！ helped、singer、biggest、city、happy。あなたの ばん、ちょう はやく！ helped、singer、biggest、city、happy！
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L359 teacher.segments[10].subtitleEn  votes=1
before: Read with me! Helped, singer, biggest, city, happy. Your turn, super fast! Helped, singer, biggest, city, happy!
- A [level] → Say them with me! Helped, singer, biggest, city, happy. Your turn, super fast! Helped, singer, biggest, city, happy!
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L359 teacher.segments[6].say  votes=1
before: I ring the bell. Question game time! What did you learn this year? Haru's hand shoots up. I learned many English words! Then Kiko asks, Why do you like English, Riko? Because I can talk with new friends.
- C [tts] → I ring the bell. Question game time! What did you learn this year? Haru's hand shoots up. I learned many English words! Then Kiko asks, Why do you like English, Riko? Riko says, Because I can talk with new friends.
    Riko's answer has no speaker tag, so in audio it sounds like Kiko continues

## L359 teacher.segments[9].say  votes=1
before: Word part review! Helped, the ed says t. Singer, a person who sings. Biggest, est means the most. City, soft c says s. Happy, y says ee. おわりに ちゅうもく！
- C [tts] → Word part review! Helped, the E D says ト. Singer, a person who sings. Biggest, E S T means the most. City, soft C says ス. Happy, Y says イー. おわりに ちゅうもく！
    TTS reads 'ed' as the name Ed, 'est' as a word, 't'/'s'/'ee' as letter names; spell letters, katakana for sounds

## L359 teacher.segments[19].say  votes=1
before: It's A, helped! Help, helped, t! Fantastic! ed の「ト」だね。
- C [tts] → It's A, helped! Help, helped, ト! Fantastic! ed の「ト」だね。
    Lone 't' is read as the letter name 'tee', not the /t/ sound

## L360 phonics.tipJa  votes=1
before: 360レッスンの そうまとめ！ because・who（サイトワード）、rain・green（ぼいんチーム）、park（ar）、played（-ed の ド）、bas-ket-ball（3つの まとまり）。1もじの おとから はじめて、ここまで よめるように なったよ！
- A [level] → 360レッスンの そうまとめ！ because・who（サイトワード）、rain・green（ぼいんチーム）、park（ar）、played（-ed の ド）、bas-ket-ball（3つの まとまり）。1もじの おとから はじめて、ここまで いえるように なったよ！
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L360 teacher.segments[10].say  votes=1
before: Read them all with me! Because, who, rain, green, park, played, basketball! Wow!
- A [level] → Say them all with me! Because, who, rain, green, park, played, basketball! Wow!
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L360 teacher.segments[10].subtitleJa  votes=1
before: いっしょに ぜんぶ よもう！ because、who、rain、green、park、played、basketball！ すごい！
- A [level] → いっしょに ぜんぶ いおう！ because、who、rain、green、park、played、basketball！ すごい！
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L360 teacher.segments[10].subtitleEn  votes=1
before: Read them all with me! Because, who, rain, green, park, played, basketball! Wow!
- A [level] → Say them all with me! Because, who, rain, green, park, played, basketball! Wow!
    Reading-aloud task/claim; grade 1-2 children do not read. Make it listen-and-say (keep say/subtitles in sync).

## L360 teacher.segments[9].say  votes=1
before: The big sound parade! Because and who, sight words. Rain and green, vowel teams. Park, ar. Played, the ed says d. And basketball. Bas, ket, ball! さいしょは 1もじの おと だったね。
- C [tts] → The big sound parade! Because and who, sight words. Rain and green, vowel teams. Park, A R. Played, the E D says ド. And basketball. Bas, ket, ball! さいしょは 1もじの おと だったね。
    TTS reads 'ar' unpredictably, 'ed' as the name Ed and 'd' as 'dee'

## L360 teacher.segments[17].say  votes=1
before: The very last quiz of Stage 1! Which word has the ar sound? A, park. Or B, green. Which one?
- C [tts] → The very last quiz of Stage 1! Which word has the A R sound? A, park. Or B, green. Which one?
    'the ar sound' may be read as 'are' or garbled; spell the letters
