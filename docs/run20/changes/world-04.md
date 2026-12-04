# ワールド4（L91〜120）ロールプレイ台本 — 3人レビューの きろく（run20）

方法: docs/run9/BRIEF.md の 3人レビュー（A: アメリカの 小学校の 先生／B: 子どもの ESL 専門家／C: 声優）を それぞれ べつに おこない、
**2人 いじょうが 指摘した ところ** と **客観的な まちがい（なりたたない やりとり・訳の ずれ・TTS が へんに よむ）** だけを なおした。
台本の 元: `scripts/roleplay/world-04.ts` → `npm run roleplay:merge -- 4` で world-04.json に 入れる。
ターン数: 4ターン 23・3ターン 7（小1 の はんい 3〜4）。

| L | 場所 | before → after | 指摘 | 理由 |
|---|---|---|---|---|
| 93 | turn3 | "What is it?" + "It's stop!" → "What does it say?" + "It says stop!" | A,B,C | かんばんの もじの いいかたと して 不自然 |
| 99 | turn1 候補1・turn2 反応1 訳 | I like it! = すてき！ → すき！ | B(訳) | 訳の ずれ |
| 103 | turn3 相手 | "Is it a frog?" → "Is it a dog?" | A(客観) | turn2 で「おおきい」と こたえた 子に カエルは あわない |
| 105 | turn2 相手 | "Do you know? Push the button and ask!" → "Push the button and ask!" | チェック(客観) | Do you know? への こたえに ならない |
| 105 | turn4 相手 | "Great quiz! Take a bow! Say thank you!" → "You did great! Take a bow!" | A,C | Great quiz が へん・めいれいの つづきすぎ |
| 106・109・110 | Grr | "Grr!" → "Roar!"（3 か所） | C(客観) | TTS が G-R-R と よむ おそれ（ワールド1 の Brr と おなじ） |
| 107 | turn3 相手 | "Let's swap masks!" → "Here's a new mask!" | A,B | こうかんすると 子どもが ねずみに なる はずで わかりにくい |
| 109 | turn3 相手 | "I know the way. What do you say to me?" → "I want to go with you! What do you say?" | A,B | みちを しって いる フクロウに「Come with me!」は ぎゃく |
| 112 | turn2 反応1 | "Yes! Very, very small!" → "Right! …" | A,B | 子どもの「No!」の あとの「Yes!」が まぎらわしい |
| 113 | turn1 候補2 | "It's so fast!" → "It's super fast!"（反応 "Yes! Zoom, zoom!"） | チェック(客観) | so が ききとりで きえて 1ばんめの 候補と 区別 できない |
| 114 | turn4 候補1 | "It's fat." → "It's round." | A,B | fat は こどもむけに よくない |
| 115 | turn2 | "It's slow. Is it a sloth?" → "It hangs in the tree. It's slow!"（候補 "This is a sloth." / "It's a sloth. It's slow and cute."） | A,B | 相手が こたえを さきに いって しまう |

## なおさなかった もの（1人 だけの 指摘・スタイル）
- L113「Slow and steady!」(B: 慣用句が むずかしい)、L98「Let's make a card.」が What do you want to make? の こたえと して すこし まわりくどい(A)、
  L95「Meow!」が とつぜん(A)、L118 の 〇〇 への 反応が ながめ(C) などは 1人 だけの スタイル指摘なので そのまま。
