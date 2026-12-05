# world 29: 指摘 124（欄 93・2人 いじょう 27・objective 38）

## L843 teacher.segments[19].say  votes=2 OBJ
before: It's A! For example tells us something real. Excellent!
- B* [quiz] → It's A! For example shows your idea like a picture. Excellent!
    The explanation implies B (the opinion) is not true; the point is that an example makes the idea concrete (matches the notebook: "An example is like a picture"). Update subtitleEn the same.
- C* [en] → It's A! For example shows what you mean. Excellent!
    'For example tells us something real' is not what the phrase does (B is real too). Reuse the seg2 explanation ('It shows what you mean'). Also fix subtitleEn, and subtitleJa to 'For example は いいたい ことを わかりやすく して くれるよ'.

## L846 conversation.aiTask.goalJa  votes=2 OBJ
before: リコが ペル船長の いけんの やくを するよ。ペル船長の いけんを きいて、おなじ かんがえなら I agree with you. と いい、りゆうも つけよう。Why? と きかれたら りゆうを もう 1つ
- A* [ja] → リコが ペル船長の やくを するよ。ペル船長の いけんを きいて、おなじ かんがえなら I agree with you. と いい、りゆうも つけよう。Why? と きかれたら りゆうを もう 1つ
    「ペル船長の いけんの やく」 is broken Japanese; Riko plays Captain Pell, not his opinion (same pattern as L841-845).
- B* [ja] → リコが ペル船長の やくを するよ。ペル船長の いけんを きいて、おなじ かんがえなら I agree with you. と いい、りゆうも つけよう。Why? と きかれたら りゆうを もう 1つ
    "ペル船長の いけんの やく" (playing the role of Captain Pell's opinion) is broken Japanese; Riko plays Captain Pell.

## L847 conversation.aiTask.goalJa  votes=2 OBJ
before: キコが ガスの いけんの やくを するよ。ガスの いけんを きいて、ちがう かんがえなら I see your point, but I think ～. で ていねいに こたえよう。Why? と きかれたら りゆうを いおう
- A* [ja] → キコが ガスの やくを するよ。ガスの いけんを きいて、ちがう かんがえなら I see your point, but I think ～. で ていねいに こたえよう。Why? と きかれたら りゆうを いおう
    「ガスの いけんの やく」 is broken Japanese; Kiko plays Gus.
- B* [ja] → キコが ガスの やくを するよ。ガスの いけんを きいて、ちがう かんがえなら I see your point, but I think ～. で ていねいに こたえよう。Why? と きかれたら りゆうを いおう
    "ガスの いけんの やく" is broken Japanese; Kiko plays Gus.

## L847 teacherScript  votes=2 OBJ
before: Hello, everyone! Last time, we said, I agree with you. Reading is fun. Today, we hear loud voices outside. Two seagull brothers are on the rocks. Their names are Gus and Gale. Gus shouts, The mountains are more fun! Gale shouts, No! The beach is more fun! They don't listen to each other. Oh no! The light gets weaker. Captain Pell sighs. I say, Let's try a kind way to answer. First, show you heard your friend. Then, give your own idea. Gus tries first. He says, I think the mountains are more fun because we can hike. Gale takes a deep breath. He says, I see your point, but I think the beach is more fun. Say it with me. I see your point, but I think the beach is more fun. Wonderful! Gus is surprised. He says, Oh. Thank you for listening. Captain Pell smiles and says, Let's listen to each other. Let's read Gus and Gale's notes on the lighthouse board. "Gus: I think the mountains are more fun because we can hike and see beautiful views. The air is cool and fresh, too. Gale: I see your point, but I think the beach is more fun. We can swim, build sandcastles, and play in the waves. The sound of the sea is relaxing, and the sand feels warm under our feet. Captain Pell: Both ideas are good. Mountains and beaches are both special places. Thank you for writing kindly!" Why does Gus like the mountains? Because he can hike and see beautiful views. What can Gale do at the beach? Swim, build sandcastles, and play in the waves. Now, phonics. Dict means say. Prediction. A guess about the future. My prediction is rain tomorrow. Dictation. Your teacher says words, and you write them down. Verdict. The final decision. Let's listen first and speak kindly!
- B* [consistency] → Hello, everyone! Last time, we said, I agree with you. Reading is fun. Today, we hear loud voices outside. Two seagull brothers are on the rocks. Their names are Gus and Gale. Gus shouts, The mountains are more fun! Gale shouts, No! The beach is more fun! They don't listen to each other. Oh no! The light gets weaker. Captain Pell sighs. He says, Let's try a kind way to answer. First, show you heard your friend. Then, give your own idea. Gus tries first. He says, I think the mountains are more fun because we can hike. Gale takes a deep breath. He says, I see your point, but I think the beach is more fun. Say it with me. I see your point, but I think the beach is more fun. Wonderful! Gus is surprised. He says, Oh. Thank you for listening. Captain Pell smiles and says, Let's listen to each other. Let's read Gus and Gale's notes on the lighthouse board. "Gus: I think the mountains are more fun because we can hike and see beautiful views. The air is cool and fresh, too. Gale: I see your point, but I think the beach is more fun. We can swim, build sandcastles, and play in the waves. The sound of the sea is relaxing, and the sand feels warm under our feet. Captain Pell: Both ideas are good. Mountains and beaches are both special places. Thank you for writing kindly!" Why does Gus like the mountains? Because he can hike and see beautiful views. What can Gale do at the beach? Swim, build sandcastles, and play in the waves. Now, phonics. Dict means say. Prediction. A guess about the future. My prediction is rain tomorrow. Dictation. Your teacher says words, and you write them down. Verdict. The final decision. Let's listen first and speak kindly!
    Wrong speaker: the advice is Captain Pell's (he sighs, then speaks); "I say" makes it Ms. Emma mid-sentence.
- C* [objective] → Hello, everyone! Last time, we said, I agree with you. Reading is fun. Today, we hear loud voices outside. Two seagull brothers are on the rocks. Their names are Gus and Gale. Gus shouts, The mountains are more fun! Gale shouts, No! The beach is more fun! They don't listen to each other. Oh no! The light gets weaker. Captain Pell sighs. He says, Let's try a kind way to answer. First, show you heard your friend. Then, give your own idea. Gus tries first. He says, I think the mountains are more fun because we can hike. Gale takes a deep breath. He says, I see your point, but I think the beach is more fun. Say it with me. I see your point, but I think the beach is more fun. Wonderful! Gus is surprised. He says, Oh. Thank you for listening. Captain Pell smiles and says, Let's listen to each other. Let's read Gus and Gale's notes on the lighthouse board. "Gus: I think the mountains are more fun because we can hike and see beautiful views. The air is cool and fresh, too. Gale: I see your point, but I think the beach is more fun. We can swim, build sandcastles, and play in the waves. The sound of the sea is relaxing, and the sand feels warm under our feet. Captain Pell: Both ideas are good. Mountains and beaches are both special places. Thank you for writing kindly!" Why does Gus like the mountains? Because he can hike and see beautiful views. What can Gale do at the beach? Swim, build sandcastles, and play in the waves. Now, phonics. Dict means say. Prediction. A guess about the future. My prediction is rain tomorrow. Dictation. Your teacher says words, and you write them down. Verdict. The final decision. Let's listen first and speak kindly!
    Wrong speaker: 'Captain Pell sighs. I say, ...' should be 'He says', because it is Captain Pell who gives the advice.

## L849 conversation.aiTask.goalJa  votes=2 OBJ
before: ハルが ガスの いけんの やくを するよ。ガスの いけんに 一ぶだけ さんせいなら I partly agree. ～, but ～. と こたえよう。Why? と きかれたら りゆうを いおう
- A* [ja] → ハルが ガスの やくを するよ。ガスの いけんに 一ぶだけ さんせいなら I partly agree. ～, but ～. と こたえよう。Why? と きかれたら りゆうを いおう
    「ガスの いけんの やく」 is broken Japanese; Haru plays Gus.
- B* [ja] → ハルが ガスの やくを するよ。ガスの いけんに 一ぶだけ さんせいなら I partly agree. ～, but ～. と こたえよう。Why? と きかれたら りゆうを いおう
    "ガスの いけんの やく" is broken Japanese; Haru plays Gus.

## L849 conversation.rolePlay.turns[3].partner.en  votes=2 OBJ
before: Lots of people don't like summer bugs. Why, do you think?
- A [en] → Lots of people don't like summer bugs. Why do you think that is?
    'Why, do you think?' is stilted; a US teacher or kid would say 'Why do you think that is?'
- B* [en] → Lots of people don't like summer bugs. Why do you think that is?
    "Why, do you think?" is not natural English; use "Why do you think that is?"

## L850 conversation.aiTask.goalJa  votes=2 OBJ
before: リコが ペル船長の 文の やくを するよ。ペル船長の 文を きいて、I agree because ～. か I disagree because ～. で こたえよう。Why? と きかれたら りゆうを もう 1つ
- A* [ja] → リコが ペル船長の やくを するよ。ペル船長が いう 文を きいて、I agree because ～. か I disagree because ～. で こたえよう。Why? と きかれたら りゆうを もう 1つ
    「ペル船長の 文の やく」 is broken Japanese; Riko plays Captain Pell, who reads the sentences.
- B* [ja] → リコが ペル船長の やくを するよ。ペル船長が いう 文を きいて、I agree because ～. か I disagree because ～. で こたえよう。Why? と きかれたら りゆうを もう 1つ
    "ペル船長の 文の やく" (playing the role of Captain Pell's sentence) is broken Japanese; Riko plays Captain Pell.

## L853 conversation.rolePlay.turns[3].partner.en  votes=3 OBJ
before: Oh, Gale is raising her wing. She says, Can I say something?
- A* [consistency] → Oh, Gale is raising his wing. He says, Can I say something?
    Gale is one of the seagull brothers (teacherScript: 'Gale raises his wing', L847 'Two seagull brothers'); 'her/She' is the wrong gender.
- B* [consistency] → Oh, Gale is raising his wing. He says, Can I say something?
    Gale is one of the two seagull brothers (teacherScript: "Gale raises his wing"); "her/she" is wrong.
- C* [consistency] → Oh, Gale is raising his wing. He says, Can I say something?
    Gale is one of the two seagull brothers (L847 onward: 'He says'), so 'her/She' is wrong.

## L853 conversation.aiTask.goalJa  votes=2 OBJ
before: ハルが ペル船長たちの かいぎの やくを するよ。ペル船長たちの かいぎに Can I say something? で 入って、I think ～ because ～. で じぶんの アイデアを いおう。Why? と きかれたら りゆうを もう 1つ いおう
- A* [ja] → ハルが ペル船長の やくを するよ。ペル船長たちの かいぎに Can I say something? で 入って、I think ～ because ～. で じぶんの アイデアを いおう。Why? と きかれたら りゆうを もう 1つ いおう
    「ペル船長たちの かいぎの やく」 is broken Japanese (a person cannot play a meeting); the role-play starter shows Haru plays Captain Pell.
- B* [ja] → ハルが ペル船長の やくを するよ。ペル船長たちの かいぎに Can I say something? で 入って、I think ～ because ～. で じぶんの アイデアを いおう。Why? と きかれたら りゆうを もう 1つ いおう
    "ペル船長たちの かいぎの やく" (playing the role of a meeting) is broken Japanese; starterEn says Haru plays Captain Pell.

## L856 quiz-template  votes=2 OBJ
before: 〔Can you say that again.（もう いちど いって くれる？）〕
- A* [quiz] → 〔Can you say that again?（もう いちど いって くれる？）〕
    The template adds a period to every phonics phrase; this one is a question and needs '?' (the same quiz's 解説 teaches end punctuation).
- B* [quiz] → 〔Can you say that again?（もう いちど いって くれる？）〕
    The template adds a period to phonics.words, so a question ends with '.'. Use '?' when the phrase is a question (same in L860 phonics items).

## L856 teacher.segments[1].subtitleJa  votes=2 OBJ
before: きょうの ゴール。ことばの いみを たしかめよう。「「cool」って どういう いみ？」「galley って どういう いみ？」 こたえは「ふねの 台どころの ことだよ。」
- B [ja] → きょうの ゴール。ことばの いみを たしかめよう。「『cool』って どういう いみ？」「galley って どういう いみ？」 こたえは「ふねの 台どころの ことだよ。」
    Nested identical brackets 「「cool」 are confusing for a child reader; use 『』 for the inner quote, as segments[6]/[15] already do for 『すごい』.
- C* [ja] → きょうの ゴール。ことばの いみを たしかめよう。「『cool』って どういう いみ？」「galley って どういう いみ？」 こたえは「ふねの 台どころの ことだよ。」
    nested 「「 brackets; inner quote should be 『』

## L856 teacher.segments[6].subtitleJa  votes=2 OBJ
before: ビリモ「cool？ さわったけど、あったかいよ。つめたく ないよ！」 キコちゃん「「cool」って どういう いみ？」 リコちゃん「ここでは『すごい』って いみ。」 ビリモ「ああ、『すごい』って いみなんだ！」
- B [ja] → ビリモ「cool？ さわったけど、あったかいよ。つめたく ないよ！」 キコちゃん「『cool』って どういう いみ？」 リコちゃん「ここでは『すごい』って いみ。」 ビリモ「ああ、『すごい』って いみなんだ！」
    Same double 「「 problem; the inner quote should be 『』 to match 『すごい』 in the same subtitle.
- C* [ja] → ビリモ「cool？ さわったけど、あったかいよ。つめたく ないよ！」 キコちゃん「『cool』って どういう いみ？」 リコちゃん「ここでは『すごい』って いみ。」 ビリモ「ああ、『すごい』って いみなんだ！」
    nested 「「 brackets; inner quote should be 『』 like the rest of this subtitle

## L856 teacher.segments[14].subtitleJa  votes=2 OBJ
before: まねして いってね。「「cool」って どういう いみ？」
- B [ja] → まねして いってね。「『cool』って どういう いみ？」
    Double 「「 on the repeat-after-me line; use 『』 inside 「」.
- C* [ja] → まねして いってね。「『cool』って どういう いみ？」
    nested 「「 brackets; inner quote should be 『』

## L857 conversation.aiTask.goalJa  votes=2 OBJ
before: ハルが ペル船長の はなしの やくを するよ。ペル船長の はなしを So you mean ～? で いいかえて たしかめよう。じぶんの いけんも I think ～ because ～. で いおう。Why? と きかれたら りゆうを もう 1つ いおう
- A* [ja] → ハルが ペル船長の やくを するよ。ペル船長の はなしを So you mean ～? で いいかえて たしかめよう。じぶんの いけんも I think ～ because ～. で いおう。Why? と きかれたら りゆうを もう 1つ いおう
    'ペル船長の はなしの やく' is broken Japanese; Haru plays Captain Pell.
- B* [objective] → ハルが ペル船長の やくを するよ。ペル船長の はなしを So you mean ～? で いいかえて たしかめよう。じぶんの いけんも I think ～ because ～. で いおう。Why? と きかれたら りゆうを もう 1つ いおう
    'ペル船長の はなしの やく' is broken Japanese (playing the role of his talk); Haru plays Captain Pell, as in every other lesson.

## L857 conversation.rolePlay.turns[4].partner.en  votes=2 OBJ
before: Here's the plan. We finish before lunch, then we can have a picnic!
- A* [objective] → Here's the plan. We finish before lunch, then we can have lunch inside!
    The whole lesson says thick fog comes after lunch and everyone must stay inside, so an after-lunch picnic contradicts the story.
- B [objective] → Here's the plan. We finish before lunch, then we can have a picnic inside!
    The whole lesson says thick fog comes after lunch, so everyone should stay inside. An outdoor picnic after lunch breaks that logic; 'inside' fixes it and keeps the picnic and sandwich replies.

## L857 conversation.rolePlay.turns[4].partner.ja  votes=2 OBJ
before: けいかくは これ。おひるの まえに おわらせて、それから ピクニックが できる！
- A* [objective] → けいかくは これ。おひるの まえに おわらせて、それから なかで おひるごはん！
    Matches the en fix: no picnic in the fog.
- B [objective] → けいかくは これ。おひるの まえに おわらせて、それから へやの なかで ピクニックが できる！
    Japanese must match the en fix (an indoor picnic, because fog comes after lunch).

## L859 conversation.aiTask.goalJa  votes=3 OBJ
before: キコが ペル船長の むずかしいの やくを するよ。ペル船長の むずかしい しつもんに That's a good question. Let me think. と いって から、I think ～ because ～. で こたえよう。Why? と きかれたら りゆうを もう 1つ いおう
- A* [ja] → キコが ペル船長の やくを するよ。ペル船長の むずかしい しつもんに That's a good question. Let me think. と いって から、I think ～ because ～. で こたえよう。Why? と きかれたら りゆうを もう 1つ いおう
    'ペル船長の むずかしいの やく' is ungrammatical (leftover word).
- B* [objective] → キコが ペル船長の やくを するよ。ペル船長の むずかしい しつもんに That's a good question. Let me think. と いって から、I think ～ because ～. で こたえよう。Why? と きかれたら りゆうを もう 1つ いおう
    'ペル船長の むずかしいの やく' is garbled Japanese; it should simply be 'ペル船長の やく'.
- C* [ja] → キコが ペル船長の やくを するよ。ペル船長の むずかしい しつもんに That's a good question. Let me think. と いって から、I think ～ because ～. で こたえよう。Why? と きかれたら りゆうを もう 1つ いおう
    'ペル船長の むずかしいの やく' is broken Japanese (stray むずかしいの)

## L862 conversation.rolePlay.turns[2].answers[0].en  votes=2 OBJ
before: I respect your opinion. I like blue, too.
- A* [objective] → I respect your opinion. I like blue.
    Pip just said red, so 'too' does not make sense. Without it the answer is exactly the target expression.
- B [level] → I respect your opinion. I like blue.
    Pip just said red, so 'blue, too' makes no sense (no one said blue). Dropping 'too' also matches the target expression exactly.

## L862 conversation.rolePlay.turns[2].answers[0].ja  votes=2 OBJ
before: あなたの いけんも たいせつに するよ。わたしは あおも すき。
- A* [objective] → あなたの いけんを たいせつに するよ。わたしは あおが すき。
    Matches the en fix (no 'too'/も).
- B [level] → あなたの いけんも たいせつに するよ。わたしは あおが すき。
    Japanese must match the fixed en. 'あおも' has the same confusing 'too'.

## L868 teacher.segments[1].say  votes=3 OBJ
before: Today's goal. Write an opinion paragraph. Your opinion, reason one, reason two, and your opinion again.
- A* [level] → Today's goal. Make an opinion paragraph and say it. Your opinion, reason one, reason two, and your opinion again.
    Brief rule: long writing for a 5th grader becomes a say/tell task, since the app cannot check writing. The child's own task (seg 17) is already spoken.
- B* [level] → Today's goal. Make an opinion paragraph and say it. Your opinion, reason one, reason two, and your opinion again.
    Grade-5 rule: producing a long piece of writing (a 60-word paragraph) should be a say/tell task, since the app cannot check writing. The rest of the lesson (Say it!, role-play) already has the child say it.
- C* [level] → Today's goal. Make an opinion paragraph and say it. Your opinion, reason one, reason two, and your opinion again.
    grade-5 rule: producing a paragraph in writing should be a say/tell task (the app cannot check writing); the rest of the lesson is already spoken. subtitleJa/En need the same change

## L868 teacher.segments[1].subtitleEn  votes=2 OBJ
before: Today's goal. Write an opinion paragraph. Your opinion, reason one, reason two, and your opinion again.
- A* [level] → Today's goal. Make an opinion paragraph and say it. Your opinion, reason one, reason two, and your opinion again.
    Matches the say fix.
- B* [level] → Today's goal. Make an opinion paragraph and say it. Your opinion, reason one, reason two, and your opinion again.
    Keep the subtitle the same as the fixed say (say/tell instead of a writing goal).

## L868 teacher.segments[1].subtitleJa  votes=2 OBJ
before: きょうの ゴール。意見文を かこう。じぶんの 意見、りゆう 1つめ、りゆう 2つめ、そして もう いちど 意見。
- A* [level] → きょうの ゴール。意見文を つくって いって みよう。じぶんの 意見、りゆう 1つめ、りゆう 2つめ、そして もう いちど 意見。
    Matches the say fix (say version, not write).
- B* [level] → きょうの ゴール。意見文を つくって、こえに だして いって みよう。じぶんの 意見、りゆう 1つめ、りゆう 2つめ、そして もう いちど 意見。
    Make the goal a say task, not a writing task (grade-5 rule), and match the fixed say.

## L849 phonics.tipJa  votes=2
before: contradiction は contradict（はんたいの ことを いう）＋ ion で「むじゅん」。dictionaries は dictionary の y を i に かえて es、じしょ 2さつ いじょう。predicted は predict の かこ「よそうした」で、-ed は「ティッド」と よむよ。
- A [level] → contradiction は contradict（はんたいの ことを いう）＋ ion で「むじゅん」。dictionaries は dictionary の y を i に かえて es、じしょ 2さつ いじょう。predicted は predict の すぎた ことを いう かたち「よそうした」で、-ed は「ティッド」と よむよ。
    「かこ」 is the grammar term 過去 in kana; the brief says tips should use child words such as すぎた かたち.
- B [level] → contradiction は contradict（はんたいの ことを いう）＋ ion で「むじゅん」。dictionaries は dictionary の y を i に かえて es、じしょ 2さつ いじょう。predicted は predict の すぎた ことの かたち「よそうした」で、-ed は「ティッド」と よむよ。
    "かこ" (過去) is grammar jargon; use the child wording used in earlier worlds.

## L855 conversation.lines[4].en  votes=2
before: The farm! They have fresh ice cream! I really think so!
- A [en] → The farm! They have fresh ice cream! I really think it's the best!
    'I really think so' agrees with someone else; tacked onto your own idea it sounds odd. This keeps the stressed 'really'. Update ja (ほんとうに いちばんだと おもう！) and segments[7] to match.
- B [en] → The farm! They have fresh ice cream! I really want to go!
    "I really think so!" agrees with someone else's idea; after Birimo's own suggestion it is odd. "I really want to go!" keeps the stressed REALLY. (ja: ほんとうに いきたい！; segments[7] same.)

## L864 teacher.segments[18].subtitleJa  votes=2
before: クイズ！ たしかめられるのは どっち？ A、5しょくの いろが ある。B、1日じゅう しあわせに なれる。かんがえて！
- A [ja] → クイズ！ たしかめられるのは どっち？ A、いろが 5しょく ある。B、1日じゅう しあわせに なれる。かんがえて！
    '5しょくの いろ' says color twice (5色の色). 'いろが 5しょく ある' is natural.
- B [ja] → クイズ！ たしかめられるのは どっち？ A、いろが 5しょく ある。B、1日じゅう しあわせに なれる。かんがえて！
    '5しょくの いろ' repeats 'color' (5色の色) and is unnatural. 'いろが 5しょく ある' is the natural way to say 'comes in five colors'.

## L870 conversation.rolePlay.turns[4].answers[0].ja  votes=3
before: あしたの まち だよ！
- A [consistency] → みらい都市だよ！
    City of Tomorrow is みらい都市 everywhere else (expressions, lines, subtitles). あしたの まち breaks the name.
- B [consistency] → みらいの まち だよ！
    City of Tomorrow is みらい都市 in the expressions, conversation and subtitles. 'あしたの まち' in the role-play is inconsistent and sounds like 'tomorrow's town'.
- C [consistency] → みらいとし だよ！
    City of Tomorrow is みらい都市 in expressions, lines and subtitles; role-play says あしたの まち (also in answers[0].reply.ja, answers[1].ja, answers[1].reply.ja)

## L870 conversation.rolePlay.turns[4].answers[1].ja  votes=2
before: あしたの まち だと おもう！
- A [consistency] → みらい都市だと おもう！
    Same name fix: みらい都市.
- B [consistency] → みらいの まち だと おもう！
    Same: keep City of Tomorrow translated the same way (みらい) across the lesson.

## L843 teacher.segments[19].subtitleJa  votes=1 OBJ
before: こたえは A！ For example は ほんとうの ことを おしえて くれるよ。すばらしい！
- B* [quiz] → こたえは A！ For example は かんがえを 絵の ように 見せて くれるよ。すばらしい！
    Same fix as say: "ほんとうの こと" wrongly suggests the opinion B is false.

## L846 conversation.lines[3].en  votes=1 OBJ
before: Yes, I do. Books and snacks are better at night!
- A* [objective] → Yes, I do. I love reading at night with snacks!
    Kiko's next line 'Me too! I love stories about the sea.' has nothing to answer: no one has said 'I love...'. With 'I love reading at night...' her 'Me too!' follows naturally. Update ja (うん、さんせい。よるに おやつを たべながら 本を よむのが だいすき！) and segments[7] say/subtitles to match.

## L849 conversation.lines[2].en  votes=1 OBJ
before: That's true, but I don't like the bugs.
- B* [objective] → Gus, that's true, but I don't like the bugs.
    Broken logic: the line follows Riko's "it's too hot", so "That's true, but" seems to agree with her and then contrast nothing. Naming Gus shows Haru answers Gus's "we can swim". (ja: ガス、それは そうだけど、…; segments[7] same.)

## L849 conversation.lines[2].ja  votes=1 OBJ
before: それは そうだけど、ぼくは むしが にがてなんだ。
- B* [objective] → ガス、それは そうだけど、ぼくは むしが にがてなんだ。
    Match the en fix: Haru is answering Gus, not Riko.

## L857 conversation.rolePlay.turns[4].answers[1].en  votes=1 OBJ
before: Got it! A picnic after work!
- A* [objective] → Got it! Lunch after work!
    Follows the partner fix. The reply 'I'll make sandwiches' still fits.

## L857 conversation.rolePlay.turns[4].answers[1].ja  votes=1 OBJ
before: わかった！ しごとの あとは ピクニック！
- A* [objective] → わかった！ しごとの あとは おひるごはん！
    Matches the en fix.

## L860 teacher.segments[17].say  votes=1 OBJ
before: Your turn! Captain Pell says, I love the stars at night. Ask more. Why do you think so? Can you tell me more?
- B* [en] → Your turn! Captain Pell says, I think the stars at night are the best. Ask more. Why do you think so? Can you tell me more?
    'Why do you think so?' needs an opinion with 'think'. 'I love the stars' is a feeling, so the model follow-up does not fit, and the lesson is about choosing the right follow-up.

## L860 teacher.segments[17].subtitleEn  votes=1 OBJ
before: Your turn! Captain Pell says, I love the stars at night. Ask more. Why do you think so? Can you tell me more?
- B* [en] → Your turn! Captain Pell says, I think the stars at night are the best. Ask more. Why do you think so? Can you tell me more?
    Keep the subtitle the same as the fixed say.

## L860 teacher.segments[17].subtitleJa  votes=1 OBJ
before: あなたの ばん！ ペルせんちょうが「よるの ほしが だいすき」と いったよ。もっと きこう。「どうして そう おもうの？ もっと おしえて くれる？」
- B* [en] → あなたの ばん！ ペルせんちょうが「よるの ほしが いちばん すてきだと おもう」と いったよ。もっと きこう。「どうして そう おもうの？ もっと おしえて くれる？」
    Japanese must match the fixed say (an opinion with おもう, so 'どうして そう おもうの？' fits).

## L863 conversation.aiTask.goalJa  votes=1 OBJ
before: キコが ピップの やくを するよ。ピップが ふしぎな うわさを はなすよ。Is that true? Where did you read that? と たしかめて、I think ～ because ～. で じぶんの かんがえも いおう。Why? と きかれたら りゆうを もう 1つ
- A* [ja] → キコが ピップの やくを するよ。ピップが ふしぎな うわさを はなすよ。Is that true? Where did you read that? と たしかめて、I think ～ because ～. で じぶんの かんがえも いおう。Why? と きかれたら りゆうを もう 1つ いおう
    The sentence is cut off (missing いおう). Other lessons end with 'りゆうを もう 1つ いおう'.

## L864 conversation.aiTask.goalJa  votes=1 OBJ
before: ビリモが ピップの やくを するよ。ピップと いっしょに こうこくを かんがえよう。"～" Is it a fact? / Hmm, that's an opinion. を つかって、I think ～ because ～. で こたえよう。Why? と きかれたら りゆうを もう 1つ
- A* [ja] → ビリモが ピップの やくを するよ。ピップと いっしょに こうこくを かんがえよう。"～" Is it a fact? / Hmm, that's an opinion. を つかって、I think ～ because ～. で こたえよう。Why? と きかれたら りゆうを もう 1つ いおう
    The sentence is cut off (missing いおう).

## L864 conversation.lines[6].ja  votes=1 OBJ
before: かしこい おかいものね！ 事実が きめる ときの たすけに なるわ。
- B* [ja] → かしこい おきゃくさんね！ 事実が きめる ときの たすけに なるわ。
    'Smart shoppers!' is about people, but 'かしこい おかいもの' means 'a smart purchase'. The role-play closing of the same lesson already says かしこい おきゃくさん.

## L867 conversation.aiTask.goalJa  votes=1 OBJ
before: キコが ペル船長の やくを するよ。ペル船長と クラスの ペットに ついて はなそう。I think so. ～. / I'm not sure about that. で 意見を いって、What do you mean by ～? で いみも たしかめよう。Why? と きかれたら りゆうを もう 1つ
- A* [ja] → キコが ペル船長の やくを するよ。ペル船長と クラスの ペットに ついて はなそう。I think so. ～. / I'm not sure about that. で 意見を いって、What do you mean by ～? で いみも たしかめよう。Why? と きかれたら りゆうを もう 1つ いおう
    The sentence is cut off (missing いおう).

## L870 conversation.lines[2].en  votes=1 OBJ
before: I see your point, but I have a different idea. A painting of Anchor! He can keep it forever.
- A* [objective] → I see your point, but I have a different idea. A painting of Anchor! Captain Pell can keep it forever.
    'He' right after 'Anchor' reads as the dog keeping the painting. The gift is for Captain Pell.

## L870 conversation.aiTask.goalJa  votes=1 OBJ
before: リコが ペル船長の やくを するよ。ペル船長に かんがえる灯台で まなんだ ことを はなそう。Sharing ideas makes the light brighter! と、I think ～ because ～. で いちばん たのしかった ことを つたえよう。Why? と きかれたら りゆうを もう 1つ
- A* [ja] → リコが ペル船長の やくを するよ。ペル船長に かんがえる灯台で まなんだ ことを はなそう。Sharing ideas makes the light brighter! と、I think ～ because ～. で いちばん たのしかった ことを つたえよう。Why? と きかれたら りゆうを もう 1つ いおう
    The sentence is cut off (missing いおう).

## L870 quiz-template  votes=1 OBJ
before: 解説: せいかいは「Sharing ideas makes the light brighter!」。ぶんの はじめは おおもじ、おわりは ピリオド（.）か クエスチョンマーク（?）だよ。
- B* [quiz] → 解説: せいかいは「Sharing ideas makes the light brighter!」。「かんがえを わけあうと、ひかりが もっと あかるく なる！」と いう いみだよ。
    The expression_choose explanation is about punctuation, which has nothing to do with choosing the meaning. It is also wrong for answers that end with '!' (this one, That's a great example. Thank you!, etc.). Explain the meaning instead. This affects every expression_choose item in the file.

## L841 teacher.segments[8].say  votes=1
before: Here's the point. Why is it so weak? asks for a reason. And remember, every idea helps the light. Big ideas, small ideas, all of them!
- C [tts] → Here's the point. The question, Why is it so weak, asks for a reason. And remember, every idea helps the light. Big ideas, small ideas, all of them!
    A question mark in mid-sentence makes TTS end the sentence with rising pitch, so 'asks for a reason' sounds like a new, broken sentence. Make the same change in subtitleEn.

## L842 conversation.rolePlay.turns[2].answers[2].reply.ja  votes=1
before: わあ、いい えらびかた！
- B [ja] → わあ、いい チョイス だね！
    "いい えらびかた" means "a good way of choosing", not "a nice choice"; unnatural Japanese.

## L843 conversation.rolePlay.turns[4].answers[0].en  votes=1
before: I like dogs better. For example, they play ball with me.
- B [en] → I like dogs better. They're fun. For example, they play ball with me.
    "For example" here gives a reason for a preference, not an example of a point; add the point it illustrates so the target is used correctly (ja: いぬの ほうが すき。たのしいよ。たとえば、…).

## L843 conversation.rolePlay.turns[4].answers[1].en  votes=1
before: I like cats better. For example, they sit on my lap.
- B [en] → I like cats better. They're sweet. For example, they sit on my lap.
    Same as answers[0]: For example needs a point to illustrate (ja: ねこの ほうが すき。あまえんぼう なの。たとえば、…).

## L844 teacher.segments[8].say  votes=1
before: Here's the point. Show two fingers. One reason is that. Another reason is that. Two reasons make an opinion strong!
- C [tts] → Here's the point. Show two fingers. One reason is that... Another reason is that... Two reasons make an opinion strong!
    With a full stop, 'One reason is that.' is read as a finished sentence with falling pitch ('that' as a pronoun). Ellipses keep the frame open, as a teacher would say it. Do the same in subtitleEn and in seg18.

## L845 conversation.rolePlay.turns[4].answers[0].ja  votes=1
before: よむのは たのしいと おもう。1つの りゆうは、ほんが あたらしい ばしょに つれて いって くれる から。たとえば、おはなしの なかで ドラゴンの しまに いったよ。
- B [consistency] → ほんを よむのは たのしいと おもう。りゆうの 1つは、ほんが あたらしい ばしょに つれて いって くれる こと。たとえば、ものがたりの なかで ドラゴンの しまに いったよ。
    The child reads Kiko's card aloud; the Japanese should match the same sentence elsewhere (school.expressions[0].ja / subtitles: りゆうの 1つは…こと, ものがたり).

## L845 teacher.segments[8].say  votes=1
before: Riko says, I think drawing is fun. One reason is that I can draw my dreams. Wow! The first lens is shining! Opinion, reason, example!
- C [tts] → Riko says, I think drawing is fun. One reason is that I can draw my dreams. Kiko says, Wow! The first lens is shining! Opinion, reason, example!
    'Wow! The first lens is shining!' is Kiko's dialog line, but it has no speaker tag, so it sounds like Riko's quote runs on or like Emma is reacting. Every other quote here has a 'says' tag. Update subtitleEn/Ja the same way (キコちゃん「わあ！ 1つめの レンズが ひかってる！」).

## L846 teacher.segments[20].say  votes=1
before: Great work! You can say I agree with you, ask Do you agree with me, and give a reason. Next, go and talk with Riko! See you!
- C [tts] → Great work! You can say, I agree with you. You can ask, Do you agree with me? And you can give a reason. Next, go and talk with Riko! See you!
    Two quoted phrases in one list with no commas or question mark get read flat as one run-on ('say I agree with you ask do you agree'). Splitting it gives clear pauses and question intonation. Same change in subtitleEn.

## L848 teacher.segments[8].say  votes=1
before: Birimo asks, Which is better, cake or ice cream? Hmm, it's hard to decide. Here's the point. Not sure? That's OK. Take your time!
- C [tts] → Birimo asks, Which is better, cake or ice cream? Then he says, Hmm, it's hard to decide. Here's the point. Not sure? That's OK. Take your time!
    When voiced, 'Hmm, it's hard to decide' with no tag sounds like Emma's own reaction rather than part of the dialog. Add a tag (or use 'Haru says', as the teacherScript has Haru say it). Same change in subtitleEn/Ja.

## L849 conversation.rolePlay.turns[3].answers[0].reply.ja  votes=1
before: ああ、カだね！ それは たしかに。
- B [ja] → ああ、カの ことだね！ それは たしかに。
    A single kana "カ" is hard to read as "mosquito" for a child; "カの ことだね" makes it clear.

## L849 teacher.segments[9].say  votes=1
before: Dict means say. Hand from your mouth! Contradiction. Two ideas say opposite things. Dictionaries. One dictionary, two dictionaries. Y changes to I, plus E S.
- C [tts] → Dict means say. Hand from your mouth! Contradiction. Two ideas say opposite things. Dictionaries. One dictionary, two dictionaries. The letter Y changes to the letter I, and we add E, S.
    TTS will read the bare 'I' as the pronoun ('Y changes to me...'), and 'E S' may run together. Saying 'the letter' makes the spelling rule clear when heard. Same change in subtitleEn.

## L851 teacher.segments[8].say  votes=1
before: Here's the point. Put the name at the end, so your friend knows it's their turn. And How about you? passes the turn to the next friend.
- C [tts] → Here's the point. Put the name at the end, so your friend knows it's their turn. And the question, How about you, passes the turn to the next friend.
    The mid-sentence '?' splits the sentence when voiced, so 'passes the turn...' comes out as a broken fragment. Same change in subtitleEn.

## L852 quiz-template  votes=1
before: いけんを つよく いいたい ときは、つよめる ことば（really・so・do など）を はっきり いおう。
- B [quiz] → いけんを つよく いいたい ときは、つよめる ことば（definitely・strongly・absolutely など、この レッスンの ことば）を はっきり いおう。
    The stress-quiz explanation always lists really・so・do; in L852 (and partly L851/L853/L854) the lesson's words are different (definitely, strongly...), so the example list should come from the lesson's own phonics words.

## L852 teacher.segments[6].say  votes=1
before: Riko is the chair. She stands up and says, Let's hear from everyone. Who wants to go first? Birimo plays Gus. I do! Fish sandwiches are the best because they're tasty.
- C [tts] → Riko is the chair. She stands up and says, Let's hear from everyone. Who wants to go first? Birimo plays Gus. He says, I do! Fish sandwiches are the best because they're tasty.
    With no 'says' tag, 'I do!' sounds like Emma herself is volunteering. Add a speaker tag so the voice can shift into the quote. Same change in subtitleEn.

## L852 teacher.segments[7].say  votes=1
before: Riko says, Thank you, Gus. Next, Gale, please. Now Birimo plays Gale. Rice balls are better because they're easy to carry. Haru says, Maybe we can make both!
- C [tts] → Riko says, Thank you, Gus. Next, Gale, please. Now Birimo plays Gale. He says, Rice balls are better because they're easy to carry. Haru says, Maybe we can make both!
    The untagged quote 'Rice balls are better...' sounds like Emma's own opinion. Add a speaker tag. Same change in subtitleEn.

## L853 teacher.segments[6].say  votes=1
before: Haru says, I think we should put flags on the lighthouse. Kiko waits for a pause and raises her hand. Can I say something? Riko smiles. Sure, go ahead.
- C [tts] → Haru says, I think we should put flags on the lighthouse. Kiko waits for a pause and raises her hand. She says, Can I say something? Riko smiles and says, Sure, go ahead.
    The untagged quotes sound like Emma is asking the child 'Can I say something?' and answering herself. Add speaker tags. Same change in subtitleEn.

## L853 teacher.segments[7].say  votes=1
before: Kiko says, Lanterns on the boats! Then Birimo plays Gale. Can I add one more thing? Seagulls can hang lanterns on the rocks! Haru says, I DO agree with you!
- C [tts] → Kiko says, Lanterns on the boats! Then Birimo plays Gale. He says, Can I add one more thing? Seagulls can hang lanterns on the rocks! Haru says, I DO agree with you!
    No speaker tag before Birimo/Gale's quote, so it sounds like Emma's own question. Same change in subtitleEn.

## L853 teacher.segments[9].say  votes=1
before: Sound time! Make the strong word loud and long. Listen to DO. I agree with you. I DO agree with you! Now it means, I really agree. Your turn!
- C [tts] → Sound time! Make the strong word loud and long. Listen to the word do. I agree with you. I DO agree with you! Now it means, I really agree. Your turn!
    On its own, 'Listen to DO.' risks being read as the letters D-O (two-letter all-caps words, like SO in L851/L854, are often spelled out). 'The word do' is safe. Also check the audio for the all-caps DO/SO in the model sentences.

## L855 teacher.segments[6].say  votes=1
before: Haru stands up. Today's topic is our school trip. What do you think? Riko says, I'd like to go to the aquarium because I love sea animals.
- C [tts] → Haru stands up and says, Today's topic is our school trip. What do you think? Riko says, I'd like to go to the aquarium because I love sea animals.
    With no tag, 'Today's topic is... What do you think?' sounds like Emma is starting the meeting and asking the child. Add 'and says'. Same change in subtitleEn.

## L856 teacher.segments[20].say  votes=1
before: Well done! You can ask what words mean. You can explain with It means. And you can say can the small, quick way. Next, go and talk with Birimo! See you!
- C [tts] → Well done! You can ask what words mean. You can explain with It means. And you can say the word can the small, quick way. Next, go and talk with Birimo! See you!
    'you can say can the small' is a tongue-twister when heard; 'the word can' marks it as the target word (as L859 does with 'the word and')

## L857 teacher.segments[20].say  votes=1
before: Great job! You can check an idea with So you mean. You can say Yes, exactly or Not quite. And to is tiny now! Next, go and talk with Haru! See you!
- C [tts] → Great job! You can check an idea with So you mean. You can say Yes, exactly or Not quite. And the word to is tiny now! Next, go and talk with Haru! See you!
    'And to is tiny now' is hard to parse by ear; 'the word to' makes clear 'to' is the topic

## L858 conversation.rolePlay.turns[2].partner.ja  votes=1
before: わたしは カモメが いちばんの てつだいやさんだと おもう！
- B [ja] → わたしは カモメが いちばんの おてつだいさんだと おもう！
    'てつだいやさん' sounds like a shop and is unnatural. The rest of the lesson says おてつだいさん for helper.

## L858 teacher.segments[6].say  votes=1
before: Birimo plays Gus. Seagulls are the best helpers! Riko asks, Could you give me an example? Sure. For example, we can carry flags to the rocks.
- C [tts] → Birimo plays Gus. Seagulls are the best helpers! Riko asks, Could you give me an example? Birimo says, Sure. For example, we can carry flags to the rocks.
    no speaker tag before 'Sure.', so by ear it sounds like Riko answers her own question

## L858 teacher.segments[20].say  votes=1
before: Excellent! You can ask for an example. You can give one with For example. And for is short and soft. Next, go and talk with Riko! See you soon!
- C [tts] → Excellent! You can ask for an example. You can give one with For example. And the word for is short and soft. Next, go and talk with Riko! See you soon!
    'And for is short' sounds like a broken sentence when spoken; 'the word for' fixes the join

## L859 teacher.segments[7].say  votes=1
before: Haru laughs. I'm not sure, but I think listening is the most important. Then I ask Birimo, Why do boats need a lighthouse? Hmm, give me a second. Because the sea is very dark at night!
- C [tts] → Haru laughs. I'm not sure, but I think listening is the most important. Then I ask Birimo, Why do boats need a lighthouse? Birimo says, Hmm, give me a second. Because the sea is very dark at night!
    without a speaker tag, Ms. Emma seems to answer her own question; the answer is Birimo's

## L861 conversation.lines[6].ja  votes=1
before: 事実は たしかめられて、意見は つたえあえる。どちらも 大じよ。
- A [consistency] → 事実は たしかめられて、意見は つたえあえる。どちらも 大事よ。
    事 is a grade-3 kanji, fine at L801+, and L858 already writes 大事. The half-kanji form 大じ looks odd (same thing in L862 大じに する and L866 seg 8).

## L861 teacher.segments[8].subtitleJa  votes=1
before: コツは これ。たしかめられる？ それなら 事実。おもう こと、かんじる こと？ それなら 意見。どちらも 大じだよ！
- A [consistency] → コツは これ。たしかめられる？ それなら 事実。おもう こと、かんじる こと？ それなら 意見。どちらも 大事だよ！
    Same 大じ → 大事 fix, to match L858.

## L861 teacher.segments[1].say  votes=1
before: Today's goal. Tell a fact from an opinion. Cats sleep a lot is a fact. Cats are the cutest animals is an opinion.
- C [tts] → Today's goal. Tell a fact from an opinion. "Cats sleep a lot" is a fact. "Cats are the cutest animals" is an opinion.
    without quotes, TTS reads 'Cats sleep a lot is a fact' as one run-on sentence; quotes (as in the expressions and L856 say) give the voice a frame and a pause

## L861 teacher.segments[13].say  votes=1
before: Repeat after me. Cats sleep a lot is a fact.
- C [tts] → Repeat after me. "Cats sleep a lot" is a fact.
    model line for the child; quotes help TTS put a pause before 'is a fact', matching expressions[0].en

## L861 teacher.segments[14].say  votes=1
before: Cats are the cutest animals is an opinion.
- C [tts] → "Cats are the cutest animals" is an opinion.
    model line for the child; quotes help TTS put a pause before 'is an opinion', matching expressions[1].en

## L861 teacher.segments[10].say  votes=1
before: Reason plus able, reasonable. Accept plus able, acceptable. Poss and vis aren't words, so they usually take ible. Your turn! Possible. Visible. Reasonable. Acceptable.
- C [tts] → Reason plus able, reasonable. Accept plus able, acceptable. Poss and vis aren't words, so they usually take I-B-L-E. Your turn! Possible. Visible. Reasonable. Acceptable.
    'ible' alone is not a word; TTS may say 'eye-bull' or something odd. Spelling it out is how a teacher says the ending

## L862 conversation.rolePlay.turns[3].answers[0].reply.en  votes=1
before: Ha ha! Birimo says, No, it's just for fun!
- A [consistency] → Ha ha! Birimo says, No, it's just my opinion!
    The natural answer to 'Is that a fact?' in this lesson is the target 'No, it's just my opinion.' The reply should model it (adjust ja to「ちがうよ、ぼくの いけんだよ！」).

## L862 teacher.segments[8].say  votes=1
before: Here's the point. It's just my opinion makes your words soft. Then others feel free to share, too.
- C [tts] → Here's the point. "It's just my opinion" makes your words soft. Then others feel free to share, too.
    'It's just my opinion makes your words soft' is a garden path by ear; quotes let TTS frame the phrase

## L862 teacher.segments[9].say  votes=1
before: Sound time! Terrible. Horrible. They end in ible. Strong words, so use them gently!
- C [tts] → Sound time! Terrible. Horrible. They end in I-B-L-E. Strong words, so use them gently!
    'ible' alone is not a word and TTS may mispronounce it; spell the ending

## L864 teacher.segments[9].say  votes=1
before: Sound time! Audible. You can hear it. Responsible. You take good care of things. Both end in ible.
- C [tts] → Sound time! Audible. You can hear it. Responsible. You take good care of things. Both end in I-B-L-E.
    'ible' alone is not a word and TTS may mispronounce it; spell the ending

## L865 teacher.segments[9].say  votes=1
before: Sound review! Possible, with ible. Questionable, with able. Now listen. Thanks for waiting. For is short and soft.
- C [tts] → Sound review! Possible, with I-B-L-E. Questionable, with able. Now listen. Thanks for waiting. For is short and soft.
    'ible' alone is not a word and TTS may mispronounce it; spell the ending

## L866 teacher.segments[9].say  votes=1
before: Review time! Inspect. Spect means look. Make binoculars with your hands! Predictable. Dict means say. Responsible ends in ible.
- C [tts] → Review time! Inspect. Spect means look. Make binoculars with your hands! Predictable. Dict means say. Responsible ends in I-B-L-E.
    'ible' alone is not a word and TTS may mispronounce it; spell the ending

## L866 teacher.segments[18].say  votes=1
before: Quiz time! Haru wants weekend homework, but you don't. What's a kind way to start? A, I see your point, but. B, No way! Think!
- C [tts] → Quiz time! Haru wants weekend homework, but you don't. What's a kind way to start? A, I see your point, but... B, No way! Think!
    'but.' with a full stop makes TTS drop the pitch as if the sentence ended; '...' keeps the open, unfinished tone of a starter phrase

## L867 conversation.lines[0].ja  votes=1
before: きょうの テーマは クラスの ペット。わたしたちの 学校で ペットを かった ほうが いいかな？ リコは どう おもう？
- A [consistency] → きょうの テーマは クラスの ペット。ぼくたちの 学校で ペットを かった ほうが いいかな？ リコは どう おもう？
    Haru always uses ぼく, so he would say ぼくたち, not わたしたち.

## L867 teacher.segments[6].subtitleJa  votes=1
before: ハルくん「わたしたちの 学校で ペットを かった ほうが いいかな？」 リコちゃん「そう おもう。せきにんを もつ ことを まなべるから。」 キコちゃん「それは どうかな。ペットの おせわは たいへんだよ。」
- A [consistency] → ハルくん「ぼくたちの 学校で ペットを かった ほうが いいかな？」 リコちゃん「そう おもう。せきにんを もつ ことを まなべるから。」 キコちゃん「それは どうかな。ペットの おせわは たいへんだよ。」
    Haru's voice: ぼくたち.

## L867 teacher.segments[8].say  votes=1
before: Here's the point. When a word is not clear, ask, What do you mean by? Then you really understand your friend.
- C [tts] → Here's the point. When a word is not clear, ask, What do you mean by...? Then you really understand your friend.
    'What do you mean by?' ends on a dangling preposition and sounds cut off; the ellipsis tells the voice a word goes there

## L867 teacher.segments[19].say  votes=1
before: You were great today! You can share your opinion about a class pet. You can ask, What do you mean by? Next, go and talk with Kiko! See you soon!
- C [tts] → You were great today! You can share your opinion about a class pet. You can ask, What do you mean by hard? Next, go and talk with Kiko! See you soon!
    'What do you mean by?' sounds cut off when voiced; use the lesson's full model question

## L868 school.testPoints[0]  votes=1
before: I think ～. First, ～. Second, ～. So, ～! の かたちで、いけん → りゆう 2つ → まとめ の 60 ごの 意見文を かける
- A [level] → I think ～. First, ～. Second, ～. So, ～! の かたちで、いけん → りゆう 2つ → まとめ の みじかい 意見文を いえる
    The app only checks speaking, so tell parents the child can say a short opinion paragraph, not write 60 words.

## L868 teacher.segments[20].say  votes=1
before: Fantastic writing! You can give your opinion, two reasons with First and Second, and end with So. Next, go and talk with Birimo! See you!
- B [level] → Fantastic job! You can give your opinion, two reasons with First and Second, and end with So. Next, go and talk with Birimo! See you!
    The child only said the paragraph and did not write it; praise what was actually done.

## L868 teacher.segments[20].subtitleEn  votes=1
before: Fantastic writing! You can give your opinion, two reasons with First and Second, and end with So. Next, go and talk with Birimo! See you!
- B [level] → Fantastic job! You can give your opinion, two reasons with First and Second, and end with So. Next, go and talk with Birimo! See you!
    Keep the subtitle the same as the fixed say.

## L868 teacher.segments[20].subtitleJa  votes=1
before: すばらしい 文！ 意見と、First と Second で りゆうを 2つ いって、So で おわれるね。このあと ビリモと おはなし してね！ バイバイ！
- B [level] → すばらしい！ 意見と、First と Second で りゆうを 2つ いって、So で おわれるね。このあと ビリモと おはなし してね！ バイバイ！
    Match the fixed say. 'すばらしい 文！' praises writing the child did not do.

## L869 teacher.segments[1].say  votes=1
before: Today's goal. Share a different idea politely. Check with, So you mean? And say thank you.
- C [tts] → Today's goal. Share a different idea politely. Check with, So you mean...? And say thank you.
    'So you mean?' alone sounds like a complete (odd) question; the ellipsis signals a phrase starter

## L870 conversation.rolePlay.turns[4].answers[0].reply.ja  votes=1
before: あしたの まち！ すてき！
- A [consistency] → みらい都市！ すてき！
    Same name fix: みらい都市.

## L870 conversation.rolePlay.turns[4].answers[1].reply.ja  votes=1
before: あしたの まち！ とても あかるく みえるね！
- A [consistency] → みらい都市！ とても あかるく みえるね！
    Same name fix: みらい都市.

## L870 teacher.segments[9].say  votes=1
before: World 29 sound review! Spectrum. Spect, look. Prediction. Dict, say. Incredible ends in ible. Agree plus able, agreeable.
- C [tts] → World 29 sound review! Spectrum. Spect, look. Prediction. Dict, say. Incredible ends in I-B-L-E. Agree plus able, agreeable.
    'ible' alone is not a word and TTS may mispronounce it; spell the ending
