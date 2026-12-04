# ワールド2（L31〜60）ロールプレイ台本 — 3人レビューの きろく（run20）

方法: docs/run9/BRIEF.md の 3人レビュー（A: アメリカの 小学校の 先生／B: 子どもの ESL 専門家／C: 声優）を それぞれ べつに おこない、
**2人 いじょうが 指摘した ところ** と **客観的な まちがい（なりたたない やりとり・訳の ずれ・シミュレーションの エラー）** だけを なおした。
台本の 元: `scripts/roleplay/world-02.ts` → `npm run roleplay:merge -- 2` で world-02.json に 入れる。
小1 なので 3〜4 ターン（3ターン 10・4ターン 20）。相手は goalJa の なまえ（いままでの 相手）と おなじ。

| L | 場所 | before → after | 指摘 | 理由 |
|---|---|---|---|---|
| 32 | turn2 反応2 | "Hi! I'm so happy!" → "Yay! I'm so happy!" | A,C | もう あいさつ した あとの Hi! |
| 32 | turn4 候補2 | "Sure! Cheese!" → "Sure! Like this!" | A,B | Cheese は しゃしんの ときの ことば |
| 33 | turn4 候補2 | "Thanks! That's nice!" → "Thanks! Let's draw a cat!"（反応 "Yes! A cat and a flower!"） | A,B | クレヨンを もらって That's nice! は へん |
| 34 | turn3 候補 | "Me too!" / "Me too! They're sleepy!" → "Me too! They're cute!" / "They look sleepy!" | 客観 | 2つめを いっても 1つめの 候補に なる（check） |
| 35 | turn4 候補2 | "Look! It's my favorite." → "Look! It's my dog." | A,B | なにが すきか わからない |
| 39 | turn3 | "And this chip. Is it sweet?" → "And these chips. Are they sweet?"（候補 They're salty ～） | 客観 | turn4 の "the chips" と 数が あわない |
| 39 | turn4 候補1 | "I like the strawberry." → "I like the strawberry. It's yummy!" | 客観 | 目標 It's yummy! を のこす（上の 修正で きえた） |
| 45 | turn4 反応 | "Hmm... is it a fish?" → "Hmm... a fish? A dolphin? So hard!"（ねこ も おなじ） | A,B | しつもんの まま おわりに なる |
| 49 | turn1 訳 | かたづけて ね！ → かたづけてね！ | 客観 | 区切りの まちがい |
| 50 | turn2 反応2 | "Let's look! No..." → "Let's look! Hmm, not here." | A,C | TTS の "No..."・いみが わかりにくい |
| 51 | turn1 候補2 | "Let's go to the library."（反応 Oh, the library!）→ "OK! Let's go!" | A,B | turn2 で おなじ 候補が また 出る |
| 51 | turn2 相手 | "Hmm, it's hot today." → "Hmm, wait. It's hot today." | A,B | こうえんに いく ことに なった あとの ながれ |
| 53 | turn2 訳 | みぎと ひだり → ひだりと みぎ（2 か所） | B(客観) | 英語の じゅんばんと あわせる |
| 54 | turn2 反応2 | "Yummy choice!" → "Ooh, yummy!" | A,C | 不自然 |
| 55 | turn3 反応1 | "OK! Me next to you!" → "OK! I'm next to you!" | A,B | 文法 |
| 55 | turn4 相手 | "Look! We're here! Push the button!" → "Look! We're almost there! Push the button!" | A,C | ついてから ボタンを おすのは ぎゃく |
| 59 | turn1 相手 | "Happy New Year!" → "Hi! Happy New Year!" | 客観 | 子どもの 候補と まったく おなじ 文（check） |

## なおさなかった もの（1人 だけの 指摘・スタイル）
- L49 turn1「Clean up, please!」を 子どもが ハルに いう（A）: 目標の 表現なので のこした。L49 反応「In they go!」（B）、L53 おわり「Safe and sound!」（B）は 1人 だけ。
- L57 turn2「I want a goldfish!」→「You can't eat it!」は わざと の じょうだん（C は よいと した）。
