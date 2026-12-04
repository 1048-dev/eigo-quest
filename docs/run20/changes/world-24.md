# ワールド24（L691〜720・くもの うえの てつどう）ロールプレイ台本 — 3人レビューの きろく（run20）

方法: docs/run9/BRIEF.md の 3人レビュー（A: アメリカの 小学校の 先生／B: 子どもの ESL 専門家／C: 声優・TTS）を べつべつの エージェントで おこない、
**2人 いじょうが 指摘した ところ** と **客観的な まちがい** だけを なおした（ワールド17〜22・29 と おなじ きじゅん）。
台本の 元: `scripts/roleplay/world-24.ts` → `npm run roleplay:merge -- 24`。
ターン数: 5ターン 20・6ターン 10（ふりかえり・はっぴょう・やくを かわる レッスン）。小4。
チェック: `npx tsx scripts/roleplay-sim.ts 24` → レビューの まえ 問題 0。なおしの あと 1 → 0（L696、下の とおり）。

| L | 場所 | before → after | 指摘 | 理由 |
|---|---|---|---|---|
| 692 | turn5 反応2 | "I'm a child! So four coins." → "I'm a child! So I pay half."（「だから はんぶん だね」） | C(客観) | つぎの セリフ「Here are four coins!」と つづけて よむと four coins が 2かい |
| 693 | turn5 候補2・反応 | "Two round-trip tickets to Moon Lake, please." → "Five round-trip tickets …"（「5まい」）、反応 "Five round trips. Here you are!" | A(客観) | 相手は「グループの みんなが きた」と いって いる（5人）のに 2まい |
| 694 | turn3 相手 | "Platform 3 is up the stairs!" → "It's up the stairs!"（「かいだんを のぼった ところ です！」） | C(客観) | turn2 反応「… from platform 3.」と つづけて よむと platform 3 が 2かい |
| 696 | turn3 相手・候補1・2・反応2 | "Have you ever seen a real rainbow in the sky?" → "Have you ever seen Mount Fuji?"（「ふじさんを みた ことは ある？」）、"I saw one last summer." → "I saw it last summer."、反応2 "I hope you see one soon!" → "I hope you see it soon!" | A,C | 「a real rainbow」の あとの「I want to see it!」は one が ただしい。でも「one」に すると 目標の 文（I want to see it!）を つかう ターンが 2/5 に へり シミュレーションに かかった ので、it が ただしく なる しつもんに かえた |
| 698 | turn2 相手 | "Have you ever eaten a cloud bun?" → "Have you ever eaten one?"（「たべた ことは ある？」） | C(客観) | turn1 反応「It's a cloud bun! …」と つづけて よむと cloud bun が 2かい |
| 698 | turn5 候補2・反応 | "It's a bag of thunder chips!" → "It's a cloud cookie! It's crunchy."（「くもクッキー です！ サクサク ですよ。」）、反応 "Cookies! They look good!" | A,B | チップスを みせた すぐ あとに turn6 候補1「Have you ever tried thunder chips?」、反応の「それも」も つながらない（turn6 候補1 は 目標 なので のこす） |
| 703 | turn4 相手 | "Now let's switch! I'm the traveler. …" → "… I'm a traveler, and you're my friend. …"（「きみは わたしの ともだち」） | A(客観) | こうたい すると 子どもは わすれもの センターの かかりに なり、候補1（目標）「Let's go to the lost and found.」が おかしい |
| 705 | turn4 相手 | "It's not there! What can we do now?" → "Oh no! What can we do now?"（「ああ、どう しよう？」） | A,C | turn3 反応「It's not in my bag!」と つづけて よむと おなじ ことを 2かい |
| 708 | turn1 候補1 日本語・反応1・turn3 相手 日本語・候補1 | 「この せき、あいて いますか？」→「この せき、だれか すわって いますか？」、「いいえ、あいて いますよ。どうぞ すわって ください。」→「いいえ、だれも すわって いませんよ。…」 | A(客観) | 日本語で「あいて いますか？」→「いいえ、あいて いますよ」は むじゅん（候補2「No, it's free.」の「いいえ、あいて いますよ。どうぞ！」は あたらしい しつもんで つながる ので そのまま） |
| 710 | turn3 相手 | "Oh, my stop is next! I have to go soon!" → "Oh, my stop is next! I can't wait to go fishing!"（「つりが たのしみ！」） | A,B | 候補1「That sounds fun! Have a nice trip!」に つながらない |
| 710 | turn5 候補1 日本語 | 「ええ、あるわよ！ …」→「うん、あるよ！ …」 | A,B | 子どもの こたえに おとなの 女性の ことば |
| 711 | turn5 反応1 | "It takes ten minutes on foot!" → "From Crystal City, it takes ten minutes on foot!"（「クリスタル・シティから あるいて 10ぷん」） | A(客観) | いまは ミスト・マウンテン。アイス・パレスは しんだい れっしゃで いく クリスタル・シティ に ある |
| 718 | turn3 候補1 | "When did you go to Japan first?" → "When did you first come to Japan?" | A,B,C | ごじゅんが ふしぜんで、いみも あいまい（日本語「きたのは」に あわせて come） |
| 718 | turn5 候補2 | "Where do you want to go next?" → "And you? Which country do you want to go to?"（「あなたは？ どの くにに いきたい ですか？」） | A,B | 「おなじ しつもんを して」なのに ちがう しつもん |
| 719 | turn5 反応2 | "Tomorrow morning! I'm so excited!" → "I don't know yet! Let's look at the map."（「まだ わからない！ ちずを みて みよう。」） | A,B | L720 で なぞなぞの どうくつへ むかう ので「あした かえる」は むじゅん。turn6「Here's the map.」にも つながる |

なおさなかった もの（1人 だけ・好みの ちがい）: L719 turn2 候補2「Your lost bag!」（C(客観) は「かばんを なくしたのは リコ」と いうが、レッスン L703・L719 の セリフでは キコが かばんを わすれて いる ので まちがいでは ない）、
L720 turn4 反応2（C。子どもの ことばを くりかえす 反応で、つぎの セリフとの かさなりでは ない）、L711「How long does it take to ～」→「to get to」（B。レッスンの セリフ そのまま）、
L699 turn2 候補2「one time」→「once」（B）、L696 turn2 反応2「You were a baby then!」（B）、L696 turn1 反応2「7しょく」（A）、L691 turn3 候補2、L694 turn2 相手、L701 turn1、
L706 turn1 反応2、L715 turn6 相手、L716 turn2 候補2、L717 の「えん」と「コイン」（いずれも A だけ）。
