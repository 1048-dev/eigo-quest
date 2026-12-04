# ワールド13（L361〜390）ロールプレイ台本 — 3人レビューの きろく（run20）

方法: docs/run9/BRIEF.md の 3人レビュー（A: アメリカの 小学校の 先生／B: 子どもの ESL 専門家／C: 声優・TTS）を べつべつの エージェントで おこない、
**2人 いじょうが 指摘した ところ** と **客観的な まちがい（なりたたない やりとり・キャラの くいちがい）** だけを なおした。
台本の 元: `scripts/roleplay/world-13.ts` → `npm run roleplay:merge -- 13`。
ターン数: 5ターン 26・6ターン 4（L370・L375・L385・L390）。小2 の はんい 4〜6。
チェック: `npx tsx scripts/roleplay-sim.ts 13` → レビューの まえ 問題 0。レビューの なおしの あと 4 → 0（下の 2つ）。

| L | 場所 | before → after | 指摘 | 理由 |
|---|---|---|---|---|
| 362 | turn5 相手 | "Now the captain calls out. Say it with him!" → "The captain calls out. What can we say?" | A,B | 「Let's get on!」は せんちょうの ことばで ない |
| 366 | turn2 相手 | "What does your family do for fun?" → "…do on weekends?" | A,B | 「My mom washes the car.」は あそびで ない |
| 366 | turn5 候補1 | "My brother plays soccer." → "My uncle plays soccer." | C(客観) | 「Who else …?」なのに さっき えらんだ おにいちゃん |
| 373 | turn2 反応2 | "Let me tell you!" → "First, she gets up early. Listen!" | A,B | 「なんじに パンを つくる？」に おきる じかんで こたえる |
| 375 | turn1 反応1 | "Nice! Same as me!" → "Nice! That's a good time!" | A(キャラ・客観) | L387 で リコは 6じに おきる |
| 376 | turn2 候補2 | "Her job looks fun!" → "She's the captain! Her job looks fun!" | A,B | 「What does she do?」に こたえて いない |
| 377 | turn3 候補2 | "Sure! Come again!" → "You're welcome! See you next time!" | B,C | Sure が あわない（さいしょ "Thank you! …" に したが、「Thank you!」への こたえの 形の チェックに かかったので You're welcome に した。「See you again」は lint の textbook-only で next time に） |
| 379 | turn1 反応1・候補2 | 子どもの「Who catches the fish?」に すぐ こたえて いた → "Good question! Let's find out!"、「Who sells the fish?」→「Who buys the fish?」 | A,B,C | turn2・turn3 で リコが おなじ しつもんを くりかえす（目標「Who catches ～?」を のこす ため 候補1 は かえず 反応を かえた） |
| 379 | turn2 反応1 | "He goes out at night." → "He goes out very early." | A,B | turn1 の「あさ はやく」と くいちがう |
| 380 | turn2 相手 | "Next question, please!" → "Ask me more!" | A,B | 「Nice to meet you!」を えらぶと まだ しつもんして いない |
| 388 | turn2 相手 | "What about the people here? What do they do?" → "What about the people here?" | A,B | 「The people here are kind.」が こたえに ならない |

## merge の あとで なおした もの（メイン）
- english:lint の phrasebook error: L369 の おわり「See you again!」→「See you next time!」（textbook-only）。

## なおさなかった もの（1人 だけの 指摘）
- A: L384 の「Oh, I got it」。 B: L369 turn1、L376 turn3「cook / chef」。 C: L384 の「Slowly!」の よみ（TTS は ゆっくり よまない）。
