# world 17: 指摘 213（欄 136・2人 いじょう 58・objective 64）

## L485 conversation.rolePlay.turns[5].partner.en  votes=3 OBJ
before: Now say your whole plan! First, then, after that, finally!
- A* [objective] → Now say your plan! Start with first, and end with finally!
    Partner asks for all four steps but both answers only give First + Finally, then get 'Perfect!'
- B [objective] → Now say your plan! Start with first, and end with finally!
    Partner asks for all four steps, but both answers give only First + Finally; the prompt should match the answers
- C* [objective] → Now say your plan from first to finally!
    Partner asks for all four steps, but both child answers only say First and Finally; the request and answers do not match.

## L485 conversation.rolePlay.turns[5].partner.ja  votes=3 OBJ
before: こんどは けいかくを ぜんぶ いって！ まず、それから、その あと、さいごに！
- A* [objective] → こんどは けいかくを いって！ まず で はじめて、さいごに で おわってね！
    Match partner.en fix; answers contain only まず and さいごに
- B [objective] → こんどは けいかくを まとめて いって！ First で はじめて、Finally で おわってね！
    Match the revised prompt (answers use only First and Finally)
- C* [objective] → こんどは けいかくを さいしょから さいごまで いって！
    Match the partner.en fix so it fits the two-sentence answers.

## L491 teacher.segments[12].say  votes=3 OBJ
before: Be the moon. Walk in a circle around your sun. Slowly, slowly. Around and around!
- A* [objective] → Be the moon. Walk in a circle around your Earth. Slowly, slowly. Around and around!
    Factual error: the lesson teaches the moon goes around the Earth, not the sun (tpr action is around a friend)
- B* [objective] → Be the moon. Walk in a circle around the Earth. Slowly, slowly. Around and around!
    Wrong fact in the very lesson teaching it: the moon goes around the Earth, not the sun
- C* [objective] → Be the moon. Walk in a circle around your Earth. Slowly, slowly. Around and around!
    The lesson's fact is that the moon goes around the Earth, not the sun; this action teaches the wrong fact.

## L491 teacher.segments[12].subtitleJa  votes=3 OBJ
before: つきに なって。たいようの まわりを まるく あるいて。ゆっくり、ゆっくり。ぐるぐる！
- A* [objective] → つきに なって。ちきゅうの まわりを まるく あるいて。ゆっくり、ゆっくり。ぐるぐる！
    Factual error: moon circles the Earth
- B* [objective] → つきに なって。ちきゅうの まわりを まるく あるいて。ゆっくり、ゆっくり。ぐるぐる！
    The moon goes around the Earth
- C* [objective] → つきに なって。ちきゅうの まわりを まるく あるいて。ゆっくり、ゆっくり。ぐるぐる！
    Match the say fix (the moon goes around the Earth).

## L491 teacher.segments[12].subtitleEn  votes=3 OBJ
before: Be the moon. Walk in a circle around your sun. Slowly, slowly. Around and around!
- A* [objective] → Be the moon. Walk in a circle around your Earth. Slowly, slowly. Around and around!
    Factual error: moon circles the Earth
- B* [objective] → Be the moon. Walk in a circle around the Earth. Slowly, slowly. Around and around!
    The moon goes around the Earth
- C* [objective] → Be the moon. Walk in a circle around your Earth. Slowly, slowly. Around and around!
    Match the say fix (the moon goes around the Earth).

## L496 conversation.sceneJa  votes=2 OBJ
before: 宇宙飛行士の 写真を 見て、夢を 話す
- A* [objective] → うちゅうひこうしの しゃしんを 見て、ゆめを 話す
    宇宙飛行士・写真・夢 are beyond grade 1-2 kanji; the lesson writes these in kana everywhere else.
- B* [objective] → うちゅうひこうしの しゃしんを 見て、ゆめを 話す
    宇宙・飛行士・写真・夢 are above grade 1-2 kanji

## L497 conversation.sceneJa  votes=2 OBJ
before: 未来の 自分を 想像する
- A* [objective] → みらいの 自分を そうぞうする
    未・想像 are grade 3+ kanji; lesson uses みらい / そうぞう in kana.
- B* [objective] → みらいの 自分を そうぞうする
    未・想像 are above grade 1-2 kanji

## L497 conversation.rolePlay.turns[4].partner.ja  votes=3 OBJ
before: ビリモは コックさんに なるんだって！ ビリモの レストランに いく？
- A [consistency] → ビリモは シェフに なるんだって！ ビリモの レストランに いく？
    The lesson's word is chef = シェフ everywhere else (vocab, dialog, TPR); コックさん switches the term.
- B* [consistency] → ビリモは シェフに なるんだって！ ビリモの レストランに いく？
    en says chef and the lesson teaches chef = シェフ everywhere else
- C [consistency] → ビリモは シェフに なるんだって！ ビリモの レストランに いく？
    chef is シェフ everywhere else in the lesson (vocab, lines, segments).

## L497 teacher.segments[10].subtitleJa  votes=2 OBJ
before: あなたの ばん！ sun。son。one。won。わたしたちの チームが 1てん かちとった！
- A* [en] → あなたの ばん！ sun。son。one。won。わたしたちの チームが 1かい かったよ！
    Match the say fix (won one game).
- B [ja] → あなたの ばん！ sun。son。one。won。わたしたちの チームが 1てん とったよ！
    かちとった is stiff translationese for a child; 1てん とった is natural

## L498 conversation.sceneJa  votes=2 OBJ
before: 未来の くらし展示室で
- A* [objective] → みらいの くらしの てんじしつで
    未・展示室 are beyond grade 1-2 kanji; also missing の between くらし and the room.
- B* [objective] → みらいの くらしの てんじしつで
    未・展示室 are above grade 1-2 kanji

## L499 conversation.sceneJa  votes=2 OBJ
before: 理由を つけて、行きたい 星を 話す
- A* [objective] → りゆうを つけて、行きたい 星を 話す
    理由 is not grade 1-2 kanji; the lesson writes りゆう in kana.
- B* [objective] → りゆうを つけて、行きたい 星を 話す
    理由 is above grade 1-2 kanji

## L500 conversation.sceneJa  votes=2 OBJ
before: 500 回記念の 星空パーティー
- A* [objective] → 500回 きねんの 星空パーティー
    念 is a grade 4 kanji; also the space splits 500 from 回.
- B* [objective] → 500回 きねんの 星空パーティー
    記念 (念 is grade 4) is above grade 1-2 kanji

## L501 conversation.sceneJa  votes=2 OBJ
before: 星座の むかし話を 聞く
- A* [objective] → せいざの むかし話を 聞く
    座 is a grade 6 kanji; the lesson writes せいざ in kana.
- B* [objective] → せいざの むかし話を 聞く
    座 is grade 6 kanji

## L502 conversation.sceneJa  votes=2 OBJ
before: 自分で 星座を 作って 名前を つける
- A* [objective] → 自分で せいざを 作って 名前を つける
    座 is a grade 6 kanji; lesson writes せいざ in kana.
- B* [objective] → 自分で せいざを 作って 名前を つける
    座 is grade 6 kanji

## L503 conversation.sceneJa  votes=2 OBJ
before: 宇宙への メッセージを 書く
- A* [objective] → うちゅうへの メッセージを つくる
    宇宙 is beyond grade 1-2 kanji; and the child's task is to make the message orally, not write it.
- B* [objective] → うちゅうへの メッセージを つくる
    宇宙 is above grade 1-2 kanji; also avoid framing as a writing task

## L503 school.topic  votes=2 OBJ
before: Hello! We live on Earth. We like music.：じぶんたちの ことを しょうかいする メッセージを かく
- A [level] → Hello! We live on Earth. We like music.：じぶんたちの ことを しょうかいする メッセージを いう
    3rd graders get no sentence-writing tasks; the lesson's practice is saying the message (like the postcard fix in W13).
- B* [level] → Hello! We live on Earth. We like music.：じぶんたちの ことを しょうかいする メッセージを いう
    No sentence-writing tasks for grade 3; make it a speaking task (as done for はがき/にっき in earlier worlds)

## L504 conversation.sceneJa  votes=2 OBJ
before: 天文台の 子と 約束を する
- A* [objective] → 天文台の 子と やくそくを する
    約束 is grade 4 kanji; the lesson writes やくそく in kana.
- B* [objective] → 天文台の 子と やくそくを する
    約束 is grade 4 kanji

## L505 conversation.sceneJa  votes=2 OBJ
before: 天文台の 未来フェアで 発表する
- A* [objective] → 天文台の みらい フェアで はっぴょうする
    未・発表 are grade 3-4 kanji; the lesson writes みらい フェア / はっぴょう in kana.
- B* [objective] → 天文台の みらいフェアで はっぴょうする
    未・発表 are above grade 1-2 kanji

## L505 school.topic  votes=2 OBJ
before: In the future, I'm going to ～.：みらいの けいかくを 発表する（まとめ）
- A* [objective] → In the future, I'm going to ～.：みらいの けいかくを はっぴょうする（まとめ）
    発表 is a grade 3 kanji word.
- B* [objective] → In the future, I'm going to ～.：みらいの けいかくを はっぴょうする（まとめ）
    発表 is grade 3 kanji

## L506 conversation.sceneJa  votes=2 OBJ
before: ビンゴで 予定を 聞き合う
- A* [objective] → ビンゴで よていを 聞き合う
    予定 is grade 3 kanji; the lesson writes よてい in kana.
- B* [objective] → ビンゴで よていを 聞き合う
    予定 is grade 3 kanji

## L507 conversation.sceneJa  votes=2 OBJ
before: 週末の 計画を 相談する
- A* [objective] → しゅうまつの けいかくを そうだんする
    週末・計画・相談 are grade 2-3+ kanji words; the lesson writes them in kana.
- B* [objective] → しゅうまつの 計画を そうだんする
    末 (grade 4) and 相談 (grade 3) are above grade 1-2 kanji

## L508 conversation.sceneJa  votes=2 OBJ
before: 未来の 自分への メモを 書く
- A* [objective] → みらいの 自分への メモを つくる
    未 is grade 4 kanji; and the child's task is saying the note, not writing it.
- B* [objective] → みらいの 自分への メモを つくる
    未 is grade 4 kanji; also avoid framing as a writing task

## L508 school.topic  votes=2 OBJ
before: Dear future me, I will ～.：みらいの じぶんへの メモを かく（ふりかえり）
- A [level] → Dear future me, I will ～.：みらいの じぶんへの メモを いう（ふりかえり）
    3rd graders get no sentence-writing tasks (same fix as the L478 diary).
- B* [level] → Dear future me, I will ～.：みらいの じぶんへの メッセージを いう（ふりかえり）
    No sentence-writing tasks for grade 3; make it a speaking task

## L508 teacher.segments[17].say  votes=3 OBJ
before: Your turn! Write to future you. Dear future me, I will... Then, I hope... Any wish is OK!
- A [level] → Your turn! Talk to future you. Dear future me, I will... Then, I hope... Any wish is OK!
    The child's turn is a writing task; at this level it must be listen-and-say.
- B* [level] → Your turn! Talk to future you. Dear future me, I will... Then, I hope... Any wish is OK!
    The child's turn is a speaking turn, not writing
- C* [level] → Your turn! Talk to future you. Dear future me, I will... Then, I hope... Any wish is OK!
    The child's turn is a sentence-writing task; make it spoken.

## L508 teacher.segments[17].subtitleEn  votes=3 OBJ
before: Your turn! Write to future you. Dear future me, I will... Then, I hope... Any wish is OK!
- A [level] → Your turn! Talk to future you. Dear future me, I will... Then, I hope... Any wish is OK!
    Match the say fix.
- B* [level] → Your turn! Talk to future you. Dear future me, I will... Then, I hope... Any wish is OK!
    Match say
- C* [level] → Your turn! Talk to future you. Dear future me, I will... Then, I hope... Any wish is OK!
    Keep subtitleEn matching the revised say.

## L508 teacher.segments[17].subtitleJa  votes=3 OBJ
before: あなたの ばん！ みらいの じぶんへ かいてね。Dear future me, I will…。それから I hope…。どんな ねがいでも いいよ！
- A [level] → あなたの ばん！ みらいの じぶんに いってね。Dear future me, I will…。それから I hope…。どんな ねがいでも いいよ！
    Match the say fix (say, not write).
- B* [level] → あなたの ばん！ みらいの じぶんに いってね。Dear future me, I will…。それから I hope…。どんな ねがいでも いいよ！
    Match say: speaking, not writing
- C* [level] → あなたの ばん！ みらいの じぶんに いってみてね。Dear future me, I will…。それから I hope…。どんな ねがいでも いいよ！
    Writing task → say task, matching the revised say.

## L508 teacher.segments[1].say  votes=2 OBJ
before: Today's goal. Write a note to future you. Dear future me, I will keep studying English. Then add a wish. I hope you are happy.
- B* [level] → Today's goal. Talk to future you. Dear future me, I will keep studying English. Then add a wish. I hope you are happy.
    Goal is a writing task; grade 3 children only say it
- C* [level] → Today's goal. Make a note to future you and say it. Dear future me, I will keep studying English. Then add a wish. I hope you are happy.
    Sentence-writing task for a 3rd grader breaks the no-writing rule; make it a say task as done in earlier worlds.

## L508 teacher.segments[1].subtitleEn  votes=2 OBJ
before: Today's goal. Write a note to future you. Dear future me, I will keep studying English. Then add a wish. I hope you are happy.
- B* [level] → Today's goal. Talk to future you. Dear future me, I will keep studying English. Then add a wish. I hope you are happy.
    Match say
- C* [level] → Today's goal. Make a note to future you and say it. Dear future me, I will keep studying English. Then add a wish. I hope you are happy.
    Keep subtitleEn matching the revised say (no writing task).

## L508 teacher.segments[1].subtitleJa  votes=2 OBJ
before: きょうの ゴール。みらいの じぶんへ メモを かこう。Dear future me, I will keep studying English。それから ねがいを ひとつ。I hope you are happy。
- B* [level] → きょうの ゴール。みらいの じぶんに メッセージを いおう。Dear future me, I will keep studying English。それから ねがいを ひとつ。I hope you are happy。
    Match say: speaking, not writing
- C* [level] → きょうの ゴール。みらいの じぶんへの メモを つくって、いってみよう。Dear future me, I will keep studying English。それから ねがいを ひとつ。I hope you are happy。
    Writing task → say task, matching the revised say.

## L508 teacher.segments[20].say  votes=2 OBJ
before: Beautiful notes! You can write to future you with I will and I hope. Next, talk with Kiko! キコちゃん と おはなし してね. See you, future stars!
- B* [level] → Beautiful notes! You can talk to future you with I will and I hope. Next, talk with Kiko! キコちゃん と おはなし してね. See you, future stars!
    Wrap-up claims a writing skill; children practiced saying
- C* [level] → Beautiful notes! You can talk to future you with I will and I hope. Next, talk with Kiko! キコちゃん と おはなし してね. See you, future stars!
    Wrap-up praises a writing skill; the child only says the note.

## L508 teacher.segments[20].subtitleEn  votes=2 OBJ
before: Beautiful notes! You can write to future you with I will and I hope. Next, talk with Kiko! See you, future stars!
- B* [level] → Beautiful notes! You can talk to future you with I will and I hope. Next, talk with Kiko! See you, future stars!
    Match say
- C* [level] → Beautiful notes! You can talk to future you with I will and I hope. Next, talk with Kiko! See you, future stars!
    Keep subtitleEn matching the revised say.

## L508 teacher.segments[20].subtitleJa  votes=2 OBJ
before: すてきな メモ だったね！ I will と I hope で みらいの じぶんへ かけるね。このあと キコちゃんと おはなし してね。またね、みらいの スターたち！
- B* [level] → すてきな メモ だったね！ I will と I hope で みらいの じぶんに いえるね。このあと キコちゃんと おはなし してね。またね、みらいの スターたち！
    Match say
- C* [level] → すてきな メモ だったね！ I will と I hope で みらいの じぶんに いえるね。このあと キコちゃんと おはなし してね。またね、みらいの スターたち！
    Writing → saying, matching the revised say.

## L508 teacher.segments[8].subtitleJa  votes=2 OBJ
before: ポイント。じぶんへの やくそくは I will。じぶんへの やくそくは I will。ねがいは I hope。さいごは From me。それだけで OK！
- B [ja] → ポイント。じぶんに やくそく する ときは I will。じぶんへの やくそくは I will。ねがいは I hope。さいごは From me。それだけで OK！
    Identical sentence repeated twice in a row reads like a copy error
- C* [ja] → ポイント。じぶんへの やくそくは I will。ねがいは I hope。さいごは From me。それだけで OK！
    Identical sentence duplicated back to back in the subtitle.

## L509 conversation.sceneJa  votes=2 OBJ
before: 天文台の さよなら観察会
- A* [objective] → 天文台の さよなら かんさつかい
    観察 is grade 4 kanji.
- B* [objective] → 天文台の さよなら かんさつかい
    観察 is grade 4 kanji

## L509 school.topic  votes=2 OBJ
before: Will it ～? I'm going to ～.：天文台の さよなら観察会で ワールド17 を ふりかえる
- A* [objective] → Will it ～? I'm going to ～.：天文台の さよなら かんさつかいで ワールド17 を ふりかえる
    観察 is grade 4 kanji.
- B* [objective] → Will it ～? I'm going to ～.：天文台の さよなら かんさつかいで ワールド17 を ふりかえる
    観察 is grade 4 kanji

## L509 conversation.aiTask.goalJa  votes=2 OBJ
before: リコと、さよなら観察会で、Will it ～? I'm going to ～. I'll ～. を つかって ワールド17 の おもいでを はなそう
- A* [objective] → リコと、さよなら かんさつかいで、Will it ～? I'm going to ～. I'll ～. を つかって ワールド17 の おもいでを はなそう
    観察 is grade 4 kanji in child-facing text.
- B* [objective] → リコと、さよなら かんさつかいで、Will it ～? I'm going to ～. I'll ～. を つかって ワールド17 の おもいでを はなそう
    観察 is grade 4 kanji in child-facing goal

## L510 school.grammar  votes=2 OBJ
before: 未来の いいかたの まとめ（be going to・will・won't・I'll・I think ～ will ～・because）
- A* [objective] → みらいの いいかたの まとめ（be going to・will・won't・I'll・I think ～ will ～・because）
    未 is a grade 4 kanji; the world writes みらい in kana.
- B* [objective] → みらいの いいかたの まとめ（be going to・will・won't・I'll・I think ～ will ～・because）
    未 is grade 4 kanji

## L482 teacher.segments[4].say  votes=3
before: Plan. Something you decide to do later. Write it in your notebook. Plan!
- A [level] → Plan. Something you decide to do later. Like a weekend plan. Plan!
    'Write it in your notebook' is a writing task; brief bans writing tasks for this age
- B [level] → Plan. Something you decide to do later. Plan!
    Tells the child to write in a notebook; no writing tasks at this level, and it does not help explain the word
- C [level] → Plan. Something you decide to do later. Think about it! Plan!
    Writing instruction; grade-3 rule says no writing tasks. Keep the line short and spoken.

## L482 teacher.segments[4].subtitleJa  votes=3
before: plan。あとで する ことを きめた もの。ノートに かいておこう。plan！
- A [level] → plan。あとで する ことを きめた もの。しゅうまつの よてい みたいにね。plan！
    Match say fix; remove writing task
- B [level] → plan。あとで する ことを きめた もの。plan！
    Same as say: drop the writing instruction
- C [level] → plan。あとで する ことを きめた もの。かんがえて みよう！ plan！
    Match the say fix (no writing task).

## L482 teacher.segments[4].subtitleEn  votes=3
before: Plan. Something you decide to do later. Write it in your notebook. Plan!
- A [level] → Plan. Something you decide to do later. Like a weekend plan. Plan!
    Match say fix; remove writing task
- B [level] → Plan. Something you decide to do later. Plan!
    Same as say: drop the writing instruction
- C [level] → Plan. Something you decide to do later. Think about it! Plan!
    Match the say fix (no writing task).

## L483 conversation.rolePlay.turns[1].answers[1].ja  votes=2
before: つきの えはがきを あげるよ。
- A [consistency] → つきの ポストカードを あげるよ。
    postcard is ポストカード everywhere else in the lesson (vocab, lines, quiz)
- B [consistency] → つきの ポストカードを あげるよ。
    postcard is taught as ポストカード (vocab, quiz, dialog); えはがき here is a different word for the same item

## L485 teacher.segments[0].say  votes=3
before: Good evening, team! The sky is turning orange, then purple. Night is coming! Before the star party, we need a plan. Grab a pencil!
- A [level] → Good evening, team! The sky is turning orange, then purple. Night is coming! Before the star party, we need a plan. Let's think together!
    'Grab a pencil' implies writing the plan; the task is spoken, and writing tasks are out for this age
- B [level] → Good evening, team! The sky is turning orange, then purple. Night is coming! Before the star party, we need a plan. Let's think together!
    Grab a pencil suggests writing the plan; the task is spoken, and writing tasks are out of scope
- C [level] → Good evening, team! The sky is turning orange, then purple. Night is coming! Before the star party, we need a plan. Let's think together!
    'Grab a pencil' suggests a writing task; the lesson only asks the child to say a plan.

## L485 teacher.segments[0].subtitleJa  votes=3
before: こんばんは、チームの みんな！ そらが オレンジ、それから むらさきに。よるが くるよ！ ほしの パーティーの まえに けいかくを たてよう。えんぴつを もって！
- A [level] → こんばんは、チームの みんな！ そらが オレンジ、それから むらさきに。よるが くるよ！ ほしの パーティーの まえに けいかくを たてよう。いっしょに かんがえよう！
    Match say fix
- B [level] → こんばんは、チームの みんな！ そらが オレンジ、それから むらさきに。よるが くるよ！ ほしの パーティーの まえに けいかくを たてよう。いっしょに かんがえよう！
    Match the revised say
- C [level] → こんばんは、チームの みんな！ そらが オレンジ、それから むらさきに。よるが くるよ！ ほしの パーティーの まえに けいかくを たてよう。いっしょに かんがえよう！
    Match the say fix.

## L485 teacher.segments[0].subtitleEn  votes=3
before: Good evening, team! The sky is turning orange, then purple. Night is coming! Before the star party, we need a plan. Grab a pencil!
- A [level] → Good evening, team! The sky is turning orange, then purple. Night is coming! Before the star party, we need a plan. Let's think together!
    Match say fix
- B [level] → Good evening, team! The sky is turning orange, then purple. Night is coming! Before the star party, we need a plan. Let's think together!
    Match the revised say
- C [level] → Good evening, team! The sky is turning orange, then purple. Night is coming! Before the star party, we need a plan. Let's think together!
    Match the say fix.

## L486 teacher.segments[0].subtitleJa  votes=2
before: こんにちは、てんき ウォッチャーの みんな！ ピッ、ピッ、ピッ。ここは きしょうしつ。がめんが いっぱい！ でも リコちゃんが しんぱいそう。あした ほしが みたいんだって。
- A [ja] → こんにちは、てんき ウォッチャーの みんな！ ピッ、ピッ、ピッ。ここは てんきの へや。がめんが いっぱい！ でも リコちゃんが しんぱいそう。あした ほしが みたいんだって。
    きしょうしつ is a hard word for an 8-year-old; role-play already says てんきの へや
- B [level] → こんにちは、てんき ウォッチャーの みんな！ ピッ、ピッ、ピッ。ここは てんきの へや。がめんが いっぱい！ でも リコちゃんが しんぱいそう。あした ほしが みたいんだって。
    きしょうしつ is an unknown word for an 8-year-old in kana; the role-play already says てんきの へや

## L492 school.expressions[2].ja  votes=2
before: かのじょは この もけいが きっと きにいるよ！
- A [ja] → この もけい、きっと きにいるよ！
    かのじょは is stiff translationese for a child; lines[4].ja already drops it
- B [ja] → あの子は この もけいが きっと きにいるよ！
    かのじょ is translationese for she (and can mean girlfriend); a child would say あの子

## L495 teacher.segments[9].subtitleJa  votes=3
before: おとの ふりかえり！ I'll と she'll は やさしい L で おわる。won't は n と t。rotation は「シュン」、vision は「ジュン」で おわるよ。rotation は ちきゅう みたいに まわる こと！
- A [consistency] → おとの ふりかえり！ I'll と she'll は やさしい L で おわる。won't は n と t。rotation は「ション」、vision は「ジョン」で おわるよ。rotation は ちきゅう みたいに まわる こと！
    Every earlier lesson writes these endings as「ション」/「ジョン」
- B [consistency] → おとの ふりかえり！ I'll と she'll は やさしい L で おわる。won't は n と t。rotation は「ション」、vision は「ジョン」で おわるよ。rotation は ちきゅう みたいに まわる こと！
    Every earlier lesson in this world writes these endings as 「ション」/「ジョン」; switching to シュン/ジュン in the review is confusing
- C [consistency] → おとの ふりかえり！ I'll と she'll は やさしい L で おわる。won't は n と t。rotation は「ション」、vision は「ジョン」で おわるよ。rotation は ちきゅう みたいに まわる こと！
    Earlier lessons in this world always write these endings as 「ション」 and 「ジョン」; 「シュン」/「ジュン」 is a different kana sound for the same ending.

## L497 conversation.rolePlay.turns[1].answers[0].reply.en  votes=2
before: I think I'll be a scientist. I like the stars!
- A [consistency] → I think I'll be a doctor. I like helping people!
    In this lesson's model dialog Riko says she will be a doctor; in the role-play she suddenly says scientist.
- B [consistency] → I think I'll be a doctor. I like helping people!
    In this lesson's dialog Riko just said she will be a doctor; role-play Riko suddenly says scientist

## L497 conversation.rolePlay.turns[1].answers[0].reply.ja  votes=2
before: かがくしゃに なってると おもう。ほしが すきなの！
- A [consistency] → おいしゃさんに なってると おもう。ひとを たすけるのが すきなの！
    Match the en fix: Riko said doctor earlier in the same lesson.
- B [consistency] → おいしゃさんに なってると おもう。ひとを たすけるのが すきなの！
    Match the fix to en (Riko = doctor in this lesson)

## L497 conversation.rolePlay.turns[1].answers[1].reply.en  votes=2
before: I'll be a scientist! I'll study the stars!
- A [consistency] → I'll be a doctor! I'll help sick people!
    Same as above: Riko's dream in this lesson is doctor.
- B [consistency] → I'll be a doctor! I'll help sick people!
    Same: Riko's dream in this lesson's dialog is doctor

## L497 conversation.rolePlay.turns[1].answers[1].reply.ja  votes=2
before: かがくしゃに なる！ ほしの けんきゅうを するの！
- A [consistency] → おいしゃさんに なる！ びょうきの ひとを たすけるの！
    Match the en fix.
- B [consistency] → おいしゃさんに なる！ びょうきの ひとを たすけるの！
    Match the fix to en

## L498 teacher.segments[8].subtitleJa  votes=2
before: ポイント。みらいの よそうは I think の あとに will。みらいの よそうは I think ～ will。ちがう かんがえも すてき。だから Really? Why? と きいてみよう。
- B [ja] → ポイント。I think の あとに will で、みらいの よそう。みらいの よそうは I think ～ will。ちがう かんがえも すてき。だから Really? Why? と きいてみよう。
    Same phrase みらいの よそうは appears twice in a row; reads like a copy error
- C [ja] → ポイント。みらいの よそうは I think の あとに will。ちがう かんがえも すてき。だから Really? Why? と きいてみよう。
    Same sentence (みらいの よそうは...) repeated back to back in the subtitle.

## L501 teacher.segments[16].subtitleJa  votes=2
before: 「それを ねむい くまと よびました。」
- B [ja] → 「それを『ねむい くま』と よびました。」
    Without quotes ねむい くまと reads as 'with a sleepy bear'; expressions[2].ja quotes the name
- C [ja] → 「それを「ねむい くま」と よびました。」
    Without the inner quotes ねむい くまと reads like 'a sleepy bear and...'; the expression ja uses 「ねむい くま」.

## L502 conversation.rolePlay.turns[3].answers[0].ja  votes=3
before: にこにこ ネコ って よぼう！
- A [consistency] → しあわせ ねこ って よぼう！
    The Happy Cat is しあわせ ねこ in the dialog, expressions, subtitles and L509/L510; the role-play renames it にこにこ ネコ.
- B [consistency] → しあわせ ねこ って よぼう！
    The Happy Cat is しあわせ ねこ in expressions, dialog, subtitles and L509/L510; the target line should match
- C [consistency] → しあわせ ねこ って よぼう！
    The Happy Cat is 「しあわせ ねこ」 in the expressions, lines, segments and L509-510; the role-play renames it.

## L502 teacher.segments[16].subtitleJa  votes=2
before: 「しあわせ ねこと よぼう。」
- B [ja] → 「『しあわせ ねこ』と よぼう。」
    Without quotes ねこと reads as 'with a cat'; expressions[1].ja quotes the name
- C [ja] → 「しあわせ ねこって よぼう。」
    ねこと よぼう can be read as 'call it with the cat'; ねこって matches segment 7 and the lines.

## L503 quiz-template  votes=2
before: 💊 カプセルに いれて。
- B [quiz] → 📦 カプセルに いれて。
    💊 is a medicine pill; for 'capsule' in the space-message sense it confuses kids and suggests medicine
- C [kid] → 📦 カプセルに いれて。（or 🥫 / 🚀 — not the pill emoji）
    💊 is a medicine pill; it suggests putting a message in medicine and is not good to show children as 'capsule'.

## L504 conversation.rolePlay.turns[0].answers[0].reply.ja  votes=3
before: やった！ テレビでんわ だね！
- A [consistency] → やった！ ビデオつうわ だね！
    vocab teaches video call = ビデオつうわ; テレビでんわ is a different (dated) word for the same item.
- B [consistency] → やった！ ビデオつうわ だね！
    vocab video call = ビデオつうわ; use the same word the lesson teaches
- C [consistency] → やった！ ビデオつうわ だね！
    video call is taught as ビデオつうわ (vocab, quiz); テレビでんわ is a different, dated word.

## L504 conversation.rolePlay.turns[0].answers[1].ja  votes=3
before: いいよ！ テレビでんわ しよう！
- A [consistency] → いいよ！ ビデオつうわ しよう！
    Same as above; match the vocab translation.
- B [consistency] → いいよ！ ビデオつうわ しよう！
    Same as above: match vocab ビデオつうわ
- C [consistency] → いいよ！ ビデオつうわ しよう！
    Same: keep video call = ビデオつうわ as in vocab.

## L481 conversation.sceneJa  votes=1 OBJ
before: 遺跡の 先の 丘の 上、天文台に 着く
- B* [objective] → いせきの 先の おかの 上、天文台に つく
    遺・跡・丘・着 are not grade 1-2 kanji

## L482 conversation.sceneJa  votes=1 OBJ
before: 天文台の 食堂で、週末の 予定を 話す
- B* [objective] → 天文台の しょくどうで、しゅうまつの よていを 話す
    堂・末・予・定 are not grade 1-2 kanji

## L483 conversation.sceneJa  votes=1 OBJ
before: 天文台の 売店で、家族への おみやげを 選ぶ
- B* [objective] → 天文台の 売店で、かぞくへの おみやげを えらぶ
    族・選 are not grade 1-2 kanji

## L484 conversation.sceneJa  votes=1 OBJ
before: 星空観察会に さそう
- B* [objective] → 星空 かんさつ会に さそう
    観・察 are not grade 1-2 kanji

## L485 school.topic  votes=1 OBJ
before: First, we're going to eat. Then, we're going to watch the stars.：じゅんばんに よていを いう（まとめ・発表）
- B* [objective] → First, we're going to eat. Then, we're going to watch the stars.：じゅんばんに よていを いう（まとめ・はっぴょう）
    発・表 are grade 3 kanji

## L485 conversation.sceneJa  votes=1 OBJ
before: 夜の 観察会の 計画を 立てる
- B* [objective] → 夜の かんさつ会の 計画を 立てる
    観・察 are not grade 1-2 kanji

## L486 conversation.sceneJa  votes=1 OBJ
before: 天文台の 気象室で、天気予報を 見る
- B* [objective] → 天文台の きしょう室で、天気よほうを 見る
    象・予・報 are not grade 1-2 kanji

## L487 conversation.sceneJa  votes=1 OBJ
before: 気象室で、天気予報キャスターごっこ
- B* [objective] → きしょう室で、天気よほう キャスターごっこ
    象・予・報 are not grade 1-2 kanji

## L488 conversation.sceneJa  votes=1 OBJ
before: 星空観察会の じゅんび
- B* [objective] → 星空 かんさつ会の じゅんび
    観・察 are not grade 1-2 kanji

## L489 conversation.sceneJa  votes=1 OBJ
before: 望遠鏡を 運ぶのを 手伝う
- B* [objective] → ぼうえんきょうを はこぶのを 手つだう
    望・鏡・運・伝 are not grade 1-2 kanji

## L490 school.topic  votes=1 OBJ
before: Tomorrow, it will be cloudy in the morning.：てんきよほうの ばんぐみを つくって 発表する（まとめ）
- B* [objective] → Tomorrow, it will be cloudy in the morning.：てんきよほうの ばんぐみを つくって はっぴょうする（まとめ）
    発・表 are grade 3 kanji

## L490 conversation.sceneJa  votes=1 OBJ
before: 天気予報番組を 作って 発表する
- B* [objective] → 天気よほう番組を 作って はっぴょうする
    予・報・発・表 are not grade 1-2 kanji

## L492 conversation.sceneJa  votes=1 OBJ
before: 惑星の 模型を 見る
- B* [objective] → わくせいの もけいを 見る
    惑・模・型 are not grade 1-2 kanji

## L493 conversation.sceneJa  votes=1 OBJ
before: 宇宙ステーションの 展示室で
- B* [objective] → うちゅうステーションの てんじ室で
    宇・宙・展・示 are not grade 1-2 kanji

## L493 conversation.rolePlay.turns[1].answers[1].ja  votes=1 OBJ
before: ういちゃう からだと おもう！
- B* [ja] → ういちゃうから だと おもう！
    Wrong word break: 「からだ」 reads as body; it should be から＋だと

## L494 conversation.sceneJa  votes=1 OBJ
before: 屋上で 流れ星を 見る
- B* [objective] → おくじょうで ながれ星を 見る
    屋・流 are grade 3 kanji

## L495 conversation.sceneJa  votes=1 OBJ
before: 天文台の 宇宙クイズナイト
- B* [objective] → 天文台の うちゅうクイズナイト
    宇・宙 are grade 6 kanji

## L497 teacher.segments[10].say  votes=1 OBJ
before: Your turn! Sun. Son. One. Won. Our team won one point!
- A* [en] → Your turn! Sun. Son. One. Won. Our team won one game!
    In English you win a game and score/get a point; 'won one point' sounds wrong to a US ear.

## L497 teacher.segments[10].subtitleEn  votes=1 OBJ
before: Your turn! Sun. Son. One. Won. Our team won one point!
- A* [en] → Your turn! Sun. Son. One. Won. Our team won one game!
    Match the say fix.

## L503 school.testPoints  votes=1 OBJ
before: We live on ～. We like ～. で じぶんたちを しょうかいする メッセージを かける | oar の つづり（roar・board・aboard）
- B* [level] → We live on ～. We like ～. で じぶんたちを しょうかいする メッセージを いえる | oar の つづり（roar・board・aboard）
    Test point is a writing goal; children are only asked to say it

## L505 school.testPoints[0]  votes=1 OBJ
before: In the future, I'm going to ～. と りゆうを つけて 発表できる
- A* [objective] → In the future, I'm going to ～. と りゆうを つけて はっぴょう できる
    発表 is a grade 3 kanji word.

## L505 school.testPoints  votes=1 OBJ
before: In the future, I'm going to ～. と りゆうを つけて 発表できる | or・ore・oar・our の まとめ
- B* [objective] → In the future, I'm going to ～. と りゆうを つけて はっぴょうできる | or・ore・oar・our の まとめ
    発表 is grade 3 kanji

## L508 school.testPoints  votes=1 OBJ
before: Dear future me, I will ～. で みらいの じぶんへ メモを かける | -ture と ore の ふりかえり（future・adventure・explore）
- B* [level] → Dear future me, I will ～. で みらいの じぶんへ メッセージが いえる | -ture と ore の ふりかえり（future・adventure・explore）
    Test point is a writing goal; change to speaking

## L508 conversation.aiTask.goalJa  votes=1 OBJ
before: キコと、Dear future me, I will ～. I hope ～. で みらいの じぶんへの メモを つくって よもう（ほんとうの なまえや じゅうしょは かかなくて OK）
- B* [level] → キコと、Dear future me, I will ～. I hope ～. で みらいの じぶんへの メモを つくって いおう（ほんとうの なまえや じゅうしょは いわなくて OK）
    よもう asks the child to read a text aloud; it is a speaking task

## L510 school.testPoints[0]  votes=1 OBJ
before: be going to・will で よていや ゆめを 発表できる
- A* [objective] → be going to・will で よていや ゆめを はっぴょう できる
    発表 is a grade 3 kanji word.

## L510 school.testPoints[1]  votes=1 OBJ
before: -tion・-sion・-ture・'ll・同音異義語・oar の まとめ
- A* [objective] → -tion・-sion・-ture・'ll・おなじ おとの ことば・oar の まとめ
    同音異義語 is a hard kanji term; the course calls these おなじ おとの ことば.

## L510 school.testPoints  votes=1 OBJ
before: be going to・will で よていや ゆめを 発表できる | -tion・-sion・-ture・'ll・同音異義語・oar の まとめ
- B* [objective] → be going to・will で よていや ゆめを はっぴょうできる | -tion・-sion・-ture・'ll・おなじ おとの ことば・oar の まとめ
    発表・同音異義語 are hard kanji/terms for grade 3; the lessons call it おなじ おとの ことば

## L483 conversation.rolePlay.closing.ja  votes=1
before: かぞく、この おみやげを きっと よろこぶね！
- B [ja] → かぞくは この おみやげを きっと よろこぶね！
    「かぞく、」 sounds like calling out to the family; the particle は is needed

## L484 teacher.segments[1].say  votes=1
before: Today's goal. Invite friends and answer. Are you going to join us? Yes, I am. Or no, I'm not. ことわるときは よていも.
- C [tts] → Today's goal. Invite friends and answer. Are you going to join us? Yes, I am. Or no, I'm not. ことわる ときは よていも いってね.
    Japanese ends on a cut-off fragment (よていも.), which TTS reads with a flat, unfinished tone; the subtitle has the full phrase.

## L484 teacher.segments[7].say  votes=1
before: Haru yawns. No, I'm not. I'm going to sleep early. Riko says, OK. Maybe next time! Then Birimo whispers, There's hot cocoa at the party. Hot cocoa? OK, I'm going to join you!
- C [tts] → Haru yawns. No, I'm not. I'm going to sleep early. Riko says, OK. Maybe next time! Then Birimo whispers, There's hot cocoa at the party. Haru jumps up. Hot cocoa? OK, I'm going to join you!
    When read aloud, the last line sounds like Birimo is still talking; add a short cue that Haru is speaking.

## L484 teacher.segments[7].subtitleEn  votes=1
before: Haru yawns. No, I'm not. I'm going to sleep early. Riko says, OK. Maybe next time! Then Birimo whispers, There's hot cocoa at the party. Hot cocoa? OK, I'm going to join you!
- C [tts] → Haru yawns. No, I'm not. I'm going to sleep early. Riko says, OK. Maybe next time! Then Birimo whispers, There's hot cocoa at the party. Haru jumps up. Hot cocoa? OK, I'm going to join you!
    Match the say fix.

## L484 teacher.segments[7].subtitleJa  votes=1
before: ハルくんは あくび。「いかない。はやく ねる よてい。」 リコちゃん「わかった。また こんどね！」 すると ビリモが ひそひそ。「パーティーには ホットココアが あるよ。」「ホットココア？ じゃあ、いく！」
- C [tts] → ハルくんは あくび。「いかない。はやく ねる よてい。」 リコちゃん「わかった。また こんどね！」 すると ビリモが ひそひそ。「パーティーには ホットココアが あるよ。」 ハルくんが とびおきる。「ホットココア？ じゃあ、いく！」
    Match the say fix: make it clear who speaks.

## L485 conversation.lines[2].ja  votes=1
before: それから、ジャケットを きて やねに いく。
- B [consistency] → それから、ジャケットを きて おくじょうに いく。
    The observatory roof is おくじょう (as in this lesson's role-play and L488/489/494); やねに いく sounds like climbing onto a roof

## L485 teacher.segments[6].subtitleJa  votes=1
before: きいてね。わたし「だれから はじめる？」 リコちゃん「まず、ばんごはんを たべる。」 ハルくん「それから、ジャケットを きて やねに いく。」
- B [consistency] → きいてね。わたし「だれから はじめる？」 リコちゃん「まず、ばんごはんを たべる。」 ハルくん「それから、ジャケットを きて おくじょうに いく。」
    Same as lines[2].ja: roof = おくじょう

## L486 teacher.segments[9].say  votes=1
before: Sound time! This ending is buzzy. Zhun. We spell it S I O N. Television. Vision. Decision. Division.
- C [tts] → Sound time! This ending is buzzy, like the end of vision. We spell it S I O N. Television. Vision. Decision. Division.
    'Zhun' is not a real word; English TTS will likely say 'zun' or read it like Chinese pinyin, so the child hears the wrong sound. Point to a real word instead.

## L486 teacher.segments[9].subtitleEn  votes=1
before: Sound time! This ending is buzzy. Zhun. We spell it S I O N. Television. Vision. Decision. Division.
- C [tts] → Sound time! This ending is buzzy, like the end of vision. We spell it S I O N. Television. Vision. Decision. Division.
    Match the say fix.

## L488 conversation.lines[1].en  votes=1
before: Let's check the temperature. It's fifteen degrees.
- A [en] → Let's check the temperature. It's fifteen degrees Celsius.
    In American English 'fifteen degrees' means 15°F (freezing), contradicting 'It won't be cold'; say Celsius

## L488 teacher.segments[6].say  votes=1
before: Let's listen. Kiko says, Will it be cold on the roof tonight? I'm a little worried. Haru says, It's fifteen degrees. Riko says, It won't be cold. Don't worry.
- A [en] → Let's listen. Kiko says, Will it be cold on the roof tonight? I'm a little worried. Haru says, It's fifteen degrees Celsius. Riko says, It won't be cold. Don't worry.
    Same Fahrenheit/Celsius ambiguity for US English

## L488 teacher.segments[6].subtitleEn  votes=1
before: Let's listen. Kiko says, Will it be cold on the roof tonight? I'm a little worried. Haru says, It's fifteen degrees. Riko says, It won't be cold. Don't worry.
- A [en] → Let's listen. Kiko says, Will it be cold on the roof tonight? I'm a little worried. Haru says, It's fifteen degrees Celsius. Riko says, It won't be cold. Don't worry.
    Match say fix

## L488 teacher.segments[11].say  votes=1
before: Let's move! Check the thermometer. Fifteen degrees! Now, fold the blanket. In half, and in half again.
- A [en] → Let's move! Check the thermometer. Fifteen degrees Celsius! Now, fold the blanket. In half, and in half again.
    Same Fahrenheit/Celsius ambiguity for US English

## L488 teacher.segments[11].subtitleEn  votes=1
before: Let's move! Check the thermometer. Fifteen degrees! Now, fold the blanket. In half, and in half again.
- A [en] → Let's move! Check the thermometer. Fifteen degrees Celsius! Now, fold the blanket. In half, and in half again.
    Match say fix

## L488 conversation.lines[0].ja  votes=1
before: こんや やねの うえは さむいかな？ちょっと しんぱい。
- B [consistency] → こんや おくじょうは さむいかな？ちょっと しんぱい。
    This lesson's role-play says おくじょう for the same line; やねの うえ sounds like sitting on a roof (also seg[10]/[13] say やね)

## L488 teacher.segments[6].subtitleJa  votes=1
before: きいてね。キコちゃん「こんや やねの うえは さむいかな？ ちょっと しんぱい。」 ハルくん「15ど だよ。」 リコちゃん「さむく ならないよ。しんぱい しないで。」
- B [consistency] → きいてね。キコちゃん「こんや おくじょうは さむいかな？ ちょっと しんぱい。」 ハルくん「15ど だよ。」 リコちゃん「さむく ならないよ。しんぱい しないで。」
    Same as lines[0].ja: roof = おくじょう

## L489 conversation.lines[0].ja  votes=1
before: ぼうえんきょうを やねに もっていかないと。でも この はこ おもいわ。
- B [consistency] → ぼうえんきょうを おくじょうに もっていかないと。でも この はこ おもいわ。
    The role-play's same line says おくじょう; the roof of a building you walk up stairs to is おくじょう

## L489 teacher.segments[6].subtitleJa  votes=1
before: きいてね。わたし「ぼうえんきょうを やねに もっていかないと。でも この はこ おもいわ。」 ハルくん「てつだいます！」「ありがとう、ハル！ いっしょに もちあげましょう。」
- B [consistency] → きいてね。わたし「ぼうえんきょうを おくじょうに もっていかないと。でも この はこ おもいわ。」 ハルくん「てつだいます！」「ありがとう、ハル！ いっしょに もちあげましょう。」
    Same as lines[0].ja

## L490 conversation.rolePlay.turns[0].partner.ja  votes=1
before: てんきよほうの ばんぐみを つくろう！ 3、2、1、アクション！ スターフォール てんきショー です！
- A [consistency] → てんきよほうの ばんぐみを つくろう！ 3、2、1、アクション！ ほしふる てんきよほう です！
    The same show name is ほしふる てんきよほう in conversation.lines[1] and segment 6

## L490 conversation.lines[1].ja  votes=1
before: こんにちは！ほしふる てんきよほうです。
- B [consistency] → こんにちは！スターフォール てんきよほうです。
    Starfall is スターフォール in this lesson's role-play and in L491 (スターフォール てんもんだい); ほしふる is a second name for the same show

## L490 teacher.segments[6].subtitleJa  votes=1
before: きいてね。ビリモ「3、2、1、アクション！」 リコちゃん「ほしふる てんきよほうです。」 ハルくん「あしたは、あさ くもりでしょう。」 キコちゃん「ごごは はれるでしょう。あめは ふらないでしょう。」
- B [consistency] → きいてね。ビリモ「3、2、1、アクション！」 リコちゃん「スターフォール てんきよほうです。」 ハルくん「あしたは、あさ くもりでしょう。」 キコちゃん「ごごは はれるでしょう。あめは ふらないでしょう。」
    Same as lines[1].ja

## L490 teacher.segments[9].say  votes=1
before: Review time! Shun with T I O N, station. Zhun with S I O N, television. Shun after double S, mission. Chur with T U R E, future.
- C [tts] → Review time! Shun with T I O N, station. A buzzy sound with S I O N, television. Shun after double S, mission. Chur with T U R E, future.
    'Zhun' will be misread by TTS (not a real English spelling).

## L490 teacher.segments[9].subtitleEn  votes=1
before: Review time! Shun with T I O N, station. Zhun with S I O N, television. Shun after double S, mission. Chur with T U R E, future.
- C [tts] → Review time! Shun with T I O N, station. A buzzy sound with S I O N, television. Shun after double S, mission. Chur with T U R E, future.
    Match the say fix.

## L495 teacher.segments[9].say  votes=1
before: Sound review! I'll and she'll end with a soft L. Won't ends with N T. Rotation ends with shun. Vision ends with zhun. Rotation means spinning, like the Earth!
- C [tts] → Sound review! I'll and she'll end with a soft L. Won't ends with N T. Rotation ends with shun. Vision ends with a buzzy sound, like television. Rotation means spinning, like the Earth!
    'zhun' will be misread by TTS (not a real English spelling).

## L495 teacher.segments[9].subtitleEn  votes=1
before: Sound review! I'll and she'll end with a soft L. Won't ends with N T. Rotation ends with shun. Vision ends with zhun. Rotation means spinning, like the Earth!
- C [tts] → Sound review! I'll and she'll end with a soft L. Won't ends with N T. Rotation ends with shun. Vision ends with a buzzy sound, like television. Rotation means spinning, like the Earth!
    Match the say fix.

## L497 phonics.tipJa  votes=1
before: sun（たいよう）と son（むすこ）、one（ひとつ）と won（かった）は おなじ おと。いみで つづりを えらぶ。
- B [ja] → sun（たいよう）と son（むすこ）、one（ひとつ）と won（しあいに かった）は おなじ おと。いみで つづりを えらぶ。
    かった alone reads as 買った for kids; clarify it is winning

## L498 teacher.segments[8].say  votes=1
before: Here's the point. I think, then will, for a guess about the future. みらいの よそうは I think ～ will. Different ideas are great, so ask, Really? Why?
- C [tts] → Here's the point. I think, then will, for a guess about the future. みらいの よそうは I think と will. Different ideas are great, so ask, Really? Why?
    The symbol ～ in voiced text may be read aloud or cause an odd pause; replace with と.

## L499 phonics.tipJa  votes=1
before: there（あそこ）と their（かれらの）、here（ここ）と hear（きく）は おなじ おと。いみで つづりを えらぶ。
- B [ja] → there（あそこ）と their（その ひとたちの）、here（ここ）と hear（きく）は おなじ おと。いみで つづりを えらぶ。
    かれらの is stiff textbook Japanese an 8-year-old rarely uses

## L499 teacher.segments[9].subtitleJa  votes=1
before: おとの じかん！ おなじ おと、ちがう つづり。there は あそこ。their は かれらの。here は ここ。hear は みみで きく。いみで つづりを えらぼう！
- B [ja] → おとの じかん！ おなじ おと、ちがう つづり。there は あそこ。their は その ひとたちの。here は ここ。hear は みみで きく。いみで つづりを えらぼう！
    Same as tipJa: かれらの is too stiff for this age

## L499 conversation.rolePlay.turns[1].answers[1].en  votes=1
before: The moon? How come?
- B [level] → Why the moon?
    How come is a new, untaught expression; partner asked 'Ask me why', so keep the target Why

## L499 conversation.rolePlay.turns[1].answers[1].ja  votes=1
before: つき？ なんで？
- B [level] → どうして つきなの？
    Match the en fix

## L499 teacher.segments[1].say  votes=1
before: Today's goal. Give a reason with because. I want to go to Mars because it's exciting. When someone asks Why? answer with Because.
- C [tts] → Today's goal. Give a reason with because. I want to go to Mars because it's exciting. If someone asks you why, answer with Because.
    A question mark in mid-sentence makes TTS use question intonation and break the sentence (asks Why? / answer...).

## L499 teacher.segments[1].subtitleEn  votes=1
before: Today's goal. Give a reason with because. I want to go to Mars because it's exciting. When someone asks Why? answer with Because.
- C [tts] → Today's goal. Give a reason with because. I want to go to Mars because it's exciting. If someone asks you why, answer with Because.
    Keep subtitleEn matching the revised say.

## L500 teacher.segments[21].subtitleJa  votes=1
before: ほんとうに ほこらしいよ。500かい、あきらめずに つづけたね！ おいわいも やくそくも できるね。このあと ビリモと おはなし してね。ケーキを たべてね。また つぎの レッスンで！
- B [ja] → せんせい、ほんとうに うれしいよ。500かい、あきらめずに つづけたね！ おいわいも やくそくも できるね。このあと ビリモと おはなし してね。ケーキを たべてね。また つぎの レッスンで！
    ほこらしい is a literal translation of proud of you; a Japanese teacher would say うれしい

## L502 conversation.rolePlay.turns[2].answers[0].reply.ja  votes=1
before: ネコに みえるの！ にこにこの ネコ！
- A [consistency] → ねこに みえるの！ しあわせな ねこ！
    Dialog line 3 translates 'A happy cat!' as しあわせな ねこ; keep the same name.

## L502 conversation.rolePlay.turns[2].answers[1].reply.ja  votes=1
before: うん！ ネコ だよ！ にこにこの ネコ！
- A [consistency] → うん！ ねこ だよ！ しあわせな ねこ！
    Same Happy Cat naming as the dialog.

## L502 school.expressions[0].ja  votes=1
before: これらの ほしは くまみたいに みえる。
- B [ja] → この ほしたちは くまみたいに みえる。
    これらの is translationese; children say この ほしたち (role-play already uses この ほしは)

## L502 teacher.segments[14].subtitleJa  votes=1
before: まねして いってね。「これらの ほしは くまみたいに みえる。」
- B [ja] → まねして いってね。「この ほしたちは くまみたいに みえる。」
    Same as expressions[0].ja

## L503 school.testPoints[0]  votes=1
before: We live on ～. We like ～. で じぶんたちを しょうかいする メッセージを かける
- A [level] → We live on ～. We like ～. で じぶんたちを しょうかいする メッセージを いえる
    No writing tasks at this level; test point should be saying the message.

## L503 teacher.segments[0].subtitleJa  votes=1
before: こんにちは、みんな！ おおニュース！ てんもんだいが うちゅうへ メッセージを おくるんだって。とおい とおい だれかが よむかも！
- B [ja] → こんにちは、みんな！ おおニュース！ てんもんだいが うちゅうへ メッセージを おくるんだって。とおい とおい ところの だれかが よむかも！
    とおい だれか is unnatural; someone far away = とおい ところの だれか

## L505 phonics.tipJa  votes=1
before: ブロック5 の まとめ: sport（or）・score（ore）・board（oar）・your（our）。どれも おなじ「オー」。
- B [ja] → 「オー」の まとめ: sport（or）・score（ore）・board（oar）・your（our）。どれも おなじ「オー」。
    ブロック5 is internal jargon the child never sees elsewhere

## L505 quiz-template  votes=1
before: 「オー」の ただしい つづりは どれ？ 〔「ボード」〕 → bord / bourd / bored / *board （L504: pour vs pore、your vs yore、L509: four vs for / fore）
- C [quiz] → Do not use real English words that have the same sound (bored, pore, yore, for, fore) as wrong choices in the 「オー」 spelling quiz; use non-words only (e.g. bord / bourd / boord).
    This world teaches same-sound words; a real homophone like for or bored as a 'wrong spelling' of the sound is confusing.

## L506 teacher.segments[8].say  votes=1
before: Here's the point. Use What are you going to for any plan. Use Are you going to for yes or no. Yes, I am. No, I'm not. よていは going to.
- C [tts] → Here's the point. To ask about any plan, say What are you going to. For a yes or no question, say Are you going to. Yes, I am. No, I'm not. よていは going to.
    Use What are you going to for any plan runs the quoted phrase into the sentence; TTS reads it as one garbled clause with no pause.

## L506 teacher.segments[8].subtitleEn  votes=1
before: Here's the point. Use What are you going to for any plan. Use Are you going to for yes or no. Yes, I am. No, I'm not.
- C [tts] → Here's the point. To ask about any plan, say What are you going to. For a yes or no question, say Are you going to. Yes, I am. No, I'm not.
    Keep subtitleEn matching the revised say.

## L506 teacher.segments[9].say  votes=1
before: Sound review! T I O N says shun. S I O N says zhun. T U R E says chur. Vacation. Television. Picture. I'll.
- C [tts] → Sound review! T I O N says shun. S I O N says the sound in television. T U R E says chur. Vacation. Television. Picture. I'll.
    zhun is not a word; TTS will likely misread it (zun / spelled out). Point to the real word instead.

## L506 teacher.segments[9].subtitleEn  votes=1
before: Sound review! T I O N says shun. S I O N says zhun. T U R E says chur. Vacation. Television. Picture. I'll.
- C [tts] → Sound review! T I O N says shun. S I O N says the sound in television. T U R E says chur. Vacation. Television. Picture. I'll.
    Keep subtitleEn matching the revised say.

## L507 teacher.segments[8].say  votes=1
before: Here's the point. How about you? gives your friend a turn to talk. Why don't we is a friendly way to invite. And We'll have fun is a happy guess.
- C [tts] → Here's the point. Ask How about you, and your friend gets a turn to talk. Why don't we is a friendly way to invite. And We'll have fun is a happy guess.
    Sentence starting with a question (How about you? gives...) is read as a question then a fragment; hard to voice.

## L507 teacher.segments[8].subtitleEn  votes=1
before: Here's the point. How about you? gives your friend a turn to talk. Why don't we is a friendly way to invite. And We'll have fun is a happy guess.
- C [tts] → Here's the point. Ask How about you, and your friend gets a turn to talk. Why don't we is a friendly way to invite. And We'll have fun is a happy guess.
    Keep subtitleEn matching the revised say.

## L508 school.testPoints[0]  votes=1
before: Dear future me, I will ～. で みらいの じぶんへ メモを かける
- A [level] → Dear future me, I will ～. で みらいの じぶんへ メモが いえる
    No writing tasks at this level; test point should be saying the note.

## L508 teacher.segments[18].subtitleJa  votes=1
before: クイズ！ みらいの じぶんへ ねがいを かきたい。A「I hope you are happy.」 B「I hope you is happy.」 かんがえて！
- B [level] → クイズ！ みらいの じぶんへ ねがいを いいたい。A「I hope you are happy.」 B「I hope you is happy.」 かんがえて！
    say just says 'make a wish'; かきたい adds a writing frame

## L510 teacher.segments[0].subtitleJa  votes=1
before: みなさん、おとこのこも おんなのこも！ ドームへ ようこそ！ こんやは ワールド17 ほしぞらショー。スターは あなたたち！
- B [ja] → おとなの みなさんも、こどもの みなさんも！ ドームへ ようこそ！ こんやは ワールド17 ほしぞらショー。スターは あなたたち！
    おとこのこも おんなのこも is a literal, odd rendering of 'ladies and gentlemen, boys and girls'; Japanese MCs say おとなの みなさんも、こどもの みなさんも
