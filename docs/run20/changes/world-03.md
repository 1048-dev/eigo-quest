# ワールド3（L61〜90）ロールプレイ台本 — 3人レビューの きろく（run20）

方法: docs/run9/BRIEF.md の 3人レビュー（A: アメリカの 小学校の 先生／B: 子どもの ESL 専門家／C: 声優）を それぞれ べつに おこない、
**2人 いじょうが 指摘した ところ** と **客観的な まちがい（なりたたない やりとり・訳の ずれ・TTS が へんに よむ）** だけを なおした。
台本の 元: `scripts/roleplay/world-03.ts` → `npm run roleplay:merge -- 3` で world-03.json に 入れる。
小1 なので 3〜4 ターン（3ターン 13・4ターン 17）。相手は goalJa の なまえと おなじ。

| L | 場所 | before → after | 指摘 | 理由 |
|---|---|---|---|---|
| 61 | turn3 反応1 | "Wow! Super French!" → "Wow! Great French!" | A,C | 不自然な いいかた |
| 62 | turn2 候補2 | "Nice to meet you, too, Haru!" → "Nice to meet you, Haru!" | A,C | カンマ 2つで いいにくい |
| 63 | turn3 候補1 | "Red!" → "Red, please!" | A,B | ほかの 候補（Pink, please!）と そろえる |
| 64 | turn4 反応2 | "Bow... So polite!" → "So polite! Nice!" | C(客観) | TTS が bow を「リボン」の よみに する おそれ |
| 65 | turn2 相手 | "Ask the name!" → "Ask their name!" | A,B | 不自然・わかりにくい |
| 67・69・70 | 相手 | "Here's some water. Here you are." など → "Here's some water!"／"Here, take my jacket!" | A,C | Here の くりかえし |
| 70 | turn1 候補3 | "No. I'm sleepy." → "I'm sleepy." | A,B | Are you OK? への No. が へん |
| 74 | turn1 反応1 | "Here I go!" → "Ha ha! Show me your hand!" | A,C | 子どもが もう「じゃんけんぽん」と いった あと |
| 75 | turn2 候補2 訳 | 8ほん → 8ぽん | B(客観) | 10ぽん と そろえる（はっぽん） |
| 82 | turn3 反応2 | "That's OK! What a big lunch!" → "That's OK! More for me! Ha ha!" | A,B | No, I don't. への 反応に なって いない |
| 83 | turn1 相手 | "Let's make a salad! Tomatoes, carrots and onions! I like tomatoes. Your turn!" → "Let's make a salad! I like tomatoes. Your turn!" | B,C | 小1 には ながい |
| 83 | turn3 候補1 | "OK! Hmm... It's OK!" → "Hmm... It's OK!" | A,C | OK の くりかえし |
| 90 | turn1 相手 | "Who are you?" → "What's your name?" | A,B | はっぴょうする 子に Who are you? は つめたい・L106 で ならう 形 |
| 90 | turn3 相手 | "What color and sport do you like?" → "What color and what sport do you like?" | A,B | 2つ まとめた しつもんが わかりにくい |

## チェックで なおした もの（レビューの まえ）
- L67 turn4「I'm happy, too!」→「I'm happy! Let's play!」、L79 turn4「Bye, rainbow! See you!」→「See you, rainbow!」: 候補どうしの ことばが おなじで、いっても その 候補に ならなかった（roleplay-answer-mismatch）。
- L80 turn2「Do you want a star or a heart?」→「A star or a heart?」: Do you ～? の こたえは Yes/No の 形と みなされる（A star, please. が こたえに ならない）。

## なおさなかった もの（1人 だけの 指摘・スタイル）
- L64 turn1 の 相手の セリフが ながい(B)、L66 反応の 過去形「I ate a big breakfast!」(B)、L70 おわりの「We help each other.」(A)、L73 turn2 の 5つ かぞえる 候補(C)、L75 turn2 の ながれ(C)、L87 turn1 の サイコロの せつめい（4文。あそびの ルールなので のこす）は 1人 だけの 指摘なので そのまま。
