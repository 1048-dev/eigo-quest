# FINAL 3 内容レビュー: ワールド8（レッスン 211〜240・小2）

- 日付: 2026-12-06
- やりかた: ワールド1〜7 と おなじ（3人 × 前半・後半）。
- 指摘 171（欄 110・2人 いじょう 42・客観 45）→ レビューの なおし **51**＋漢字の 一括なおし。指摘の ぜんぶは `findings-08.md`。

## おもな なおし
- **L239・L240 の「Grade 5 show」「5ねんせい はっぴょうかい」「小5」**（3人・客観）→ 「the big show」「はっぴょうかい」「ワールド8 はっぴょうかい」（声・字幕・かいわ・場面・トピック・スライド）。
- **L239 の「Let me tell you about my hero.」の 訳**が「わたしの スピーチを きいてください」（3人・客観）→ 「わたしの ヒーローに ついて はなします」（ことば・かいわ・字幕）。
- **L218**: 「How much is it?」の 返事が「500えん」なのに 500えんの ものが ない（A+B・客観）→ ピザ 800えん・アイス 300えん。
- **L231〜L233 の「We have a something」「I want a something」**（3人）→ 「We have a...」の ような ま。
- **L227**: 「A man or a boy is he.」（A+C）→ For a man or a boy, say he.、おんなの ヒーローを「pretty」だけで ほめる（A+B）→ cool。
- **L230**: 「This is my hero.」が エマせんせいの ことばに きこえる（A・客観＋C）→ Birimo says,・He's our school cook。
- **ことばの ゆれ**（2〜3人）: うみべ → はまべ（L231）、のうじょう → ぼくじょう（L235）。
- L213「your は … みぎ」→「your right は」（B・客観＋C）、L216 の「h, ou, se」→ h, ou, s（3人）、L234 の「y で おわる ことばは ie に」（boy・toy と むじゅん。A・客観）、字幕の 文の とちゅうの 大文字（Then, Turn → Then, turn。A・客観）。
- 漢字: たびだちの道・日（まとめの 日）・文 → かな。

## なおさなかった おもな もの
- C の 声の 1人だけの 指摘（igh・ie・ou などの 文字の かたまり、500 の よみ、→ の きごう）→ 声を つくる まえに コードで まとめて（BACKLOG）。
- B の 1人だけの 指摘（ひとびと → ひとたち、いしゃ → おいしゃさん、くかく、けっこうです → だいじょうぶです）。L226 の「I know that one!」（A。ロボットねこの キャラを ほのめかす）。

## なおした 欄（レビュー 51）

| L | 欄 | before | after | 理由 |
|---:|---|---|---|---|
| 212 | `teacher.segments[11].subtitleEn` | Let's move! Stand up. Walk straight. One, two, three steps. Now, turn right. Then, Turn left. | Let's move! Stand up. Walk straight. One, two, three steps. Now, turn right. Then, turn left. | objective(A): 文の とちゅうの 大文字 |
| 212 | `teacher.segments[12].subtitleEn` | And, Turn around! Spin and look behind you. Hello, wall! | And turn around! Spin and look behind you. Hello, wall! | objective(A): おなじ |
| 213 | `teacher.segments[8].say` | Here's the point. On your right means on the right side as you walk. You can also say, You can see it on your right. your は あるく ひとから みた みぎ だよ。 | Here's the point. On your right means on the right side as you walk. You can also say, You can see it on your right. your right は あるく ひとから みた みぎ だよ。 | objective(B)+C: your が「みぎ」と いう いみに きこえる |
| 213 | `teacher.segments[8].subtitleJa` | ポイント。on your right は「あるいて いる ひとの みぎがわ」。You can see it on your right.「みぎがわに みえますよ」とも いえるよ。your は あるく ひとから みた みぎ だよ。 | ポイント。on your right は「あるいて いる ひとの みぎがわ」。You can see it on your right.「みぎがわに みえますよ」とも いえるよ。your right は あるく ひとから みた みぎ だよ。 | objective(B): おなじ |
| 215 | `teacher.segments[12].subtitleEn` | We found the zoo! Take a photo. Say cheese! Click! Then, Wave goodbye. | We found the zoo! Take a photo. Say cheese! Click! Then, wave goodbye. | objective(A): 文の とちゅうの 大文字 |
| 216 | `teacher.segments[10].say` | Blend it. h, ou, se, house! m, ou, se, mouse! A mouse in my house! Eek! ねずみが いる！ Your turn. Out, house, mouse, cloud! | Blend it. h, ou, s, house! m, ou, s, mouse! A mouse in my house! Eek! ねずみが いる！ Your turn. Out, house, mouse, cloud! | objective(A)+B+C: おわりの おとは s ひとつ（se は「シー」「セ」と よまれる） |
| 216 | `teacher.segments[11].subtitleEn` | Let's play restaurant! Sit down, please. Now, open the menu. Then, Point to the picture. | Let's play restaurant! Sit down, please. Now, open the menu. Then, point to the picture. | objective(A): 文の とちゅうの 大文字 |
| 218 | `conversation.rolePlay.turns[1].answers[0].reply.en` | It's 500 yen. | The pizza is 800 yen. The ice cream is 300 yen. | objective(A+B): 500えんの ものは ない（ピザ 800・アイス 300） |
| 218 | `conversation.rolePlay.turns[1].answers[0].reply.ja` | 500えんです。 | ピザは 800えん、アイスクリームは 300えんです。 | objective(A+B): おなじ |
| 218 | `teacher.segments[12].subtitleEn` | Pay at the counter. Here! Then, Say it out loud. Ice cream, please! | Pay at the counter. Here! Then, say it out loud. Ice cream, please! | objective(A): 文の とちゅうの 大文字 |
| 219 | `teacher.segments[12].subtitleEn` | Put the money in your wallet. Zip it up! Then, Bow and say thank you. | Put the money in your wallet. Zip it up! Then, bow and say thank you. | objective(A): おなじ |
| 220 | `teacher.segments[12].subtitleEn` | Now you're the customer. Eat with a spoon. Mmm! Then, Say thank you with a smile. | Now you're the customer. Eat with a spoon. Mmm! Then, say thank you with a smile. | objective(A): おなじ |
| 222 | `teacher.segments[12].subtitleEn` | At the temple, Put your hands together. Then, Eat noodles with chopsticks. Slurp! | At the temple, put your hands together. Then, eat noodles with chopsticks. Slurp! | objective(A+C): おなじ |
| 227 | `teacher.segments[8].say` | Here's the point. A man or a boy is he. A woman or a girl is she. He is strong and kind. and で 2つ つなげても いいよ。 | Here's the point. For a man or a boy, say he. For a woman or a girl, say she. He is strong and kind. and で 2つ つなげても いいよ。 | A+C: A man or a boy is he は ふしぜん（といかけに きこえる） |
| 227 | `teacher.segments[8].subtitleEn` | Here's the point. A man or a boy is he. A woman or a girl is she. He is strong and kind. | Here's the point. For a man or a boy, say he. For a woman or a girl, say she. He is strong and kind. | A+C: おなじ |
| 227 | `teacher.segments[19].say` | It's B! She is brave. A woman is she. You're brave, too, for trying! ちょうせん した あなたも ゆうかん！ | It's B! She is brave. For a woman, we say she. You're brave, too, for trying! ちょうせん した あなたも ゆうかん！ | A+C: おなじ |
| 227 | `teacher.segments[19].subtitleEn` | It's B! She is brave. A woman is she. You're brave, too, for trying! | It's B! She is brave. For a woman, we say she. You're brave, too, for trying! | A+C: おなじ |
| 227 | `conversation.rolePlay.turns[4].answers[1].en` | Pink! She is so pretty! | Pink! She is so cool! | A+B: おんなの ヒーローを「かわいい」だけで ほめる（この レッスンの ことばは cool） |
| 227 | `conversation.rolePlay.turns[4].answers[1].ja` | ピンク！ とても かわいいよ！ | ピンク！ とても かっこいいよ！ | A+B: おなじ |
| 230 | `teacher.segments[7].say` | Great speech, Riko! Next is Birimo. This is my hero. He is kind. He is good at cooking. It's our school cook! ビリモ らしいね！ | Great speech, Riko! Next is Birimo. Birimo says, This is my hero. He is kind. He is good at cooking. He's our school cook! ビリモ らしいね！ | objective(A)+C: エマせんせいの ヒーローに きこえる・ひとには He's |
| 230 | `teacher.segments[7].subtitleEn` | Great speech, Riko! Next is Birimo. This is my hero. He is kind. He is good at cooking. It's our school cook! | Great speech, Riko! Next is Birimo. Birimo says, This is my hero. He is kind. He is good at cooking. He's our school cook! | objective(A): おなじ |
| 231 | `conversation.rolePlay.turns[0].answers[1].ja` | まちには すてきな うみべが あるよ。 | まちには すてきな はまべが あるよ。 | A+B: beach は この レッスンでは はまべ |
| 231 | `conversation.rolePlay.turns[0].answers[1].reply.ja` | うみべ！ いいなあ！ | はまべ！ いいなあ！ | A+B: おなじ |
| 231 | `conversation.rolePlay.turns[3].partner.ja` | うみべも あるよ。よるは とっても きれい！ きみは うみべが すき？ | はまべも あるよ。よるは とっても きれい！ きみは はまべが すき？ | A+B: おなじ |
| 231 | `teacher.segments[17].say` | Your turn! What's in your town? We have a something in our town. まちの なまえは いわなくて いいよ。 | Your turn! What's in your town? We have a... in our town. まちの なまえは いわなくて いいよ。 | A+B+C: a something は ふしぜん（子どもが そのまま まねする） |
| 231 | `teacher.segments[17].subtitleEn` | Your turn! What's in your town? We have a something in our town. | Your turn! What's in your town? We have a... in our town. | A+B+C: おなじ |
| 232 | `teacher.segments[17].say` | Your turn! We have a something, but we don't have a something. まちの なまえは いわなくて いいよ。 | Your turn! We have a..., but we don't have a... まちの なまえは いわなくて いいよ。 | A+B+C: おなじ |
| 232 | `teacher.segments[17].subtitleEn` | Your turn! We have a something, but we don't have a something. | Your turn! We have a..., but we don't have a... | A+B+C: おなじ |
| 233 | `teacher.segments[17].say` | Your turn! What do you want in your town? I want a something. I like something. ゆめの アイデアで いいよ！ | Your turn! What do you want in your town? I want a... I like... ゆめの アイデアで いいよ！ | A+B+C: おなじ |
| 233 | `teacher.segments[17].subtitleEn` | Your turn! What do you want in your town? I want a something. I like something. | Your turn! What do you want in your town? I want a... I like... | A+B+C: おなじ |
| 234 | `phonics.tipJa` | ie の「アイ」 その2。skies、flies、spies、cries。y で おわる ことばに s が つくと ie に かわるよ（sky → skies）。 | ie の「アイ」 その2。skies、flies、spies、cries。sky や fly の y は、s が つくと ie に かわるよ（sky → skies）。 | objective(A): boy・toy（L228）は boys・toys（いいすぎ） |
| 235 | `conversation.rolePlay.turns[2].answers[0].ja` | ううん、ないよ。でも のうじょうが あるよ。 | ううん、ないよ。でも ぼくじょうが あるよ。 | A+B+C: farm は この レッスンでは ぼくじょう |
| 235 | `conversation.rolePlay.turns[2].answers[0].reply.ja` | のうじょう！ すき！ | ぼくじょう！ すき！ | A+B+C: おなじ |
| 239 | `teacher.segments[0].say` | Lights on! Tomorrow is the big Grade 5 show. Today is our rehearsal on the outdoor stage. あしたは ほんばん、ドキドキ するね！ | Lights on! Tomorrow is the big show. Today is our rehearsal on the outdoor stage. あしたは ほんばん、ドキドキ するね！ | objective(A+B+C): 2年生の 子に「5ねんせい」 |
| 239 | `teacher.segments[0].subtitleEn` | Lights on! Tomorrow is the big Grade 5 show. Today is our rehearsal on the outdoor stage. | Lights on! Tomorrow is the big show. Today is our rehearsal on the outdoor stage. | objective(A+B): おなじ |
| 239 | `teacher.segments[0].subtitleJa` | ライト オン！ あしたは 5ねんせいの はっぴょうかい。きょうは やがいステージで リハーサル だよ。あしたは ほんばん、ドキドキ するね！ | ライト オン！ あしたは はっぴょうかい。きょうは やがいステージで リハーサル だよ。あしたは ほんばん、ドキドキ するね！ | objective(A+B): おなじ |
| 239 | `school.topic` | まとめ：5ねんせい はっぴょうかいの リハーサル | まとめ：はっぴょうかいの リハーサル | objective(A): おなじ |
| 239 | `school.expressions[0].ja` | わたしの スピーチを きいてください。 | わたしの ヒーローに ついて はなします。 | objective(A+B+C): Let me tell you about my hero. の いみと ちがう（ロールプレイは もう この 訳） |
| 239 | `teacher.segments[14].subtitleJa` | まねして いってね。「わたしの スピーチを きいてください。」 | まねして いってね。「わたしの ヒーローに ついて はなします。」 | objective(A+B): おなじ |
| 239 | `teacher.segments[1].subtitleJa` | きょうの ゴール。スピーチを じょうずに はじめて、じょうずに おわろう。「わたしの スピーチを きいてください。」「きいてくれて ありがとう。」 はじめと おわりの ことば だよ。 | きょうの ゴール。スピーチを じょうずに はじめて、じょうずに おわろう。「わたしの ヒーローに ついて はなします。」「きいてくれて ありがとう。」 はじめと おわりの ことば だよ。 | objective(B): おなじ |
| 239 | `conversation.lines[1].ja` | ぼくの スピーチを きいてください。ぼくの ヒーローは コーチ。つよくて やさしい。きいてくれて ありがとう。 | ぼくの ヒーローに ついて はなします。ぼくの ヒーローは コーチ。つよくて やさしい。きいてくれて ありがとう。 | objective(B): おなじ |
| 239 | `teacher.segments[6].subtitleJa` | わたし「れんしゅうしよう。ハル、さいしょは あなた。」 ハルくんが でてくる。「ぼくの スピーチを きいてください。ぼくの ヒーローは コーチ。つよくて やさしい。きいてくれて ありがとう。」 ヒーローは コーチ、かっこいい！ | わたし「れんしゅうしよう。ハル、さいしょは あなた。」 ハルくんが でてくる。「ぼくの ヒーローに ついて はなします。ぼくの ヒーローは コーチ。つよくて やさしい。きいてくれて ありがとう。」 ヒーローは コーチ、かっこいい！ | objective(B): おなじ |
| 240 | `teacherScript` | Congratulations! ワールド8 さいごの レッスン！まずは スピード TPR。そのあと 小5 はっぴょうかい。みちあんない・にほん しょうかい・ヒーロー・まち、ぜんぶ つかおう！つぎは ボスせんだよ。 | Congratulations! ワールド8 さいごの レッスン！まずは スピード TPR。そのあと ワールド8 はっぴょうかい。みちあんない・にほん しょうかい・ヒーロー・まち、ぜんぶ つかおう！つぎは ボスせんだよ。 | objective(A+B): 2年生の 子に「小5」・漢字 |
| 240 | `school.topic` | まとめ：5ねんせい はっぴょうかい（ワールド8 ぜんぶ） | まとめ：はっぴょうかい（ワールド8 ぜんぶ） | objective(A): おなじ |
| 240 | `conversation.scene` | The Grade 5 show at the end of the Road of Journeys | The World 8 show at the end of the Road of Journeys | objective(A): おなじ |
| 240 | `conversation.sceneJa` | たびだちのみちの ゴールで 5ねんせい はっぴょうかい | たびだちのみちの ゴールで ワールド8 はっぴょうかい | objective(A+B): おなじ |
| 240 | `conversation.lines[0].en` | Welcome to the Grade 5 show! | Welcome to the big show! | objective(A+B+C): おなじ |
| 240 | `conversation.lines[0].ja` | 5ねんせい はっぴょうかいへ ようこそ！ | はっぴょうかいへ ようこそ！ | objective(A+B): おなじ |
| 240 | `teacher.segments[0].say` | Congratulations, travelers! We made it to the end of the Road of Journeys! Welcome to the Grade 5 show! たびだちの みちの ゴール だよ！ | Congratulations, travelers! We made it to the end of the Road of Journeys! Welcome to the big show! たびだちの みちの ゴール だよ！ | objective(A+B+C): おなじ |
| 240 | `teacher.segments[0].subtitleEn` | Congratulations, travelers! We made it to the end of the Road of Journeys! Welcome to the Grade 5 show! | Congratulations, travelers! We made it to the end of the Road of Journeys! Welcome to the big show! | objective(A+B): おなじ |
| 240 | `teacher.segments[0].subtitleJa` | たびびとの みんな、おめでとう！ たびだちのみちの さいごまで きたよ！ 5ねんせい はっぴょうかいへ ようこそ！ たびだちの みちの ゴール だよ！ | たびびとの みんな、おめでとう！ たびだちのみちの さいごまで きたよ！ はっぴょうかいへ ようこそ！ たびだちの みちの ゴール だよ！ | objective(A+B): おなじ |

## 漢字・ひづけの 一括なおし（`scripts/content-kana-sweep.ts`・11）

| L | 欄 | before | after | 理由 |
|---:|---|---|---|---|
| 211 | `teacherScript` | ワールド8 スタート！たびだちの道で みちあんないを しよう。「Where is the station?」で ばしょを たずねるよ。こまったら Excuse me. から はじめよう。 | ワールド8 スタート！たびだちのみちで みちあんないを しよう。「Where is the station?」で ばしょを たずねるよ。こまったら Excuse me. から はじめよう。 | 漢字（1・2年生は かなだけ）: たびだちの道 |
| 211 | `teacher.segments[0].say` | Hello, explorers! Welcome to World 8, the Road of Journeys! Where does this long road go? Let's walk it together! ワールド8、たびだちの道へ ようこそ！ | Hello, explorers! Welcome to World 8, the Road of Journeys! Where does this long road go? Let's walk it together! ワールド8、たびだちのみちへ ようこそ！ | 漢字（1・2年生は かなだけ）: たびだちの道 |
| 215 | `teacherScript` | まとめの 日！たびびとを たすけよう。Where is ～? に Go straight. Turn left. It's on your right. を つなげて こたえるよ。 | まとめの ひ！たびびとを たすけよう。Where is ～? に Go straight. Turn left. It's on your right. を つなげて こたえるよ。 | 漢字（1・2年生は かなだけ）: の 日 |
| 220 | `teacherScript` | レストランごっこの 日！てんいんさんと おきゃくさんに わかれて、ちゅうもん → ねだん → しはらい まで やってみよう。 | レストランごっこの ひ！てんいんさんと おきゃくさんに わかれて、ちゅうもん → ねだん → しはらい まで やってみよう。 | 漢字（1・2年生は かなだけ）: の 日 |
| 225 | `teacherScript` | まとめの 日！にほん しょうかいガイドに なろう。In Japan, we have ～. You can ～. It's ～. を つなげて はなすよ。 | まとめの ひ！にほん しょうかいガイドに なろう。In Japan, we have ～. You can ～. It's ～. を つなげて はなすよ。 | 漢字（1・2年生は かなだけ）: の 日 |
| 225 | `teacher.segments[0].say` | Good morning, tour guides! Today is a big day. We're making a video tour of Japan for friends abroad! きょうは まとめの 日。にほん ツアーを しよう！ | Good morning, tour guides! Today is a big day. We're making a video tour of Japan for friends abroad! きょうは まとめの ひ。にほん ツアーを しよう！ | 漢字（1・2年生は かなだけ）: の 日 |
| 230 | `teacherScript` | まとめの 日！ヒーロー しょうかいポスターを つくって はっぴょうしよう。This is my hero. から はじめるよ。 | まとめの ひ！ヒーロー しょうかいポスターを つくって はっぴょうしよう。This is my hero. から はじめるよ。 | 漢字（1・2年生は かなだけ）: の 日 |
| 235 | `teacherScript` | まとめの 日！まちの ガイドブックを かんせい させよう。ある もの・ない もの・できる ことを つなげるよ。 | まとめの ひ！まちの ガイドブックを かんせい させよう。ある もの・ない もの・できる ことを つなげるよ。 | 漢字（1・2年生は かなだけ）: の 日 |
| 236 | `teacherScript` | スピーチを つくろう。① My hero is ～. ② せいかく ③ できる こと ④ ヒーローの わけ。4つの 文で OK！ | スピーチを つくろう。① My hero is ～. ② せいかく ③ できる こと ④ ヒーローの わけ。4つの ぶんで OK！ | 漢字（1・2年生は かなだけ）: 4つの 文 |
| 236 | `teacher.segments[1].say` | Today's goal. Make a hero speech with four sentences. Who is it? What are they like? What can they do? How do they help? 4つの 文で スピーチを つくろう。 | Today's goal. Make a hero speech with four sentences. Who is it? What are they like? What can they do? How do they help? 4つの ぶんで スピーチを つくろう。 | 漢字（1・2年生は かなだけ）: 4つの 文 |
| 238 | `teacherScript` | クイズショーの 日！ちゅうもん・ねだん・にほん しょうかいの もんだいが でるよ。わかったら ボタンを おしてね。 | クイズショーの ひ！ちゅうもん・ねだん・にほん しょうかいの もんだいが でるよ。わかったら ボタンを おしてね。 | 漢字（1・2年生は かなだけ）: の 日 |
