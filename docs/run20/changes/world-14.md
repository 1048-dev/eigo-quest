# ワールド14（L391〜420）ロールプレイ台本 — 3人レビューの きろく（run20）

方法: docs/run9/BRIEF.md の 3人レビュー（A: アメリカの 小学校の 先生／B: 子どもの ESL 専門家／C: 声優・TTS）を べつべつの エージェントで おこない、
**2人 いじょうが 指摘した ところ** と **客観的な まちがい（なりたたない やりとり・ほかの えらびかたでは つながらない セリフ・かずの まちがい・日本語の 意味の ずれ・
反応と つぎの セリフが つながって おなじ ことばを 2かい いう）** だけを なおした。
台本の 元: `scripts/roleplay/world-14.ts` → `npm run roleplay:merge -- 14`。
ターン数: 5ターン 23・6ターン 7（L395・L400・L405・L410・L415・L419・L420）。L391〜400 は 小2（日本語は かな だけ）、L401〜 は 小3。
チェック: `npx tsx scripts/roleplay-sim.ts 14` → レビューの まえも あとも 問題 0。

| L | 場所 | before → after | 指摘 | 理由 |
|---|---|---|---|---|
| 393 | turn1 反応1・2 | "Sure! Here you go." / "Sure! Here are two rolls." → "Sure! Coming right up!" / "Sure! Two rolls!" | A,B,C | つぎの「Here you go. Fresh and warm!」と つながって 2かい わたす |
| 394 | turn1 反応1 | "Sure! Here you go." → "Sure! Fresh orange juice!" | A,B,C | おなじ（Here you go が 2かい） |
| 395 | turn4 相手・候補2 | "Which team finishes first? Let's hurry!" → "Let's hurry! What do we get first?"、「apples」→「tomatoes」 | B,C／A | こたえの ない しつもん。りんごは リストに ない |
| 395 | turn6 相手 | "Let's check the list again." → "Let's look at the list again." | C(客観) | 「Milk, check!」と つながり check が 2つの いみ |
| 396 | turn1 反応1 | "It's five hundred yen." → "…Please try it on!" | A,B,C | かぶって いないのに つぎが「It looks good on you!」 |
| 397 | turn1 反応1・2 | "Let's count first!" → "Let's find out!"、"ten big shelves" → "twenty" | B,C／A(客観) | 「Let's count」が 2かい。1たな 50〜60さつ×10 では 1000さつに ならない |
| 397 | おわり | "I love this old bookstore!" → "What a wonderful old bookstore!" | C(客観) | 反応「I love old books!」と I love が つづく |
| 398 | turn2・turn4 相手 | 「Five thousand yen.」「This little robot is」を けずる | C(客観) | 反応と おなじ ことばの くりかえし |
| 399 | turn3 反応2 日本語 | 「ぴったり！」→「あってるね！」 | A,B,C | おつりが ある ときに「ぴったり」は ちがう いみ |
| 400 | turn5 候補 | "How much is it?" / "How much is this juice?" → "How much are they?" / "How much is it all together?"（反応も They're） | A,B,C | クッキー・さくらんぼは ふくすう。ジュースは どこにも ない |
| 401 | turn2 相手 | "Look! What can you see?" → "What can you see?" | C(客観) | 反応「Look closely.」と Look が つづく |
| 402 | turn4 相手・反応 | "The carrots are cut!" → "Done!"、たまねぎの 反応に「Into the pot!」、"oven mitts" → "I won't touch it again!" | A,B,C／A(客観)／B | じゃがいもの えらびかたでは にんじんが でない。なべが とつぜん でる |
| 403 | turn3 相手・turn4 候補1・turn5 相手 | "Mix, mix! Then what?" → "Then what?"、"No! Mix it well!" → "Not yet! Mix it well!"、"The batter is ready!" → "It's all mixed!" | C(客観)／A／B | くりかえし。ともだちに つよすぎる いいかた。batter は むずかしい |
| 404 | turn2 反応2・turn5 候補2 | "Yes! Let's eat!" → "Yes! Golden and fluffy!"、"It looks delicious, too!" → "It tastes so good with honey!" | C(客観)／A(客観) | つぎの「Let's try them!」と Let's が つづく。「How is it?（たべて）」に みためで こたえる |
| 407 | turn2 相手・turn4 反応2 日本語 | "You ate it all!" → "You ate them all!"、「すこしの アイスクリームだよ」→「はい、アイスクリームを すこし！」 | A,B,C／B(客観) | noodles は ふくすう。日本語が ふしぜん |
| 408 | turn4 相手・候補2 反応・turn5 反応2 | "There are no eggs in it!" → "It's just fruit!"、反応 → "No, it doesn't!"、"Sure! Here you go." → "Sure! Coming right up!" | A,B,C／C(客観) | えび・〇〇 を えらぶと たまごの 話に つながらない。おわりの「Here's your food!」と かさなる |
| 409 | turn2 候補1 | "Hot, hot!" → "Spicy, spicy!" | B(客観) | 日本語「からい」と ずれる（hot＝あつい と ならう） |
| 410 | turn5 相手・候補 | "Is there any dessert?" → "What dessert do you have?"、"Yes! Try this! Lamb cookies!" → "Try these sheep cookies!"、"Yes! Try this fruit jelly!" → "Try this fruit jelly!" | A,B,C／A,B | デザートを すすめた すぐ あとに「デザート ある？」。lamb cookies は ひつじの にくに きこえる |
| 412 | おわり | "the best meal" → "the most important meal" | A(客観) | 日本語「いちばん だいじな」と ずれる |
| 415 | turn3 相手 日本語・反応1 | 「みた め」→「みため」、"Red, green and yellow!" → "It looks so pretty!" | B(客観)／A(客観) | ことばの きれめ。あかい ものが ない えらびかたでも いう |
| 416 | turn1 反応1・3 | "…It's a tomato!" を たす | C(客観) | まちがえた とき こたえを いわずに つぎの なぞなぞへ |
| 416 | turn3 候補2 | "It's white and round. You eat it with rice. What is it?" → "It's white and round. You eat it with soy sauce." | A,C | たまごの ヒントが よわい・こどもには ながい |
| 417 | turn4 反応1 | "Just like my curry!" → "Just like my dad's curry!" | C(客観) | チャーハン・〇〇 を えらんだ 子にも「ぼくの カレー」 |
| 418 | turn1 候補2・turn3 反応1 日本語 | "You need some cream, too." → "You need some cream."、「はんぶんこ！」→「はんぶんに なった！」 | B(客観) | さいしょの こたえで too。はんぶんこ は わけあう いみ |

## なおさなかった もの（1人 だけの 指摘）
- A: L420 の しはらい、L416 たまごの「round」（C と ちがう なおしで あわせた）。
- B: L404 の pronoun（them / it。目標が It smells / looks / tastes なので のこした）、L392 の some/any の ターン、L403 の First/Next、L413 harbor・バナナの こたえ、L391 turn5、L401 turn4、L405 turn3、L400 turn4 の please。
- C: L391 の「The map says, find …」、L420 の「good」の くりかえし。
