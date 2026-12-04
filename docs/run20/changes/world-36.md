# ワールド36（L1051〜1080・しんかいの みやこ）ロールプレイ台本 — 3人レビューの きろく（run20）

方法: docs/run9/BRIEF.md の 3人レビュー（A: アメリカの 小学校の 先生／B: 子どもの ESL 専門家／C: 声優・TTS）を べつべつの エージェントで おこない、
**2人 いじょうが 指摘した ところ** と **客観的な まちがい** だけを なおした。
台本の 元: `scripts/roleplay/world-36.ts` → `npm run roleplay:merge -- 36`。ターン数: 5ターン 15・6ターン 15。小6。

## 書いた ときの こと（run20 の とちゅうで とまった ぶん）
- まえの 回は L1051〜1070 まで 書いて とまって いた（シミュレーション 問題 7）。L1051（はい／いいえ の こたえ）、L1066（候補の みわけ）、L1069（目標「What do you want your listeners to remember?」が ない）を なおし、
  L1071〜1080 を あたらしく 書いた。
- L1066〜1080 は 目標が「A ― B」の かたちで、**A と B の りょうほうを 子どもが いう** ひつようが ある。そのため「Now let's switch!」や 2つめの 候補で のこりを いえる ように し、6ターンの レッスンが ふえた（15）。
- チェックに あわせた 書きかた: 「What's that?」の こたえは It's/That's で はじまる（L1079 は「Wait, look over here!」に）。「Which one should we believe, and why?」の こたえには because か I を 入れる（L1076）。
  ふつうの 文で おわる セリフの あとは こたえられない ので「Raise your hand!」を たした（L1075）。
- lint の error（L1058「something interesting in my library」が「interesting in」に かかる）→「What did you find in my library today?」。

## 3人レビューで なおした もの
| L | 場所 | before → after | 指摘 | 理由 |
|---|---|---|---|---|
| 1051 | turn4 反応3 | "You saw so many things on your trip." → "What a fun trip!" | A,B,C | 〇〇 で いうのは 1つ だけ |
| 1051 | おわり | "I'm so happy you're here!…" → "Thank you, Lumi! Let's explore…" | A(客観) | こうたいの あと 相手は おきゃくさん。ルミの セリフに なって いた |
| 1052 | turn1 反応1 日本語 | 「わたしの あおい てん」→「ぼくの」 | B,C | ビリモの ルミは「ぼく」で はじめて いる |
| 1053 | turn2 候補 日本語 | 「かいて あるから。」「よんだんだ。」→「から です。」「よみました。」 | B(客観) | この レッスンの 子どもは です・ます |
| 1053 | turn4 候補2 | "Brrr!"／「ブルブル！」→ "I'm glad we're inside!"／「なかに いて よかった！」 | C,B | TTS が よみにくい。（「So cold!」は 候補の みわけで チェックに かかった） |
| 1054 | turn1 反応2 | "It's about 400 times harder" → "It pushes about 400 times harder" | C(客観) | 文法 |
| 1054 | turn4 相手 | "Why do you think so?" → "Why do you think they have big eyes?" | A,B,C(客観) | so が さす ものが ない |
| 1055 | turn2 反応2 日本語 | 「え！」→「えが あったの！」 | A,C(客観) | おどろきの「え！」と よめる |
| 1055 | turn4 反応1 | "Thank you!" → "Right? They live without any sunlight!" | A,B | 「かっこいい！」に「ありがとう」は へん |
| 1056 | turn2 反応2 | "Curious is good!" → "Being curious is good!" | B(客観) | 文法 |
| 1056 | turn4 反応1 | "Let me think." → "Let's find out!" | A,C | かんがえると いって こたえない まま こうたい する |
| 1057 | turn2 相手 | "Books aren't the only way to learn." → "There are many ways to learn." | B(客観) | 候補2（インタビュー）を えらぶと ほんの はなしが とつぜん でる |
| 1058 | turn2 候補 日本語 | 「みつけました。」→「みつけたよ。」 | B(客観) | まえ・あとの ターンは ふつうの いいかた |
| 1058 | おわり | "You told your sources" → "You shared your sources" | A,B(客観) | tell a source は ふしぜん |
| 1059 | turn2 反応1・2 | "A book? OK, good idea." → "A book? But websites are faster!"、"Oh, that's a strange website." → "Crazy facts? But they're so fun!" | A,B(客観) | さんせい した すぐ あとに「でも ウェブサイトに かいて あるもん！」と いって むじゅん |
| 1061 | turn4 相手 | "Where did you find that?" → "My page had no name on it. Did you read about anglerfish, too? Where did you find that?" | A,B(客観) | ページを よんだのは ルミ じしん |
| 1061 | turn5 相手 | "Now let's switch! I'll read a long page, and you help me." → "One more time! Here's another long page." | B(客観) | やくが かわって いない |
| 1064 | turn2 候補 日本語 | 「メモ: …」→「メモ、…」 | C(客観) | 日本語の なかの「:」 |
| 1065 | turn2 相手 | "Tell me about anglerfish in short!" → "Tell me about anglerfish. Keep it short!" | A,B(客観) | in short の つかいかた |
| 1065 | turn5 反応1 日本語 | 「じかん ないに できた！」→「まにあった！」 | A,B,C(客観) | 「じかん ない」と よめる |
| 1066 | turn4 反応1 日本語 | 「きょうみ しんしんに なるわ！」→「ききたく なるわ！」 | A,C | ふしぜん |
| 1072 | turn2 候補1 | "Because …, so nothing warms the water." → "Because …, nothing warms the water." | A,C(客観) | because と so が 2つ |
| 1072 | 相手（ビリモの ヴェイルはかせ）日本語 | 「わたしの ノート」「〜わね」「〜よ」→「ぼくの ノート」「〜ね」 | B(客観) | ほかの レッスンの ビリモの ヴェイルはかせと そろえる |
| 1072 | turn4 候補2 日本語 | 「ぼくの よそう、あたってた！」→「よそう、あたってた！」 | A(客観) | 子どもの ことばに ぼく を つかわない |
| 1072・1074・1076・1078・1079 | 相手・候補 | "Hmm"／"Brrr"／"..." → "Well"／"Oh, it's cold!"／"Oh my!"／"OK!"／"Oh,"（日本語も） | C,B | TTS が よみにくい・ゆれ |
| 1073 | turn1 反応1・2 | "Sure! What's your question?" → "Sure! I'm listening."、"The eyes! Go ahead." → "The eyes! OK." | C(客観) | つぎの セリフ「What would you like to ask?」と 2かい きく |
| 1074 | turn3 相手・turn5 反応2 | "Off you go! ... Oh, you're back already!" → "Go and look it up! Oh, you're done already!"、"I'll go to the Coral Library!" → "I'll look in your encyclopedia!" | A,B,C | オズウィンさんは サンゴとしょかんに すんで いる。「...」は TTS |
| 1074 | turn6 反応1 | "Lanternfish swim up at night to eat!" → "Scientists are still finding out! But they swim up at night to eat." | A,B,C | しらべた しつもん（ねむるか）に こたえて いない |
| 1074 | turn2 反応3 日本語 | 「せんもんかか！」→「せんもんかに きくのか！」 | A | よみにくい（ことばの なおし だけ） |
| 1075 | turn3 相手・turn6 反応 | "Lumi answered…" → "The speaker answered…"、反応「Lumi, the eyes are…」「Big eyes catch…」→「Let's hear the answer.」「Let's ask the speaker.」 | A,B | ルミの やくの ひとが いない のに ルミが こたえる・しかいが じぶんで こたえる |
| 1076 | turn6 相手・おわり | "I found source C!" → "Here's source C!"、おわり（オズウィンの こえ）→ "You checked your sources like true researchers! Mr. Oswin would be proud." | B,A,C | しりょう C は turn3 で もう でた。こうたいの あとの こえ |
| 1077 | turn3 反応2 | "Small things can help." → "For example, we can use less plastic." | B,C(客観) | つぎの「What else can we do?」の else が つながらない |
| 1077 | 日本語 | 「かれら」→「いきものたち」、子どもの「〜わ」→「〜よ」、おわり「よろこぶわ」→「よろこぶよ」 | A,B,C | ことばの むずかしさ・こえの ゆれ |
| 1078 | turn5 反応2 | "And now it's about 120 words." → "Now let's add more facts in the middle." | A,B,C(客観) | 2文で 120ご では ない |
| 1079 | turn4 相手 | "Wait, look over there!" → "Wait, look over here!" | A,B | こたえは「this old door」 |
| 1080 | turn1 相手 日本語 | 「きみが いちばん。」→「きみが さいしょ。」 | C(客観) | 「いちばん すごい」と よめる |
| 1080 | turn2 反応2 | "Longer than a bus!" → "As long as a bus!" | B | L1073 と そろえる（客観: 12〜13m の バス） |
| 1080 | turn3 候補2 | "Yes. In conclusion, they are huge!…" → "Yes. They are really huge!…" | A,B,C | In conclusion が 2かい つづく |
| 1080 | turn5 候補2 | "I'm not sure. But every good answer…" → "I'm not sure. Scientists are still finding out. Every good answer…" | A,B,C | しつもんに こたえて いない（目標は のこした） |
| 1080 | おわり | 「Look, the sixth pearl!」を たした | A | ものがたりの だいじな できごと |

なおさなかった もの（1人 だけ・好みの ちがい）: L1051 turn2 候補1 の りゆう、L1057 turn3 候補3、L1059 turn5 の コウモリダコ（L1055 で もう しって いる）、L1062 turn4 の「It's so far away!」、
L1064 turn4 候補1 に りゆうが ない、L1070 の「いい ま じゃ」、「かいこう」（L1062・L1077）、「3,800 meters」の よみかた、L1075 の やくの かわりかたが おおい。

english:lint: この ワールドで ふえた warn は L1078 の「very, very, very」（レッスン本文で ビリモが いう ふざけた 文を わざと なおさせる 場面 なので のこした）と、
L1071 の 目標「Yes, thank you!」と L998 の「Yes. Thank you」の ゆれ（目標 なので のこした）。
