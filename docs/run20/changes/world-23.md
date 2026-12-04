# ワールド23（L661〜690・みどりの けんきゅうじょ）ロールプレイ台本 — 3人レビューの きろく（run20）

方法: docs/run9/BRIEF.md の 3人レビュー（A: アメリカの 小学校の 先生／B: 子どもの ESL 専門家／C: 声優・TTS）を べつべつの エージェントで おこない、
**2人 いじょうが 指摘した ところ** と **客観的な まちがい** だけを なおした（ワールド17〜22・29 と おなじ きじゅん）。
台本の 元: `scripts/roleplay/world-23.ts` → `npm run roleplay:merge -- 23`。
ターン数: 5ターン 23・6ターン 7（L665・L670・L675・L680・L685・L689・L690）。小4。
チェック: `npx tsx scripts/roleplay-sim.ts 23` → レビューの まえ 問題 0。なおしの あと 1 → 0（L674、下の とおり）。

| L | 場所 | before → after | 指摘 | 理由 |
|---|---|---|---|---|
| 661 | turn2 反応2 | "Good question! Let's listen." → "Good question! Let's ask about it later."（「あとで きいて みよう」） | C(客観) | 候補2（ガラスの はこ）の あと、つぎの セリフは「かがくしゃは なにを するの？」で つながらない |
| 661 | turn5 相手 | "A sleeping seed! So mysterious. …" → "So mysterious! …"（「なぞだらけ だね！ …」） | C(客観) | turn4 反応「A sleeping seed? How strange!」と つづけて よむと おなじ ことばが 2かい |
| 665 | turn2 候補2・反応 | "I used a magnifying glass!" → "I used a magnifying glass and a ruler!"（「むしめがねと じょうぎ」）、反応 "Good tools! The ruler is great for measuring." | A(客観) | じょうぎなしで turn3 の「15センチ」、turn6 候補1 は「けんびきょうと じょうぎ」と よみあげて むじゅん |
| 667 | turn5 候補2 日本語 | 「まって！ …」→「やめて！ …」 | A,B | Stop! は「まって」では ない |
| 670 | turn2 反応1 | "Different? What happened?" → "Different? So the egg floated!"（「じゃあ たまごは ういたんだね！」） | A,B,C | だれも こたえない まま つぎの「どうして ういたの？」に すすむ |
| 672 | turn5 相手 | "Tell me one more fact with when!" → "Use the word \"when\"! Tell me one more fact!" | A,C | 文法の じゅぎょうの ような いいかたで、よむと こわれた 文に きこえる |
| 672 | turn5 候補2 | "When it's cold, water turns into ice." → "When it's very cold, …"（「すごく さむいと、…」） | A(客観) | さむい だけでは みずは こおらない（0ど いか） |
| 673 | turn5 候補2 | "Oh no! It turns brown!" → "Oh no! It turned brown!"（「ちゃいろに なっちゃった！」） | A,B | もう まぜた あとの いろなので じせいが あわない |
| 674 | turn4 候補1・turn5 相手・候補2・反応2 | "Yes! Magnets stick to iron, but not to paper." → "Yes! Magnets stick to iron."、turn5 "Look! It sticks to my lunch box! Why?" → "… my lunch box, but not to my paper bag! Why?"（「かみぶくろには くっつかない」）、候補2 "It's made of iron!" → "Because magnets stick to iron, but not to paper."、反応2 → "Oh! So my lunch box has iron in it!" | A,B | くぎの しつもんに「かみには くっつかない」は ずれる。目標の 文を つかう ターンが 2/5 に へって シミュレーションに かかった ので、turn5 に かみぶくろを たして 目標を うつした（さいしょは「Why?」の こたえの 形で ない と かかり、Because を つけた） |
| 682 | turn4 相手 | "And what happens finally?" → "And what happens at the end?" | A,B | しぜんな えいごで ない |
| 684 | turn4 相手 | "So what do plants need?" → "Then what do plants need?" | C(客観) | turn3 反応「Oh! So …」と つづけて よむと So が 2かい |
| 688 | turn3 反応1・2 | "Me too! I predicted that, too." → "I predicted that, too!"（「ぼくも おなじ よそう だった！」） | A,C | too が 2かい |
| 689 | turn4 候補1 | "Let's put it in the fridge!" → "Let's put the seed in the fridge!"（「たねを れいぞうこに …」） | A,B | いちばん ちかい めいしは「ふるい ノート」で、it が ノートに きこえる |
| 690 | turn3 候補2 | "… wake up after the fridge." → "… wake up after two weeks in the fridge."（「れいぞうこに 2しゅうかん いれたら …」） | A,B | after the fridge は いみが はっきり しない |
| 690 | turn6 反応1・候補2・反応2 日本語 | 「くものうえ てつどう」→「くもの うえの てつどう」 | A,B,C | ワールド24（L719）・ワールドの なまえと よみかたを そろえる |

なおさなかった もの（1人 だけ・好みの ちがい）: L681 turn1 の「cup A」（C(客観) だが レッスンの セリフ そのままで、コップC も でて くる ので のこす）、
L661 turn4 の かんばんの 引用符（C）、L663 turn3 反応の「What is it?」と つぎの「What do you think it is?」（C。ひとりごとから きく 流れで しぜん）、
L669 の「しかい」・L680 の「めん」（C。かなの よみは ただしい）、L683 turn2 反応「Then what?」（C）、L685 turn5 反応1（C）、
L668 turn4「how was the result」、L675 turn3、L684 turn5 候補1「Maybe!」、L686 turn3 反応2 日本語、L688 turn1 候補1 日本語・turn2 候補2、L689 turn4 反応1（いずれも A だけ）。
