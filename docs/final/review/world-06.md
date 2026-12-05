# FINAL 3 内容レビュー: ワールド6（レッスン 151〜180・小1）

- 日付: 2026-12-06
- やりかた: ワールド1〜5 と おなじ（`docs/final/review/BRIEF.md`。前半 L151〜165・後半 L166〜180 を A 先生／B ESL 専門家／C 声優 の 3人ずつ、べつべつの エージェント 6人）。
- きめかた: 2人 いじょうの 指摘 か 客観的な まちがい。1人だけの 好みは なおさない。
- 指摘 239（欄 136・2人 いじょう 82・客観 63）→ レビューの なおし **67**＋漢字の 一括なおし（`scripts/content-kana-sweep.ts`）。指摘の ぜんぶは `findings-06.md`。
- コードの なおし（`src/lib/curriculum/questions.ts`）: マジック e の クイズの 問いを「きこえた ことばの まんなかの おとは どれ？」に（こたえが a_e なのに「ぼいん（a i u e o）」と きいて いた。A+B）。
  u_e の 解説は ことばで「なまえの ユー」（cute・cube・use）と「ながい ウー」（rule・June・tune・flute）を わける（`magicEReading`。A+B）。

## おもな なおし
- **L176・L179・L180 の「小4 まとめ」「4ねんせいの はっぴょうかい」**（3人・客観）: 1年生の 子に まちがい → 「ワールド6の まとめ」「ワールド6 はっぴょうかい」「みんなの はっぴょうかい」（声・字幕・場面・トピック・teacherScript。ワールド4 と おなじ）。「あしたは」→「つぎは」。
- **漢字**（3人）: まなびの城・城下町・1日（声で ついたち と よまれる）・エマ先生・英語・大きな／大きく・大ひろま → かな。
- **L174・L175 の ロールプレイの こたえ「it flies／it makes／it plays」**（A+B）: 3たんげんの s は まだ。めあての First, I ～／Then, I ～ に（くもや どうぶつに なって はなす）。
- **L167**: 「けさは なにを たべた？」に こたえが I eat（A+B・客観）→ 「あさごはんは いつも なにを たべる？」。
- **ことばの ゆれ**（A+B）: びじゅつしつ → ずこうしつ（L163・L176・L179）、うんどうじょう → こうてい（L162・L177）、はなだん → かだん、lunchroom は きゅうしょくしつ（つくる へや）→ ランチルーム（L162・L176）、しんごう → おうだんほどう（crosswalk。L168）、コンピューターで うって → キーボードを うって。
- **L169**: 子どもの こたえの「ぼくも！」→「わたしも！」（A+B）。
- **よむ・かく かだい**（A+B）: L170「Read them all!」→ Say them all!、L175「さいごまで よめるように」→ いえるように、L176「Let's write a speech」→ Let's make a speech。
- **声（L89〜 は まだ 声が ない）**: L160 の i_e（「アイ アンダースコア イー」と よまれる）→ マジック e、L161・L164 の「～」→ なになに、L169「とう から」→ とうから、L177「the のあとに」→ the... の あとに。L160 の チン → ディン（ワールド5 と おなじ）。
- **L159 の クイズ**（B+C）: or も ふたつを つなげる ので こたえが 2つ → 「クッキーも クリームも りょうほう ほしい ときは どっち？」。

## なおさなかった おもな もの
- 「よめたよ」→「いえたよ」（A だけ。ワールド1〜5 でも のこした ほめことば）。
- L174 seg7 で ハル・キコも「I make rain／a rainbow」と いう（A だけ。くもの やくを こうたいする と よめる）。
- L165 の Welcome to our school（A だけ）、L157 の jelly（A だけ。アメリカでは ジャムの いみ。つかう 場所が おおい）、L157 の 🍨 と 🍦 の えの にかよい（A だけ）。
- C の 声の 1人だけの 指摘（Grrr・Or here you are の よみかた など）。

## なおした 欄（レビュー 67）

| L | 欄 | before | after | 理由 |
|---:|---|---|---|---|
| 159 | `teacher.segments[18].say` | Quiz time! ふたつ つなげる ことばは どっち？ I want cookies and cream. Or I want cookies or cream? | Quiz time! クッキーも クリームも、りょうほう ほしい ときは どっち？ Cookies and cream? Or cookies or cream? | B+C: or も ふたつを つなげる ので こたえが 2つ ある・声で えらぶ ものが わかりにくい → りょうほう ほしい とき |
| 159 | `teacher.segments[18].subtitleJa` | クイズ！「クッキーと クリーム」と ふたつ つなげる ことばは どっち？ and？ or？ | クイズ！ クッキーも クリームも、りょうほう ほしい ときは どっち？ and？ or？ | B+C: おなじ |
| 159 | `teacher.segments[18].subtitleEn` | Quiz time! I want cookies and cream. / I want cookies or cream? | Quiz time! Cookies and cream? / Cookies or cream? | B+C: おなじ |
| 160 | `teacher.segments[10].say` | How are you? I'm fine! この fine も i_e だよ。おわりの e は よまないでね。Bite, mile, side, fine. Your turn! | How are you? I'm fine! この fine も マジック e の ことば だよ。おわりの e は よまないでね。Bite, mile, side, fine. Your turn! | objective(C): i_e は 声で「アイ アンダースコア イー」と よまれる（字幕は そのまま） |
| 160 | `teacher.segments[20].say` | The parfait shop was a big hit! You can order with "I want" and "please." かずも つたえられたし、i_e の ふりかえりも ばっちり。このあと ビリモと おはなし してみてね。Bye-bye! | The parfait shop was a big hit! You can order with "I want" and "please." かずも つたえられたし、マジック e の ふりかえりも ばっちり。このあと ビリモと おはなし してみてね。Bye-bye! | objective(C): おなじ |
| 160 | `tpr[0].action` | チン！と ベルを おす まね | ディン！と ベルを おす まね | A: ワールド5 と おなじ チン→ディン（きまった なおし） |
| 160 | `teacher.segments[11].say` | Let's move! Ring the bell. Pay with coins. チン！と ベルを おして。コインを 1まい、2まい、どうぞ。 | Let's move! Ring the bell. Pay with coins. ディン！と ベルを おして。コインを 1まい、2まい、どうぞ。 | A: おなじ |
| 160 | `teacher.segments[11].subtitleJa` | からだで やってみよう！ ベルを ならして。チン！ コインで はらって。1まい、2まい。 | からだで やってみよう！ ベルを ならして。ディン！ コインで はらって。1まい、2まい。 | A: おなじ |
| 161 | `teacher.segments[8].say` | Here's the point. This is the... は「ここは ～ だよ」。What's this room? は「なんの へや？」。こたえは It's the... And when someone knocks, say, Come in! はいって、だよ。 | Here's the point. This is the... は「ここは なになに だよ」。What's this room? は「なんの へや？」。こたえは It's the... And when someone knocks, say, Come in! はいって、だよ。 | objective(C): ～ は 声で「から」と よまれるか きえる |
| 164 | `teacher.segments[8].say` | ポイント！ Where is the... で「～は どこ？」と きけるよ。こたえは and で ふたつを つなげる。Go straight and turn left. まっすぐ いって、それから ひだり。さいごに わたしが ばんそうこうを はったよ。Are you OK, Birimo? | ポイント！ Where is the... で「なになには どこ？」と きけるよ。こたえは and で ふたつを つなげる。Go straight and turn left. まっすぐ いって、それから ひだり。さいごに わたしが ばんそうこうを はったよ。Are you OK, Birimo? | objective(C): おなじ |
| 162 | `conversation.lines[4].ja` | もちろん きゅうしょくしつ！ | もちろん ランチルーム！ | objective(A+B): きゅうしょくしつ は きゅうしょくを つくる へや。lunchroom は たべる へや |
| 162 | `teacher.segments[7].subtitleJa` | ハルくん「ぼくの おきにいりは こうてい！ サッカーが すき。」 キコちゃん「ビリモの おきにいりの ばしょは どこ？」 ビリモ「もちろん きゅうしょくしつ！」 やっぱり ビリモは たべもの！ | ハルくん「ぼくの おきにいりは こうてい！ サッカーが すき。」 キコちゃん「ビリモの おきにいりの ばしょは どこ？」 ビリモ「もちろん ランチルーム！」 やっぱり ビリモは たべもの！ | objective(A+B): おなじ |
| 162 | `tpr[2].ja` | コンピューターで うって。 | キーボードを うって。 | A+B: なにを うつか わからない |
| 162 | `teacher.segments[12].subtitleJa` | こんどは なか。コンピューターで うって。ゆびで カタカタ。けんびきょうを のぞいて。かたほうの めを とじて のぞいてね。 | こんどは なか。キーボードを うって。ゆびで カタカタ。けんびきょうを のぞいて。かたほうの めを とじて のぞいてね。 | A: tpr と そろえる |
| 162 | `conversation.rolePlay.turns[0].partner.ja` | みて！ がっこうの はなだん！ ここが わたしの おきにいりの ばしょ！ | みて！ がっこうの かだん！ ここが わたしの おきにいりの ばしょ！ | A+B: ことばと かいわでは かだん |
| 162 | `conversation.rolePlay.turns[1].answers[0].ja` | ここが おきにいりの ばしょ。うんどうじょうだよ。 | ここが おきにいりの ばしょ。こうていだよ。 | A+B: playground は この レッスンでは こうてい |
| 162 | `conversation.rolePlay.turns[1].answers[0].reply.ja` | うんどうじょう！ たのしいよね！ | こうてい！ たのしいよね！ | A+B: おなじ |
| 163 | `conversation.rolePlay.turns[0].partner.ja` | びじゅつしつに つれていって！ どっちに いくの？ | ずこうしつに つれていって！ どっちに いくの？ | A+B: art room は ずこうしつ（びじゅつしつ は ちゅうがっこうの ことば） |
| 163 | `conversation.rolePlay.turns[3].partner.ja` | ドアが みえる！ ここが びじゅつしつ？ | ドアが みえる！ ここが ずこうしつ？ | A+B: おなじ |
| 163 | `conversation.rolePlay.turns[3].answers[0].ja` | うん！ ストップ！ ここが びじゅつしつ。 | うん！ ストップ！ ここが ずこうしつ。 | A+B: おなじ |
| 167 | `teacher.segments[17].say` | Your turn! けさは なにを たべた？ I eat... と I drink... で、じぶんの あさごはんを いってね。 | Your turn! あさごはんは いつも なにを たべる？ I eat... と I drink... で、じぶんの あさごはんを いってね。 | objective(A+B): けさ（すぎた こと）を きいて こたえは I eat（いつもの こと） |
| 167 | `teacher.segments[17].subtitleJa` | あなたの ばん！ けさは なにを たべた？ I eat ～. と I drink ～. で じぶんの あさごはんを いってね。 | あなたの ばん！ あさごはんは いつも なにを たべる？ I eat ～. と I drink ～. で じぶんの あさごはんを いってね。 | objective(A+B): おなじ |
| 168 | `teacher.segments[7].say` | キコちゃんも くわわったよ。I walk to school with my friends. It's fun! わたしは しんごうで ひとこと。Look both ways at the crosswalk. みぎと ひだり、ちゃんと みてね。 | キコちゃんも くわわったよ。I walk to school with my friends. It's fun! わたしは おうだんほどうで ひとこと。Look both ways at the crosswalk. みぎと ひだり、ちゃんと みてね。 | A+B: crosswalk の はなし（しんごう では ない） |
| 169 | `conversation.rolePlay.turns[2].answers[1].ja` | ぼくも！ 8じに おふろに はいる。 | わたしも！ 8じに おふろに はいる。 | A+B: 子どもが いう 文に「ぼく」（ほかの こたえは わたし） |
| 169 | `teacher.segments[0].say` | Good afternoon, everyone! Ding-dong. がっこうが おわったよ。ゆうがたの 城の とう から、オレンジいろの そらが みえるね。What do we do after school? | Good afternoon, everyone! Ding-dong. がっこうが おわったよ。ゆうがたの しろの とうから、オレンジいろの そらが みえるね。What do we do after school? | A+C: 漢字・「とう から」で きれて「10」と よまれる |
| 170 | `teacher.segments[10].say` | Cute. Tune. These. Eve. 4つ れんぞくで いけるかな？ Ready? Your turn! Read them all! | Cute. Tune. These. Eve. 4つ れんぞくで いけるかな？ Ready? Your turn! Say them all! | A+B: 1・2年生は よむ かだいに しない（きいて いう） |
| 170 | `teacher.segments[10].subtitleJa` | cute、tune、these、eve。4つ れんぞくで いけるかな？ じゅんびは いい？ あなたの ばん！ ぜんぶ よんでみて！ | cute、tune、these、eve。4つ れんぞくで いけるかな？ じゅんびは いい？ あなたの ばん！ ぜんぶ いってみて！ | A+B: おなじ |
| 170 | `teacher.segments[10].subtitleEn` | Cute. Tune. These. Eve. Ready? Your turn! Read them all! | Cute. Tune. These. Eve. Ready? Your turn! Say them all! | A+B: おなじ |
| 171 | `teacher.segments[6].say` | みんなの ようすを みてみよう。エマ先生が いうよ。Let's make sandwiches! First, wash your hands. ハルくん。First, I wash my hands. Then, I cut the bread. ハルくんは まず てを あらって、それから パンを きったよ。じゅんばん ばっちり！ | みんなの ようすを みてみよう。わたしが いうよ。Let's make sandwiches! First, wash your hands. ハルくん。First, I wash my hands. Then, I cut the bread. ハルくんは まず てを あらって、それから パンを きったよ。じゅんばん ばっちり！ | A+C: 漢字。エマせんせいが じぶんの ことを いう（L167・L170 は わたしが） |
| 174 | `conversation.rolePlay.turns[1].answers[0].en` | First, it flies over the sea. | First, I fly over the sea. | A+B: 3たんげんの s は まだ。この レッスンの めあては First, I ～（くもに なって はなす） |
| 174 | `conversation.rolePlay.turns[1].answers[1].en` | First, it flies over the town. | First, I fly over the town. | A+B: おなじ |
| 174 | `conversation.rolePlay.turns[2].answers[0].en` | Then, it makes rain. | Then, I make rain. | A+B: おなじ |
| 174 | `conversation.rolePlay.turns[2].answers[1].en` | Then, it makes a rainbow. | Then, I make a rainbow. | A+B: おなじ |
| 175 | `conversation.rolePlay.turns[2].answers[0].en` | First, it plays tag. | First, I play tag. | A+B: おなじ（どうぶつに なって はなす） |
| 175 | `conversation.rolePlay.turns[2].answers[1].en` | First, it sings a song. | First, I sing a song. | A+B: おなじ |
| 175 | `conversation.rolePlay.turns[3].answers[0].en` | Then, it takes a nap. The end! | Then, I take a nap. The end! | A+B: おなじ |
| 175 | `conversation.rolePlay.turns[3].answers[1].en` | Then, it runs home. The end! | Then, I run home. The end! | A+B: おなじ |
| 175 | `teacher.segments[1].say` | Today's goal. Once upon a time. First, then. The end. これまでの ことばを ぜんぶ つかって、じぶんの おはなしを さいごまで よめるように なろう。 | Today's goal. Once upon a time. First, then. The end. これまでの ことばを ぜんぶ つかって、じぶんの おはなしを さいごまで いえるように なろう。 | A+B: 1・2年生は よむ めあてに しない |
| 175 | `teacher.segments[1].subtitleJa` | きょうの ゴール：Once upon a time. で はじめて、First・Then で つないで、The end. で おしまい。じぶんの おはなしを さいごまで よもう。 | きょうの ゴール：Once upon a time. で はじめて、First・Then で つないで、The end. で おしまい。じぶんの おはなしを さいごまで はなそう。 | A+B: おなじ |
| 176 | `teacherScript` | 小4まとめの はじまり！ おきにいりの ばしょ スピーチを つくろう。「This is the music room. I like singing. This is my favorite place.」 さいごは「Thank you for listening.」 | ワールド6の まとめの はじまり！ おきにいりの ばしょ スピーチを つくろう。「This is the music room. I like singing. This is my favorite place.」 さいごは「Thank you for listening.」 | objective(A+B+C): 1年生の 子に「小4」 |
| 176 | `teacher.segments[0].say` | Good morning, speakers! Here's a microphone. マイクを どうぞ。きょうから 小4の まとめ。おきにいりの ばしょの スピーチを つくるよ。Let's go! | Good morning, speakers! Here's a microphone. マイクを どうぞ。きょうから ワールド6の まとめ。おきにいりの ばしょの スピーチを つくるよ。Let's go! | objective(A+B+C): おなじ |
| 176 | `teacher.segments[0].subtitleJa` | おはよう、スピーカーの みなさん！ マイクを どうぞ。きょうから 4ねんせいの まとめ。おきにいりの ばしょの スピーチを つくるよ。いこう！ | おはよう、スピーカーの みなさん！ マイクを どうぞ。きょうから ワールド6の まとめ。おきにいりの ばしょの スピーチを つくるよ。いこう！ | objective(A+B+C): おなじ |
| 176 | `conversation.lines[0].en` | Let's write a speech about your favorite place. | Let's make a speech about your favorite place. | A+B: 1・2年生は かく かだいに しない（スピーチは はなす） |
| 176 | `conversation.lines[0].ja` | おきにいりの ばしょの スピーチを かこう。 | おきにいりの ばしょの スピーチを つくろう。 | A+B: おなじ |
| 176 | `teacher.segments[6].say` | エマ先生から おだい。Let's write a speech about your favorite place. トップバッターは リコちゃん。This is the music room. I like singing. This is my favorite place. ばっちり！ | エマ先生から おだい。Let's make a speech about your favorite place. トップバッターは リコちゃん。This is the music room. I like singing. This is my favorite place. ばっちり！ | A+B: かいわと そろえる |
| 176 | `teacher.segments[6].subtitleJa` | エマせんせい「おきにいりの ばしょの スピーチを かこう。」 リコちゃん「ここは おんがくしつ。うたうのが すき。ここが わたしの おきにいりの ばしょ。」 | エマせんせい「おきにいりの ばしょの スピーチを つくろう。」 リコちゃん「ここは おんがくしつ。うたうのが すき。ここが わたしの おきにいりの ばしょ。」 | A+B: おなじ |
| 176 | `teacher.segments[6].subtitleEn` | Let's write a speech about your favorite place. / This is the music room. I like singing. This is my favorite place. | Let's make a speech about your favorite place. / This is the music room. I like singing. This is my favorite place. | A+B: おなじ |
| 176 | `conversation.rolePlay.turns[0].answers[1].ja` | ここは びじゅつしつ。 | ここは ずこうしつ。 | A+B+C: art room は ずこうしつ（かいわと おなじ） |
| 176 | `conversation.rolePlay.turns[0].answers[1].reply.ja` | びじゅつしつ！ カラフルだね！ | ずこうしつ！ カラフルだね！ | A+B+C: おなじ |
| 176 | `conversation.lines[4].ja` | ここは きゅうしょくしつ。たべるのが すき！きいてくれて ありがとう。 | ここは ランチルーム。たべるのが すき！きいてくれて ありがとう。 | objective(A+B, L162): lunchroom は ランチルーム に そろえる |
| 176 | `conversation.rolePlay.turns[3].partner.ja` | ぼくの スピーチを きいて！ ここは しょくどう。たべるのが すき！ | ぼくの スピーチを きいて！ ここは ランチルーム。たべるのが すき！ | A+B: かいわと おなじ ことばに（L162 の なおしに あわせて ランチルーム） |
| 177 | `teacher.segments[7].say` | キコちゃん。I play on the playground. Let's play chase! ビリモ。I like lunchtime. White rice and miso soup! さいごに エマ先生。What a fun school day! | キコちゃん。I play on the playground. Let's play chase! ビリモ。I like lunchtime. White rice and miso soup! さいごに わたし。What a fun school day! | A+C: 漢字。エマせんせい じしんの セリフ |
| 177 | `teacher.segments[8].say` | Here's the point. I go to the のあとに ばしょ。after lunch を つけると「ひるごはんの あと」。First と Then で つなげれば、1日の ながれが よく わかるね。 | Here's the point. I go to the... の あとに ばしょ。after lunch を つけると「ひるごはんの あと」。First と Then で つなげれば、1日の ながれが よく わかるね。 | A+C: the と の が つながって よまれる |
| 177 | `conversation.rolePlay.turns[1].answers[1].ja` | それから、うんどうじょうで あそぶ。 | それから、こうていで あそぶ。 | A+B: playground は こうてい |
| 179 | `teacherScript` | あしたは 小4 はっぴょうかい！ きょうは れんしゅう。「Let's practice together.」「Speak slowly and clearly.」 ともだちには「You can do it!」と おうえんしよう。 | つぎは ワールド6 はっぴょうかい！ きょうは れんしゅう。「Let's practice together.」「Speak slowly and clearly.」 ともだちには「You can do it!」と おうえんしよう。 | objective(A+B+C): 1年生の 子に「小4」。「あしたは」→「つぎは」（ワールド5 まで と おなじ） |
| 179 | `teacher.segments[0].say` | Hello, stars! Welcome to the castle stage. おしろの ステージに きたよ。あしたは いよいよ 小4の はっぴょうかい。きょうは リハーサル！ Are you excited? | Hello, stars! Welcome to the castle stage. おしろの ステージに きたよ。つぎは いよいよ ワールド6の はっぴょうかい。きょうは リハーサル！ Are you excited? | objective(A+B+C): おなじ |
| 179 | `teacher.segments[0].subtitleJa` | こんにちは、スターの みなさん！ おしろの ステージへ ようこそ。あしたは いよいよ 4ねんせいの はっぴょうかい。きょうは リハーサル！ わくわく してる？ | こんにちは、スターの みなさん！ おしろの ステージへ ようこそ。つぎは いよいよ ワールド6の はっぴょうかい。きょうは リハーサル！ わくわく してる？ | objective(A+B+C): おなじ |
| 179 | `school.topic` | まとめ：4ねんせい はっぴょうかいの れんしゅう | まとめ：はっぴょうかいの れんしゅう | objective: 1年生の 子に「4ねんせい」（ワールド4 と おなじ） |
| 179 | `conversation.rolePlay.turns[1].answers[0].reply.ja` | ここは びじゅつしつ。えを かくのが すき！ | ここは ずこうしつ。えを かくのが すき！ | A+B+C: art room は ずこうしつ（L176） |
| 180 | `teacherScript` | Congratulations! ワールド6 さいごの レッスン！まずは スピード TPR。そのあと 小4 はっぴょうかい。おきにいりの ばしょ、みちあんない、ほしい もの、わたしの 1日、ぜんぶ つかおう！あしたは ボスせんだよ。 | Congratulations! ワールド6 さいごの レッスン！まずは スピード TPR。そのあと ワールド6 はっぴょうかい。おきにいりの ばしょ、みちあんない、ほしい もの、わたしの 1日、ぜんぶ つかおう！あしたは ボスせんだよ。 | objective(A+B+C): 1年生の 子に「小4」 |
| 180 | `teacherScript` | Congratulations! ワールド6 さいごの レッスン！まずは スピード TPR。そのあと ワールド6 はっぴょうかい。おきにいりの ばしょ、みちあんない、ほしい もの、わたしの 1日、ぜんぶ つかおう！あしたは ボスせんだよ。 | Congratulations! ワールド6 さいごの レッスン！まずは スピード TPR。そのあと ワールド6 はっぴょうかい。おきにいりの ばしょ、みちあんない、ほしい もの、わたしの 1日、ぜんぶ つかおう！つぎは ボスせんだよ。 | ワールド5 まで と おなじ（あしたは → つぎは） |
| 180 | `school.topic` | まとめ：4ねんせい はっぴょうかい（ワールド6 ぜんぶ） | まとめ：はっぴょうかい（ワールド6 ぜんぶ） | objective: おなじ |
| 180 | `conversation.scene` | The fourth-grade show in the great hall of the Castle of Learning | The World 6 show in the great hall of the Castle of Learning | objective(C): おなじ |
| 180 | `conversation.sceneJa` | まなびのしろの おおひろまで 4ねんせい はっぴょうかい | まなびのしろの おおひろまで ワールド6 はっぴょうかい | objective(A+B+C): おなじ |
| 180 | `teacher.segments[0].say` | Welcome, everyone! It's showtime! まなびの城の 大ひろまへ ようこそ。ワールド6 さいごの レッスンは、小4の はっぴょうかい だよ！ | Welcome, everyone! It's showtime! まなびの しろの おおひろまへ ようこそ。ワールド6 さいごの レッスンは、みんなの はっぴょうかい だよ！ | objective(A+B+C): 1年生の 子に「小4」・漢字（大ひろま は だいひろま と よまれる） |
| 180 | `teacher.segments[0].subtitleJa` | みなさん ようこそ！ はっぴょうかいの はじまり！ まなびのしろの おおひろまへ ようこそ。ワールド6 さいごの レッスンは 4ねんせいの はっぴょうかい！ | みなさん ようこそ！ はっぴょうかいの はじまり！ まなびのしろの おおひろまへ ようこそ。ワールド6 さいごの レッスンは みんなの はっぴょうかい！ | objective(A+B+C): おなじ |
| 180 | `teacher.segments[7].say` | キコちゃんは わたしの 1日。First, I wake up. Then, I eat breakfast. I go to school! さいごは ビリモ。What do you want? I want a parfait! Great job, everyone! やっぱり あまい もので おわったね。 | キコちゃんは「わたしの 1にち」。First, I wake up. Then, I eat breakfast. I go to school! さいごは ビリモ。What do you want? I want a parfait! Great job, everyone! やっぱり あまい もので おわったね。 | A+C: 漢字（1日 は ついたち と よまれる） |

## 漢字・ひづけの 一括なおし（`scripts/content-kana-sweep.ts`・35）

| L | 欄 | before | after | 理由 |
|---:|---|---|---|---|
| 151 | `teacherScript` | ワールド6「まなびの城」へ ようこそ！ さいしょは こもじ。おおもじの A は こもじで a。「What's this letter?」と きいて「It's a small b.」と こたえよう。マジック e も はじまるよ！ | ワールド6「まなびのしろ」へ ようこそ！ さいしょは こもじ。おおもじの A は こもじで a。「What's this letter?」と きいて「It's a small b.」と こたえよう。マジック e も はじまるよ！ | 漢字（1・2年生は かなだけ）: まなびの城 |
| 155 | `teacherScript` | きょうは まとめ。城下町の かんばん たんけん！ かんばんを みつけたら「Look at the sign.」、もじを みつけたら「I see a small ～.」。ぜんぶで いくつ みつけられるかな？ | きょうは まとめ。じょうかまちの かんばん たんけん！ かんばんを みつけたら「Look at the sign.」、もじを みつけたら「I see a small ～.」。ぜんぶで いくつ みつけられるかな？ | 漢字（1・2年生は かなだけ）: 城下町 |
| 161 | `teacher.segments[0].say` | Good morning, everyone! Big news today! まなびの城の がっこうに あたらしい ともだちが きたよ。ビリモの いとこの ピポ！ Pipo is new here. Let's show Pipo our school! | Good morning, everyone! Big news today! まなびのしろの がっこうに あたらしい ともだちが きたよ。ビリモの いとこの ピポ！ Pipo is new here. Let's show Pipo our school! | 漢字（1・2年生は かなだけ）: まなびの城 |
| 163 | `teacher.segments[0].say` | Hi, everyone! Today Pipo wants to go to the art room. でも、まなびの城は ひろくて、ピポは まいごに なりそう。Let's help Pipo find the way! | Hi, everyone! Today Pipo wants to go to the art room. でも、まなびのしろは ひろくて、ピポは まいごに なりそう。Let's help Pipo find the way! | 漢字（1・2年生は かなだけ）: まなびの城 |
| 166 | `teacherScript` | きょうから「わたしの 1日」。あさ おきたら なにを する？「I wake up. I wash my face.」 なんじに おきるかも「I wake up at six.」と いえるよ。 | きょうから「わたしの 1にち」。あさ おきたら なにを する？「I wake up. I wash my face.」 なんじに おきるかも「I wake up at six.」と いえるよ。 | 漢字（1・2年生は かなだけ）: 1日 |
| 166 | `teacher.segments[0].say` | Good morning, sleepyheads! Yawn... きょうから あたらしい テーマ、「わたしの 1日」。まずは あさ！ The sun is up! | Good morning, sleepyheads! Yawn... きょうから あたらしい テーマ、「わたしの 1にち」。まずは あさ！ The sun is up! | 漢字（1・2年生は かなだけ）: 1日 |
| 166 | `teacher.segments[6].say` | 城の しんしつで、ビリモが さけぶよ。Good morning! It's six o'clock. Wake up! キコちゃんは ぱっと おきたよ。I wake up at six. I wash my face. キコちゃん、はやおき だね。 | しろの しんしつで、ビリモが さけぶよ。Good morning! It's six o'clock. Wake up! キコちゃんは ぱっと おきたよ。I wake up at six. I wash my face. キコちゃん、はやおき だね。 | 漢字（1・2年生は かなだけ）: 城 |
| 167 | `teacher.segments[0].say` | Good morning, everyone! Mmm, something smells good. くんくん、いい におい。まえの レッスンでは あさ おきたね。きょうは 城の しょくどうで あさごはん！ Are you hungry? | Good morning, everyone! Mmm, something smells good. くんくん、いい におい。まえの レッスンでは あさ おきたね。きょうは しろの しょくどうで あさごはん！ Are you hungry? | 漢字（1・2年生は かなだけ）: 城 |
| 168 | `teacher.segments[6].say` | 城の もんの まえで、リコちゃんが とけいを みたよ。It's eight o'clock. I go to school. Haru says, Me too! Let's walk together. ふたりで いっしょに しゅっぱつ！ | しろの もんの まえで、リコちゃんが とけいを みたよ。It's eight o'clock. I go to school. Haru says, Me too! Let's walk together. ふたりで いっしょに しゅっぱつ！ | 漢字（1・2年生は かなだけ）: 城 |
| 169 | `teacherScript` | がっこうの あとは？「I go home at four. I do my homework.」 よるは「I take a bath. I go to bed.」 1日の おわりまで いえるかな？ | がっこうの あとは？「I go home at four. I do my homework.」 よるは「I take a bath. I go to bed.」 1にちの おわりまで いえるかな？ | 漢字（1・2年生は かなだけ）: 1日 |
| 170 | `teacherScript` | きょうは まとめ。「わたしの 1日」を しょうかいしよう。あさ おきて、ごはんを たべて、がっこうへ いって、よる ねる。じこくも つけてみてね。 | きょうは まとめ。「わたしの 1にち」を しょうかいしよう。あさ おきて、ごはんを たべて、がっこうへ いって、よる ねる。じこくも つけてみてね。 | 漢字（1・2年生は かなだけ）: 1日 |
| 170 | `teacher.segments[0].say` | Hello, everyone! Look, a big clock! きょうは みんなで「わたしの 1日」とけいを つくるよ。あさから よるまで、ぜんぶ つなげよう。Let's start! | Hello, everyone! Look, a big clock! きょうは みんなで「わたしの 1にち」とけいを つくるよ。あさから よるまで、ぜんぶ つなげよう。Let's start! | 漢字（1・2年生は かなだけ）: 1日 |
| 170 | `teacher.segments[1].say` | Today's goal. I wake up at seven. I eat breakfast. I go to school. I go to bed. 1日の ことを じゅんばんに しょうかい できるように なろう。 | Today's goal. I wake up at seven. I eat breakfast. I go to school. I go to bed. 1にちの ことを じゅんばんに しょうかい できるように なろう。 | 漢字（1・2年生は かなだけ）: 1日 |
| 170 | `teacher.segments[13].say` | Speed challenge! 1日を はやおくり！ Wake up! Eat breakfast! Go to school! Go to bed! Wake up! もう あさ！ | Speed challenge! 1にちを はやおくり！ Wake up! Eat breakfast! Go to school! Go to bed! Wake up! もう あさ！ | 漢字（1・2年生は かなだけ）: 1日 |
| 170 | `teacher.segments[17].say` | Your turn! あなたの 1日を おしえて。I wake up at... I go to school. I go to bed at... じぶんの じかんで つなげてね。 | Your turn! あなたの 1にちを おしえて。I wake up at... I go to school. I go to bed at... じぶんの じかんで つなげてね。 | 漢字（1・2年生は かなだけ）: 1日 |
| 173 | `teacher.segments[5].say` | Pan. フライパン。英語では pan だけで いいよ。Hot, hot! Pan! | Pan. フライパン。えいごでは pan だけで いいよ。Hot, hot! Pan! | 漢字（1・2年生は かなだけ）: 英語 |
| 174 | `teacherScript` | エマ先生の よみきかせ。おはなしは「Once upon a time.」で はじまって「The end.」で おわるよ。きょうは ちいさな くもの おはなし。 | エマせんせいの よみきかせ。おはなしは「Once upon a time.」で はじまって「The end.」で おわるよ。きょうは ちいさな くもの おはなし。 | 漢字（1・2年生は かなだけ）: エマ先生 |
| 174 | `teacher.segments[0].say` | Come and sit down, everyone. Story time! みんな、すわって。エマ先生の よみきかせの じかん だよ。きょうの えほんは、ちいさな くもの おはなし。 | Come and sit down, everyone. Story time! みんな、すわって。エマせんせいの よみきかせの じかん だよ。きょうの えほんは、ちいさな くもの おはなし。 | 漢字（1・2年生は かなだけ）: エマ先生 |
| 174 | `teacher.segments[12].say` | Make a rainbow. うでで 大きな はんえん。Close the book. ぱたん！ The end. | Make a rainbow. うでで おおきな はんえん。Close the book. ぱたん！ The end. | 漢字（1・2年生は かなだけ）: 大きな |
| 175 | `teacher.segments[12].say` | Read with a big voice. むねを はって、くちを 大きく。Bow to the audience. ぺこり。 | Read with a big voice. むねを はって、くちを おおきく。Bow to the audience. ぺこり。 | 漢字（1・2年生は かなだけ）: 大きく |
| 175 | `teacher.segments[18].say` | Quiz time! ほんの なまえ、だいめいは 英語で どっち？ Title? Or page? | Quiz time! ほんの なまえ、だいめいは えいごで どっち？ Title? Or page? | 漢字（1・2年生は かなだけ）: 英語 |
| 176 | `teacher.segments[6].say` | エマ先生から おだい。Let's make a speech about your favorite place. トップバッターは リコちゃん。This is the music room. I like singing. This is my favorite place. ばっちり！ | エマせんせいから おだい。Let's make a speech about your favorite place. トップバッターは リコちゃん。This is the music room. I like singing. This is my favorite place. ばっちり！ | 漢字（1・2年生は かなだけ）: エマ先生 |
| 177 | `teacherScript` | がっこうの 1日を しょうかいしよう。「First, I study math. Then, I eat lunch. I go to the library after lunch.」 ばしょの ことばも つかってね。 | がっこうの 1にちを しょうかいしよう。「First, I study math. Then, I eat lunch. I go to the library after lunch.」 ばしょの ことばも つかってね。 | 漢字（1・2年生は かなだけ）: 1日 |
| 177 | `teacher.segments[0].say` | Ding-dong! Good morning, class! チャイムが なったね。きょうは みんなの がっこうの 1日を しょうかい しあうよ。What do you do at school? | Ding-dong! Good morning, class! チャイムが なったね。きょうは みんなの がっこうの 1にちを しょうかい しあうよ。What do you do at school? | 漢字（1・2年生は かなだけ）: 1日 |
| 177 | `teacher.segments[1].say` | Today's goal. First, I study math. Then, I eat lunch. I go to the library after lunch. じゅんばんの ことばと ばしょの ことばで、がっこうの 1日を はなせるように なろう。 | Today's goal. First, I study math. Then, I eat lunch. I go to the library after lunch. じゅんばんの ことばと ばしょの ことばで、がっこうの 1にちを はなせるように なろう。 | 漢字（1・2年生は かなだけ）: 1日 |
| 177 | `teacher.segments[8].say` | Here's the point. I go to the... の あとに ばしょ。after lunch を つけると「ひるごはんの あと」。First と Then で つなげれば、1日の ながれが よく わかるね。 | Here's the point. I go to the... の あとに ばしょ。after lunch を つけると「ひるごはんの あと」。First と Then で つなげれば、1にちの ながれが よく わかるね。 | 漢字（1・2年生は かなだけ）: 1日 |
| 177 | `teacher.segments[17].say` | Your turn! あなたの がっこうの 1日は？ へやの なまえで いいよ。First, I study... Then, I go to the... で いってみよう。 | Your turn! あなたの がっこうの 1にちは？ へやの なまえで いいよ。First, I study... Then, I go to the... で いってみよう。 | 漢字（1・2年生は かなだけ）: 1日 |
| 177 | `teacher.segments[18].say` | Quiz time! たいいくの じかんは 英語で どっち？ Math? Or P.E.? | Quiz time! たいいくの じかんは えいごで どっち？ Math? Or P.E.? | 漢字（1・2年生は かなだけ）: 英語 |
| 177 | `teacher.segments[20].say` | What a fun school day! じゅんばんと ばしょの ことばで、がっこうの 1日が しょうかい できたね。shape や white も よめたよ。このあと ハルくんと おはなし してみてね。Ding-dong! See you! | What a fun school day! じゅんばんと ばしょの ことばで、がっこうの 1にちが しょうかい できたね。shape や white も よめたよ。このあと ハルくんと おはなし してみてね。Ding-dong! See you! | 漢字（1・2年生は かなだけ）: 1日 |
| 179 | `teacher.segments[11].say` | Before the show! Take a deep breath. すーっと すって、はーっと はく。Speak slowly. くちを 大きく、ゆっくり。 | Before the show! Take a deep breath. すーっと すって、はーっと はく。Speak slowly. くちを おおきく、ゆっくり。 | 漢字（1・2年生は かなだけ）: 大きく |
| 180 | `teacherScript` | Congratulations! ワールド6 さいごの レッスン！まずは スピード TPR。そのあと ワールド6 はっぴょうかい。おきにいりの ばしょ、みちあんない、ほしい もの、わたしの 1日、ぜんぶ つかおう！つぎは ボスせんだよ。 | Congratulations! ワールド6 さいごの レッスン！まずは スピード TPR。そのあと ワールド6 はっぴょうかい。おきにいりの ばしょ、みちあんない、ほしい もの、わたしの 1にち、ぜんぶ つかおう！つぎは ボスせんだよ。 | 漢字（1・2年生は かなだけ）: 1日 |
| 180 | `teacher.segments[2].say` | Castle. おしろ。わたしたちの まなびの城！ Castle! | Castle. おしろ。わたしたちの まなびのしろ！ Castle! | 漢字（1・2年生は かなだけ）: まなびの城 |
| 180 | `teacher.segments[12].say` | Go straight! Turn right! Turn left! すばやく むきを かえて。Wake up! Eat breakfast! Go to school! 1日を はやおくりで！ | Go straight! Turn right! Turn left! すばやく むきを かえて。Wake up! Eat breakfast! Go to school! 1にちを はやおくりで！ | 漢字（1・2年生は かなだけ）: 1日 |
| 180 | `teacher.segments[17].say` | Your turn! あなたの はっぴょう。なまえは ニックネームでも いいよ。Welcome to my favorite place! で はじめて、First と Then で あなたの 1日も いってみよう。 | Your turn! あなたの はっぴょう。なまえは ニックネームでも いいよ。Welcome to my favorite place! で はじめて、First と Then で あなたの 1にちも いってみよう。 | 漢字（1・2年生は かなだけ）: 1日 |
| 180 | `teacher.segments[20].say` | Congratulations! You did it! ワールド6 クリア！ ばしょ、みちあんない、ほしい もの、1日を はっぴょう できたね。ワールド7では あたらしい ともだちと、なまえの つづり、すきな もの、たんじょうびを はなすよ。このあと ビリモと おはなし してみてね。See you in World 7! | Congratulations! You did it! ワールド6 クリア！ ばしょ、みちあんない、ほしい もの、1にちを はっぴょう できたね。ワールド7では あたらしい ともだちと、なまえの つづり、すきな もの、たんじょうびを はなすよ。このあと ビリモと おはなし してみてね。See you in World 7! | 漢字（1・2年生は かなだけ）: 1日 |
