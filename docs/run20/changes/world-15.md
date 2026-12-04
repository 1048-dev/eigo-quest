# ワールド15（L421〜450）ロールプレイ台本 — 3人レビューの きろく（run20）

方法: docs/run9/BRIEF.md の 3人レビュー（A: アメリカの 小学校の 先生／B: 子どもの ESL 専門家／C: 声優・TTS）を べつべつの エージェントで おこない、
**2人 いじょうが 指摘した ところ** と **客観的な まちがい（なりたたない やりとり・ほかの えらびかたでは つながらない セリフ・かずの まちがい・日本語の 意味の ずれ・
反応と つぎの セリフが つながって おなじ ことばを 2かい いう）** だけを なおした。
台本の 元: `scripts/roleplay/world-15.ts` → `npm run roleplay:merge -- 15`。
ターン数: 5ターン 23・6ターン 7（L425・L430・L435・L440・L445・L449・L450）。小3。
チェック: `npx tsx scripts/roleplay-sim.ts 15` → レビューの まえ 問題 0。なおしの あと 1 → 0（L423 の 下の とおり）。

| L | 場所 | before → after | 指摘 | 理由 |
|---|---|---|---|---|
| 423 | turn5 候補2 | "The rabbit is third!" → "Second is Haru! Third is the rabbit!" | A,B | 「Who's second?」に こたえて いない（さいしょ "Haru! And …" に したが、ハルへの よびかけと みなされたので かえた） |
| 425 | turn1 候補2・turn3 相手 | "You look windy!" → "It looks windy there!"、"Look up at the sky with me!" → "Look at my sky!" | A,B／A,B | ふしぜんな 英語。「へやに いる」を えらんだ 子と いっしょに そらは みられない |
| 428 | turn1 反応1・候補2・反応2 | ハルが「みえた」「2ほんの きの あいだ」と いってから「Which trees?」→ 反応を "Where? I can't see it!" に、候補2 を "Yes! It's up in the trees!" に | A,B,C | じぶんで わかって いるのに きく／みえない 子に どの き？と きく |
| 429 | turn3 相手 | "it's grabbing something" → "it has something in its mouth" | B(客観) | 日本語「くわえてる」と ずれる |
| 430 | turn6 反応1 | "Clap, clap! Great report!" → "Clap, clap! Well done!" | C(客観) | 「That's a great report!」と くりかえし |
| 432 | turn2 相手・turn3 相手・turn4 反応 | "Good catch!" → "Nice stop!"（ナイス トラップ）、"Oh no, I missed!" → "I missed!"、"OK! Catch!" → "OK! Here it comes! Goal!"・反応2 に "Goal!" | A,B,C／C(客観)／A,C | サッカーで キャッチ（て）。Oh no が 2かい。シュートの けっかが ない |
| 433 | turn1 反応2・turn2 相手・おわり | "I won't give up!" → "I'll try!"、"My legs hurt." → "My legs are so tired."、おわり → "Now let's rest and drink some water!" | C(客観)／A(安全)／C(客観) | あきらめないと いった すぐ あとに やめたい。いたいのに がんばらせない。Thank you の くりかえし |
| 435 | turn6 候補1 日本語・おわり | 「おかえし します！」→「スタジオに おかえし します！」、おわり → "Thanks, partner! See you next time!" | B(客観)／C(客観) | おかえし は おくりものの いみに なる。「Great reporting!」と くりかえし |
| 436 | turn1 反応2・turn2 候補 日本語・反応2 | たこの えらびかたで おとこのこを だす、「かれの」→「おとこのこの」、かごの えらびかたで いぬを だす | A(客観)／B | でて いない おとこのこ・いぬを あとで いう。「かれ」は かたい |
| 437 | turn5 反応1 | "The painter is painting him now!" → "Maybe he's hiding!" | A(客観) | できあがった えなのに いま かいて いる |
| 439 | turn1 反応1・turn2 反応2・turn5 相手 | "That's different!" → "Not the same!"、"Four more to go!" → "Three more"、"Two more to find." → "Just one more." | C(客観)／A(客観) | difference の くりかえし。ちがいは ぜんぶで 4つ |
| 440 | turn4 反応1・turn5 候補1 | "Oh! For the dog, too!" → "Oh! A big umbrella!"、"I think she's kind." → "I think they're kind." | A,B,C／A,B,C | でて いない いぬ。she が だれか わからない |
| 441 | turn1 反応2・turn4 反応2・turn5 反応2 | "Stay away from the door!" → "Let's stay in the tent!"、"The tent is strong!" → "Warm and dry!"、"I'm warm now!" → "I'm dry now!" | A(客観)／A,C／A(客観) | テントに ドアは ない。じょうぶ と いった すぐ あとに あなが ある。タオルで あたたかく は ならない |
| 442 | turn2 相手 | "Wow! What colors…" → "What colors…" | C(客観) | 反応「Wow!」と つづく |
| 445 | turn5 反応2 | "Fun! Who's winning?" → "Fun! I love cards!" | C(客観) | こたえの ない しつもんの あと つぎの セリフ |
| 447 | turn4 反応・turn5 反応1 | "Tell me more!" → "OK!"、"Is it Birimo? Ha ha! Yes!" → "It's Birimo! Ha ha!" | C(客観)／A,B,C | つぎの「Give me one more hint.」と おなじ。じぶんの しつもんに じぶんで こたえる |
| 448 | turn4 相手・候補 | "Is there anything next to the dog?" → "What else is in your picture?"、候補 "There's a big sunflower." / "There's a little cat."（反応 "Aww, so cute!"） | A,B,C | ビリモの えを えらんだ 子の えには いぬが いない |
| 449 | turn1 反応1 | "Is it for Ms. Emma?" → "Ms. Emma will love it!" | A,C | こたえの ない しつもん |
| 450 | turn3 反応2 | "Oh no! He's going with it!" → "Look! Birimo is going with it!" | A,B,C | He が だれか わからない。つぎの「Oh no!」と つづく |

## merge の あとで なおした もの（メイン）
- english:lint の 書きかたの ゆれ: L448 の あたらしい 反応「Aww! So cute!」→「Aww, so cute!」（L426 と おなじ 書きかた）。

## なおさなかった もの（1人 だけの 指摘）
- A: L422 turn3、L428 turn5（おかあさん とり）、L430 turn1「I can go first!」、L444 turn4、L450 turn4「Keep going!」（目標の 表現なので のこした）。
- B: L424 turn4、L437 turn4「they」、L446・L464 の「Yes, I am! No, I'm not.」（チェックの きまりで 2つ つづけて こたえる 形）。
- C: L422 turn5、L438 turn1、L444 おわり、L447 turn3。
