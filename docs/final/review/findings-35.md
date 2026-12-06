# world 35: 指摘 149（欄 106・2人 いじょう 34・objective 25）

## L1024 conversation.rolePlay.turns[1].answers[1].reply.en  votes=3 OBJ
before: Only three! Most kids don't want more homework.
- A* [objective] → Only two! Most kids don't want more homework.
    Priya's survey (teacherScript reading) says only two children want more homework, and segment 8 says "Two out of twenty is only a few".
- B* [objective] → Only two! Most kids don't want more homework.
    Priya's survey says only two children want more homework (teacherScript, segment 8 'Two out of twenty').
- C* [objective] → Only two! Most kids don't want more homework.
    Priya's survey says only two students want more homework (teacherScript, segment 8: 'Two out of twenty is only a few').

## L1024 conversation.rolePlay.turns[1].answers[1].reply.ja  votes=3 OBJ
before: たった 3にん！ ほとんどの こは しゅくだいを ふやしたく ないんだ。
- A* [objective] → たった 2にん！ ほとんどの こは しゅくだいを ふやしたく ないんだ。
    Match the survey: only two children want more homework.
- B* [objective] → たった 2にん！ ほとんどの こは しゅくだいを ふやしたく ないんだ。
    Same number fix as the English reply (survey result is two).
- C* [objective] → たった 2にん！ ほとんどの こは しゅくだいを ふやしたく ないんだ。
    Should match the survey: two students, not three.

## L1033 teacher.segments[8].say  votes=3 OBJ
before: Here's the point. After responsible for, add ing. Washing, folding, feeding. And I partly agree means yes, a little.
- A* [objective] → Here's the point. After responsible for, add ing. Washing, folding, feeding. And I partly agree means yes to one part, but not all.
    "Partly" is not "a little"; L1023 taught it correctly as "yes to one part, but not all".
- B* [objective] → Here's the point. After responsible for, add ing. Washing, folding, feeding. And I partly agree means yes to one part, but not all.
    'Partly agree' means agreeing with one part, not agreeing a little; L1023 taught 'yes to one part, but not all'.
- C* [consistency] → Here's the point. After responsible for, add ing. Washing, folding, feeding. And I partly agree means yes to one part, but not all.
    'Partly' means agreeing with one part, not agreeing 'a little'. L1023 explains it correctly as 'yes to one part, but not all'. subtitleEn should match.

## L1033 teacher.segments[8].subtitleEn  votes=2 OBJ
before: Here's the point. After responsible for, add ing. Washing, folding, feeding. And I partly agree means yes, a little.
- A* [objective] → Here's the point. After responsible for, add ing. Washing, folding, feeding. And I partly agree means yes to one part, but not all.
    Match the corrected say.
- B* [objective] → Here's the point. After responsible for, add ing. Washing, folding, feeding. And I partly agree means yes to one part, but not all.
    Match the corrected say.

## L1033 teacher.segments[8].subtitleJa  votes=3 OBJ
before: ポイント。responsible for の あとは ing の かたち。washing、folding、feeding。I partly agree は「すこし さんせい」と いう いみ。
- A* [objective] → ポイント。responsible for の あとは ing の かたち。washing、folding、feeding。I partly agree は「ある ところは さんせい、でも ぜんぶでは ない」と いう いみ。
    Wrong meaning; use the L1023 explanation.
- B* [objective] → ポイント。responsible for の あとは ing の かたち。washing、folding、feeding。I partly agree は「ある ところは さんせい、でも ぜんぶでは ない」と いう いみ。
    Wrong meaning (すこし さんせい); use the L1023 explanation.
- C* [consistency] → ポイント。responsible for の あとは ing の かたち。washing、folding、feeding。I partly agree は「ある ところは さんせい、でも ぜんぶでは ない」と いう いみ。
    Same meaning fix, worded like L1023 segment 8.

## L1033 conversation.rolePlay.turns[2].answers[0].reply.en  votes=2 OBJ
before: I'm responsible for taking out the trash bags!
- A* [consistency] → I'm responsible for setting the table!
    Partner is Priya; her chore chart (the reading) says Priya sets the table and feeds the fish. Taking out the trash is Leo's job.
- C* [objective] → I'm responsible for setting the table!
    The partner is playing Priya. Her chore chart says she sets the table and feeds the fish; taking out the trash bags is Leo's job (teacherScript).

## L1033 conversation.rolePlay.turns[2].answers[0].reply.ja  votes=2 OBJ
before: ぼくは ゴミぶくろを だす かかり だよ！
- A* [consistency] → ぼくは テーブルを じゅんび する かかり だよ！
    Match Priya's chore chart.
- C* [objective] → ぼくは テーブルの じゅんびの かかり だよ！
    Matches Priya's chart, same as the en fix.

## L1033 conversation.rolePlay.turns[2].answers[1].reply.en  votes=3 OBJ
before: I water the plants every morning!
- A* [consistency] → I feed the fish every day!
    Priya's chart: Grandpa waters the plants, Priya feeds the fish.
- B* [objective] → I'm responsible for setting the table and feeding the fish!
    The partner is playing Priya; her chore chart says Priya sets the table and feeds the fish (Grandpa waters the plants). The new line also uses the target pattern.
- C* [objective] → I feed the fish every day!
    The child asked 'Priya, what are you responsible for?' On Priya's chart, Grandpa waters the plants and Priya feeds the fish.

## L1033 conversation.rolePlay.turns[2].answers[1].reply.ja  votes=3 OBJ
before: まいあさ しょくぶつに みずを あげて いるよ！
- A* [consistency] → まいにち さかなに えさを あげて いるよ！
    Match Priya's chore chart.
- B* [objective] → ぼくは テーブルの じゅんびと さかなの えさやりの かかり だよ！
    Match the English fix (Priya's chores from the chart; partner speaks as ぼく in this role-play).
- C* [objective] → まいにち さかなに えさを あげて いるよ！
    Matches Priya's chart, same as the en fix.

## L1035 conversation.aiTask.goalJa  votes=3 OBJ
before: キコが オリーブの まえでの やくを するよ。オリーブの まえで We have the right to ～, and we should ～. を つかって 短い 発表を しよう。Can you give me an example? と きかれたら れいを 言おう
- A* [objective] → キコが オリーブの やくを するよ。オリーブの まえで We have the right to ～, and we should ～. を つかって 短い 発表を しよう。Can you give me an example? と きかれたら れいを 言おう
    「オリーブの まえでの やく」 is broken Japanese; Kiko plays Olive (starterEn: Let's pretend I'm Olive).
- B* [objective] → キコが オリーブの やくを するよ。オリーブの まえで We have the right to ～, and we should ～. を つかって 短い 発表を しよう。Can you give me an example? と きかれたら れいを 言おう
    「オリーブの まえでの やく」 is broken Japanese; Kiko plays Olive.
- C* [objective] → キコが オリーブの やくを するよ。オリーブの まえで We have the right to ～, and we should ～. を つかって 短い 発表を しよう。Can you give me an example? と きかれたら れいを 言おう
    「オリーブの まえでの やく」 is broken Japanese. Kiko plays Olive, as in the other goalJa lines.

## L1043 teacher.segments[10].say  votes=2 OBJ
before: Struct means build. Construct means build together. Your turn! Respect. Contradict. Construct.
- A* [objective] → Struct means build. Con means together. Construct means put together and build. Your turn! Respect. Contradict. Construct.
    'Construct means build together' is a wrong meaning (it means to build/put together, not to build with others); teacherScript says 'To construct means to build.'
- B* [objective] → Struct means build. Construct means to build, or put together. Your turn! Respect. Contradict. Construct.
    construct does not mean 'build together' (teacherScript/tipJa correctly say 'to build/くみたてる'); wrong meaning taught.

## L1043 teacher.segments[10].subtitleEn  votes=2 OBJ
before: Struct means build. Construct means build together. Your turn! Respect. Contradict. Construct.
- A* [objective] → Struct means build. Con means together. Construct means put together and build. Your turn! Respect. Contradict. Construct.
    Same as say: wrong meaning of construct.
- B* [objective] → Struct means build. Construct means to build, or put together. Your turn! Respect. Contradict. Construct.
    Match the corrected say.

## L1043 teacher.segments[10].subtitleJa  votes=2 OBJ
before: struct は「たてる」。construct は いっしょに くみたてる こと。あなたの ばん！ respect。contradict。construct。
- A* [objective] → struct は「たてる」。con は「いっしょに」。construct は くみたてて たてる こと。あなたの ばん！ respect。contradict。construct。
    Match the fixed say; construct does not mean building together with someone.
- B* [objective] → struct は「たてる」。construct は たてる こと、くみたてる こと。あなたの ばん！ respect。contradict。construct。
    Same wrong meaning ('build together') in the subtitle.

## L1046 tpr[3].action  votes=2 OBJ
before: じぶんの 意見に あわせて 片手を あげる
- A* [objective] → じぶんの 意見に あわせて かた手を あげる
    片 is a grade-6 kanji; should be kana for L1001-1200.
- B* [objective] → じぶんの 意見に あわせて かた手を あげる
    片 is a grade-6 kanji; should be kana for L1001-1200.

## L1021 conversation.rolePlay.turns[0].partner.ja  votes=2
before: ぼくは ぎちょうの オリーブって ことに しよう。チーン！ ちえの ぎじどうへ ようこそ！
- A [consistency] → ぼくは ぎちょうの オリーブって ことに しよう。チリン！ ちえの ぎじどうへ ようこそ！
    Olive's bell is チリン everywhere else (tpr, segments, lines); チーン sounds like a microwave/altar bell or a comic fail sound in Japanese. Same in L1025/1028/1030/1031/1035 role-plays.
- C [consistency] → ぼくは ぎちょうの オリーブって ことに しよう。チリン！ ちえの ぎじどうへ ようこそ！
    Olive's small bell is チリン everywhere else (tpr, lines, subtitles); rolePlay partner.ja uses チーン (a bigger gong). Same in the rolePlay openers of L1025, L1028, L1030, L1031 and L1035.

## L1026 teacher.segments[5].say  votes=2
before: Older students. Students in a higher grade. They are bigger than you. Older students!
- A [kid] → Older students. Students in a higher grade. They are usually bigger. Older students!
    The child is a 6th grader, the oldest in elementary school; "students in a higher grade... bigger than you" does not fit them.
- C [level] → Older students. Students in a higher grade. They are older and bigger. Older students!
    Our child is a 6th grader, the oldest in elementary school, so 'bigger than you' does not fit. Describe them without comparing to the child.

## L1026 teacher.segments[5].subtitleJa  votes=2
before: older students。上の 学年の 生徒。あなたより 大きいね。上の 学年の 生徒！
- A [kid] → older students。上の 学年の 生徒。たいてい 大きいね。上の 学年の 生徒！
    Match the say fix; a 6th grader has no older students at their school.
- C [level] → older students。上の 学年の 生徒。年上で からだも 大きいね。上の 学年の 生徒！
    Matches the say fix (the 6th-grade child has no older schoolmates).

## L1027 conversation.rolePlay.turns[3].answers[0].en  votes=2
before: I partly agree. So the older kids should be gentle.
- A [en] → You're right. So the older kids should be gentle.
    "I partly agree. So..." does not hang together: the child accepts the worry and then gives a fix. "You're right. So..." is what a US kid would say. (partly agree is not a target of this lesson.)
- B [level] → I agree. So the older kids should be gentle.
    'I partly agree. So…' is illogical: the child accepts the worry and draws a conclusion from it. 'Partly agree' needs 'But…' (as in Riko's line).

## L1027 conversation.rolePlay.turns[3].answers[0].ja  votes=2
before: ぶぶんてきには さんせい。だから、うえの こは やさしく するべきだよ。
- A [en] → たしかに。だから、うえの こは やさしく するべきだよ。
    Match the English fix.
- B [level] → そうだね。だから、うえの こは やさしく するべきだよ。
    Match the English fix; ぶぶんてきには さんせい + だから does not connect logically.

## L1029 conversation.lines[6].ja  votes=2
before: やさしく きいて、ちゃんと 話を きいたわね。それが「みんなを なかまに 入れる」って ことよ。
- A [ja] → やさしく さそって、ちゃんと 話を きいたわね。それが「みんなを なかまに 入れる」って ことよ。
    きいて twice (ask/listen) is confusing; "asked" here means invited. The rolePlay closing already says やさしく さそって.
- B [ja] → やさしく さそって、ちゃんと 話を きいたわね。それが「みんなを なかまに 入れる」って ことよ。
    きいて…きいた uses one verb for both 'asked/invited' and 'listened', which is confusing; closing.ja already uses さそって.

## L1031 conversation.rolePlay.turns[2].partner.ja  votes=2
before: ポスターには「せきにん」の ことも かいて あるの。その ことばに ついて きいて くれる？
- A [consistency] → ポスターには「やくわり」の ことも かいて あるの。その ことばに ついて きいて くれる？
    The same lesson teaches responsibilities as「やくわり」(expressions[2], lines[4], segments[7]) and the lesson titles use やくわり; the role-play switches to せきにん (also turns[2].answers, turns[3].partner, L1035 role-play). Pick one word for the child.
- B [consistency] → ポスターには「やくわり」の ことも かいて あるの。その ことばに ついて きいて くれる？
    'Responsibilities' is やくわり in this lesson's expressions, dialog and subtitles (and in L1032/L1035 titles); role-play switches to せきにん.

## L1031 teacher.segments[9].subtitleJa  votes=2
before: おとの じかん！ くらべる とき、なおす ときは、あたらしい ことばを つよく いうよ。「あれ？」「ううん、これが すき！」「火曜日？」「ううん、木曜日って いったの！」
- A [ja] → おとの じかん！ くらべる とき、なおす ときは、あたらしい ことばを つよく いうよ。「あれが すき？」「ううん、これが すき！」「火曜日？」「ううん、木曜日って いったの！」
    「あれ？」 alone reads as "Huh?", not "That one?"; the contrast with これ is lost.
- B [ja] → おとの じかん！ くらべる とき、なおす ときは、あたらしい ことばを つよく いうよ。「あれが すき？」「ううん、これが すき！」「火曜日？」「ううん、木曜日って いったの！」
    「あれ？」 alone reads as 'Huh?' in Japanese, so the contrast with これ is lost; 「あれが すき？」 matches 'That one?'.

## L1031 conversation.rolePlay.turns[2].answers[0].ja  votes=2
before: うん。せきにんって どういう いみ？
- B [consistency] → うん。やくわりって どういう いみ？
    Same translation as school.expressions[2].ja (「やくわり」って どういう いみ？).
- C [consistency] → うん。「やくわり」って どういう いみ？
    This lesson's expressions, subtitles and the next title (わたしたちの やくわり) translate responsibilities as やくわり. The rolePlay switches to せきにん (also in turns[2].partner.ja, answers[1].ja and turns[3].partner.ja).

## L1033 teacher.segments[2].subtitleJa  votes=2
before: chore。いえでの しごと。はき、はき！ おてつだい！
- A [ja] → chore。いえでの しごと。さっ、さっ！ おてつだい！
    「はき、はき」 is not a Japanese sweeping sound (and sounds like はきはき = crisp). さっ、さっ or はいて、はいて is natural.
- C [ja] → chore。いえでの しごと。さっ、さっ！ おてつだい！
    「はき、はき」 is not a sweeping sound and reads like ハキハキ ('crisply'). The natural sweeping sound is さっ、さっ.

## L1035 teacher.segments[9].subtitleJa  votes=2
before: おとの ふりかえり！ くらべる ときは つよく。「あれ？」「ううん、これが すき！」 interview。inter は「おたがいに」。おたがいに 見て 話すよ。
- A [ja] → おとの ふりかえり！ くらべる ときは つよく。「あれが すき？」「ううん、これが すき！」 interview。inter は「おたがいに」。おたがいに 見て 話すよ。
    「あれ？」 alone reads as "Huh?"; make the that/this contrast clear.
- B [ja] → おとの ふりかえり！ くらべる ときは つよく。「あれが すき？」「ううん、これが すき！」 interview。inter は「おたがいに」。おたがいに 見て 話すよ。
    「あれ？」 alone reads as 'Huh?'; 「あれが すき？」 matches 'That one?' and makes the contrast clear.

## L1035 conversation.rolePlay.turns[0].answers[0].ja  votes=2
before: けんりと せきにんに ついて はなしたいです。
- B [consistency] → けんりと やくわりに ついて はなしたいです。
    The title, expressions[1].ja, dialog and subtitles all translate 'responsibilities' as やくわり; role-play uses せきにん.
- C [consistency] → けんりと やくわりに ついて はなしたいです。
    The expression, title, subtitles and recap all use けんりと やくわり, but the rolePlay uses せきにん (also in answers[1].ja, turns[4].partner.ja and closing.ja).

## L1037 conversation.rolePlay.closing.ja  votes=2
before: すてきな アイデアだし だったね！ ちずが だんだん できて きたよ！
- A [ja] → すてきな ブレインストーミング だったね！ ちずが だんだん できて きたよ！
    'アイデアだし だった' in kana reads ambiguously; use the lesson word ブレインストーミング.
- B [ja] → すてきな ブレインストーミング だったね！ ちずが だんだん できて きたよ！
    アイデアだし in kana reads like アイデア + だし (and...), confusing; use the word taught in this lesson.

## L1047 teacher.segments[1].say  votes=2
before: Today's goal. Write a polite proposal letter. Dear Mayor, I suggest that we put more benches in the park.
- A [level] → Today's goal. Read a polite proposal letter aloud. Dear Mayor, I suggest that we put more benches in the park.
    Writing a whole letter is a long writing task (BRIEF: say/tell versions); the AI task is reading the letter to the mayor.
- B [level] → Today's goal. Make a polite proposal, like in a letter. Dear Mayor, I suggest that we put more benches in the park.
    Grade-6 rule: writing a letter is a long writing task -> say/tell version; the child actually reads the council's letter aloud (aiTask).

## L1047 teacher.segments[1].subtitleEn  votes=2
before: Today's goal. Write a polite proposal letter. Dear Mayor, I suggest that we put more benches in the park.
- A [level] → Today's goal. Read a polite proposal letter aloud. Dear Mayor, I suggest that we put more benches in the park.
    Same as say.
- B [level] → Today's goal. Make a polite proposal, like in a letter. Dear Mayor, I suggest that we put more benches in the park.
    Match the say.

## L1047 teacher.segments[1].subtitleJa  votes=2
before: きょうの ゴール。ていねいな ていあんの てがみを かこう。「しちょうさま、こうえんに ベンチを ふやす ことを ていあん します。」
- A [level] → きょうの ゴール。ていねいな ていあんの てがみを こえに だして よもう。「しちょうさま、こうえんに ベンチを ふやす ことを ていあん します。」
    Match say: read the letter aloud instead of writing it.
- B [level] → きょうの ゴール。てがみの ように ていねいに ていあん しよう。「しちょうさま、こうえんに ベンチを ふやす ことを ていあん します。」
    Match the say (no letter-writing task for the child).

## L1049 conversation.rolePlay.turns[5].answers[1].reply.ja  votes=3
before: ちいさな ひかる ドームが ある。「しんかいの まち」って かいて あるよ！
- A [consistency] → ちいさな ひかる ドームが ある。「ディープシー・シティ」って かいて あるよ！
    Deep Sea City is 「ディープシー・シティ」 in lines[6], segments[8] and L1050; keep the same name.
- B [consistency] → ちいさな ひかる ドームが ある。「ディープシー・シティ」って かいて あるよ！
    The place name is ディープシー・シティ in lines[6], segments[8] and L1050; a different name here confuses the child.
- C [consistency] → ちいさな ひかる ドームが ある。「ディープシー・シティ」って かいて あるよ！
    The same place name is ディープシー・シティ in conversation.lines[6].ja, segments[8].subtitleJa and L1050; one name only

## L1050 teacher.segments[11].say  votes=2
before: Let's move! Final speed TPR! Look! Stop! Come here! Go!
- A [en] → Let's move! Final speed challenge! Look! Stop! Come here! Go!
    'TPR' is teacher jargon; a US teacher would not say it to kids (TTS reads T-P-R). Other lessons say 'Speed challenge!'.
- C [tts] → Let's move! Final speed challenge! Look! Stop! Come here! Go!
    'TPR' is read as the letters tee-pee-ar, and it is teacher jargon the child never hears elsewhere; every other lesson says 'Speed challenge!'

## L1050 teacher.segments[11].subtitleEn  votes=2
before: Let's move! Final speed TPR! Look! Stop! Come here! Go!
- A [en] → Let's move! Final speed challenge! Look! Stop! Come here! Go!
    Same as say.
- C [tts] → Let's move! Final speed challenge! Look! Stop! Come here! Go!
    Keep subtitleEn the same as the fixed say

## L1050 teacher.segments[11].subtitleJa  votes=2
before: からだを うごかそう！ さいごの スピード TPR！ 見て！ とまって！ こっちに きて！ いって！
- A [en] → からだを うごかそう！ さいごの スピード チャレンジ！ 見て！ とまって！ こっちに きて！ いって！
    Match say; TPR is teacher jargon.
- C [tts] → からだを うごかそう！ さいごの スピード チャレンジ！ 見て！ とまって！ こっちに きて！ いって！
    Match the say; 'TPR' is jargon, and other lessons use スピード チャレンジ

## L1021 phonics.tipJa  votes=1 OBJ
before: -ity が つくと「〜な こと・〜さ」と いう ことば（名詞）に なるよ。equal（おなじ・びょうどうな）→ equality（びょうどう）、diverse（いろいろな）は e を とって → diversity（いろいろな ちがい）、curious（しりたがりの）は ous が os に なって → curiosity（こうきしん）。ity の すぐ まえを つよく いおう（equality（e・「qual」・i・ty）・diversity（di・「ver」・si・ty）・curiosity（cu・ri・「os」・i・ty））。
- B* [objective] → -ity が つくと「〜な こと・〜さ」と いう ことばに なるよ。equal（おなじ・びょうどうな）→ equality（びょうどう）、diverse（いろいろな）は e を とって → diversity（いろいろな ちがい）、curious（しりたがりの）は ous が os に なって → curiosity（こうきしん）。ity の すぐ まえを つよく いおう（equality（e・「qual」・i・ty）・diversity（di・「ver」・si・ty）・curiosity（cu・ri・「os」・i・ty））。
    Grammar jargon 名詞 (and grade-6 kanji 詞) in a child-facing tip; the 〜な こと gloss already explains it.

## L1021 quiz-template  votes=1 OBJ
before: -ity の ことば。もとの ことば（形容詞）は どれ？ … 解説: … -ity は「〜な こと・〜さ」の 名詞を つくる。
- B* [quiz] → -ity の ことば。もとの ことば（ようすを あらわす ことば）は どれ？ … 解説: … -ity は「〜な こと・〜さ」と いう ことばを つくる。
    The -ity phonics quiz template (every -ity item in L1021-1035) shows jargon 形容詞/名詞 with grade-6 kanji 詞 to the child; use child words.

## L1031 conversation.lines[3].en  votes=1 OBJ
before: For me, it's the right to be safe, because everyone needs to feel safe.
- C* [objective] → For me, it's the right to be safe, because everyone needs to feel safe. And we have responsibilities, too.
    In the next line Olive asks 'What do you mean by responsibilities?' but nobody in the dialog has said that word yet, so the question has nothing to refer to. Riko needs to say it first.

## L1031 conversation.lines[3].ja  votes=1 OBJ
before: わたしは あんぜんで いる けんり。みんな あんしん したいから。
- C* [objective] → わたしは あんぜんで いる けんり。みんな あんしん したいから。それに、わたしたちには やくわりも あるよ。
    Matches the en fix.

## L1032 teacher.segments[19].say  votes=1 OBJ
before: It's B! I think so, but an adult should come, too. Safe and smart. Super!
- C* [objective] → It's B! An adult should come, too. Safe and smart. Super!
    The quiz asks 'Should children walk the dog on busy roads alone?' Answering 'I think so' means yes, alone, which contradicts answer B. subtitleEn should match.

## L1032 teacher.segments[19].subtitleJa  votes=1 OBJ
before: こたえは B！「そう おもう。でも 大人も いっしょに いく べきだね。」 あんぜんで かしこい。すごい！
- C* [objective] → こたえは B！ 大人も いっしょに いく べきだね。あんぜんで かしこい。すごい！
    「そう おもう」 answers yes to 'alone', which contradicts B. Matches the say fix.

## L1036 teacherScript  votes=1 OBJ
before: Hello, everyone! Last time, we said, We have the right to speak, and we should listen to others. And the third golden leaf is shining on the Tree of Voices! This morning, a special guest walks into the round meeting hall. She has a big smile and a red scarf. It's Mayor Hart, the mayor of Willowford! She shakes hands with everyone and gives Olive a letter. Let's read Mayor Hart's letter. "Dear Children's Council, I am happy to inform you that the town of Willowford would like to receive your ideas. Children see things that adults sometimes miss. We request your help with one question: How can we make Willowford better? Please share your suggestions with me next week. Every good idea is welcome, big or small. With warm wishes, Mayor Hart." What does Mayor Hart want to know? How we can make Willowford better. When should the council share their ideas? Next week. Kiko thinks about the station. It's a little gray and plain. She raises her hand and says, I suggest that we plant flowers at the station. Say it with me. I suggest that we plant flowers at the station. Wonderful! The words I suggest that we are polite and a little formal. After it, just put the verb: I suggest that we plant, I suggest that we clean. With friends, you can also say, How about planting flowers? or Why don't we plant flowers? Haru says, That's a good idea, but who will water them? Riko answers, Why don't we ask the station staff to help? Now, phonics. In letters and notices, we often use formal words. Kids becomes children. Get becomes receive. Remember, after c, write e before i: r, e, c, e, i, v, e. Ask for becomes request. Both kinds of words are correct English. Next time, we will share even more ideas for Willowford!
- A* [consistency] → Hello, everyone! Last time, we said, We have the right to speak, and we should listen to others. And the third golden leaf is shining on the Tree of Voices! This morning, a special guest walks into the round meeting hall. She has a big smile and a red scarf. It's Mayor Hart, the mayor of Willowford! She shakes hands with everyone and gives Olive a letter. Let's read Mayor Hart's letter. "Dear Children's Council, I am happy to inform you that the town of Willowford would like to receive your ideas. Children see things that adults sometimes miss. We request your help with one question: How can we make Willowford better? Please share your suggestions with me next week. Every good idea is welcome, big or small. With warm wishes, Mayor Hart." What does Mayor Hart want to know? How we can make Willowford better. When should the council share their ideas? Next week. Kiko thinks about the station. It's a little gray and plain. She raises her hand and says, I suggest that we plant flowers at the station. Say it with me. I suggest that we plant flowers at the station. Wonderful! The words I suggest that we are polite and a little formal. After it, just put the verb: I suggest that we plant, I suggest that we clean. With friends, you can also say, How about planting flowers? or Why don't we plant flowers? Haru says, That's a good idea, but who will water them? Kiko answers, Why don't we ask the station staff to help? Now, phonics. In letters and notices, we often use formal words. Kids becomes children. Get becomes receive. Remember, after c, write e before i: r, e, c, e, i, v, e. Ask for becomes request. Both kinds of words are correct English. Next time, we will share even more ideas for Willowford!
    Wrong speaker: in the dialog (lines[4]) and segments[7] it is Kiko who suggests asking the station staff, not Riko.

## L1039 conversation.aiTask.starterEn  votes=1 OBJ
before: Let's pretend I'm Leo. I missed the vote! What were the results?
- A* [objective] → Let's pretend I'm Leo. I left before the votes were counted! What were the results?
    Logic: all twenty council members voted (teacherScript: twenty children, twenty votes), so Leo cannot have missed the vote; he can have missed the count.

## L1039 conversation.rolePlay.turns[0].partner.en  votes=1 OBJ
before: Let's pretend I'm Leo. I missed the vote! What were the results?
- A* [objective] → Let's pretend I'm Leo. I left before the votes were counted! What were the results?
    Logic: all twenty council members voted, so Leo cannot have missed the vote; in turn 2 he is even asked which idea he voted for.

## L1039 conversation.rolePlay.turns[0].partner.ja  votes=1 OBJ
before: わたしは レオって ことに しよう。とうひょうに まにあわなかったんだ！ けっかは どう だった？
- A* [objective] → わたしは レオって ことに しよう。ひょうを かぞえる まえに かえっちゃったんだ！ けっかは どう だった？
    Match the fixed English: Leo voted but left before the count (twenty of twenty voted).

## L1042 teacherScript  votes=1 OBJ
before: Hello, everyone! Last time, we said, Should people keep wild animals as pets? Amara decided to draw foxes instead. Today, at lunchtime, Priya comes into the round hall with a big blue box. It's the recycling bin from the Hall's kitchen. She says, This week, I counted the plastic bottles in this bin. There were thirty-one! Haru says, Wow, in only one week! Olive rings her bell. Let's make a suggestion. Remember, we can say, I suggest that we, and then a verb. Riko raises her hand. I suggest that we bring our own bottles. Say it with me. I suggest that we bring our own bottles. Excellent! Kiko adds, How about using reusable bags, too? Priya made a poster about plastic. Let's read Priya's poster. "Did you know? Plastic is strong and useful, but it can take hundreds of years to break down. A lot of plastic waste ends up in the sea, and it can hurt sea animals like turtles and seabirds. Here are three easy ideas. Bring your own bottle and fill it with water. Carry a reusable bag when you go shopping. Say no, thank you, to straws you don't need. Small steps can make a big difference!" How long can plastic take to break down? Hundreds of years. Which animals can plastic hurt? Sea animals, like turtles and seabirds. Then Haru says, I partly agree. Reusable bottles are great, but sometimes I forget mine. Riko says, I see your point. Why don't we put a bottle sticker on the door to remind us? Now, phonics. More roots! Port means carry. Ex means out, so export means to carry things out to another country. Rupt means break. Inter means between, so interrupt means to break in when someone is talking. Ject means throw. Re means back, so reject means to throw something back, or to say no to it. Next time, we will review how we share opinions!
- A* [consistency] → Hello, everyone! Last time, we said, Should people keep wild animals as pets? Amara decided to draw foxes instead. Today, at lunchtime, Priya comes into the round hall with a big blue box. It's the recycling bin from the Hall's kitchen. She says, This week, I counted the plastic bottles in this bin. There were thirty-one! Haru says, Wow, in only one week! Olive rings her bell. Let's make a suggestion. Remember, we can say, I suggest that we, and then a verb. Riko raises her hand. I suggest that we bring our own bottles. Say it with me. I suggest that we bring our own bottles. Excellent! Kiko adds, How about using reusable bags, too? Priya made a poster about plastic. Let's read Priya's poster. "Did you know? Plastic is strong and useful, but it can take hundreds of years to break down. A lot of plastic waste ends up in the sea, and it can hurt sea animals like turtles and seabirds. Here are three easy ideas. Bring your own bottle and fill it with water. Carry a reusable bag when you go shopping. Say no, thank you, to straws you don't need. Small steps can make a big difference!" How long can plastic take to break down? Hundreds of years. Which animals can plastic hurt? Sea animals, like turtles and seabirds. Then Haru says, I partly agree. Reusable bottles are great, but sometimes I forget mine. Priya says, I see your point. Why don't we put a bottle sticker on the door to remind us? Now, phonics. More roots! Port means carry. Ex means out, so export means to carry things out to another country. Rupt means break. Inter means between, so interrupt means to break in when someone is talking. Ject means throw. Re means back, so reject means to throw something back, or to say no to it. Next time, we will review how we share opinions!
    Wrong speaker: the bottle-sticker idea is Priya's (Birimo plays Priya in lines[3] and segments[7]), not Riko's.

## L1022 teacher.segments[8].say  votes=1
before: Here's the point. Leo's school has uniforms. That's a fact. Uniforms are the best. That's an opinion. To disagree kindly, smile and say, I see your point, but.
- C [tts] → Here's the point. Leo's school has uniforms. That's a fact. Uniforms are the best. That's an opinion. To disagree kindly, smile and say, I see your point, but... then add your idea.
    A sentence that ends in 'but.' gets a falling, finished tone from TTS and sounds cut off. Letting it trail into 'then add your idea' reads naturally. subtitleEn should match.

## L1022 teacher.segments[20].say  votes=1
before: Fantastic! You can give your opinion with because, and disagree kindly with I see your point, but. Next, go and talk with Riko! See you!
- C [tts] → Fantastic! You can give your opinion with because, and disagree kindly by saying, I see your point, but... Next, go and talk with Riko! See you!
    In 'with I see your point, but. Next' the joins are awkward: TTS runs 'with I' together and stops hard on 'but.'. 'by saying, ... but...' gives clear pauses. subtitleEn should match.

## L1025 conversation.rolePlay.turns[0].partner.ja  votes=1
before: ぼくは オリーブって ことに しよう。チーン！ せいふくの りょうほうの みかたを かんがえよう。だれか やって みる？
- A [consistency] → ぼくは オリーブって ことに しよう。チリン！ せいふくの りょうほうの みかたを かんがえよう。だれか やって みる？
    Bell sound is チリン in the rest of the world; チーン has an odd (microwave/altar bell) feel.

## L1026 teacher.segments[5].subtitleEn  votes=1
before: Older students. Students in a higher grade. They are bigger than you. Older students!
- A [kid] → Older students. Students in a higher grade. They are usually bigger. Older students!
    Keep subtitle matched to say (child is a 6th grader; no higher grade above them).

## L1026 conversation.rolePlay.turns[1].answers[1].ja  votes=1
before: いちぶの ひとしか あそべないのは こうへいじゃ ないよ。みんな じゅんばんが ほしいもの。
- B [ja] → いちぶの ひとしか あそべないのは こうへいじゃ ないよ。みんな じぶんの ばんが ほしいもの。
    「じゅんばんが ほしい」 is unnatural for 'wants a turn'; 「じぶんの ばんが ほしい」 is what a child would say.

## L1026 conversation.rolePlay.turns[3].partner.ja  votes=1
before: うえの がくねんの こたちは どうして ボールを ひとりじめ すると おもう？
- B [ja] → うえの がくねんの こたちは どうして ボールを ずっと つかって いると おもう？
    ひとりじめ means one person hogging it; here a group keeps the ball. Use the lesson's own wording ずっと つかって いる (lines[5].ja).

## L1028 conversation.rolePlay.turns[0].partner.ja  votes=1
before: ぼくは オリーブって ことに しよう。チーン！ この えほんでは、なんにんかの こが おとこの こを からかって いるんだ。その こたちに なんて いえる？
- A [consistency] → ぼくは オリーブって ことに しよう。チリン！ この えほんでは、なんにんかの こが おとこの こを からかって いるんだ。その こたちに なんて いえる？
    Bell sound is チリン elsewhere; チーン feels like an altar bell, especially odd in a lesson about teasing.

## L1028 teacher.segments[18].say  votes=1
before: Quiz time! Someone teases your friend. What do you do? A, shout and fight. B, say Stop it calmly and tell a teacher. Think!
- C [tts] → Quiz time! Someone teases your friend. What do you do? A, shout and fight. B, calmly say, Stop it, and tell a teacher. Think!
    In 'say Stop it calmly and tell' the quoted phrase has no pause, so TTS reads it as one run-on. Commas set off 'Stop it' as the words to say. subtitleEn should match.

## L1029 teacher.segments[8].say  votes=1
before: Here's the point. Ask kindly, then really listen. Yes is great. No thank you is OK, too. Smile and say, Maybe next time!
- C [tts] → Here's the point. Ask kindly, then really listen. A yes is great. A no, thank you, is OK, too. Smile and say, Maybe next time!
    TTS reads 'No thank you is OK' as 'No! Thank you...' or as one run-on. 'A yes' / 'A no, thank you,' make it clear these are answers being named. subtitleEn should match.

## L1030 conversation.rolePlay.turns[0].partner.ja  votes=1
before: わたしは オリーブって ことに しよう。チーン！ きみたちの はっぴょうの ばんよ。どんな キャンペーン？
- A [consistency] → わたしは オリーブって ことに しよう。チリン！ きみたちの はっぴょうの ばんよ。どんな キャンペーン？
    Bell sound is チリン elsewhere in the world.

## L1030 school.expressions[1].ja  votes=1
before: 1つめ、みんなに あいさつ しよう。2つめ、じゅんばんを まもろう。さいごに、あそびに さそおう。
- B [consistency] → 1つめ、みんなに あいさつ しよう。2つめ、じゅんばんこに しよう。さいごに、あそびに さそおう。
    'Take turns' was taught in L1027 as じゅんばんに する・こうたいで する (role-play here says じゅんばんこに する); じゅんばんを まもる means 'keep the order/line up', a different idea.

## L1030 conversation.lines[1].ja  votes=1
before: アイデアは 3つ あります。1つめ、みんなに あいさつ しよう。2つめ、じゅんばんを まもろう。さいごに、あそびに さそおう。
- B [consistency] → アイデアは 3つ あります。1つめ、みんなに あいさつ しよう。2つめ、じゅんばんこに しよう。さいごに、あそびに さそおう。
    Same 'take turns' wording fix as school.expressions[1].ja.

## L1030 teacher.segments[6].subtitleJa  votes=1
before: ハルくんが ポスターを かかげるよ。「これが ぼくたちの やさしさキャンペーンです。学校を やさしい ばしょに しよう。」 リコちゃん「1つめ、みんなに あいさつ しよう。2つめ、じゅんばんを まもろう。さいごに、あそびに さそおう。」
- B [consistency] → ハルくんが ポスターを かかげるよ。「これが ぼくたちの やさしさキャンペーンです。学校を やさしい ばしょに しよう。」 リコちゃん「1つめ、みんなに あいさつ しよう。2つめ、じゅんばんこに しよう。さいごに、あそびに さそおう。」
    Same 'take turns' wording fix as school.expressions[1].ja.

## L1030 teacher.segments[15].subtitleJa  votes=1
before: 「1つめ、みんなに あいさつ しよう。2つめ、じゅんばんを まもろう。さいごに、あそびに さそおう。」
- B [consistency] → 「1つめ、みんなに あいさつ しよう。2つめ、じゅんばんこに しよう。さいごに、あそびに さそおう。」
    Same 'take turns' wording fix as school.expressions[1].ja.

## L1031 conversation.rolePlay.turns[0].partner.ja  votes=1
before: わたしは オリーブって ことに しよう。チーン！ こどもの けんりの ポスターを みて。なんて かいて ある？
- A [consistency] → わたしは オリーブって ことに しよう。チリン！ こどもの けんりの ポスターを みて。なんて かいて ある？
    Bell sound is チリン elsewhere (segments, lines, tpr in this lesson).

## L1031 conversation.lines[1].ja  votes=1
before: あそぶ けんりが いちばん たいせつだと おもう。あそぶと げんきで けんこうに なれるから。
- B [ja] → あそぶ けんりが いちばん たいせつだと おもう。あそぶと たのしくて けんこうに なれるから。
    EN 'happy and healthy': げんきで けんこう is redundant and drops 'happy'.

## L1031 conversation.rolePlay.turns[2].answers[1].ja  votes=1
before: うん。せきにんって なに？
- B [consistency] → うん。やくわりって なに？
    Keep 'responsibilities' = やくわり throughout the lesson.

## L1031 conversation.rolePlay.turns[3].partner.ja  votes=1
before: こんどは こうたい！ きみが オリーブで、わたしが あたらしい メンバー。せきにんって どういう いみ？
- B [consistency] → こんどは こうたい！ きみが オリーブで、わたしが あたらしい メンバー。やくわりって どういう いみ？
    Keep 'responsibilities' = やくわり throughout the lesson.

## L1032 conversation.rolePlay.turns[0].answers[0].ja  votes=1
before: わたしたちには ペットの せわを する せきにんが ある。
- B [consistency] → わたしたちには ペットの せわを する やくわりが ある。
    The same target sentence is translated やくわり in school.expressions[0].ja, lines[2].ja and segments; role-play says せきにん.

## L1032 conversation.rolePlay.turns[0].answers[1].ja  votes=1
before: わたしたちには ペットの せわを する せきにんが ある。ごはんと みずが ひつようだもの。
- B [consistency] → わたしたちには ペットの せわを する やくわりが ある。ごはんと みずが ひつようだもの。
    Same as answers[0].ja: keep the target sentence's translation identical.

## L1032 teacher.segments[9].say  votes=1
before: Sound time! Correct someone? Make the new word strong. Do you feed the cat? No, I feed the DOG! Does Haru feed the fish? No, KIKO feeds the fish!
- C [tts] → Sound time! Correct someone? Make the new word strong. Do you feed the cat? No, I feed the DOG! Does Haru feed the fish? No, Kiko feeds the fish!
    The all-caps name KIKO is not a dictionary word, so TTS is likely to spell it out (K-I-K-O). The contrast after 'No,' already puts the stress on it. Keep the caps in subtitleEn.

## L1032 teacher.segments[10].say  votes=1
before: At night? No, I walk him in the MORNING! Empty? No, the bowl is FULL! Your turn! I feed the DOG. KIKO feeds the fish. In the MORNING. The bowl is FULL.
- C [tts] → At night? No, I walk him in the MORNING! Empty? No, the bowl is FULL! Your turn! I feed the DOG. Kiko feeds the fish. In the MORNING. The bowl is FULL.
    Same as segment 9: TTS may spell out the all-caps name KIKO letter by letter.

## L1034 teacher.segments[4].subtitleJa  votes=1
before: litter。じめんに おちて いる ゴミ。かん、コップ、つつみがみ。ひろってね！ おちて いる ゴミ！
- A [ja] → litter。じめんに おちて いる ゴミ。かん、かみコップ、つつみがみ。ひろってね！ おちて いる ゴミ！
    A "cup" as litter is a paper/plastic cup; コップ alone suggests a glass.

## L1034 teacher.segments[8].say  votes=1
before: Here's the point. Why don't we... is a friendly way to share an idea. Answer, Good idea, but... to add a safe plan.
- C [tts] → Here's the point. Why don't we, is a friendly way to share an idea. To add a safe plan, answer, Good idea, but...
    'Why don't we... is' and 'but... to add' put an ellipsis pause in the middle of a sentence, so TTS breaks the line in odd places. Moving 'To add a safe plan' first ends the line on the trailing phrase. subtitleEn should match.

## L1035 conversation.rolePlay.turns[0].partner.ja  votes=1
before: わたしは オリーブって ことに しよう。チーン！ つぎに はなしたい ひとは だれ？
- A [consistency] → わたしは オリーブって ことに しよう。チリン！ つぎに はなしたい ひとは だれ？
    Bell sound is チリン elsewhere.

## L1035 teacherScript  votes=1
before: Hello, everyone! Last time, we said, What can children do for our community? On Saturday afternoon, we cleaned Willowford Park together with the other adults, and we said hello to so many neighbors. Today is a special day. Each group will give a short talk about rights and responsibilities. Priya interviews Leo about safety at school. Amara talks about her pets. Then it's our turn. Riko stands up and says, I'd like to talk about rights and responsibilities. Olive says, Go ahead. We're listening. Riko's big idea is this. We have the right to speak, and we should listen to others. Say it with me. We have the right to speak, and we should listen to others. Beautiful! Let's read Riko's speech. "Hello, everyone. Children have many rights. We have the right to learn, so we should try our best at school. We have the right to play, so we should share the ball and take turns. We have the right to be safe, so we should help keep our town clean and safe. And we have the right to speak, and we should listen to others. Every voice matters, so every ear matters, too. Thank you!" What should we do because we have the right to play? Share the ball and take turns. Why does every ear matter? Because every voice matters. The audience claps, and Olive rings her bell. Then the Tree of Voices begins to glow. A third golden leaf slowly grows on its branch! Now, phonics. Let's review. Do you like that one? No, I like THIS one. Interview. Inter means each other, so you see each other and talk. Coexist. Co means together, so coexist means live together. Security. Secure, drop the e, and add i, t, y. Say the part before i, t, y strongly. Security. Next time, a very special visitor from the town is coming to the Hall of Wisdom!
- A [en] → Hello, everyone! Last time, we said, What can children do for our community? On Saturday afternoon, we cleaned Willowford Park together with the adults, and we said hello to so many neighbors. Today is a special day. Each group will give a short talk about rights and responsibilities. Priya interviews Leo about safety at school. Amara talks about her pets. Then it's our turn. Riko stands up and says, I'd like to talk about rights and responsibilities. Olive says, Go ahead. We're listening. Riko's big idea is this. We have the right to speak, and we should listen to others. Say it with me. We have the right to speak, and we should listen to others. Beautiful! Let's read Riko's speech. "Hello, everyone. Children have many rights. We have the right to learn, so we should try our best at school. We have the right to play, so we should share the ball and take turns. We have the right to be safe, so we should help keep our town clean and safe. And we have the right to speak, and we should listen to others. Every voice matters, so every ear matters, too. Thank you!" What should we do because we have the right to play? Share the ball and take turns. Why does every ear matter? Because every voice matters. The audience claps, and Olive rings her bell. Then the Tree of Voices begins to glow. A third golden leaf slowly grows on its branch! Now, phonics. Let's review. Do you like that one? No, I like THIS one. Interview. Inter means each other, so you see each other and talk. Coexist. Co means together, so coexist means live together. Security. Secure, drop the e, and add i, t, y. Say the part before i, t, y strongly. Security. Next time, a very special visitor from the town is coming to the Hall of Wisdom!
    "the other adults" implies the children are adults too.

## L1035 conversation.rolePlay.turns[0].answers[1].ja  votes=1
before: じゅんび できました！ けんりと せきにんに ついて はなしたいです。
- B [consistency] → じゅんび できました！ けんりと やくわりに ついて はなしたいです。
    Keep 'responsibilities' = やくわり throughout the lesson.

## L1035 conversation.rolePlay.turns[4].partner.ja  votes=1
before: こんどは こうたい！ きみが オリーブで、わたしが はっぴょうする ひと。けんりと せきにんに ついて はなしたいです！
- B [consistency] → こんどは こうたい！ きみが オリーブで、わたしが はっぴょうする ひと。けんりと やくわりに ついて はなしたいです！
    Keep 'responsibilities' = やくわり throughout the lesson.

## L1035 conversation.rolePlay.closing.ja  votes=1
before: けんりと せきにんは いつも いっしょ。すばらしい はっぴょう だったね！
- B [consistency] → けんりと やくわりは いつも いっしょ。すばらしい はっぴょう だったね！
    Matches segments[8].subtitleJa (けんりと やくわりは…いつも いっしょ).

## L1037 school.expressions[2].ja  votes=1
before: 紙の 地図の ほうが いいと おもう。だれでも つかえるから。― ちょっと さんせい。
- B [consistency] → 紙の 地図の ほうが いいと おもう。だれでも つかえるから。― ぶぶんてきに さんせい。
    'I partly agree' = agree with part of it, not 'agree a little'; rolePlay in this lesson already uses ぶぶんてきには さんせい. (Same すこし/ちょっと さんせい recurs in L1041 lines[6], L1042 lines[2]/seg7, L1044 lines[4], L1047 lines[3]/seg7, L1049 lines[2]/seg6, L1050 lines[2]/seg7.)

## L1037 conversation.lines[4].ja  votes=1
before: ちょっと さんせい。駅の そとの 大きな 地図の かんばんも いいよ。たくさんの 人が いっぺんに 見られるから。
- B [consistency] → ぶぶんてきに さんせい。駅の そとの 大きな 地図の かんばんも いいよ。たくさんの 人が いっぺんに 見られるから。
    Same 'I partly agree' fix; keep one translation for the target phrase.

## L1037 teacher.segments[7].subtitleJa  votes=1
before: ハルくん「図書館と 公園を のせよう。」 キコちゃん「紙の 地図の ほうが いいよ。だれでも つかえるから。」 ハルくん「ちょっと さんせい。」
- B [consistency] → ハルくん「図書館と 公園を のせよう。」 キコちゃん「紙の 地図の ほうが いいよ。だれでも つかえるから。」 ハルくん「ぶぶんてきに さんせい。」
    Same 'I partly agree' fix in the subtitle.

## L1037 teacher.segments[9].say  votes=1
before: Word time! Formal words for signs and shops. Buy becomes purchase. Make PUR strong. Purchase. Help becomes assist. It has a double s. A, s, s, i, s, t.
- C [tts] → Word time! Formal words for signs and shops. Buy becomes purchase. Make PUR strong. Purchase. Help becomes assist. It has a double s. A, S, S, I, S, T.
    A lone 'A,' at the start of the spelling can be read as the article 'uh'; capitals make TTS say letter names (change subtitleEn to match)

## L1038 teacher.segments[10].subtitleJa  votes=1
before: fix は repair に。repair（re・「pair」）。友だちとは maybe、need、fix で だいじょうぶ。どちらも ただしい 英語だよ！ あなたの ばん！ perhaps。require。repair。
- C [consistency] → fix は repair に。友だちとは maybe、need、fix で だいじょうぶ。どちらも ただしい 英語だよ！ あなたの ばん！ perhaps。require。repair。
    The subtitle shows an extra 'repair（re・「pair」）' that Ms. Emma never says (not in say or subtitleEn)

## L1039 teacher.segments[4].subtitleJa  votes=1
before: show of hands。てを あげて とうひょう する こと。1、2、3 本の て！ きょしゅ！
- B [ja] → show of hands。てを あげて とうひょう する こと。て が 1つ、2つ、3つ！ きょしゅ！
    「1、2、3 本の て」 is unnatural Japanese (hands are not counted with 本 like this).

## L1039 conversation.rolePlay.turns[2].answers[0].ja  votes=1
before: かはんすうが ちずに とうひょう したよ。わたしも、まよう ひとが いなく なるから ちずに いれたの。
- B [ja] → かはんすうが ちずに とうひょう したよ。わたしも、まよう ひとが いなく なるから ちずに いれたよ。
    Child answer should be gender-neutral; 〜いれたの sounds girlish for a boy to say.

## L1039 conversation.rolePlay.turns[2].answers[1].ja  votes=1
before: かはんすうが ちずに とうひょう したよ。わたしは、えきが はいいろっぽい から はなに いれたの。
- B [ja] → かはんすうが ちずに とうひょう したよ。わたしは、えきが はいいろっぽい から はなに いれたよ。
    Same: neutral ending for a child answer.

## L1040 conversation.rolePlay.turns[4].answers[1].reply.ja  votes=1
before: いいたい ことは わかります。でも、みんなが もって いる わけでは ありません！
- B [ja] → いいたい ことは わかります。でも、みんなが スマートフォンを もって いる わけでは ありません！
    Object dropped; without スマートフォンを it is unclear what not everyone has (EN says 'a phone').

## L1040 quiz-template  votes=1
before: -ity の ことば。もとの ことば（形容詞）は どれ？
- B [quiz] → -ity の ことば。もとの ことば（ようすを あらわす ことば）は どれ？
    形容詞 is grammar jargon (and 容/詞 above grade level) in child-facing quiz text; same template in L1046/L1048.
- B [quiz] → （この 文は able・curious の ように かたちが かわる ことばの ときだけ 出す）
    This -ity 解説 tail is shown even for real/popular, where nothing changes; confusing. Show it only for able/curious-type words.

## L1040 teacher.segments[10].say  votes=1
before: Interact. Inter means each other. We act together. Reality. Make AL strong. Reality. Your turn! Receive. THURSDAY. Interact. Reality.
- C [tts] → Interact. Inter means each other. We act together. Reality. Make the al strong. Reality. Your turn! Receive. THURSDAY. Interact. Reality.
    TTS reads 'AL' as the letters A-L or the name 'Al', not the stressed syllable; lowercase 'the al' gets read as the sound (subtitles can keep AL)

## L1041 teacher.segments[8].subtitleJa  votes=1
before: キコちゃんが きくよ。「おおくの ばしょに やせいの どうぶつを まもる きまりが あるよ。これは じじつ？ それとも いけん？」わたし「じじつよ。本で たしかめられるわ！」
- A [consistency] → キコちゃんが きくよ。「おおくの ばしょに やせいの どうぶつを まもる ほうりつが あるよ。これは じじつ？ それとも いけん？」わたし「じじつよ。本で たしかめられるわ！」
    'laws' is ほうりつ everywhere else in this lesson (expressions, dialog, role-play); きまり sounds like school rules.

## L1041 teacher.segments[0].subtitleJa  votes=1
before: こんにちは、みんな！ まえの かいは、ハートしちょうが わたしたちの おきゃくさん むけの ちずを とても 気に いって くれたね。きょう、こども ぎかいは どうぶつの はなしを するよ。アマラには 大きな ねがいが あるの。あかちゃんの キツネ！
- B [consistency] → こんにちは、みんな！ まえの かいは、ハート市長が わたしたちの まちに くる 人の ための 地図を とても 気に いって くれたね。きょう、こども ぎかいは どうぶつの はなしを するよ。アマラには 大きな ねがいが あるの。あかちゃんの キツネ！
    'visitor map' was まちに くる 人の ための 地図 in L1037-1040; おきゃくさん むけ is a new, odd rendering.

## L1043 teacher.segments[18].say  votes=1
before: Quiz time! Your friend has a different idea. What's kind? A, No, you're wrong! B, I see your point, but I think. Think!
- C [tts] → Quiz time! Your friend has a different idea. What's kind? A, No, you're wrong! B, I see your point, but I think differently. Think!
    Choice B stops at 'but I think.' and then 'Think!' follows, so it sounds like a stutter or a cut-off line when read aloud

## L1043 teacher.segments[18].subtitleEn  votes=1
before: Quiz time! Your friend has a different idea. What's kind? A, No, you're wrong! B, I see your point, but I think. Think!
- C [tts] → Quiz time! Your friend has a different idea. What's kind? A, No, you're wrong! B, I see your point, but I think differently. Think!
    Keep subtitleEn the same as the fixed say

## L1044 conversation.rolePlay.turns[0].partner.ja  votes=1
before: ぼくは オリーブって ことに しよう。チーン！ おおきな スクリーンの ぼうグラフを みて。なにが わかる？
- B [consistency] → ぼくは オリーブって ことに しよう。チリン！ おおきな スクリーンの ぼうグラフを みて。なにが わかる？
    Olive's little bell 'Ding' is チリン in tpr/segments (L1045, L1050); チーン sounds like a microwave or temple bell.

## L1045 conversation.rolePlay.turns[3].answers[0].en  votes=1
before: No. Would you mind not standing on the chair?
- A [kid] → Hmm. Would you mind not standing on the chair?
    In a polite-requests lesson, a flat 'No.' before the request sounds blunt to a US teacher; answers[1] already softens it.

## L1045 conversation.rolePlay.turns[3].answers[0].ja  votes=1
before: ううん。いすの うえに たたないで もらえる？
- A [kid] → うーん。いすの うえに たたないで もらえる？
    Match the softened English.

## L1045 conversation.rolePlay.turns[0].partner.ja  votes=1
before: ぼくは オリーブって ことに しよう。チーン！ おおきな かいぎは あしただよ。わあ、いすが 40きゃく！ どう しよう？
- B [consistency] → ぼくは オリーブって ことに しよう。チリン！ おおきな かいぎは あしただよ。わあ、いすが 40きゃく！ どう しよう？
    Same lesson's tpr renders Ding, ding! as チリン、チリン; keep one sound for Olive's bell.

## L1045 conversation.lines[2].ja  votes=1
before: いいよ！ よこに ならべる？
- B [ja] → いいよ！ れつに ならべる？
    'in rows' (vs. a circle) = れつに; よこに ならべる just means side by side. rolePlay already uses れつに.

## L1045 teacher.segments[9].say  votes=1
before: Review time! Export, port means carry. Reject, ject means throw. Purchase is the formal word for buy. It ends in a, s, e.
- C [tts] → Review time! Export, port means carry. Reject, ject means throw. Purchase is the formal word for buy. It ends in A, S, E.
    'ends in a, s, e' is read as 'ends in uh, ...' (the article); capitals make TTS say the letter names (change subtitleEn to match)

## L1045 teacher.segments[18].say  votes=1
before: Quiz time! Would you mind helping me? You want to say yes, I'll help. Which answer? A, Yes, I mind. B, Not at all! Think!
- C [en] → Quiz time! Would you mind helping me? You want to say, Sure, I'll help. Which answer? A, Yes, I mind. B, Not at all! Think!
    Heard aloud, 'You want to say yes, I'll help' sounds like Ms. Emma will help; quoting the line with 'Sure' also keeps it apart from choice A's 'Yes, I mind'

## L1045 teacher.segments[18].subtitleEn  votes=1
before: Quiz time! Would you mind helping me? You want to say yes, I'll help. Which answer? A, Yes, I mind. B, Not at all! Think!
- C [en] → Quiz time! Would you mind helping me? You want to say, Sure, I'll help. Which answer? A, Yes, I mind. B, Not at all! Think!
    Keep subtitleEn the same as the fixed say

## L1046 tpr[2].ja  votes=1
before: はんじの ように かんがえて。うーん！
- B [level] → さいばんかんの ように かんがえて。うーん！
    はんじ (判事) is a word most 11-year-olds do not know; さいばんかん is the everyday word for 'judge'.

## L1046 teacher.segments[12].subtitleJa  votes=1
before: はんじの ように かんがえて。うーん！ こんどは レオに さんせいなら みぎ手、プリヤなら ひだり手を あげて！
- B [level] → さいばんかんの ように かんがえて。うーん！ こんどは レオに さんせいなら みぎ手、プリヤなら ひだり手を あげて！
    Same: さいばんかん instead of unfamiliar はんじ.

## L1046 teacher.segments[13].subtitleJa  votes=1
before: スピード チャレンジ！ ひらいて！ レオ！ プリヤ！ はんじ！ 手を あげて！
- B [level] → スピード チャレンジ！ ひらいて！ レオ！ プリヤ！ さいばんかん！ 手を あげて！
    Same: さいばんかん instead of はんじ.

## L1046 conversation.lines[6].ja  votes=1
before: たいていの 日は みじかい しゅくだいで、ときどき 読書や 休む ための 日が あるって こと。
- B [ja] → たいていの 日は みじかい しゅくだいで、ときどき 本を 読んだり 休んだり する 日が あるって こと。
    読書や 休む mixes a noun and a verb in a list; unnatural.

## L1047 conversation.rolePlay.turns[2].answers[1].en  votes=1
before: I look forward to hearing from you. From, The Children's Council.
- A [consistency] → I look forward to hearing from you. Best wishes, The Children's Council.
    The class letter in teacherScript closes with 'Best wishes, The Children's Council.'; keep the same letter closing.

## L1047 teacher.segments[20].say  votes=1
before: Superb! You can write a polite proposal, give a reason, and sign as a team. Next, go and talk with Kiko! See you!
- B [level] → Superb! You can make a polite proposal, give a reason, and sign as a team. Next, go and talk with Kiko! See you!
    Same writing-task rule; the child says the proposal.

## L1047 teacher.segments[20].subtitleEn  votes=1
before: Superb! You can write a polite proposal, give a reason, and sign as a team. Next, go and talk with Kiko! See you!
- B [level] → Superb! You can make a polite proposal, give a reason, and sign as a team. Next, go and talk with Kiko! See you!
    Match the say.

## L1047 teacher.segments[20].subtitleJa  votes=1
before: すばらしい！ ていねいな ていあんを かいて、りゆうを つけて、チームで サインが できるね。このあと キコちゃんと おはなし してね！ バイバイ！
- B [level] → すばらしい！ ていねいに ていあん して、りゆうを つけて、チームで サインが できるね。このあと キコちゃんと おはなし してね！ バイバイ！
    Match the say.

## L1049 conversation.rolePlay.turns[0].partner.ja  votes=1
before: ぼくは オリーブって ことに しよう。チーン！ こえの きの したに すわろう。ここで いちばん たのしかった ことは なに？
- B [consistency] → ぼくは オリーブって ことに しよう。チリン！ こえの きの したに すわろう。ここで いちばん たのしかった ことは なに？
    Olive's bell is チリン elsewhere (L1045 tpr, L1050 segments).
