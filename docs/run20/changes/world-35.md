# ワールド35（L1021〜1050・ちえの ぎじどう）ロールプレイ台本 — 3人レビューの きろく（run20）

方法: docs/run9/BRIEF.md の 3人レビュー（A: アメリカの 小学校の 先生／B: 子どもの ESL 専門家／C: 声優・TTS）を べつべつの エージェントで おこない、
**2人 いじょうが 指摘した ところ** と **客観的な まちがい** だけを なおした。
台本の 元: `scripts/roleplay/world-35.ts` → `npm run roleplay:merge -- 35`。ターン数: 5ターン 23・6ターン 7。小6。
チェック: `npx tsx scripts/roleplay-sim.ts 35` → なおしの とちゅうで 1けん（L1032 の 目標「She feeds her every evening.」を かえて しまった）が でたので もどした。さいごは 問題 0。

| L | 場所 | before → after | 指摘 | 理由 |
|---|---|---|---|---|
| 1022 | turn4 反応1 | "Comfortable? Even on hot days?" → "Comfortable? Maybe with summer uniforms!" | A,B,C | つぎが「Now let's switch!」で、しつもんに こたえる ばんが ない |
| 1022 | turn5 反応2 日本語 | 「その ひとらしさ！」→「きみらしさ！」 | A,B,C | "Your personality" の いみと ずれる |
| 1024 | turn2 反応1 | "Twelve students do." → "Twelve out of twenty students do."（「20にん ちゅう 12にん」） | B(客観) | turn4 で 子どもが「Twelve out of twenty.」と いうが 20にん が まだ でて いない |
| 1025 | turn4 相手・候補2 | "Which do you think is more important?" → "Let's go back to uniforms. Which side do you think is more important?"、候補2「relaxing」→「choosing clothes … because it makes me happy」 | A,B,C | まえの ターンは やすみじかん、候補1 は せいふくで、なにと なにを くらべるか わからない |
| 1027 | turn2 相手 | "Taking turns? Why is that a good idea?" → "Why is taking turns a good idea?" | A,B,C | 反応の「Taking turns?」と 2かい つづく |
| 1027 | おわり | "Nice try, everyone!" → "Great job, everyone!" | A,B,C(客観) | Nice try は「しっぱい したけど がんばった」の いみ |
| 1032 | turn3 候補2 | "I think so, because…" → "Yes, I think so, because…" | C,B | yes/no の しつもんへの こたえ |
| 1032 | turn5 相手・候補2 | "You tell a new member about my chart…" → "You're a council member, and I'm a new member. Look at Amara's chart."、候補2 の her → Pepper | A,B,C(客観) | こうたい した あとに「my chart」と いい、だれが アマラか わからない（候補1 は 目標なので her の まま） |
| 1033 | turn1 反応2 | "You must be careful." → "You must be good at it."（「きっと じょうず なんだね。」） | A,B,C | 「きを つけなさい」と きこえる |
| 1034 | turn4・turn5 | 「Let's switch back! I'm the librarian again.」を turn5 から turn4 の はじめへ。turn5 は「So, what will you say…」。反応2「I'll ask my mom.」→「Ask your family to come.」 | A,B,C(客観) | turn4 で 子どもは まだ ししょ（おとな）なのに「おとなと いっしょに いこう」と いって いた |
| 1035 | turn4 反応1 | "Remember break time?" → "Just like at break time!" | B,C | こたえる ばんの ない しつもん |
| 1036 | turn2〜4 日本語 | しちょうの ことばを です・ます に（「どうして えき なのですか？」など）、子どもの「おくのは どう？」→「どうですか？」、はちうえ → うえきばち | B,C | おなじ ひとの ていねいさが ゆれる・ことばの ゆれ |
| 1041 | turn2 相手 日本語 | 「ぼくは したほうが いいと おもう。」→「ぼくは ペットに した ほうが いいと おもう。」 | A,B,C | なにを する のか わからない |
| 1041 | おわり | 「Let's switch back! I'm Amara again.」を たした | A,B,C(客観) | turn5 の こうたいの あと、もどさずに アマラの セリフを いって いた |
| 1043 | turn1 候補2・turn2 反応2・turn4 候補2 | "a monkey needs more space" → "a monkey should live in nature, not in a room"、反応 "In forests? Not in rooms?" → "In forests, not in rooms. I see."、"Wait. What do you mean…" → "Interesting! What do you mean…" | A,B,C(客観) | 候補2 では nature と いって いないのに「what do you mean by nature?」と きかれる。こたえの ない しつもん。lint の ゆれ |
| 1044 | turn5 候補2・反応2 日本語 | 「ただ だよ！」「ただの みず！」→「おかねは いらないよ！」「むりょうの みず！」 | C(客観) | 「ただの みず」は「ふつうの みず」と よめる |
| 1045 | turn3・turn5 日本語 | 「いすの 1つ 1つ」→「いすの ひとつ ひとつ」 | C | TTS が「いちつ」と よむ |
| 1045 | turn4 候補2 | "Not really. …" → "No, not really. …" | C(客観) | yes/no の しつもんへの こたえ |
| 1045 | turn6 | はしごを つかう → "How about asking Ms. Emma to help?"、候補・反応も あわせた | A,B | 子どもが はしごに のぼる ばめんは あんぜんの メッセージと して よわい。はしごが いきなり でて くる |
| 1046 | 日本語 | 「かきて」→「かいた ひと」、反応2 を「たいせつ？」（しつもんの 形） | C(客観),A | 「かきて」は「かいて」（めいれい）と きこえる |
| 1047 | turn4 相手 | "Before you send it…" → "Now let's pretend I'm your teacher. Before you send the letter…"（反応の 日本語も ふつうの いいかたに） | A,B | てがみを うけとる しちょうが「おくる まえに」と いうのは へん |
| 1048 | turn2 候補1 | "watch bugs and seeds" → "watch bugs and seeds grow" | B,C | watch seeds は ふしぜん |
| 1048 | turn4 反応1・turn5 | 「Maybe families can take turns during vacation.」を turn5 から turn4 反応1 へ。turn5 は「Good points!」 | A,B,C(客観) | turn4 候補2（ばしょが ない）を えらぶと やすみの はなしが とつぜん でて くる |
| 1049 | turn4 反応2 | "Me too. I'll miss you all!" → "I understand. I'll miss you all!" | A,B | オリーブは いっしょに たびに でないので「ぼくも」が あわない |

なおさなかった もの（1人 だけ・好みの ちがい）: L1026 の「Yes! It's the school's ball.」・「Why not?」、L1029 の「Is that OK?」への「It's OK if…」（チェックは とおる）、
L1033 の「trash bags」、L1035 の「We're all ears.」「The floor is yours.」（むずかしい イディオム）・「Here I go.」・「glowing / growing」、L1036 の「They're there」、
L1038 の だれが ぼく／わたし を つかうか、L1041 turn5 の やくの むき、L1044 の「How many bottles…」・おわりの great 2かい、L1048 turn1 の 日本語の かたさ。

english:lint: この ワールドで ふえた warn は L1032 の いぬの なまえ「Biscuit」（uk-word。レッスン本文の なまえ なので のこした）4つ。
