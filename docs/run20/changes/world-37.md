# ワールド37（L1081〜1110・おとぎの めいきゅう）ロールプレイ台本 — 3人レビューの きろく（run20）

方法: docs/run9/BRIEF.md の 3人レビュー（A: アメリカの 小学校の 先生／B: 子どもの ESL 専門家／C: 声優・TTS）を べつべつの エージェントで おこない、
**2人 いじょうが 指摘した ところ** と **客観的な まちがい** だけを なおした。
台本の 元: `scripts/roleplay/world-37.ts` → `npm run roleplay:merge -- 37`。ターン数: 5ターン 22・6ターン 8。小6。
チェック: なおしの とちゅうで 1けん（L1089 turn1 候補2「Oh! What's that sound?」が 候補1 と みわけられない）→「I'm scared! What's that sound?」。さいごは 問題 0。

| L | 場所 | before → after | 指摘 | 理由 |
|---|---|---|---|---|
| 1081 | turn1 相手 | "Let's pretend I'm Nib. Look, a little mouse in a red cape is waving at you!" → "Let's pretend I'm Nib, a little mouse in a red cape. I'm waving at you. Hi there!" | B(客観) | ニブの やくなのに ニブを ゆびさす いいかた |
| 1081 | turn2 候補2 | "I think the paths…" → "Yes! I think the paths…" | B | yes/no の しつもんへの こたえ |
| 1081 | turn5 相手 | "We walk … find … It opens! And then what happened?" → "We walked … found … It opened!…" | C(客観) | 時制 |
| 1082 | turn2 相手 | 「Grr!」「ガルル！」を けした | C | TTS |
| 1082 | turn5 候補1 | "I think so, because…" → "Yes, I think so, because…" | B,C | yes/no の しつもんへの こたえ |
| 1083 | turn2 候補2 | "How long does it take to change?" → "Does the moon really change shape? How long does it take?" | B(客観) | まだ「かわる」と いって いない |
| 1083 | turn4 相手 | "Wow! How long…" → "Cool! How long…" | C | 反応の「Wow!」と 2かい つづく |
| 1083 | turn4 候補2・反応2 日本語 | 「29にちと はんぶん」→「29にちはん」 | A,C | ふしぜん |
| 1084 | turn2 相手 日本語 | 「とびらを 3かい ノックして」→「3つの とびらを ノックして」 | A,B,C(客観) | いみが ちがう |
| 1084 | turn5 反応2・おわり 日本語 | 「かた」→「パターン」 | A,B,C | 「かた（肩）」と よめる |
| 1085 | turn1 候補2 日本語 | 「すは おちなかった」→「さいごの すは おちなかった」 | A,B(客観) | すは 2かい おちた |
| 1085 | turn4 反応1 | "I like Don't give up." → "My favorite is Don't give up." | C | TTS では かぎかっこが なく、こわれた 文に きこえる |
| 1086 | turn1 反応 | "Brrr!"／「ブルブル！」→ "So cold!"／「さむそう！」 | C | TTS |
| 1086 | turn2 反応1 | "He goes to find the feathers…" → "He lives with his grandmother in the snowy mountains." | A,B,C | はねの はなしは つぎの ひきだし（turn3）で でる |
| 1087 | turn2 反応1 | "Brrr! That's a strong picture." → "Ooh! …" | A,C | Brrr は「さむい」で「こわい」では ない |
| 1088 | turn5 相手 | "The walls are … What do they look like?" → "The walls were … What did they look like?" | A,B,C(客観) | こたえ（looked like）と 時制が あわない |
| 1089 | turn1 相手・候補2・反応 | "Shh! Listen!" → "Quiet! Listen! Creak, creak!"、"Eek! What's that sound?" → "I'm scared! What's that sound?"、日本語「ふるい ゆか だよ」→「ふるい ゆかが きしむ おと だよ」 | C(客観),B | おとが ない のに「あの おとは なに？」。TTS |
| 1089 | turn2 反応2・turn4 相手 | "Brrr!" → "Ooh!"、"Eek!" → "Oh no!" | C | TTS |
| 1090 | turn2 候補2 | "Wait for the crash!" → "Wait for the sound word!" | A,B(客観) | つづきの 文に crash が ない |
| 1090 | turn5 相手 | "Brrr! Your paragraph made me shiver!" → "So cold! Your paragraph gave me goosebumps!" | C | TTS・turn3 候補1 の くりかえし |
| 1090 | おわり 日本語 | 「さっか ね」→「さっか だね」 | C | ま の ずれ |
| 1091 | turn5 反応1 | "Let me think... A clock!" → "Let me think. A clock!" | C | TTS |
| 1092 | turn2 候補1 日本語 | 「ぼくたちに」→「わたしたちに」 | B(客観) | おなじ 子どもが turn4 で わたし |
| 1092 | turn4 候補2 | "My second wish is easy. I wish I could fly…" → "I wish I could fly…" | A,B,C | 「2つめ」「かんたん」が わからない・ながい |
| 1092 | turn5 相手・おわり | 「Splash!」を りょこうしゃが いう → "Hello, Well!"、おわりに "Let's switch back! I'm the Well again." | A,B,C(客観) | こうたいの あとの こえ |
| 1093 | turn5 反応1・2 | "Because I love stories…"／"…help everyone find the way!" → "Because I want to share it with everyone!"／"Because it would make everyone happy!" | A,B,C(客観) | turn4 で どちらを えらんでも あう ように |
| 1094 | turn3 相手 | "I'm a traveler, and I missed the story." → "You're the storyteller, and I'm a traveler. I just heard Pell's story." | A,B,C(客観) | きいて いない ひとが ペルの きもちに こたえる |
| 1094 | turn5 相手 | "Why do you think so?" → "Why do you think it sang the same song?" | A,B,C(客観) | so が さす ものが ない |
| 1095 | turn4 相手 | "And here's my secret last wish." → "Oh, wait! I want to change my last wish." | A,B,C(客観) | ねがいが 4つに なる |
| 1096 | おわり | "Let's switch back! I'm Nib again." を たした | A,B,C(客観) | こうたいの あとの こえ |
| 1098 | turn3 反応2 日本語 | 「こわいから やさしいに」→「こわい おはなしから やさしい おはなしに」 | B,C(客観) | 「こわい から」と よめる |
| 1098 | turn4 相手 | "And the king... Oh," → "And the king, oh,"（日本語も） | C | TTS |
| 1100 | turn3 相手 | "Mmm, delicious!" → "Yum, delicious!" | C | TTS |
| 1101 | turn1 相手 | "Shh!" → "Listen!"（「きいて ごらん！」） | C | TTS |
| 1101 | turn5 相手 日本語・おわり | 「おまえさんが ウィラおばあさんで」→「きみが」、おわりに "Let's switch back! I'm Granny Willa again." | A,B,C(客観) | こうたいの とき・あとの こえ |
| 1102 | turn3 相手・反応2 | "…raced to the top of a mountain." → "…tried to climb a tall mountain. Only one got to the top."、反応「got there first」→「got to the top」 | A,B | きょうそう なら みんな のぼる |
| 1102 | turn4 相手 日本語 | 「おまえさんが」→「きみが」 | C | こうたいの とき |
| 1103 | turn2 反応1 | "She looked so surprised!" → "I love that part, too!" | C(客観) | つぎの 候補「Because the cat looks so surprised!」が 相手の くりかえしに なる |
| 1103 | turn4 相手 | 「You're the writer, and I'm the listener.」を たした | C,A | だれが どの やくか わからない |
| 1103 | turn5 反応1 | "The part where Aria heard the wind!" → "The part where the wind knocked!" | A,B | turn4 で キコが いった ところと そろえる |
| 1104 | turn1・2 日本語・候補2 | 「said（いった）」など えいご → かなだけ、"cried" → "shouted" | B,C(客観) | かなだけ の きまり。cried は「ないた」と よめる |
| 1105 | turn6 相手 | "How many golden pages do we have now?" → "Which golden page is this?" | A,B,C(客観) | こたえ「It's the fifth one!」と あわない |
| 1106 | turn1 相手 | 「and a girl named Tess」を たした | C(客観) | turn2 で テスが いきなり でて くる |
| 1109 | turn2 相手 | "If you were anything at all" → "If you could be anything at all" | A(客観) | 文法 |
| 1109 | turn4 反応 | "Let me check my map... Oh! I know!" → "Let me check my map. Oh! I know! But you tell me first!" | C | TTS・わかったと いって こたえない |
| 1109 | turn6 相手 日本語 | 「この めいきゅうが さみしく なるよ」→「この めいきゅうと おわかれ するのは さみしいな」 | A,B,C(客観) | 「めいきゅうが さみしがる」と いう いみに なる |
| 1110 | おわり | "The green hills from the round window!…" → "It says, Come to the Highlands of the Heart! That's the green hills…" | B(客観) | turn6 候補2 では てがみの なかみを まだ よんで いない |

なおさなかった もの（1人 だけ・好みの ちがい）: L1081 turn3 候補2（blank/empty）・おわりの ランタン、L1083 turn1 候補2 の りゆう、L1085 turn5 の「Be kind to strangers」、L1087 turn5 候補2、
L1095 turn3「I'm not sure」、L1097・L1100・L1106 の おわり（ニュートラル）、L1101 turn2「remember」、L1102 turn1 反応2、「さんびき」の よみ、L1100 の「1,100th」（目標）。
「Can you…?」への「Sure!」は チェックで みとめられて いる（"sure" で はじまる こたえ）ので のこした。

english:lint: この ワールドで ふえた warn は L1095 の 目標の 文（23語。目標 そのもの なので のこした）。
