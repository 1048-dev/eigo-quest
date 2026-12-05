# FINAL 3 内容レビュー: ワールド7（レッスン 181〜210・小1〜小2）

- 日付: 2026-12-06
- やりかた: ワールド1〜6 と おなじ（3人 × 前半・後半）。L201 から 2年生（BRIEF に「L201〜400 は 2年生。きまりは おなじ」を たした）。
- 指摘 235（欄 181・2人 いじょう 42・客観 79）→ レビューの なおし **47**＋漢字・ひづけの 一括なおし。指摘の ぜんぶは `findings-07.md`。

## おもな なおし
- **ひづけの よみ**（A+B・客観）: 「5がつ 5にち」「6がつ 2にち」「10がつ 10にち」「12がつ 8にち」→ いつか・ふつか・とおか・ようか（ことばの 訳・かいわ・字幕。L187〜L210。`fixDateReading`）。L188 teacherScript の 1日・2日… → ついたち・ふつか・みっか・よっか。
- **L188**: 「From four, just add th」は fifth（five＋th では ない）と むじゅん（A+B・客観）→ 「they end in th」「4からは おわりが th に なるよ」。
- **L181・L206・L210 の「小5」「5ねんせいぜんはん」**（3人・客観）→ 「あたらしい テーマ」「ワールド7の まとめ」「ワールド7 はっぴょうかい」。
- **L191**: あいては キコ なのに リコの セリフ（りかと うみの いきもの。A+B・客観）→ キコの「さんすうと えいご」。
- **L205**: 子どもは はなした だけ なのに「Great writing!」（A+B・客観）→ 「I'll write that down!／かいて おくね！」。L206「Write it down!」→「Put it in your speech!」（2年生に かかせない）。
- **L187**: だれの たんじょうびでも ないのに「Happy birthday, everyone!」（A・客観）→ Birthdays are fun!
- **だれの ことばか**（2〜3人）: L182「She asks,」、L201「Kiko asks,」、L204「Birimo says,」を たした。
- **L197**: まねする 文を めあての「He can't swim. But he can jump high.」に（A+B）。L197・L198 の ja に「とべない」「うたえない」が なかった（B・客観）。
- **声**: L201〜L204 の「Sn, ow, snow」などの ow（Ow!＝アウ と よまれる）→ oh、「Win, dow」→ doe（C・客観）。
- そのほか: L196 字幕の おなじ 文の くりかえし、L204「No!」→「Not a teacher!」、L209「たすける」→「たのむ」、L210「ともだちを しょうかい」→ こたえは きょうだい なので「だれかを」。

## なおさなかった おもな もの
- **L188 キコの たんじょうび**（A・客観）: L187・L190 は 12がつ ようか、L188 は 7がつ みっか。L188 の めあての 文「My birthday is July 3rd.」が キコの セリフ なので、かえると めあてと ずれる → BACKLOG。
- **ai・ay・ee・oa の 声**（C・客観 1人）: 「r, ai, n」の ai は「アイ」、ay は「aye」と よまれる。ワールド7〜8 の フォニックスの ほとんどの 回に ある ので、1行ずつ ではなく 声を つくる まえに コード（`cleanForSpeech`）で まとめて なおす（BACKLOG）。IPA（/eɪ/ など）も おなじ。
- L190「5がつの たんじょうびは いくつ？」（A。こたえ 4 の ときは いっしょに かぞえる 返事が ある）。L207・L199 の 🧪／🔬・👩‍🍳／🍳 の えの にかよい（A+B。コードの えの えらびかた → BACKLOG）。

## なおした 欄（レビュー 47）

| L | 欄 | before | after | 理由 |
|---:|---|---|---|---|
| 181 | `teacherScript` | ワールド7「ひかりの島」へ ようこそ！ここからは 小5の テーマ。まずは じこしょうかい。「My name is ～.」で なまえを いおう。あいてには「Nice to meet you.」 | ワールド7「ひかりの島」へ ようこそ！ここからは あたらしい テーマ。まずは じこしょうかい。「My name is ～.」で なまえを いおう。あいてには「Nice to meet you.」 | objective(B): 2年生の 子に「小5」（漢字も） |
| 182 | `teacher.segments[6].say` | Riko is writing the cards. What's your name? Birimo says, My name is Birimo. Riko holds her pen. How do you spell it? つづりが わからないと かけないね。 | Riko is writing the cards. She asks, What's your name? Birimo says, My name is Birimo. Riko holds her pen. How do you spell it? つづりが わからないと かけないね。 | A+B: だれが きいて いるか わからない |
| 182 | `teacher.segments[6].subtitleEn` | Riko is writing the cards. What's your name? Birimo says, My name is Birimo. Riko holds her pen. How do you spell it? | Riko is writing the cards. She asks, What's your name? Birimo says, My name is Birimo. Riko holds her pen. How do you spell it? | A+B: おなじ |
| 187 | `conversation.lines[4].en` | Wow! Happy birthday, everyone! | Wow! Birthdays are fun! | objective(A): きょうは だれの たんじょうびでも ない（インタビュー） |
| 187 | `conversation.lines[4].ja` | わあ！みんな おめでとう！ | わあ！たんじょうびって たのしいね！ | objective(A): おなじ |
| 187 | `teacher.segments[7].say` | Birimo stands tall. My birthday is February 29th! It's a special day. Kiko claps. Wow! Happy birthday, everyone! 2がつ 29にちは 4ねんに 1かい だけ！ | Birimo stands tall. My birthday is February 29th! It's a special day. Kiko claps. Wow! Birthdays are fun! 2がつ 29にちは 4ねんに 1かい だけ！ | objective(A): おなじ |
| 187 | `teacher.segments[7].subtitleJa` | ビリモが むねを はる。「ぼくは 2がつ 29にち！とくべつな ひなんだ。」 キコちゃんが はくしゅ。「わあ！みんな おめでとう！」 2がつ 29にちは 4ねんに 1かい だけ！ | ビリモが むねを はる。「ぼくは 2がつ 29にち！とくべつな ひなんだ。」 キコちゃんが はくしゅ。「わあ！たんじょうびって たのしいね！」 2がつ 29にちは 4ねんに 1かい だけ！ | objective(A): おなじ |
| 187 | `teacher.segments[7].subtitleEn` | Birimo stands tall. My birthday is February 29th! It's a special day. Kiko claps. Wow! Happy birthday, everyone! | Birimo stands tall. My birthday is February 29th! It's a special day. Kiko claps. Wow! Birthdays are fun! | objective(A): おなじ |
| 188 | `teacherScript` | ひづけの いいかた！ 1日は first、2日は second、3日は third。4日からは fourth、fifth のように th が つくよ。 | ひづけの いいかた！ ついたちは first、ふつかは second、みっかは third。よっかからは fourth、fifth のように th が つくよ。 | objective(A+B+C): 漢字（ひづけの よみ） |
| 188 | `teacher.segments[8].say` | Here's the trick. First, second, and third are special words. From four, just add th. Fourth, fifth. 4からは th を つけるよ。 | Here's the trick. First, second, and third are special words. From four, they end in th. Fourth, fifth. 4からは おわりが th に なるよ。 | objective(A+B): five は fiveth では なく fifth（th を つける だけ では ない） |
| 188 | `teacher.segments[8].subtitleJa` | コツ：first、second、third は とくべつな ことば。4からは th を つけるだけ。fourth、fifth。4からは th を つけるよ。 | コツ：first、second、third は とくべつな ことば。4からは おわりが th に なるよ。fourth、fifth。 | objective(A+B): おなじ・おなじ 文の くりかえしも けす |
| 188 | `teacher.segments[8].subtitleEn` | Here's the trick. First, second, and third are special words. From four, just add th. Fourth, fifth. | Here's the trick. First, second, and third are special words. From four, they end in th. Fourth, fifth. | objective(A+B): おなじ |
| 191 | `conversation.rolePlay.turns[1].answers[0].reply.en` | I like science! I like sea animals! | I like math and English! | objective(A+B): あいては キコ。これは リコの セリフ（かいわでは キコは さんすうと えいご） |
| 191 | `conversation.rolePlay.turns[1].answers[0].reply.ja` | りかが すき！ うみの いきものが すき！ | さんすうと えいごが すき！ | objective(A+B): おなじ |
| 196 | `teacher.segments[8].subtitleJa` | ポイント。Can you ＋ うごき？ こたえは Yes, I can. か No, I can't. No, I can't. でも だいじょうぶ！ そのあと できる ことを いおう。できない ことが あっても だいじょうぶ。 | ポイント。Can you ＋ うごき？ こたえは Yes, I can. か No, I can't. そのあと できる ことを いおう。できない ことが あっても だいじょうぶ。 | A+B: おなじ 文と だいじょうぶ の くりかえし |
| 197 | `teacher.segments[15].say` | No, he can't. But he can jump high. | He can't swim. But he can jump high. | A+B: まねする 文は めあての He can't swim.（といかけ なしの No, he can't. は わかりにくい） |
| 197 | `teacher.segments[15].subtitleEn` | No, he can't. But he can jump high. | He can't swim. But he can jump high. | A+B: おなじ |
| 197 | `teacher.segments[15].subtitleJa` | 「ううん、およげない。でも たかく とべるよ。」 | 「かれは およげない。でも たかく とべるよ。」 | A+B: おなじ |
| 197 | `conversation.rolePlay.turns[2].answers[1].ja` | ううん。でも ダンスが できる。 | ううん、とべない。でも ダンスが できる。 | objective(B): ja に he can't が ない |
| 198 | `conversation.rolePlay.turns[3].answers[1].ja` | ううん。えが かけるよ。 | ううん、うたえない。えが かけるよ。 | objective(B): ja に she can't が ない |
| 201 | `teacher.segments[7].say` | Who is she? Riko says, She is a doctor. She is kind. やさしい おいしゃさん。Then Birimo says, And she is a teacher! Hello, Ms. Emma! That's me! | Kiko asks, Who is she? Riko says, She is a doctor. She is kind. やさしい おいしゃさん。Then Birimo says, And she is a teacher! Hello, Ms. Emma! That's me! | A+B+C: だれの ことばか わからない（かいわでは キコ） |
| 201 | `teacher.segments[7].subtitleEn` | Who is she? Riko says, She is a doctor. She is kind. Then Birimo says, And she is a teacher! Hello, Ms. Emma! That's me! | Kiko asks, Who is she? Riko says, She is a doctor. She is kind. Then Birimo says, And she is a teacher! Hello, Ms. Emma! That's me! | A+B+C: おなじ |
| 201 | `teacher.segments[7].subtitleJa` | 「あの ひとは？」リコちゃん「おいしゃさん。やさしいよ。」ビリモ「そして かのじょは せんせい！ こんにちは、エマせんせい！」わたしだ！ | キコちゃん「あの ひとは？」リコちゃん「おいしゃさん。やさしいよ。」ビリモ「そして かのじょは せんせい！ こんにちは、エマせんせい！」わたしだ！ | A+B+C: おなじ |
| 201 | `teacher.segments[10].say` | Let's blend. Sn, ow, snow. Gr, ow, grow. Sl, ow, slow. Sh, ow, show. Your turn! あなたの ばん！ ゆっくり つなげてね。 | Let's blend. Sn, oh, snow. Gr, oh, grow. Sl, oh, slow. Sh, oh, show. Your turn! あなたの ばん！ ゆっくり つなげてね。 | objective(C): ow だけだと 声が「アウ（Ow!）」と よむ（この 回は オウ） |
| 202 | `teacher.segments[10].say` | L, ow, low. R, ow, row. Bl, ow, blow. Gl, ow, glow. Now you! あなたの ばん！ くちを まるく してね。 | L, oh, low. R, oh, row. Bl, oh, blow. Gl, oh, glow. Now you! あなたの ばん！ くちを まるく してね。 | objective(C): おなじ |
| 203 | `teacher.segments[9].say` | Sound time! Today we have long words. 2つに わけて よもう。Win, dow. Window. The end says oh. おわりの ow は「オウ」。 | Sound time! Today we have long words. 2つに わけて よもう。Win, doe. Window. The end says oh. おわりの ow は「オウ」。 | objective(C): dow だけだと「ダウ」と よまれる |
| 203 | `teacher.segments[10].say` | Yel, low, yellow. Pil, low, pillow. Sha, dow, shadow. Your turn! Window, yellow, pillow, shadow! あなたの ばん！ | Yel, low, yellow. Pil, low, pillow. Sha, doe, shadow. Your turn! Window, yellow, pillow, shadow! あなたの ばん！ | objective(C): おなじ |
| 204 | `teacher.segments[9].say` | Sound time! O, W says oh again. ow は「オウ」。B, ow, l. Bowl! | Sound time! O, W says oh again. ow は「オウ」。B, oh, l. Bowl! | objective(C): ow は Ow!（アウ）と よまれる |
| 204 | `teacher.segments[10].say` | Gr, ow, n, grown. Th, r, ow, throw. Be, low, below. Your turn! Bowl, grown, throw, below! あなたの ばん！ | Gr, oh, n, grown. Th, r, oh, throw. Be, low, below. Your turn! Bowl, grown, throw, below! あなたの ばん！ | objective(C): おなじ |
| 204 | `teacher.segments[7].say` | She works at a zoo. She can feed the animals. Kiko shouts, She is a zookeeper! That's right! Next one. He works at a police station. つぎの こたえ、わかるかな？ | Birimo says, She works at a zoo. She can feed the animals. Kiko shouts, She is a zookeeper! Birimo says, That's right! Next one. He works at a police station. つぎの こたえ、わかるかな？ | A+C: ビリモの ヒントが エマせんせいの ことばに きこえる |
| 204 | `teacher.segments[7].subtitleEn` | She works at a zoo. She can feed the animals. Kiko shouts, She is a zookeeper! That's right! Next one. He works at a police station. | Birimo says, She works at a zoo. She can feed the animals. Kiko shouts, She is a zookeeper! Birimo says, That's right! Next one. He works at a police station. | A+C: おなじ |
| 204 | `teacher.segments[7].subtitleJa` | 「どうぶつえんで はたらいているよ。どうぶつに えさを あげられる。」キコちゃん「しいくいんさんだ！」「せいかい！ つぎ。かれは けいさつしょで はたらいているよ。」つぎの こたえ、わかるかな？ | ビリモ「どうぶつえんで はたらいているよ。どうぶつに えさを あげられる。」キコちゃん「しいくいんさんだ！」「せいかい！ つぎ。かれは けいさつしょで はたらいているよ。」つぎの こたえ、わかるかな？ | A+C: おなじ |
| 204 | `teacher.segments[7].subtitleJa` | ビリモ「どうぶつえんで はたらいているよ。どうぶつに えさを あげられる。」キコちゃん「しいくいんさんだ！」「せいかい！ つぎ。かれは けいさつしょで はたらいているよ。」つぎの こたえ、わかるかな？ | ビリモ「どうぶつえんで はたらいているよ。どうぶつに えさを あげられる。」キコちゃん「しいくいんさんだ！」ビリモ「せいかい！ つぎ。かれは けいさつしょで はたらいているよ。」つぎの こたえ、わかるかな？ | A+C: おなじ |
| 204 | `conversation.rolePlay.turns[1].answers[1].reply.en` | No! Here's a hint. She works at a zoo! | Not a teacher! Here's a hint. She works at a zoo! | A+B: 子どもの あてずっぽうに「No!」だけは きつい |
| 205 | `conversation.rolePlay.turns[3].answers[1].reply.en` | Yes! Great writing! | Yes! I'll write that down! | objective(A+B): 子どもは はなした だけ（かいて いない）。かくのは しんぶんを つくる ハル |
| 205 | `conversation.rolePlay.turns[3].answers[1].reply.ja` | そう！ じょうずに かけたね！ | そう！ かいて おくね！ | objective(A+B): おなじ |
| 206 | `teacherScript` | 小5前半の まとめが はじまるよ！ じこしょうかい スピーチを つくろう。なまえ → たんじょうび → すきな もの → できる こと。 | ワールド7の まとめが はじまるよ！ じこしょうかい スピーチを つくろう。なまえ → たんじょうび → すきな もの → できる こと。 | objective(A+B+C): 2年生の 子に「小5」・漢字 |
| 206 | `conversation.rolePlay.turns[1].answers[1].reply.en` | Good! Write it down! | Good! Put it in your speech! | A+B: 2年生に かく ことを もとめない |
| 206 | `conversation.rolePlay.turns[1].answers[1].reply.ja` | いいね！ かいて おこう！ | いいね！ スピーチに いれよう！ | A+B: おなじ |
| 209 | `teacher.segments[8].subtitleJa` | ポイント：Speak louder, please. は やさしく たすける いいかた。You can do it! は おうえん。please を つけると やさしい いいかたに なるよ。 | ポイント：Speak louder, please. は やさしく たのむ いいかた。You can do it! は おうえん。please を つけると やさしい いいかたに なるよ。 | objective(B): say は a kind way to ask（たのむ） |
| 210 | `teacherScript` | Congratulations! ワールド7 さいごの レッスン！まずは スピード TPR。そのあと 小5前半 はっぴょうかい。なまえ・たんじょうび・すきな きょうか・ともだち しょうかい、ぜんぶ つかおう！つぎは ボスせんだよ。 | Congratulations! ワールド7 さいごの レッスン！まずは スピード TPR。そのあと ワールド7 はっぴょうかい。なまえ・たんじょうび・すきな きょうか・ともだち しょうかい、ぜんぶ つかおう！つぎは ボスせんだよ。 | objective(A+B+C): 2年生の 子に「小5」・漢字 |
| 210 | `school.topic` | まとめ：5ねんせいぜんはん はっぴょうかい（ワールド7 ぜんぶ） | まとめ：はっぴょうかい（ワールド7 ぜんぶ） | objective: おなじ（ワールド4・6 と おなじ） |
| 210 | `conversation.scene` | The Grade 5 show at the lighthouse on the Island of Light | The World 7 show at the lighthouse on the Island of Light | objective(A+B): おなじ |
| 210 | `conversation.sceneJa` | ひかりのしまの とうだいで 5ねんせいぜんはん はっぴょうかい | ひかりのしまの とうだいで ワールド7 はっぴょうかい | objective(A+B+C): おなじ |
| 210 | `teacher.segments[10].subtitleJa` | rain、play。tree、sea。boat、snow。あなたの ばん！ ぜんぶ よんでみよう。 | rain、play。tree、sea。boat、snow。あなたの ばん！ ぜんぶ いってみよう。 | objective(B): 声は まねして いう だけ（よむ かだいに しない） |
| 210 | `conversation.rolePlay.turns[4].partner.en` | Now introduce a friend! | Now introduce someone! | objective(B): こたえは きょうだいの しょうかい |
| 210 | `conversation.rolePlay.turns[4].partner.ja` | こんどは ともだちを しょうかいして！ | こんどは だれかを しょうかいして！ | objective(B): おなじ |

## 漢字・ひづけの 一括なおし（`scripts/content-kana-sweep.ts`・52）

| L | 欄 | before | after | 理由 |
|---:|---|---|---|---|
| 181 | `teacherScript` | ワールド7「ひかりの島」へ ようこそ！ここからは あたらしい テーマ。まずは じこしょうかい。「My name is ～.」で なまえを いおう。あいてには「Nice to meet you.」 | ワールド7「ひかりのしま」へ ようこそ！ここからは あたらしい テーマ。まずは じこしょうかい。「My name is ～.」で なまえを いおう。あいてには「Nice to meet you.」 | 漢字（1・2年生は かなだけ）: ひかりの島 |
| 185 | `teacherScript` | まとめの 日！ なまえカードを つかって じこしょうかい。「My name is Kiko. I like cats.」 つづりも きいてみよう。 | まとめの ひ！ なまえカードを つかって じこしょうかい。「My name is Kiko. I like cats.」 つづりも きいてみよう。 | 漢字（1・2年生は かなだけ）: の 日 |
| 185 | `teacher.segments[0].say` | Hello, beach friends! Listen. Splash, splash! The waves are singing. きょうは はまべで まとめの 日。 Let's swap name cards! | Hello, beach friends! Listen. Splash, splash! The waves are singing. きょうは はまべで まとめの ひ。 Let's swap name cards! | 漢字（1・2年生は かなだけ）: の 日 |
| 187 | `school.expressions[1].ja` | たんじょうびは 5がつ 5にち。 | たんじょうびは 5がつ いつか。 | 漢字（1・2年生は かなだけ）: ひづけの よみ |
| 187 | `conversation.lines[1].ja` | 5がつ 5にち です。 | 5がつ いつか です。 | 漢字（1・2年生は かなだけ）: ひづけの よみ |
| 187 | `conversation.lines[2].ja` | わたしは 6がつ 2にち。ビリモの たんじょうびは いつ？ | わたしは 6がつ ふつか。ビリモの たんじょうびは いつ？ | 漢字（1・2年生は かなだけ）: ひづけの よみ |
| 187 | `teacher.segments[1].subtitleJa` | きょうの ゴール：「たんじょうびは いつ？」「たんじょうびは 5がつ 5にち。」 5th は fifth と よむよ。 | きょうの ゴール：「たんじょうびは いつ？」「たんじょうびは 5がつ いつか。」 5th は fifth と よむよ。 | 漢字（1・2年生は かなだけ）: ひづけの よみ |
| 187 | `teacher.segments[6].subtitleJa` | インタビューの じかん！「ハル、たんじょうびは いつ？」 ハルくんが にこっ。「5がつ 5にち です。」 リコちゃん「わたしは 6がつ 2にち。ビリモの たんじょうびは いつ？」 2nd は second と よむよ。 | インタビューの じかん！「ハル、たんじょうびは いつ？」 ハルくんが にこっ。「5がつ いつか です。」 リコちゃん「わたしは 6がつ ふつか。ビリモの たんじょうびは いつ？」 2nd は second と よむよ。 | 漢字（1・2年生は かなだけ）: ひづけの よみ |
| 187 | `teacher.segments[15].subtitleJa` | 「たんじょうびは 5がつ 5にち。」 | 「たんじょうびは 5がつ いつか。」 | 漢字（1・2年生は かなだけ）: ひづけの よみ |
| 187 | `teacher.segments[17].say` | Your turn! My birthday is... ほんとうの 日でなくても いいよ。 すきな 日で いってね。 | Your turn! My birthday is... ほんとうの ひで なくても いいよ。 すきな ひで いってね。 | 漢字（1・2年生は かなだけ）: 日でなくても・日で |
| 188 | `school.expressions[0].ja` | たんじょうびは 7がつ 3にち。 | たんじょうびは 7がつ みっか。 | 漢字（1・2年生は かなだけ）: ひづけの よみ |
| 188 | `conversation.lines[0].ja` | わたしの たんじょうびは 7がつ 3にち。 | わたしの たんじょうびは 7がつ みっか。 | 漢字（1・2年生は かなだけ）: ひづけの よみ |
| 188 | `conversation.lines[1].ja` | 7がつ 3にち？ぼくは 5がつ 5にち。ぼくが さき！ | 7がつ みっか？ぼくは 5がつ いつか。ぼくが さき！ | 漢字（1・2年生は かなだけ）: ひづけの よみ |
| 188 | `conversation.lines[2].ja` | わたしは 6がつ 2にち。2ばんめ。 | わたしは 6がつ ふつか。2ばんめ。 | 漢字（1・2年生は かなだけ）: ひづけの よみ |
| 188 | `teacher.segments[1].subtitleJa` | きょうの ゴール：ひづけ！ ついたち、ふつか、みっか、よっか、いつか。「たんじょうびは 7がつ 3にち。」 ひづけの いいかたを おぼえよう。 | きょうの ゴール：ひづけ！ ついたち、ふつか、みっか、よっか、いつか。「たんじょうびは 7がつ みっか。」 ひづけの いいかたを おぼえよう。 | 漢字（1・2年生は かなだけ）: ひづけの よみ |
| 188 | `teacher.segments[6].subtitleJa` | ゲーム スタート！ キコちゃん「わたしの たんじょうびは 7がつ 3にち。」 ハルくん「7がつ 3にち？ぼくは 5がつ 5にち。ぼくが さき！」 5がつは 7がつより さき だね。 | ゲーム スタート！ キコちゃん「わたしの たんじょうびは 7がつ みっか。」 ハルくん「7がつ みっか？ぼくは 5がつ いつか。ぼくが さき！」 5がつは 7がつより さき だね。 | 漢字（1・2年生は かなだけ）: ひづけの よみ |
| 188 | `teacher.segments[7].subtitleJa` | リコちゃん「わたしは 6がつ 2にち。2ばんめ。」 キコちゃんが わらう。「じゃあ わたしは 3ばんめ！」 じゅんばんに ならべたね。 | リコちゃん「わたしは 6がつ ふつか。2ばんめ。」 キコちゃんが わらう。「じゃあ わたしは 3ばんめ！」 じゅんばんに ならべたね。 | 漢字（1・2年生は かなだけ）: ひづけの よみ |
| 188 | `teacher.segments[14].subtitleJa` | まねして いってね。「たんじょうびは 7がつ 3にち。」 | まねして いってね。「たんじょうびは 7がつ みっか。」 | 漢字（1・2年生は かなだけ）: ひづけの よみ |
| 188 | `teacher.segments[17].say` | Your turn! My birthday is, the month, then the date. ほんとうの 日でなくても いいよ。 | Your turn! My birthday is, the month, then the date. ほんとうの ひで なくても いいよ。 | 漢字（1・2年生は かなだけ）: 日でなくても |
| 190 | `school.expressions[0].ja` | たんじょうびは 10がつ 10にち。 | たんじょうびは 10がつ とおか。 | 漢字（1・2年生は かなだけ）: ひづけの よみ |
| 190 | `school.expressions[1].ja` | たんじょうびは いつ？ ― 6がつ 2にち。 | たんじょうびは いつ？ ― 6がつ ふつか。 | 漢字（1・2年生は かなだけ）: ひづけの よみ |
| 190 | `conversation.lines[0].ja` | たんじょうび カレンダーを つくろう！せんせいは 10がつ 10にち。 | たんじょうび カレンダーを つくろう！せんせいは 10がつ とおか。 | 漢字（1・2年生は かなだけ）: ひづけの よみ |
| 190 | `conversation.lines[2].ja` | 5がつ 5にち。こどもの ひ！ | 5がつ いつか。こどもの ひ！ | 漢字（1・2年生は かなだけ）: ひづけの よみ |
| 190 | `conversation.lines[3].ja` | わたしは 12がつ 8にち。ふゆだよ。 | わたしは 12がつ ようか。ふゆだよ。 | 漢字（1・2年生は かなだけ）: ひづけの よみ |
| 190 | `teacher.segments[1].subtitleJa` | きょうの ゴール：きいて こたえる。「たんじょうびは いつ？」「たんじょうびは 10がつ 10にち。」 ききあって、カレンダーを うめよう。 | きょうの ゴール：きいて こたえる。「たんじょうびは いつ？」「たんじょうびは 10がつ とおか。」 ききあって、カレンダーを うめよう。 | 漢字（1・2年生は かなだけ）: ひづけの よみ |
| 190 | `teacher.segments[6].say` | I'll go first. Let's make a birthday calendar! My birthday is October 10th. Riko asks, When is your birthday, Haru? My birthday is May 5th. It's Children's Day! こどもの日 だね。 | I'll go first. Let's make a birthday calendar! My birthday is October 10th. Riko asks, When is your birthday, Haru? My birthday is May 5th. It's Children's Day! こどもの ひ だね。 | 漢字（1・2年生は かなだけ）: こどもの日 |
| 190 | `teacher.segments[6].subtitleJa` | せんせいから。「たんじょうび カレンダーを つくろう！せんせいは 10がつ 10にち。」 リコちゃん「ハルの たんじょうびは いつ？」「5がつ 5にち。こどもの ひ！」 こどもの ひ だね。 | せんせいから。「たんじょうび カレンダーを つくろう！せんせいは 10がつ とおか。」 リコちゃん「ハルの たんじょうびは いつ？」「5がつ いつか。こどもの ひ！」 こどもの ひ だね。 | 漢字（1・2年生は かなだけ）: ひづけの よみ |
| 190 | `teacher.segments[7].subtitleJa` | キコちゃん「わたしは 12がつ 8にち。ふゆだよ。」 ビリモが さいごの ほしを はる。「みて！カレンダーが できた！」 みんなの たんじょうびが そろったね。 | キコちゃん「わたしは 12がつ ようか。ふゆだよ。」 ビリモが さいごの ほしを はる。「みて！カレンダーが できた！」 みんなの たんじょうびが そろったね。 | 漢字（1・2年生は かなだけ）: ひづけの よみ |
| 190 | `teacher.segments[8].subtitleJa` | おまけの ポイント：リコちゃんの たんじょうびは 6がつ 2にち。リコちゃんに いおう。「たんじょうびは なつだね！」 in summer は「なつに」という いみ だよ。 | おまけの ポイント：リコちゃんの たんじょうびは 6がつ ふつか。リコちゃんに いおう。「たんじょうびは なつだね！」 in summer は「なつに」という いみ だよ。 | 漢字（1・2年生は かなだけ）: ひづけの よみ |
| 190 | `teacher.segments[15].subtitleJa` | 「たんじょうびは 10がつ 10にち。」 | 「たんじょうびは 10がつ とおか。」 | 漢字（1・2年生は かなだけ）: ひづけの よみ |
| 190 | `teacher.segments[17].say` | Your turn! My birthday is... ほんとうの 日でなくても いいよ。 | Your turn! My birthday is... ほんとうの ひで なくても いいよ。 | 漢字（1・2年生は かなだけ）: 日でなくても |
| 193 | `teacherScript` | 1日の じかんわりを いってみよう。「I have math and art on Wednesday.」 きくときは「Do you have music on Thursday?」 | 1にちの じかんわりを いってみよう。「I have math and art on Wednesday.」 きくときは「Do you have music on Thursday?」 | 漢字（1・2年生は かなだけ）: 1日 |
| 202 | `teacher.segments[0].say` | Good morning, everyone! Sniff, sniff. Mmm, can you smell that? Fresh bread! Let's visit the island bakery. 島の パンやさんへ いこう！ いい におい！ | Good morning, everyone! Sniff, sniff. Mmm, can you smell that? Fresh bread! Let's visit the island bakery. しまの パンやさんへ いこう！ いい におい！ | 漢字（1・2年生は かなだけ）: 島 |
| 206 | `school.expressions[0].ja` | わたしの なまえは リコ。たんじょうびは 6がつ 2にち。 | わたしの なまえは リコ。たんじょうびは 6がつ ふつか。 | 漢字（1・2年生は かなだけ）: ひづけの よみ |
| 206 | `conversation.lines[1].ja` | わたしは リコ。たんじょうびは 6がつ 2にち。おんがくが すき。ピアノが ひけるよ。 | わたしは リコ。たんじょうびは 6がつ ふつか。おんがくが すき。ピアノが ひけるよ。 | 漢字（1・2年生は かなだけ）: ひづけの よみ |
| 206 | `conversation.lines[2].ja` | ぼくは ハル。たんじょうびは 5がつ 5にち。はやく はしれる。きいてくれて ありがとう！ | ぼくは ハル。たんじょうびは 5がつ いつか。はやく はしれる。きいてくれて ありがとう！ | 漢字（1・2年生は かなだけ）: ひづけの よみ |
| 206 | `teacher.segments[6].subtitleJa` | リコちゃんから。「わたしは リコ。たんじょうびは 6がつ 2にち。おんがくが すき。ピアノが ひけるよ。」4つ ぜんぶ はいってるね。 | リコちゃんから。「わたしは リコ。たんじょうびは 6がつ ふつか。おんがくが すき。ピアノが ひけるよ。」4つ ぜんぶ はいってるね。 | 漢字（1・2年生は かなだけ）: ひづけの よみ |
| 206 | `teacher.segments[7].subtitleJa` | つぎは ハルくん。「ぼくは ハル。たんじょうびは 5がつ 5にち。はやく はしれる。きいてくれて ありがとう！」ビリモが はくしゅ「すてきな スピーチ！ つぎは ぼくの ばん！」さいごの ひとことも だいじ だね。 | つぎは ハルくん。「ぼくは ハル。たんじょうびは 5がつ いつか。はやく はしれる。きいてくれて ありがとう！」ビリモが はくしゅ「すてきな スピーチ！ つぎは ぼくの ばん！」さいごの ひとことも だいじ だね。 | 漢字（1・2年生は かなだけ）: ひづけの よみ |
| 206 | `teacher.segments[14].subtitleJa` | まねして いってね。「わたしの なまえは リコ。たんじょうびは 6がつ 2にち。」 | まねして いってね。「わたしの なまえは リコ。たんじょうびは 6がつ ふつか。」 | 漢字（1・2年生は かなだけ）: ひづけの よみ |
| 206 | `teacher.segments[17].say` | Your turn! Make your own speech. My name is... My birthday is... I can... ニックネームでも、ごっこの 日でも いいよ。 | Your turn! Make your own speech. My name is... My birthday is... I can... ニックネームでも、ごっこの ひでも いいよ。 | 漢字（1・2年生は かなだけ）: 日でも |
| 208 | `school.expressions[2].ja` | かのじょの たんじょうびは 10がつ 10にち。 | かのじょの たんじょうびは 10がつ とおか。 | 漢字（1・2年生は かなだけ）: ひづけの よみ |
| 208 | `conversation.lines[2].ja` | かのじょの たんじょうびは 10がつ 10にち。 | かのじょの たんじょうびは 10がつ とおか。 | 漢字（1・2年生は かなだけ）: ひづけの よみ |
| 208 | `teacher.segments[0].say` | Lights, camera, action! Welcome to the Island of Light quiz show! ひかりの島 クイズショーの はじまり だよ！ | Lights, camera, action! Welcome to the Island of Light quiz show! ひかりのしま クイズショーの はじまり だよ！ | 漢字（1・2年生は かなだけ）: ひかりの島 |
| 208 | `teacher.segments[7].subtitleJa` | 「かのじょの たんじょうびは 10がつ 10にち。」ハルくんが ボタンを おした！「わかった！ エマせんせいだ！」「せいかい！ ハル、よく できました！」あたり！ わたしの こと だったね。 | 「かのじょの たんじょうびは 10がつ とおか。」ハルくんが ボタンを おした！「わかった！ エマせんせいだ！」「せいかい！ ハル、よく できました！」あたり！ わたしの こと だったね。 | 漢字（1・2年生は かなだけ）: ひづけの よみ |
| 208 | `teacher.segments[16].subtitleJa` | 「かのじょの たんじょうびは 10がつ 10にち。」 | 「かのじょの たんじょうびは 10がつ とおか。」 | 漢字（1・2年生は かなだけ）: ひづけの よみ |
| 209 | `conversation.lines[1].ja` | わたしは キコ。たんじょうびは 12がつ 8にち… | わたしは キコ。たんじょうびは 12がつ ようか… | 漢字（1・2年生は かなだけ）: ひづけの よみ |
| 209 | `teacher.segments[6].subtitleJa` | せんせい「スピーチを れんしゅうしよう。キコから。」キコちゃんは とても ちいさな こえ。「わたしは キコ。たんじょうびは 12がつ 8にち…」ちいさな こえ だね。 | せんせい「スピーチを れんしゅうしよう。キコから。」キコちゃんは とても ちいさな こえ。「わたしは キコ。たんじょうびは 12がつ ようか…」ちいさな こえ だね。 | 漢字（1・2年生は かなだけ）: ひづけの よみ |
| 210 | `school.expressions[0].ja` | こんにちは！ぼくの なまえは ハル。たんじょうびは 5がつ 5にち。 | こんにちは！ぼくの なまえは ハル。たんじょうびは 5がつ いつか。 | 漢字（1・2年生は かなだけ）: ひづけの よみ |
| 210 | `conversation.lines[1].ja` | こんにちは！ぼくは ハル。エイチ・エイ・アール・ユー。たんじょうびは 5がつ 5にち。はやく はしれる。 | こんにちは！ぼくは ハル。エイチ・エイ・アール・ユー。たんじょうびは 5がつ いつか。はやく はしれる。 | 漢字（1・2年生は かなだけ）: ひづけの よみ |
| 210 | `teacher.segments[0].say` | Welcome, everyone! It's showtime! The last lesson of World 7! ひかりの島の とうだいで、さいごの はっぴょうかい だよ！ | Welcome, everyone! It's showtime! The last lesson of World 7! ひかりのしまの とうだいで、さいごの はっぴょうかい だよ！ | 漢字（1・2年生は かなだけ）: ひかりの島 |
| 210 | `teacher.segments[6].subtitleJa` | トップバッターは ハルくん。「こんにちは！ ぼくは ハル。エイチ・エイ・アール・ユー。たんじょうびは 5がつ 5にち。はやく はしれる。」なまえの つづりも いえたね。 | トップバッターは ハルくん。「こんにちは！ ぼくは ハル。エイチ・エイ・アール・ユー。たんじょうびは 5がつ いつか。はやく はしれる。」なまえの つづりも いえたね。 | 漢字（1・2年生は かなだけ）: ひづけの よみ |
| 210 | `teacher.segments[14].subtitleJa` | まねして いってね。「こんにちは！ ぼくの なまえは ハル。たんじょうびは 5がつ 5にち。」 | まねして いってね。「こんにちは！ ぼくの なまえは ハル。たんじょうびは 5がつ いつか。」 | 漢字（1・2年生は かなだけ）: ひづけの よみ |
