# world 07: 指摘 235（欄 181・2人 いじょう 42・objective 79）

## L181 teacherScript  votes=3 OBJ
before: ワールド7「ひかりの島」へ ようこそ！ここからは 小5の テーマ。まずは じこしょうかい。「My name is ～.」で なまえを いおう。あいてには「Nice to meet you.」
- A* [ja] → ワールド7「ひかりのしま」へ ようこそ！ここからは 小5の テーマ。まずは じこしょうかい。「My name is ～.」で なまえを いおう。あいてには「Nice to meet you.」
    Kanji 島 in teacherScript; use hiragana as in recap.
- B* [objective] → ワールド7「ひかりの しま」へ ようこそ！ここからは あたらしい テーマ。まずは じこしょうかい。「My name is ～.」で なまえを いおう。あいてには「Nice to meet you.」
    Kanji 島 (and the 小5 grade label) in teacherScript; keep it kanji-free
- C* [ja] → ワールド7「ひかりの しま」へ ようこそ！ここからは 小5の テーマ。まずは じこしょうかい。「My name is ～.」で なまえを いおう。あいてには「Nice to meet you.」
    Kanji 島 in teacherScript, which must be kanji-free. The lesson's other fields use ひかりの しま.

## L185 teacherScript  votes=3 OBJ
before: まとめの 日！ なまえカードを つかって じこしょうかい。「My name is Kiko. I like cats.」 つづりも きいてみよう。
- A* [ja] → まとめの ひ！ なまえカードを つかって じこしょうかい。「My name is Kiko. I like cats.」 つづりも きいてみよう。
    Kanji 日 in teacherScript.
- B* [objective] → まとめの ひ！ なまえカードを つかって じこしょうかい。「My name is Kiko. I like cats.」 つづりも きいてみよう。
    Kanji 日 in teacherScript
- C* [ja] → まとめの ひ！ なまえカードを つかって じこしょうかい。「My name is Kiko. I like cats.」 つづりも きいてみよう。
    Kanji 日 in teacherScript, which must be kanji-free.

## L185 teacher.segments[0].say  votes=2 OBJ
before: Hello, beach friends! Listen. Splash, splash! The waves are singing. きょうは はまべで まとめの 日。 Let's swap name cards!
- A* [ja] → Hello, beach friends! Listen. Splash, splash! The waves are singing. きょうは はまべで まとめの ひ。 Let's swap name cards!
    Kanji 日 in voiced say (subtitle already uses ひ); TTS may read it as にち.
- C* [tts] → Hello, beach friends! Listen. Splash, splash! The waves are singing. きょうは はまべで まとめの ひ。 Let's swap name cards!
    Kanji 日 in voiced text: TTS may read it as にち. The subtitle already has まとめの ひ.

## L187 teacher.segments[17].say  votes=2 OBJ
before: Your turn! My birthday is... ほんとうの 日でなくても いいよ。 すきな 日で いってね。
- A* [ja] → Your turn! My birthday is... ほんとうの ひでなくても いいよ。 すきな ひで いってね。
    Kanji 日 in voiced say (subtitle uses ひ).
- C* [tts] → Your turn! My birthday is... ほんとうの ひで なくても いいよ。 すきな ひで いってね。
    Kanji 日 in voiced text (TTS may say にち). The subtitle uses ひ.

## L188 teacherScript  votes=3 OBJ
before: ひづけの いいかた！ 1日は first、2日は second、3日は third。4日からは fourth、fifth のように th が つくよ。
- A* [ja] → ひづけの いいかた！ ついたちは first、ふつかは second、みっかは third。よっかからは fourth、fifth のように th が つくよ。
    Kanji 日 (1日/2日/3日/4日) in teacherScript.
- B* [objective] → ひづけの いいかた！ ついたちは first、ふつかは second、みっかは third。よっかからは fourth、fifth のように th が つくよ。
    Kanji 日 in teacherScript
- C* [ja] → ひづけの いいかた！ ついたちは first、ふつかは second、みっかは third。よっかからは fourth、fifth のように th が つくよ。
    Kanji 日 four times in teacherScript, which must be kanji-free.

## L188 teacher.segments[8].say  votes=2 OBJ
before: Here's the trick. First, second, and third are special words. From four, just add th. Fourth, fifth. 4からは th を つけるよ。
- A* [objective] → Here's the trick. First, second, and third are special words. From four, they end in th. Fourth, fifth. 4からは おわりが th に なるよ。
    'Just add th' is wrong for fifth (five -> fifth, not fiveth); say they end in th.
- B* [objective] → Here's the trick. First, second, and third are special words. From four, they end with th. Fourth, fifth. 4からは th を つけるよ。
    "just add th" is wrong for fifth (five becomes fifth, not fiveth); "they end with th" is true

## L188 teacher.segments[8].subtitleJa  votes=2 OBJ
before: コツ：first、second、third は とくべつな ことば。4からは th を つけるだけ。fourth、fifth。4からは th を つけるよ。
- A* [objective] → コツ：first、second、third は とくべつな ことば。4からは おわりが th に なるよ。fourth、fifth。
    Same fix as say: fifth is not five + th.
- B* [objective] → コツ：first、second、third は とくべつな ことば。4からは おわりが th に なる。fourth、fifth。4からは th を つけるよ。
    Match the say fix; fifth is not five + th

## L188 teacher.segments[8].subtitleEn  votes=2 OBJ
before: Here's the trick. First, second, and third are special words. From four, just add th. Fourth, fifth.
- A* [objective] → Here's the trick. First, second, and third are special words. From four, they end in th. Fourth, fifth.
    Same fix as say.
- B* [objective] → Here's the trick. First, second, and third are special words. From four, they end with th. Fourth, fifth.
    Match the say fix

## L188 teacher.segments[17].say  votes=2 OBJ
before: Your turn! My birthday is, the month, then the date. ほんとうの 日でなくても いいよ。
- A* [ja] → Your turn! My birthday is, the month, then the date. ほんとうの ひでなくても いいよ。
    Kanji 日 in voiced say.
- C* [tts] → Your turn! My birthday is, the month, then the date. ほんとうの ひで なくても いいよ。
    Kanji 日 in voiced text.

## L190 teacher.segments[6].say  votes=2 OBJ
before: I'll go first. Let's make a birthday calendar! My birthday is October 10th. Riko asks, When is your birthday, Haru? My birthday is May 5th. It's Children's Day! こどもの日 だね。
- A* [ja] → I'll go first. Let's make a birthday calendar! My birthday is October 10th. Riko asks, When is your birthday, Haru? My birthday is May 5th. It's Children's Day! こどもの ひ だね。
    Kanji 日 in voiced say.
- C* [tts] → I'll go first. Let's make a birthday calendar! My birthday is October 10th. Riko asks, When is your birthday, Haru? My birthday is May 5th. It's Children's Day! こどもの ひ だね。
    Kanji 日 in voiced text: TTS may say こどものにち. The subtitle has こどもの ひ.

## L190 teacher.segments[17].say  votes=2 OBJ
before: Your turn! My birthday is... ほんとうの 日でなくても いいよ。
- A* [ja] → Your turn! My birthday is... ほんとうの ひでなくても いいよ。
    Kanji 日 in voiced say.
- C* [tts] → Your turn! My birthday is... ほんとうの ひで なくても いいよ。
    Kanji 日 in voiced text.

## L191 conversation.rolePlay.turns[1].answers[0].reply.en  votes=2 OBJ
before: I like science! I like sea animals!
- A* [consistency] → I like math and English!
    Partner is Kiko, but this reply is Riko's line (science, sea animals). Kiko likes math and English in this lesson.
- B* [consistency] → I like math and English! Numbers are fun!
    The partner is Kiko, but this is Riko's line from the dialog (science, sea animals); in the dialog Kiko says "I like math and English!"

## L191 conversation.rolePlay.turns[1].answers[0].reply.ja  votes=2 OBJ
before: りかが すき！ うみの いきものが すき！
- A* [consistency] → さんすうと えいごが すき！
    Match en fix.
- B* [consistency] → さんすうと えいごが すき！ かずって たのしい！
    Match the en fix (Kiko likes math and English)

## L193 teacherScript  votes=3 OBJ
before: 1日の じかんわりを いってみよう。「I have math and art on Wednesday.」 きくときは「Do you have music on Thursday?」
- A* [ja] → 1にちの じかんわりを いってみよう。「I have math and art on Wednesday.」 きくときは「Do you have music on Thursday?」
    Kanji 日 in teacherScript.
- B* [objective] → 1にちの じかんわりを いってみよう。「I have math and art on Wednesday.」 きくときは「Do you have music on Thursday?」
    Kanji 日 in teacherScript
- C* [ja] → 1にちの じかんわりを いってみよう。「I have math and art on Wednesday.」 きくときは「Do you have music on Thursday?」
    Kanji 日 in teacherScript. school.topic uses 1にち.

## L202 teacher.segments[0].say  votes=3 OBJ
before: Good morning, everyone! Sniff, sniff. Mmm, can you smell that? Fresh bread! Let's visit the island bakery. 島の パンやさんへ いこう！ いい におい！
- A* [objective] → Good morning, everyone! Sniff, sniff. Mmm, can you smell that? Fresh bread! Let's visit the island bakery. しまの パンやさんへ いこう！ いい におい！
    Kanji 島 in voiced Japanese. subtitleJa already uses しまの.
- B* [objective] → Good morning, everyone! Sniff, sniff. Mmm, can you smell that? Fresh bread! Let's visit the island bakery. しまの パンやさんへ いこう！ いい におい！
    Kanji 島 in say; subtitle already uses しま.
- C* [objective] → Good morning, everyone! Sniff, sniff. Mmm, can you smell that? Fresh bread! Let's visit the island bakery. しまの パンやさんへ いこう！ いい におい！
    Kanji 島 in say (subtitle already has しまの); also risks しま/とう reading.

## L205 conversation.rolePlay.turns[3].answers[1].reply.en  votes=2 OBJ
before: Yes! Great writing!
- A* [objective] → Yes! I'll write that down!
    The child only spoke, so 'Great writing!' doesn't fit the answer. Haru is the one writing the newspaper (compare turns[2] 'I'll write it down.').
- B* [objective] → Yes! I'll write that down!
    The child spoke, not wrote; 'Great writing' does not fit. Haru is the one writing the newspaper.

## L205 conversation.rolePlay.turns[3].answers[1].reply.ja  votes=2 OBJ
before: そう！ じょうずに かけたね！
- A* [objective] → そう！ かいて おくね！
    Matches the fixed EN. The child spoke and did not write anything.
- B* [objective] → そう！ かいて おくね！
    Same as en.

## L206 teacherScript  votes=3 OBJ
before: 小5前半の まとめが はじまるよ！ じこしょうかい スピーチを つくろう。なまえ → たんじょうび → すきな もの → できる こと。
- A* [objective] → ワールド7の まとめが はじまるよ！ じこしょうかい スピーチを つくろう。なまえ → たんじょうび → すきな もの → できる こと。
    Kanji (前半), and it calls this a grade-5 review, which is wrong for our 2nd-grade child. teacherScript must be kanji-free.
- B* [objective] → ワールド7の まとめが はじまるよ！ じこしょうかい スピーチを つくろう。なまえ → たんじょうび → すきな もの → できる こと。
    Kanji (前半) in teacherScript, and it frames the child's level as 5th grade.
- C* [objective] → ここから まとめが はじまるよ！ じこしょうかい スピーチを つくろう。なまえ → たんじょうび → すきな もの → できる こと。
    Kanji 前半 in teacherScript, and '小5' wrongly frames this as 5th-grade work for a 1st grader.

## L206 teacher.segments[17].say  votes=3 OBJ
before: Your turn! Make your own speech. My name is... My birthday is... I can... ニックネームでも、ごっこの 日でも いいよ。
- A* [objective] → Your turn! Make your own speech. My name is... My birthday is... I can... ニックネームでも、ごっこの ひでも いいよ。
    Kanji 日 in voiced Japanese. subtitleJa uses ひ.
- B* [objective] → Your turn! Make your own speech. My name is... My birthday is... I can... ニックネームでも、ごっこの ひでも いいよ。
    Kanji 日 in say; subtitle uses ひ.
- C* [objective] → Your turn! Make your own speech. My name is... My birthday is... I can... ニックネームでも、ごっこの ひでも いいよ。
    Kanji 日 in say (subtitle has ひ); TTS may also read it にち.

## L206 school.expressions[0].ja  votes=2 OBJ
before: わたしの なまえは リコ。たんじょうびは 6がつ 2にち。
- A* [ja] → わたしの なまえは リコ。たんじょうびは 6がつ ふつか。
    '2にち' spells the wrong reading; the 2nd is ふつか. Other lines already use native readings (4がつ ついたち, 11がつ みっか). Same fix in seg 14 subtitleJa and the quiz.
- B* [ja] → わたしの なまえは リコ。たんじょうびは 6がつ ふつか。
    Date reading: 2にち/5にち/8にち/10にち read as ににち/ごにち/はちにち/じゅうにち; correct Japanese is ふつか/いつか/ようか/とおか (other lines already use ついたち, みっか, とおか).

## L206 conversation.lines[1].ja  votes=2 OBJ
before: わたしは リコ。たんじょうびは 6がつ 2にち。おんがくが すき。ピアノが ひけるよ。
- A* [ja] → わたしは リコ。たんじょうびは 6がつ ふつか。おんがくが すき。ピアノが ひけるよ。
    The 2nd is read ふつか, not にち. Same fix in seg 6 subtitleJa.
- B* [ja] → わたしは リコ。たんじょうびは 6がつ ふつか。おんがくが すき。ピアノが ひけるよ。
    Date reading: 2にち/5にち/8にち/10にち read as ににち/ごにち/はちにち/じゅうにち; correct Japanese is ふつか/いつか/ようか/とおか (other lines already use ついたち, みっか, とおか).

## L206 conversation.lines[2].ja  votes=2 OBJ
before: ぼくは ハル。たんじょうびは 5がつ 5にち。はやく はしれる。きいてくれて ありがとう！
- A* [ja] → ぼくは ハル。たんじょうびは 5がつ いつか。はやく はしれる。きいてくれて ありがとう！
    The 5th is read いつか, not にち. Same fix in seg 7 subtitleJa.
- B* [ja] → ぼくは ハル。たんじょうびは 5がつ いつか。はやく はしれる。きいてくれて ありがとう！
    Date reading: 2にち/5にち/8にち/10にち read as ににち/ごにち/はちにち/じゅうにち; correct Japanese is ふつか/いつか/ようか/とおか (other lines already use ついたち, みっか, とおか).

## L207 quiz-template  votes=2 OBJ
before: [listen_choose] きこえた ことばの えを えらんでね → 🧪 / 🥁 / *🔬 / 🥈 ／ 解説: 「science」は「りか」だよ。もういちど きいてみよう！
- A [quiz] → [listen_choose] きこえた ことばの えを えらんでね → 🍎 / 🥁 / *🔬 / 🥈 ／ 解説: 「science」は「りか」だよ。もういちど きいてみよう！
    The 🧪 distractor (experiment) also reads as 'science', so the choices have two right-looking answers. When the answer is science, keep the experiment emoji out of the distractors.
- B* [quiz] → Do not put 🧪 (experiment) next to 🔬 as the science answer; both pictures mean science to a child.
    Two quiz choices can both be right / explanation misleads; template-level fix.

## L208 teacher.segments[0].say  votes=3 OBJ
before: Lights, camera, action! Welcome to the Island of Light quiz show! ひかりの島 クイズショーの はじまり だよ！
- A* [objective] → Lights, camera, action! Welcome to the Island of Light quiz show! ひかりのしま クイズショーの はじまり だよ！
    Kanji 島 in voiced Japanese. Elsewhere it is always ひかりのしま.
- B* [objective] → Lights, camera, action! Welcome to the Island of Light quiz show! ひかりのしま クイズショーの はじまり だよ！
    Kanji 島 in say.
- C* [objective] → Lights, camera, action! Welcome to the Island of Light quiz show! ひかりのしま クイズショーの はじまり だよ！
    Kanji 島 in say; TTS may read ひかりのとう.

## L208 school.expressions[2].ja  votes=2 OBJ
before: かのじょの たんじょうびは 10がつ 10にち。
- A* [ja] → かのじょの たんじょうびは 10がつ とおか。
    The 10th is read とおか. rolePlay turns[1] in this same lesson already says 10がつ とおか, so the lesson is inconsistent. Same fix in seg 1/7/16 subtitleJa and the quiz.
- B* [ja] → かのじょの たんじょうびは 10がつ とおか。
    Date reading: 2にち/5にち/8にち/10にち read as ににち/ごにち/はちにち/じゅうにち; correct Japanese is ふつか/いつか/ようか/とおか (other lines already use ついたち, みっか, とおか). rolePlay turns[1] already says とおか.

## L208 conversation.lines[2].ja  votes=2 OBJ
before: かのじょの たんじょうびは 10がつ 10にち。
- A* [ja] → かのじょの たんじょうびは 10がつ とおか。
    The 10th is read とおか, matching rolePlay turns[1].
- B* [ja] → かのじょの たんじょうびは 10がつ とおか。
    Date reading: 2にち/5にち/8にち/10にち read as ににち/ごにち/はちにち/じゅうにち; correct Japanese is ふつか/いつか/ようか/とおか (other lines already use ついたち, みっか, とおか). rolePlay turns[1] already says とおか.

## L209 conversation.lines[1].ja  votes=2 OBJ
before: わたしは キコ。たんじょうびは 12がつ 8にち…
- A* [ja] → わたしは キコ。たんじょうびは 12がつ ようか…
    The 8th is read ようか, not にち. Same fix in seg 6 subtitleJa.
- B* [ja] → わたしは キコ。たんじょうびは 12がつ ようか…
    Date reading: 2にち/5にち/8にち/10にち read as ににち/ごにち/はちにち/じゅうにち; correct Japanese is ふつか/いつか/ようか/とおか (other lines already use ついたち, みっか, とおか).

## L210 school.expressions[0].ja  votes=2 OBJ
before: こんにちは！ぼくの なまえは ハル。たんじょうびは 5がつ 5にち。
- A* [ja] → こんにちは！ぼくの なまえは ハル。たんじょうびは 5がつ いつか。
    The 5th is read いつか. Same fix in seg 14 subtitleJa and the quiz.
- B* [ja] → こんにちは！ぼくの なまえは ハル。たんじょうびは 5がつ いつか。
    Date reading: 2にち/5にち/8にち/10にち read as ににち/ごにち/はちにち/じゅうにち; correct Japanese is ふつか/いつか/ようか/とおか (other lines already use ついたち, みっか, とおか).

## L210 conversation.lines[1].ja  votes=2 OBJ
before: こんにちは！ぼくは ハル。エイチ・エイ・アール・ユー。たんじょうびは 5がつ 5にち。はやく はしれる。
- A* [ja] → こんにちは！ぼくは ハル。エイチ・エイ・アール・ユー。たんじょうびは 5がつ いつか。はやく はしれる。
    The 5th is read いつか. Same fix in seg 6 subtitleJa.
- B* [ja] → こんにちは！ぼくは ハル。エイチ・エイ・アール・ユー。たんじょうびは 5がつ いつか。はやく はしれる。
    Date reading: 2にち/5にち/8にち/10にち read as ににち/ごにち/はちにち/じゅうにち; correct Japanese is ふつか/いつか/ようか/とおか (other lines already use ついたち, みっか, とおか).

## L210 teacher.segments[0].say  votes=3 OBJ
before: Welcome, everyone! It's showtime! The last lesson of World 7! ひかりの島の とうだいで、さいごの はっぴょうかい だよ！
- A* [objective] → Welcome, everyone! It's showtime! The last lesson of World 7! ひかりのしまの とうだいで、さいごの はっぴょうかい だよ！
    Kanji 島 in voiced Japanese. subtitleJa uses ひかりのしま.
- B* [objective] → Welcome, everyone! It's showtime! The last lesson of World 7! ひかりのしまの とうだいで、さいごの はっぴょうかい だよ！
    Kanji 島 in say.
- C* [objective] → Welcome, everyone! It's showtime! The last lesson of World 7! ひかりのしまの とうだいで、さいごの はっぴょうかい だよ！
    Kanji 島 in say; TTS may misread it (subtitle already uses しま).

## L210 conversation.sceneJa  votes=3 OBJ
before: ひかりのしまの とうだいで 5ねんせいぜんはん はっぴょうかい
- A* [objective] → ひかりのしまの とうだいで ワールド7 はっぴょうかい
    Calls it a 5th-grade show, but our child is in 1st/2nd grade (the grade label is only the curriculum source).
- B* [objective] → ひかりのしまの とうだいで ワールド7 はっぴょうかい
    Child-facing text calls it a 5th-grade show; our children are 1st graders.
- C* [objective] → ひかりのしまの とうだいで ワールド7 はっぴょうかい
    Child-facing scene says '5th grade first half show'; the child is a 1st grader (school.grade is only the borrowed topic).

## L210 conversation.scene  votes=2 OBJ
before: The Grade 5 show at the lighthouse on the Island of Light
- A* [objective] → The World 7 show at the lighthouse on the Island of Light
    Wrong grade claim for our child. Matches the sceneJa fix.
- B* [objective] → The World 7 show at the lighthouse on the Island of Light
    Same as sceneJa.

## L210 teacherScript  votes=3 OBJ
before: Congratulations! ワールド7 さいごの レッスン！まずは スピード TPR。そのあと 小5前半 はっぴょうかい。なまえ・たんじょうび・すきな きょうか・ともだち しょうかい、ぜんぶ つかおう！つぎは ボスせんだよ。
- A* [objective] → Congratulations! ワールド7 さいごの レッスン！まずは スピード TPR。そのあと ワールド7 はっぴょうかい。なまえ・たんじょうび・すきな きょうか・ともだち しょうかい、ぜんぶ つかおう！つぎは ボスせんだよ。
    Kanji (前半) and a wrong grade-5 framing. teacherScript must be kanji-free.
- B* [objective] → Congratulations! ワールド7 さいごの レッスン！まずは スピード TPR。そのあと ワールド7の はっぴょうかい。なまえ・たんじょうび・すきな きょうか・ともだち しょうかい、ぜんぶ つかおう！つぎは ボスせんだよ。
    Kanji (前半) in teacherScript; also frames the child as grade 5.
- C* [objective] → Congratulations! ワールド7 さいごの レッスン！まずは スピード TPR。そのあと ワールド7 はっぴょうかい。なまえ・たんじょうび・すきな きょうか・ともだち しょうかい、ぜんぶ つかおう！つぎは ボスせんだよ。
    Kanji 前半 in teacherScript; '小5' frames the show as 5th grade, wrong for our 1st grader.

## L182 teacher.segments[6].say  votes=2
before: Riko is writing the cards. What's your name? Birimo says, My name is Birimo. Riko holds her pen. How do you spell it? つづりが わからないと かけないね。
- A [en] → Riko is writing the cards. She asks, What's your name? Birimo says, My name is Birimo. Riko holds her pen. How do you spell it? つづりが わからないと かけないね。
    Quoted question has no speaker tag, so it sounds like Ms. Emma is asking the child; add 'She asks,'.
- B [level] → Riko is writing the cards. She asks, What's your name? Birimo says, My name is Birimo. Riko holds her pen. How do you spell it? つづりが わからないと かけないね。
    The question has no speaker, so the child cannot tell who asks (other narrations say "X asks")

## L182 teacher.segments[6].subtitleEn  votes=2
before: Riko is writing the cards. What's your name? Birimo says, My name is Birimo. Riko holds her pen. How do you spell it?
- A [en] → Riko is writing the cards. She asks, What's your name? Birimo says, My name is Birimo. Riko holds her pen. How do you spell it?
    Match say: add speaker tag.
- B [level] → Riko is writing the cards. She asks, What's your name? Birimo says, My name is Birimo. Riko holds her pen. How do you spell it?
    Match the say fix (speaker for the question)

## L196 teacher.segments[8].subtitleJa  votes=2
before: ポイント。Can you ＋ うごき？ こたえは Yes, I can. か No, I can't. No, I can't. でも だいじょうぶ！ そのあと できる ことを いおう。できない ことが あっても だいじょうぶ。
- A [ja] → ポイント。Can you ＋ うごき？ こたえは Yes, I can. か No, I can't. そのあと できる ことを いおう。できない ことが あっても だいじょうぶ。
    'No, I can't.' is repeated twice in a row, and 'だいじょうぶ' appears twice; the subtitle reads like a typo.
- B [ja] → ポイント。Can you ＋ うごき？ こたえは Yes, I can. か No, I can't. できなくても だいじょうぶ！ そのあと できる ことを いおう。できない ことが あっても だいじょうぶ。
    Repeated 'No, I can't. でも' reads like 'No, I can't. But...'; say means 'That's OK!' (it's OK if you can't).

## L197 teacher.segments[15].say  votes=2
before: No, he can't. But he can jump high.
- A [level] → He can't swim. But he can jump high.
    This repeat-after-me line should model the lesson's target 'He can't swim.' (school.expressions[2], which the quiz tests). Out of context, 'No, he can't.' has no question before it. Update subtitleEn/subtitleJa to match (かれは およげない。でも たかく とべるよ。).
- B [consistency] → He can't swim. But he can jump high.
    Repeat block should model expressions[2] 'He can't swim.'; a bare 'No, he can't.' with no question is unclear.

## L201 teacher.segments[7].say  votes=3
before: Who is she? Riko says, She is a doctor. She is kind. やさしい おいしゃさん。Then Birimo says, And she is a teacher! Hello, Ms. Emma! That's me!
- A [consistency] → Kiko asks, Who is she? Riko says, She is a doctor. She is kind. やさしい おいしゃさん。Then Birimo says, And she is a teacher! Hello, Ms. Emma! That's me!
    Without a speaker tag, 'Who is she?' sounds like Ms. Emma asking. In the dialog it is Kiko's line (seg 6 uses 'Kiko asks').
- B [level] → Kiko asks, Who is she? Riko says, She is a doctor. She is kind. やさしい おいしゃさん。Then Birimo says, And she is a teacher! Hello, Ms. Emma! That's me!
    Speaker of 'Who is she?' is missing; child cannot tell who asks.
- C [consistency] → Kiko asks, Who is she? Riko says, She is a doctor. She is kind. やさしい おいしゃさん。Then Birimo says, And she is a teacher! Hello, Ms. Emma! That's me!
    Read aloud, 'Who is she?' sounds like Ms. Emma asking; every other line names the speaker (Kiko asks it in the dialog).

## L204 teacher.segments[7].say  votes=2
before: She works at a zoo. She can feed the animals. Kiko shouts, She is a zookeeper! That's right! Next one. He works at a police station. つぎの こたえ、わかるかな？
- A [consistency] → Birimo says, She works at a zoo. She can feed the animals. Kiko shouts, She is a zookeeper! Birimo says, That's right! Next one. He works at a police station. つぎの こたえ、わかるかな？
    Birimo's hint and 'That's right!' have no speaker tag, so they sound like Ms. Emma talking. The other dialog recaps always name the speaker.
- C [consistency] → Birimo says, She works at a zoo. She can feed the animals. Kiko shouts, She is a zookeeper! Birimo says, That's right! Next one. He works at a police station. つぎの こたえ、わかるかな？
    Voiced by Ms. Emma with no speaker tag, Birimo's hints and 'That's right!' sound like Emma's own lines.

## L204 conversation.rolePlay.turns[1].answers[1].reply.en  votes=2
before: No! Here's a hint. She works at a zoo!
- A [kid] → Not a teacher! Here's a hint. She works at a zoo!
    A flat 'No!' to a child's guess is harsh in a game. A US teacher would turn the wrong guess into a playful redirect (the ja ちがうよ！ can stay).
- B [kid] → Good guess! Here's a hint. She works at a zoo!
    Partner answers a guess with a flat 'No!'; other wrong guesses get 'Good try!'.

## L206 conversation.rolePlay.turns[1].answers[1].reply.en  votes=2
before: Good! Write it down!
- A [level] → Good! Put it in your speech!
    This tells a 7-year-old to write, which breaks the no-writing/reading-task rule. Turns[2] already uses 'Put that in!'.
- B [level] → Good! Got it!
    Asks a 1st grader to write.

## L206 conversation.rolePlay.turns[1].answers[1].reply.ja  votes=2
before: いいね！ かいて おこう！
- A [level] → いいね！ スピーチに いれよう！
    Matches the EN fix, so the child is not asked to write.
- B [level] → いいね！ わかった！
    Same as en.

## L183 teacher.segments[9].say  votes=1 OBJ
before: Sound time! a and y make a team, ay. It says /eɪ/, too. ay は ことばの おわりに よく くるよ。
- C* [tts] → Sound time! A and Y make a team, A Y. It says エイ, too. A Y は ことばの おわりに よく くるよ。
    TTS reads the word 'ay' as 'aye' (アイ), the opposite of the エイ being taught, and the IPA 'eɪ' is misread too. Use letter names and the kana sound.

## L183 teacher.segments[10].say  votes=1 OBJ
before: d, ay. Day. pl, ay. Play. s, ay. Say. M, ay. May. さあ、いってみて！
- C* [tts] → ドゥ、エイ。Day. プル、エイ。Play. ス、エイ。Say. ム、エイ。May. さあ、いってみて！
    Each 'ay.' is spoken as 'aye' (アイ), so the child hears d-アイ, Day. That is a wrong model of the sound. Use the taught sounds.

## L184 teacher.segments[9].say  votes=1 OBJ
before: Sound time! Team ay again. It says /eɪ/. Now two letters come first, g r, s t, t r, c l. まえの 2もじを すばやく つなげてね。
- C* [tts] → Sound time! Team A Y again. It says エイ. Now two letters come first, g r, s t, t r, c l. まえの 2もじを すばやく つなげてね。
    'Team ay' is read 'Team aye' (アイ), and the bare IPA 'eɪ' is misread.

## L184 teacher.segments[10].say  votes=1 OBJ
before: gr, ay. Gray. st, ay. Stay. tr, ay. Tray. cl, ay. Clay. いってみて！
- C* [tts] → グル、エイ。Gray. ストゥ、エイ。Stay. トゥル、エイ。Tray. クル、エイ。Clay. いってみて！
    'ay.' is read 'aye' (アイ) and 'st,' as 'Street/Saint' (the issue flagged in W4/W5), so the blends are modeled wrongly. Use the sounds.

## L185 teacher.segments[9].say  votes=1 OBJ
before: Sound review! ai and ay. Both say /eɪ/. ai は ことばの なか、 ay は おわりに おおいよ。
- C* [tts] → Sound review! A I and A Y. Both say エイ. A I は ことばの なか、 A Y は おわりに おおいよ。
    'ai'/'ay' are read as 'eye'/'aye' (and as あい in the Japanese part), and the IPA 'eɪ' is misread, so the line says アイ while it teaches エイ.

## L187 conversation.lines[4].en  votes=1 OBJ
before: Wow! Happy birthday, everyone!
- A* [objective] → Wow! Birthdays are fun!
    It is nobody's birthday today (it's an interview), so 'Happy birthday, everyone!' does not fit.

## L187 conversation.lines[4].ja  votes=1 OBJ
before: わあ！みんな おめでとう！
- A* [objective] → わあ！たんじょうびって たのしいね！
    Match the en fix.

## L187 teacher.segments[7].say  votes=1 OBJ
before: Birimo stands tall. My birthday is February 29th! It's a special day. Kiko claps. Wow! Happy birthday, everyone! 2がつ 29にちは 4ねんに 1かい だけ！
- A* [objective] → Birimo stands tall. My birthday is February 29th! It's a special day. Kiko claps. Wow! Birthdays are fun! 2がつ 29にちは 4ねんに 1かい だけ！
    Follow the dialog fix (nobody has a birthday today).

## L187 teacher.segments[7].subtitleJa  votes=1 OBJ
before: ビリモが むねを はる。「ぼくは 2がつ 29にち！とくべつな ひなんだ。」 キコちゃんが はくしゅ。「わあ！みんな おめでとう！」 2がつ 29にちは 4ねんに 1かい だけ！
- A* [objective] → ビリモが むねを はる。「ぼくは 2がつ 29にち！とくべつな ひなんだ。」 キコちゃんが はくしゅ。「わあ！たんじょうびって たのしいね！」 2がつ 29にちは 4ねんに 1かい だけ！
    Follow the dialog fix.

## L187 teacher.segments[7].subtitleEn  votes=1 OBJ
before: Birimo stands tall. My birthday is February 29th! It's a special day. Kiko claps. Wow! Happy birthday, everyone!
- A* [objective] → Birimo stands tall. My birthday is February 29th! It's a special day. Kiko claps. Wow! Birthdays are fun!
    Follow the dialog fix.

## L188 conversation.lines[0].en  votes=1 OBJ
before: My birthday is July 3rd.
- A* [consistency] → My birthday is December 8th.
    Kiko's birthday is December 8th in L187 and L190; July 3rd here contradicts. Kiko is still third in line.

## L188 conversation.lines[0].ja  votes=1 OBJ
before: わたしの たんじょうびは 7がつ 3にち。
- A* [consistency] → わたしの たんじょうびは 12がつ 8にち。
    Match en fix (Kiko = December 8th in L187/L190).

## L188 conversation.lines[1].en  votes=1 OBJ
before: July 3rd? My birthday is May 5th. I'm first!
- A* [consistency] → December 8th? My birthday is May 5th. I'm first!
    Follow Kiko's birthday fix.

## L188 conversation.lines[1].ja  votes=1 OBJ
before: 7がつ 3にち？ぼくは 5がつ 5にち。ぼくが さき！
- A* [consistency] → 12がつ 8にち？ぼくは 5がつ 5にち。ぼくが さき！
    Follow Kiko's birthday fix.

## L188 teacher.segments[6].say  votes=1 OBJ
before: The game starts! Kiko says, My birthday is July 3rd. Haru says, July 3rd? My birthday is May 5th. I'm first! 5がつは 7がつより さき だね。
- A* [consistency] → The game starts! Kiko says, My birthday is December 8th. Haru says, December 8th? My birthday is May 5th. I'm first! 5がつは 12がつより さき だね。
    Follow Kiko's birthday fix (December 8th in L187/L190).

## L188 teacher.segments[6].subtitleJa  votes=1 OBJ
before: ゲーム スタート！ キコちゃん「わたしの たんじょうびは 7がつ 3にち。」 ハルくん「7がつ 3にち？ぼくは 5がつ 5にち。ぼくが さき！」 5がつは 7がつより さき だね。
- A* [consistency] → ゲーム スタート！ キコちゃん「わたしの たんじょうびは 12がつ 8にち。」 ハルくん「12がつ 8にち？ぼくは 5がつ 5にち。ぼくが さき！」 5がつは 12がつより さき だね。
    Follow Kiko's birthday fix.

## L188 teacher.segments[6].subtitleEn  votes=1 OBJ
before: The game starts! Kiko says, My birthday is July 3rd. Haru says, July 3rd? My birthday is May 5th. I'm first!
- A* [consistency] → The game starts! Kiko says, My birthday is December 8th. Haru says, December 8th? My birthday is May 5th. I'm first!
    Follow Kiko's birthday fix.

## L188 teacher.segments[9].say  votes=1 OBJ
before: Sound time! ee says /iː/. Now look at q u. It says /kw/. qu は クw の おと だよ。
- C* [tts] → Sound time! E E says イー. Now look at Q U. It says クウ, like queen. Q U は クウ の おと だよ。
    IPA 'iː' and 'kw' are misread once the slashes are stripped, and 'クw' is read 'ク ダブリュー'. 'qu は' can also come out as 'queue'.

## L190 conversation.rolePlay.turns[2].partner.en  votes=1 OBJ
before: Look at the calendar! How many birthdays are in May?
- A* [objective] → Look at the calendar! One, two, three stars in May! How many birthdays are in May?
    The child cannot see the calendar, so 'How many birthdays are in May?' has no answer to work out; give the count in the line.

## L190 conversation.rolePlay.turns[2].partner.ja  votes=1 OBJ
before: カレンダーを みて！ 5がつの たんじょうびは いくつ？
- A* [objective] → カレンダーを みて！ 5がつに ほしが 1、2、3こ！ 5がつの たんじょうびは いくつ？
    Match en fix.

## L190 teacher.segments[9].say  votes=1 OBJ
before: Sound review! ee says /iː/. ai and ay say /eɪ/. イー と エイ、ききわけて みよう。
- C* [tts] → Sound review! E E says イー. A I and A Y say エイ. イー と エイ、ききわけて みよう。
    Bare IPA is misread, and 'ai and ay' are read as 'eye and aye', the opposite of the エイ being taught.

## L190 teacher.segments[10].say  votes=1 OBJ
before: tr, ee. Tree. r, ai, n. Rain. d, ay. Day. w, ee, k. Week. イー、エイ、エイ、イー。 いってみて！
- C* [tts] → トゥル、イー。Tree. ル、エイ、ン。Rain. ドゥ、エイ。Day. ウ、イー、ク。Week. イー、エイ、エイ、イー。 いってみて！
    'ai,' and 'ay.' are read as 'eye'/'aye' and 'w,' as 'double-u', so the voiced blends contradict the イー、エイ line right after them.

## L197 conversation.rolePlay.turns[2].answers[1].ja  votes=1 OBJ
before: ううん。でも ダンスが できる。
- B* [ja] → ううん、とべない。でも ダンスが できる。
    ja drops 'he can't (jump high)', the target part of the EN answer.

## L198 conversation.rolePlay.turns[3].answers[1].ja  votes=1 OBJ
before: ううん。えが かけるよ。
- B* [ja] → ううん、うたえない。えが かけるよ。
    ja drops 'she can't (sing)', the target part of the EN answer.

## L199 quiz-template  votes=1 OBJ
before: [listen_choose] きこえた ことばの えを えらんでね → 🎤 / *🍳 / 👩‍🍳 / 🖍️ ／ 解説: 「cooking」は「りょうり」だよ。
- B* [quiz] → Do not use 👩‍🍳 (chef) as a distractor for cooking 🍳 (or vice versa); a cook emoji also means cooking, so two choices are correct.
    Two quiz choices can both be right / explanation misleads; template-level fix.

## L201 teacher.segments[10].say  votes=1 OBJ
before: Let's blend. Sn, ow, snow. Gr, ow, grow. Sl, ow, slow. Sh, ow, show. Your turn! あなたの ばん！ ゆっくり つなげてね。
- C* [tts] → Let's blend. Sn, oh, snow. Gr, oh, grow. Sl, oh, slow. Sh, oh, show. Your turn! あなたの ばん！ ゆっくり つなげてね。
    English TTS reads 'ow' as the word 'Ow!' (/aʊ/), the exact sound the lesson says this ow is NOT; write 'oh'.

## L202 teacher.segments[10].say  votes=1 OBJ
before: L, ow, low. R, ow, row. Bl, ow, blow. Gl, ow, glow. Now you! あなたの ばん！ くちを まるく してね。
- C* [tts] → L, oh, low. R, oh, row. Bl, oh, blow. Gl, oh, glow. Now you! あなたの ばん！ くちを まるく してね。
    TTS reads 'ow' as 'Ow!' (/aʊ/), the wrong vowel for this lesson; write 'oh'.

## L203 teacher.segments[9].say  votes=1 OBJ
before: Sound time! Today we have long words. 2つに わけて よもう。Win, dow. Window. The end says oh. おわりの ow は「オウ」。
- C* [tts] → Sound time! Today we have long words. 2つに わけて よもう。Win, doe. Window. The end says oh. おわりの ow は「オウ」。
    'dow' alone is voiced /daʊ/ (as in Dow), contradicting 'The end says oh'; 'doe' gives the right syllable.

## L203 teacher.segments[10].say  votes=1 OBJ
before: Yel, low, yellow. Pil, low, pillow. Sha, dow, shadow. Your turn! Window, yellow, pillow, shadow! あなたの ばん！
- C* [tts] → Yel, low, yellow. Pil, low, pillow. Sha, doe, shadow. Your turn! Window, yellow, pillow, shadow! あなたの ばん！
    'dow' alone is voiced /daʊ/, the wrong vowel; 'doe' keeps the oh sound.

## L204 teacher.segments[9].say  votes=1 OBJ
before: Sound time! O, W says oh again. ow は「オウ」。B, ow, l. Bowl!
- C* [tts] → Sound time! O, W says oh again. ow は「オウ」。B, oh, l. Bowl!
    TTS reads 'ow' as 'Ow!' (/aʊ/); 'B, ow, l' then blends to the wrong word. Write 'oh'.

## L204 teacher.segments[10].say  votes=1 OBJ
before: Gr, ow, n, grown. Th, r, ow, throw. Be, low, below. Your turn! Bowl, grown, throw, below! あなたの ばん！
- C* [tts] → Gr, oh, n, grown. Th, r, oh, throw. Be, low, below. Your turn! Bowl, grown, throw, below! あなたの ばん！
    TTS reads 'ow' as 'Ow!' (/aʊ/), the wrong vowel; write 'oh'.

## L206 teacher.segments[6].subtitleJa  votes=1 OBJ
before: リコちゃんから。「わたしは リコ。たんじょうびは 6がつ 2にち。おんがくが すき。ピアノが ひけるよ。」4つ ぜんぶ はいってるね。
- B* [ja] → リコちゃんから。「わたしは リコ。たんじょうびは 6がつ ふつか。おんがくが すき。ピアノが ひけるよ。」4つ ぜんぶ はいってるね。
    Date reading: 2にち/5にち/8にち/10にち read as ににち/ごにち/はちにち/じゅうにち; correct Japanese is ふつか/いつか/ようか/とおか (other lines already use ついたち, みっか, とおか).

## L206 teacher.segments[14].subtitleJa  votes=1 OBJ
before: まねして いってね。「わたしの なまえは リコ。たんじょうびは 6がつ 2にち。」
- B* [ja] → まねして いってね。「わたしの なまえは リコ。たんじょうびは 6がつ ふつか。」
    Date reading: 2にち/5にち/8にち/10にち read as ににち/ごにち/はちにち/じゅうにち; correct Japanese is ふつか/いつか/ようか/とおか (other lines already use ついたち, みっか, とおか).

## L206 teacher.segments[7].subtitleJa  votes=1 OBJ
before: つぎは ハルくん。「ぼくは ハル。たんじょうびは 5がつ 5にち。はやく はしれる。きいてくれて ありがとう！」ビリモが はくしゅ「すてきな スピーチ！ つぎは ぼくの ばん！」さいごの ひとことも だいじ だね。
- B* [ja] → つぎは ハルくん。「ぼくは ハル。たんじょうびは 5がつ いつか。はやく はしれる。きいてくれて ありがとう！」ビリモが はくしゅ「すてきな スピーチ！ つぎは ぼくの ばん！」さいごの ひとことも だいじ だね。
    Date reading: 2にち/5にち/8にち/10にち read as ににち/ごにち/はちにち/じゅうにち; correct Japanese is ふつか/いつか/ようか/とおか (other lines already use ついたち, みっか, とおか).

## L206 teacher.segments[10].say  votes=1 OBJ
before: Tr, ai, n, train. Pl, ay, play. Tr, ee, tree. Sh, ee, p, sheep. Your turn! あなたの ばん！
- C* [tts] → Tr, ay, n, train. Pl, ay, play. Tr, ee, tree. Sh, ee, p, sheep. Your turn! あなたの ばん！
    TTS will read 'ai' as 'A.I.' (ay-eye); write the sound 'ay'.

## L208 teacher.segments[7].subtitleJa  votes=1 OBJ
before: 「かのじょの たんじょうびは 10がつ 10にち。」ハルくんが ボタンを おした！「わかった！ エマせんせいだ！」「せいかい！ ハル、よく できました！」あたり！ わたしの こと だったね。
- B* [ja] → 「かのじょの たんじょうびは 10がつ とおか。」ハルくんが ボタンを おした！「わかった！ エマせんせいだ！」「せいかい！ ハル、よく できました！」あたり！ わたしの こと だったね。
    Date reading: 2にち/5にち/8にち/10にち read as ににち/ごにち/はちにち/じゅうにち; correct Japanese is ふつか/いつか/ようか/とおか (other lines already use ついたち, みっか, とおか). rolePlay turns[1] already says とおか.

## L208 teacher.segments[16].subtitleJa  votes=1 OBJ
before: 「かのじょの たんじょうびは 10がつ 10にち。」
- B* [ja] → 「かのじょの たんじょうびは 10がつ とおか。」
    Date reading: 2にち/5にち/8にち/10にち read as ににち/ごにち/はちにち/じゅうにち; correct Japanese is ふつか/いつか/ようか/とおか (other lines already use ついたち, みっか, とおか). rolePlay turns[1] already says とおか.

## L208 teacher.segments[10].say  votes=1 OBJ
before: M, ai, l, mail. Qu, ee, n, queen. G, oa, t, goat. Yel, low, yellow. Your turn! あなたの ばん！
- C* [tts] → M, ay, l, mail. Qu, ee, n, queen. G, oh, t, goat. Yel, low, yellow. Your turn! あなたの ばん！
    TTS reads 'ai' as 'A.I.' and spells 'oa'; write the sounds 'ay'/'oh'.

## L209 teacher.segments[6].subtitleJa  votes=1 OBJ
before: せんせい「スピーチを れんしゅうしよう。キコから。」キコちゃんは とても ちいさな こえ。「わたしは キコ。たんじょうびは 12がつ 8にち…」ちいさな こえ だね。
- B* [ja] → せんせい「スピーチを れんしゅうしよう。キコから。」キコちゃんは とても ちいさな こえ。「わたしは キコ。たんじょうびは 12がつ ようか…」ちいさな こえ だね。
    Date reading: 2にち/5にち/8にち/10にち read as ににち/ごにち/はちにち/じゅうにち; correct Japanese is ふつか/いつか/ようか/とおか (other lines already use ついたち, みっか, とおか).

## L209 teacher.segments[8].subtitleJa  votes=1 OBJ
before: ポイント：Speak louder, please. は やさしく たすける いいかた。You can do it! は おうえん。please を つけると やさしい いいかたに なるよ。
- B* [objective] → ポイント：Speak louder, please. は やさしく たのむ いいかた。You can do it! は おうえん。please を つけると やさしい いいかたに なるよ。
    say: 'a kind way to ask' = たのむ; たすける (help) is a mismatch.

## L209 quiz-template  votes=1 OBJ
before: [phonics_sound] きこえた ぼいんの おとは どれ？ 〔🔊〕 → ow / e / *ee / ay ／ 解説: seaweed は「ee」。2つの もじで「イー」の おとに なるよ
- B* [quiz] → For two-team compound words (seaweed = ea + ee, railway = ai + ay) name the part (seaweed の weed は「ee」) or skip them in phonics_sound; 'seaweed は ee' ignores the ea in sea.
    Two quiz choices can both be right / explanation misleads; template-level fix.

## L210 teacher.segments[6].subtitleJa  votes=1 OBJ
before: トップバッターは ハルくん。「こんにちは！ ぼくは ハル。エイチ・エイ・アール・ユー。たんじょうびは 5がつ 5にち。はやく はしれる。」なまえの つづりも いえたね。
- B* [ja] → トップバッターは ハルくん。「こんにちは！ ぼくは ハル。エイチ・エイ・アール・ユー。たんじょうびは 5がつ いつか。はやく はしれる。」なまえの つづりも いえたね。
    Date reading: 2にち/5にち/8にち/10にち read as ににち/ごにち/はちにち/じゅうにち; correct Japanese is ふつか/いつか/ようか/とおか (other lines already use ついたち, みっか, とおか).

## L210 teacher.segments[14].subtitleJa  votes=1 OBJ
before: まねして いってね。「こんにちは！ ぼくの なまえは ハル。たんじょうびは 5がつ 5にち。」
- B* [ja] → まねして いってね。「こんにちは！ ぼくの なまえは ハル。たんじょうびは 5がつ いつか。」
    Date reading: 2にち/5にち/8にち/10にち read as ににち/ごにち/はちにち/じゅうにち; correct Japanese is ふつか/いつか/ようか/とおか (other lines already use ついたち, みっか, とおか).

## L210 teacher.segments[10].subtitleJa  votes=1 OBJ
before: rain、play。tree、sea。boat、snow。あなたの ばん！ ぜんぶ よんでみよう。
- B* [level] → rain、play。tree、sea。boat、snow。あなたの ばん！ ぜんぶ いってみよう。
    Reading task; say only asks the child to repeat (Your turn! Rain, play...).

## L210 conversation.rolePlay.turns[4].partner.en  votes=1 OBJ
before: Now introduce a friend!
- B* [objective] → Now introduce someone!
    Both answers introduce a brother/sister, not a friend.

## L210 conversation.rolePlay.turns[4].partner.ja  votes=1 OBJ
before: こんどは ともだちを しょうかいして！
- B* [objective] → こんどは だれかを しょうかいして！
    Same as en.

## L181 teacher.segments[9].say  votes=1
before: Sound time! a and i are a team. Together they say /eɪ/, like the letter A. a の なまえの おと。 i は しずか だよ。
- C [tts] → Sound time! A and I are a team. Together they say エイ, like the letter A. a の なまえの おと。 i は しずか だよ。
    Once the slashes are stripped, the bare IPA 'eɪ' goes to TTS and gets misread. Lowercase 'a and i are' reads as 'uh and I are'. Use capital letter names and the kana sound, the same style as L191-195 ('E A says ee').

## L181 teacher.segments[10].say  votes=1
before: r, ai, n. Rain. m, ai, l. Mail. t, ai, l. Tail. p, ai, n, t. Paint. さあ、いってみて！
- C [tts] → ル、エイ、ン。Rain. ム、エイ、ル。Mail. トゥ、エイ、ル。Tail. プ、エイ、ン、トゥ。Paint. さあ、いってみて！
    On its own, 'ai,' is read as 'eye' or 'A.I.', which is the wrong vowel, and 'r, … n.' come out as the letter names 'ar … en', so nothing blends into rain. Use the sounds, the same way the W1 blending lines were fixed. The subtitles keep r・ai・n.

## L182 teacher.segments[9].say  votes=1
before: Sound time! Team ai is back. It says /eɪ/. Sometimes two letters come first, like t r or s n. それでも ai は 1つの おと だよ。
- C [tts] → Sound time! Team A I is back. It says エイ. Sometimes two letters come first, like t r or s n. それでも A I は 1つの おと だよ。
    IPA 'eɪ' is read wrongly. 'Team ai' is read 'Team eye', and in the Japanese part 'ai は' comes out as あい（愛）は. Spaced capitals give the letter names (the L191-195 style).

## L182 teacher.segments[10].say  votes=1
before: tr, ai, n. Train. sn, ai, l. Snail. n, ai, l. Nail. w, ai, t. Wait. あなたの ばん！
- C [tts] → トゥル、エイ、ン。Train. スン、エイ、ル。Snail. ン、エイ、ル。Nail. ウ、エイ、トゥ。Wait. あなたの ばん！
    'ai,' is read as 'eye', 'w,' as 'double-u' and 'tr,'/'sn,' as letter names, so the blend never forms. Use the sounds and keep the letters in the subtitles.

## L184 teacher.segments[6].say  votes=1
before: Kiko starts the survey. What animal do you like, Haru? Haru says, I like penguins. Kiko asks, Why? Because they are cute! Why は どうして、 Because は だから だよ。
- A [en] → Kiko starts the survey. What animal do you like, Haru? Haru says, I like penguins. Kiko asks, Why? Haru says, Because they are cute! Why は どうして、 Because は だから だよ。
    No speaker tag before Haru's answer, so it sounds like Kiko answers her own question.

## L184 teacher.segments[6].subtitleEn  votes=1
before: Kiko starts the survey. What animal do you like, Haru? Haru says, I like penguins. Kiko asks, Why? Because they are cute!
- A [en] → Kiko starts the survey. What animal do you like, Haru? Haru says, I like penguins. Kiko asks, Why? Haru says, Because they are cute!
    Match say: add speaker tag.

## L184 teacher.segments[10].subtitleJa  votes=1
before: gr・ay で gray（はいいろ）。st・ay で stay（とどまる）。tr・ay で tray（おぼん）。cl・ay で clay（ねんど）。いってみて！
- B [ja] → gr・ay で gray（はいいろ）。st・ay で stay（じっと いる）。tr・ay で tray（おぼん）。cl・ay で clay（ねんど）。いってみて！
    とどまる is too hard for a 6-year-old; also matches Stay still = うごかないで

## L185 teacher.segments[8].say  votes=1
before: Here's the order. One, My name is. Two, spell it. Three, I like. この じゅんばんで いうと、かっこいい じこしょうかいに なるよ。
- C [tts] → Here's the order. One, My name is... Two, spell it. Three, I like... この じゅんばんで いうと、かっこいい じこしょうかいに なるよ。
    'My name is.' and 'I like.' put a full stop and falling tone on 'is' and 'like', so the lines sound cut off. The trailing '...' frame style used in L184 seg17 makes them sound like open frames.

## L186 teacher.segments[3].subtitleJa  votes=1
before: January は「1がつ」。ゆきと あけまして おめでとう！
- B [ja] → January は「1がつ」。ゆきと おしょうがつ！
    ゆきと あけまして おめでとう is an odd join in Japanese; "a happy New Year" here means おしょうがつ

## L186 teacher.segments[9].say  votes=1
before: Sound time! New team, ee. Two e's say /iː/, like the letter E. くちを よこに ひいて イー。
- C [tts] → Sound time! New team, E E. Two E's say イー, like the letter E. くちを よこに ひいて イー。
    Bare IPA 'iː' is misread, and lowercase "e's" can come out as 'ease'. Use capital letter names and the kana sound, as in L195 ('E E and E A').

## L187 conversation.rolePlay.turns[0].answers[0].ja  votes=1
before: たんじょうびは 7がつ なのか。
- B [ja] → たんじょうびは 7がつ 7にち。
    In hiragana, なのか reads as the question ending ～なのか ("is it July?"); use the 5がつ 5にち style used in the rest of this lesson

## L187 conversation.rolePlay.turns[0].answers[0].reply.ja  votes=1
before: 7がつ なのか！ たなばたの ひだね！
- B [ja] → 7がつ 7にち！ たなばたの ひだね！
    なのか in hiragana reads as "So it is July!"; use the numeral style used elsewhere

## L187 conversation.rolePlay.turns[3].answers[1].ja  votes=1
before: たんじょうびは 7がつ なのか！
- B [ja] → たんじょうびは 7がつ 7にち！
    たんじょうびは 7がつ なのか！ reads as "Your birthday is in July?!"; use the numeral style

## L187 teacher.segments[1].say  votes=1
before: Today's goal: When is your birthday? My birthday is May 5th. 5th は fifth と よむよ。
- C [tts] → Today's goal: When is your birthday? My birthday is May 5th. ファイブ じゃなくて、fifth って いうよ。
    TTS turns '5th' into 'fifth', so the voice says 'fifth は fifth と よむよ', which means nothing when heard. The 5th → fifth note stays in the subtitle.

## L187 teacher.segments[6].say  votes=1
before: Interview time! Haru, when is your birthday? Haru grins. My birthday is May 5th. Riko says, My birthday is June 2nd. When is your birthday, Birimo? 2nd は second と よむよ。
- C [tts] → Interview time! Haru, when is your birthday? Haru grins. My birthday is May 5th. Riko says, My birthday is June 2nd. When is your birthday, Birimo? ツー じゃなくて、second って いうよ。
    Spoken, it comes out as 'second は second と よむよ' (or '2エヌディー'). Contrast it with the number word instead. The subtitle keeps the written note.

## L187 teacher.segments[9].say  votes=1
before: Sound time! Team ee again. It says /iː/. Smile wide! sh や th の あとでも ee は イー だよ。
- C [tts] → Sound time! Team E E again. It says イー. Smile wide! sh や th の あとでも E E は イー だよ。
    Once the slashes are stripped, the bare IPA 'iː' reaches TTS and is misread.

## L188 conversation.rolePlay.turns[2].answers[0].en  votes=1
before: The third!
- A [en] → Third!
    When counting, a child says 'Third!', not 'The third!'.

## L188 teacher.segments[10].say  votes=1
before: sl, ee, p. Sleep. t, ee, th. Teeth. qu, ee, n. Queen. s, ee, d. Seed. いってみて！
- C [tts] → sl, ee, p. Sleep. t, ee, th. Teeth. クウ, ee, n. Queen. s, ee, d. Seed. いってみて！
    On its own, 'qu,' is read as 'queue' (キュー), which is the wrong onset for queen. Use the kw sound taught in seg9.

## L189 teacher.segments[7].say  votes=1
before: Party day! Riko brings a box. Happy birthday, Kiko! This is for you. Thank you! Wow, a cheesecake! Birimo says, Make a wish, Kiko! キコちゃん、とっても うれしそう！
- C [tts] → Party day! Riko brings a box. Happy birthday, Kiko! This is for you. Kiko says, Thank you! Wow, a cheesecake! Birimo says, Make a wish, Kiko! キコちゃん、とっても うれしそう！
    No speaker tag for Kiko, so read aloud it sounds like Riko thanks herself for her own cake. The rest of the segment uses 'X says'.

## L189 teacher.segments[9].say  votes=1
before: Sound time! ee says /iː/. Look at cheese. The e at the end is quiet. おわりの e は しずか だよ。
- C [tts] → Sound time! E E says イー. Look at cheese. The e at the end is quiet. おわりの e は しずか だよ。
    Bare IPA 'iː' gets misread.

## L189 teacher.segments[10].say  votes=1
before: str, ee, t. Street. sw, ee, t. Sweet. ch, ee, se. Cheese. k, ee, p. Keep. いってみて！
- C [tts] → ストゥル、イー、トゥ。Street. スウ、イー、トゥ。Sweet. チ、イー、ズ。Cheese. ク、イー、プ。Keep. いってみて！
    'str,' is expanded to 'Street' (so it says 'Street, ee, t. Street.'), and 'se.' is read 'S-E' or 'say', not the z sound. Use the sounds and keep the letters in the subtitles.

## L191 teacher.segments[18].say  votes=1
before: Quiz time! Riko asks, What subject do you like? A, I like science. Or B, Open your textbook. どっちかな？
- C [tts] → Quiz time! Riko asks, What subject do you like? Choice A, I like science. Or choice B, Open your textbook. どっちかな？
    'A, I like science' is read as the article 'uh, I like…' or as 'AI like science', so the child does not hear a choice label. 'Choice A' makes the label clear.

## L192 tpr[3].ja  votes=1
before: かばんに いれて。
- B [ja] → かばんに つめて。
    Pack your bag = pack your things into the bag; かばんに いれて sounds like "put it in the bag". seg[11] already says かばんに つめてね

## L192 teacher.segments[17].say  votes=1
before: Quiz time! Kiko asks, What do you have on Tuesday? A, I have P.E. and science. Or B, Pack your bag. どっちが いいかな？
- C [tts] → Quiz time! Kiko asks, What do you have on Tuesday? Choice A, I have P.E. and science. Or choice B, Pack your bag. どっちが いいかな？
    'A, I have' is read 'uh, I have' or 'AI have'. Same fix as L191.

## L193 conversation.scene  votes=1
before: Comparing schedules with an online friend
- A [consistency] → Comparing schedules online
    Riko and Haru are classmates, not an 'online friend'; they are just talking on a tablet.

## L193 conversation.sceneJa  votes=1
before: オンラインの ともだちと じかんわり くらべ
- A [consistency] → オンラインで じかんわり くらべ
    Same as scene; matches segment 0 wording.

## L193 teacher.segments[18].say  votes=1
before: Quiz time! Haru has P.E. on Friday. Riko asks, Do you have P.E. on Thursday? A, Yes, I do. Or B, No, I don't. かんがえてね。
- C [tts] → Quiz time! Haru has P.E. on Friday. Riko asks, Do you have P.E. on Thursday? Choice A, Yes, I do. Or choice B, No, I don't. かんがえてね。
    A lone 'A,' before a sentence is read as the article 'uh'. Same fix as L191.

## L194 teacher.segments[18].say  votes=1
before: Quiz time! Which one is a real subject? A, My favorite subject is lunch. Or B, My favorite subject is art. どっちかな？
- C [tts] → Quiz time! Which one is a real subject? Choice A, My favorite subject is lunch. Or choice B, My favorite subject is art. どっちかな？
    'A, My favorite…' is read as 'uh, my favorite…', so the label is lost. Same fix as L191.

## L195 teacher.segments[18].say  votes=1
before: Quiz time! See and sea. Same sound or different sound? A, the same. B, different. よく きいてね。
- C [tts] → Quiz time! See and sea. Same sound or different sound? Choice A, the same. Choice B, different. よく きいてね。
    'A, the same' is read 'uh, the same', so it sounds like a hesitation and not option A. Same fix as L191.

## L196 teacher.segments[20].say  votes=1
before: Awesome! You can ask Can you swim, and answer Yes, I can or No, I can't. oa の ことばも よめたね。Next, talk with Birimo! このあと ビリモと おはなし してみてね。Bye-bye!
- B [level] → Awesome! You can ask Can you swim, and answer Yes, I can or No, I can't. oa の ことばも いえたね。Next, talk with Birimo! このあと ビリモと おはなし してみてね。Bye-bye!
    No reading tasks for grade 1-2; the phonics words were said after the audio, not read.

## L196 teacher.segments[20].subtitleJa  votes=1
before: すばらしい！「およげる？」と きいて、Yes, I can. / No, I can't. で こたえられたね。oa の ことばも よめたね。このあと ビリモと おはなし してみてね。バイバイ！
- B [level] → すばらしい！「およげる？」と きいて、Yes, I can. / No, I can't. で こたえられたね。oa の ことばも いえたね。このあと ビリモと おはなし してみてね。バイバイ！
    No reading tasks for grade 1-2; the phonics words were said after the audio, not read.

## L196 teacher.segments[5].say  votes=1
before: Can. Make a muscle. I can do it! can は 〜できる。Can!
- C [tts] → Can. Make a muscle. I can do it! can は できる。Can!
    The 〜 symbol in voiced text may be read aloud or cause an odd pause; drop it in say.

## L196 teacher.segments[9].say  votes=1
before: Sound time! A new team, O and A. They say oh, like the name of O. The A is quiet. oa は オウ。a は しずか だよ。
- C [tts] → Sound time! A new team, O and A. They say oh, like the name of O. The letter A is quiet. o と a で オウ。a は しずか だよ。
    'The A' is likely voiced as the article 'uh'; the Japanese TTS may read the cluster 'oa' as 'オア'. Same 'oa は' join recurs in L197-L200 seg 8/9.

## L196 teacher.segments[10].say  votes=1
before: Boat. Coat. Road. Goat. b, oa, t, boat! A goat in a boat! ボートに ヤギ！ Your turn. Boat, coat, road, goat.
- C [tts] → Boat. Coat. Road. Goat. b, oh, t, boat! A goat in a boat! ボートに ヤギ！ Your turn. Boat, coat, road, goat.
    English TTS will spell or garble the letter cluster 'oa' in a blend; write the sound 'oh' so the voice says the target vowel.

## L197 teacher.segments[15].subtitleEn  votes=1
before: No, he can't. But he can jump high.
- B [consistency] → He can't swim. But he can jump high.
    Same as say.

## L197 teacher.segments[15].subtitleJa  votes=1
before: 「ううん、およげない。でも たかく とべるよ。」
- B [consistency] → 「かれは およげない。でも たかく とべるよ。」
    Same as say.

## L197 teacher.segments[19].say  votes=1
before: Great job, everyone! You can introduce a boy and say He can run fast. oa の ことばも よめたね。Next, talk with Riko! このあと リコちゃんと おはなし してみてね。See you later!
- B [level] → Great job, everyone! You can introduce a boy and say He can run fast. oa の ことばも いえたね。Next, talk with Riko! このあと リコちゃんと おはなし してみてね。See you later!
    No reading tasks for grade 1-2; the phonics words were said after the audio, not read.

## L197 teacher.segments[19].subtitleJa  votes=1
before: みんな、よく できました！ おとこのこを しょうかいして「かれは はやく はしれる」と いえたね。oa の ことばも よめたね。このあと リコちゃんと おはなし してみてね。またね！
- B [level] → みんな、よく できました！ おとこのこを しょうかいして「かれは はやく はしれる」と いえたね。oa の ことばも いえたね。このあと リコちゃんと おはなし してみてね。またね！
    No reading tasks for grade 1-2; the phonics words were said after the audio, not read.

## L197 teacher.segments[9].say  votes=1
before: Blend it. s, oa, p, soap! t, oa, st, toast! The coach eats toast! コーチが トースト！ Your turn. Soap, toast, coach, float.
- C [tts] → Blend it. s, oh, p, soap! t, oh, s, t, toast! The coach eats toast! コーチが トースト！ Your turn. Soap, toast, coach, float.
    'oa' gets spelled/garbled and 'st' is read as 'street/saint' by TTS; write the sounds.

## L198 teacher.segments[20].say  votes=1
before: Bravo! You can introduce a girl with She can, and ask Can she cook. oa の ことばも よめたね。Next, talk with Riko! このあと リコちゃんと おはなし してみてね。Bye-bye!
- B [level] → Bravo! You can introduce a girl with She can, and ask Can she cook. oa の ことばも いえたね。Next, talk with Riko! このあと リコちゃんと おはなし してみてね。Bye-bye!
    No reading tasks for grade 1-2; the phonics words were said after the audio, not read.

## L198 teacher.segments[20].subtitleJa  votes=1
before: ブラボー！ She can で おんなのこを しょうかいして、Can she cook? と きけたね。oa の ことばも よめたね。このあと リコちゃんと おはなし してみてね。バイバイ！
- B [level] → ブラボー！ She can で おんなのこを しょうかいして、Can she cook? と きけたね。oa の ことばも いえたね。このあと リコちゃんと おはなし してみてね。バイバイ！
    No reading tasks for grade 1-2; the phonics words were said after the audio, not read.

## L198 teacher.segments[10].say  votes=1
before: Blend it. g, oa, l, goal! t, oa, d, toad! A toad scores a goal! カエルが ゴール！ Your turn. Goal, toad, roast, loaf.
- C [tts] → Blend it. g, oh, l, goal! t, oh, d, toad! A toad scores a goal! カエルが ゴール！ Your turn. Goal, toad, roast, loaf.
    Letter cluster 'oa' in a blend will be spelled or misread by TTS; use 'oh'.

## L199 conversation.rolePlay.turns[1].answers[0].ja  votes=1
before: えが じょうずだね。
- B [consistency] → えを かくのが とくいだね。
    good at is taught as とくい (expressions: えを かくのが とくい); じょうず blurs the target.

## L199 teacher.segments[20].say  votes=1
before: Amazing! You can say He is good at, She is good at, and I'm good at. oa の ことばも よめたね。Next, talk with Haru! このあと ハルくんと おはなし してみてね。See you!
- B [level] → Amazing! You can say He is good at, She is good at, and I'm good at. oa の ことばも いえたね。Next, talk with Haru! このあと ハルくんと おはなし してみてね。See you!
    No reading tasks for grade 1-2; the phonics words were said after the audio, not read.

## L199 teacher.segments[20].subtitleJa  votes=1
before: すごい！ He is good at、She is good at、I'm good at が いえたね。oa の ことばも よめたね。このあと ハルくんと おはなし してみてね。またね！
- B [level] → すごい！ He is good at、She is good at、I'm good at が いえたね。oa の ことばも いえたね。このあと ハルくんと おはなし してみてね。またね！
    No reading tasks for grade 1-2; the phonics words were said after the audio, not read.

## L199 teacher.segments[2].say  votes=1
before: Good at. Thumbs up! You do it really well. good at は 〜が とくい。Good at!
- C [tts] → Good at. Thumbs up! You do it really well. good at は とくい。Good at!
    The 〜 symbol in voiced text may be read aloud ('から' etc.) or break the rhythm.

## L199 teacher.segments[10].say  votes=1
before: Blend it. f, oa, m, foam! th, r, oa, t, throat! のどに さわってね。Your turn. Oak, foam, cloak, throat.
- C [tts] → Blend it. f, oh, m, foam! th, r, oh, t, throat! のどに さわってね。Your turn. Oak, foam, cloak, throat.
    Letter cluster 'oa' in a blend will be spelled or misread by TTS; use 'oh'.

## L200 teacher.segments[20].say  votes=1
before: What a show! You can introduce a friend with This is, can, and good at. oa と ea も よみわけられたね。Next, talk with Birimo! このあと ビリモと おはなし してみてね。See you next time!
- B [level] → What a show! You can introduce a friend with This is, can, and good at. oa と ea も ききわけられたね。Next, talk with Birimo! このあと ビリモと おはなし してみてね。See you next time!
    No reading tasks for grade 1-2; the phonics words were said after the audio, not read.

## L200 teacher.segments[20].subtitleJa  votes=1
before: すごい ショー だったね！ This is、can、good at で ともだちを しょうかい できたね。oa と ea も よみわけられたね。このあと ビリモと おはなし してみてね。また こんど！
- B [level] → すごい ショー だったね！ This is、can、good at で ともだちを しょうかい できたね。oa と ea も ききわけられたね。このあと ビリモと おはなし してみてね。また こんど！
    No reading tasks for grade 1-2; the phonics words were said after the audio, not read.

## L201 teacher.segments[7].subtitleEn  votes=1
before: Who is she? Riko says, She is a doctor. She is kind. Then Birimo says, And she is a teacher! Hello, Ms. Emma! That's me!
- B [level] → Kiko asks, Who is she? Riko says, She is a doctor. She is kind. Then Birimo says, And she is a teacher! Hello, Ms. Emma! That's me!
    Same as say.

## L201 teacher.segments[7].subtitleJa  votes=1
before: 「あの ひとは？」リコちゃん「おいしゃさん。やさしいよ。」ビリモ「そして かのじょは せんせい！ こんにちは、エマせんせい！」わたしだ！
- B [level] → キコちゃん「あの ひとは？」リコちゃん「おいしゃさん。やさしいよ。」ビリモ「そして かのじょは せんせい！ こんにちは、エマせんせい！」わたしだ！
    Same as say.

## L201 teacher.segments[20].say  votes=1
before: What a great walk! Now you can name jobs, use he and she, and read ow words. Next, talk with Haru! このあと ハルくんと おはなし してみてね。See you!
- B [level] → What a great walk! Now you can name jobs, use he and she, and say ow words. Next, talk with Haru! このあと ハルくんと おはなし してみてね。See you!
    No reading tasks for grade 1-2; the phonics words were said after the audio, not read.

## L201 teacher.segments[20].subtitleEn  votes=1
before: What a great walk! Now you can name jobs, use he and she, and read ow words. Next, talk with Haru! See you!
- B [level] → What a great walk! Now you can name jobs, use he and she, and say ow words. Next, talk with Haru! See you!
    No reading tasks for grade 1-2; the phonics words were said after the audio, not read. Keep subtitle = say.

## L202 teacher.segments[20].say  votes=1
before: Yummy lesson! You can say a job and what someone can do well. And you can read low, row, blow, glow. Next, talk with Riko! このあと リコちゃんと おはなし してみてね。Bye-bye!
- B [level] → Yummy lesson! You can say a job and what someone can do well. And you can say low, row, blow, glow. Next, talk with Riko! このあと リコちゃんと おはなし してみてね。Bye-bye!
    No reading tasks for grade 1-2; the phonics words were said after the audio, not read.

## L202 teacher.segments[20].subtitleEn  votes=1
before: Yummy lesson! You can say a job and what someone can do well. And you can read low, row, blow, glow. Next, talk with Riko! Bye-bye!
- B [level] → Yummy lesson! You can say a job and what someone can do well. And you can say low, row, blow, glow. Next, talk with Riko! Bye-bye!
    No reading tasks for grade 1-2; the phonics words were said after the audio, not read. Keep subtitle = say.

## L202 teacher.segments[20].subtitleJa  votes=1
before: おいしい レッスン だったね！ しごとと じょうずに できる ことが いえるよ。low・row・blow・glow も よめたね。このあと リコちゃんと おはなし してみてね。バイバイ！
- B [level] → おいしい レッスン だったね！ しごとと じょうずに できる ことが いえるよ。low・row・blow・glow も いえたね。このあと リコちゃんと おはなし してみてね。バイバイ！
    No reading tasks for grade 1-2; the phonics words were said after the audio, not read.

## L203 teacher.segments[20].say  votes=1
before: Our town map is done! You can say where people work, and read window, yellow, pillow, and shadow. Next, talk with Kiko! このあと キコちゃんと おはなし してみてね。See you soon!
- B [level] → Our town map is done! You can say where people work, and say window, yellow, pillow, and shadow. Next, talk with Kiko! このあと キコちゃんと おはなし してみてね。See you soon!
    No reading tasks for grade 1-2; the phonics words were said after the audio, not read.

## L203 teacher.segments[20].subtitleEn  votes=1
before: Our town map is done! You can say where people work, and read window, yellow, pillow, and shadow. Next, talk with Kiko! See you soon!
- B [level] → Our town map is done! You can say where people work, and say window, yellow, pillow, and shadow. Next, talk with Kiko! See you soon!
    No reading tasks for grade 1-2; the phonics words were said after the audio, not read. Keep subtitle = say.

## L203 teacher.segments[20].subtitleJa  votes=1
before: まちの ちずが できたね！ ひとが はたらく ばしょが いえて、window・yellow・pillow・shadow も よめたよ。このあと キコちゃんと おはなし してみてね。またね！
- B [level] → まちの ちずが できたね！ ひとが はたらく ばしょが いえて、window・yellow・pillow・shadow も いえたよ。このあと キコちゃんと おはなし してみてね。またね！
    No reading tasks for grade 1-2; the phonics words were said after the audio, not read.

## L204 conversation.rolePlay.turns[1].answers[1].reply.ja  votes=1
before: ちがうよ！ ヒント。どうぶつえんで はたらいているよ！
- B [kid] → おしい！ ヒント。どうぶつえんで はたらいているよ！
    Same as en.

## L204 teacher.segments[20].say  votes=1
before: What a fun show! You can ask, "Who is this?" You can ask for hints and guess jobs. You read ow words, too. Next, talk with Birimo! このあと ビリモと おはなし してみてね。Bye-bye!
- B [level] → What a fun show! You can ask, "Who is this?" You can ask for hints and guess jobs. You said ow words, too. Next, talk with Birimo! このあと ビリモと おはなし してみてね。Bye-bye!
    No reading tasks for grade 1-2; the phonics words were said after the audio, not read.

## L204 teacher.segments[20].subtitleEn  votes=1
before: What a fun show! You can ask, "Who is this?" You can ask for hints and guess jobs. You read ow words, too. Next, talk with Birimo! Bye-bye!
- B [level] → What a fun show! You can ask, "Who is this?" You can ask for hints and guess jobs. You said ow words, too. Next, talk with Birimo! Bye-bye!
    No reading tasks for grade 1-2; the phonics words were said after the audio, not read. Keep subtitle = say.

## L204 teacher.segments[20].subtitleJa  votes=1
before: たのしい ショー だったね！ Who is this? と きいて、ヒントを もらって、しごとを あてられたよ。ow の ことばも よめたね。このあと ビリモと おはなし してみてね。バイバイ！
- B [level] → たのしい ショー だったね！ Who is this? と きいて、ヒントを もらって、しごとを あてられたよ。ow の ことばも いえたね。このあと ビリモと おはなし してみてね。バイバイ！
    No reading tasks for grade 1-2; the phonics words were said after the audio, not read.

## L205 teacher.segments[20].say  votes=1
before: Great interview! You can ask about jobs, introduce people, and read oa and ow words. Next, talk with Haru! このあと ハルくんと おはなし してみてね。See you next time!
- B [level] → Great interview! You can ask about jobs, introduce people, and say oa and ow words. Next, talk with Haru! このあと ハルくんと おはなし してみてね。See you next time!
    No reading tasks for grade 1-2; the phonics words were said after the audio, not read.

## L205 teacher.segments[20].subtitleEn  votes=1
before: Great interview! You can ask about jobs, introduce people, and read oa and ow words. Next, talk with Haru! See you next time!
- B [level] → Great interview! You can ask about jobs, introduce people, and say oa and ow words. Next, talk with Haru! See you next time!
    No reading tasks for grade 1-2; the phonics words were said after the audio, not read. Keep subtitle = say.

## L205 teacher.segments[20].subtitleJa  votes=1
before: すてきな インタビュー！ しごとを きいて、ひとを しょうかい できて、oa と ow の ことばも よめたね。このあと ハルくんと おはなし してみてね。また こんど ね！
- B [level] → すてきな インタビュー！ しごとを きいて、ひとを しょうかい できて、oa と ow の ことばも いえたね。このあと ハルくんと おはなし してみてね。また こんど ね！
    No reading tasks for grade 1-2; the phonics words were said after the audio, not read.

## L205 teacher.segments[6].say  votes=1
before: Let's role-play! Today, I'm a vet. Riko asks, Hello! What do you do? I'm a vet. I work at an animal hospital. What do you do? は「おしごとは なんですか？」。
- C [tts] → Let's role-play! Today, I'm a vet. Riko asks, Hello! What do you do? I say, I'm a vet. I work at an animal hospital. What do you do? は「おしごとは なんですか？」。
    Heard aloud, 'I'm a vet' runs straight on from Riko's question; 'I say,' (as in L197/L209) marks the turn change.

## L206 teacher.segments[11].subtitleJa  votes=1
before: ほんものの スピーカーみたいに れんしゅう！ せすじを のばして たって。みんなの ほうを みて。せすじを ぴんと のばして、みんなの かおを みてね。
- B [ja] → ほんばんみたいに れんしゅう！ せすじを のばして たって。みんなの ほうを みて。せすじを ぴんと のばして、みんなの かおを みてね。
    スピーカー means a loudspeaker to Japanese kids, not a person giving a speech.

## L206 teacher.segments[0].say  votes=1
before: Hello, everyone! Today is a special day. We're writing speeches all about you! じぶんの ことを はなす スピーチを つくるよ。
- B [level] → Hello, everyone! Today is a special day. We're making speeches all about you! じぶんの ことを はなす スピーチを つくるよ。
    Grade 1 children do not write; subtitleJa already says つくる.

## L206 teacher.segments[0].subtitleEn  votes=1
before: Hello, everyone! Today is a special day. We're writing speeches all about you!
- B [level] → Hello, everyone! Today is a special day. We're making speeches all about you!
    Same as say.

## L206 conversation.rolePlay.turns[0].partner.en  votes=1
before: Let's write our speeches! First, say your name!
- B [level] → Let's make our speeches! First, say your name!
    No writing tasks for grade 1; the speech is made orally.

## L206 conversation.rolePlay.turns[0].partner.ja  votes=1
before: スピーチを かこう！ まず なまえを いって！
- B [level] → スピーチを つくろう！ まず なまえを いって！
    Same as en.

## L206 conversation.aiTask.starterEn  votes=1
before: Let's write our speeches! First, say your name!
- B [level] → Let's make our speeches! First, say your name!
    Same as rolePlay partner line.

## L206 teacher.segments[20].say  votes=1
before: Wonderful speeches! You can introduce yourself in four parts, and read train, play, tree, and sheep. Next, talk with Riko! このあと リコちゃんと おはなし してみてね。Bye for now!
- B [level] → Wonderful speeches! You can introduce yourself in four parts, and say train, play, tree, and sheep. Next, talk with Riko! このあと リコちゃんと おはなし してみてね。Bye for now!
    No reading tasks for grade 1-2; the phonics words were said after the audio, not read.

## L206 teacher.segments[20].subtitleEn  votes=1
before: Wonderful speeches! You can introduce yourself in four parts, and read train, play, tree, and sheep. Next, talk with Riko! Bye for now!
- B [level] → Wonderful speeches! You can introduce yourself in four parts, and say train, play, tree, and sheep. Next, talk with Riko! Bye for now!
    No reading tasks for grade 1-2; the phonics words were said after the audio, not read. Keep subtitle = say.

## L206 teacher.segments[20].subtitleJa  votes=1
before: すばらしい スピーチ！ 4つの パーツで じこしょうかいが できて、train・play・tree・sheep も よめたね。このあと リコちゃんと おはなし してみてね。またね！
- B [level] → すばらしい スピーチ！ 4つの パーツで じこしょうかいが できて、train・play・tree・sheep も いえたね。このあと リコちゃんと おはなし してみてね。またね！
    No reading tasks for grade 1-2; the phonics words were said after the audio, not read.

## L207 conversation.rolePlay.turns[0].answers[0].reply.en  votes=1
before: Math! You're smart!
- A [kid] → Math! Numbers are fun!
    US teachers avoid labeling kids 'smart' for liking a subject (fixed-mindset praise). The other replies praise the subject itself ('Music! La, la, la!').

## L207 conversation.rolePlay.turns[0].answers[0].reply.ja  votes=1
before: さんすう！ かしこいね！
- A [kid] → さんすう！ かずって たのしいね！
    Matches the EN fix.

## L207 conversation.rolePlay.turns[3].answers[1].reply.en  votes=1
before: I'm good at math!
- B [consistency] → I'm good at drawing!
    Kiko is the one good at drawing (L199/L200/L209); Haru is the math one in this lesson.

## L207 conversation.rolePlay.turns[3].answers[1].reply.ja  votes=1
before: さんすうが とくい！
- B [consistency] → えを かくのが とくい！
    Same as en.

## L207 teacher.segments[20].say  votes=1
before: Smooth sailing! You can talk about your schedule, your favorite subject, and what you're good at. And you can read ea and oa words. Next, talk with Kiko! このあと キコちゃんと おはなし してみてね。See you!
- B [level] → Smooth sailing! You can talk about your schedule, your favorite subject, and what you're good at. And you can say ea and oa words. Next, talk with Kiko! このあと キコちゃんと おはなし してみてね。See you!
    No reading tasks for grade 1-2; the phonics words were said after the audio, not read.

## L207 teacher.segments[20].subtitleEn  votes=1
before: Smooth sailing! You can talk about your schedule, your favorite subject, and what you're good at. And you can read ea and oa words. Next, talk with Kiko! See you!
- B [level] → Smooth sailing! You can talk about your schedule, your favorite subject, and what you're good at. And you can say ea and oa words. Next, talk with Kiko! See you!
    No reading tasks for grade 1-2; the phonics words were said after the audio, not read.

## L207 teacher.segments[20].subtitleJa  votes=1
before: じゅんちょうな ふなたび！ じかんわり、すきな きょうか、とくいな ことが はなせるよ。ea と oa の ことばも よめたね。このあと キコちゃんと おはなし してみてね。またね！
- B [ja] → すいすい ふなたび！ じかんわり、すきな きょうか、とくいな ことが はなせるよ。ea と oa の ことばも いえたね。このあと キコちゃんと おはなし してみてね。またね！
    じゅんちょう is too hard for a 6-year-old; also no reading tasks.

## L207 teacher.segments[9].say  votes=1
before: Sound time! E, A says ee. O, A says oh. ea は「イー」、oa は「オウ」。R, ea, d. Read!
- C [tts] → Sound time! E, A says ee. O, A says oh. ea は「イー」、oa は「オウ」。R, ee, d. Read!
    Cluster 'ea' in an English blend will be spelled or misread; write the sound 'ee'.

## L207 teacher.segments[10].say  votes=1
before: T, oa, s, t, toast. T, ea, ch, teach. C, oa, ch, coach. Your turn! Read, toast, teach, coach! あなたの ばん！
- C [tts] → T, oh, s, t, toast. T, ee, ch, teach. C, oh, ch, coach. Your turn! Read, toast, teach, coach! あなたの ばん！
    Clusters 'oa'/'ea' in blends will be spelled or misread by TTS; write 'oh'/'ee'.

## L208 teacher.segments[20].say  votes=1
before: What a show! You can make he and she quizzes, use her, and read mail, queen, goat, and yellow. Next, talk with Birimo! このあと ビリモと おはなし してみてね。Bye-bye!
- B [level] → What a show! You can make he and she quizzes, use her, and say mail, queen, goat, and yellow. Next, talk with Birimo! このあと ビリモと おはなし してみてね。Bye-bye!
    No reading tasks for grade 1-2; the phonics words were said after the audio, not read.

## L208 teacher.segments[20].subtitleEn  votes=1
before: What a show! You can make he and she quizzes, use her, and read mail, queen, goat, and yellow. Next, talk with Birimo! Bye-bye!
- B [level] → What a show! You can make he and she quizzes, use her, and say mail, queen, goat, and yellow. Next, talk with Birimo! Bye-bye!
    No reading tasks for grade 1-2; the phonics words were said after the audio, not read. Keep subtitle = say.

## L208 teacher.segments[20].subtitleJa  votes=1
before: すごい ショー だったね！ he と she の クイズが つくれて、her も つかえて、mail・queen・goat・yellow も よめたね。このあと ビリモと おはなし してみてね。バイバイ！
- B [level] → すごい ショー だったね！ he と she の クイズが つくれて、her も つかえて、mail・queen・goat・yellow も いえたね。このあと ビリモと おはなし してみてね。バイバイ！
    No reading tasks for grade 1-2; the phonics words were said after the audio, not read.

## L208 teacher.segments[7].say  votes=1
before: Her birthday is October 10th. Haru presses the buzzer. I know! This is Ms. Emma! That's right! Good job, Haru! あたり！ わたしの こと だったね。
- C [consistency] → Birimo says, Her birthday is October 10th. Haru presses the buzzer. I know! This is Ms. Emma! I say, That's right! Good job, Haru! あたり！ わたしの こと だったね。
    Without speaker tags, the voiced line runs Birimo's hint, Haru's guess and Emma's praise together.

## L209 teacher.segments[20].say  votes=1
before: Rehearsal complete! We practiced together. You can ask kindly: "Speak louder, please." You can cheer: "You can do it!" You read long words, too. Next, talk with Haru! このあと ハルくんと おはなし してみてね。See you at the show!
- B [level] → Rehearsal complete! We practiced together. You can ask kindly: "Speak louder, please." You can cheer: "You can do it!" You said long words, too. Next, talk with Haru! このあと ハルくんと おはなし してみてね。See you at the show!
    No reading tasks for grade 1-2; the phonics words were said after the audio, not read.

## L209 teacher.segments[20].subtitleEn  votes=1
before: Rehearsal complete! We practiced together. You can ask kindly: "Speak louder, please." You can cheer: "You can do it!" You read long words, too. Next, talk with Haru! See you at the show!
- B [level] → Rehearsal complete! We practiced together. You can ask kindly: "Speak louder, please." You can cheer: "You can do it!" You said long words, too. Next, talk with Haru! See you at the show!
    No reading tasks for grade 1-2; the phonics words were said after the audio, not read. Keep subtitle = say.

## L209 teacher.segments[20].subtitleJa  votes=1
before: リハーサル かんりょう！ いっしょに れんしゅう できて、Speak louder, please. で やさしく たのめて、You can do it! で おうえん できたね。ながい ことばも よめたよ。このあと ハルくんと おはなし してみてね。はっぴょうかいで あおうね！
- B [level] → リハーサル かんりょう！ いっしょに れんしゅう できて、Speak louder, please. で やさしく たのめて、You can do it! で おうえん できたね。ながい ことばも いえたよ。このあと ハルくんと おはなし してみてね。はっぴょうかいで あおうね！
    No reading tasks for grade 1-2; the phonics words were said after the audio, not read.

## L210 recap.highlightsJa[2]  votes=1
before: ぼいんチーム 6つを よみわけられたよ。ワールド8では oo ou ow oi oy igh ie を ならうよ！
- B [level] → ぼいんチーム 6つを ききわけられたよ。ワールド8では oo ou ow oi oy igh ie を ならうよ！
    No reading tasks for grade 1-2; the phonics words were said after the audio, not read.
