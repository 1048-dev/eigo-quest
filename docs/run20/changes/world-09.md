# ワールド9（L241〜270）ロールプレイ台本 — 3人レビューの きろく（run20）

方法: docs/run9/BRIEF.md の 3人レビュー（A: アメリカの 小学校の 先生／B: 子どもの ESL 専門家／C: 声優）を それぞれ べつに おこない、
**2人 いじょうが 指摘した ところ** と **客観的な まちがい（なりたたない やりとり・訳の ずれ・TTS が へんに よむ・lint の error）** だけを なおした。
台本の 元: `scripts/roleplay/world-09.ts` → `npm run roleplay:merge -- 9` で world-09.json に 入れる（まだ 入れて いない）。
ターン数: ぜんぶ 小2（4〜6）。5ターン 25 レッスン、6ターン 5 レッスン（L245・L260・L265・L269・L270 の ふりかえり・はっぴょうの レッスン）。
チェック: `npx tsx scripts/roleplay-sim.ts 9` → 問題 0（レビューの まえも あとも）。

| L | 場所 | before → after | 指摘 | 理由 |
|---|---|---|---|---|
| 255 | turn4 相手 | "That sounds fun! How do I get there?" → "Great! How do I get there?" | A,B,C | まえの 反応「That sounds fun!」と つづけて おなじ ことを いう |
| 260 | turn2 相手 | "That's nice! What did you do there?" → "Wow! What did you do there?" | A,C | まえの 反応「That's nice!」と つづけて おなじ |
| 261 | turn2 相手 | "Cool! Where did you see it?" → "Nice! Where did you see it?" | C（おなじ しゅるい） | まえの 反応「Cool! Draw it!」と つづく。L255・L260 と おなじ しゅるいの くりかえし なので いっしょに なおした |
| 259 | turn2 反応3 | "Like us now!" → "Trains are fun!" | A,B,C | 子どもには でんしゃに のって いる ことが わからない |
| 250 | turn3 候補2 | "I usually get there at eight." → "It starts at eight." | A,B | 「がっこうは なんじに はじまる？」の こたえに なって いない |
| 248 | turn3 相手 | "Do you forget your homework?" → "Do you ever forget your homework?" | A,B | ever が ないと せめて いる ように きこえる。こたえ（never / sometimes）に あわせる |
| 254 | turn5 反応2 | "Yum! Soft bread!" → "Yum! Crunchy bread!"（ふわふわ → パリパリ） | A,B | フランスの パンは かたくて パリパリ |
| 267 | turn1・2・5 相手 | "Who went to Okinawa?" → "… Haru or Riko?"、zoo・mountains も「Riko or Birimo?」。turn2 候補2 "Riko went to the zoo!" → "Birimo went to the zoo!"（おしい の 反応） | A,B | 子どもは だれが どこへ いったか きいて いないので、2つから えらぶ クイズに した |
| 260 | turn3 候補2 訳 | おまつりの かぞくだよ → おまつりで とった かぞくの しゃしんだよ | B（訳・客観） | 「おまつりの かぞく」は いみが ちがう |
| 256 | turn2 反応2 訳 | おいしい！ → おいしそう！ | B（訳・客観） | たべて いるのは 子どもで、相手では ない |
| 256 | turn3 候補3 | "Yes! I went to a fireworks show." → "No, but I went to a fireworks show." | B（客観） | 「なつまつりに いった？」に Yes で こたえて べつの ばしょを いうのは おかしい |
| 243 | turn2 相手 | "June 2nd" → "June second" | C（客観・TTS） | TTS が「two-n-d」と よむ ことが ある |
| 257 | turn5 反応1 | "Brr! Cold and yummy!" → "Ooh, cold! And yummy!" | C（客観・TTS） | TTS が Brr を 1もじずつ よむ |
| 261 | turn5 反応3 | "A big bug? Eek!" → "A big bug? Oh no!" | C（客観・TTS） | TTS が Eek を へんに よむ |
| 246 | turn2 反応1 | "Me too! Yawn!" → "Me too! I'm so sleepy!" | C（客観・TTS） | TTS は あくびを えんじられず「yawn」と よむ だけ |

## チェックに あわせた 書きかた（きめた こと）
- 「Where…?」の あとに「I want to go to ～.」「I went to ～.」だけの こたえは おかない。L251・L254・L269・L270 は「Which country do you want to visit?」、
  L256・L257 は「What did you do in summer?」に した。L255（りょこうがいしゃ）は「Where can I go?」の こたえに「… there.」「… in Australia.」を 入れた。
- L268 の「Where did you go?」は「What's next?」に した（スピーチの つぎの 文を いう ながれ）。
- 「Now you ask me!」の すぐ まえに「I want ～.」「I like ～.」の 文を おかない（子どもの しつもんが「I want ～」で ない ので チェックに かかる）。
- 「Do you want to ～?」は ステージ2 から（フレーズブック）なので つかわない。「Was it ～?」の あとの こたえは Yes で はじめる。
- 〇〇 は 1つの 候補に 1つ だけ（2つ あると「I'm good at Ken. I want to go to 〇〇.」が どの 候補か わからない）。L269 turn6 は「I'm good at 〇〇. I want to go to Italy.」に した。
- 〇〇 が 2つの 候補（「Hi, Kiki! Please call me 〇〇.」と「Please call me 〇〇.」）は、まえが ながい ほうを さきに おいた（ワールド7 と おなじ）。
- L267「～ went to ～.」は 子どもが キャラの ことを 話す（Haru went to Okinawa!）だけで、よびかけは しない。L270 も「World 10」などは 入れず、はっぴょうかいの かいわ だけに した。
- L268 の「Good job!」（レッスンの 表現）は 子どもの 候補（"Good job, Birimo!"）に だけ つかい、相手の セリフでは つかわない。

## なおさなかった もの（1人 だけの 指摘・スタイル）
- A: L243「What can I call you again?」→ What should I call you、L247「Just like me!」（キコは おにいちゃん）、L248・L270 の「What do you always do …?」、
  L250「lunchroom」→ cafeteria、L251「Yes, but I want to go to Egypt.」に more、L251「Which country, please?」、L255 の「Where can I go?」→ should、
  L255 で てんいんの 子が「Let's go to ～」と いう こと（目標の 表現なので のこした）、L261 turn3 の いろの こたえ、L268「Your eyes are on me!」は 1人 だけ。
- B: L270 おわりの「ほこらしいよ」、L251・L255 の「きっぷ」→ チケット、L263 の「たのしんだよ」→「〜して たのしかった」、L253「なにが あるの」→「かいてあるの」、
  L246「ちょっと おそいね」、L269「じゅんび OK」（ワールド7 L209 でも つかって いる）は 1人 だけ。
- C: L241 おわりの「This Is Me card」、L256「Fair friends」、L255 の「Hello, travel agent!」、L270「Big hand!」は 1人 だけ。
- english:lint は roleplay:merge の あとで ないと うごかせない ので、フレーズブックの ステージ1 の きまり（Do you want to・I think・Would you like・No problem・Here you go・Me neither・Okay など）は
  台本を さがして ない ことを たしかめた。1文 8語を こえる 相手の 文は ない ように した。

## merge の あとの english:lint で なおした もの（メイン）
- L248 反応: "Nice! I'll film it!" → "Nice! I'll record it!"（uk-word warn: film）
- L252 turn4 相手: "What do you want to eat on your trip?" → "What do you want to eat there?"（9語 → 7語）
- L250 の「In Japan, we take off our shoes at school.」（9語）は 目標「In Japan, we ～.」の 文なので のこした。
- シミュレーション: メインで `npx tsx scripts/roleplay-sim.ts 9` → 問題 0（30 レッスン・5ターン 25・6ターン 5）。
