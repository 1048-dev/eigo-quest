# ワールド38（L1111〜1140・こころの こうげん）ロールプレイ台本 — 3人レビューの きろく（run20）

方法: docs/run9/BRIEF.md の 3人レビュー（A: アメリカの 小学校の 先生／B: 子どもの ESL 専門家／C: 声優・TTS）を べつべつの エージェントで おこない、
**2人 いじょうが 指摘した ところ** と **客観的な まちがい** だけを なおした。
台本の 元: `scripts/roleplay/world-38.ts` → `npm run roleplay:merge -- 38`。ターン数: 5ターン 10・6ターン 20。小6。
チェック: なおしの とちゅうで 1けん（L1130 turn3 候補2「First, it helps people meet each other.」が「Why should we do it?」への こたえの 形で ない）→「First, it's a great way for people to meet each other.」。さいごは 問題 0。

| L | 場所 | before → after | 指摘 | 理由 |
|---|---|---|---|---|
| 1112 | turn1 相手 | "warm pancakes with syrup" → "warm pancakes, and here's the syrup"（日本語「パンケーキに シロップを かけたよ」→「パンケーキと シロップ だよ」） | A(客観) | turn3「シロップを かけて たべて」・候補2「シロップを かけると もっと おいしい」と あわない |
| 1114 | turn1 反応2 | "Oh dear! Mud everywhere!" → "…And look, there's pink mist all around you!"（日本語も） | A,B,C(客観) | 候補2 では ピンクの もやが でて こないのに、turn3・おわりで「もや」と いう |
| 1115 | turn3 反応1 | "the party tonight" → "the party on Saturday"（「こんやの」→「どようびの」） | A,B(客観) | ほうそうが もう こんや。パーティーは どようび（L1116） |
| 1116 | turn2 候補1 日本語 | 「きいて いて つらいよ」→「それを きいて わたしも かなしいよ」 | A(客観) | 「フルートを きくのが つらい」と よめて キコを きずつける |
| 1117 | turn2 反応1 | "Just like mine!" → "That's exactly what I'm scared of!"（日本語も） | A,C | キコの ては まだ ふるえて いない（しんぱい して いる だけ） |
| 1117 | turn2 候補2・反応2 | "On my first day at a new school…" → "At my first swimming race, my legs were shaking." / "A swimming race!…" | A,B(客観) | がっこうの はなしだと turn4 の「ゆっくり れんしゅう した」「かぞくに にっこり」が あわない |
| 1119 | turn5 反応2 | "Everyone loved it." → "Everyone must have loved it." | A(客観) | ともだちは いけなかった。日本語（よろこんで いたのね）と あわせる |
| 1120 | turn1 反応2 | "Not really. I worked on it all morning." → "Not really. I painted the purple heather and left it outside to dry."（日本語も） | A,B | 候補2 だと「そとで かわかして いた」が なく、turn2 の ビスケットが いきなり。turn3 と くりかえし |
| 1121 | turn2 相手・候補2 | "Which way did you want to go?" → "Which way do you think we should go?"、"I wanted to go left…" → "I think we should go left…"（日本語も） | A(客観) | かこの しつもんに「〜 べき」と こたえて いて 時制が あわない |
| 1123 | turn6 相手・候補2・反応2 | "I should have shared the game!" → "I got upset too fast!"、"Let's take turns next time." → "Let's talk calmly next time."（反応・日本語も） | A,B,C | turn2 候補2（ルールを かえた）では「かわりばんこ」が あわない |
| 1125 | おわり | "I'll remember the four steps." → "You're a great friend."（日本語も） | A,C | 反応2「four steps」と 2かい つづく |
| 1126 | turn4 反応1 日本語 | 「よあけには じゅんび するね」→「よあけまでに じゅんび して おくね」 | B(客観) | 「よあけに じゅんびを はじめる」と いう いみに なる |
| 1128 | turn5 反応2 日本語 | 「わたしたちです！ ともだちも ぼくも」→「ぼくたちです！…」 | B(客観) | おなじ セリフの なかで わたし／ぼくが まざる |
| 1129 | turn1 反応1・候補2・反応2 | "The water is freezing anyway!" → "That's fine!"、"No, thank you. It looks too cold!" → "No, thank you. Maybe another time!"、反応 → "Oh, OK!"（日本語「つめたそう すぎる」も なくなった） | A,C(客観),B | りゆうを もう いって いるのに turn2 で「Why not?」と きく。日本語の 文法 |
| 1130 | turn3 候補2 | "Because it helps people meet each other." → "First, it's a great way for people to meet each other."（「まず、…」） | A,C(客観) | turn4 候補1 が「Second, …」で はじまるのに First が ない |
| 1132 | turn2 相手 日本語 | 「きれいに なったの」→「きれいな おとが でたの」 | B,C(客観) | 「きれいに（せいけつに）なった」と よめる |
| 1134 | turn1 反応2 | "That one is fun, too." → "…But the exam one is stronger. Let's use that!"（日本語も） | A,B(客観) | ながい みちを えらんでも turn2・turn5 は しけんの ことば |
| 1134 | turn5 反応2 | "How about From Lambs to Legends?" → "I'm not sure yet. Let's think of one together!"（日本語も） | A,C | turn6 で 子どもが あいての アイデアを じぶんの ものと して いう |

なおさなかった もの（1人 だけ・好みの ちがい）: L1111 turn4「It's sad.」、L1112 の ぼく／わたし（やくの なかの ことば）、L1116・L1119 の「I feel like」「OK」の くりかえし、
L1117 turn3「Me too!」、L1118 turn1 反応2 の くりかえし・「ぼうから」・おわりの「Puff's scarf」（レッスンの かいわに ある）、L1119 turn4「I'm back」・turn6 の yes、
L1121 turn3「my own feet」、L1123 の「wind」、L1125 反応2「Me too!」、L1126 turn1 候補2 日本語・おわりの「half past four」（レッスンの かいわに ある）、
L1127 turn1 反応・おわりの「persuade」、L1132 turn5 の yes・「なにを まなんだ？」、L1135 の「マイクは きみの ものよ」・turn2「on the way」・turn3・turn5 反応、
L1138 の「こね」・「kind」の くりかえし・「Now you're you again」、L1139 turn2 日本語「おぼえて いそうな」。
