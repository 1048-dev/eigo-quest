# ワールド31（L901〜930・ときの かいろう）ロールプレイ台本 — 3人レビューの きろく（run20）

方法: docs/run9/BRIEF.md の 3人レビュー（A: アメリカの 小学校の 先生／B: 子どもの ESL 専門家／C: 声優・TTS）を べつべつの エージェントで おこない、
**2人 いじょうが 指摘した ところ** と **客観的な まちがい** だけを なおした（ワールド17〜22 と おなじ きじゅん）。
台本の 元: `scripts/roleplay/world-31.ts` → `npm run roleplay:merge -- 31`。
ターン数: 5ターン 23・6ターン 7（L905・L910・L915・L920・L925・L929・L930）。小5・ステージ4。
チェック: `npx tsx scripts/roleplay-sim.ts 31` → レビューの まえ 問題 0。なおしの あと も 問題 0。

| L | 場所 | before → after | 指摘 | 理由 |
|---|---|---|---|---|
| 902 | turn3 相手 | "My town is very far away. How long did the trip take, do you think?" → "My last trip to a faraway town was very long. How long did it take, do you think?"（日本語「この まえの とおい まちへの たびは …」） | A,B,C(客観) | turn1 で たびびとは まだ あるいて いる とちゅう。「たびに どのくらい かかった？」と 反応「あしが つかれた」は たびが おわった いいかた |
| 903 | turn3 反応2 日本語 | 「ながい ながい 7かかん！」→「ながい ながい なのかかん！」 | B(客観) | 7日間 の よみかたが ちがう |
| 903 | turn5 候補2 | "They wrote letters. …" → "People had no phones. They wrote letters. …"（日本語「でんわが なかったの。みんな …」） | A,C | さいしょの 文の They が だれか わからない（目標「They wrote letters.」は のこす） |
| 907 | turn1 相手 | "Look at all these light bulbs! Ask me about them!" → "Look at this light bulb! Ask me about it!" | A,B,C | こたえは "Who was it invented by?"（ひとつ）。日本語は もとから「この でんきゅう」 |
| 907 | turn2 候補1・2 日本語 | 「はつめいかに よって よく された」→「はつめいかが もっと よく した」 | B(客観) | 「よく された」は「なんども された」とも よめて、improved の いみに ならない |
| 908 | turn1 相手 | "I just came up from the sea." を けした（日本語「うみから あがって きた ところ。」も） | A,B | ふねは 1990ねんだいに みつかって はくぶつかんに ある。いま みつけた ように きこえる |
| 910 | turn5 相手 | "that big picture over there" → "this big picture"（「あそこの」→「この」） | A,C | こたえは "This castle …" |
| 910 | turn6 相手 | "I'm the guide. Do you have any questions?" → "I'm the guide. This is the old pot. Do you have any questions?" | A,B,C | おしろの はなしの すぐ あとで "When was it found?" の it が おしろに きこえる。反応は つぼの こと（目標は のこす） |
| 917 | turn3 相手 | "Your friend is still outside." → "Your friend is just arriving."（「まだ そとに いるよ」→「いま ついたよ」） | B,C | いっしょに きた ともだちは なにが あったか もう しって いる |
| 917 | turn4 相手・候補2 | "Look around. Is it bright in here?" → "When you came in, was it bright?"、"No, it's dark." → "No, it was dark."（「くらいよ」→「くらかったよ」） | A,B,C(客観) | いまの しつもんに 過去完了（had already gone down）では こたえられない |
| 920 | turn4 反応1 | "The library! Children lined up …" → "The library! I bet children lined up …"（「きっと」を たした） | B,C | ニブせんせいは 子どもの まちの ことを しらない |
| 921 | turn4 相手 | "This painting shows …" の まえに "Let's switch back! I'm Old Tock again." を たした（「また こうたい！ ぼくが オールド・トックに もどるね。」） | A,B | turn2 から 子どもが ガイド。おきゃくさんが えを せつめい して いた |
| 921 | turn5 相手 | "All these great people. What do they have in common?" → "All these great people changed the world. How did they do it?"（日本語も） | A,B,C | 目標「Some people changed the world with ideas.」は「みんなに おなじ ところ」の こたえに ならない。「みんなに にて いる」も ふしぜん |
| 923 | turn2 反応1・2 | "the first clock maker" → "the clock maker who made me"（「さいしょに とけいを つくった ひと」→「わたしを つくった とけいやさん」） | A,C | 「せかいで さいしょの とけいやさん」の いみに なり、「こえを くれた」と あわない |
| 924 | turn2 候補2・反応 | "Why did you love the stars?" → "What did you do when you were ten?"（反応 "I made a telescope from old glasses lenses!"） | A,B,C | turn1 候補1 を えらぶと おなじ しつもんと こたえを くりかえす（目標は turn1 に のこる） |
| 927 | turn2・3・4 日本語 | 「ブー！」→「ピッ！」（5かしょ） | A,B,C | 日本の クイズでは ブー は「ふせいかい」の おと |
| 927 | おわり | "It's a tie!" → "What a great game!"（「ひきわけ！」→「すてきな しょうぶ！」） | A,B,C(客観) | 子どもが 2てん、オールド・トックが 1てん。ひきわけ では ない |
| 928 | turn3 相手 | "Your report looks good!" → "Good start!"（「レポート、いい かんじ だよ！」→「いい スタート！」） | A,C | もう みた あとに「みて くれる？」と きく ことに なる |
| 928 | turn3 反応2 | "Two reasons! You have two. Perfect!" → "Two reasons! You have one. Let's add one more!"（日本語も） | A,B,C(客観) | turn1 では どちらも りゆうは 1つ だけ |

なおさなかった もの（1人 だけ・好みの ちがい）: L901 の「You tick very well!」、L902 turn2 の 時制、L904 turn4 の「old and new」と「Old toys!」（どっちも すきで、どちらか えらぶ のは むじゅん では ない）、
L908 の「ダイバーに よって みつけられました」、L910 の Hello の くりかえし、L914 の「even better」、L917 の「Shh!」・「our seats」（L929 でも「We tiptoed to our seats.」）・子どもの「ぼくたち」（一人称は スタイルの ちがい、ワールド12 と おなじ）、
L918 の「ひらかれた」「かわりかた」「So fast!」、L921 の scientist の くりかえし、L923 の「kind grandpa」「so strong」、L924 の「That's all my questions.」、
L926 の「kept her dream」・turn4 の「I think her first telescope broke.」（turn1 候補3 と おなじ こたえかた）、L930 turn4 の「What do you see?」。
