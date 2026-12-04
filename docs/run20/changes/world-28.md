# ワールド28（L811〜840・にじの かけはし）ロールプレイ台本 — 3人レビューの きろく（run20）

方法: docs/run9/BRIEF.md の 3人レビュー（A: アメリカの 小学校の 先生／B: 子どもの ESL 専門家／C: 声優・TTS）を べつべつの エージェントで おこない、
**2人 いじょうが 指摘した ところ** と **客観的な まちがい**（文法・事実・むじゅん・なまえの ゆれ・こたえに なって いない 候補・反応と つぎの セリフで おなじ ことばを 2かい いう）だけを なおした（ワールド17〜22・29 と おなじ きじゅん）。
「(客観)」の 指摘は じぶんで たしかめてから とりいれた。
台本の 元: `scripts/roleplay/world-28.ts` → `npm run roleplay:merge -- 28`。
ターン数: 5ターン 19・6ターン 11（L811・L815・L820・L825・L828・L829・L830・L834・L835・L839・L840）。小5・ステージ4。
チェック: `npx tsx scripts/roleplay-sim.ts 28` → レビューの まえ 問題 0。なおしの あとも 問題 0。

| L | 場所 | before → after | 指摘 | 理由 |
|---|---|---|---|---|
| 812 | turn2 反応1・2、turn5 反応2 | "Good question! Let's think together." / "In Finland? Let's think together." → "Good question! You tell me!" / "In Finland? You tell me!"（「きみが こたえて！」）、"Socks friends!" → "Sock friends!" | A,B／C(客観) | 子どもの しつもんに こたえず、つぎの ターンで おなじ しつもんを 子どもに かえして いて ぐるぐる まわる。名詞を かたちようしに つかう ときは たんすう |
| 814 | turn5 反応3 | "Both! There are many good ways to eat." → "Both! Good answer."（「どっちも！ いい こたえ。」） | C(客観) | おわりの「There are many good ways to eat.」と おなじ 文が 2かい つづく |
| 817 | turn5 反応2 | "Big things, too? So useful!" → "Even big things? Amazing!"（「おおきな ものまで？ すごい！」） | C(客観) | おわりの「A furoshiki is so useful!」と「so useful」が 2かい つづく |
| 820 | turn5 反応1 日本語 | 「きが とても みどりいろ」→「きの みどりが とても きれい」 | A,B | 日本語が ふしぜん |
| 821 | turn4 相手 | "In Finland, summer days are very long. The sun shines at night!" → "In northern Finland, …"（「フィンランドの きたの ほうでは、…」） | A(事実) | 夜も たいようが でる（白夜）のは フィンランドの きたの ほう だけ |
| 822 | turn5 候補2 | "Yes! I think it's delicious, too." → "Wow! I think it's delicious, too."（「わあ！ …」） | A,B,C(客観) | 「What's your opinion?」に Yes で こたえて いる |
| 825 | turn3 反応1・turn4 反応1 | "You're welcome!" → "I mean it!"（「ほんとうだよ！」）、"Thank you!" → "I'm glad you think so!"（「そう いって くれて うれしい！」） | A,B／C(客観) | ほめられた お礼に「どう いたしまして」は ふしぜん。つぎの「Thank you for listening.」と「Thank you」が 2かい つづく |
| 826 | turn2 相手・反応1 | "My screen is a little dark. Is your microphone on?" → "I can't hear you well. Is your microphone on?"（「きみの こえが よく きこえないな。…」）、"Yes, I can! …" → "Oh, now I can! …"（「あ、いま きこえた！ …」） | A,B | がめんが くらいのは マイクと かんけいが ない。反応は「きこえない」の あとに あわせた |
| 828 | turn6 相手 | "Tell the story. Use First and Suddenly!" → "Tell the story. Use the words First and Suddenly!" | C(TTS) | よみあげると first・suddenly が ふつうの ふくしに きこえて「さきに つかって、とつぜん…」の いみに なる |
| 829 | turn4 候補3・おわり | "I've 〇〇 since I was little."（「… ずっと 〇〇。」）→ "I've done 〇〇 since I was little."（「… ずっと 〇〇 を してるよ。」）、"You remember Have you ever and since. …" → "Thanks for sharing your experiences. …"（「けいけんを はなして くれて ありがとう。…」） | A,B,C(客観)／A,B,C | 〇〇 に soccer など 名詞を いれると 動詞が ない。マテオが 文法の なまえを いうのは やくから はずれ、日本語に えいじも まじる |
| 831 | turn4 候補2・反応2 日本語 | 「いずみの むら」「むら！」→「いずみの さと」「さと！」 | A,B,C(客観) | ワールド27 の なまえ（いずみの さと）と そろえる |
| 832 | turn4 反応1・おわり | "I can order three desserts in English! …" → "I can say some Japanese words now! Itadakimasu!"、"You've all worked so hard." → "You've worked so hard." | A,B(客観)／A,B | 相手は えいごを はなす せんせい なので「えいごで ちゅうもん できる」は やくと むじゅん。1たい1 なのに all |
| 833 | turn5 反応2 | "You're welcome, my friend!" → "What a warm ending!"（「あたたかい おわりかた！」） | C(客観) | つぎの おわり「Asante! That means thank you.」と つながると「どう いたしまして」→「ありがとう」の じゅんに なる |
| 834 | turn2 反応1 | "Much better!" → "Good! Remember to look up."（「いいね！ かおを あげるのを わすれないでね。」） | A(客観) | 子どもは「OK, I'll try.」と いった だけで まだ いいなおして いない。目標「Look up from your paper. ― OK, I'll try.」は のこす |
| 835 | turn6 相手 | "Look! The bridge is shining blue." → "… shining blue and indigo."（「はしが あおと あいいろに ひかってる」） | A(客観) | あいいろが でて こないので「あと 1しょく」が あわない（レッスンでは Ms. Emma が「And indigo, too!」と いう） |
| 836 | turn2 反応2・turn5 反応2 | "The piñata game! That was fun!" → "… That sounds fun!"（「たのしそう！」）、"A photo! I can't wait." → "A photo! How fun!"（「しゃしん！ うれしいな。」） | A(客観)／C(客観) | レオは おまつりに いなかった（ビデオつうわの ペンパル）。おわりの「I can't wait to get your letter!」と「I can't wait」が 2かい |
| 839 | turn4 反応1・2 | "I don't know! It's shining far away." → "It's a secret! I'll tell you soon."（「ひみつ！ あとで おしえるね。」） | A,B(客観) | 「わからない」と いった イリスが turn6 で「あれは かんがえる とうだいよ」と いう むじゅん |
| 840 | turn3 候補2 | "Yes! Moi is Finnish, and Jambo is Swahili." → "Yes! Moi is Finnish, Jambo is Swahili, and Hola is Spanish."（「… オラは スペインご。」） | A,B(客観) | 「3つの ことばで」と きかれて 2つ しか いって いない |

なおさなかった もの（1人 だけ・好みの ちがい）: 「Moi」「pozole」「umeboshi」「Asante」の よみ（C。TTS の よみかえの しくみは ない ので、レッスンの ことばは そのまま）、L812 turn1「hi in Finland」・turn4「your feet at home」（A）、
L813 おわり・L823 turn3・turn4 の「〜 says, …」の いんようふ（C。日本語に かぎかっこが あり、いみは つたわる）、L814 turn2 候補1（B。おはしで たべると こたえて いる）、L815 turn1 反応2「try them」（C。そばを さす）、
L817 turn3 反応2 日本語「あたまが いい」（B）・turn4 反応2 の サイザル（A）、L821 turn3 の「Why do you like your season?」の くりかえし（A）、L824 の キリン（A）、L825 turn3 相手「your reasons」（A）、
L831 turn2 反応1・L839 turn6 反応2・L840 turn1 反応2 の 1語 だけの かさなりや くりかえし（too・wonderful・It's so beautiful。C）、L833 turn3「what's that new word?」（A）、L836 turn4「with a smiley face」（A）、
L838 turn2「What is special in your town?」（A）、L840 turn6「close」（C）。

merge の あとの テストで なおした もの: L813 turn1 相手「Tell me about your school!」→「Tell me about schools in Japan!」（「きみの がっこう」→「にほんの がっこう」）。
ワールド28 の あんぜんの テスト（AI 会話の さいしょの ひとことで your school / your name などを きかない）に かかった ため。こたえ（にほんの がっこうの 1ねんは 4がつから）は そのまま つながる。
