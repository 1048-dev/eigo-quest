# FINAL 3 内容レビュー: ワールド5（レッスン 121〜150・小1）

- 日付: 2026-12-06
- やりかた: ワールド1〜4 と おなじ（`docs/final/review/BRIEF.md`。前半 L121〜135・後半 L136〜150 を A 先生／B ESL 専門家／C 声優 の 3人ずつ、べつべつの エージェント 6人）。
- きめかた: 2人 いじょうの 指摘 か 客観的な まちがい。1人だけの 好みは なおさない。
- 指摘 169（欄 133・2人 いじょう 36・客観 35）→ なおした 欄 **95**（漢字・ジャーゴンの 見なおしを ふくむ）。指摘の ぜんぶは `findings-05.md`。
- コードの なおし: `letterTip` が「c と k は …」の コツを k にも つかう（L141 kitten の 解説が ピクニックの コツに なって いた）。

## おもな なおし
- **L131**: L121 から じかんの とうに いるのに「とうちゃく！」「Welcome to」（A+B）→ Welcome back／おかえり。
- **L134**: リコの ピアノは きんようび（L133・L135）なのに「げつようびは ピアノ」（A+B）→ げつようびは すいえい。
- **L134・L135**: さいごの「See you on Sunday!」「See you next week!」（A+B）→ See you next time!／また こんどね！
- **L137**: とけいの かねの「チン！」（でんしレンジの おと。A+B）→ ディン！（かいわと そろえる）。
- **L137・L139**: 「みじかい ことばは もじを ふやして ing」は jump・camp と むじゅん（B・客観）→ 「run や sit は」。
- **L138**: ダイグラフ（A+B）→「おわりに もじが 2つ ある ことば」。testPoints の「かいたり」→「きいたり」（1年生は かかない）。
- **L123**: breakfast の え 🍳 が egg 🥚 の 問題と まぎらわしい（A+B）→ いみを えらぶ 問題に（abstract）。「What's for breakfast? ― I like toast.」の 問いと こたえの ずれ（A）→ じぶんの ばんは What do you like for breakfast?
- **L121**: じぶんの ばんで「What time is it now?」（じこくは まだ）→ Is it morning, afternoon, or night?（A+B）。
- **L122**: ケニアの Jambo を「ぞうさんの なまえ みたいで おもしろい」（A+B）→ げんきな ひびきの あいさつ。
- **L125・L130・L147・L150 testPoints の「ごまつブレンド」**（A+B）→ おわりの ブレンド。L124・L125 の「よい いちにちを」→ いい 1にちを、L125「Who are you?」→ What's your name?、L130・L135「けいかくを たてよう」→ よていを きめよう、L133「かっこいい」→ いいね、L140「3じ でも」→ とうきょうは おひる でも、L144「いくつ かいた？」→ いくつ ある？
- **漢字・ジャーゴン**: teacherScript の 塔・大きな・日本・英語・1日、声の エマ先生・大きな・大もじ・母音、ぼいん（L142・L146）、スピード TPR（L150）。
- **声（L89〜 は まだ 声が ない）**: st・nd・mp・ft・Dr・Mp など 文字の かたまり（Saint／feet／Doctor と よまれる）を けすか ことばに、「St, a, mp」の ように コンマで きった 1文字（a・i・u は 文字の なまえで よまれる）を 字幕と おなじ St-a-mp に（C・客観）。L132 の「＋」も ことばに。

## なおさなかった おもな もの
- **L125 の 学習項目「What's for breakfast? ― I like rice.」**（A・客観）: 問いと こたえが ずれて いるが、学習項目の 英文を かえると 問題・記録に ひびく → BACKLOG（ワールドの まとめを なおす ときに いっしょに）。
- **じこく**（B: 1年生の ことばでは ない。W5 後半に 40か所 くらい）→ まとめて かえるか BACKLOG。
- C の 声の 1人だけの 指摘（ハイフンで きった ことば re-st・ne-st、ピリオドの あとの は／と／で、1しゅうかん・7にち の よみ、Tues-day・Sat-ur-day）→ 声を つくる まえに まとめて しらべる（BACKLOG）。
- B: トランプ／カードで あそぼう の 訳の ちがい、きいろい／きいろの マーカー、ふん→〜ふん、はな→おはな、かね→ベル。A: 1ターンめの「Now you ask me!」。

## なおした 欄（before → after）

| L | 欄 | before | after | 理由 |
|---:|---|---|---|---|
| 121 | `teacherScript` | ワールド5「じかんの塔」へ ようこそ！きょうは じかんの あいさつ。あさは Good morning. ごごは Good afternoon. ねる まえは Good night. とうの 大きな とけいと いっしょに いってみよう。 | ワールド5「じかんの とう」へ ようこそ！きょうは じかんの あいさつ。あさは Good morning. ごごは Good afternoon. ねる まえは Good night. とうの 大きな とけいと いっしょに いってみよう。 | 漢字（teacherScript も かなだけ） |
| 121 | `teacherScript` | ワールド5「じかんの とう」へ ようこそ！きょうは じかんの あいさつ。あさは Good morning. ごごは Good afternoon. ねる まえは Good night. とうの 大きな とけいと いっしょに いってみよう。 | ワールド5「じかんの とう」へ ようこそ！きょうは じかんの あいさつ。あさは Good morning. ごごは Good afternoon. ねる まえは Good night. とうの おおきな とけいと いっしょに いってみよう。 | 漢字 |
| 121 | `teacher.segments[17].say` | Your turn. What time is it now? いまの じかんに あう あいさつを えらんで、げんきに いってね。 | Your turn. Is it morning, afternoon, or night? いまの じかんに あう あいさつを えらんで、げんきに いってね。 | A+B: What time is it? は じこくを きく 文（まだ ならって いない）。こたえは あいさつ |
| 121 | `teacher.segments[17].subtitleEn` | Your turn. What time is it now? | Your turn. Is it morning, afternoon, or night? | A+B: おなじ |
| 121 | `teacher.segments[17].subtitleJa` | あなたの ばん。いま なんじ？ いまの じかんに あう あいさつを いってね。 | あなたの ばん。いまは あさ？ ごご？ よる？ いまの じかんに あう あいさつを いってね。 | A+B: おなじ |
| 121 | `teacher.segments[9].say` | Sound time! S and t. St, st. ことばの おわりの s と t を くっつけて st。トの あとに オを いれないで、いきだけで おわろう。 | Sound time! S and t. ことばの おわりの s と t を くっつけるよ。トの あとに オを いれないで、いきだけで おわろう。 | objective(C): St は Saint・Street と よまれる（ワールド4 と おなじ。L89〜 は まだ 声が ない） |
| 121 | `teacher.segments[10].say` | Listen. Nest. Best. Fast. List. ne-st、be-st。You're the best! これは ビリモの くちぐせ だよ。Your turn! | Listen. Nest. Best. Fast. List. You're the best! これは ビリモの くちぐせ だよ。Your turn! | objective(C): st の かたまり。ことばは すぐ まえで いう |
| 122 | `teacher.segments[6].say` | Birimo spins the globe. Let's spin the globe! Stop! Kenya! In Kenya, people say Jambo. It's hello! ケニアの こんにちは は ジャンボ。おおきな ぞうさんの なまえ みたいで おもしろいね。 | Birimo spins the globe. Let's spin the globe! Stop! Kenya! In Kenya, people say Jambo. It's hello! ケニアの こんにちは は ジャンボ。げんきな ひびきの あいさつ だね。 | A+B: ほかの くにの ことばを「ぞうの なまえ みたいで おもしろい」と いわない |
| 122 | `teacher.segments[10].say` | Sound time! N and d. Nd, nd. おわりの n と d を くっつけて nd。ハンドの ドは、ちいさく みじかく いおう。 | Sound time! N and d. おわりの n と d を くっつけるよ。ハンドの ドは、ちいさく みじかく いおう。 | objective(C): Nd は 文字の なまえ・2nd の nd と よまれる |
| 123 | `teacherScript` | せかいの あさごはんを のぞいて みよう。イギリスは トースト、日本は ごはんと みそしる、メキシコは トルティーヤ。「What's for breakfast?」「I like toast.」と いってみよう。 | せかいの あさごはんを のぞいて みよう。イギリスは トースト、にほんは ごはんと みそしる、メキシコは トルティーヤ。「What's for breakfast?」「I like toast.」と いってみよう。 | 漢字 |
| 123 | `vocab[0].abstract` | null | true | objective(A+B): breakfast の え 🍳 が egg 🥚 と まぎらわしい（目玉やきも egg と おしえて いる）→ いみを えらぶ 問題に |
| 123 | `teacher.segments[9].say` | Sound time! M and p. Mp, mp. くちを とじて ンー、そのまま ぱっと p。くちびるが ポンって ひらくよ。 | Sound time! M and p. くちを とじて ンー、そのまま ぱっと p。くちびるが ポンって ひらくよ。 | objective(C): Mp は M.P. と よまれる |
| 123 | `teacher.segments[17].say` | Your turn. What's for breakfast? あなたの すきな あさごはんを I like の あとに いれて、please も つけて みよう。 | Your turn. What do you like for breakfast? あなたの すきな あさごはんを I like の あとに いれて、please も つけて みよう。 | objective(A): すきな ものを きく 問い（ロールプレイも What do you like for breakfast?） |
| 123 | `teacher.segments[17].subtitleEn` | Your turn. What's for breakfast? I like ～. ～, please. | Your turn. What do you like for breakfast? I like ～. ～, please. | objective(A): おなじ |
| 123 | `recap.highlightsJa[1]` | What's for breakfast? ― I like toast. と いえたよ | What's for breakfast? と きいて、I like toast. と いえたよ | objective(A): 問いと こたえの くみあわせに しない |
| 124 | `teacherScript` | わかれの あいさつも せかいで ちがうよ。スペインでは Adios、イタリアでは Ciao。英語では See you later. や Have a nice day! きょうは とうの もんで みんなを みおくろう。 | わかれの あいさつも せかいで ちがうよ。スペインでは Adios、イタリアでは Ciao。えいごでは See you later. や Have a nice day! きょうは とうの もんで みんなを みおくろう。 | 漢字 |
| 124 | `conversation.rolePlay.turns[2].answers[0].ja` | よい いちにちを！ | いい 1にちを！ | A+B: この レッスンの 訳に あわせる |
| 124 | `conversation.rolePlay.turns[3].answers[0].ja` | さようなら！ よい いちにちを！ | さようなら！ いい 1にちを！ | A+B: おなじ |
| 124 | `teacher.segments[9].say` | Sound check! st, nd, mp. おわりの ふたつの おとを ききくらべよう。Must. Land. Pump. Vest. | Sound check! おわりの ふたつの おとを ききくらべよう。Must. Land. Pump. Vest. | objective(C): st の かたまり |
| 124 | `teacher.segments[20].say` | You said See you later and Have a nice day! You know Adios, too. st、nd、mp の ききくらべも ばっちり。このあと ビリモと おはなし してみてね。See you later! | You said See you later and Have a nice day! You know Adios, too. おわりの おとの ききくらべも ばっちり。このあと ビリモと おはなし してみてね。See you later! | objective(C): st の かたまり |
| 125 | `school.testPoints[1]` | ごまつブレンド st nd mp を よめる | おわりの ブレンド st nd mp を よめる | A+B: ごまつ（語末）は 1年生に よめない ことば |
| 125 | `conversation.rolePlay.turns[1].partner.en` | I'm Riko. Who are you? | I'm Riko. What's your name? | A+B: Who are you? は つめたく きこえる |
| 125 | `conversation.rolePlay.turns[1].partner.ja` | わたしは リコ。あなたは だれ？ | わたしは リコ。あなたの なまえは？ | A+B: おなじ |
| 125 | `conversation.rolePlay.turns[3].answers[0].reply.ja` | またね！ よい いちにちを！ | またね！ いい 1にちを！ | A+B: 訳を そろえる |
| 125 | `teacher.segments[8].say` | Sound review! st, nd, mp. Rest. Band. Stamp. Dust. おわりの ふたつの おと、おぼえて いるかな？ | Sound review! Rest. Band. Stamp. Dust. おわりの ふたつの おと、おぼえて いるかな？ | objective(C): st の かたまり |
| 125 | `teacher.segments[19].say` | What a party! You said hello and your name. You told us your favorite breakfast. And you said See you later! st、nd、mp の ふりかえりも ばっちり。このあと リコちゃんと おはなし してみてね。Bye-bye! | What a party! You said hello and your name. You told us your favorite breakfast. And you said See you later! おわりの おとの ふりかえりも ばっちり。このあと リコちゃんと おはなし してみてね。Bye-bye! | objective(C): st の かたまり |
| 129 | `teacher.segments[9].say` | Sound check! nt, lk, ft. Went. Print. Left. Milk. おわりの ふたつの おとを、ききくらべて みよう。 | Sound check! Went. Print. Left. Milk. おわりの ふたつの おとを、ききくらべて みよう。 | objective(C): ft は feet と よまれる |
| 129 | `teacher.segments[20].say` | Hot day, swim. Cold day, snowman! You can say It's hot. Let's swim. nt、lk、ft の ききくらべも できたね。このあと ハルくんと おはなし してみてね。See you! | Hot day, swim. Cold day, snowman! You can say It's hot. Let's swim. おわりの おとの ききくらべも できたね。このあと ハルくんと おはなし してみてね。See you! | objective(C): ft は feet と よまれる |
| 128 | `teacher.segments[9].say` | Sound time! F and t. Ft, ft. したの くちびるに うえの はを あてて f、そして t。ふーっと いきを だしてから、とん。 | Sound time! F and t. したの くちびるに うえの はを あてて f、そして t。ふーっと いきを だしてから、とん。 | objective(C): Ft は feet と よまれる |
| 130 | `school.testPoints[1]` | ごまつブレンド nt lk ft を よめる | おわりの ブレンド nt lk ft を よめる | A+B: ごまつ |
| 130 | `conversation.rolePlay.turns[0].partner.ja` | きょうの けいかくを たてよう！ わたしに きいてみて！ | きょうの よていを きめよう！ わたしに きいてみて！ | A+B: plan は この ワールドでは よてい（けいかくを たてる は かたい） |
| 130 | `conversation.rolePlay.closing.ja` | いい けいかく！ はれでも あめでも たのしいね！ | いい よてい！ はれでも あめでも たのしいね！ | B: 上と そろえる |
| 130 | `teacher.segments[5].say` | Let's make a plan for today. How's the weather? It's sunny now. Let's play tag outside! エマ先生が てんきを きいて、ハルくんは はれ だから そとで おにごっこ！ | Let's make a plan for today. How's the weather? It's sunny now. Let's play tag outside! エマせんせいが てんきを きいて、ハルくんは はれ だから そとで おにごっこ！ | 漢字（C） |
| 130 | `teacher.segments[8].say` | Sound review! nt, lk, ft. Sent. Milk. Soft. Plant. おわりの ふたつの おと、まだ おぼえて いるかな？ | Sound review! Sent. Milk. Soft. Plant. おわりの ふたつの おと、まだ おぼえて いるかな？ | objective(C): ft は feet と よまれる |
| 130 | `teacher.segments[19].say` | Fantastic! You asked about the weather. You made a plan with Let's play. nt、lk、ft の ふりかえりも ばっちり。このあと リコちゃんと おはなし してみてね。See you next time! | Fantastic! You asked about the weather. You made a plan with Let's play. おわりの おとの ふりかえりも ばっちり。このあと リコちゃんと おはなし してみてね。See you next time! | objective(C): ft は feet と よまれる |
| 131 | `teacherScript` | じかんの塔には 7つの へやが あるよ。1つずつ ようびの へや！ きょうは Monday、Tuesday、Wednesday、Thursday。「What day is it?」「It's Monday.」 | じかんの とうには 7つの へやが あるよ。1つずつ ようびの へや！ きょうは Monday、Tuesday、Wednesday、Thursday。「What day is it?」「It's Monday.」 | 漢字 |
| 131 | `teacher.segments[0].say` | Good morning, everyone! Welcome to the Tower of Time! じかんの とうに とうちゃく！ This tower has seven rooms. この とうには へやが 7つも あるんだって。なにが あるのかな？ わくわく するね。 | Good morning, everyone! Welcome back to the Tower of Time! きょうも じかんの とうで ぼうけん！ This tower has seven rooms. この とうには へやが 7つも あるんだって。なにが あるのかな？ わくわく するね。 | objective(A+B): L121 から とうに いる（L122 は Welcome back） |
| 131 | `teacher.segments[0].subtitleEn` | Good morning, everyone! Welcome to the Tower of Time! This tower has seven rooms. | Good morning, everyone! Welcome back to the Tower of Time! This tower has seven rooms. | A+B: おなじ |
| 131 | `teacher.segments[0].subtitleJa` | みんな、おはよう！ じかんの とうへ ようこそ！ この とうには へやが 7つ。なにが あるのかな？ | みんな、おはよう！ じかんの とうへ おかえり！ この とうには へやが 7つ。なにが あるのかな？ | A+B: おなじ |
| 132 | `teacher.segments[8].say` | Here's the point. ようびを こたえる ときは It's ＋ ようび。It's Sunday. うれしい ときは、Yay! It's Friday! と げんきに いってみてね。ようびは いつも 大もじで はじまるよ。 | Here's the point. ようびを こたえる ときは It's と ようび。It's Sunday. うれしい ときは、Yay! It's Friday! と げんきに いってみてね。ようびは いつも 大もじで はじまるよ。 | C: ＋ は「プラス」と よまれる（L131 は It's と ようび） |
| 132 | `teacher.segments[8].say` | Here's the point. ようびを こたえる ときは It's と ようび。It's Sunday. うれしい ときは、Yay! It's Friday! と げんきに いってみてね。ようびは いつも 大もじで はじまるよ。 | Here's the point. ようびを こたえる ときは It's と ようび。It's Sunday. うれしい ときは、Yay! It's Friday! と げんきに いってみてね。ようびは いつも おおもじで はじまるよ。 | 漢字（C） |
| 133 | `conversation.rolePlay.turns[2].answers[0].reply.ja` | かっこいい！ げつようびに やろう！ | いいね！ げつようびに やろう！ | objective(A+B): ここの Cool! は「いいね」 |
| 134 | `teacher.segments[0].say` | Hi, everyone! The weekend is coming! もうすぐ しゅうまつ。Look at this big calendar on the tower wall. とうの かべに 大きな カレンダーが あるよ。みんなで あそぶ よていを たてよう！ | Hi, everyone! The weekend is coming! もうすぐ しゅうまつ。Look at this big calendar on the tower wall. とうの かべに おおきな カレンダーが あるよ。みんなで あそぶ よていを たてよう！ | 漢字（C） |
| 134 | `conversation.rolePlay.turns[1].answers[0].reply.en` | Sorry. I have piano on Monday. Sunday is good! | Sorry. I have swimming on Monday. Sunday is good! | objective(A+B): リコの ピアノは きんようび（L133・L135）。げつようびの まま ほかの ようじに |
| 134 | `conversation.rolePlay.turns[1].answers[0].reply.ja` | ごめんね。げつようびは ピアノが あるの。にちようびなら いいよ！ | ごめんね。げつようびは すいえいが あるの。にちようびなら いいよ！ | objective(A+B): おなじ |
| 134 | `teacher.segments[19].say` | Super! You can invite a friend. Let's play on Saturday! You can say, Sorry, too. nests や lamps の s も いえたね。このあと リコちゃんと おはなし してみてね。See you on Sunday! | Super! You can invite a friend. Let's play on Saturday! You can say, Sorry, too. nests や lamps の s も いえたね。このあと リコちゃんと おはなし してみてね。See you next time! | A+B: つぎの レッスンが にちようび とは かぎらない |
| 134 | `teacher.segments[19].subtitleEn` | Super! You can invite a friend. Let's play on Saturday! You can say, Sorry, too. See you on Sunday! | Super! You can invite a friend. Let's play on Saturday! You can say, Sorry, too. See you next time! | A+B: おなじ |
| 134 | `teacher.segments[19].subtitleJa` | すごい！ Let's play on Saturday! で さそえて、Sorry. も いえたね。nests や lamps の s も ばっちり。このあと リコちゃんと おはなし してみてね。にちようびに またね！ | すごい！ Let's play on Saturday! で さそえて、Sorry. も いえたね。nests や lamps の s も ばっちり。このあと リコちゃんと おはなし してみてね。また こんどね！ | A+B: おなじ |
| 135 | `conversation.rolePlay.turns[3].partner.ja` | すいようびは？ けいかくを たてよう！ | すいようびは？ よていを きめよう！ | A+B: plan は よてい |
| 135 | `teacher.segments[19].say` | Amazing work! You made a weekly schedule. You said the day, your favorite day, and a plan. sk、lp、s の おとも ばっちり。このあと キコちゃんと おはなし してみてね。See you next week! | Amazing work! You made a weekly schedule. You said the day, your favorite day, and a plan. sk、lp、s の おとも ばっちり。このあと キコちゃんと おはなし してみてね。See you next time! | A+B: つぎの レッスンが らいしゅう とは かぎらない |
| 135 | `teacher.segments[19].subtitleEn` | Amazing work! You made a weekly schedule. You said the day, your favorite day, and a plan. See you next week! | Amazing work! You made a weekly schedule. You said the day, your favorite day, and a plan. See you next time! | A+B: おなじ |
| 135 | `teacher.segments[19].subtitleJa` | すばらしい！ 1しゅうかんの よていひょうが できたね。ようび・すきな ようび・よていが いえたよ。sk、lp、s の おとも ばっちり。このあと キコちゃんと おはなし してみてね。また らいしゅう！ | すばらしい！ 1しゅうかんの よていひょうが できたね。ようび・すきな ようび・よていが いえたよ。sk、lp、s の おとも ばっちり。このあと キコちゃんと おはなし してみてね。また こんどね！ | A+B: おなじ |
| 136 | `teacherScript` | じかんの塔の てっぺんには 大きな とけい。「What time is it?」「It's seven o'clock.」 ○じ ちょうどは o'clock と いうよ。とけいを みて こたえよう。 | じかんの とうの てっぺんには おおきな とけい。「What time is it?」「It's seven o'clock.」 ○じ ちょうどは o'clock と いうよ。とけいを みて こたえよう。 | 漢字 |
| 136 | `teacher.segments[0].say` | Hello, everyone! We climbed to the top of the tower. とうの てっぺんに ついたよ。Listen! Tick, tock, tick, tock. なんの おとかな？ 大きな とけいが あるね！ | Hello, everyone! We climbed to the top of the tower. とうの てっぺんに ついたよ。Listen! Tick, tock, tick, tock. なんの おとかな？ おおきな とけいが あるね！ | 漢字（C） |
| 137 | `teacherScript` | 1日には いろいろな じかんが あるね。あさごはん、おひるごはん、ばんごはん、おふろ。「It's breakfast time.」のように いうよ。 | 1にちには いろいろな じかんが あるね。あさごはん、おひるごはん、ばんごはん、おふろ。「It's breakfast time.」のように いうよ。 | 漢字 |
| 137 | `conversation.rolePlay.turns[0].partner.ja` | チン！ とけいを みて！ なんじ？ | ディン！ とけいを みて！ なんじ？ | A+B: とけいの かねは この レッスンでは ディン（チン は でんしレンジ） |
| 137 | `conversation.rolePlay.turns[1].partner.ja` | チン！ 12じだよ。おひるごはんの じかん？ おふろの じかん？ | ディン！ 12じだよ。おひるごはんの じかん？ おふろの じかん？ | A+B: おなじ |
| 137 | `conversation.rolePlay.turns[2].partner.ja` | チン！ おひさまが しずんで いくよ。なんじ？ | ディン！ おひさまが しずんで いくよ。なんじ？ | A+B: おなじ |
| 137 | `conversation.rolePlay.turns[3].partner.ja` | チン！ ばんごはんの あとは… バシャッ！ なんの じかん？ | ディン！ ばんごはんの あとは… バシャッ！ なんの じかん？ | A+B: おなじ |
| 137 | `conversation.rolePlay.closing.ja` | チン！ ぜんぶの じかんが わかったね！ | ディン！ ぜんぶの じかんが わかったね！ | A+B: おなじ |
| 137 | `phonics.tipJa` | run → running、sit → sitting。みじかい ことばは おわりの もじを もう1つ ふやして ing！ swi-mm-ing。 | run → running、sit → sitting。run や sit は おわりの もじを もう1つ ふやして ing！ swi-mm-ing。 | objective(B): jump・camp も みじかいが ふやさない（いいすぎ） |
| 137 | `teacher.segments[9].say` | Sound time! ing again. run は running。みじかい ことばは、おわりの もじを もう 1つ ふやして ing だよ。 | Sound time! ing again. run は running。run や sit は、おわりの もじを もう 1つ ふやして ing だよ。 | objective(B): おなじ |
| 137 | `teacher.segments[9].subtitleJa` | おとの じかん！ また ing。みじかい ことばは おわりの もじを 1つ ふやして ing。 | おとの じかん！ また ing。run や sit は おわりの もじを 1つ ふやして ing。 | objective(B): おなじ |
| 139 | `teacher.segments[9].subtitleJa` | おとの じかん！ ing。みじかい ことばは もじを ふやして ing。 | おとの じかん！ ing。run や sit と おなじで、もじを ふやして ing。 | objective(B): おなじ |
| 138 | `teacherScript` | あさ 7じ、めざましが なったら「Wake up! It's seven o'clock.」。よるに なったら「It's bedtime. Good night.」。1日の はじまりと おわりの ことばだよ。 | あさ 7じ、めざましが なったら「Wake up! It's seven o'clock.」。よるに なったら「It's bedtime. Good night.」。1にちの はじまりと おわりの ことばだよ。 | 漢字 |
| 138 | `school.testPoints[0]` | It's ～ o'clock. を かいたり いったり できる | It's ～ o'clock. を きいたり いったり できる | objective(B): 1年生は かく 問題が ない |
| 138 | `phonics.tipJa` | おわりが ブレンドや ダイグラフの ことばにも ing。camp → camping、fish → fishing、drink → drinking。そのまま ing を くっつけよう！ | おわりに もじが 2つ ある ことばにも ing。camp → camping、fish → fishing、drink → drinking。そのまま ing を くっつけよう！ | A+B: ダイグラフ は せんもん ことば |
| 138 | `teacher.segments[9].say` | Sound time! ing again. camp、fish、drink みたいに おわりが ブレンドや ダイグラフの ことばは、そのまま ing を くっつけるよ。 | Sound time! ing again. camp、fish、drink みたいに おわりに もじが 2つ ある ことばは、そのまま ing を くっつけるよ。 | A+B: おなじ |
| 138 | `teacher.segments[9].subtitleJa` | おとの じかん！ おわりが ブレンドや ダイグラフの ことばは、そのまま ing を くっつける。 | おとの じかん！ おわりに もじが 2つ ある ことばは、そのまま ing を くっつける。 | A+B: おなじ |
| 138 | `teacher.segments[8].say` | こんどは よるの ばめん。リコちゃん。Now it's nine o'clock at night. It's bedtime. エマ先生。Brush your teeth. Good night, everyone. よるは It's bedtime. と Good night. で おやすみの あいさつ。 | こんどは よるの ばめん。リコちゃん。Now it's nine o'clock at night. It's bedtime. エマせんせい。Brush your teeth. Good night, everyone. よるは It's bedtime. と Good night. で おやすみの あいさつ。 | 漢字（C） |
| 139 | `phonics.tipJa` | get → getting、dig → digging、shop → shopping。みじかい ことばは もじを ふやして ing。shopping の さいしょの sh も わすれずに！ | get → getting、dig → digging、shop → shopping。おわりの もじを 1つ ふやして ing。shopping の さいしょの sh も わすれずに！ | objective(B): L137 と おなじ いいすぎ |
| 139 | `teacher.segments[9].say` | Sound time! ing. get は getting。みじかい ことばは もじを ふやして ing だったね。 | Sound time! ing. get は getting。run や sit と おなじで、もじを ふやして ing だね。 | objective(B): おなじ |
| 140 | `teacher.segments[7].say` | Birimo says, Right! Next! It's twelve o'clock in Tokyo. Haru says, It's lunchtime in Tokyo! Riko says, And in London, it's three o'clock at night. It's bedtime! 3じ でも、ロンドンは よなか なんだね。 | Birimo says, Right! Next! It's twelve o'clock in Tokyo. Haru says, It's lunchtime in Tokyo! Riko says, And in London, it's three o'clock at night. It's bedtime! とうきょうは おひる でも、ロンドンは よなか なんだね。 | objective(A+B): くらべるのは とうきょうの おひると ロンドンの よる |
| 141 | `teacher.segments[3].say` | Pencil. えんぴつ。pen と pencil、にてるね。おわりの cil まで いおう。Pencil! | Pencil. えんぴつ。pen と pencil、にてるね。おわりの シル まで いおう。Pencil! | objective(C): cil は ことばで ない（C-I-L と よまれる） |
| 142 | `phonics.tipJa` | mag-net、bas-ket、pup-pet、muf-fin。2つに わけると かんたん！ どれも みじかい ぼいんが 2つ。 | mag-net、bas-ket、pup-pet、muf-fin。2つに わけると かんたん！ どれも みじかい おとが 2つ。 | ぼいん は せんもん ことば（ワールド2 と おなじ） |
| 142 | `teacher.segments[10].say` | Pup, pet. Puppet! Muf, fin. Muffin! どれも みじかい 母音が 2つ。Your turn! Magnet, basket, puppet, muffin! | Pup, pet. Puppet! Muf, fin. Muffin! どれも みじかい おとが 2つ。Your turn! Magnet, basket, puppet, muffin! | 漢字・せんもん ことば |
| 142 | `teacher.segments[10].subtitleJa` | pup と pet で puppet。muf と fin で muffin。どれも みじかい ぼいんが 2つ。あなたの ばん！ | pup と pet で puppet。muf と fin で muffin。どれも みじかい おとが 2つ。あなたの ばん！ | ぼいん |
| 143 | `teacher.segments[9].say` | Sound time! Break it into two. Den, tist. Dentist! dentist の おわりには、ならった st が かくれてるね。In, sect. Insect! | Sound time! Break it into two. Den, tist. Dentist! dentist の おわりには、ならった s と t の おとが かくれてるね。In, sect. Insect! | objective(C): st は Street と よまれる |
| 144 | `conversation.rolePlay.turns[2].partner.ja` | かこう！ かぼちゃは いくつ かいた？ | かこう！ かぼちゃは いくつ ある？ | objective(A): 英語は How many ... do you have? |
| 146 | `phonics.tipJa` | はじめも おわりも ブレンド！ st-a-mp、bl-e-nd、cr-u-st、st-a-nd。まんなかの みじかい ぼいんを はさんで よもう。 | はじめも おわりも ブレンド！ st-a-mp、bl-e-nd、cr-u-st、st-a-nd。まんなかの みじかい おとを はさんで よもう。 | ぼいん |
| 146 | `teacher.segments[10].say` | Sound review! はじめも おわりも ブレンド。まんなかの みじかい 母音を はさんで よもう。St, a, mp. Stamp! Bl, e, nd. Blend! | Sound review! はじめも おわりも ブレンド。まんなかの みじかい おとを はさんで よもう。St-a-mp. Stamp! Bl-e-nd. Blend! | 漢字・ぼいん。objective(C): St, や ひとつの a・e は Street・文字の なまえで よまれる（字幕と おなじ かたちに） |
| 146 | `teacher.segments[11].say` | Cr, u, st. Crust! パンの みみ だよ。St, a, nd. Stand! あなたの ばん。Stamp, blend, crust, stand! | Cr-u-st. Crust! パンの みみ だよ。St, a, nd. Stand! あなたの ばん。Stamp, blend, crust, stand! | objective(C): ひとつの u は you と よまれる |
| 146 | `teacher.segments[11].say` | Cr-u-st. Crust! パンの みみ だよ。St, a, nd. Stand! あなたの ばん。Stamp, blend, crust, stand! | Cr-u-st. Crust! パンの みみ だよ。St-a-nd. Stand! あなたの ばん。Stamp, blend, crust, stand! | objective(C): St, は Street |
| 147 | `school.testPoints[1]` | ごまつブレンド nt ft sk を よめる | おわりの ブレンド nt ft sk を よめる | ごまつ（L125・L130 と おなじ） |
| 147 | `teacher.segments[10].say` | Sound review! はじめの ブレンドと おわりの ブレンド、どっちも きこえるかな？ Pr, i, nt. Print! Dr, i, ft. Drift! | Sound review! はじめの ブレンドと おわりの ブレンド、どっちも きこえるかな？ Pr-i-nt. Print! Dr-i-ft. Drift! | objective(C): Dr, は Doctor、ひとつの i は I と よまれる |
| 147 | `teacher.segments[11].say` | Fl, a, sk. Flask! のみものを いれる びん だよ。Pl, a, nt. Plant! あなたの ばん。Print, drift, flask, plant! | Fl-a-sk. Flask! のみものを いれる びん だよ。Pl, a, nt. Plant! あなたの ばん。Print, drift, flask, plant! | objective(C): おなじ |
| 147 | `teacher.segments[11].say` | Fl-a-sk. Flask! のみものを いれる びん だよ。Pl, a, nt. Plant! あなたの ばん。Print, drift, flask, plant! | Fl-a-sk. Flask! のみものを いれる びん だよ。Pl-a-nt. Plant! あなたの ばん。Print, drift, flask, plant! | objective(C): おなじ |
| 147 | `teacher.segments[21].say` | Super! ごごの ようすを えいごで しょうかい できたね。Good afternoon. It's snack time. Let's play soccer! nt、ft、sk の ことばも よめたよ。このあと キコちゃんと おはなし してみてね。Bye-bye! | Super! ごごの ようすを えいごで しょうかい できたね。Good afternoon. It's snack time. Let's play soccer! print、drift、flask の ことばも よめたよ。このあと キコちゃんと おはなし してみてね。Bye-bye! | objective(C): ft は feet と よまれる |
| 149 | `teacher.segments[9].say` | Sound review! おわりの ブレンドを きいてね。Sp, e, nd. Spend! Mi, lk. Milk! He, lp. Help! | Sound review! おわりの ブレンドを きいてね。Sp-e-nd. Spend! Mi-lk. Milk! He-lp. Help! | objective(C): He, は he、Mi, は me と よまれる（字幕と おなじ かたちに） |
| 150 | `teacherScript` | Congratulations! ワールド5 さいごの レッスン！まずは スピード TPR。そのあと「わたしの 1しゅうかん」はっぴょうかい。あいさつ、てんき、ようび、じこく、もちもの、ぜんぶ つかおう！つぎは ボスせんだよ。 | Congratulations! ワールド5 さいごの レッスン！まずは スピード チャレンジ。そのあと「わたしの 1しゅうかん」はっぴょうかい。あいさつ、てんき、ようび、じこく、もちもの、ぜんぶ つかおう！つぎは ボスせんだよ。 | TPR（ワールド4 と おなじ） |
| 150 | `school.testPoints[1]` | ごまつブレンド・s・ing・2つに わけて よむ ことばを よめる | おわりの ブレンド・s・ing・2つに わけて よむ ことばを よめる | ごまつ |
| 150 | `recap.highlightsJa[0]` | スピード TPR で ワールド5の めいれいを ふくしゅう | スピード チャレンジで ワールド5の めいれいを ふくしゅう | TPR |
| 150 | `teacher.segments[12].say` | Speed TPR! まずは ワールド1の めいれいから。おぼえてる？ Look! Stop! Come here! Go! | Speed challenge! まずは ワールド1の めいれいから。おぼえてる？ Look! Stop! Come here! Go! | TPR |
| 150 | `teacher.segments[12].subtitleEn` | Speed TPR! Look! Stop! Come here! Go! | Speed challenge! Look! Stop! Come here! Go! | TPR |
| 150 | `teacher.segments[12].subtitleJa` | スピード TPR！ まずは ワールド1の めいれい。おぼえてる？ みて！ とまって！ きて！ いって！ | スピード チャレンジ！ まずは ワールド1の めいれい。おぼえてる？ みて！ とまって！ きて！ いって！ | TPR |
