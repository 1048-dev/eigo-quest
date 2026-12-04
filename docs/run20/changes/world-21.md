# ワールド21（L601〜630）ロールプレイ台本 — 3人レビューの きろく（run20）

方法: docs/run9/BRIEF.md の 3人レビュー（A: アメリカの 小学校の 先生／B: 子どもの ESL 専門家／C: 声優・TTS）を べつべつの エージェントで おこない、
**2人 いじょうが 指摘した ところ** と **客観的な まちがい** だけを なおした（ワールド17〜20 と おなじ きじゅん）。
台本の 元: `scripts/roleplay/world-21.ts` → `npm run roleplay:merge -- 21`。
ターン数: 5ターン 23・6ターン 7（L605・L610・L615・L620・L625・L629・L630）。小4・ステージ3。
チェック: `npx tsx scripts/roleplay-sim.ts 21` → レビューの まえ 問題 0。なおしの あと 3 → 0（L603・L609・L614、下の とおり）。

| L | 場所 | before → after | 指摘 | 理由 |
|---|---|---|---|---|
| 601 | turn3 反応2 | "I usually call them." → "I usually call my friends." | A,C | them が なにを さすか わからない |
| 604 | turn2 反応1・2・turn4 相手 | "Oops! Sorry!" → "Oops!"、"Oh! The tower? Sorry!" → "Oh! The tower?"、"Ring, ring... Hello?" → "Ring, ring! Hello?" | A,B,C／C(TTS) | つぎの "I'm so sorry." と あわせて あやまるのが 3かい つづく。"..." は TTS が よみにくい |
| 606 | turn3 相手 | "Wait, I'm moving my computer." → "Oops! I pushed a button." | A,B,C | パソコンを うごかしても カメラは きれない（反応「カメラが きれてる」に つながらない） |
| 607 | turn2 反応2・turn4 相手 | "The bottom... Click!" → "The bottom. Click!"、"My screen is black!" を とった | C(TTS)／A(客観) | まっくらな がめんが みえるのは 子どもの ほう |
| 608 | turn3 日本語・候補1 | 「ぼくの えが」→「ぼくの がめんが」、"No. The screen froze." → "Yes, but the screen froze." | B,C／B(客観) | え は「絵」。がめんが とまって いても すがたは みえる |
| 609 | turn1 候補1 | "I'm in my room. Let me show you my room." → "I'm in my bedroom upstairs. Let me show you my room." | B,C | room が 2かい。（"I'm upstairs." だと「Where…?」の こたえに ならず シミュレーションに かかった） |
| 610 | turn1 反応2 | "It's nine at night. I'm in my pajamas!" → "… The stars are out!" | A,B,C | turn5 で「みて！ パジャマ きてるの」を あたらしい ことと して いう |
| 611 | turn4 日本語 | 「かのじょに つたえて」→「リコに つたえて」 | B | 子どもむけで ない ほんやく ちょう（客観的に ふしぜん） |
| 612 | turn4 相手・候補・反応、turn5 候補2 日本語 | "Look at my note! Is it OK?" → "Is that everything?"、候補 "Yes, that's everything. Thank you." / "Yes! You're a great helper!"、反応 "Any time!" / "Thanks! I'm a message robot!"、「とにかく ありがとう」→「でも、ありがとう」 | A,C／A,B／B | でんわ なので メモは みえない。"You're welcome!" が 2かい つづく |
| 613 | turn5 反応1 | "You're a great message helper!" → "Ha ha! See you later!" | B,C | すぐ まえの 相手の "You're a great helper." と おなじ ほめかた |
| 614 | turn3 反応1・候補2 | "No! He heard it wrong!" → "I did! But Birimo heard it wrong!"、"That's not right! Riko says the bus …" → "That's not right! The bus …" | A,B,C／B,C | リコに きいたのに 「かれが」と こたえる。リコ ほんにんに「リコが いってた」と いって いる（目標「Riko says ～」は turn1 に のこる） |
| 617 | turn1・turn3・turn4 相手 | "at seven last night" → "at eight"、"Kiko called Birimo at seven, too." → "… at seven last night."、"Pretend you're calling me back now." → "Pretend I called you this afternoon. Now you're calling me back." | C(客観)／A,B | L620・L629 では ハルは 7じに おふろ（でんわ して いない）。turn1 と おなじ でんわの りゆうを turn5 で また きくので ちがう こたえに なる |
| 618 | turn4 候補1・反応1 日本語 | 「やねの うえの すまで」「す！」→「とりの す」 | A,B | す だけ では わからない |
| 620 | turn4 相手・turn6 候補2 日本語 | "So, who ate the pie?" → "So, what does that tell us?"、「パンくず」→「パイの かけら」 | A,B／A,B,C | こたえ「わたしたちは たべて いない」が しつもんに こたえて いない（turn5 で おなじ しつもん）。パンくず は パンの くず |
| 625 | turn1・turn2 相手 | "I got your email! What did you write about?" → "You're writing me an email! What's it about?"、"What did you do first?" → "Tell me more! What did you do last weekend?" | B,C／A,B,C | 子どもは「かいて いる」（現在）。「さいしょに なにを した？」は りょこうを えらんだ とき だけ つながる |
| 627 | turn5 日本語 | 「こんどは わたしが なにが すきか きいて！」→「こんどは わたしに、…」 | B | 「わたしが」で いみが かわる |
| 628 | turn2 相手・turn4 反応・turn5 相手 | "tell them?" → "tell your family?"、"Look! The bird says yes!" → "The bird says yes!"、"It's nodding! It's flying away!" → "It's nodding! Off it goes!"、"Look! It's flying …" → "Wow! It's flying …" | A／A,B,C | おばあちゃん 1人の ときに them。反応と つぎの セリフで Look・flying が 2かい |
| 629 | turn3 相手 | "just like the first day!"（「さいしょの ひと おなじ」）→ "just like our first call!"（「さいしょの でんわと おなじ」） | A,B,C | L601 には でんわが ない。かなで「ひと（人）」に よめる |
| 630 | turn1 相手 | "Our next caller" → "Our first caller" | C(客観) | まだ だれも でんわ して いない |

なおさなかった もの（1人 だけ・好みの ちがい）: L601「They carry letters!」の 時制、L603「I'll get him」の くりかえし（"I'll tell him." に したら 目標の ターンが 2/5 に へって シミュレーションに かかったので もどした）、
L610「Really?」の おおさ・「go to school」、L614 turn2 の ききかた、L615「the meeting was at four」（話法の 時制の 一致 で ただしい）、L621「けんめい」、L624「be safe」、
L629 の 目標が 候補に ない という 指摘（シミュレーションで 目標は ぜんぶ つかわれて いる）、L630「Fun!」・turn6 の I、電話での 名のり "I'm Kiko"（"This is Kiko" は 3人称の チェックに かかる）。

merge の あとの english:lint で なおした もの: L627 turn1 候補2 "I like letters because they're exciting!" → "… they're special!"（grammar-habit error。反応も "Me too! I love getting letters!" に）、
書きかたの ゆれ（warn）: L602 "OK, thanks!" → "OK. Thanks!"、L603 "Great, thanks!" → "Great! Thanks!"、L604 "Oh! Sorry to bother you." → "Oh, sorry …"・"Hello. May I speak to Tom, please?" → "Hello, may I …"、L615 "OK, thank you!" → "OK. Thank you!"、L630 "Yes! Loud and clear!" → "Yes, loud and clear!"。
