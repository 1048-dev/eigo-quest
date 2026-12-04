# ワールド16（L451〜480）ロールプレイ台本 — 3人レビューの きろく（run20）

方法: docs/run9/BRIEF.md の 3人レビュー（A: アメリカの 小学校の 先生／B: 子どもの ESL 専門家／C: 声優・TTS）を べつべつの エージェントで おこない、
**2人 いじょうが 指摘した ところ** と **客観的な まちがい（なりたたない やりとり・ほかの えらびかたでは つながらない セリフ・日本語の 意味の ずれ・
反応が しつもんで おわるのに つぎの セリフが べつの しつもん・反応と つぎの セリフで おなじ ことばを 2かい いう）** だけを なおした。
台本の 元: `scripts/roleplay/world-16.ts` → `npm run roleplay:merge -- 16`。
ターン数: 5ターン 22・6ターン 8（L455・L460・L465・L470・L475・L476・L479・L480）。小3。
チェック: `npx tsx scripts/roleplay-sim.ts 16` → レビューの まえ 問題 0。なおしの あと 1 → 0（L479 の 下の とおり）。

| L | 場所 | before → after | 指摘 | 理由 |
|---|---|---|---|---|
| 452 | turn5 候補1 | "I carried a bag." → "I carried the water bottles." | A(客観) | ビリモが にもつを ぜんぶ はこんだ ことに なって いる |
| 454 | turn1 反応1・turn5 相手 | "Small? What was it?" → "Small? I wonder what it was!"、"Phew!" → "Oh!" | A,B,C／C(TTS) | こたえの ない しつもん。Phew は TTS が よみにくい |
| 455 | turn3 反応1 日本語 | 「文だね」→「ぶん だね」 | B,C | 漢字（この 台本は かな だけ） |
| 456 | turn2 相手 | "Yes! And I drank…" → "And I drank…" | C(客観) | 反応の「Yes!」と つづく |
| 457 | turn4 候補2 日本語 | 「たくさん かいたの」→「もじを たくさん かいたの」 | B(客観) | えを かいた と よめて しまう |
| 459 | turn1 反応1 | "Did you play on the swings?" → "The park! Nice!" | A,B,C | こたえの ない しつもんの あと「Was it fun?」 |
| 460 | turn1 反応1・turn2 相手・turn3 反応2・turn5 反応1 | "Did you see any fish?" → "How nice!"、"Oh, nice! Was it fun?" → "Was it fun?"、"I rode a big slide" → "I went down a big slide"、"Did you find a good book?" → "I love the library, too!" | A,B／C(客観)／A,B／B,C | こたえの ない しつもん。「Oh, nice! Oh, nice!」。ride a slide は いわない |
| 461 | turn3 相手 | "Nice! Who is it for?" → "Who is it for?" | C(客観) | 「Oh, nice! Nice!」 |
| 463 | turn1・turn2・turn4 相手 | つぼの しょくにんさんを さいしょに だす、"Wow! Who taught you?" → "Who taught you?"、"Her grandpa taught the pot maker." → "The pot maker's grandpa taught her." | A,B／C(客観)／A,B,C | とつぜん「なにが できる？」。Wow の くりかえし。Her が だれか わからない |
| 464 | turn2 相手・おわり | "Phew!" を けす、おわり → "Let's draw this view together!" | C(TTS)／C(客観) | TTS。「You didn't give up!」が 2かい |
| 465 | turn6 反応2 | "Ooh!" → "Wow!" | C(TTS) | TTS が よみにくい |
| 466 | turn2・3・4 相手、turn3 反応1、turn4 反応、turn5 反応1 | "A king! Was he kind?" → "Was he kind?"、"He was lonely in his big castle." → "He lived all alone…"、とりの えらびかたの 反応に「it brought him a box」、"A box! What was inside…" → "What was inside…"、「Let's read more tomorrow!」の 反応 → "Good guess!" / "Wow, maybe!"、"A dragon! Was he big?" → "A dragon! How cool!" | C(客観)／C(客観)／A,B,C／C(客観)／C(客観)／A,B,C | くりかえし。とりの えらびかたでは はこが でて いない。あした よもうと いって すぐ つづく。こたえの ない しつもんで おわる |
| 467 | turn4 反応1 | "Yes! And after that?" → "Yes! Great order!" | A,B,C | こたえの ない しつもんの あと サンドイッチの 話 |
| 468 | turn1 反応1 | "Yes! Next to the castle!" → "Yes! An apple tree, next to the castle!" | A(客観) | この えらびかたでは りんごが でないのに「りんごを あげた」 |
| 469 | turn2 反応1 | "He felt surprised! He didn't expect a box." → "I think he felt surprised! A box for him!" | B(客観) | expect は むずかしい・日本語は「おもう」 |
| 470 | turn2 候補2 日本語・turn4 反応2・turn6 相手・turn6 反応1 | 「いぬに あいました」→「いぬを みました」、"Me too! I'm excited, too!" → "Me too! What a fun story!"、"What a great story!" → "Thanks!"、"Here it goes!" → "Here I go!" | A,B／A,C／C(客観)／B,C | saw と あう の ずれ。おなじ ことの くりかえし。Here it goes は ふしぜん |
| 471 | turn2 反応1 | "Was the water cold?" → "I love the sea!" | B,C | こたえの ない しつもん |
| 473 | turn1 反応2・turn2 反応2・turn3 反応1・turn4 反応1 | 「だいじょうぶ？」の えらびかたでも いぬを だす、"Were you cold?" → "Snow is so cold!"、"It was! It was so tall!" → "Yes! It was so tall!" | A,B,C／A,B,C／C | いぬが でて いないのに「Silly dog!」。こたえの ない しつもん。くりかえし |
| 476 | turn2・4・5 相手 | "Go?" → "The first word is go!"、"Eat?" → "Next is eat!"、"Buy?" → "Buy, like buy a toy!" | B,C | 「いこう？」に きこえる。Buy が Bye に きこえる |
| 477 | turn5 候補1 | "a tall man caught it" → "a tall man got it down" | A,C | きに ひっかかった ぼうしを caught は ちがう |
| 478 | turn2 相手 | "Nice! How was it?" → "How was it?" | C(客観) | 「Nice! Nice!」 |
| 479 | turn2 相手・turn3 候補1 | "Me too! Now you ask me!" → "Now you ask me!"、"At the wall painting!" → "I went to the wall painting. It's so old!" | A,C／A,B,C | Me too の くりかえし。Where did you go に At は まちがい（"To the wall painting!" は チェックで「Where の こたえの 形で ない」と なったので かえた） |
| 480 | turn2 相手・turn3 反応1・turn4 反応2・turn6 相手 | "Great start!" を けす、"A box! What was inside?" → "A box! How exciting!"、"Me too! What a surprise!" → "Wow! What a surprise!"、"Bravo!" を けす | C(客観)／A,B,C／C／C(客観) | くりかえし。こたえの ない しつもん |

## なおさなかった もの（1人 だけの 指摘）
- A: L470 turn2 候補1（ネコでも flew）、L472 turn3、L479 turn6。
- B: L463 turn5 候補2、L464 turn2 の「Yes, I was. No, I wasn't.」（チェックの きまりで 2つ つづけて こたえる 形）。
- C: L458 の なぞなぞの 1人称、L459 turn2 反応2、L462 の「Ha ha!」の おおさ。
