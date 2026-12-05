# world 03: 指摘 115（欄 88・2人 いじょう 20・objective 32）

## L61 teacherScript  votes=3 OBJ
before: Hello, everyone! ワールド3「せかいの港」へ ようこそ！ここからは 小学3年生の えいごの テーマだよ。きょうは せかいの いろいろな「こんにちは」を ならおう。さいごは「Nice to meet you.」で あいさつ！
- A* [objective] → Hello, everyone! ワールド3「せかいの みなと」へ ようこそ！ここからは せかいの ことも たくさん ならうよ。きょうは せかいの いろいろな「こんにちは」を ならおう。さいごは「Nice to meet you.」で あいさつ！
    Kanji (港, 小学3年生) in teacherScript, and it tells a 1st grader this is 3rd-grade English, which the brief says is wrong for our child.
- B* [objective] → Hello, everyone! ワールド3「せかいの みなと」へ ようこそ！ きょうは せかいの いろいろな「こんにちは」を ならおう。さいごは「Nice to meet you.」で あいさつ！
    Kanji (港, 小学3年生), and it tells a 1st grader this is '3rd-grade English', which the brief says is wrong for our child.
- C* [objective] → Hello, everyone! ワールド3「せかいの みなと」へ ようこそ！きょうは せかいの いろいろな「こんにちは」を ならおう。さいごは「Nice to meet you.」で あいさつ！
    Kanji (港, 小学3年生) in teacherScript, and it tells a 1st grader this is 3rd-grade English.

## L66 teacher.segments[8].say  votes=2 OBJ
before: ポイント！ How are you? は「げんき？ ちょうしは どう？」。こたえは I'm のあとに great, good, so-so。まあまあの ひも あるよね。しょうじきに こたえて だいじょうぶ。
- A [consistency] → ポイント！ How are you? は「げんき？ ちょうしは どう？」。こたえは I'm のあとに great, good, OK。まあまあの ひも あるよね。しょうじきに こたえて だいじょうぶ。
    The lesson's target answer is I'm OK. (subtitle, goal, dialog, role-play), but the voice teaches I'm so-so; keep the model answer the same as the one the child practices.
- B* [consistency] → ポイント！ How are you? は「げんき？ ちょうしは どう？」。こたえは I'm のあとに great, good, OK。まあまあの ひも あるよね。しょうじきに こたえて だいじょうぶ。
    The target answer is 'I'm OK.' (subtitle, expressions, dialog), but the voiced line builds 'I'm so-so', which does not match the subtitle and models a less natural answer.

## L66 teacher.segments[19].say  votes=3 OBJ
before: まあまあ、だね！ so-so は まあまあ。Let's have a fun day, Haru! Super!
- A* [quiz] → まあまあ、だね！ I'm OK. は まあまあ。Let's have a fun day, Haru! Super!
    The quiz line was Haru's I'm OK., but the answer explains so-so, which Haru never said; the explanation does not match the question.
- B* [quiz] → まあまあ、だね！ I'm OK. は まあまあ。Let's have a fun day, Haru! Super!
    The quiz asked about 'I'm OK.', but the answer explains 'so-so', a different word. A 6-year-old won't link the two.
- C [consistency] → まあまあ、だね！ I'm OK. は ここでは まあまあ。Let's have a fun day, Haru! Super!
    Haru said 'I'm OK.' in the quiz, but the explanation is about 'so-so', which the child did not hear; explain the phrase that was actually said.

## L66 teacher.segments[19].subtitleJa  votes=2 OBJ
before: こたえは「まあまあ」！ so-so は まあまあ。ハル、たのしい いちにちに しようね！ すばらしい！
- A* [quiz] → こたえは「まあまあ」！ I'm OK. は まあまあ。ハル、たのしい いちにちに しようね！ すばらしい！
    Same mismatch as the say: the quiz was about I'm OK., not so-so.
- B* [quiz] → こたえは「まあまあ」！ I'm OK. は まあまあ。ハル、たのしい いちにちに しようね！ すばらしい！
    Same fix as the say line: the quiz phrase was 'I'm OK.', not 'so-so'.

## L88 teacherScript  votes=3 OBJ
before: Hello! きょうは すきなもの クイズ。エマ先生の すきな ものを「Do you like ～?」で あてよう。あたったら「Bingo!」
- A* [objective] → Hello! きょうは すきなもの クイズ。エマせんせいの すきな ものを「Do you like ～?」で あてよう。あたったら「Bingo!」
    Kanji 先生; teacherScript must be kanji-free (the subtitles use せんせい).
- B* [objective] → Hello! きょうは すきなもの クイズ。エマせんせいの すきな ものを「Do you like ～?」で あてよう。あたったら「Bingo!」
    Kanji 先生 in teacherScript (must be kanji-free); elsewhere written エマせんせい.
- C* [objective] → Hello! きょうは すきなもの クイズ。エマせんせいの すきな ものを「Do you like ～?」で あてよう。あたったら「Bingo!」
    Kanji 先生 in teacherScript, which must be kanji-free.

## L88 teacher.segments[0].say  votes=3 OBJ
before: Hello, quiz masters! きょうは とくべつ。わたし、エマ先生の すきな ものを あてる クイズ だよ。わかるかな？ Let's find out!
- A* [objective] → Hello, quiz masters! きょうは とくべつ。わたし、エマせんせいの すきな ものを あてる クイズ だよ。わかるかな？ Let's find out!
    Kanji 先生 in the Japanese text; use せんせい as in the subtitle (the audio stays the same).
- B* [objective] → Hello, quiz masters! きょうは とくべつ。わたし、エマせんせいの すきな ものを あてる クイズ だよ。わかるかな？ Let's find out!
    Kanji 先生 in child-facing say; the subtitle already uses エマせんせい.
- C* [objective] → Hello, quiz masters! きょうは とくべつ。わたし、エマせんせいの すきな ものを あてる クイズ だよ。わかるかな？ Let's find out!
    Kanji 先生 in the Japanese text; everywhere else it is written エマせんせい.

## L89 conversation.rolePlay.turns[1].answers[0].ja  votes=3 OBJ
before: 12こ！
- A [consistency] → 12まい！
    Flags are counted with まい in this lesson ('はたは いくつ？12まい！' in the expression, dialog and subtitles); the role-play switches to こ.
- B* [consistency] → 12まい！
    Flags are counted with まい; the expression, dialog and subtitles all say '12まい！'. Wrong counter in the child's answer.
- C* [consistency] → 12まい！
    Flags are counted まい in this lesson's dialog, expressions and teacher lines (12まい). Here the role-play switches to こ.

## L89 conversation.rolePlay.turns[1].answers[1].ja  votes=3 OBJ
before: 10こ。
- A [consistency] → 10まい。
    Same counter for flags as the rest of the lesson (まい).
- B* [consistency] → 10まい。
    Same counter mismatch for flags (まい elsewhere in the lesson).
- C* [consistency] → 10まい。
    Flags are counted まい everywhere else in L89.

## L89 conversation.rolePlay.turns[1].answers[1].reply.ja  votes=3 OBJ
before: 10こ！ かぞえるの じょうず！
- A [consistency] → 10まい！ かぞえるの じょうず！
    Same counter for flags (まい).
- B* [consistency] → 10まい！ かぞえるの じょうず！
    Same counter mismatch in the reply.
- C* [consistency] → 10まい！ かぞえるの じょうず！
    Flags are counted まい everywhere else in L89.

## L68 conversation.rolePlay.turns[0].answers[1].reply.ja  votes=2
before: あら！ もうすぐ おやつに しよう！
- A [consistency] → そっか！ もうすぐ おやつに しよう！
    Birimo speaks as ぼく; あら is an adult/feminine interjection and does not fit his voice.
- B [consistency] → そっか！ もうすぐ おやつに しよう！
    「あら」 is an adult-woman word. It does not fit Birimo, who uses ぼく.

## L68 conversation.rolePlay.turns[0].answers[2].reply.ja  votes=2
before: あら！ おおきな あくび！
- A [consistency] → そっか！ おおきな あくび！
    Same as above: あら does not fit Birimo's boyish voice (ぼく).
- B [consistency] → あっ！ おおきな あくび！
    Same as above: 「あら」 does not fit Birimo's boyish voice.

## L72 conversation.rolePlay.turns[0].partner.en  votes=2
before: Look at my sticker book! Wow, so many! Ask me!
- A [en] → Look at my sticker book! I have so many! Ask me!
    'Wow, so many!' is what a listener says when surprised; Birimo saying it about his own book sounds odd to a US ear.
- B [en] → Look at my sticker book! So many stickers! Ask me!
    'Wow, so many!' is the reaction the lesson teaches someone looking at another person's stickers; it is odd for Birimo to say it about his own book.

## L72 conversation.rolePlay.turns[0].partner.ja  votes=2
before: ぼくの シールちょうを みて！ わあ、たくさん！ きいてみて！
- A [en] → ぼくの シールちょうを みて！ たくさん あるよ！ きいてみて！
    Matches the fixed English (Birimo is not surprised by his own stickers).
- B [ja] → ぼくの シールちょうを みて！ シールが いっぱい！ きいてみて！
    Matches the partner.en fix: Birimo should not be amazed by his own stickers.

## L72 conversation.aiTask.starterEn  votes=2
before: Look at my sticker book! Wow, so many! Ask me!
- A [consistency] → Look at my sticker book! I have so many! Ask me!
    Keep the AI starter the same as role-play turn 0 after the fix.
- B [en] → Look at my sticker book! So many stickers! Ask me!
    Keep it the same as rolePlay.turns[0].partner.en.

## L75 conversation.rolePlay.turns[1].answers[2].reply.en  votes=2
before: Five! Not bad!
- A [kid] → Five! Good job!
    'Not bad' is lukewarm praise for a 6-year-old; Good job! is warmer and is this lesson's target phrase.
- B [kid] → Five! Good job!
    'Not bad' sounds lukewarm to a 6-year-old. 'Good job!' praises the child and reuses the lesson's target expression.

## L75 conversation.rolePlay.turns[1].answers[2].reply.ja  votes=2
before: 5ほん！ わるくないね！
- A [kid] → 5ほん！ やったね！
    わるくないね sounds grudging to a 1st grader; match the warmer English (やったね is how Good job! is shown elsewhere in this lesson).
- B [kid] → 5ほん！ やったね！
    「わるくないね」 sounds stiff and a little dismissive to a 1st grader. Use the same Good job! translation as turns[2].

## L79 teacher.segments[17].subtitleJa  votes=2
before: こたえは How many colors? すばらしい！ こたえは Seven colors! だね。
- A [quiz] → こたえは How many colors? すばらしい！ へんじは Seven colors! だね。
    'こたえは' is used twice for two different things (quiz answer vs. the reply to the question), which confuses a 6-year-old.
- B [ja] → せいかいは How many colors? すばらしい！ へんじは Seven colors! だね。
    'こたえは' is used twice with two different meanings (quiz answer vs. reply to the question), which confuses a 6-year-old.

## L83 conversation.rolePlay.turns[1].answers[2].reply.ja  votes=2
before: あら！ じゃあ きみの にんじん たべちゃう！
- A [ja] → えっ！ じゃあ きみの にんじん たべちゃう！
    'あら！' is an adult woman's interjection; Kiko is a child.
- B [ja] → えっ！ じゃあ きみの にんじん たべちゃう！
    'あら！' is an adult-woman interjection; unnatural for Kiko, a child.

## L86 conversation.rolePlay.turns[2].answers[0].reply.en  votes=2
before: Ha ha! Spiders are scary!
- A [kid] → Ha ha! Same here!
    Ms. Emma tells the child 'だいじょうぶ、こわくないよ' about spiders in segment 4; Haru then teaches that spiders are scary. Keep it as a shared dislike.
- B [kid] → Ha ha! Same!
    Ms. Emma just reassured 'だいじょうぶ、こわくないよ' when teaching spider; Haru declaring spiders scary undoes that. A neutral 'Same!' (as in L83) keeps the target I don't like ~.

## L86 conversation.rolePlay.turns[2].answers[0].reply.ja  votes=2
before: あはは！ クモって こわいよね！
- A [kid] → あはは！ おなじだね！
    Match the EN fix.
- B [kid] → あはは！ おなじだね！
    Match the EN fix; avoid reinforcing fear right after the teacher said spiders are not scary.

## L68 conversation.lines[2].ja  votes=1 OBJ
before: キコは うれしい？
- B* [ja] → キコ、うれしい？
    Riko is speaking to Kiko ('Kiko, are you happy?'), but 「キコは うれしい？」 sounds like she is asking someone else about Kiko. Use the same pattern as line 0 (「リコ、うれしい？」).

## L68 teacher.segments[7].subtitleJa  votes=1 OBJ
before: リコ「キコは うれしい？」キコ「ううん。おなかが すいてるの。」ビリモ「クッキー どうぞ！これで うれしい？」キコ「うん！ありがとう！」
- B* [ja] → リコ「キコ、うれしい？」キコ「ううん。おなかが すいてるの。」ビリモ「クッキー どうぞ！これで うれしい？」キコ「うん！ありがとう！」
    Matches the fix to conversation.lines[2].ja: Riko is talking to Kiko, not about her.

## L69 conversation.rolePlay.turns[2].answers[0].reply.ja  votes=1 OBJ
before: ぼくも！ ジャケットを ぬごう！
- B* [objective] → ぼくも！ ジャケット、ぬいで いいよ！
    Haru already gave his jacket to the child, so 「ぬごう」 (let's both take ours off) is illogical and does not match the English 'Take off the jacket!' (said to the child).

## L71 teacher.segments[17].say  votes=1 OBJ
before: Quiz time! Which one is 12? Eleven or twelve? 12は どっち？
- C* [tts] → Quiz time! じゅうに は どっち？ Eleven or twelve?
    Inside the English sentence TTS reads '12' as 'twelve', so the question says the answer out loud ('Which one is twelve? Eleven or twelve?'). Ask in Japanese so the child has to match じゅうに to the English word.

## L72 teacher.segments[16].say  votes=1 OBJ
before: Quiz time! Listen carefully. Which one is 19? Nineteen or seventeen? 19は どっち？
- C* [tts] → Quiz time! Listen carefully. じゅうきゅう は どっち？ Nineteen or seventeen?
    TTS reads '19' in the English sentence as 'nineteen', which gives the answer away. Ask the number in Japanese.

## L73 conversation.rolePlay.turns[0].answers[1].en  votes=1 OBJ
before: Twelve balls.
- B* [objective] → Let's count! Thirteen balls.
    In the next turn both answers keep counting from 'Fourteen...', which only works after thirteen. If the child says 'Twelve balls.', the count skips thirteen.

## L73 conversation.rolePlay.turns[0].answers[1].ja  votes=1 OBJ
before: 12こ。
- B* [objective] → かぞえよう！ 13こ。
    Goes with the answers[1].en fix (the count continues from 14).

## L73 conversation.rolePlay.turns[0].answers[1].reply.en  votes=1 OBJ
before: Twelve! We need twenty.
- B* [objective] → Thirteen! We need twenty.
    Goes with the answers[1] fix.

## L73 conversation.rolePlay.turns[0].answers[1].reply.ja  votes=1 OBJ
before: 12こ！ 20こ いるんだ。
- B* [objective] → 13こ！ 20こ いるんだ。
    Goes with the answers[1] fix.

## L77 tpr[3].en  votes=1 OBJ
before: Cross your arms.
- B* [objective] → Make an X with your arms.
    In English 'Cross your arms' means folding arms over the chest (うでを くむ), not making an X/バツ sign; the ja/action and the yes/no game need an X. Same phrase in teacher.segments[10].say/subtitleEn should follow (learning item, objective error).

## L77 school.expressions[2].ja  votes=1 OBJ
before: ううん。きいろが すき。
- B* [consistency] → ううん、すきじゃない。きいろが すき。
    'No, I don't.' is dropped from the Japanese, so the target answer has no Japanese mapping; World 1 translates 'No, I don't. I like X.' as 'ううん、すきじゃない。Xが すき。' and L77 rolePlay turns[2] does too.

## L77 conversation.lines[1].ja  votes=1 OBJ
before: ううん。きいろが すき。
- B* [consistency] → ううん、すきじゃない。きいろが すき。
    Same omission of 'No, I don't.' (すきじゃない) as the expression; keep the target answer visible in Japanese.

## L77 conversation.rolePlay.turns[0].answers[1].ja  votes=1 OBJ
before: ううん。きいろが すき。
- B* [consistency] → ううん、すきじゃない。きいろが すき。
    Child's answer 'No, I don't. I like yellow.' – Japanese drops 'No, I don't.'; inconsistent with turns[2].answers[1].ja 'ううん、すきじゃない。'.

## L77 conversation.rolePlay.turns[0].answers[2].ja  votes=1 OBJ
before: ううん。あおが すき。
- B* [consistency] → ううん、すきじゃない。あおが すき。
    Same: 'No, I don't.' missing from the Japanese of the child's answer.

## L77 teacher.segments[5].subtitleJa  votes=1 OBJ
before: 「キコ、あかは すき？」「ううん。きいろが すき。」「わかった。きいろ どうぞ！」
- B* [consistency] → 「キコ、あかは すき？」「ううん、すきじゃない。きいろが すき。」「わかった。きいろ どうぞ！」
    Subtitle omits 'No, I don't.' which is the lesson's target answer.

## L77 teacher.segments[14].subtitleJa  votes=1 OBJ
before: 「ううん。きいろが すき。」
- B* [consistency] → 「ううん、すきじゃない。きいろが すき。」
    Repeat-after-me line 'No, I don't. I like yellow.' – subtitle omits the 'No, I don't.' part the child is repeating.

## L82 teacher.segments[18].say  votes=1 OBJ
before: Quiz! Riko said, I like sushi. リコちゃんは なんて いってた？ すきな たべものは どっちかな？ Pizza? Or sushi?
- B* [quiz] → Quiz! リコちゃんは なんて いってた？ すきな たべものは どっちかな？ Pizza? Or sushi?
    The quiz gives away its own answer ('Riko said, I like sushi.') right before asking which food Riko likes.

## L82 teacher.segments[18].subtitleEn  votes=1 OBJ
before: Quiz! Riko said, I like sushi. Pizza? Or sushi?
- B* [quiz] → Quiz! Pizza? Or sushi?
    Same: subtitle reveals the answer before the question.

## L84 teacher.segments[16].say  votes=1 OBJ
before: Your turn! あなたが する スポーツを いってね。I play... なにも しない ひとは、No, I don't. でも いいよ。
- A* [objective] → Your turn! Do you play soccer? Yes, I do. か No, I don't. で こたえて、I play... で する スポーツも いってね。
    'No, I don't.' is offered as an answer, but no question was asked; it does not fit 'say the sport you play'. Asking a yes/no question first fixes the logic and still includes children who don't play sports.

## L84 teacher.segments[16].subtitleJa  votes=1 OBJ
before: あなたの ばん！ I play ～. で じぶんが する スポーツを いってね。
- A* [objective] → あなたの ばん！ Do you play soccer? に こたえて、I play ～. で する スポーツも いってね。
    Match the say fix.

## L84 teacher.segments[16].subtitleEn  votes=1 OBJ
before: Your turn! I play ～. / No, I don't.
- A* [objective] → Your turn! Do you play soccer? Yes, I do. / No, I don't. I play ～.
    Match the say fix; 'No, I don't.' needs a question before it.

## L84 conversation.rolePlay.turns[0].answers[1].ja  votes=1 OBJ
before: ううん。サッカーを するよ。
- B* [consistency] → ううん、しない。サッカーを するよ。
    'No, I don't.' (target) is dropped from the Japanese; conversation.lines[1].ja has 'ううん、しない。サッカーを するよ。'.

## L84 conversation.rolePlay.turns[0].answers[2].ja  votes=1 OBJ
before: ううん。〇〇を するよ。
- B* [consistency] → ううん、しない。〇〇を するよ。
    Same omission of 'No, I don't.' in the child's answer.

## L61 teacher.segments[7].say  votes=1
before: Hola は スペインごの こんにちは。Ni hao は ちゅうごくごの こんにちは。Then Riko says, Hola, Birimo! I'm Riko. Nice to meet you! Ha ha! We know Birimo! ほんとは しってるのにね。
- C [tts] → Hola は スペインごの こんにちは。Ni hao は ちゅうごくごの こんにちは。Then Riko says, Hola, Birimo! I'm Riko. Nice to meet you! ハルくんは わらって、Ha ha! We know Birimo! ほんとは しってるのにね。
    Read in one voice right after 'Then Riko says', Haru's 'Ha ha! We know Birimo!' sounds like Riko laughing at her own line; a short speaker cue fixes it.

## L63 teacher.segments[6].say  votes=1
before: リコちゃんの カードが できたよ。Look! This is my name card. ハルくんは びっくり。Cool! It's pink! Here you are, Haru.
- C [tts] → リコちゃんの カードが できたよ。Look! This is my name card. ハルくんは びっくり。Cool! It's pink! リコちゃんが わたすよ。Here you are, Haru.
    After the Haru cue, 'Here you are, Haru.' is heard as Haru talking to himself; add a cue that Riko is speaking again.

## L64 teacher.segments[3].say  votes=1
before: bow. おじぎ。にほんの あいさつ だね。ゆっくり、bow.
- C [tts] → bow. おじぎ。にほんの あいさつ だね。Let's bow. ゆっくり、bow.
    An isolated 'bow.' is often voiced as /boʊ/ (ribbon/bow and arrow); putting it in 'Let's bow.' gives TTS the verb context for /baʊ/. Check the recorded audio here (and the 'Bow.' commands in L61/L64).

## L67 conversation.rolePlay.turns[2].partner.en  votes=1
before: Oh no! My ball is lost! I'm sad!
- A [en] → Oh no! I lost my ball! I'm sad!
    A US child would say 'I lost my ball!'; 'My ball is lost' sounds stiff and translated.

## L69 teacher.segments[9].say  votes=1
before: Sound time! n と ch が ならぶ ことば。n で したを うえに つけて、そのまま なめらかに ch。nch, nch!
- C [tts] → Sound time! n と ch が ならぶ ことば。n で したを うえに つけて、そのまま なめらかに ch。lunch, bench!
    'nch, nch!' is not a word; TTS will spell it out as letters (N-C-H) or garble it. Use real words with the blend (subtitleEn 'nch, nch!' should change the same way).

## L71 teacher.segments[5].say  votes=1
before: And fifteen! Ten fingers, and five more. りょうての 10ぽんと、かたての 5ほんで 15。Fifteen!
- C [tts] → And fifteen! Ten fingers, and five more. りょうての じゅっぽんと、かたての 5ほんで 15。Fifteen!
    TTS often reads '10ぽん' as 'じゅうぽん'; write the counter reading in kana (じゅっぽん).

## L74 conversation.rolePlay.turns[2].answers[1].en  votes=1
before: OK! This time I win!
- A [en] → OK! This time I'll win!
    The game has not started yet, so the child is talking about the future; a US child says 'This time I'll win!' (the ja こんどは かつよ already means that).

## L75 teacher.segments[16].say  votes=1
before: Quiz time! ピンが ぜんぶ、10ぽん たおれた！ なんて いう？ Ten pins! Ten points! Or seven pins?
- C [tts] → Quiz time! ピンが ぜんぶ、じゅっぽん たおれた！ なんて いう？ Ten pins! Ten points! Or seven pins?
    TTS often reads '10ぽん' as 'じゅうぽん'; write it in kana (じゅっぽん).

## L76 conversation.rolePlay.turns[1].answers[0].reply.ja  votes=1
before: みどりが すき！ くさ みたいな！
- A [ja] → みどりが すき！ くさの いろ！
    'くさ みたいな！' is a dangling modifier; a teacher would say 'くさの いろ！' (grass color).

## L76 conversation.rolePlay.turns[1].answers[1].reply.ja  votes=1
before: きいろが すき！ たいよう みたいな！
- A [ja] → きいろが すき！ たいようの いろ！
    Same dangling 'みたいな！'; 'たいようの いろ！' is natural.

## L76 teacher.segments[17].subtitleJa  votes=1
before: こたえは What color do you like? I like blue. は こたえる ときに つかうよ。
- B [ja] → こたえは What color do you like? だよ。I like blue. は こたえる ときに つかうよ。
    Two English sentences run together, so a child can read 'こたえは … I like blue.' as the answer; a break makes clear which is correct.

## L76 teacher.segments[17].say  votes=1
before: What color do you like? Perfect! I like blue. は こたえる ときの ことば だね。
- C [tts] → What color do you like? Perfect! I like blue は、こたえる ときの ことば だね。
    The period right before the particle は makes TTS start a new sentence, so は risks being read 'ha' and the line breaks into two pieces. Please check the recorded audio.

## L77 teacher.segments[0].subtitleJa  votes=1
before: みんな、やあ！ ずこうの じかん！ ハルくんと キコちゃんが えのぐの いろを えらんで いるよ。
- A [ja] → みんな、こんにちは！ ずこうの じかん！ ハルくんと キコちゃんが えのぐの いろを えらんで いるよ。
    'みんな、やあ！' is stiff translationese for 'Hi, everyone!'; the course elsewhere uses 'みんな、こんにちは！'.

## L77 teacher.segments[3].say  votes=1
before: Yellow. yellow は きいろ。バナナの いろ。さいしょは「ィエ」って いうよ。Yellow!
- C [tts] → Yellow. yellow は きいろ。バナナの いろ。さいしょは「イェ」って いうよ。Yellow!
    A word-initial small ィ is unreadable for TTS (dropped or read oddly); the standard katakana for 'ye' is イェ.

## L78 teacher.segments[6].say  votes=1
before: Red and white make pink! ビリモも みつけたね。まぜる ときは Let's mix、できた いろは It's orange! みたいに It's の あとに いろ。Red and yellow make orange. は「あかと きいろで オレンジに なる」って いみだよ。
- C [tts] → Red and white make pink! ビリモも みつけたね。まぜる ときは Let's mix、できた いろは It's orange! みたいに It's の あとに いろ。Red and yellow make orange は、「あかと きいろで オレンジに なる」って いみだよ。
    Same problem: a sentence-final period before は can make TTS read it 'ha' after a pause. Please check the recorded audio.

## L79 school.expressions[1].ja  votes=1
before: 7しょく！
- B [ja] → 7つの いろ！
    '7しょく' (色 reading) is adult wording; a 1st grader says 'なないろ/7つの いろ', which also maps directly onto 'seven colors'. Same in conversation.lines[2].ja, rolePlay reply and segment subtitles.

## L79 conversation.lines[2].ja  votes=1
before: かぞえよう。あか、オレンジ、きいろ、みどり、あお…7しょく！
- B [ja] → かぞえよう。あか、オレンジ、きいろ、みどり、あお…7つの いろ！
    Keep consistent with the expression fix; '7しょく' is not 1st-grader Japanese.

## L79 teacher.segments[2].say  votes=1
before: Rainbow. rainbow は にじ。rain は あめ、bow は ゆみの かたち。あめの あとの ゆみ、すてきな なまえ だね。Rainbow!
- C [tts] → Rainbow. rainbow は にじ。rain は あめ。あめの あとに でる ゆみの かたち、すてきな なまえ だね。Rainbow!
    TTS tends to read a lone 'bow' as /baʊ/ (to bend), not /boʊ/ as in rainbow, which would teach the wrong sound. The fix avoids saying 'bow' on its own but keeps the image of a bow shape after rain.

## L80 teacher.segments[16].say  votes=1
before: Here you are! Great thinking! A blue T-shirt, please. は おきゃくさんが たのむ ときの ことば だね。
- C [tts] → Here you are! Great thinking! A blue T-shirt, please は、おきゃくさんが たのむ ときの ことば だね。
    A period before は makes TTS start a new sentence, so it may read 'ha'. Please check the recorded audio.

## L81 conversation.rolePlay.turns[2].answers[1].reply.en  votes=1
before: Great! Let's kick!
- A [en] → Great! Let's kick the ball!
    'Let's kick!' on its own is not something a US child says; 'Let's kick the ball!' also echoes the lesson's TPR line.

## L81 conversation.rolePlay.turns[2].answers[1].reply.ja  votes=1
before: よし！ けろう！
- A [ja] → よし！ ボールを けろう！
    Match the EN fix; 'けろう！' alone is odd.

## L81 conversation.rolePlay.turns[1].answers[0].ja  votes=1
before: どんな スポーツが すき？
- B [consistency] → なんの スポーツが すき？
    The child's line is exactly the target expression, whose taught Japanese is 'なんの スポーツが すき？'; keep the same mapping so the child links What = なに.

## L81 teacher.segments[17].say  votes=1
before: Your turn! What sport do you like? あなたの すきな スポーツで こたえてね。I like, and your sport!
- C [en] → Your turn! What sport do you like? あなたの すきな スポーツで こたえてね。Say, I like, and then your sport!
    'I like, and your sport!' reads aloud as a broken sentence, with an odd comma pause after 'like'.

## L82 conversation.rolePlay.turns[1].answers[1].reply.en  votes=1
before: I like pizza! Cheesy!
- A [consistency] → I like sushi! Yummy!
    Riko said 'I like sushi.' in this lesson's dialog; when the child asks 'What food do you like, Riko?' she now says pizza.

## L82 conversation.rolePlay.turns[1].answers[1].reply.ja  votes=1
before: ピザが すき！ チーズ たっぷり！
- A [consistency] → おすしが すき！ おいしいよ！
    Match the EN fix (Riko likes sushi).

## L82 conversation.rolePlay.turns[1].answers[0].ja  votes=1
before: どんな たべものが すき？
- B [consistency] → なんの たべものが すき？
    Target expression 'What food do you like?' is taught as 'なんの たべものが すき？'; the child's line should match.

## L83 conversation.rolePlay.turns[2].partner.en  votes=1
before: Let's try a little onion! It's good!
- A [consistency] → Let's try a little onion together!
    The partner is Kiko, who just said 'I don't like onions.' She can't also say 'It's good!' about onions; trying together keeps her in character.

## L83 conversation.rolePlay.turns[2].partner.ja  votes=1
before: たまねぎを ちょっと たべてみよう！ おいしいよ！
- A [consistency] → いっしょに たまねぎを ちょっと たべてみよう！
    Match the EN fix.

## L83 conversation.rolePlay.turns[2].answers[0].reply.en  votes=1
before: Ha ha! Good try!
- A [kid] → Yay! Good try!
    Laughing right after a child bravely tastes a food they dislike can sound like teasing; cheer instead.

## L83 conversation.rolePlay.turns[2].answers[0].reply.ja  votes=1
before: あはは！ よく がんばった！
- A [kid] → やったね！ よく がんばった！
    Match the EN fix; no laughing at the child's effort.

## L83 conversation.rolePlay.turns[2].answers[1].ja  votes=1
before: ううん、いらない！
- A [consistency] → ううん、だいじょうぶ！
    'No, thank you!' is translated 'ううん、だいじょうぶ。' in L80; 'いらない！' is blunt and drops the 'thank you' politeness.

## L83 conversation.rolePlay.turns[2].answers[0].ja  votes=1
before: うーん… まあまあ！
- B [consistency] → うーん… わるくない！
    Same line 'Hmm... It's OK!' is 'うーん…わるくない！' in conversation.lines[5] and segment subtitles; keep one translation.

## L85 conversation.rolePlay.turns[3].answers[1].reply.en  votes=1
before: I like noodles! Slurp!
- A [consistency] → I like pizza! Yummy!
    In this lesson's dialog Haru says 'I like pizza. I like soccer and pizza!'; when the child asks 'What food do you like, Haru?' he should say the same.

## L85 conversation.rolePlay.turns[3].answers[1].reply.ja  votes=1
before: めんが すき！ ずるずる！
- A [consistency] → ピザが すき！ おいしいよね！
    Match the EN fix.

## L85 conversation.rolePlay.turns[3].answers[0].ja  votes=1
before: どんな たべものが すき？
- B [consistency] → なんの たべものが すき？
    Same target expression; school.expressions[2].ja in this lesson is 'なんの たべものが すき？'.

## L87 teacher.segments[9].say  votes=1
before: Sound time! th は したを はの あいだに ちょっと はさむ。wh は くちを まるく とがらせて「ゥワ」。Thin. When.
- C [tts] → Sound time! th は したを はの あいだに ちょっと はさむ。wh は くちを まるく とがらせて「ウ」。Thin. When.
    A word-initial small ゥ is misread or skipped by TTS. L76-80 always describe wh as 「ウ」, so this also restores consistency.

## L90 conversation.rolePlay.turns[3].answers[0].reply.en  votes=1
before: Ha ha! Onions!
- A [kid] → OK! Onions!
    Laughing at the food a child says they don't like, during their presentation, can sound like teasing; L85 answers the same question with 'Onions! OK!'.

## L90 conversation.rolePlay.turns[3].answers[0].reply.ja  votes=1
before: あはは！ たまねぎ！
- A [kid] → わかった！ たまねぎ！
    Match the EN fix.

## L90 conversation.rolePlay.turns[3].answers[1].reply.en  votes=1
before: Ha ha! Carrots!
- A [kid] → OK! Carrots!
    Same as above: no laughing at the child's answer.

## L90 conversation.rolePlay.turns[3].answers[1].reply.ja  votes=1
before: あはは！ にんじん！
- A [kid] → わかった！ にんじん！
    Match the EN fix.

## L90 conversation.rolePlay.turns[3].answers[2].reply.en  votes=1
before: Ha ha! OK!
- A [kid] → OK! Thank you!
    Same as above: no laughing at the child's answer.

## L90 conversation.rolePlay.turns[3].answers[2].reply.ja  votes=1
before: あはは！ わかった！
- A [kid] → わかった！ ありがとう！
    Match the EN fix.

## L90 teacherScript  votes=1
before: Congratulations! ワールド3 さいごの レッスン！まずは スピード TPR。どんどん はやく なるよ。そのあと すきなもの はっぴょうかいで、ワールド3の ことばを ぜんぶ つかおう！あしたは ボスせんだよ。
- A [objective] → Congratulations! ワールド3 さいごの レッスン！まずは スピード TPR。どんどん はやく なるよ。そのあと すきなもの はっぴょうかいで、ワールド3の ことばを ぜんぶ つかおう！つぎは ボスせんだよ。
    'あしたは' assumes the child does one lesson a day; 'つぎは' is always true.

## L90 recap.highlightsJa[2]  votes=1
before: ダイグラフ sh ch th wh ck ng nk を ぜんぶ よめたよ。ワールド4では st や bl などの ブレンドを ならうよ！
- A [level] → 2もじで 1つの おと sh ch th wh ck ng nk を ぜんぶ よめたよ。ワールド4では st や bl を ならうよ！
    'ダイグラフ' and 'ブレンド' are teacher jargon a 1st grader won't know (like CVC); describe them in plain words.

## L90 teacher.segments[9].say  votes=1
before: Digraph review! 2もじで 1つの おと。sh, ch, th, wh, ck, ng, nk. ワールド3で ぜんぶ ならったね。
- C [tts] → Digraph review! 2もじで 1つの おと。ワールド3で ぜんぶ ならったね。
    TTS reads a bare list of letter pairs unpredictably ('shh', 'C-H', 'N-K'...), so it is neither the sounds nor clean letter names. The next segment says the real words, and the subtitle already shows the list.
