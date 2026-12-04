# ワールド32（L931〜960・たいようの さばく）ロールプレイ台本 — 3人レビューの きろく（run20）

方法: docs/run9/BRIEF.md の 3人レビュー（A: アメリカの 小学校の 先生／B: 子どもの ESL 専門家／C: 声優・TTS）を べつべつの エージェントで おこない、
**2人 いじょうが 指摘した ところ** と **客観的な まちがい** だけを なおした（ワールド17〜22 と おなじ きじゅん）。
台本の 元: `scripts/roleplay/world-32.ts` → `npm run roleplay:merge -- 32`。
ターン数: 5ターン 22・6ターン 8（L935・L940・L944・L945・L950・L955・L959・L960）。小5・ステージ4。
チェック: `npx tsx scripts/roleplay-sim.ts 32` → レビューの まえ 問題 0。なおしの あと も 問題 0。

| L | 場所 | before → after | 指摘 | 理由 |
|---|---|---|---|---|
| 932 | turn5 反応1 | "Oh, I see! I'll put on my jacket." → "Oh, I see! No wonder I'm shivering."（「ジャケットを きるね。」→「だから こんなに ふるえちゃうんだね。」） | B,C | turn3 候補2 を えらぶと「Let's put on our jackets.」で もう ジャケットを きて いる |
| 933 | turn1 相手 日本語 | 「あしの したの じめんを さわって みて」→「… かんじて みて」 | A,B | Feel the ground under your feet は「てで さわる」 では ない |
| 935 | turn4 相手 | "A cold desert! Now ask me …" → "Great report! Now ask me …"（「さむい さばく！」→「すてきな レポート！」） | B,C | turn3 反応1「A cold desert? …」の すぐ あとで おなじ ことばの くりかえしに なる |
| 939 | turn1 候補1・2、turn3 反応1、turn4 候補1・2、turn5 候補2 日本語 | 「あつい はね」「あつい け」→「ぶあつい はね」「ぶあつい け」（6かしょ） | B(客観) | かな だけ だと あつさの はなしの なかで「暑い／熱い」に よめて、thick の いみに ならない |
| 944 | turn1 相手 日本語 | 「まずは じゅんび うんどう。」→「まずは れんしゅう もんだい。」 | B,C | warm-up は クイズの れんしゅう。「じゅんび うんどう」は からだを うごかす こと |
| 946 | turn3 反応2 | "Forty-six degrees! So hot!" → "Forty-six degrees! Even the lizards stayed in the shade."（「46ど！ トカゲも ひかげに いたのよ。」） | A,C | turn4 候補2 の「Even the lizards …」は 反応1 で しか きいて いない |
| 946 | turn5 候補2・反応 | "I think the graph is really interesting!" → "I think the lizards are smart to stay in the shade!"（反応 "Ha ha! They know how to stay cool."） | A(客観) | 「ここの あつい てんきを どう おもう？」の こたえに なって いない |
| 947 | turn1 反応1 | "More people came every year." → "More and more people came."（「まいとし ふえて いったの。」→「どんどん ふえて いったの。」） | A(客観) | つぎの ターンで あらしの としに へった ぼうが でて くる。「まいとし ふえた」と むじゅん |
| 949 | turn1 相手 日本語 | 「まるい ぜんぶが ちきゅうの りく ぜんぶ なの」→「まる ぜんたいが …」 | A,B,C | 「まるい ぜんぶ」は ふしぜん |
| 951 | turn2 反応1 | "Good question! The water comes from deep under the ground." → "Good question! It hardly ever rains here. The water comes from …"（「ここでは あめが ほとんど ふらないの。」を たした） | B,C | 「どうして たいせつ？」の りゆうに なって いない。turn3 で 子どもは「Because it hardly ever rains here.」と こたえる |

なおさなかった もの（1人 だけ・好みの ちがい）: L931 の「Then」の くりかえし、L933 の「じゃり」の せつめい・「keep the water clean」の くりかえし、L935 の「アジアの、」の てん、
L936 の「Hop on my back! We've walked for hours.」（ハンフリーは ずっと あるいて きた。むじゅん では ない）・「Why am I not thirsty? Tell them!」・「ほかの のって いる ひとたち」・turn3 候補2 の「Their humps」（ラクダの はなしで いみは わかる）、
L937 の「You never see me」と こたえの「they」・反応1 の「they」、L938 の「Where are its leaves?」・「They're there to lose less water」・「Ouch!」の くりかえし、
L940 の「another hint」・「poster」（レッスンの 元の 会話に ある）、L941 の「Look at the compass!」、L943 の ちきゅうぎ、L950 の「Start whenever you're ready!」・ていねいさ、
L952 の「ミラーこ」、L953 の Why の くりかえし、L954 の「No, sometimes I forget.」、L959 turn3 の おなじ クイズ・「they store fat」、「Brr!」の よみ（おとを きいて たしかめる）。
