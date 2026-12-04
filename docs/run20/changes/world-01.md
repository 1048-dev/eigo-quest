# ワールド1（L1〜30）ロールプレイ台本 — 3人レビューの きろく（run20）

方法: docs/run9/BRIEF.md の 3人レビュー（A: アメリカの 小学校の 先生／B: 子どもの ESL 専門家／C: 声優）を それぞれ べつに おこない、
**2人 いじょうが 指摘した ところ** と **客観的な まちがい（なりたたない やりとり・訳の ずれ・TTS が へんに よむ）** だけを なおした。
台本の 元: `scripts/roleplay/world-01.ts` → `npm run roleplay:merge -- 1` で world-01.json に 入れる。

| L | 場所 | before → after | 指摘 | 理由 |
|---|---|---|---|---|
| 2 | turn1 反応 | "Goodbye! / See you! Oh, wait!" → "Oh, wait!" | A,C | さよならの くりかえし |
| 2 | turn2 相手 | "Will you come to school tomorrow?" → "Let's play tomorrow, OK?"（反応も "Yay!" / "Great!"） | A,B | will が むずかしい・不自然 |
| 2 | turn3 相手 | "Here comes my bus!" → "Look! My bus!"（反応 "Bye! Be careful!"） | B,C | 慣用句・See you tomorrow の くりかえし |
| 3 | turn3 候補2 | "I'm great! Let's go!" → "Yes! Let's go!" | A,B | Are you ready? の こたえに ならない |
| 3 | turn2 反応2 | "I'm fine, thank you!" → "I'm good, thanks!" | lint,客観 | かたい 表現（stiff-phrase） |
| 4 | turn1 反応 | "Happy is good!" → "Yay! That's good!"／"Let's eat lunch soon!" → "Lunchtime is soon!" | A,B／B(訳) | 不自然・訳の ずれ |
| 4 | turn2 | "Are you happy now?" + "Yes! I'm hungry!" → "How are you now?" + "I'm happy!" / "I'm hungry!"（Yum を けす） | A,B,C | こたえが あわない・Yum の くりかえし |
| 4 | turn3 相手 | "Mmm, yummy!" → "Yum!" | C(客観) | TTS が Mmm を へんに よむ |
| 4 | 全体 | "lunch time" → "lunchtime" | 客観 | ハウススタイル（spelling-unify） |
| 7 | turn2 反応1 | "Let's get pink ones!" → "Pink balloons are the best!" | A,B,C | Let's get の くりかえし・ones |
| 9 | turn3 反応 | "Ready or not? Here I am!" → "Ten! Can you find me?"／候補2 "OK! Let's count! One, two, three..." 反応 "I'm hiding! Keep counting!" | A,B,C | かくれる 役と 数える 役が ぎゃく |
| 11 | turn3 反応1 | "OK! Touch your head!" → "OK! Head, shoulders, knees and toes!"／反応2 訳 できた → わかった | B,C／B(訳) | おわりの まえに めいれい |
| 12 | turn1 | "This is the face. What's next?" → "You draw now. What's this?"（候補 This is the nose. / This is the mouth. / Eyes!） | A(客観) | This is the nose. が こたえに ならない |
| 14 | turn1・2 相手 | "Oops! Your pencil!" → "Oops! I dropped your pencil!"、"Ouch! My foot!" → "Ouch! You stepped on my foot!" | A(客観) | あやまる わけが わからない |
| 14 | おわり | "All clean! Thank you!" → "All clean! Yay!" | A,C | Thank you の くりかえし |
| 15 | turn2 相手 | "Give me an order! Say 'Emma says'." → "Your turn! Tell me what to do!" | A,B,C | order が かたい・TTS の ' ' |
| 17 | turn1 反応1 | "Yes! A big elephant!" → "Yes! An elephant!" | C(客観) | つぎの「big or small?」の こたえを さきに いう |
| 18 | turn1 反応2 | "OK! No apples for you." → "That's OK!" | A,B,C | つめたく きこえる |
| 18 | turn3 相手 | "What fruit do you like?" → "What other fruit do you like?"／turn2 候補2 訳に「すきじゃない」 | C(客観)／B(訳) | ぶどうと いった あとに おなじ しつもん |
| 19 | turn3 相手 | "And here's an egg. Here you are." → "And an egg! Here you are." | A,B,C | here の くりかえし |
| 21・22 | Brr | "Brr!" → "Ooh, …"（3 か所） | C(客観) | TTS が B-R-R と よむ おそれ |
| 24 | turn1 反応2 | "Catch! Good idea!" → "Good idea!" | C(客観) | つぎの "Catch!" と かさなる |
| 25 | turn2 反応1 | `Dad says, "Nice to meet you, too!"` → "My dad says nice to meet you, too!" | C(客観) | TTS の 引用符 |
| 25 | おわり | "What a fun family day!" → "What a fun day at the park!" | A,B | ハルの かぞくの 日 |
| 26 | turn2 | 候補 "It's a circle!" を たす | A,B,C | turn1 で まるを えらぶと こたえが ない |
| 27 | turn1・おわり | "Let's practice for sports day!" を けす／"Let's do our best" → "Let's have fun on sports day!" | A,B | ながい・直訳 |
| 28 | turn1 相手 | "Hi! I'm Kiko." を けす | A,B | L2 から しって いる |
| 29 | 反応 | "OK! Here's some candy." → "OK! Candy for you."／"Mmm, …" → "Wow, …" | C(客観) | Here の くりかえし・TTS |
| 30 | turn1 反応 | "Nice to meet you!" → "Great to see you (again)!" | A,B | L1 で もう あって いる |
| 30 | turn4 訳 | いま どんな きもち？ → げんき？ | A(訳) | How are you? の 訳 |

## なおさなかった もの（1人 だけの 指摘・スタイル）
- L9 turn3 の 10語の かぞえ（1〜10）: C と lint（文の 長さ warn）が 指摘。B は「この レッスンの 目標なので よい」。かぞえる こと 自体が L9 の 目標なので のこした。
- L13「Guess again!」(A)・「Good guess」(C)、L8「How many eyes do you have?」(B)、L16・L17 の 形容詞(B)、L12 の「じぶんの」(B)、L14「きょうりょく」(B)、L20・L24・L5 の 流れ(C) などは 1人 だけの スタイル指摘なので そのまま。
