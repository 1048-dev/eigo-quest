# world 16: 指摘 264（欄 178・2人 いじょう 83・objective 101）

## L451 conversation.sceneJa  votes=2 OBJ
before: 草原の 先で、古い 遺跡を 見つける
- A* [objective] → 草原の 先で、古い いせきを 見つける
    遺跡 is beyond grade 1-2 kanji; the lesson writes いせき everywhere else.
- B* [objective] → 草原の 先で、古い いせきを 見つける
    遺跡 is beyond grade 1-2 kanji; the lesson writes いせき everywhere else

## L452 conversation.sceneJa  votes=2 OBJ
before: 遺跡の 入り口で、昨日の ことを 話す
- A* [objective] → いせきの 入り口で、きのうの ことを 話す
    遺跡 and 昨 (grade 4) are too hard for 3rd graders; the lesson writes いせき / きのう.
- B* [objective] → いせきの 入り口で、きのうの ことを 話す
    遺跡 and 昨 are beyond grade 1-2 kanji; lesson writes いせき / きのう

## L453 conversation.sceneJa  votes=2 OBJ
before: 遺跡の 壁画の 前で
- A* [objective] → いせきの かべの えの 前で
    遺跡 and 壁画 are far beyond grade 1-2 kanji.
- B* [objective] → いせきの かべの えの 前で
    遺跡・壁画 are hard kanji/words for age 8; lesson says かべの え

## L453 recap.highlightsJa[1]  votes=2 OBJ
before: stop → stopped、clap → clapped、hop → hopped、drop → dropped（子音を 重ねて ed）
- A* [objective] → stop → stopped、clap → clapped、hop → hopped、drop → dropped（さいごの もじを かさねて ed）
    重 is a grade-3 kanji and 子音 is too technical; segments say さいごの もじを 2つに.
- B* [objective] → stop → stopped、clap → clapped、hop → hopped、drop → dropped（子音を 2つに して ed）
    重 is a grade-3 kanji; the lesson itself says さいごの もじを 2つに して

## L454 conversation.sceneJa  votes=2 OBJ
before: 遺跡の 通路で、何かが 動いた
- A* [objective] → いせきの せまい みちで、何かが うごいた
    遺跡, 路 (grade 3) and 動 (grade 3) are too hard; segments say くらくて せまい みち.
- B* [objective] → いせきの くらい みちで、何かが うごいた
    遺跡・路・動 are grade 3+ kanji; 通路 is a hard word for age 8

## L454 phonics.tipJa  votes=2 OBJ
before: ed の つけかた 4つ: そのまま（jump → jumped）、d だけ（wave → waved）、重ねる（hug → hugged）、y を i に（hurry → hurried）。
- A* [objective] → ed の つけかた 4つ: そのまま（jump → jumped）、d だけ（wave → waved）、かさねる（hug → hugged）、y を i に（hurry → hurried）。
    重 is a grade-3 kanji (world 15 changed 重ねる to かさねる).
- B* [objective] → ed の つけかた 4つ: そのまま（jump → jumped）、d だけ（wave → waved）、かさねる（hug → hugged）、y を i に（hurry → hurried）。
    重 is a grade-3 kanji; write かさねる

## L455 conversation.sceneJa  votes=2 OBJ
before: テントで、遺跡日記の 1日目を 読み合う
- A* [objective] → テントで、いせき 日記の 1日目を 読み合う
    遺跡 is beyond grade 1-2 kanji.
- B* [objective] → テントで、いせき にっきの 1日目を 読み合う
    遺跡 is beyond grade 1-2 kanji; lesson writes いせき にっき

## L455 conversation.aiTask.goalJa  votes=3 OBJ
before: ハルと、遺跡日記を We walked ～. We found ～. の ように すぎた かたちで 3文 かいて よもう（ほんとうの なまえ・じゅうしょは かかなくて OK）
- A* [objective] → ハルと、いせき 日記を We walked ～. We found ～. の ように すぎた かたちで 3つ いってみよう（ほんとうの なまえ・じゅうしょは いわなくて OK）
    Sentence writing/reading task for 3rd graders (must be a say task) and 遺跡 kanji; the AI chat is spoken anyway.
- B* [objective] → ハルと、いせき にっきを We walked ～. We found ～. の ように すぎた かたちで 3つ いってみよう（ほんとうの なまえ・じゅうしょは いわなくて OK）
    Kanji 遺跡 and a write-and-read task; grade 3 children only say short sentences
- C* [level] → ハルと、いせき にっきを We walked ～. We found ～. の ように すぎた かたちで 3つ いってみよう（ほんとうの なまえ・じゅうしょは いわなくて OK）
    Asks the 3rd grader to write and read 3 sentences (forbidden writing/reading task) and uses hard kanji 遺跡日記; make it a say task.

## L455 teacher.segments[1].say  votes=3 OBJ
before: Today's goal. Read a diary about the past. We walked to the ruins. We found a door. It was dark, but we weren't scared. weren't は were not.
- A* [level] → Today's goal. Tell a diary story about the past. We walked to the ruins. We found a door. It was dark, but we weren't scared. weren't は were not.
    Reading a diary (sentences) is a reading task; for 3rd graders it must be a say task.
- B [level] → Today's goal. Tell a diary about the past. We walked to the ruins. We found a door. It was dark, but we weren't scared. weren't は were not.
    Goal should be a say task, not reading sentences (no sentence reading for grade 3)
- C* [level] → Today's goal. Tell a diary about the past. We walked to the ruins. We found a door. It was dark, but we weren't scared. weren't は were not.
    Grade 3 rule: no sentence reading tasks; the diary should be told aloud (subtitleEn/subtitleJa 'よもう' should follow).

## L455 teacher.segments[1].subtitleEn  votes=2 OBJ
before: Today's goal. Read a diary about the past. We walked to the ruins. We found a door. It was dark, but we weren't scared.
- A* [level] → Today's goal. Tell a diary story about the past. We walked to the ruins. We found a door. It was dark, but we weren't scared.
    Sibling of say: reading task → say task.
- B [level] → Today's goal. Tell a diary about the past. We walked to the ruins. We found a door. It was dark, but we weren't scared.
    Match the say fix

## L455 teacher.segments[1].subtitleJa  votes=2 OBJ
before: きょうの ゴール。すぎた ことの にっきを よもう。We walked to the ruins. We found a door。It was dark, but we weren't scared。weren't は were not だよ。
- A* [level] → きょうの ゴール。すぎた ことの にっきを いってみよう。We walked to the ruins. We found a door。It was dark, but we weren't scared。weren't は were not だよ。
    Sibling of say: よもう → いってみよう.
- B [level] → きょうの ゴール。すぎた ことの にっきを はなそう。We walked to the ruins. We found a door。It was dark, but we weren't scared。weren't は were not だよ。
    Match the say fix: tell, not read

## L455 teacher.segments[20].say  votes=3 OBJ
before: Great work! You can read a diary with walked and found, and say we weren't scared. Next, talk with Haru! ハルくん と おはなし してね. Good night!
- A* [level] → Great work! You can tell a diary story with walked and found, and say we weren't scared. Next, talk with Haru! ハルくん と おはなし してね. Good night!
    The child did not read; praise the spoken diary instead.
- B [level] → Great work! You can tell a diary with walked and found, and say we weren't scared. Next, talk with Haru! ハルくん と おはなし してね. Good night!
    Wrap-up praises reading a diary; the child only says the lines
- C* [level] → Great work! You can tell a diary with walked and found, and say we weren't scared. Next, talk with Haru! ハルくん と おはなし してね. Good night!
    Same reading-task issue as segment 1; the child tells the diary aloud.

## L455 teacher.segments[20].subtitleEn  votes=2 OBJ
before: Great work! You can read a diary with walked and found, and say we weren't scared. Next, talk with Haru! Good night!
- A* [level] → Great work! You can tell a diary story with walked and found, and say we weren't scared. Next, talk with Haru! Good night!
    Sibling of say.
- B [level] → Great work! You can tell a diary with walked and found, and say we weren't scared. Next, talk with Haru! Good night!
    Match the say fix

## L455 teacher.segments[20].subtitleJa  votes=2 OBJ
before: すてき！ walked や found で にっきが よめるし、we weren't scared も いえるね。このあと ハルくんと おはなし してね。おやすみ！
- A* [level] → すてき！ walked や found で にっきが いえるし、we weren't scared も いえるね。このあと ハルくんと おはなし してね。おやすみ！
    Sibling of say: よめる → いえる.
- B [level] → すてき！ walked や found で にっきが はなせるし、we weren't scared も いえるね。このあと ハルくんと おはなし してね。おやすみ！
    Match the say fix

## L455 phonics.tipJa  votes=2 OBJ
before: ふりかえり: walk → walked（そのまま）、arrive → arrived（d だけ）、clap → clapped（重ねる）、carry → carried（y を i に）。
- A* [objective] → ふりかえり: walk → walked（そのまま）、arrive → arrived（d だけ）、clap → clapped（かさねる）、carry → carried（y を i に）。
    重 is a grade-3 kanji.
- B* [objective] → ふりかえり: walk → walked（そのまま）、arrive → arrived（d だけ）、clap → clapped（かさねる）、carry → carried（y を i に）。
    重 is a grade-3 kanji

## L456 conversation.sceneJa  votes=2 OBJ
before: 遺跡の 広場で、たき火の 思い出
- A* [objective] → いせきの 広場で、たき火の 思い出
    遺跡 is beyond grade 1-2 kanji.
- B* [objective] → いせきの 広場で、たき火の 思い出
    遺跡 is beyond grade 1-2 kanji

## L457 conversation.sceneJa  votes=2 OBJ
before: 遺跡の 郵便ポストで、手紙を 出す
- A* [objective] → いせきの ポストで、手紙を 出す
    遺跡 and 郵便 are far beyond grade 1-2 kanji.
- B* [objective] → いせきの ポストで、手紙を 出す
    遺跡・郵便 are hard kanji; the lesson uses ポスト

## L458 conversation.sceneJa  votes=2 OBJ
before: 遺跡の なぞなぞの 扉
- A* [objective] → いせきの なぞなぞの とびら
    遺跡 and 扉 are too hard; the lesson writes とびら.
- B* [objective] → いせきの なぞなぞの とびら
    遺跡・扉 are not grade 1-2 kanji; lesson writes とびら

## L459 conversation.sceneJa  votes=2 OBJ
before: 遺跡の 案内人の 子（エマ先生の ごっこ）と、週末の 話
- A* [objective] → いせきの あんないにんの 子（エマ先生の ごっこ）と、しゅうまつの 話
    遺跡, 案 (4), 末 (4) are too hard; the lesson writes あんないにん / しゅうまつ.
- B* [objective] → いせきの あんないにんの 子（エマ先生の ごっこ）と、しゅうまつの 話
    遺跡・案・末 are grade 3+ kanji; lesson writes あんないにん / しゅうまつ

## L460 conversation.sceneJa  votes=2 OBJ
before: 遺跡の 休けい所で、週末トーク
- A* [objective] → いせきの きゅうけいじょで、しゅうまつ トーク
    遺跡, 所 (3), 末 (4) are too hard; segment 0 writes きゅうけいじょ.
- B* [objective] → いせきの きゅうけいじょで、しゅうまつトーク
    遺跡・所・末 are grade 3+ kanji; segment 0 writes きゅうけいじょ

## L460 phonics.tipJa  votes=2 OBJ
before: ふりかえり: swim → swam、sing → sang（i が a に）と、stop → stopped（重ねる）、try → tried（y を i に）。
- A* [objective] → ふりかえり: swim → swam、sing → sang（i が a に）と、stop → stopped（かさねる）、try → tried（y を i に）。
    重 is a grade-3 kanji.
- B* [objective] → ふりかえり: swim → swam、sing → sang（i が a に）と、stop → stopped（かさねる）、try → tried（y を i に）。
    重 is a grade-3 kanji

## L461 conversation.sceneJa  votes=2 OBJ
before: 遺跡の おみやげ屋さん
- A* [objective] → いせきの おみやげやさん
    遺跡 and 屋 (grade 3) are too hard; the dialog writes おみやげやさん.
- B* [objective] → いせきの おみやげやさん
    遺跡・屋 are grade 3+ kanji; lesson writes おみやげやさん

## L461 teacher.segments[19].subtitleJa  votes=2 OBJ
before: こたえは B！ きのうは むかしの こと。だから buy は bought に なるよ。おかいもの スター だね！
- A* [objective] → こたえは B！ きのうは すぎた こと。だから buy は bought に なるよ。おかいもの スター だね！
    Yesterday is not むかし (long ago); the world uses すぎた こと for 'the past'.
- B* [ja] → こたえは B！ きのうは すぎた こと。だから buy は bought に なるよ。おかいもの スター だね！
    Yesterday is not むかし (long ago); the world consistently uses すぎた こと for the past

## L462 conversation.sceneJa  votes=2 OBJ
before: 夜の 遺跡で 白い ものを 見る（正体は 干してあった シーツ）
- A* [objective] → 夜の いせきで 白い ものを 見る（ほんとうは ほしてあった シーツ）
    遺跡 and 干 (grade 6) are too hard; 正体 is a hard word for 8-year-olds.
- B* [objective] → 夜の いせきで 白い ものを 見る（正体は ほしてあった シーツ）
    遺跡 and 干 (grade 6) are too hard

## L462 phonics.tipJa  votes=2 OBJ
before: o…e の かたちに なる 過去形: wake → woke、break → broke、speak → spoke、choose → chose。
- A* [objective] → o…e の かたちに なる すぎた かたち: wake → woke、break → broke、speak → spoke、choose → chose。
    過去形 (過 grade 5, 去 grade 3) is too hard; the lesson says すぎた かたち.
- B* [objective] → o…e の かたちに なる すぎた かたち: wake → woke、break → broke、speak → spoke、choose → chose。
    過去形 (過 grade 5) is hard kanji/jargon; the course says すぎた かたち

## L462 teacher.segments[9].subtitleJa  votes=2 OBJ
before: おとの じかん！ o と マジック e の むかしの ことば、まだ あるよ。wake、woke。break、broke。speak、spoke。choose、chose。o は「オウ」。
- A* [objective] → おとの じかん！ o と マジック e の すぎた かたちの ことば、まだ あるよ。wake、woke。break、broke。speak、spoke。choose、chose。o は「オウ」。
    'むかしの ことば' means 'old words', not 'past-tense words' (say: 'More past words').
- B* [ja] → おとの じかん！ o と マジック e の すぎた かたちの ことば、まだ あるよ。wake、woke。break、broke。speak、spoke。choose、chose。o は「オウ」。
    むかしの ことば means old/ancient words, not past-tense words; mismatch with say (past words)

## L463 conversation.sceneJa  votes=2 OBJ
before: 遺跡の 職人さん（エマ先生の ごっこ）に、作り方を 聞く
- A* [objective] → いせきの しょくにんさん（エマ先生の ごっこ）に、作り方を 聞く
    遺跡 and 職 (grade 5) are too hard; the role-play writes しょくにんさん.
- B* [objective] → いせきの しょくにんさん（エマ先生の ごっこ）に、作り方を 聞く
    遺跡・職 are hard kanji; lesson writes しょくにん

## L463 teacher.segments[9].subtitleJa  votes=2 OBJ
before: おとの じかん！ むかしの ことばで e w で おわる ものが あるよ。moon の「ウー」と おなじ おと。know、knew。grow、grew。throw、threw。blow、blew。
- A* [objective] → おとの じかん！ すぎた かたちの ことばで e w で おわる ものが あるよ。moon の「ウー」と おなじ おと。know、knew。grow、grew。throw、threw。blow、blew。
    'むかしの ことば' = 'old words'; the say means past-tense words ('Some past words end in E W').
- B* [ja] → おとの じかん！ すぎた かたちで e w で おわる ものが あるよ。moon の「ウー」と おなじ おと。know、knew。grow、grew。throw、threw。blow、blew。
    むかしの ことば means old words, not past forms; mismatch with say (Some past words)

## L464 conversation.sceneJa  votes=2 OBJ
before: 遺跡の 高い 階段を のぼる
- A* [objective] → いせきの 高い かいだんを のぼる
    遺跡, 階 (3), 段 (6) are too hard; the lesson writes かいだん.
- B* [objective] → いせきの 高い かいだんを のぼる
    遺跡・階段 are grade 3+ kanji; lesson writes かいだん

## L465 conversation.sceneJa  votes=2 OBJ
before: 遺跡での 1日を、みんなで ふりかえる
- A* [objective] → いせきでの 1日を、みんなで ふりかえる
    遺跡 is beyond grade 1-2 kanji.
- B* [objective] → いせきでの 1日を、みんなで ふりかえる
    遺跡 is beyond grade 1-2 kanji

## L465 teacher.segments[8].subtitleJa  votes=2 OBJ
before: ポイント。むかしの こと 3つ。1つめ、てん。2つめ、てん。それから and と さいごの ひとつ。3つ めの まえに and！ In the morning, we explored the tower.
- A* [objective] → ポイント。すぎた こと 3つ。1つめ、てん。2つめ、てん。それから and と さいごの ひとつ。3つ めの まえに and！ In the morning, we explored the tower.
    Today's actions are not むかし (long ago); 'three past actions' = すぎた こと 3つ.
- B* [ja] → ポイント。すぎた こと 3つ。1つめ、てん。2つめ、てん。それから and と さいごの ひとつ。3つ めの まえに and！ In the morning, we explored the tower.
    Today's actions are not むかし (long ago); say is three past actions = すぎた こと

## L466 conversation.sceneJa  votes=2 OBJ
before: 遺跡の 石版を 読むと、むかし話が 始まる
- A* [objective] → いせきの せきばんを 読むと、むかし話が はじまる
    Kanji too hard for 3rd graders (遺跡・版・始); keep grade 1-2 kanji only.
- B* [objective] → いせきの せきばんを 読むと、むかし話が はじまる
    遺跡・石版・始 are grade 3+ kanji; vocab already shows せきばん.

## L467 conversation.sceneJa  votes=2 OBJ
before: 石版の 物語の 続きを 読む
- A* [objective] → せきばんの おはなしの つづきを 読む
    Hard kanji (版・物語・続) for 3rd graders.
- B* [objective] → せきばんの おはなしの つづきを 読む
    石版・物語・続 are grade 3+ kanji.

## L468 conversation.sceneJa  votes=2 OBJ
before: 物語の 終わりを 読む
- A* [objective] → おはなしの おわりを 読む
    Hard kanji (物語・終) for 3rd graders.
- B* [objective] → おはなしの おわりを 読む
    物語・終 are grade 3 kanji.

## L469 conversation.sceneJa  votes=2 OBJ
before: 物語の 登場人物の 気持ちを 話し合う
- A* [objective] → おはなしに でてくる 人の きもちを 話し合う
    Hard kanji/terms (物語・登場人物・持) for 3rd graders.
- B* [objective] → おはなしに でてくる 人の きもちを 話しあう
    登場人物・気持・合 include grade 3+ kanji and a hard word.

## L469 teacher.segments[8].subtitleJa  votes=2 OBJ
before: ポイント。did の あとは feel。How did he feel? こたえは felt。He felt sad. それから りゆう。He felt sad because he was lonely. because は「なぜなら」。
- B [ja] → ポイント。did の あとは feel。How did he feel? こたえは felt。He felt sad. それから りゆう。He felt sad because he was lonely. because は「〜だから」。
    なぜなら is stiff and adult; the lesson's own JA lines give reasons with 〜から/〜ので, which kids use.
- C* [objective] → ポイント。did の あとは feel。How did he feel? こたえは felt。He felt sad. それから りゆう。He felt sad because he was lonely.
    The subtitle has a line ('because は「なぜなら」') that Ms. Emma never says, so it doesn't match the audio.

## L470 conversation.sceneJa  votes=2 OBJ
before: 遺跡の 広場で、4人が 短い おはなしを 語る
- A* [objective] → いせきの 広場で、4人が みじかい おはなしを 語る
    Hard kanji (遺跡・短) for 3rd graders.
- B* [objective] → いせきの 広場で、4人が みじかい おはなしを する
    遺跡・短 are grade 3+ kanji; 語る is stiff.

## L470 recap.highlightsJa[2]  votes=2 OBJ
before: thought・caught・rode・knew（ふきそくな 過去形の まとめ）
- A* [objective] → thought・caught・rode・knew（とくべつな すぎた かたちの まとめ）
    Child-facing recap uses hard kanji 過去形; use the course term とくべつな すぎた かたち (as in L476 recap).
- B* [objective] → thought・caught・rode・knew（すぎた かたちの まとめ）
    過去形 (grade 3/5 kanji, grammar term) in the child recap; lessons call it すぎた かたち.

## L470 teacher.segments[6].say  votes=2 OBJ
before: Let's listen. Kiko says, Me! Once upon a time, a little dragon lived in the tower. Haru asks, Oh, a dragon! What happened? First, it flew to the river. Then, it met a fish. After that, they played all day.
- A [consistency] → Let's listen. Kiko says, Me! Once upon a time, a little dragon lived in the tower. Haru asks, Oh, a dragon! What happened? Kiko says, First, it flew to the river. Then, it met a fish. After that, they played all day.
    No speaker for Kiko's next line, so it sounds like Haru is telling the story.
- C* [objective] → Let's listen. Kiko says, Me! Once upon a time, a little dragon lived in the tower. Haru asks, Oh, a dragon! What happened? Kiko says, First, it flew to the river. Then, it met a fish. After that, they played all day.
    Kiko's story lines run on straight after Haru's line with no tag, so it sounds like Haru is telling the story (wrong speaker).

## L470 teacher.segments[6].subtitleEn  votes=2 OBJ
before: Let's listen. Kiko says, Me! Once upon a time, a little dragon lived in the tower. Haru asks, Oh, a dragon! What happened? First, it flew to the river. Then, it met a fish. After that, they played all day.
- A [consistency] → Let's listen. Kiko says, Me! Once upon a time, a little dragon lived in the tower. Haru asks, Oh, a dragon! What happened? Kiko says, First, it flew to the river. Then, it met a fish. After that, they played all day.
    Match the say fix (speaker label for Kiko).
- C* [objective] → Let's listen. Kiko says, Me! Once upon a time, a little dragon lived in the tower. Haru asks, Oh, a dragon! What happened? Kiko says, First, it flew to the river. Then, it met a fish. After that, they played all day.
    Keep the subtitle the same as the fixed say.

## L470 teacher.segments[7].say  votes=2 OBJ
before: Riko asks, How did the dragon feel? It felt happy. Finally, they became best friends. The end! Birimo claps. Great story, Kiko! My turn next!
- A [consistency] → Riko asks, How did the dragon feel? Kiko says, It felt happy. Finally, they became best friends. The end! Birimo claps. Great story, Kiko! My turn next!
    No speaker for Kiko's answer; listener can't tell who says it.
- C* [objective] → Riko asks, How did the dragon feel? Kiko says, It felt happy. Finally, they became best friends. The end! Birimo claps. Great story, Kiko! My turn next!
    With no tag, Riko seems to answer her own question; the answer is Kiko's.

## L470 teacher.segments[7].subtitleEn  votes=2 OBJ
before: Riko asks, How did the dragon feel? It felt happy. Finally, they became best friends. The end! Birimo claps. Great story, Kiko! My turn next!
- A [consistency] → Riko asks, How did the dragon feel? Kiko says, It felt happy. Finally, they became best friends. The end! Birimo claps. Great story, Kiko! My turn next!
    Match the say fix.
- C* [objective] → Riko asks, How did the dragon feel? Kiko says, It felt happy. Finally, they became best friends. The end! Birimo claps. Great story, Kiko! My turn next!
    Keep the subtitle the same as the fixed say.

## L470 conversation.rolePlay.turns[5].partner.ja  votes=2 OBJ
before: すてきな おはなし！ こんどは ぼくが はなすよ。きいて くれる？
- A* [objective] → ありがとう！ こんどは ぼくの ばん。きいて くれる？
    JA ('nice story!') does not match EN 'Thanks!'.
- B* [objective] → ありがとう！ こんどは ぼくが はなすよ。きいて くれる？
    JA says すてきな おはなし but EN says Thanks!; make them match.

## L471 conversation.sceneJa  votes=2 OBJ
before: 遺跡で 会った 旅の 子（ビリモの ごっこ）と、夏休みの 話
- A* [objective] → いせきで 会った たびの 子（ビリモの ごっこ）と、夏休みの 話
    Hard kanji (遺跡・旅) for 3rd graders.
- B* [objective] → いせきで 会った たびの 子（ビリモの ごっこ）と、夏休みの 話
    遺跡・旅 are grade 3+ kanji.

## L473 conversation.sceneJa  votes=2 OBJ
before: 失敗の 思い出に 反応する
- A* [objective] → しっぱいの 思い出に はんのう する
    Hard kanji (失敗・反応) for 3rd graders.
- B* [objective] → しっぱいの 思い出に はんのう する
    失敗・反応 are grade 3-5 kanji.

## L474 conversation.sceneJa  votes=2 OBJ
before: 遺跡の 展望台で、いちばんの 日を 話す
- A* [objective] → いせきの てんぼうだいで、いちばんの 日を 話す
    Hard kanji (遺跡・展望台) for 3rd graders.
- B* [objective] → いせきの てんぼうだいで、いちばんの 日を 話す
    遺跡・展望 are grade 4-6 kanji.

## L476 conversation.sceneJa  votes=2 OBJ
before: 遺跡の 宝箱を 開ける、過去形クエスト
- A* [objective] → いせきの たからばこを あける、すぎた かたち クエスト
    Hard kanji (遺跡・宝箱・開・過去形) for 3rd graders; lesson title already says すぎた かたち クエスト.
- B* [objective] → いせきの たからばこを あける、すぎた かたち クエスト
    遺跡・宝箱・開・過去形 include grade 3-6 kanji.

## L476 school.topic  votes=2 OBJ
before: I went, I saw, I ate, I bought.：ふきそくな 過去形の まとめ
- A* [objective] → I went, I saw, I ate, I bought.：とくべつな すぎた かたちの まとめ
    過去形 is hard kanji; course term is とくべつな すぎた かたち.
- B* [objective] → I went, I saw, I ate, I bought.：とくべつな すぎた かたちの まとめ
    過去形 kanji/grammar term; the lesson itself says とくべつな かたち / すぎた かたち.

## L477 conversation.sceneJa  votes=2 OBJ
before: 4コマ絵を 見て、物語を 話す
- A* [objective] → 4コマの 絵を 見て、おはなしを する
    物語 uses a grade-3 kanji; おはなし is what the lesson says.
- B* [objective] → 4コマの 絵を 見て、おはなしを する
    物語 (物 is grade 3) in child-facing text.

## L478 school.topic  votes=2 OBJ
before: Last Sunday, I went to the library. It was quiet.：むかしの 日記を よみ、じぶんの 日記を かく
- A* [level] → Last Sunday, I went to the library. It was quiet.：むかしの 日記を きき、じぶんの 日記を いう
    3rd graders get no sentence reading/writing tasks; make the diary a listen-and-say task.
- B* [level] → Last Sunday, I went to the library. It was quiet.：むかしの 日記を きいて、じぶんの 日記を いう
    Grade 3 child: no sentence reading/writing tasks; make it listen and say.

## L478 teacherScript  votes=2 OBJ
before: Hello, everyone! In the treasure box, we found an old diary. A child wrote it long ago. Let's read it. Today, I helped my mother. We made bread. Then I played by the big tree. The king waved to me. I was happy. Now, let's write our own diary pages. Today's sentence is: Last Sunday, I went to the library. It was quiet. Say it with me. Last Sunday, I went to the library. It was quiet. Great! Write three or four sentences. When was it? Where did you go? What did you do? How did you feel? いつ・どこ・なにを した・きもち の じゅんに かこう。 Now, phonics review. Visited. Studied. Swam. Gave. Here's a tip. You don't need to write your real name or address. OK, let's write!
- A* [level] → Hello, everyone! In the treasure box, we found an old diary. A child wrote it long ago. Let's listen to it. Today, I helped my mother. We made bread. Then I played by the big tree. The king waved to me. I was happy. Now, let's tell our own diaries. Today's sentence is: Last Sunday, I went to the library. It was quiet. Say it with me. Last Sunday, I went to the library. It was quiet. Great! Say three or four sentences. When was it? Where did you go? What did you do? How did you feel? いつ・どこ・なにを した・きもち の じゅんに いおう。 Now, phonics review. Visited. Studied. Swam. Gave. Here's a tip. You don't need to say your real name or address. OK, let's tell our diaries!
    Writing 3-4 sentences is a writing task, not allowed for 3rd graders; make it a speaking task.
- B* [level] → Hello, everyone! In the treasure box, we found an old diary. A child wrote it long ago. Let's read it. Today, I helped my mother. We made bread. Then I played by the big tree. The king waved to me. I was happy. Now, let's make our own diary pages. Today's sentence is: Last Sunday, I went to the library. It was quiet. Say it with me. Last Sunday, I went to the library. It was quiet. Great! Say three or four sentences. When was it? Where did you go? What did you do? How did you feel? いつ・どこ・なにを した・きもち の じゅんに いおう。 Now, phonics review. Visited. Studied. Swam. Gave. Here's a tip. You don't need to say your real name or address. OK, let's share!
    Asks the child to write sentences; make it a say task.

## L478 conversation.aiTask.goalJa  votes=2 OBJ
before: リコと、日記を Last ～, I went to ～. It was ～. の ように 3〜4文 かいて よもう（ほんとうの なまえ・じゅうしょは かかなくて OK）
- A* [level] → リコと、日記を Last ～, I went to ～. It was ～. の ように 3〜4文で いってみよう（ほんとうの なまえ・じゅうしょは いわなくて OK）
    Writing and reading aloud sentences is not allowed for 3rd graders; say it instead.
- B* [level] → リコと、日記を Last ～, I went to ～. It was ～. の ように 3〜4文で いってみよう（ほんとうの なまえ・じゅうしょは いわなくて OK）
    Child task must be say, not write/read (same fix as W15 diary lessons).

## L478 teacher.segments[1].say  votes=2 OBJ
before: Today's goal. Read a diary, and write your own. Last Sunday, I went to the library. It was quiet.
- A* [level] → Today's goal. Listen to a diary, and tell your own. Last Sunday, I went to the library. It was quiet.
    Goal is a sentence reading/writing task; make it listen-and-say.
- B* [level] → Today's goal. Listen to a diary, and make your own. Last Sunday, I went to the library. It was quiet.
    Goal asks the child to read and write sentences.

## L478 teacher.segments[1].subtitleEn  votes=2 OBJ
before: Today's goal. Read a diary, and write your own. Last Sunday, I went to the library. It was quiet.
- A* [level] → Today's goal. Listen to a diary, and tell your own. Last Sunday, I went to the library. It was quiet.
    Match the say fix.
- B* [level] → Today's goal. Listen to a diary, and make your own. Last Sunday, I went to the library. It was quiet.
    Match say fix.

## L478 teacher.segments[1].subtitleJa  votes=2 OBJ
before: きょうの ゴール。にっきを よんで、じぶんの にっきも かこう。Last Sunday, I went to the library. It was quiet.
- A* [level] → きょうの ゴール。にっきを きいて、じぶんの にっきも いってみよう。Last Sunday, I went to the library. It was quiet.
    Match the say fix (no reading/writing task).
- B* [level] → きょうの ゴール。にっきを きいて、じぶんの にっきも つくろう。Last Sunday, I went to the library. It was quiet.
    Match say fix.

## L478 tpr[3].en  votes=2 OBJ
before: Read your diary aloud.
- A* [level] → Share your diary.
    Reading sentences aloud (音読) is not allowed for 3rd graders.
- B* [level] → Share your diary.
    'Read your diary aloud' is a sentence 音読 task, not allowed at this level (objective product rule).

## L478 tpr[3].ja  votes=2 OBJ
before: にっきを こえに だして よんで。
- A* [level] → にっきを みんなに はなして。
    Match tpr[3].en fix; no 音読 task.
- B* [level] → にっきを みんなに はなして。
    Match tpr[3].en fix (no 音読).

## L478 teacher.segments[12].say  votes=2 OBJ
before: Draw a small picture. A tiny dinosaur? Cute! Now, read your diary aloud.
- A* [level] → Draw a small picture. A tiny dinosaur? Cute! Now, share your diary.
    Match tpr[3] fix; no reading-aloud task.
- B* [level] → Draw a small picture. A tiny dinosaur? Cute! Now, share your diary.
    Match tpr[3] fix (no 音読).

## L478 teacher.segments[12].subtitleEn  votes=2 OBJ
before: Draw a small picture. A tiny dinosaur? Cute! Now, read your diary aloud.
- A* [level] → Draw a small picture. A tiny dinosaur? Cute! Now, share your diary.
    Match the say fix.
- B* [level] → Draw a small picture. A tiny dinosaur? Cute! Now, share your diary.
    Match say fix.

## L478 teacher.segments[12].subtitleJa  votes=2 OBJ
before: ちいさな えを かいて。ちっちゃな きょうりゅう？ かわいい！ つぎは にっきを こえに だして よんで。
- A* [level] → ちいさな えを かいて。ちっちゃな きょうりゅう？ かわいい！ つぎは にっきを みんなに はなして。
    Match the say fix.
- B* [level] → ちいさな えを かいて。ちっちゃな きょうりゅう？ かわいい！ つぎは にっきを みんなに はなして。
    Match say fix.

## L478 teacher.segments[13].say  votes=2 OBJ
before: Speed challenge! Write the day! Read your diary aloud! Open your notebook! Draw a small picture! Super writers!
- A* [level] → Speed challenge! Write the day! Share your diary! Open your notebook! Draw a small picture! Diary stars!
    Match tpr[3] fix; 'Super writers' praises a writing task.
- B* [level] → Speed challenge! Write the day! Share your diary! Open your notebook! Draw a small picture! Super diary stars!
    Match tpr[3] fix; praise what the child actually does.

## L478 teacher.segments[13].subtitleEn  votes=2 OBJ
before: Speed challenge! Write the day! Read your diary aloud! Open your notebook! Draw a small picture! Super writers!
- A* [level] → Speed challenge! Write the day! Share your diary! Open your notebook! Draw a small picture! Diary stars!
    Match the say fix.
- B* [level] → Speed challenge! Write the day! Share your diary! Open your notebook! Draw a small picture! Super diary stars!
    Match tpr[3] fix; praise what the child actually does.

## L478 teacher.segments[13].subtitleJa  votes=2 OBJ
before: スピード チャレンジ！ ようびを かいて！ こえに だして よんで！ ノートを ひらいて！ ちいさな えを かいて！ すごい かきて！
- A* [level] → スピード チャレンジ！ ようびを かいて！ にっきを はなして！ ノートを ひらいて！ ちいさな えを かいて！ にっきの スター！
    Match the say fix.
- B* [level] → スピード チャレンジ！ ようびを かいて！ にっきを はなして！ ノートを ひらいて！ ちいさな えを かいて！ にっきの スター！
    Match say fix.

## L478 teacher.segments[19].say  votes=2 OBJ
before: Nice work! You can read an old diary. You can write your own with Last Sunday, I went to, and It was. Next, talk with Riko! リコちゃん と おはなし してね. Share your diary. See you!
- A* [level] → Nice work! You listened to an old diary. You can tell your own with Last Sunday, I went to, and It was. Next, talk with Riko! リコちゃん と おはなし してね. Share your diary. See you!
    Wrap-up claims reading/writing skills; the child listens and speaks.
- B* [level] → Nice work! You can understand an old diary. You can make your own with Last Sunday, I went to, and It was. Next, talk with Riko! リコちゃん と おはなし してね. Share your diary. See you!
    Child listened and spoke, not read/wrote.

## L478 teacher.segments[19].subtitleEn  votes=2 OBJ
before: Nice work! You can read an old diary. You can write your own with Last Sunday, I went to, and It was. Next, talk with Riko! Share your diary. See you!
- A* [level] → Nice work! You listened to an old diary. You can tell your own with Last Sunday, I went to, and It was. Next, talk with Riko! Share your diary. See you!
    Match the say fix.
- B* [level] → Nice work! You can understand an old diary. You can make your own with Last Sunday, I went to, and It was. Next, talk with Riko! Share your diary. See you!
    Match say fix.

## L478 teacher.segments[19].subtitleJa  votes=2 OBJ
before: すてきな がんばり！ ふるい にっきが よめたね。Last Sunday, I went to と It was で じぶんの にっきも かけるね。このあと リコちゃんと おはなし してね。にっきを みせあおう。またね！
- A* [level] → すてきな がんばり！ ふるい にっきを きけたね。Last Sunday, I went to と It was で じぶんの にっきも いえるね。このあと リコちゃんと おはなし してね。にっきの はなしを しよう。またね！
    Match the say fix; みせあおう implies a written diary, and say is 'Share your diary.'
- B* [level] → すてきな がんばり！ ふるい にっきが わかったね。Last Sunday, I went to と It was で じぶんの にっきも いえるね。このあと リコちゃんと おはなし してね。にっきを みせあおう。またね！
    Match say fix.

## L478 conversation.rolePlay.turns[4].partner.en  votes=2 OBJ
before: Let's read our diaries to Ms. Emma! Can you start?
- A* [level] → Let's tell Ms. Emma about our diaries! Can you start?
    The child's answer is a sentence they say, not read; avoid a reading-aloud task.
- B [level] → Let's tell Ms. Emma about our diaries! Can you start?
    Avoid asking the child to read aloud; both answers still fit.

## L478 conversation.rolePlay.turns[4].partner.ja  votes=2 OBJ
before: エマせんせいに にっきを よもう！ さきに よんで くれる？
- A* [level] → エマせんせいに にっきの はなしを しよう！ さきに いって くれる？
    Match the partner.en fix.
- B [level] → エマせんせいに にっきを はなそう！ さきに はなして くれる？
    Match en fix.

## L479 conversation.sceneJa  votes=2 OBJ
before: 遺跡の さよならツアー
- A* [objective] → いせきの さよなら ツアー
    Hard kanji 遺跡 for 3rd graders.
- B* [objective] → いせきの さよならツアー
    Hard kanji (遺跡, grade 6) in child-facing Japanese for a 3rd grader.

## L479 conversation.aiTask.goalJa  votes=2 OBJ
before: ハルと、遺跡の さよならツアー。What did you do? Where did you go? Did you ～? を つかって ふりかえろう
- A* [objective] → ハルと、いせきの さよなら ツアー。What did you do? Where did you go? Did you ～? を つかって ふりかえろう
    Child-facing goal uses hard kanji 遺跡.
- B* [objective] → ハルと、いせきの さよならツアー。What did you do? Where did you go? Did you ～? を つかって ふりかえろう
    Hard kanji (遺跡, grade 6) in child-facing Japanese for a 3rd grader.

## L480 conversation.sceneJa  votes=2 OBJ
before: 遺跡の 広場で、ワールド16 おはなし発表会
- A* [objective] → いせきの 広場で、ワールド16 おはなし はっぴょうかい
    Hard kanji (遺跡・発表会) for 3rd graders; dialog already uses はっぴょうかい.
- B* [objective] → いせきの 広場で、ワールド16 おはなし はっぴょうかい
    遺跡・発表 are grade 3+ kanji.

## L480 school.topic  votes=2 OBJ
before: Once upon a time, four friends found a map.：遺跡の 広場で おはなし発表会
- A* [objective] → Once upon a time, four friends found a map.：いせきの 広場で おはなし はっぴょうかい
    Hard kanji (遺跡・発表会).
- B* [objective] → Once upon a time, four friends found a map.：いせきの 広場で おはなし はっぴょうかい
    遺跡・発表 are grade 3+ kanji; the lesson itself writes はっぴょうかい.

## L480 conversation.aiTask.goalJa  votes=2 OBJ
before: ハルと、ワールド16 おはなし発表会。Once upon a time, ～. First, ～. Then, ～. Finally, ～. で おはなしを かたろう（ほんとうの なまえは いわなくて OK）
- A* [objective] → ハルと、ワールド16 おはなし はっぴょうかい。Once upon a time, ～. First, ～. Then, ～. Finally, ～. で おはなしを かたろう（ほんとうの なまえは いわなくて OK）
    Child-facing goal uses hard kanji 発表会.
- B* [objective] → ハルと、ワールド16 おはなし はっぴょうかい。Once upon a time, ～. First, ～. Then, ～. Finally, ～. で おはなしを かたろう（ほんとうの なまえは いわなくて OK）
    発表 is a grade 3 kanji word; dialog already uses はっぴょうかい.

## L480 recap.highlightsJa[0]  votes=2 OBJ
before: Once upon a time, four friends found a map.（おはなし発表会）
- A* [objective] → Once upon a time, four friends found a map.（おはなし はっぴょうかい）
    Child-facing recap uses hard kanji 発表会.
- B* [objective] → Once upon a time, four friends found a map.（おはなし はっぴょうかい）
    発表 is a grade 3 kanji word in the child recap.

## L451 school.expressions[2].ja  votes=2
before: かれらは いしの いえに すんでいました。
- A [ja] → その 人たちは いしの いえに すんでいました。
    かれらは is stiff translationese for an 8-year-old; a teacher would say その 人たちは (also segments[16].subtitleJa).
- B [ja] → その 人たちは いしの いえに すんでいました。
    かれら is stiff translationese for an 8-year-old; その 人たち is natural

## L458 phonics.tipJa  votes=2
before: i が a に かわる: swim → swam、ring → rang、sing → sang、begin → began。swimed や singed とは かかないよ。
- A [consistency] → i が a に かわる: swim → swam、ring → rang、sing → sang、begin → began。swimmed や singed とは かかないよ。
    Segments 9 and the quiz use 'swimmed' (the typical wrong form after the doubling rule); keep the same word.
- B [consistency] → i が a に かわる: swim → swam、ring → rang、sing → sang、begin → began。swimmed や singed とは かかないよ。
    The wrong form is spelled swimmed in segment 9 and L456; swimed is a second, inconsistent misspelling

## L470 conversation.rolePlay.turns[5].partner.en  votes=2
before: Thanks! Now I can tell one. Will you listen?
- A [en] → Thanks! Now it's my turn. Will you listen?
    'Now I can tell one' is unnatural; a child would say 'Now it's my turn.'
- B [en] → Thanks! Now I'll tell one. Will you listen?
    'Now I can tell one' is odd; Birimo means he will tell one now.

## L471 conversation.lines[0].ja  votes=2
before: ごっこを しよう。ぼくは たびびとの レオ。やあ！きたから きたんだ。
- A [ja] → ごっこを しよう。ぼくは たびびとの レオ。やあ！きたの ほうから きたんだ。
    きたから きたんだ is confusing in kana (reads like 'because I came'); きたの ほうから is clear.
- B [ja] → ごっこを しよう。ぼくは たびびとの レオ。やあ！きたの ほうから きたんだ。
    きたから きたんだ (北から来た) is a confusing homophone for an 8-year-old reading kana; clarify.

## L471 teacher.segments[6].subtitleJa  votes=2
before: きいてね。ビリモだ！「ごっこを しよう。ぼくは たびびとの レオ。やあ！ きたから きたんだ。」 リコちゃん「こんにちは、レオ！ なつやすみは どうだった？」 レオ「さいこう だった！ やまに いったよ。ハイキングを たのしんだ。」
- A [ja] → きいてね。ビリモだ！「ごっこを しよう。ぼくは たびびとの レオ。やあ！ きたの ほうから きたんだ。」 リコちゃん「こんにちは、レオ！ なつやすみは どうだった？」 レオ「さいこう だった！ やまに いったよ。ハイキングを たのしんだ。」
    Same ambiguous きたから きたんだ.
- B [ja] → きいてね。ビリモだ！「ごっこを しよう。ぼくは たびびとの レオ。やあ！ きたの ほうから きたんだ。」 リコちゃん「こんにちは、レオ！ なつやすみは どうだった？」 レオ「さいこう だった！ やまに いったよ。ハイキングを たのしんだ。」
    Same homophone confusion as lines[0].ja; keep consistent.

## L478 conversation.rolePlay.turns[4].answers[0].reply.en  votes=2
before: Great reading! She's clapping!
- A [level] → Great job! She's clapping!
    Praise should not be for reading (the child spoke).
- B [level] → Great job! She's clapping!
    Child spoke, not read.

## L478 conversation.rolePlay.turns[4].answers[0].reply.ja  votes=2
before: じょうずに よめたね！ せんせいが はくしゅ してるよ！
- A [level] → じょうずに いえたね！ せんせいが はくしゅ してるよ！
    Match the reply.en fix.
- B [level] → じょうずに いえたね！ せんせいが はくしゅ してるよ！
    Match en fix.

## L478 conversation.rolePlay.turns[4].answers[1].reply.en  votes=2
before: Nice and clear! Great job reading!
- A [level] → Nice and clear! Great job!
    Praise should not be for reading (the child spoke).
- B [level] → Nice and clear! Great job!
    Child spoke, not read.

## L478 conversation.rolePlay.turns[4].answers[1].reply.ja  votes=2
before: はっきり よめたね！ じょうず！
- A [level] → はっきり いえたね！ じょうず！
    Match the reply.en fix.
- B [level] → はっきり いえたね！ じょうず！
    Match en fix.

## L452 teacher.segments[18].say  votes=1 OBJ
before: Quiz time! Riko blank the map yesterday. A, studyed. Or B, studied. Which spelling is right? Think!
- C* [tts] → Quiz time! Riko, blank, the map yesterday. A, studied with a Y. Or B, studied with an I. Which spelling is right? Think!
    Spoken aloud, 'studyed' and 'studied' sound identical, so the audio quiz has no audible difference; also 'Riko blank the map' runs together like a verb (L464 uses 'The stairs, blank, wide'). subtitleEn should follow.

## L457 teacher.segments[9].subtitleJa  votes=1 OBJ
before: おとの じかん！ i が a に かわるよ。begin → began、give → gave、sink → sank、drink → drank。でも gave を きいて。magic e で a が「エイ」と よむよ。gave！
- B* [ja] → おとの じかん！ i が a に かわるよ。begin → began、give → gave、sink → sank、drink → drank。でも gave を きいて。magic e で a を「エイ」と よむよ。gave！
    a が「エイ」と よむ is ungrammatical (a does not read); L459 correctly says a を「エイ」と よむ

## L461 teacher.segments[12].subtitleEn  votes=1 OBJ
before: Put it in your bag. Zip it up! And, Say thank you. Big smile, little bow.
- A* [en] → Put it in your bag. Zip it up! And say thank you. Big smile, little bow.
    Capital S after 'And,' is a punctuation error in the on-screen subtitle (say has the same text).

## L462 teacher.segments[12].subtitleEn  votes=1 OBJ
before: Hold hands. We're a team! And, Pull the sheet. One, two, three, whoosh! It's not a ghost!
- A* [en] → Hold hands. We're a team! And pull the sheet. One, two, three, whoosh! It's not a ghost!
    Capital P after 'And,' is a punctuation error in the subtitle.

## L462 teacher.segments[4].subtitleJa  votes=1 OBJ
before: moon。まるくて あかるい。おそらの うえ。moon！
- B* [ja] → moon。まるくて あかるい。おそらに あるよ。moon！
    おそらの うえ means above the sky; say is up in the sky

## L463 teacher.segments[12].subtitleEn  votes=1 OBJ
before: Paint a pattern. Wave, wave, wave. And, Wash your hands. Scrub, scrub!
- A* [en] → Paint a pattern. Wave, wave, wave. And wash your hands. Scrub, scrub!
    Capital W after 'And,' is a punctuation error in the subtitle.

## L464 teacher.segments[12].subtitleEn  votes=1 OBJ
before: We're at the top. Take a deep breath. In, and out. And, Look at the view. Wow!
- A* [en] → We're at the top. Take a deep breath. In, and out. And look at the view. Wow!
    Capital L after 'And,' is a punctuation error in the subtitle.

## L465 teacher.segments[12].subtitleEn  votes=1 OBJ
before: Count to three. One, two, three! And, Give me a high five. Yeah!
- A* [en] → Count to three. One, two, three! And give me a high five. Yeah!
    Capital G after 'And,' is a punctuation error in the subtitle.

## L466 school.grammar  votes=1 OBJ
before: Once upon a time, ～.・One day, ～.（おはなしの 過去形）
- A* [objective] → Once upon a time, ～.・One day, ～.（おはなしの すぎた かたち）
    過去形 uses hard kanji; the course says すぎた かたち everywhere else.

## L470 teacher.segments[9].subtitleJa  votes=1 OBJ
before: おとの ふりかえり！ むかしの ことば 4つ、おとは 3しゅるい。thought、caught は「オート」。rode は「オウ」。knew は「ウー」。
- B* [ja] → おとの ふりかえり！ すぎた かたちの ことば 4つ、おとは 3しゅるい。thought、caught は「オート」。rode は「オウ」。knew は「ウー」。
    'Past words' means past forms; むかしの ことば means old/archaic words. Lessons say すぎた かたち.

## L471 teacher.segments[6].say  votes=1 OBJ
before: Let's listen. It's Birimo! Let's pretend. I'm a traveler named Leo. Hi! I came from the north. Riko says, Hi, Leo! How was your summer? Leo says, It was great! I went to the mountains. I enjoyed hiking.
- C* [objective] → Let's listen. It's Birimo! Birimo says, Let's pretend. I'm a traveler named Leo. Hi! I came from the north. Riko says, Hi, Leo! How was your summer? Leo says, It was great! I went to the mountains. I enjoyed hiking.
    In Ms. Emma's voice with no tag, 'I'm a traveler named Leo' sounds like Ms. Emma is Leo (wrong speaker).

## L471 teacher.segments[6].subtitleEn  votes=1 OBJ
before: Let's listen. It's Birimo! Let's pretend. I'm a traveler named Leo. Hi! I came from the north. Riko says, Hi, Leo! How was your summer? Leo says, It was great! I went to the mountains. I enjoyed hiking.
- C* [objective] → Let's listen. It's Birimo! Birimo says, Let's pretend. I'm a traveler named Leo. Hi! I came from the north. Riko says, Hi, Leo! How was your summer? Leo says, It was great! I went to the mountains. I enjoyed hiking.
    Keep the subtitle the same as the fixed say.

## L472 conversation.rolePlay.turns[2].answers[0].ja  votes=1 OBJ
before: 3かかん。
- C* [ja] → みっかかん。
    '3かかん' reads as 'さんかかん'; the reading is みっかかん (lines[4].ja uses 3日かん).

## L472 conversation.rolePlay.turns[2].answers[0].reply.ja  votes=1 OBJ
before: 3かかん！ ながいね！
- C* [ja] → みっかかん！ ながいね！
    '3かかん' reads as 'さんかかん'; the reading is みっかかん.

## L472 conversation.rolePlay.turns[4].answers[0].reply.ja  votes=1 OBJ
before: 2かかん！ やまに のぼったよ。
- C* [ja] → ふつかかん！ やまに のぼったよ。
    '2かかん' reads as 'にかかん'; the reading is ふつかかん.

## L476 school.grammar  votes=1 OBJ
before: 不規則動詞の 過去形（go → went, see → saw, eat → ate, buy → bought ほか）
- A* [objective] → とくべつな すぎた かたち（go → went, see → saw, eat → ate, buy → bought ほか）
    不規則動詞・過去形 are hard kanji/grammar terms for 3rd graders.

## L476 conversation.rolePlay.turns[0].partner.ja  votes=1 OBJ
before: この はこには かぎが ある！ すぎた かたちを いえば あくよ。いい？
- A* [objective] → この はこ、かぎが かかってる！ すぎた かたちを いえば あくよ。いい？
    かぎが ある means 'there is a key', but EN says the box has a lock (is locked).

## L477 school.grammar  votes=1 OBJ
before: 3人称の 過去形の おはなし（She went / She lost）
- A* [objective] → ほかの 人の ことを すぎた かたちで はなす（She went / She lost）
    3人称・過去形 are hard kanji/terms for 3rd graders (称 is listed in the brief).

## L478 school.testPoints[0]  votes=1 OBJ
before: 5文の むかしの 日記を よんで わかる。じぶんの 日記を 3〜4文で かける
- B* [level] → 5文の むかしの 日記を きいて わかる。じぶんの 日記を 3〜4文で いえる
    Reading/writing sentences is not allowed at this level; make it listen/say.

## L478 conversation.sceneJa  votes=1 OBJ
before: むかしの 日記を 読んで、日記を 書いて 読み合う
- B* [level] → むかしの 日記を きいて、じぶんの 日記を 話しあう
    Scene says the child reads and writes diaries; the child only listens and speaks.

## L478 tpr[3].action  votes=1 OBJ
before: ノートを もって よむ まね
- B* [level] → ノートを もって はなす まね
    Match tpr[3].en fix.

## L479 conversation.rolePlay.turns[5].answers[1].reply.en  votes=1 OBJ
before: Yes! He was kind in the end.
- A* [consistency] → Yes! He was happy in the end.
    The king was always kind (L466: 'He was very kind'); his change was from lonely to happy.

## L479 conversation.rolePlay.turns[5].answers[1].reply.ja  votes=1 OBJ
before: うん！ さいごは やさしかったね。
- A* [consistency] → うん！ さいごは しあわせ だったね。
    Match the reply.en fix.

## L479 titleJa  votes=1 OBJ
before: きおくの遺跡 ふりかえり
- B* [objective] → きおくの いせき ふりかえり
    遺跡 (grade 6 kanji) in the child-facing title.

## L480 school.grammar  votes=1 OBJ
before: 過去形の まとめ（-ed・ふきそくな 過去形・was / were・Did you ～?・おはなしの じゅんばん）
- A* [objective] → すぎた かたちの まとめ（-ed・とくべつな すぎた かたち・was / were・Did you ～?・おはなしの じゅんばん）
    過去形 is hard kanji; course term is すぎた かたち.

## L480 school.testPoints[0]  votes=1 OBJ
before: すぎた かたちと じゅんばんの ことばで おはなしを 発表できる
- B* [objective] → すぎた かたちと じゅんばんの ことばで おはなしを はっぴょう できる
    発表 is a grade 3 kanji word.

## L480 school.testPoints[1]  votes=1 OBJ
before: -ed の つづりと おと・ふきそくな 過去形（i → a・o…e・ew・ought / aught）の まとめ
- B* [objective] → -ed の つづりと おと・とくべつな すぎた かたち（i → a・o…e・ew・ought / aught）の まとめ
    過去形 kanji/grammar term; lessons say とくべつな かたち.

## L451 teacher.segments[16].subtitleJa  votes=1
before: 「かれらは いしの いえに すんでいました。」
- B [ja] → 「その 人たちは いしの いえに すんでいました。」
    Same as expressions[2].ja: かれら is stiff translationese for a child

## L451 teacher.segments[8].subtitleJa  votes=1
before: ポイント。かれらは いしの いえに すんでいた。すぎた ことだから lived。でも「この ばしょは とても ふるい」は いまも ほんとう だから is だよ。
- B [ja] → ポイント。その 人たちは いしの いえに すんでいた。すぎた ことだから lived。でも「この ばしょは とても ふるい」は いまも ほんとう だから is だよ。
    かれら is stiff translationese for a child; keep consistent with the expression fix

## L451 teacher.segments[1].say  votes=1
before: Today's goal. Talk about long ago. People lived here long ago. むかし の ことは ed! Live becomes lived.
- C [tts] → Today's goal. Talk about long ago. People lived here long ago. むかし の ことは E D! Live becomes lived.
    Lowercase 'ed' inside Japanese is likely read as the name 'Ed' (エド); the rest of the world spells it 'E D' in say.

## L452 phonics.tipJa  votes=1
before: 子音＋y で おわる ことばは y を i に かえて ed: cry → cried、try → tried、carry → carried、study → studied。
- A [level] → y の まえが a・i・u・e・o で ない ときは、y を i に かえて ed: cry → cried、try → tried、carry → carried、study → studied。
    子音 is a term 3rd graders don't know; world 13 already explains the same rule as 'y の まえが a・i・u・e・o で ない'.

## L452 teacher.segments[9].subtitleJa  votes=1
before: おとの じかん！ 子音 ＋ y で おわる ことばは、y を i に かえて ed。cry → cried、try → tried、carry → carried、study → studied。
- A [level] → おとの じかん！ y の まえが a・i・u・e・o で ない ときは、y を i に かえて ed。cry → cried、try → tried、carry → carried、study → studied。
    子音 is too technical for 3rd graders; use the world-13 wording.

## L452 teacher.segments[6].subtitleJa  votes=1
before: きいてね。ハルくん「きのうは なに したの？」 リコちゃん「ライブで おどったよ。それから ちずを べんきょう したの。」 ハルくん「ぼくは そうげんで パンケーキを たべてみた。すごく おいしかった！」
- A [consistency] → きいてね。ハルくん「きのうは なに したの？」 リコちゃん「ライブで おどったよ。それから ちずを しらべたの。」 ハルくん「ぼくは そうげんで パンケーキを たべてみた。すごく おいしかった！」
    'studied the map' = looked closely at it; conversation.lines[1].ja says ちずを しらべたの. べんきょう sounds like schoolwork.

## L452 teacher.segments[10].subtitleJa  votes=1
before: あなたの ばん。cried、tried、carried、studied。リコちゃんは ちずを べんきょうして、ビリモは にもつを はこんだ。いそがしい チーム！
- A [consistency] → あなたの ばん。cried、tried、carried、studied。リコちゃんは ちずを しらべて、ビリモは にもつを はこんだ。いそがしい チーム！
    Same as the dialog: ちずを しらべた.

## L452 quiz-template  votes=1
before: 解説: cry → cried。cry は「子音＋y」で おわるので、y を i に かえて ed を つけるよ。
- A [quiz] → 解説: cry → cried。cry は y の まえが a・i・u・e・o で ない ので、y を i に かえて ed を つけるよ。
    The -ed template still uses 子音, which was removed from the ing/y explanations; 3rd graders don't know the term.

## L452 teacher.segments[1].say  votes=1
before: Today's goal. Ask and answer about yesterday. What did you do yesterday? I played soccer with my friends. きのう の ことは ed! Play becomes played.
- C [tts] → Today's goal. Ask and answer about yesterday. What did you do yesterday? I played soccer with my friends. きのう の ことは E D! Play becomes played.
    'ed' after Japanese is likely voiced as the name 'Ed'; use 'E D' like the other say lines.

## L453 phonics.tipJa  votes=1
before: みじかい 母音＋子音 1つで おわる ことばは、さいごの もじを 2つに して ed: stop → stopped、clap → clapped、hop → hopped、drop → dropped。
- A [level] → みじかい おと＋もじ 1つで おわる ことばは、さいごの もじを 2つに して ed: stop → stopped、clap → clapped、hop → hopped、drop → dropped。
    母音/子音 are too technical for 3rd graders (world 15 changed them to みじかい おと＋もじ 1つ).

## L453 teacher.segments[9].subtitleJa  votes=1
before: おとの じかん！ みじかい 母音と 子音 1つで おわる ことば？ さいごの もじを 2つに して ed。stop → stopped、clap → clapped、hop → hopped、drop → dropped。おわりは みじかい「ト」。
- A [level] → おとの じかん！ みじかい おとと もじ 1つで おわる ことば？ さいごの もじを 2つに して ed。stop → stopped、clap → clapped、hop → hopped、drop → dropped。おわりは みじかい「ト」。
    母音/子音 are too technical for 3rd graders; same wording as world 15.

## L453 quiz-template  votes=1
before: 解説: clap → clapped。clap は「みじかい 母音＋子音 1つ」で おわるので、さいごの p を 2つに して ed を つけるよ。
- A [quiz] → 解説: clap → clapped。clap は「みじかい おと＋もじ 1つ」で おわるので、さいごの p を 2つに して ed を つけるよ。
    The -ed doubling template still uses 母音/子音 (removed from the ing template).

## L453 conversation.rolePlay.turns[3].partner.en  votes=1
before: Oops! I dropped my flashlight! OK, I got it. Can you hold it?
- B [consistency] → Oops! Haru dropped his flashlight! Can you hold mine?
    In the dialog and segment 7 it is Haru who drops the flashlight; the role-play partner (Riko) copies his line as her own

## L453 conversation.rolePlay.turns[3].partner.ja  votes=1
before: あっ！ かいちゅうでんとうを おとしちゃった！ よし、ひろった。もって くれる？
- B [consistency] → あっ！ ハルが かいちゅうでんとうを おとしちゃった！ わたしのを もって くれる？
    Match the en fix: Haru, not Riko, dropped the flashlight

## L453 teacher.segments[1].say  votes=1
before: Today's goal. Say two past actions with and. We stopped and looked at the wall. ed が ふたつ! Stopped and looked.
- C [tts] → Today's goal. Say two past actions with and. We stopped and looked at the wall. E D が ふたつ! Stopped and looked.
    'ed が' will likely be read as 'エドが'; spell as 'E D'.

## L453 teacher.segments[10].say  votes=1
before: Your turn. Stopped. Clapped. Hopped. Dropped. Two Ps every time. Easy!
- C [tts] → Your turn. Stopped. Clapped. Hopped. Dropped. Two P's every time. Easy!
    'Ps' may be voiced as 'pss' or 'P S'; "P's" is the standard US form for plural letters and reads reliably.

## L453 teacher.segments[18].say  votes=1
before: Quiz time! Haru blank his flashlight. A, droped. Or B, dropped. Which spelling? Think!
- C [tts] → Quiz time! Haru, blank, his flashlight. A, dropped with one P. Or B, dropped with two P's. Which spelling? Think!
    TTS will either say 'droped' like 'dropped' (no audible difference) or as 'drope-d' (wrong model sound); naming the letters makes the spelling choice audible. Add pauses around 'blank'. subtitleEn should follow.

## L454 teacher.segments[17].subtitleEn  votes=1
before: Your turn! Did you hear a noise today? Give your own answer. Yes, I did. / No, I didn't.
- A [en] → Your turn! Did you hear a noise today? Give your own answer. Yes, I did. Or no, I didn't.
    subtitleEn should match what Ms. Emma says ('Or no, I didn't.').

## L455 school.testPoints  votes=1
before: すぎた かたちの 文を 2〜3 つ ならべて 日記が かける | ed の つけかた 4つ（そのまま・d だけ・重ねる・y を i に）の ふりかえり
- A [level] → すぎた かたちの 文を 2〜3 つ ならべて 日記の ように いえる | ed の つけかた 4つ（そのまま・d だけ・かさねる・y を i に）の ふりかえり
    3rd graders do not write sentences; the goal is saying diary lines. 重 is grade 3.

## L455 conversation.rolePlay.turns[5].partner.en  votes=1
before: Let's write one more line! What did you do at the end?
- B [level] → Let's add one more line! What did you do at the end?
    Avoid a writing prompt to the child; the child only says the line

## L455 conversation.rolePlay.turns[5].partner.ja  votes=1
before: もう 1ぎょう かこう！ さいごに なにを した？
- B [level] → もう 1ぎょう ふやそう！ さいごに なにを した？
    Match the en fix (no writing task)

## L455 quiz-template  votes=1
before: 解説: walk → walked。walk は そのまま ed を つけるよ。おとは ちいさく「ト」「ド」「イド」でも、つづりは いつも ed。
- B [quiz] → 解説: walk → walked。walk は そのまま ed を つけるよ。おとは「ト」「ド」「イド」と かわっても、つづりは いつも ed。
    おとは ちいさく…でも is unclear Japanese; say the sound changes but the spelling stays ed

## L455 teacher.segments[18].say  votes=1
before: Quiz time! It was dark, but we blank scared. A, wasn't. Or B, weren't. Think!
- C [tts] → Quiz time! It was dark, but we, blank, scared. A, wasn't. Or B, weren't. Think!
    Without pauses 'we blank scared' sounds like a sentence; L464 already uses commas around 'blank'. subtitleEn should follow.

## L456 conversation.rolePlay.turns[1].partner.en  votes=1
before: And I drank hot milk. What did you drink?
- B [consistency] → And Haru drank hot milk. What did you drink?
    In the dialog it is Haru who drank hot milk; the partner Riko claims his line

## L456 conversation.rolePlay.turns[1].partner.ja  votes=1
before: それに わたしは あたたかい ミルクを のんだの。きみは なにを のんだ？
- B [consistency] → それに ハルは あたたかい ミルクを のんだの。きみは なにを のんだ？
    Match the en fix

## L456 conversation.rolePlay.turns[4].answers[1].ja  votes=1
before: ほしが よかった。
- B [ja] → ほしが きれい だった。
    ほしが よかった is unnatural; a child would say ほしが きれい だった (reply talks about many stars)

## L456 teacher.segments[10].say  votes=1
before: Your turn. Sang. Swam. Drank. Rang. Never singed or swimmed. Ha ha, that's silly!
- C [tts] → Your turn. Sang. Swam. Drank. Rang. We never add E D to sing or swim. Ha ha, that would be silly!
    'singed' is a real word that TTS reads as /sɪndʒd/ (burned), not 'sing-ed', so the joke is lost and a wrong sound is modeled. subtitleEn should follow.

## L456 teacher.segments[18].say  votes=1
before: Quiz time! Haru blank the old bell. A, ringed. Or B, rang. Which one? Think!
- C [tts] → Quiz time! Haru, blank, the old bell. A, ringed. Or B, rang. Which one? Think!
    Add pauses around 'blank' so it is not heard as a verb (as in L464). subtitleEn should follow.

## L457 teacherScript  votes=1
before: Hello, everyone! Look, there's an old mailbox near the ruins. And it still works! Last night, Riko wrote a letter. Today's sentence is: I wrote a letter to my grandma. Say it with me. I wrote a letter to my grandma. Great! Wrote is the past form of write. It's a special one, with no ed. A letter starts with Dear. Dear Grandma. And it often ends with Love, and your name. てがみの はじめは Dear ～, だよ。 Now, phonics. Begin, began. Give, gave. Sink, sank. Drink, drank. The i changes to a again. Here's a tip. On an envelope, we write an address. But on the internet or in a chat, never share your address. That's a safety rule. OK, who will you write to? Let's write a short letter!
- B [level] → Hello, everyone! Look, there's an old mailbox near the ruins. And it still works! Last night, Riko wrote a letter. Today's sentence is: I wrote a letter to my grandma. Say it with me. I wrote a letter to my grandma. Great! Wrote is the past form of write. It's a special one, with no ed. A letter starts with Dear. Dear Grandma. And it often ends with Love, and your name. てがみの はじめは Dear ～, だよ。 Now, phonics. Begin, began. Give, gave. Sink, sank. Drink, drank. The i changes to a again. Here's a tip. On an envelope, we write an address. But on the internet or in a chat, never share your address. That's a safety rule. OK, who will you write to? Let's talk about our letters!
    Ends with a letter-writing task; the lesson only has the child say I wrote a letter to ～

## L457 teacher.segments[18].say  votes=1
before: Quiz time! Yesterday I blank a letter to Birimo. A, writed. Or B, wrote. Think!
- C [tts] → Quiz time! Yesterday I, blank, a letter to Birimo. A, writed. Or B, wrote. Think!
    Add pauses around 'blank' (L464 style). subtitleEn should follow.

## L458 teacher.segments[6].say  votes=1
before: Let's listen. I read the door. I have many words, but I can't talk. You open me, but I'm not a door. What am I? Haru says, Hmm. A box? Riko says, Hmm. I don't know the answer.
- A [en] → Let's listen. I read the riddle on the door. I have many words, but I can't talk. You open me, but I'm not a door. What am I? Haru says, Hmm. A box? Riko says, Hmm. I don't know the answer.
    'I read the door' sounds odd to a US listener; we read the riddle on the door.

## L458 teacher.segments[6].subtitleEn  votes=1
before: Let's listen. I read the door. I have many words, but I can't talk. You open me, but I'm not a door. What am I? Haru says, Hmm. A box? Riko says, Hmm. I don't know the answer.
- A [en] → Let's listen. I read the riddle on the door. I have many words, but I can't talk. You open me, but I'm not a door. What am I? Haru says, Hmm. A box? Riko says, Hmm. I don't know the answer.
    Sibling of say.

## L458 teacher.segments[7].say  votes=1
before: Birimo shouts, I know! It's a book! Rumble, rumble. Kiko says, Look, the door is opening! Birimo knew the answer! Haru asks, How did you know? I read a lot of books!
- C [tts] → Birimo shouts, I know! It's a book! Rumble, rumble. Kiko says, Look, the door is opening! Birimo knew the answer! Haru asks, How did you know? Birimo says, I read a lot of books!
    No speaker for the last line; heard aloud it sounds like Haru (or Ms. Emma) reads a lot of books. subtitleEn should follow.

## L458 teacher.segments[9].say  votes=1
before: Sound time! The I changes to A again. Swim, swam. Ring, rang. Sing, sang. Begin, began. We never say swimmed or singed!
- C [tts] → Sound time! The I changes to A again. Swim, swam. Ring, rang. Sing, sang. Begin, began. We never add E D to swim or sing!
    TTS reads 'singed' as the real word /sɪndʒd/, not 'sing-ed'. subtitleEn should follow.

## L459 conversation.rolePlay.turns[1].answers[1].reply.en  votes=1
before: Oh no! Rainy days are boring.
- A [kid] → Oh no! I hope it's sunny next time!
    A warm US teacher/partner wouldn't agree that rainy days are boring; respond with a hopeful line.

## L459 conversation.rolePlay.turns[1].answers[1].reply.ja  votes=1
before: あらら！ あめの ひは たいくつ だよね。
- A [kid] → あらら！ つぎは はれると いいね！
    Sibling of reply.en.

## L459 conversation.lines[2].ja  votes=1
before: かぞくと うみべに いったの。うみで およいだわ。
- B [consistency] → かぞくと うみべに いったの。うみで およいだの。
    Ms. Emma is playing a child (Sana); adult わ breaks the child voice and segment 6 already says およいだの

## L459 conversation.lines[4].ja  votes=1
before: ええ、はれて あつかったわ。みずを たくさん のんだの。
- B [consistency] → うん、はれて あつかったよ。みずを たくさん のんだの。
    Sana is a child; ええ…わ is adult speech. Segment 7 already uses うん

## L459 teacher.segments[18].say  votes=1
before: Quiz time! Kiko blank to the aquarium. A, goed. Or B, went. Think!
- C [tts] → Quiz time! Kiko, blank, to the aquarium. A, goed. Or B, went. Think!
    Add pauses around 'blank' (L464 style). subtitleEn should follow.

## L460 teacher.segments[6].say  votes=1
before: Let's listen. Haru says, Last weekend, I went to the river. I caught a fish! Riko asks, Really? What did you do there? I fished with Ms. Emma. Then we stopped and ate lunch.
- C [tts] → Let's listen. Haru says, Last weekend, I went to the river. I caught a fish! Riko asks, Really? What did you do there? Haru says, I fished with Ms. Emma. Then we stopped and ate lunch.
    Without a speaker tag, Ms. Emma's own voice says 'I fished with Ms. Emma', which sounds confusing. subtitleEn should follow.

## L462 teacher.segments[7].say  votes=1
before: Then Birimo laughs. Ha ha! It's just a sheet. It's drying in the wind. Phew! I thought it was a ghost! Were you scared, Kiko? Yes, I was! But now I'm laughing.
- C [tts] → Then Birimo laughs. Ha ha! It's just a sheet. It's drying in the wind. Haru says, Phew! I thought it was a ghost! I ask, Were you scared, Kiko? Kiko says, Yes, I was! But now I'm laughing.
    Three speakers run together in one voice; the target line 'I thought it was a ghost' sounds like Birimo's. Other segments tag speakers. subtitleEn/subtitleJa should follow.

## L464 teacher.segments[19].say  votes=1
before: It's B! Stairs is more than one, so weren't. You climbed that one easily!
- A [en] → It's B! Stairs means more than one, so weren't. You climbed that one easily!
    'Stairs is more than one' sounds like a grammar slip in a lesson about was/were; 'means' avoids it (matches seg 18 'stairs means many steps').

## L464 teacher.segments[19].subtitleEn  votes=1
before: It's B! Stairs is more than one, so weren't. You climbed that one easily!
- A [en] → It's B! Stairs means more than one, so weren't. You climbed that one easily!
    Sibling of say.

## L464 conversation.rolePlay.turns[1].answers[0].en  votes=1
before: Yes, I was. No, I wasn't.
- B [level] → Yes, I was tired. But I wasn't scared.
    Two bare contradictory short answers in a row are confusing for a child; name which question each answers (keeps was/wasn't)

## L464 conversation.rolePlay.turns[1].answers[0].ja  votes=1
before: うん、つかれた。ううん、こわく なかった。
- B [level] → うん、つかれた。でも こわく なかった。
    Match the en fix

## L464 teacher.segments[9].say  votes=1
before: Sound time! E W again, oo. Fly, flew. Draw, drew. Throw, threw. Grow, grew. ew は ウー! Not flied, not drawed.
- C [tts] → Sound time! E W again, oo. Fly, flew. Draw, drew. Throw, threw. Grow, grew. E W は ウー! Not flied, not drawed.
    Lowercase 'ew' may be voiced as the interjection 'Ew!' (yuck); spell the letters as earlier in the same line.

## L467 teacher.segments[9].say  votes=1
before: Sound time! A U G H T and O U G H T sound the same. Aw-t. Catch, caught. Teach, taught. Buy, bought. Think, thought.
- C [tts] → Sound time! A U G H T and O U G H T sound the same. Ought. Catch, caught. Teach, taught. Buy, bought. Think, thought.
    TTS will misread the made-up spelling 'Aw-t' (e.g. 'aw tee'); 'Ought' gives the right /ɔːt/ sound.

## L467 teacher.segments[9].subtitleEn  votes=1
before: Sound time! A U G H T and O U G H T sound the same. Aw-t. Catch, caught. Teach, taught. Buy, bought. Think, thought.
- C [tts] → Sound time! A U G H T and O U G H T sound the same. Ought. Catch, caught. Teach, taught. Buy, bought. Think, thought.
    Keep the subtitle the same as the fixed say.

## L468 teacher.segments[9].say  votes=1
before: Sound time! Ought and aught, both say aw-t. Bring, brought. Fight, fought. Catch, caught. Teach, taught. Look at the spelling!
- C [tts] → Sound time! Ought and aught sound the same. Bring, brought. Fight, fought. Catch, caught. Teach, taught. Look at the spelling!
    'aw-t' is not a word, so TTS will misread it; just say they sound the same.

## L468 teacher.segments[9].subtitleEn  votes=1
before: Sound time! Ought and aught, both say aw-t. Bring, brought. Fight, fought. Catch, caught. Teach, taught. Look at the spelling!
- C [tts] → Sound time! Ought and aught sound the same. Bring, brought. Fight, fought. Catch, caught. Teach, taught. Look at the spelling!
    Keep the subtitle the same as the fixed say.

## L468 teacher.segments[8].say  votes=1
before: Here's the point. Finally is the last step. Then wrap it up with The end! not anymore は もう ～ ない. Before, lonely. Now, not lonely anymore!
- C [tts] → Here's the point. Finally is the last step. Then wrap it up with The end! not anymore は、もう ない. Before, lonely. Now, not lonely anymore!
    The '～' symbol in voiced text can be read aloud (e.g. as 'kara' or 'nami') or make an odd pause.

## L469 teacher.segments[9].say  votes=1
before: Sound time! Super fast round. Ought and aught, aw-t. Thought. Caught. Bought. Taught. Faster! Thought, caught, bought, taught!
- C [tts] → Sound time! Super fast round. Ought and aught, same sound. Thought. Caught. Bought. Taught. Faster! Thought, caught, bought, taught!
    TTS will misread the made-up spelling 'aw-t'.

## L469 teacher.segments[9].subtitleEn  votes=1
before: Sound time! Super fast round. Ought and aught, aw-t. Thought. Caught. Bought. Taught. Faster! Thought, caught, bought, taught!
- C [tts] → Sound time! Super fast round. Ought and aught, same sound. Thought. Caught. Bought. Taught. Faster! Thought, caught, bought, taught!
    Keep the subtitle the same as the fixed say.

## L470 teacher.segments[6].subtitleJa  votes=1
before: きいてね。キコちゃん「わたし！ むかしむかし、とうに ちいさな ドラゴンが すんでいました。」 ハルくん「おっ、ドラゴン！ どう なったの？」「まず、かわへ とんでいったの。それから さかなに あったの。そのあと、1日じゅう あそんだの。」
- A [consistency] → きいてね。キコちゃん「わたし！ むかしむかし、とうに ちいさな ドラゴンが すんでいました。」 ハルくん「おっ、ドラゴン！ どう なったの？」 キコちゃん「まず、かわへ とんでいったの。それから さかなに あったの。そのあと、1日じゅう あそんだの。」
    Speaker missing for Kiko's line; reads as Haru's.

## L470 teacher.segments[7].subtitleJa  votes=1
before: リコちゃん「ドラゴンは どんな きもち だった？」「しあわせ だった。さいごに、ふたりは なかよしに なりました。おしまい！」 ビリモが はくしゅ「いい おはなし、キコ！ つぎは ぼくの ばん！」
- A [consistency] → リコちゃん「ドラゴンは どんな きもち だった？」 キコちゃん「しあわせ だった。さいごに、ふたりは なかよしに なりました。おしまい！」 ビリモが はくしゅ「いい おはなし、キコ！ つぎは ぼくの ばん！」
    Speaker missing for Kiko's answer.

## L470 teacher.segments[9].say  votes=1
before: Sound review! Four past words, three sounds. Thought, caught. Aw-t. Rode, oh. Knew, oo.
- C [tts] → Sound review! Four past words, three sounds. Thought, caught. Ought. Rode, oh. Knew, ooh.
    TTS misreads 'Aw-t', and may say 'oo' as letters ('oh oh'); 'Ought' and 'ooh' give the right sounds.

## L470 teacher.segments[9].subtitleEn  votes=1
before: Sound review! Four past words, three sounds. Thought, caught. Aw-t. Rode, oh. Knew, oo.
- C [tts] → Sound review! Four past words, three sounds. Thought, caught. Ought. Rode, oh. Knew, ooh.
    Keep the subtitle the same as the fixed say.

## L471 teacher.segments[9].say  votes=1
before: Sound time! E D has three sounds. Played, enjoyed. A soft d. Jumped. A tiny t. Wanted. Id, with one extra beat.
- C [tts] → Sound time! E D has three sounds. Played, enjoyed. A soft d. Jumped. A tiny t. Wanted. An id sound, with one extra beat.
    A capitalized 'Id' on its own is likely to be read as 'I.D.' by TTS.

## L474 conversation.lines[4].ja  votes=1
before: わたしの いちばんの 日は がっこうの げき。たくさん れんしゅうが ひつよう だったけど、やりとげたよ。
- B [ja] → わたしの いちばんの 日は がっこうの げき。たくさん れんしゅう しなきゃ いけなかったけど、ちゃんと できたよ。
    れんしゅうが ひつよう だった is translationese; a child would say れんしゅう しなきゃ いけなかった.

## L475 quiz-template  votes=1
before: worry → worried。worry は「子音＋y」で おわるので、y を i に かえて ed を つけるよ。 / nod → nodded。nod は「みじかい 母音＋子音 1つ」で おわるので、さいごの d を 2つに して ed を つけるよ。
- B [quiz] → worry → worried。y の まえが a・i・u・e・o では ないので、y を i に かえて ed を つけるよ。 / nod → nodded。nod は みじかい おとの 3もじの ことばなので、さいごの d を 2つに して ed を つけるよ。
    子音・母音 are grammar terms an 8-year-old doesn't know (also in L477/L478 解説); W11-15 解説 already dropped them.

## L476 teacher.segments[18].say  votes=1
before: Quiz time! The lid asks, What's the past of buy? A, buyed. Or B, bought. Think!
- A [en] → Quiz time! The lid asks, What's the past form of buy? A, buyed. Or B, bought. Think!
    'the past of buy' is clipped; Ms. Emma says 'past form' everywhere else.

## L476 teacher.segments[18].subtitleEn  votes=1
before: Quiz time! The lid asks, What's the past of buy? A, buyed. Or B, bought. Think!
- A [en] → Quiz time! The lid asks, What's the past form of buy? A, buyed. Or B, bought. Think!
    Match the say fix.

## L476 teacher.segments[9].say  votes=1
before: Sound time! Bought. O U G H T says ought. Sang has a big open A. Knew. The K is quiet, and E W says oo. Wrote. O and a quiet E say oh.
- C [tts] → Sound time! Bought. O U G H T says ought. Sang has a big open A. Knew. The K is quiet, and E W says ooh. Wrote. O and a quiet E say oh.
    TTS may read 'oo' as letters or as 'oh'; 'ooh' gives the /uː/ sound.

## L476 teacher.segments[9].subtitleEn  votes=1
before: Sound time! Bought. O U G H T says ought. Sang has a big open A. Knew. The K is quiet, and E W says oo. Wrote. O and a quiet E say oh.
- C [tts] → Sound time! Bought. O U G H T says ought. Sang has a big open A. Knew. The K is quiet, and E W says ooh. Wrote. O and a quiet E say oh.
    Keep the subtitle the same as the fixed say.

## L477 conversation.lines[4].en  votes=1
before: It flew into a tree, and Kiko cried. Then a tall man hurried over and caught it.
- A [consistency] → It flew into a tree, and Kiko cried. Then it fell, and a tall man hurried over and caught it.
    The hat is stuck in a tree, then is 'caught'; a step is missing (role-play says he 'got it down'). If changed, update teacher.segments[7] say/subtitles to match.

## L478 quiz-template  votes=1
before: visit → visited。visit は そのまま ed を つけるよ。おとは ちいさく「ト」「ド」「イド」でも、つづりは いつも ed。
- A [quiz] → visit → visited。visit は そのまま ed を つけるよ。visited の おとは「イド」。おとが「ト」「ド」「イド」の どれでも、つづりは いつも ed。
    ちいさく only fits ト and the line never says visited ends in イド; confusing for the child.

## L480 teacher.segments[18].say  votes=1
before: Quiz time! What's the past of fly? A, flied. Or B, flew. Think!
- A [en] → Quiz time! What's the past form of fly? A, flied. Or B, flew. Think!
    'the past of fly' is clipped; Ms. Emma says 'past form' elsewhere.

## L480 teacher.segments[18].subtitleEn  votes=1
before: Quiz time! What's the past of fly? A, flied. Or B, flew. Think!
- A [en] → Quiz time! What's the past form of fly? A, flied. Or B, flew. Think!
    Match the say fix.
