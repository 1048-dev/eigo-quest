# ワールド39（L1141〜1170・せかいの 円卓）ロールプレイ台本 — 3人レビューの きろく（run20）

方法: docs/run9/BRIEF.md の 3人レビュー（A: アメリカの 小学校の 先生／B: 子どもの ESL 専門家／C: 声優・TTS）を べつべつの エージェントで おこない、
**2人 いじょうが 指摘した ところ** と **客観的な まちがい** だけを なおした。
台本の 元: `scripts/roleplay/world-39.ts` → `npm run roleplay:merge -- 39`。ターン数: 5ターン 18・6ターン 12。小6。
チェック: なおした あとの さいしょの チェックで 問題 0。

| L | 場所 | before → after | 指摘 | 理由 |
|---|---|---|---|---|
| 1142 | turn4 相手 | "I'm a hungry kid" → "I'm a kid in line"（日本語「おなかの すいた こ」→「ならんで いる こ」） | A(客観),B | おなかが すいて いるのに すくなめを たのむ |
| 1143 | turn4 反応2 | "That must be hard!" → "That must have been hard!" | A,B,C(客観) | 時制（おかあさんの むかしの はなし） |
| 1144 | turn3 候補1 日本語 | 「とおくに すみすぎて いる こ」→「がっこうから とおすぎる ところに すんで いる こ」 | B(客観),C | ふしぜんな 日本語 |
| 1145 | turn2 候補2 | "Yellow is for school, like…" → "Yellow is for learning, like…"（日本語「としょかんバス みたいな がっこう」→「まなび。プリヤの としょかんバス みたいにね」） | B(客観) | としょかんバスが がっこうに なって しまう。きいろは「まなび」 |
| 1148 | turn2 相手 | 「We're all wearing gloves!」（「みんな てぶくろを して いるよ！」）を たした | A,B(客観) | 候補2「Why did you wear gloves?」の まえに てぶくろが でて こない |
| 1149 | turn3 相手 | "So does everyone recycle?" → "So does everyone recycle more now?" | B(客観) | アンケートは「まえより」の しつもん。「いいえ」は リサイクル しない ひとでは ない |
| 1149 | turn5 反応1・2・おわり 日本語 | 「ていねい」→「いいきらない」「いいきらずに、よく かんがえて」 | B(客観) | careful は「いいすぎない」の いみ。「ていねい」だと「れいぎ ただしい」に なる |
| 1151 | turn5 相手 | "What's the most important rule?" → "Tell me one important rule."（日本語も） | A,B(客観) | turn4 で いちばんの ルールを いった あと。候補2 の「Always give a reason」と くいちがう |
| 1156 | turn3 候補2 | "on each food" → "on all the food"（日本語「それぞれの」→「ぜんぶの」） | A(客観) | 文法（food は かぞえない） |
| 1157 | turn5 相手 | "So, what would happen if everyone unplugged…?" → "Now you tell me. What would happen if…?"（日本語も） | A,B,C | 候補2（あるいて がっこう）の あとに「So」が つながらない |
| 1158 | turn3 相手 | "Ask me for an idea!" → "Ask me a question!"（日本語も） | B(客観) | 候補2「Do small things really help?」は アイデアを きいて いない |
| 1158 | turn4 候補2 | "If our whole class does it" → "If our whole class turns off the tap"（日本語も） | A,B(客観) | it が さす ものが ない みちが ある |
| 1162 | turn3 反応1 日本語 | 「みんな おぼえて いるわ」→「みんな おぼえて くれるわ」 | A,B,C(客観) | will remember（これから）の いみ |
| 1162 | turn5 候補1 日本語 | 「こちらこそ、よろこんで。」→「こちらこそ、こられて うれしいです。」 | A,B(客観) | 「よろこんで」は たのまれた ときの へんじ |
| 1164 | turn4 相手 | "So, what happens on Friday?" → "Now tell me, what happens to the food on Friday?"（日本語も） | A,B | 候補2（かかりが わすれたら）の あとに きんようびが でて いない |
| 1165 | turn2 相手 | "Let's ask the whole table. Say it…" → "Now find one idea for the whole table. Say it…"（日本語も） | A(客観),C | パンケーキの あとに it が さす ものが ない。Let's が 2かい つづく |
| 1165 | turn4・turn5 相手 | turn4 に「Look, we wrote our idea on a scroll. It's the Round Table Promise!」を たし、turn5 を "Here's the Round Table Promise." に（日本語も） | A,B(客観) | 候補2「Will you sign the promise?」の まえに やくそくが でて こない |
| 1166 | turn2 反応3 | "I'll tell you at the end." → "Let's read them first. Then you can tell me yours."（日本語も） | A,B,C(客観) | さいごに おしえると いって おしえない |
| 1167 | おわり | "Two different opinions, and both essays are fair." → "Showing both sides makes an essay fair."（日本語も） | A(客観) | こどもが リアムと おなじ いけんの みちでは「ちがう いけん」に ならない |
| 1169 | turn1 反応1 | "Our fridge plan" → "Your fridge plan"（「きみたちの」） | A,C(客観) | マテオは だいひょうで、れいぞうこ チームでは ない |
| 1169 | turn5 候補1 日本語 | 「こちらこそ、よろこんで。」→「こちらこそ、たのしかったよ。」 | A,B(客観) | 「よろこんで」は たのまれた ときの へんじ |

なおさなかった もの（1人 だけ・好みの ちがい）: L1141 の「for a short time」（A）、L1143 turn2「my mom's old village」（B）、
L1152 の「こうてい」（A。日本語の かなでは「肯定」とも よめるが まちがい では ない）、L1153 turn2「それだけじゃ わからないな」（B）、
L1155 turn3 の「Beep!」（A）、L1156 turn5「our school」（A）、L1161 turn2 反応1（A）、L1162 turn1「あたりまえ」・turn4 候補2「How are you feeling?」（B）、
C の くりかえしの 指摘（L1147・L1149・L1150・L1156・L1162・L1165・L1170）、L1163 の「Close」、L1142 の「Seconds」、L1147「1はこ」、L1151「なる」、L1153 turn2 反応1 の 日本語（C）。
