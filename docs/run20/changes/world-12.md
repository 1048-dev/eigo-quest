# ワールド12（L331〜360）ロールプレイ台本 — 3人レビューの きろく（run20）

方法: docs/run9/BRIEF.md の 3人レビュー（A: アメリカの 小学校の 先生／B: 子どもの ESL 専門家／C: 声優・TTS）を べつべつの エージェントで おこない、
**2人 いじょうが 指摘した ところ** と **客観的な まちがい（なりたたない やりとり・こたえられない しつもん・文法・訳の ずれ）** だけを なおした。
台本の 元: `scripts/roleplay/world-12.ts` → `npm run roleplay:merge -- 12`。
ターン数: 5ターン 26・6ターン 4（L340・L350・L355・L360）。小2 の はんい 4〜6。
チェック: `npx tsx scripts/roleplay-sim.ts 12` → レビューの まえ・あと とも 問題 0（書いた エージェントの さいしょの 実行で L339 の 13語の 候補・L348 の 反応と 候補の かさなりを なおした）。

| L | 場所 | before → after | 指摘 | 理由 |
|---|---|---|---|---|
| 331 | turn3 反応2 | "Ha ha! The jacket is big!" → "Ha ha! I grew a lot!" | A,B,C | 「せが たかいね」に うわぎの はなしで こたえる |
| 331 | turn4 相手 | "My heart is jumping!" → "My heart is beating fast!" | A,C | ふしぜんな 英語 |
| 332 | turn1 相手・候補 | "Do you have a good friend?" → "Do you have a photo of your friend?"（訳 この こが…） | A,B | He / She が だれを さすか わからない |
| 335 | turn4 反応2 訳 | その この うたを ききたい！→ その こが うたうのを ききたい！ | B,C | よみにくい |
| 336 | turn1 反応1 | "Let's shoot a ball!" → "Let's shoot some baskets!" | A,B | ふしぜんな 英語 |
| 339 | turn3 候補2 | "I like your flowers!" → "I like your sunflower!" | C(客観) | 相手は ひまわり 1りん |
| 343 | turn4 反応2 | "Nice! Do you play tag?" → "Nice! Tag is fun!" | A(客観) | つぎの セリフに うつるので こたえられない しつもん |
| 344 | turn3 相手 | "What time does it start?" → "What time does your practice start?" | B(客観) | 「I practice at home.」の あとでは it が なにか わからない |
| 345 | turn3 反応1 | "Nice! What books do you like?" → "Nice! Reading is fun!" | A(客観) | こたえられない しつもん |
| 345 | turn3 候補3 訳 | ほうかごは 〇〇。→ ほうかごは 〇〇 を するよ。 | B(きまり・客観) | 〇〇 の 訳に うごきが ない |
| 350 | turn2 候補 | 「I saw a big fish.」を たした | A(客観) | うみへ いった 子に あう こたえが ない |
| 350 | turn5 候補1 | "I ate rice balls … It was delicious." → "I ate a rice ball …" | B(文法・客観) | ふくすうに It |
| 352 | turn5 | "Where is your favorite place in your house?" → "Where is your favorite toy?"（候補「It's in my room.」「It's in my toy box!」） | A,B | 「It's in my room.」が こたえとして ふしぜん |
| 356 | turn3 反応1 | "You're a good host!"（じょうずな ホストね）→ "You're so welcoming!"（おもてなし じょうずね） | B(客観) | ホストは こどもむけで ない いみに とられる |
| 358 | turn2 相手 | "Tell me more! Where did you go?" → "Tell me about another fun day! Where did you go?" | A,B,C | うんどうかい・がくえんさいを えらんだ あとに つながらない |

## merge の あとで なおした もの（メイン）
- english:lint の phrasebook error: L338「Do you want to fly it?」→「Will you fly it?」（ステージ1 で Do you want to は つかわない）、
  L353 の 反応「I agree!」（ステージ3〜）→「Me too!」。
- 1文 9語の warn: L342 の おわり「This school is big, but now we know it!」→「Now we know this big school!」、L356 の 候補「I want to talk with friends around the world.」→「I want friends around the world.」。

## なおさなかった もの（1人 だけの 指摘・スタイル）
- A: L337 turn1 反応、L338 turn5 相手、L341 turn5 相手、L348 の「Yum!」の くりかえし、L357 turn1 相手。
- B: L348 の「delicious」「very good」、L351「Cool!」の くりかえし。 C: L337 turn5 反応。
- 子どもの 候補の 一人称が ワールド11 は「ぼく」、ワールド12 は「わたし」（B。スタイルの ちがいと した）。
