# ワールド6（L151〜180）ロールプレイ台本 — 3人レビューの きろく（run20）

方法: docs/run9/BRIEF.md の 3人レビュー（A: アメリカの 小学校の 先生／B: 子どもの ESL 専門家／C: 声優）を それぞれ べつに おこない、
**2人 いじょうが 指摘した ところ** と **客観的な まちがい（なりたたない やりとり・訳の ずれ・TTS が へんに よむ）** だけを なおした。
台本の 元: `scripts/roleplay/world-06.ts` → `npm run roleplay:merge -- 6` で world-06.json に 入れる。
ターン数: 4ターン 30・3ターン 0（小1 の はんい 3〜4。QA の「みじかい」に こたえて ぜんぶ 4ターン）。

| L | 場所 | before → after | 指摘 | 理由 |
|---|---|---|---|---|
| 152 | turn1 反応1 | "Right! The tail is on the right!" → "Yes! Look at its tail!" | A,B,C | right（せいかい）と right（みぎ）が つづいて まぎらわしい |
| 152 | turn3 反応2 | "Yes! Sunny s!" → "Yes! S is for snake, too! Hiss!" | A,C | Sunny s が いみ不明 |
| 154 | turn4 相手 | "I have a letter for Grandma." → "I have a card for Grandma." | A,B | もじの レッスンで letter（てがみ）は まぎらわしい |
| 155 | turn1 反応1 | "Wow! It has a cake on it!" → "Wow! A big sign!" | A,B | つぎの ターンで はなや・ほんやを えらぶと ケーキと むじゅんする |
| 156 | turn2 候補2 訳 | No, thank you. = ううん、いらない。 → ううん、だいじょうぶ。 | B(訳) | ていねいさの ずれ（ワールド4 と そろえる） |
| 157 | turn3 相手 | "Do you want one or two desserts?" → "How many desserts? One or two?" | チェック(客観) | Do you…? の あとに「Two, please!」は こたえの 形に ならない |
| 159 | turn2 相手 | "What's on the top?" → "What goes on top?" | A,B | on the top は 不自然 |
| 164 | turn1 候補1 | "It's near! …" → "It's close! …" | A,B | It's near! だけ では アメリカ英語で かたい |
| 167 | おわり 訳 | Breakfast makes me happy! = …げんきに なるね！ → あさごはんって しあわせ！ | B(訳) | happy と げんき の ずれ |
| 169 | turn3 反応2 | "Bath buddies! Splash!" → "Same time! Splash!" | A,B | いっしょに おふろ に きこえる |
| 169 | turn4 反応1 | "Good night! Sweet dreams!" → "Me too! Time for bed!" | A,C | おわりの「Good night!」と かさなる |
| 176 | turn1 相手 | "What place is it?" → "Which place do you like?" | A,B | スピーチの ばしょを きく いいかたと して 不自然。つぎの Why do you like it? にも つながる |
| 179 | turn2 候補2 | "Sure! Go ahead." → "Sure! I'm ready." | lint(客観) | 「Sure, go ahead」との 書きかたの ゆれ（inconsistent-form）に 入らない ように |

## なおさなかった もの（1人 だけの 指摘・スタイル）
- L151 turn3「Your turn again!」の again が すこし へん(A)、L153 turn1 What do you see? に「Look at the sign.」は すこし 遠回し(A。目標の 表現なので のこす)、
  L154「police box」は アメリカでは いわない(A。この レッスンの ことばなので のこす)、L159「Red and brown!」(A)、L163 かいだんで「Turn left.」だけの みち(A)、
  L169「I read a book.」の 時制(A)、L177「P.E.」の よみ(C。ことばの リストの とおり)、L179「I'm scared.」が つよい(A) などは そのまま。
- L152 の「Is this b or d? / Is this m or n?」は lint の near-duplicate（info）が 出るが、にている もじを くらべる レッスンなので わざと。
- 「Let's」が 4回 いじょうの レッスン（lets-overuse・info）は 小1 の さそいの 形と して のこした。

## チェックに あわせた 書きかた
- L157:「one or two desserts?」は「A or B?」の 形と みなされないので「One or two?」で おわる ように した。
- 「Where…?」の あとの みちあんない（L164）は「It's close!」「It's there.」を つけて ばしょの こたえに した。L177 は「What do you do after lunch?」に して「I go to the ～.」で こたえる。
- 「Now you ask me!」の まえに「I want ～.」「I eat ～.」を おくと 子どもも「I want ～」で こたえる きまりに なるので、L158 は「Ask me!」、L167 は「Now you ask me about breakfast!」に した。

## まとめの あとの なおし（客観: ワールド6 の きまり）
ワールド6（小1）は 3人称の 動詞（has / says / likes / wants / goes / eats / does）を まだ つかわない（tests/curriculum.test.ts）。台本の なかの 13 か所を なおした。
- L152「It has one bump.」→「Look, one bump!」／L156「It does!」→「Yes!」／L159「What goes on top?」→「What do we put on top?」
- L174「How does it start?」→「How do we start?」、「What does the cloud do first?」→「What happens first?」、「How does it end?」→「What's the ending?」
- L175「How does it start?」→「What's the first line?」、「First, it eats a snack.」→「First, it sings a song.」、「Then, it goes home.」→「Then, it runs home.」
- L178「It has a tail / This letter has a dot」→「A letter with a tail / A letter with a dot」、反応の「Y has a tail, too / J has a dot, too」→「A y with a tail / A j with a dot」
