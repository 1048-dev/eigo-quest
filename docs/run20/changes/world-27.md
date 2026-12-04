# ワールド27（L781〜810・いずみの さと）ロールプレイ台本 — 3人レビューの きろく（run20）

方法: docs/run9/BRIEF.md の 3人レビュー（A: アメリカの 小学校の 先生／B: 子どもの ESL 専門家／C: 声優・TTS）を べつべつの エージェントで おこない、
**2人 いじょうが 指摘した ところ** と **客観的な まちがい**（文法・タイプミス・むじゅん・なまえの ゆれ・やくの まちがい・反応と つぎの セリフで おなじ ことばを 2かい いう）だけを なおした（ワールド17〜22・29 と おなじ きじゅん）。
「(客観)」の 指摘は じぶんで たしかめてから とりいれた。
台本の 元: `scripts/roleplay/world-27.ts` → `npm run roleplay:merge -- 27`。
ターン数: 5ターン 21・6ターン 9（L784・L785・L790・L795・L800・L802・L805・L809・L810）。L781〜800 は 小4（ステージ3）、L801〜810 は 小5（ステージ4）。
チェック: `npx tsx scripts/roleplay-sim.ts 27` → レビューの まえ 問題 0。なおしの あとも 問題 0。

| L | 場所 | before → after | 指摘 | 理由 |
|---|---|---|---|---|
| 781 | turn3 反応2 日本語 | 「おきゃくさんは みんな そう いうのよ」→「そう いう おきゃくさんが おおいのよ」 | B(客観) | Many visitors は「みんな」では ない（やくの まちがい） |
| 782 | turn3 相手 | "Now let's switch! Now I'm the one …" → "Now let's switch! This time, I'm the one …"（「こんどは … こんどは」→「こんどは … いまから」） | A,C | Now が 2かい つづく |
| 783 | turn5 反応2 | "Good idea! No more sixth rice ball." → "Good idea! No sixth rice ball next time."（「つぎは 6こめの おにぎりは なしね」） | A,B,C | 英語が ふしぜん。おわりの「No more food today」とも かさなる |
| 784 | turn2 相手 | "You feel warm.How long …" → "You feel warm. How long …" | A,B,C(客観) | ピリオドの あとの スペースが ない（TTS が つなげて よむ） |
| 789 | turn2 反応1・候補2・反応2 | "One hour. Just like me!" → "One hour. I have about one hour a day, too!"、"I watch videos for thirty minutes a day." → "I watch videos for one hour on Sundays."（反応 "Thirty minutes. That's not much!" → "Only on Sundays? Not bad!"） | A(客観)／A(客観) | turn1 候補2 を えらぶと トトは じかんを いって いないのに「ぼくと おなじ」。30ぷんと いった 子が turn3 の 目標「After one hour, I take a break …」と むじゅん する |
| 792 | おわり | "Wonderful! I can't wait for the show tonight." → "Wonderful! See you at the show tonight." | C(客観) | 反応3「I can't wait to see it.」と つづけて「I can't wait」が 2かい |
| 794 | turn5 反応2 | "You're welcome, dear!" → "Oh, how sweet!"（「まあ、うれしいわ！」） | C(客観) | つぎの おわり「Thank you, dear.」と つながると「どう いたしまして」→「ありがとう」の じゅんに なり、dear も 2かい |
| 797 | turn4 反応2 | "You're right. I only slept six hours." → "You're right. I didn't get enough sleep." | A(客観) | まよなかに ねて 6じかん だと 6じに おきる ことに なり、turn2 の「ねぼうした」と あわない |
| 799 | turn4 反応1 | "Nine o'clock. I'll set my clock."（とけいを あわせて おく）→ "Nine o'clock. I'll remember that!"（「おぼえて おくね！」） | A,B | set my clock は めざましの いみで、ねる じかんに あわない。日本語も いみが ちがう |
| 803 | turn5 相手・おわり | "That's a nice idea! Will you help me?" → "I'll do that! Will you help me?"、"Thank you. I feel a little better now." → "I feel a little better now. Let's start!"（「すこし げんきに なったよ。さっそく はじめよう！」） | C(客観)／C(客観) | 反応の「Good idea!」と つづけて idea を 2かい ほめる。反応の「Thank you」と おわりの「Thank you」が 2かい つづく |
| 804 | turn2 相手 | "I said it from the start to the end." → "I said the whole speech!"（「スピーチを ぜんぶ いえた！」） | A,B | 英語が ふしぜん |
| 806 | turn5 候補1・反応1 | "Yes, please! I'll walk to your inn!" → "Yes, please! I'll bring a big bowl!"、反応 → "Ha ha! A big bowl for a healthy tummy!" | A(客観) | 子どもは カピーおばあちゃんの やどに とまって いる（L794）ので「やどまで あるいて いく」は むじゅん |
| 808 | turn1 相手・候補1・2 日本語 | "Let's pretend I'm a pen pal far away. … Kiko wants to write me a letter. …" → "Let's pretend I'm a pen pal far away, and you're helping Kiko write to me. …"、「しんあいなる ともだちへ」→「ともだちへ」（2つ） | A,B／A,B | だれが てがみを かくのか わからない（A は turn4、B は turn1 で 指摘。turn1 で きめれば turn4 の「Let's write …」も つながる）。「しんあいなる」は かたく、L836 の「ともだちへ」と そろわない |
| 809 | turn6 候補2 日本語 | 「にじの はし」→「にじの かけはし」 | A(客観) | ワールド28 の なまえ（にじの かけはし）と そろえる |

なおさなかった もの（1人 だけ・好みの ちがい）: L782 turn4「What can you say to me?」（A）、L784 turn2 候補1 の あとの「How long have you had a fever?」（C。「You feel warm.」で ねつに きづいて いる）、
L784 turn3 候補2「Sure. Is it bad?」の あとの「すこし あかい」（B(客観) だが「Sure.」で くちを あけて いると よめる）、L785・L802・L840 の「close」「wind」の よみ（C。ふつうの TTS は 文脈で よめる）、
L787 turn3 反応1 の「8じ」と turn1「もう おそい」（A。おばあちゃんが もう ねる じかん と よめる）、L788 turn2 反応1 日本語「とめられる」（B）、L791 turn4 反応の「my story」（C。トトが さっき おばあちゃんを やった ことを さす）、
L792 turn5 候補3「six」（B）、L793・L796・L798・L805・L806・L809 の 1語 だけの かさなり（forever・ready・But・too・good・What a。C）、L794 turn3 反応2「Dr. Fern … doctor」（C）、
L795 turn1 候補2「My hobby is the piano!」（B）・turn4 の ピアノ／3ねん の 候補（A。〇〇 の 候補が ある）、L797 turn1 反応1（A）、L798 turn2 反応2「My eyes?」（A）、
L799 turn1 の「Ask Birimo!」の「!」（C。レッスンの コーナーの なまえ なので のこす）、L802 turn1・おわり「Thank you, teacher!」（A）、L807 turn5 反応2（A）、L809 turn6 候補2 の「over there」（A）。
