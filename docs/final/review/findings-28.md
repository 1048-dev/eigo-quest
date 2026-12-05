# world 28: 指摘 151（欄 102・2人 いじょう 31・objective 41）

## L811 school.expressions[1].ja  votes=3 OBJ
before: にじの架け橋へ ようこそ！
- A* [objective] → にじの かけはしへ ようこそ！
    架 is not an elementary kanji (brief lists it as kana for grade 5); also missing bunsetsu space. Shown to the child in the quiz. Other fields already use にじの かけはし.
- B* [objective] → にじの かけはしへ ようこそ！
    架 is not an elementary-school kanji (brief lists 架 as kana for L801-1000); role-play and subtitles already write かけはし. This text is also shown in the generated quiz.
- C* [objective] → にじの かけはしへ ようこそ！
    架 is grade-5+ kanji (kana for L801-1000); subtitles already use かけはし. Also shown in the generated quiz.

## L811 conversation.lines[1].ja  votes=3 OBJ
before: ぼくが イリスの やくね！ にじの架け橋へ ようこそ！
- A* [objective] → ぼくが イリスの やくね！ にじの かけはしへ ようこそ！
    架 is not taught in elementary school; write in kana like subtitleJa (にじの かけはし).
- B* [objective] → ぼくが イリスの やくね！ にじの かけはしへ ようこそ！
    Kanji 架 is above grade 4; write it in kana as segments[6].subtitleJa does.
- C* [objective] → ぼくが イリスの やくね！ にじの かけはしへ ようこそ！
    架 is grade-5+ kanji; match subtitle/role-play spelling かけはし.

## L813 conversation.aiTask.goalJa  votes=2 OBJ
before: ハルが アマラの はなしの やくを するよ。アマラの はなしを きいて、How about in your country? と きかれたら In Japan, we ～. と 日本の がっこうの ことを つたえよう
- A* [ja] → ハルが アマラの やくを するよ。アマラの はなしを きいて、How about in your country? と きかれたら In Japan, we ～. と 日本の がっこうの ことを つたえよう
    'アマラの はなしの やく' is ungrammatical; Haru plays Amara (as in other lessons: 'ハルが アマラの やくを するよ').
- B [ja] → ハルが アマラの やくを するよ。アマラの はなしを きいて、How about in your country? と きかれたら In Japan, we ～. と 日本の がっこうの ことを つたえよう
    'アマラの はなしの やく' is unnatural Japanese (the role of Amara's talk). Other lessons say 'Xが Yの やくを するよ'.

## L814 conversation.aiTask.goalJa  votes=2 OBJ
before: リコが マテオの はなしの やくを するよ。マテオの はなしに That's interesting! We do it differently. と こたえて、日本の たべかたを つたえよう
- A* [ja] → リコが マテオの やくを するよ。マテオの はなしに That's interesting! We do it differently. と こたえて、日本の たべかたを つたえよう
    'マテオの はなしの やく' is ungrammatical; Riko simply plays Mateo.
- B [ja] → リコが マテオの やくを するよ。マテオの はなしに That's interesting! We do it differently. と こたえて、日本の たべかたを つたえよう
    'マテオの はなしの やく' is unnatural. Use the standard 'Yの やくを するよ'.

## L823 conversation.aiTask.goalJa  votes=2 OBJ
before: キコが アイノの いけんの やくを するよ。アイノの いけんを きいて、Yes, I agree. や I'm not sure. I see your point, but ～. で こたえ、Do you agree? と きいて みよう
- A* [ja] → キコが アイノの やくを するよ。アイノの いけんを きいて、Yes, I agree. や I'm not sure. I see your point, but ～. で こたえ、Do you agree? と きいて みよう
    'アイノの いけんの やく' is ungrammatical; Kiko plays Aino.
- B [ja] → キコが アイノの やくを するよ。アイノの いけんを きいて、Yes, I agree. や I'm not sure. I see your point, but ～. で こたえ、Do you agree? と きいて みよう
    'アイノの いけんの やく' is unnatural. Use 'アイノの やくを するよ'.

## L823 quiz-template  votes=3 OBJ
before: 〔Can I ask a question.（しつもんしても いい？）〕
- A* [quiz] → 〔Can I ask a question?（しつもんしても いい？）〕
    The weak-word quiz template adds a period to every phonics sentence, so questions end in '.' (also 'Are your reasons the same.' in L823 and 'What do you think of my idea.' in L825). That is a punctuation error shown to a child. Use '?' when the sentence starts with a question word or auxiliary, or add '?' to those phonics.words.
- B* [quiz] → 〔Can I ask a question?（しつもんしても いい？）〕 / 〔Are your reasons the same?（りゆうは おなじ？）〕
    The template adds '.' to question sentences. The quiz itself teaches that questions end with '?'. Add '?' to these phonics.words or don't add a period when the sentence is a question.
- C* [quiz] → 〔Can I ask a question?（しつもんしても いい？）〕 / 〔Are your reasons the same?（りゆうは おなじ？）〕
    The phonics sentence quiz adds '.' to questions (data phonics.words has no '?'). Questions need '?'; same for 'Do you want rice or bread' (L822) and 'What do you think of my idea' (L823/L825).

## L825 conversation.aiTask.goalJa  votes=2 OBJ
before: ハルが イリスの まえでの やくを するよ。イリスの まえで、I think ～. First, ～. Second, ～. で いけんを はっぴょうして、Do you agree? と きこう
- A* [ja] → ハルが イリスの やくを するよ。イリスの まえで、I think ～. First, ～. Second, ～. で いけんを はっぴょうして、Do you agree? と きこう
    'イリスの まえでの やく' is broken Japanese; the partner says 'Let's pretend I'm Iris', so Haru plays Iris.
- B* [ja] → ハルが イリスの やくを するよ。イリスの まえで、I think ～. First, ～. Second, ～. で いけんを はっぴょうして、Do you agree? と きこう
    'イリスの まえでの やく' is garbled. In starterEn the partner plays Iris ('Let's pretend I'm Iris').

## L828 teacherScript  votes=2 OBJ
before: Hello, everyone! Last time, we said, I've made this for you. It's a paper crane. Today, there is a mystery on the bridge! Aino says, My scarf is gone! Where did it go? Do you remember the Cave of Riddles? We are good detectives now. First, Riko finds a clue. It's a blue thread on the railing. Then, everyone is quiet. Suddenly, they hear a noise. Peep, peep! Haru says, First, we found a clue. Suddenly, we heard a noise. It must be a bird! Say it with me. First, we found a clue. Suddenly, we heard a noise. It must be a bird! Excellent! Kiko looks up and says, Look! A baby bird is sleeping in it. The scarf is a warm nest! Let's read Riko's detective notes. "The Case of the Missing Scarf. Clue one: a blue thread on the railing. Clue two: small feathers near the lamp. Clue three: a peep peep sound from above. Answer: a mother bird took the scarf. Now her baby is warm and happy. Aino says the bird can keep it. Case closed!" What was clue two? Small feathers near the lamp. Who took the scarf? A mother bird. Now, phonics. Bus stop. Say the s sound only once. Take care. One k sound. Good day. One d sound. Hot tea. One t sound. Great detective work, everyone!
- A* [consistency] → Hello, everyone! Last time, we said, I've made this for you. It's a paper crane. Today, there is a mystery on the bridge! Aino says, My scarf is gone! Where did it go? Do you remember the Cave of Riddles? We are good detectives now. First, Riko finds a clue. It's a blue thread on the railing. Then, everyone is quiet. Suddenly, they hear a noise. Peep, peep! Kiko says, First, we found a clue. Suddenly, we heard a noise. It must be a bird! Say it with me. First, we found a clue. Suddenly, we heard a noise. It must be a bird! Excellent! Riko looks up and says, Look! A baby bird is sleeping in it. The scarf is a warm nest! Let's read Riko's detective notes. "The Case of the Missing Scarf. Clue one: a blue thread on the railing. Clue two: small feathers near the lamp. Clue three: a peep peep sound from above. Answer: a mother bird took the scarf. Now her baby is warm and happy. Aino says the bird can keep it. Case closed!" What was clue two? Small feathers near the lamp. Who took the scarf? A mother bird. Now, phonics. Bus stop. Say the s sound only once. Take care. One k sound. Good day. One d sound. Hot tea. One t sound. Great detective work, everyone!
    Wrong speakers: in the dialog and segments Kiko says the First/Suddenly line and Riko says "A baby bird is sleeping in it."
- B* [consistency] → Hello, everyone! Last time, we said, I've made this for you. It's a paper crane. Today, there is a mystery on the bridge! Aino says, My scarf is gone! Where did it go? Do you remember the Cave of Riddles? We are good detectives now. First, Riko finds a clue. It's a blue thread on the railing. Then, everyone is quiet. Suddenly, they hear a noise. Peep, peep! Kiko says, First, we found a clue. Suddenly, we heard a noise. It must be a bird! Say it with me. First, we found a clue. Suddenly, we heard a noise. It must be a bird! Excellent! Riko looks up and says, Look! A baby bird is sleeping in it. The scarf is a warm nest! Let's read Riko's detective notes. "The Case of the Missing Scarf. Clue one: a blue thread on the railing. Clue two: small feathers near the lamp. Clue three: a peep peep sound from above. Answer: a mother bird took the scarf. Now her baby is warm and happy. Aino says the bird can keep it. Case closed!" What was clue two? Small feathers near the lamp. Who took the scarf? A mother bird. Now, phonics. Bus stop. Say the s sound only once. Take care. One k sound. Good day. One d sound. Hot tea. One t sound. Great detective work, everyone!
    Wrong speakers: in the dialog and segments Kiko says 'First, we found a clue...' and Riko says 'Look! A baby bird...', not Haru/Kiko.

## L831 school.expressions[2].ja  votes=3 OBJ
before: どの ばしょが いちばん すきだった？ ― ひびきの劇場が いちばん よかった。
- A* [objective] → どの ばしょが いちばん すきだった？ ― ひびきの げきじょうが いちばん よかった。
    劇 is a grade-6 kanji; segments already use ひびきの げきじょう.
- B* [objective] → どの ばしょが いちばん すきだった？ ― ひびきの げきじょうが いちばん よかった。
    劇 is a grade-6 kanji (brief lists 劇 as kana for L801-1000); also shown in the generated quiz. Segments already use ひびきの げきじょう.
- C* [objective] → どの ばしょが いちばん すきだった？ ― ひびきの げきじょうが いちばん よかった。
    劇 is a grade-6 kanji, too hard for 5th graders; the rest of the lesson writes げきじょう.

## L831 conversation.lines[3].ja  votes=3 OBJ
before: ひびきの劇場が いちばん よかった。わたしたちの げき、だいすき。
- A* [objective] → ひびきの げきじょうが いちばん よかった。わたしたちの げき、だいすき。
    劇 is a grade-6 kanji; segments already use ひびきの げきじょう.
- B* [objective] → ひびきの げきじょうが いちばん よかった。わたしたちの げき、だいすき。
    劇 is grade 6 kanji; should be kana.
- C* [objective] → ひびきの げきじょうが いちばん よかった。わたしたちの げき、だいすき。
    劇 is grade-6 kanji; the same line already writes げき in kana.

## L831 conversation.lines[5].ja  votes=3 OBJ
before: すごい たびね！ そして いまは にじの架け橋の 上よ。
- A* [objective] → すごい たびね！ そして いまは にじの かけはしの 上よ。
    架 is not an elementary kanji; segments use にじの かけはし.
- B* [objective] → すごい たびね！ そして いまは にじの かけはしの 上よ。
    架 is not an elementary kanji (brief lists 架 as kana); segments use にじの かけはし.
- C* [objective] → すごい たびね！ そして いまは にじの かけはしの 上よ。
    架 is not a grade 1-4 kanji; the subtitles write にじの かけはし.

## L831 conversation.rolePlay.turns[3].answers[0].ja  votes=3 OBJ
before: こだまの げきじょうが いちばん すきだった。
- A* [consistency] → ひびきの げきじょうが いちばん すきだった。
    Theater of Echoes is ひびきの げきじょう everywhere else; こだま is a different name.
- B* [consistency] → ひびきの げきじょうが いちばん すきだった。
    Theater of Echoes is ひびきの げきじょう everywhere else in the lesson; こだま is a different name.
- C [consistency] → ひびきの げきじょうが いちばん すきだった。
    Theater of Echoes is ひびきの げきじょう everywhere else in the lesson; こだま makes it sound like a different place.

## L831 quiz-template  votes=3 OBJ
before: おなじ もじが 2つ ならぶ けど、どちらも のこす（un＋n・n＋ness）。
- A* [quiz] → おなじ もじが 2つ ならぶ けど、どちらも のこす（un＋natural → unnatural）。
    Help for unnatural cites "n＋ness", which has nothing to do with this word; confusing.
- B [quiz] → dis ＋ appear → disappear（きえる）。dis-（〜ない・はんたい） の ことば。dis の s は 1つ（diss では ない）。
    The same 'ful の l は 1つ、dis の s も 1つ' sentence is shown for every dis/ful word (disappear, wonderful, thankfulness, unhelpful, disrespectful); mention only the part in the word.
- B [quiz] → un ＋ natural → unnatural（しぜんで ない）。un-（〜ない） の ことば。un の n と natural の n、おなじ もじが 2つ ならぶ けど、どちらも のこすよ。
    'n＋ness' is irrelevant to unnatural and confusing.
- C [quiz] → dis- の ことばでは「dis の s は 1つ（diss では ない）」、-ful の ことばでは「ful の l は 1つ（full では ない）」と、その ことばの パーツだけ せつめいする。
    The same help text appears for disappear (L831), wonderful (L832), thankfulness (L836), unhelpful (L837) and disrespectful (L839), so it explains a part the word does not have (dis- for wonderful, -ful for disappear). Confusing.

## L835 conversation.sceneJa  votes=3 OBJ
before: にじの架け橋の 上の ゆうじょうフェスティバル
- A* [objective] → にじの かけはしの 上の ゆうじょうフェスティバル
    架 is not an elementary kanji.
- B* [objective] → にじの かけはしの 上の ゆうじょうフェスティバル
    架 is not an elementary kanji; brief lists 架 as kana.
- C* [objective] → にじの かけはしの 上の ゆうじょうフェスティバル
    架 is above grade-4 kanji; should be kana.

## L836 teacher.segments[1].say  votes=3 OBJ
before: Today's goal. Write a thank-you letter. Dear friend, thank you for sharing your culture with me. And end it with, Please write back soon.
- A [level] → Today's goal. Practice a thank-you letter. Dear friend, thank you for sharing your culture with me. And end it with, Please write back soon.
    Goal is a writing task ("write a letter"); brief asks for say/tell versions at L801-1000.
- B* [level] → Today's goal. Say thank you, just like in a letter. Dear friend, thank you for sharing your culture with me. And end it with, Please write back soon.
    Brief: for L801-1000 'write a letter' tasks become say/tell versions (app cannot check writing); segment 17 is already a say task.
- C [level] → Today's goal. Say the words of a thank-you letter. Dear friend, thank you for sharing your culture with me. And end it with, Please write back soon.
    The brief turns long writing tasks (write a letter) into say/tell versions for L801-1000; the app cannot check writing.

## L836 teacher.segments[1].subtitleEn  votes=2 OBJ
before: Today's goal. Write a thank-you letter. Dear friend, thank you for sharing your culture with me. And end it with, Please write back soon.
- A [level] → Today's goal. Practice a thank-you letter. Dear friend, thank you for sharing your culture with me. And end it with, Please write back soon.
    Mirror the say fix.
- B* [level] → Today's goal. Say thank you, just like in a letter. Dear friend, thank you for sharing your culture with me. And end it with, Please write back soon.
    Match the fixed say.

## L836 teacher.segments[1].subtitleJa  votes=2 OBJ
before: きょうの ゴール。おれいの てがみを かこう。「ともだちへ。あなたの くにの ぶんかを おしえて くれて ありがとう。」 さいごは「また すぐ へんじを ちょうだいね。」
- A [level] → きょうの ゴール。おれいの てがみの ことばを いって みよう。「ともだちへ。あなたの くにの ぶんかを おしえて くれて ありがとう。」 さいごは「また すぐ へんじを ちょうだいね。」
    Mirror the say fix.
- B* [level] → きょうの ゴール。てがみの ように、おれいを いって みよう。「ともだちへ。あなたの くにの ぶんかを おしえて くれて ありがとう。」 さいごは「また すぐ へんじを ちょうだいね。」
    Letter-writing task → say version (brief rule for L801-1000).

## L838 teacher.segments[0].say  votes=3 OBJ
before: Hello, everyone! Our friends asked us, What is Japan like? So today, we're writing a Japan introduction. Pencils ready?
- A [level] → Hello, everyone! Our friends asked us, What is Japan like? So today, let's make a Japan introduction and say it out loud. Ready?
    An 8-10 sentence written introduction is a long writing task; brief asks for a say/tell version.
- B* [level] → Hello, everyone! Our friends asked us, What is Japan like? So today, let's make a Japan introduction and say it. Ready?
    An 8-10 sentence introduction is a long writing task for the child ('Pencils ready?'); brief says → say/tell version. All later child tasks are already 'say'.
- C [level] → Hello, everyone! Our friends asked us, What is Japan like? So today, let's make a Japan introduction and say it out loud. Ready?
    An 8-10 sentence written introduction is a long writing task; the brief asks for say/tell versions for 5th graders.

## L838 teacher.segments[0].subtitleEn  votes=2 OBJ
before: Hello, everyone! Our friends asked us, What is Japan like? So today, we're writing a Japan introduction. Pencils ready?
- A [level] → Hello, everyone! Our friends asked us, What is Japan like? So today, let's make a Japan introduction and say it out loud. Ready?
    Mirror the say fix.
- B* [level] → Hello, everyone! Our friends asked us, What is Japan like? So today, let's make a Japan introduction and say it. Ready?
    Match the fixed say.

## L838 teacher.segments[0].subtitleJa  votes=2 OBJ
before: みんな、こんにちは！ ともだちに「日本って どんな ところ？」って きかれたよ。だから きょうは 日本の しょうかい文を かくよ。えんぴつは いい？
- A [level] → みんな、こんにちは！ ともだちに「日本って どんな ところ？」って きかれたよ。だから きょうは 日本の しょうかいを 英語で いって みよう。じゅんびは いい？
    Mirror the say fix.
- B* [level] → みんな、こんにちは！ ともだちに「日本って どんな ところ？」って きかれたよ。だから きょうは 日本の しょうかいを かんがえて、いって みよう。じゅんびは いい？
    Writing task → say version.

## L839 conversation.sceneJa  votes=3 OBJ
before: にじの架け橋の さよなら さんぽ
- A* [objective] → にじの かけはしの さよなら さんぽ
    架 is not an elementary kanji.
- B* [objective] → にじの かけはしの さよなら さんぽ
    架 is not an elementary kanji; brief lists 架 as kana (the lesson title にじの架け橋 has the same problem).
- C* [objective] → にじの かけはしの さよなら さんぽ
    架 is above grade-4 kanji; should be kana.

## L840 conversation.sceneJa  votes=3 OBJ
before: にじの架け橋の 上で ステージ3 の グランドフィナーレ
- A* [objective] → にじの かけはしの 上で ステージ3 の グランドフィナーレ
    架 is not an elementary kanji.
- B* [objective] → にじの かけはしの 上で ステージ3 の グランドフィナーレ
    架 is not an elementary kanji; brief lists 架 as kana.
- C* [objective] → にじの かけはしの 上で ステージ3 の グランドフィナーレ
    架 is above grade-4 kanji; should be kana.

## L840 conversation.aiTask.goalJa  votes=3 OBJ
before: ビリモが イリスの やくを するよ。イリスに にじの架け橋で まなんだ ことを はなそう。Our languages are different, but our hearts are the same. と、おれいの ことばを つたえよう
- A* [objective] → ビリモが イリスの やくを するよ。イリスに にじの かけはしで まなんだ ことを はなそう。Our languages are different, but our hearts are the same. と、おれいの ことばを つたえよう
    架 is not an elementary kanji.
- B* [objective] → ビリモが イリスの やくを するよ。イリスに にじの かけはしで まなんだ ことを はなそう。Our languages are different, but our hearts are the same. と、おれいの ことばを つたえよう
    架 should be kana.
- C* [objective] → ビリモが イリスの やくを するよ。イリスに にじの かけはしで まなんだ ことを はなそう。Our languages are different, but our hearts are the same. と、おれいの ことばを つたえよう
    架 is above grade-4 kanji in child-facing text.

## L812 teacher.segments[9].say  votes=2
before: Sound time! Camera. In English, it's camera. The first part is strong. Camera. And video.
- B [level] → Sound time! Not ka-me-ra. In English, it's camera. The first part is strong. Camera. And video.
    'Camera. In English, it's camera.' says the same word twice with no katakana contrast, so the child can't hear what is different. teacherScript uses 'Not ka-me-ra', which makes the contrast clear.
- C [tts] → Sound time! Camera. Not ka-me-ra. In English, the first part is strong. Camera. And video. Video!
    Spoken, 'Camera. In English, it's camera.' says the same word twice with no contrast, and the line stops on 'And video.' with no model to repeat. Update subtitleEn to match.

## L820 vocab[0].ja  votes=2
before: あんない
- A [consistency] → あんないする ひと・あんない
    The lesson teaches guide as a person ('A guide shows you a new place' / あんないして くれる ひと), but the vocab meaning is only the act あんない, which also overlaps with show around (あんないして まわる) in the quiz choices.
- B [objective] → あんないする ひと（ガイド）
    In this lesson 'guide' is the person (segments[2]: 'A guide shows you a new place' / あんないして くれる ひと). 'あんない' means guidance, and it is too close to 'show around = あんないして まわる' in the meaning quiz.

## L825 conversation.rolePlay.turns[3].answers[0].ja  votes=2
before: それは いい ところだね！
- A [consistency] → それは いい ポイントだね！
    The target expression 'That's a good point!' is translated as それは いい ポイントだね！ everywhere else in the lesson, the quiz and the recap.
- B [consistency] → それは いい ポイントだね！
    The target 'That's a good point!' is translated いい ポイントだね everywhere else. Here 'いい ところ' could be read as 'a nice place' (the beach).

## L827 phonics.tipJa  votes=2
before: a kind of は「アカインダヴ」、made of は「メイダヴ」、put it on は「プティトン」、keep in touch は「キーピンタッチ」。しいんで おわる ことばの あとに ぼいんが くると つながるよ。
- A [level] → a kind of は「アカインダヴ」、made of は「メイダヴ」、put it on は「プティトン」、keep in touch は「キーピンタッチ」。まえの ことばの さいごの おとと、つぎの ことばの はじめの「ア・イ・ウ・エ・オ」の おとが つながるよ。
    しいん/ぼいん (子音/母音) is grammar jargon; brief asks for child words in tips (as already done in worlds 21-25).
- B [level] → a kind of は「アカインダヴ」、made of は「メイダヴ」、put it on は「プティトン」、keep in touch は「キーピンタッチ」。ことばの おわりの おとが、a・i・o などの おとで はじまる つぎの ことばと つながるよ。
    しいん/ぼいん is grammar jargon (子音/母音); brief asks for child words in tips for L801-1000.

## L829 conversation.rolePlay.turns[3].partner.en  votes=2
before: What have you done for a long time?
- A [en] → What's something you've done for a long time?
    "What have you done for a long time?" sounds odd/accusatory to a US ear; natural question for the target "I've ... since ...".
- B [en] → What have you done since you were little?
    'What have you done for a long time?' is unnatural English; the since-phrasing models the target and matches the answers (since I was six/seven/little).

## L838 teacher.segments[9].say  votes=3
before: Sound review! Hamburger. Judo. In We eat lunch at school, at is weak and quick. Made of sounds like may-dov.
- A [tts] → Sound review! Hamburger. Judo. In We eat lunch at school, at is weak and quick. Made of sounds like may-duv.
    Same respelling as L827 (May-duv, メイダヴ); "dov" pushes TTS toward the wrong vowel.
- B [consistency] → Sound review! Hamburger. Judo. In We eat lunch at school, at is weak and quick. Made of sounds like may-duv.
    L827 respelled made of as 'May-duv' (メイダヴ); 'may-dov' is inconsistent and TTS will say a different vowel. Same in subtitleEn.
- C [tts] → Sound review! Hamburger. Judo. We eat lunch at school. Here, at is weak and quick. Made of sounds like may-duv.
    'In We eat lunch at school, at is...' runs together aloud. 'may-dov' (TTS: 'dove') also doesn't match 'May-duv' in L827 and the メイダヴ subtitle.

## L838 teacher.segments[9].subtitleEn  votes=2
before: Sound review! Hamburger. Judo. In We eat lunch at school, at is weak and quick. Made of sounds like may-dov.
- A [tts] → Sound review! Hamburger. Judo. In We eat lunch at school, at is weak and quick. Made of sounds like may-duv.
    Mirror the say fix.
- B [consistency] → Sound review! Hamburger. Judo. In We eat lunch at school, at is weak and quick. Made of sounds like may-duv.
    Match the fixed say.

## L840 teacher.segments[20].say  votes=2
before: I'm so proud of you! You can share cultures, give speeches, and write letters in English. Keep in touch with your new friends. Next is World 29, the Lighthouse of Ideas! Now, go and talk with Birimo! See you!
- A [consistency] → I'm so proud of you! You can share cultures, give speeches, and share thank-you messages in English. Keep in touch with your new friends. Next is World 29, the Lighthouse of Ideas! Now, go and talk with Birimo! See you!
    Child did not (and the app cannot check) write letters; keep the recap to what they said.
- B [level] → I'm so proud of you! You can share cultures, give speeches, and say thank you to friends in English. Keep in touch with your new friends. Next is World 29, the Lighthouse of Ideas! Now, go and talk with Birimo! See you!
    Letter writing is not something the child practiced or the app can check (brief: no long writing tasks); praise what the child actually did. Same fix in subtitleEn/subtitleJa (てがみも かけるね → ともだちに おれいも いえるね).

## L812 conversation.rolePlay.turns[1].answers[1].reply.en  votes=1 OBJ
before: In Finland? You tell me!
- A* [objective] → In Finland, we take off our shoes, too!
    The child asks Aino about Finland and Aino answers 'You tell me!' - the question is left unanswered and the logic is broken. The new reply leads into turn 2 ('We both take off our shoes').

## L812 conversation.rolePlay.turns[1].answers[1].reply.ja  votes=1 OBJ
before: フィンランドで？ きみが こたえて！
- A* [objective] → フィンランドでも くつを ぬぐよ！
    Match the fixed English; Aino should answer the question about Finland.

## L815 conversation.rolePlay.turns[3].answers[1].en  votes=1 OBJ
before: Both countries have a big party for New Year.
- A* [objective] → Both countries have fun at New Year.
    Japanese New Year (shogatsu) is a quiet family holiday, not a 'big party'. A Japanese child would be teaching a wrong fact about Japan.

## L815 conversation.rolePlay.turns[3].answers[1].ja  votes=1 OBJ
before: どっちの くにも おしょうがつに おおきな パーティーを するね。
- A* [objective] → どっちの くにも おしょうがつを たのしむね。
    Match the fixed English; Japanese New Year is not a big party.

## L815 conversation.rolePlay.turns[3].answers[1].reply.en  votes=1 OBJ
before: Yes! A party for everyone.
- A* [objective] → Yes! Fun for everyone.
    The reply must fit the corrected answer (no 'party').

## L815 conversation.rolePlay.turns[3].answers[1].reply.ja  votes=1 OBJ
before: そう！ みんなの パーティー。
- A* [objective] → そう！ みんなで たのしむの。
    Match the fixed reply.

## L819 quiz-template  votes=1 OBJ
before: 解説: judo（じゅうどう）は 英語でも つかう 日本の ことば。のばす おと（とう・じゅう）は u を かかずに みじかく かく。
- B* [quiz] → 解説: judo（じゅうどう）は 英語でも つかう 日本の ことば。のばす おと（じゅう・どう）は u を かかずに みじかく かく。
    じゅうどう has どう, not とう, so the example in the explanation is wrong for this word.
- B [quiz] → 解説: ninja（にんじゃ）は 英語でも つかう 日本の ことば。「じゃ」は zya や jya では なく ja と かく。
    The word has じゃ, not じ, and the wrong choices are ninjya/ninzya. The explanation should name じゃ → ja (same text also in L825).

## L825 quiz-template  votes=1 OBJ
before: 〔What do you think of my idea.（わたしの アイデアを どう おもう？）〕
- B* [quiz] → 〔What do you think of my idea?（わたしの アイデアを どう おもう？）〕
    Question sentence shown with a period. Use '?' (same template issue as L823).

## L826 quiz-template  votes=1 OBJ
before: ぶんの はじめは おおもじ、おわりは ピリオド（.）か クエスチョンマーク（?）だよ。
- B* [quiz] → いみが「（日本語）」に あう ぶんを えらぼう。ぶんの おわりは ピリオド（.）・クエスチョンマーク（?）・びっくりマーク（!）の どれかだよ。
    expression_choose explanation talks about capitals/punctuation, not meaning, and says sentences end in . or ? while many answers here end in ! (It's nice to finally see you!, Welcome to the friendship festival!).

## L827 quiz-template  votes=1 OBJ
before: しいんで おわる ことばの あとに ぼいんで はじまる ことばが くると、つながって 1つの ことばの ように なる。
- A [quiz] → まえの ことばの さいごの おとと、つぎの ことばの はじめの「ア・イ・ウ・エ・オ」の おとが つながって、1つの ことばの ように なる。
    Quiz help uses jargon しいん/ぼいん (also L829, L830); use child words.
- A* [quiz] → ぶんの はじめは おおもじ、おわりは ピリオド（.）・クエスチョンマーク（?）・びっくりマーク（!）だよ。
    Many correct answers end with "!" (e.g. Thank you! I'll keep it forever.), so the help line contradicts the answer it explains.

## L827 conversation.rolePlay.turns[4].partner.ja  votes=1 OBJ
before: あなたの つるは つくえの うえに かざるね。わたしの ブレスレットは どこに しまう？
- B* [ja] → あなたの つるは つくえの うえに かざるね。わたしの ブレスレットは どう する？
    しまう = put away, but answer A is 'I'll wear it on my wrist every day'; EN 'Where will you keep' is neutral. JA must allow both answers.

## L827 teacher.segments[17].subtitleJa  votes=1 OBJ
before: あなたの ばん！ じぶんで つくれる おくりものを かんがえて。え？ カード？ I've made this for you と いって、なにか おしえてね。
- B* [ja] → あなたの ばん！ じぶんで つくれる おくりものを かんがえて。絵？ カード？ I've made this for you と いって、なにを つくったか おしえてね。
    Kana 'え？' reads as the interjection 'Eh?', not 'a drawing' (絵 is grade 2, allowed). 'なにか おしえてね' = 'tell me something', not 'tell what it is'.

## L828 conversation.lines[4].en  votes=1 OBJ
before: Look! A baby bird is sleeping in it.
- B* [objective] → Look, there's the scarf! A baby bird is sleeping in it.
    In the dialog nobody has found the scarf yet, so 'it' has no referent (previous line is 'It must be a bird!'); learners cannot tell what 'it' is. Same fix for .ja (みて、マフラーが あった！ ひなどりが その なかで ねて いるよ。) and segments[7].

## L830 conversation.rolePlay.turns[2].answers[1].ja  votes=1 OBJ
before: けんだまだよ！ ボールを この うえに のせるの。
- B* [ja] → けんだまだよ！ これで ボールを うけるの。
    EN is 'You catch the ball on it'; のせる (put on) loses 'catch' and the kendama lesson uses うける elsewhere (たまを おさらで うけて).

## L830 conversation.rolePlay.turns[2].answers[1].reply.ja  votes=1 OBJ
before: ボールを のせるの？ やって みたい！
- B* [ja] → ボールを うけるの？ やって みたい！
    Match EN 'Catch the ball?' and the fixed answer.

## L832 quiz-template  votes=1 OBJ
before: ful の l は 1つ、dis の s も 1つ（full・diss では ない）。
- A* [quiz] → （-ful の ことば）ful の l は 1つ（full では ない）。／（dis- の ことば）dis の s は 1つ（diss では ない）。
    One shared line mixes -ful and dis- rules, so wonderful/thankfulness/unhelpful help talks about dis, and disappear help talks about ful (L831-L839). Show only the rule for the word's own part.

## L834 teacherScript  votes=1 OBJ
before: Hello, everyone! Last time, we said, Friends can be different, but we can learn from each other. Today is rehearsal day on the bridge. There is a small stage in Friendship Plaza. Kiko goes first. She reads her speech very fast, and she only looks at her paper. I give her some tips. Speak clearly. Smile at the audience. Say it with me. Speak clearly. Smile at the audience. Great! Then I say, Look up from your paper. Kiko says, OK, I'll try. Remember the theater and the springs? Take a deep breath. Don't hurry. Take your time. Iris hangs a list of speech tips next to the stage. Let's read it. "Five Speech Tips. One, speak clearly and slowly. Two, look up from your paper. Three, smile at the audience. Four, stand up straight. Five, if you make a mistake, don't worry. Just take a breath and go on. Your friends are here to help you. Enjoy your speech!" What is tip number two? Look up from your paper. What do you do after a mistake? Take a breath and go on. Now, phonics. Excitement. Excite plus ment. Keep the e. Argument. Argue, drop the e, plus ment. Enjoyment. Enjoy plus ment. Amazement. Amaze plus ment. Keep the e again. Kiko, you can do it!
- A* [consistency] → Hello, everyone! Last time, we said, Friends can be different, but we can learn from each other. Today is rehearsal day on the bridge. There is a small stage in Friendship Plaza. Kiko goes first. She reads her speech very fast, and she only looks at her paper. I give her some tips. Speak clearly. Smile at the audience. Say it with me. Speak clearly. Smile at the audience. Great! Then Haru says, Look up from your paper. Kiko says, OK, I'll try. Remember the theater and the springs? Take a deep breath. Don't hurry. Take your time. Iris hangs a list of speech tips next to the stage. Let's read it. "Five Speech Tips. One, speak clearly and slowly. Two, look up from your paper. Three, smile at the audience. Four, stand up straight. Five, if you make a mistake, don't worry. Just take a breath and go on. Your friends are here to help you. Enjoy your speech!" What is tip number two? Look up from your paper. What do you do after a mistake? Take a breath and go on. Now, phonics. Excitement. Excite plus ment. Keep the e. Argument. Argue, drop the e, plus ment. Enjoyment. Enjoy plus ment. Amazement. Amaze plus ment. Keep the e again. Kiko, you can do it!
    Wrong speaker: in the dialog and segments Haru says "And look up from your paper, Kiko."

## L839 conversation.aiTask.goalJa  votes=1 OBJ
before: キコが イリスの やくを するよ。イリスに すきな 日本の たべものを せつめいしよう。～ is a kind of ～. / I think you'll love it because ～. / It's used for ～. を つかおう
- B* [objective] → キコが イリスの やくを するよ。イリスに すきな 日本の たべものを せつめいしよう。～ is a kind of ～. / I think you'll love it because ～. / We eat it to ～. を つかおう
    'It's used for ～.' is not in this lesson's grammar or targets; the target is 'We eat it to celebrate New Year.'

## L811 conversation.rolePlay.turns[0].partner.en  votes=1
before: Let's pretend I'm Iris, the rainbow bird. I take care of this bridge. Hello, traveler! Say hello to me!
- C [consistency] → Let's pretend I'm Iris, the white crane. I take care of this bridge. Hello, traveler! Say hello to me!
    Iris is introduced as an old white crane (teacherScript, crane TPR); 'rainbow bird' is a different picture. Change aiTask.starterEn and partner.ja (にじの とり → しろい ツル) the same way.

## L811 teacher.segments[9].say  votes=1
before: Sound time! In English, one part is strong. The other parts are short and soft. Listen. Energy. Not five long sounds. Energy!
- C [tts] → Sound time! In English, one part is strong. The other parts are short and soft. Listen. Energy. Not e-ne-ru-gi. Energy!
    Heard aloud, 'Not five long sounds' is puzzling; the katakana contrast (as in teacherScript) is what the child needs to hear. Update subtitleEn to match.

## L812 conversation.rolePlay.turns[1].answers[0].reply.en  votes=1
before: Good question! You tell me!
- A [en] → Good question! Let's think together!
    Answering a child's question with 'You tell me!' sounds like a dodge and a little rude. A warm partner would invite the child to think together, which still leads to turn 2.

## L812 conversation.rolePlay.turns[1].answers[0].reply.ja  votes=1
before: いい しつもん！ きみが こたえて！
- A [ja] → いい しつもん！ いっしょに かんがえよう！
    Match the revised English.

## L812 teacher.segments[9].subtitleEn  votes=1
before: Sound time! Camera. In English, it's camera. The first part is strong. Camera. And video.
- B [level] → Sound time! Not ka-me-ra. In English, it's camera. The first part is strong. Camera. And video.
    Keep in sync with the say fix (the katakana-vs-English contrast).

## L813 conversation.rolePlay.turns[3].answers[1].reply.en  votes=1
before: It starts at eight thirty.
- C [consistency] → It starts at eight.
    Amara's school card says 'Our first class starts at eight.' Change reply.ja to 8じに はじまるよ。 as well.

## L813 teacher.segments[10].say  votes=1
before: Museum. Volunteer. This one is strong at the end! Your turn! Idea, piano, museum, volunteer.
- C [tts] → Museum. Strong in the middle. Volunteer. This one is strong at the end! Your turn! Idea, piano, museum, volunteer.
    Heard aloud, 'This one' after two words is unclear, and museum (middle stress) sounds like it belongs to 'strong at the end'. Update subtitleEn to match.

## L816 teacher.segments[7].say  votes=1
before: Now Birimo is Aino. What's it like? Haru says, It's salty and delicious. Try one! Mmm! One more, and one more, and one more! I laugh and say, Birimo, that's four onigiri!
- C [tts] → Now Birimo is Aino. What's it like? Haru says, It's salty and delicious. Try one! Birimo takes a bite. Mmm! One more, and one more, and one more! I laugh and say, Birimo, that's four onigiri!
    No speaker change before 'Mmm! One more...', so the listener hears Haru eating the onigiri. Update subtitleEn (and subtitleJa: ビリモが ぱくっ。) to match.

## L816 teacher.segments[17].say  votes=1
before: Your turn! Think of a food you like. Explain it. Start with, It's a kind of. For example, Miso soup is a kind of soup!
- C [en] → Your turn! Think of a food you like. Explain it. Use, is a kind of. For example, Miso soup is a kind of soup!
    The example doesn't start with 'It's a kind of', so the instruction and example clash when heard. Update subtitleEn/subtitleJa to match.

## L817 conversation.rolePlay.turns[2].answers[1].reply.ja  votes=1
before: わあ、かばん！ あたまが いい！
- A [ja] → わあ、かばん！ すごい アイデア！
    あたまが いい describes a person, not a cloth that becomes a bag; for 'So smart!' about an object/idea a Japanese child would say すごい アイデア or よく できてる.

## L818 quiz-template  votes=1
before: 〔🔊（つなみ（うみから くる とても おおきな なみ））〕 … 解説: tsunami（つなみ（うみから くる とても おおきな なみ））は 英語でも つかう 日本の ことば。
- B [quiz] → 〔🔊（つなみ）〕 … 解説: tsunami（つなみ）は 英語でも つかう 日本の ことば。うみから くる とても おおきな なみの ことだよ。
    Nested double parentheses are hard for a child to read. The gloss should go in its own sentence (this also shows in L820).

## L818 teacher.segments[17].say  votes=1
before: Your turn! Which season do you like best? Say, I think, then your season, is the best!
- C [tts] → Your turn! Which season do you like best? For example, I think spring is the best! Now say your season.
    'Say, I think, then your season, is the best!' is a broken frame that's hard to follow by ear. A full model sentence is easier to copy. Update subtitleEn to match.

## L820 teacher.segments[8].say  votes=1
before: Here's the point. A guide video has three parts. Hello, places, and goodbye. Welcome to Japan. This is. Thank you for watching!
- C [tts] → Here's the point. A guide video has three parts. Hello, places, and goodbye. Welcome to Japan! This is a shrine. Thank you for watching!
    A standalone 'This is.' sounds like a cut-off sentence in TTS. Update subtitleEn (and This is a shrine in subtitleJa) to match.

## L822 teacher.segments[7].say  votes=1
before: Haru says, In my opinion, we should have more time to eat. I'm always the last one! Kiko asks, Birimo, what's your opinion? Birimo says, I think it's delicious. Can I have seconds? In my opinion is a polite I think.
- C [tts] → Haru says, In my opinion, we should have more time to eat. I'm always the last one! Kiko asks, Birimo, what's your opinion? Birimo says, I think it's delicious. Can I have seconds? Remember, In my opinion is a polite way to say I think.
    The teaching note runs straight on from Birimo's quote, so it sounds like Birimo says it, and 'a polite I think' is clumsy when spoken. Update subtitleEn to match.

## L823 teacher.segments[7].say  votes=1
before: Birimo plays Aino. Hmm, I'm not sure. I see your point, but I like winter better. Because I can make a giant snow Birimo!
- C [tts] → Birimo plays Aino. Hmm, I'm not sure. I see your point, but I like winter better. Haru asks, Why? Because I can make a giant snow Birimo!
    Haru's question (lines[4]) is missing, so 'Because...' answers nothing. Update subtitleEn/subtitleJa (ハルくん「どうして？」) to match.

## L824 school.expressions[0].ja  votes=1
before: 1つめ、たのしい。2つめ、からだに いい。
- B [ja] → 1つめは、たのしいから。2つめは、からだに いいから。
    Bare adjectives after 1つめ、 read like telegraphic translationese. Japanese gives reasons as '〜は、〜から'. The same text in lines[2].ja and segments[1]/[15].subtitleJa could match.

## L827 teacher.segments[9].say  votes=1
before: Sound time! Some words hold hands. A kind of. A-kain-duv. Made of. May-duv. The last sound joins the next word.
- C [tts] → Sound time! Some words hold hands. A kind of. Uh-kain-duv. Made of. May-duv. The last sound joins the next word.
    TTS will read the capital 'A-' as the letter 'ay'; the article here is the weak 'uh' sound, which is the point of the drill.

## L829 quiz-template  votes=1
before: しいんで おわる ことばの あとに ぼいんで はじまる ことばが くると、つながって 1つの ことばの ように なる。
- B [quiz] → ことばの おわりの おとと、a・i・u・e・o の おとで はじまる つぎの ことばが つながって、1つの ことばの ように なる。
    しいん/ぼいん are grammar jargon; brief wants child words in quiz help for L801-1000.

## L829 teacher.segments[7].say  votes=1
before: Mateo says, Almost every day! Now Birimo plays Amara. I've never seen snow. Kiko says, Aino says, You should come to Finland! There's snow all over in winter.
- C [tts] → Mateo says, Almost every day! Now Birimo plays Amara. I've never seen snow. Kiko tells us Aino's words. You should come to Finland! There's snow all over in winter.
    'Kiko says, Aino says,' back to back is hard to voice; the listener cannot tell who is speaking.

## L829 teacher.segments[8].say  votes=1
before: Here's the point. Have you ever asks about your whole life. Since tells when it started. Never means not even once.
- C [tts] → Here's the point. We use Have you ever to ask about your whole life. Since tells when it started. Never means not even once.
    Read aloud, 'Have you ever asks about...' sounds like a broken question; the quotes are invisible in audio.

## L830 teacher.segments[9].subtitleJa  votes=1
before: おとの ふりかえり！ keep in touch は キーピンタッチ。ことばが つながるね。ちいさい to は やさしく。I WANT to SWIM in the SEA。
- B [ja] → おとの ふりかえり！ keep in touch は キーピンタッチ。ことばが つながるね。ちいさい to は よわく かるく。I WANT to SWIM in the SEA。
    やさしく reads as 'kindly/easily' to a child; the point is a weak sound (tip and quiz say よわく).

## L830 quiz-template  votes=1
before: 英語の ひとは「オーリガーミ」の ように よむ ことが おおいよ。
- B [ja] → 英語を はなす ひとは「オーリガーミ」の ように よむ ことが おおいよ。
    '英語の ひと' is unnatural Japanese; same template for haiku/kimono/manga.

## L830 teacher.segments[8].say  votes=1
before: Here's the point. Made of tells what it's made from. Used for tells what it does. You should gives kind advice.
- C [tts] → Here's the point. Made of tells what it's made from. Used for tells what it does. We use You should to give kind advice.
    Spoken, 'You should gives kind advice' sounds like a grammar error ('should gives') that the child may copy.

## L830 teacher.segments[9].say  votes=1
before: Sound review! Keep in touch. Kee-pin-touch. The words join. And small to is soft. I WANT to SWIM in the SEA.
- C [tts] → Sound review! Keep in touch. Kee-pin-touch. The words join. And the small word to is soft. I want to swim in the sea.
    TTS may spell out all-caps words (S-E-A); stress belongs in the subtitle, not the voiced text. 'small to is soft' is also unclear aloud.

## L833 teacher.segments[7].say  votes=1
before: Kiko says, My friend Amara taught me Swahili. Jambo means hello! Birimo says, Jambo! Does it mean jam? Ha ha, no! Kindness is the best language.
- A [kid] → Kiko says, My friend Amara taught me Swahili. Jambo means hello! Birimo says, Jambo! Does it mean jam? Ha ha, not quite! Kindness is the best language.
    Ms. Emma should not say "No"; a gentle "not quite" keeps the joke warm.

## L833 teacher.segments[7].subtitleEn  votes=1
before: Kiko says, My friend Amara taught me Swahili. Jambo means hello! Birimo says, Jambo! Does it mean jam? Ha ha, no! Kindness is the best language.
- A [kid] → Kiko says, My friend Amara taught me Swahili. Jambo means hello! Birimo says, Jambo! Does it mean jam? Ha ha, not quite! Kindness is the best language.
    Mirror the say fix.

## L833 school.expressions[0].ja  votes=1
before: ともだちは ちがって いても いい。でも おたがいから まなべるんだ。
- B [ja] → ともだちは ちがって いても、おたがいから まなべるんだ。
    'ちがって いても いい。でも ...' makes でも contrast with 'it's OK', which is illogical; the role-play already uses the natural 'ちがって いても、おたがいから まなべる'. Same fix in lines[2].ja and segments[1]/[6]/[14].subtitleJa.

## L833 conversation.lines[2].ja  votes=1
before: ともだちは ちがって いても いい。でも おたがいから まなべるんだ。
- B [ja] → ともだちは ちがって いても、おたがいから まなべるんだ。
    Same unnatural でも contrast as expressions[0].ja.

## L833 teacher.segments[1].subtitleJa  votes=1
before: きょうの ゴール。「ともだちは ちがって いても いい。でも おたがいから まなべるんだ。」と いおう。ともだちが おしえて くれた ことも つたえよう。
- B [ja] → きょうの ゴール。「ともだちは ちがって いても、おたがいから まなべるんだ。」と いおう。ともだちが おしえて くれた ことも つたえよう。
    Keep the target translation consistent with the fixed expressions[0].ja.

## L833 teacher.segments[6].subtitleJa  votes=1
before: リコちゃん「きいて くれる？」 ハルくん「もちろん！ どうぞ。」 リコちゃんが よむよ。「ともだちは ちがって いても いい。でも おたがいから まなべるんだ。」
- B [ja] → リコちゃん「きいて くれる？」 ハルくん「もちろん！ どうぞ。」 リコちゃんが よむよ。「ともだちは ちがって いても、おたがいから まなべるんだ。」
    Consistency with the fixed target translation.

## L833 teacher.segments[14].subtitleJa  votes=1
before: まねして いってね。「ともだちは ちがって いても いい。でも おたがいから まなべるんだ。」
- B [ja] → まねして いってね。「ともだちは ちがって いても、おたがいから まなべるんだ。」
    Consistency with the fixed target translation.

## L835 school.expressions[2].ja  votes=1
before: マテオの ピニャータ ゲーム、すごく たのしかった！ ― わたしは アイノの ダンスが だいすきだった。
- B [ja] → マテオの ピニャータ ゲーム、すごく たのしかった！ ― わたしは アイノの ダンスが すごく よかった。
    For a performance just seen, 'だいすきだった' sounds like 'I used to love it'; natural Japanese for 'I loved Aino's dance' is すごく よかった. Same in lines[4].ja, rolePlay turns[4].answers[0].ja, segments[7]/[18].

## L835 conversation.lines[4].ja  votes=1
before: ぼくは アイノの ダンスが だいすきだった。見て！ はしが あおく ひかってる。
- B [ja] → ぼくは アイノの ダンスが すごく よかったな。見て！ はしが あおく ひかってる。
    Same unnatural だいすきだった for a one-time performance.

## L835 teacher.segments[8].subtitleJa  votes=1
before: ポイント。was so much fun は おわった ことの かんそう。I loved は「だいすき だった」。
- B [ja] → ポイント。was so much fun は おわった ことの かんそう。I loved は「すごく よかった・とても 気に入った」と いう いみ。
    Explaining I loved as だいすき だった teaches a misleading 'used to love' nuance; EN say is 'I liked it a lot'.

## L835 teacher.segments[7].say  votes=1
before: Riko says, Mateo's piñata game was so much fun! Haru says, I loved Aino's dance. Look! The bridge is shining blue now. And indigo, too!
- C [tts] → Riko says, Mateo's piñata game was so much fun! Haru says, I loved Aino's dance. Look! The bridge is shining blue now. I say, And indigo, too!
    'And indigo, too!' is Ms. Emma's own line, but voiced with no cue it sounds like Haru's. Other lessons use 'I say,' for this.

## L835 teacher.segments[9].say  votes=1
before: Sound review! Dis plus agree plus ment. Disagreement. Meet you sounds like meet-chu. Nice to meet-chu! In Can I ask a question, can is weak and quick.
- C [tts] → Sound review! Dis plus agree plus ment. Disagreement. Meet you sounds like meet-chu. Nice to meet-chu! Can I ask a question? Here, can is weak and quick.
    'In Can I ask a question, can is...' runs together aloud with no quotes and sounds like a garbled question. Say the phrase, pause, then explain.

## L835 teacher.segments[10].say  votes=1
before: And haiku, a short poem from Japan. English speakers say haiku. Your turn! Disagreement. Nice to meet you. Can I ask a question? Haiku.
- C [tts] → And haiku, a short poem from Japan. English speakers say it like hi-koo. Your turn! Disagreement. Nice to meet you. Can I ask a question? Haiku.
    'English speakers say haiku' tells the listener nothing in audio. The subtitle shows the stress, but the voice needs a hint.

## L836 teacher.segments[0].say  votes=1
before: Hello, dear friends! The festival is over, but our new friends are still in our hearts. So today, let's write them letters!
- A [level] → Hello, dear friends! The festival is over, but our new friends are still in our hearts. So today, let's practice thank-you letters for them!
    Brief: no long writing tasks for 5th graders (app cannot check writing); make it a say/practice task.

## L836 teacher.segments[0].subtitleEn  votes=1
before: Hello, dear friends! The festival is over, but our new friends are still in our hearts. So today, let's write them letters!
- A [level] → Hello, dear friends! The festival is over, but our new friends are still in our hearts. So today, let's practice thank-you letters for them!
    Mirror the say fix.

## L836 teacher.segments[0].subtitleJa  votes=1
before: こんにちは、みんな！ フェスティバルは おわったけど、あたらしい ともだちは まだ こころの なかに いるね。だから きょうは てがみを かこう！
- A [level] → こんにちは、みんな！ フェスティバルは おわったけど、あたらしい ともだちは まだ こころの なかに いるね。だから きょうは おれいの てがみの ことばを れんしゅう しよう！
    Mirror the say fix (no letter-writing task).

## L836 teacher.segments[9].say  votes=1
before: Sound review! Piano. The middle is strong. Sushi. In Let's ask them to help, them is weak and quick. Could you sounds like could-joo.
- C [tts] → Sound review! Piano. The middle is strong. Sushi. Let's ask them to help. Here, them is weak and quick. Could you sounds like could-joo.
    'In Let's ask them to help, them is...' is impossible to follow by ear. Say the sentence first, then comment.

## L837 teacher.segments[9].say  votes=1
before: Sound review! Calendar. Kimono. In rice or bread, or is weak. Take care has just one k sound. Tay-care.
- C [tts] → Sound review! Calendar. Kimono. Rice or bread. Here, or is weak. Take care has just one k sound. Tay-care.
    'In rice or bread, or is weak' sounds like word salad aloud ('or ... or'). Separate the example from the comment.

## L838 teacher.segments[20].say  votes=1
before: Wonderful writing! Now you can introduce Japan. You can tell about your town. And you can explain a word with It means. Next, go and talk with Riko! See you!
- A [level] → Wonderful job! Now you can introduce Japan. You can tell about your town. And you can explain a word with It means. Next, go and talk with Riko! See you!
    The child spoke, not wrote; matches the say/tell version.

## L838 teacher.segments[20].subtitleEn  votes=1
before: Wonderful writing! Now you can introduce Japan. You can tell about your town. And you can explain a word with It means. Next, go and talk with Riko! See you!
- A [level] → Wonderful job! Now you can introduce Japan. You can tell about your town. And you can explain a word with It means. Next, go and talk with Riko! See you!
    Mirror the say fix.

## L839 conversation.lines[4].ja  votes=1
before: イリスが かんがえる灯台だって いってたわ。つぎの いきさきよ。
- B [consistency] → イリスが かんがえる とうだいだって いってたわ。つぎの いきさきよ。
    Lighthouse is とうだい in kana everywhere else (vocab, role-play, segments); mixed 灯台 is inconsistent.

## L839 teacher.segments[9].say  votes=1
before: Sound review! Pajamas. Manga. In What do you think of my idea, of is weak. All over sounds like aw-low-ver.
- C [tts] → Sound review! Pajamas. Manga. What do you think of my idea? Here, of is weak. All over sounds like aw-low-ver.
    'In What do you think of my idea, of is weak' sounds like a broken question aloud. Say the example, pause, then comment.

## L840 teacher.segments[20].subtitleEn  votes=1
before: I'm so proud of you! You can share cultures, give speeches, and write letters in English. Keep in touch with your new friends. Next is World 29, the Lighthouse of Ideas! Now, go and talk with Birimo! See you!
- A [consistency] → I'm so proud of you! You can share cultures, give speeches, and share thank-you messages in English. Keep in touch with your new friends. Next is World 29, the Lighthouse of Ideas! Now, go and talk with Birimo! See you!
    Mirror the say fix.

## L840 teacher.segments[20].subtitleJa  votes=1
before: ほんとうに ほこらしいよ！ 英語で ぶんかを つたえあって、スピーチを して、てがみも かけるね。あたらしい ともだちと れんらくを とりあってね。つぎは ワールド29、かんがえる とうだい！ では、ビリモと おはなし してね！ またね！
- A [consistency] → ほんとうに ほこらしいよ！ 英語で ぶんかを つたえあって、スピーチを して、おれいの きもちも つたえられるね。あたらしい ともだちと れんらくを とりあってね。つぎは ワールド29、かんがえる とうだい！ では、ビリモと おはなし してね！ またね！
    Mirror the say fix.

## L840 school.expressions[2].ja  votes=1
before: つぎは、かんがえる灯台へ！
- B [consistency] → つぎは、かんがえる とうだいへ！
    Subtitles and role-play write かんがえる とうだい in kana; the expression (also shown in the quiz) should match. Same in lines[4].ja.

## L840 conversation.lines[4].ja  votes=1
before: あたらしい ともだちと れんらくを とりあってね。つぎは、かんがえる灯台へ！
- B [consistency] → あたらしい ともだちと れんらくを とりあってね。つぎは、かんがえる とうだいへ！
    Same kana/kanji inconsistency for the Lighthouse of Ideas.

## L840 teacher.segments[9].subtitleJa  votes=1
before: おとの だい ふりかえり！ volunteer は vol・un・「teer」。さいごが つよいよ。karaoke は carry・「oh」・key。I like summer and winter の and は よわく。keep in touch は「キーピンタッチ」みたいに きこえるよ。
- B [ja] → おとの だい ふりかえり！ volunteer は vol・un・「teer」。さいごが つよいよ。karaoke は キャリ・「オウ」・キー。I like summer and winter の and は よわく。keep in touch は「キーピンタッチ」みたいに きこえるよ。
    'carry・oh・key' uses unrelated English words as a sound guide inside the Japanese subtitle; confusing for a child. Katakana guide matches other lessons.

## L840 quiz-template  votes=1
before: おわりの y は i に かえてから つなげる（happy → happi）。
- B [quiz] → おわりの y は i に かえてから つなげる（friendly → friendli）。
    The example is always happy → happi even for friendliness/beautiful; use the quiz word so the rule is clear.

## L840 teacher.segments[9].say  votes=1
before: Big sound review! Volunteer. The end is strong. Karaoke. In I like summer and winter, and is weak. Keep in touch sounds like kee-pin-touch.
- C [tts] → Big sound review! Volunteer. The end is strong. Karaoke. I like summer and winter. Here, and is weak. Keep in touch sounds like kee-pin-touch.
    'In I like summer and winter, and is weak' is very confusing by ear ('In I like...', 'and ... and'). Separate the example from the comment.
