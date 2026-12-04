# ワールド17（L481〜510）ロールプレイ台本 — 3人レビューの きろく（run20）

方法: docs/run9/BRIEF.md の 3人レビュー（A: アメリカの 小学校の 先生／B: 子どもの ESL 専門家／C: 声優・TTS）を べつべつの エージェントで おこない、
**2人 いじょうが 指摘した ところ** と **客観的な まちがい（なりたたない やりとり・ほかの えらびかたでは つながらない セリフ・日本語の 意味の ずれ・
反応と つぎの セリフで おなじ ことばを 2かい いう・文法）** だけを なおした。
台本の 元: `scripts/roleplay/world-17.ts` → `npm run roleplay:merge -- 17`。
ターン数: 5ターン 23・6ターン 7。小3。
チェック: `npx tsx scripts/roleplay-sim.ts 17` → レビューの まえ 問題 0、なおしの あとも 0。

| L | 場所 | before → after | 指摘 | 理由 |
|---|---|---|---|---|
| 483 | turn1 候補3 | "But I want a present!" → "But I want to buy a present!"（おみやげを かいたい） | A,B,C | じぶんが ほしい ように きこえ、つぎの「What are you going to give?」に つながらない |
| 483 | turn2 反応1 | "They're so shiny!" → "It's so shiny!" | A(客観) | キーホルダーは 1つ |
| 485 | turn6 候補1・2 | "First, dinner. Then, stars. …" ほか → 「dinner … go to bed」「bath … write in my diary」の 2つ | A,B,C | まとめが それまでの えらびかたと あわない（stars と cocoa は どちらか 1つ） |
| 486 | turn2 相手・turn3 反応2 | "Hmm, look at those clouds. Will it rain…?" → "Will it rain tomorrow?"、"Hmm, I don't think so." → "I don't think so." | B(客観),C | clouds の くりかえし。Hmm は TTS が よみにくい |
| 487 | turn2 候補2 | "It will be sunny all day!" → "It will be sunny in the afternoon!" | A,B | turn1「It will rain.」・turn3「よるは あめ」と むじゅん |
| 488 | turn1 候補2 | "It's fifteen degrees." → "It will be warm tonight." | A,B,C | アメリカ英語では 15°F（とても さむい）。目標は will／won't |
| 490 | おわり | "Wow! That was a wonderful show!" → "Cut! You're a real weather reporter!" | A,B,C | 反応の「show」と 2かい つづく |
| 491 | turn4 反応2 | "Right! Even right now!" → "Right! It's moving right now!" | A,C | それだけでは いみが わからない |
| 492 | turn3 反応2 | "It's Saturn! Saturn has rings." → "It's Saturn! Look at the rings!" | B,C | つぎの セリフと あわせて Saturn が 3かい |
| 493 | turn2 相手 | "Why are they on the wall?" → "But why?" | A,B,C | 反応の「on the wall」と 2かい つづく |
| 494 | turn2 候補2・turn5 反応1 | "Close our eyes and wish!" → "Let's close our eyes and wish!"、"I won't ask!" → "I won't ask again!" | A,B／A,C | 文法。いま きいた ばかり |
| 495 | turn3 候補1 | "Which planet is our home?"（the Earth）→ "Which planet is the hottest?"（Venus） | A,B,C | turn5 で ビリモが すむ わくせいを「the moon」と まちがえるのと むじゅん |
| 496 | turn4 候補3 日本語 | 「いつか 〇〇 よ。」→「いつか 〇〇 するよ。」 | A,B,C | 動詞が ない |
| 497 | turn4 反応1・2 | "Maybe you'll be an artist!"／"a vet!" → "You can draw lots of pictures!"／"Animals are so cute!" | A(客観) | turn1 で えらんだ しょうらいの ゆめと くいちがう |
| 498 | turn2 反応1 | "Hmm! Everyone…" → "I see! Everyone…" | C(TTS) | Hmm は TTS が よみにくい（ワールド16 の Phew と おなじ あつかい） |
| 499 | turn1 反応1 | "Me too! It's an adventure!" → "Wow! It's an adventure!" | A,C | すぐ あとで キコは「つきに いきたい」と いう |
| 504 | turn1 相手 | "Tomorrow I'm going to help at the observatory all day." → "Tomorrow I'm going to visit a friend in the next town." | A,B | みんな てんもんだいに いるのに テレビでんわ する りゆうが ない |
| 504 | turn5 相手・おわり | "And you don't forget, too, OK?" → "And don't you forget, OK?"、"Talk to you tomorrow! Don't forget!" → "Talk to you tomorrow on the screen!" | A,B,C／A | 文法。「I won't!」と こたえた あとに また「Don't forget!」 |
| 507 | turn4 反応1 日本語 | 「3にんで いこう！」→「ともだち 3にん！」 | A(客観) | 英語と あわない |
| 508 | turn1 反応2 日本語・turn2・turn3 相手 | 「したしみやすい」→「なかよし みたい」、"What will you do?" → "What will you do from now on?"、"What do you hope?" → "What do you hope for future you?" | B／A,B／A,B,C | 小3 には むずかしい。なにを こたえるか わからない。不自然な 英語 |
| 509 | turn2 反応1・turn4 候補 日本語 | "Let's look together!" → "Let's find it together!"、「なつかしく なるな」→「おわかれ するのが さびしいな」 | B,C／B,C | つぎの「Look!」と 2かい。なつかしい は miss の いみに ならない |
| 510 | turn2 反応2・turn3 反応2 | "The Happy Cat, too!" → "Kiko's star cat, too!"、"That's why it's sleepy!" → "That's why it's the Sleepy Bear!" | C(客観)／A,B,C | L502 で なまえを えらびなおせる。なまえの りゆうが ぎゃく |

なおさなかった もの（1人だけ・このみ）: L483 give の あとの ひと、L484「Me too!」、L496「I can see you scoring goals!」・「Wow! Why?」、L499 turn3 の りゆうの くりかえし、
L500「Aww」・おわりの keep going・日本語の なかの「Look! Stop! Come here!」（L1 の ことばを そのまま いう ばめん なので のこした）、L501 引用の「They said」、L508 turn5 の ながさ、L510 おわりの star。
