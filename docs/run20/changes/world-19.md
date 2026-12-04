# ワールド19（L541〜570）ロールプレイ台本 — 3人レビューの きろく（run20）

方法: docs/run9/BRIEF.md の 3人レビュー（A: アメリカの 小学校の 先生／B: 子どもの ESL 専門家／C: 声優・TTS）を べつべつの エージェントで おこない、
**2人 いじょうが 指摘した ところ** と **客観的な まちがい** だけを なおした（ワールド17 と おなじ きじゅん）。
台本の 元: `scripts/roleplay/world-19.ts` → `npm run roleplay:merge -- 19`。
ターン数: 5ターン 23・6ターン 7（L545・L550・L555・L560・L565・L569・L570）。小3。
チェック: `npx tsx scripts/roleplay-sim.ts 19` → レビューの まえ 問題 0。なおしの あと 6 → 0（L548・L549・L554、下の とおり）。

| L | 場所 | before → after | 指摘 | 理由 |
|---|---|---|---|---|
| 544 | turn1・turn2 相手・反応 | "Let's fix this toy car!" → "Let's fix the wheel of this toy car!"、"turn the screwdriver to the right" → "this way"、"Not quite. That's left. …" → "Not quite. Turn it the other way."、"Hmm, not quite." → "Oh, not quite." | B(客観)／B,C／C | turn4 の「the other wheel」の まえに タイヤが でて いない。right（みぎ）と「Is this right?」（ただしい）が おなじ ターンで まぎらわしい |
| 545 | turn2 反応3・turn3 反応2 日本語 | "Hmm! That's a tricky one!" → "Oh! …"、「きいろい ことも あるよ」→「きいろいよ」 | C(TTS)／B | Hmm は TTS が よみにくい。英語と ずれ |
| 546 | turn3 相手 | "Then, fold the wings. Like this?" → "Then, I fold the wings. Like this?" | C(客観) | ならう がわの リコが めいれいの 形で いって いる |
| 547 | turn1・turn2 候補2・turn3 相手 | "I have paper, scissors and glue." → "paper, a ruler, scissors and glue"、"Next, use the scissors. Cut slowly." / "I'm cutting slowly!" → "Next, cut it with the scissors." / "Snip, snip!"、"It's not straight!" → "It's not neat!" | B(客観)／A,B,C／C | じょうぎが ない。ゆっくり きった あとに「はやく きりすぎた」。ギザギザの せんで「まっすぐ じゃない」 |
| 548 | turn2 候補2 | "Then, turn the key. Wind it up!" → "Then, turn the key three times!"（反応 "One, two, three!"） | C(TTS) | wind（かぜ）と よまれやすい。候補1「Then, wind it up.」は 目標 なので のこし、反応を "Turn, turn, turn..." に した（シミュレーション 2 → 0） |
| 549 | turn1・turn2 相手・反応1 | "I wound up my car" → "I turned the key on my car"、"I don't know why. Ask me something!" → "Let's find out. Ask me something!"、"Hmm, I'm not sure." → "Well, I'm not sure." | C／B(客観)／C | wound（けが）と よまれやすい。「わからない」と いった あとに「なにが いけなかったの？」→「わからない」で すすまない。「Can you help me?」に したら チェックが Yes/No の こたえを もとめたので かえた |
| 551 | turn4・turn5 相手 | "Your turn to ask me something!" → "Now I'm the master again. Ask me something!"、"Birimo has no hair." → "Birimo is a robot." | B(客観)／A,B,C | turn3 で 子どもが おやかたに なったのに リコが こたえて いる。かみの けと ゴーグルは かんけい ない |
| 552 | turn1・turn3・turn5 | "a hot iron" → "a hot machine"、"Now he wants to use the parts." → "the hot parts"、反応の "ten minutes" → "Let's wait together!" / "He'll wait."、"Wait until it cools down." → "they"、"You must walk, please!" → "You must walk!" | A(客観)／A,B,C／A,B,C／A,B,C | アイロンに パーツは ない。10ぷん が とつぜん。must と please を いっしょに つかわない |
| 554 | turn5 相手 | "Oh, I'm using the scissors now. …" → "Oh, you're looking at my scissors! I'm using them now. …" | A,B,C | 子どもは はさみを たのんで いない（「Do you want ～?」に したら チェックが Yes/No を もとめたので かえた） |
| 556 | turn3 反応1 | "Hmm, you're right." → "OK, you're right." | C(TTS) | Hmm |
| 557 | turn1 反応1・2 | "Roll, roll... Four!" / "I picked a red card!" → "Roll the dice. Got it!" / "Pick a card. Easy!" | A,B | ルールの せつめいの とちゅうで あそんで しまい、turn5「Can I go first?」と むじゅん |
| 558 | turn3 反応1 | "Aww! Bad luck!" → "Oops! Bad luck!" | C(TTS) | Aww |
| 559 | turn1・turn2 相手・turn1 反応1 | "…I took three cards, but the rule says two! Hehe." → "…I took three cards!"、"Oops! You're right." → "Oops! Really?"、"Hmm, what should we do?" → "So, …" | A,C／A,B,C／C | ハルが じぶんで ルールを いって から「3まいでも いい」と いう。みとめて すぐ はんたい。Hehe・Hmm |
| 561 | turn1 反応2・turn2 候補2 日本語 | "The light bulb! Me too!" → "The light bulb! So useful!"、「よるに ひとが みえるように」→「よるでも ものが みえるように」 | A,C／A(客観) | turn5 で ハルの いちばんは じてんしゃ。日本語の いみが ちがう |
| 563 | turn4 候補1・反応2 日本語・turn5 候補2 日本語 | "Sure! Push this button to start." → "Sure! Start it again."、「ゆっくり かんたんに」→「ゆっくり、ていねいに」、「この ボタンを おして！」→「この ボタンを おせば とれるよ！」 | A(客観)／B／A,B,C | ハンドルで うごかした えらびかたと あわない。by ～ing が めいれいに なって いる |
| 565 | turn6 相手 | "Can I try it?" → "Can I try it again?" | A,B | turn3 で もう ためして いる |
| 566 | turn3 反応1 | "Pull... Hmm, nothing!" → "Pull... Nothing happened!" | C(TTS) | Hmm |
| 567 | turn1 候補1・turn2 反応2 | "Sure! Hmm... It's broken." → "Sure! Let's see... It's broken."、"Hmm. Let's think together." → "OK! Let's look at it closely." | C(TTS)／A,B,C | 子どもの「Let's think.」の くりかえし |
| 569 | turn5 相手 | "Let's write it!" → "Let's write a thank-you note!" | A,B,C | it（てがみ）は 候補2 でしか でない |
| 570 | turn6 相手 | "It sounds like a festival!" → "Everyone is smiling!" | A,B,C | にじを かく えらびかたでは おとが しない |

なおさなかった もの（1人だけ・このみ）: L547 かんむり（レッスンの 場面は ロボットの ペーパークラフト。目標は つかえて いて、レッスンの なかでは つじつまが あう）、
L556 つかれて いるのが ビリモ（場面は キコ。goalJa の 相手は ビリモ）、L560 ビリモが ゲームを「きいた」、L567 オルゴール（場面は ゆめの きかいの しゅうり）・モーター、
L552 turn5「Please walk, Riko!」案、L533 などの「picture A」の TTS。
lint: L569 の「thank-you note」は ただしい 書きかた なので「thank you」との ゆれ（warn 1）を のこした。
