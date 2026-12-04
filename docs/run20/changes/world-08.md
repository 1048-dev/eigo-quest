# ワールド8（L211〜240）ロールプレイ台本 — 3人レビューの きろく（run20）

方法: docs/run9/BRIEF.md の 3人レビュー（A: アメリカの 小学校の 先生／B: 子どもの ESL 専門家／C: 声優・TTS）を それぞれ べつに おこない、
**2人 いじょうが 指摘した ところ** と **客観的な まちがい（なりたたない やりとり・訳の ずれ・TTS が へんに よむ・lint の error・かな いがいの もじ）** だけを なおした。
台本の 元: `scripts/roleplay/world-08.ts` → `npm run roleplay:merge -- 8` で world-08.json に 入れる。
ターン数: 小2（4〜6）。5ターン 27 レッスン、6ターン 3 レッスン（ふくしゅうの L220・L235・L240）。
チェック: `npx tsx scripts/roleplay-sim.ts 8` → レビューの まえに L234 の 3つ（下）を なおした。レビューの あとの 再実行は この 作業では できなかった（シェルが つかえなかった）ので、merge の まえに もう いちど うごかす こと。

| L | 場所 | before → after | 指摘 | 理由 |
|---|---|---|---|---|
| 234 | turn3 反応1 | "Our town is quiet. It's very pretty!" → "It's quiet, with lots of trees!" | 客観(sim) | つぎの ターンの 候補「Our town is quiet.」と おなじ 文を 相手が いった ばかりに なる（suggestion-is-partner-line が 3つ） |
| 212 | turn2 候補2 | "Turn left at the corner." → "Turn right at the corner." | A,B,C | つぎの「Which way is right?」が ひだりを えらんだ ときに つながらない |
| 212 | turn3 候補2 | "Yes, that's right. Turn right!" → "Yes! This way. Turn right!" | B,C | right（ただしい）と right（みぎ）が まざって わかりにくい |
| 212 | turn4 反応1 | "You're a great guide!" → "Thanks for helping me!" | A,B,C | おわりの ことばと おなじ |
| 213 | turn3 相手 | "A cookbook! It looks good!" → "A book about cake! Yum!" | A,B | cookbook は むずかしく、「おいしそう」と あわない |
| 215 | turn2 相手 | "I see a big corner. Then?" → "I'm at the corner. Which way?" | A,B | えいごが ふしぜん |
| 215 | turn2 反応1 | "Left at the corner. OK!" → "Left at the corner. Oh, I see a pool!" | A,B | つぎの「I'm at the pool.」が 候補1 の あとで とつぜん |
| 221 | turn3 反応1 | "Tuna! I want to try it!" → "Tuna sushi! Yum!" | A,C | turn1 の 反応の くりかえし |
| 223 | turn2 相手 | "What can I do at Tanabata?" → "Tell me about Tanabata! What can I do there?" | A,B,C | ゆきまつりを えらんだ ときに たなばたが とつぜん |
| 223 | turn2 候補2 | "You can enjoy pretty decorations." → "You can see the stars." | A,B | decorations が むずかしい |
| 223 | turn5 候補2 | "I like fireworks festivals." → "I like summer festivals. You can enjoy yummy food." | (上の あわせ) | turn2 から enjoy が へったので、目標の ある ターンを 3つに もどす |
| 225 | turn3 相手 | "What can I do at a hot spring?" → "I want to try a hot spring! What can I do there?" | B,C | ゆきまつりを えらんだ ときに おんせんが とつぜん |
| 226 | turn1 候補2 | "My hero is my soccer coach." → "My hero is my mom." | A,B | つぎの「Because she is strong.」と あう ヒーローが なかった |
| 240 | turn1 候補2 | "My hero is my coach. He helps everyone." → "My hero is my mom. She helps everyone." | A,B | つぎの「She can make great cakes.」と あう ヒーローが なかった |
| 239 | turn3 候補2 | "…my hero. He is my coach." → "…my hero. My hero is my coach." | A,B | He が だれを さすか わからない |
| 238 | turn3 反応 | "Perfect order!" / "Great! Nice and polite!" → "… Three points!" | A,B,C | 1てん・2てん・(なし)・4てん で てんすうが とぶ |
| 229 | turn4 反応2 訳 | ひよ、きえろ！ → ひを けすぞ！ | B,C | 「ひよ」と よめて しまう |
| 234 | turn4 相手・候補2 訳 | にぎやか → うるさい | B(訳・客観) | noisy は「うるさい」。にぎやか は turn1 の busy と かさなる |
| 239 | turn5 候補1 訳 | じゅんび OK！ → じゅんび できた！ | B(客観) | かな だけに する |
| 231・232・233・235・240 | 〇〇 の 候補 | "We have a 〇〇" / "We don't have a 〇〇." / "I want a 〇〇" → a を とった | B,C | 〇〇 に aquarium などを 入れると "a aquarium" に なる |

## チェックに あわせた 書きかた（きめた こと）
- 「Where…?」の あとに「Go straight.」だけの こたえは おけないので、L212・L215 は「Can you help me?」を さいごに おいて「Sure! Go straight.」に した。
  L237 は「Where is the treasure?」の あとの こたえに かならず「at the second corner」が 入る ように した。
- 「Now you ask me!」「Your turn!」の すぐ まえに「I'm ～ / I like ～」の 文を おかない（子どもも おなじ 形で こたえないと いけなく なる）。
  L233 は わざと「I want a pie shop in our town! Your turn!」に して、子どもが「I want ～」で こたえる。
- 「What can you do…?」は こたえに I can が いるので、まちの ことを きく L234 は「What can people do there?」に した。
- 相手が いった 文（4語 いじょう）と おなじ 候補を つぎの ターンに おかない（L234 で 見つかった）。
- L240（ワールドの おわり）も「World 9 へ」は 入れず、はっぴょうかいの なかの かいわ だけに した。
- ステージ1 なので「Here you go」「No problem」「Me neither」「I think」「Would you like」は つかわない（「What would you like?」は 目標なので つかう）。

## なおさなかった もの（1人 だけの 指摘・スタイル）
- A だけ: L216 turn5 の やくわり（ビリモが また てんいん？）、L218 の「500 yen」と ほかの ねだん、L228 turn5 の He/She が さす ひと、L229 turn2 の「Like a vet!」、
  L231 の「in our town」の かさなり、L232 turn5 の「we don't have a zoo」と turn2 の むじゅん、L237 turn3「I see it!」、L240 turn4 の おまつりへの つながり、
  L217「Enjoy your lunch!」、L216「Eat a lot!」、L224「Now give me some food!」。
- B だけ: L220 turn3「How much is it?」だけの こたえ、L221「deserts」、L224「chewy」「crowd」、L227・L230 の「かのじょ」、L232「What don't you have?」、L219「Ready to pay?」、ウェイターの「ほかに なにか ありますか？」。
- C だけ: L232 turn4 反応と turn5 の くりかえし、L219「That's 1,000 yen.」、「Hmm...」「Mmm」、「Clap, clap!」「Baa!」、「Ha ha!」の おおさ、「Ms. Emma」の よみかた、ながい セリフ（L211・L227・L231・L236・L237）。

## merge の あとの english:lint で なおした もの（メイン）
- L212 turn5 相手: "After that, I want to go to the park." → "Next, I want to go to the park."（1文 9語 → 7語）
- L223 turn4 相手: "In my town, we have a music festival in May." → "We have a music festival in May."（10語 → 7語）、おわり "I want to go to a festival in Japan!" → "I want to visit a Japanese festival!"
- L232 の「We have a ～, but we don't have a ～.」（10語）は この レッスンの 目標の 文なので のこした（sentence-length warn）。
- シミュレーション: メインで `npx tsx scripts/roleplay-sim.ts 8` → 問題 0（30 レッスン・5ターン 27・6ターン 3）。
