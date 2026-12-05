# FINAL 3 内容レビュー: ワールド4（レッスン 91〜120・小1）

- 日付: 2026-12-06
- やりかた: ワールド1 と おなじ（`docs/final/review/BRIEF.md`。前半 L91〜105・後半 L106〜120 を A 先生／B ESL 専門家／C 声優 の 3人ずつ、べつべつの エージェント 6人）。
  すでに ぜんたいで なおして いる こと（CVC・TPR・ぼく・あら！・あしたは・teacherScript の 漢字と 学年）は レビュアーに つたえた。
- きめかた: 2人 いじょうの 指摘 か 客観的な まちがい。1人だけの 好みは なおさない。
- 指摘 170（欄 139）→ なおした 欄 **49**。指摘の ぜんぶは `findings-04.md`。

## おもな なおし
- **L120 の「3ねんせい はっぴょうかい」「小3」**（3人）: 1年生の 子に まちがい → 「ワールド4 はっぴょうかい」（スライド・場面・トピック・声・teacherScript）。L116 の teacherScript の「小3の まとめ」も。
- **L101**: なぞなぞやまには L91 から いるのに「きょうから なぞなぞやまの たんけん」（3人）→ なぞなぞの どうくつ。はこの なかみを あてる ゲームで「みて！」→「さわって！」（A+B）。
- **L103**: じぶんで おもいうかべた どうぶつを じぶんで きく しじ（A+B）→ おうちの ひとが おもいうかべて、子どもが あてる。
- **L117**: ハートの いしは キコの たからもの なのに ハルが「ぼくの たからもの」（A+B）。
- **L105**: エマせんせいが「wrong answer!」（3人）→「Oops! Try again.」。L100 エマせんせいの「きにいったわ」→「きにいったよ」、ほけんの せんせいを She と きめない（A+B）。
- **L110**: みんなが まねする 文「ぼくは かえる」→「かえるだよ」（A+B）。L93「ropeway」→「cable car」（A+B）。
- **声（L89〜 は まだ 声を つくって いない ので いま なおす のが いちばん やすい）**: 「なぞなぞ山」（なぞなぞさん と よまれる）・「エマ先生」を かなに、
  Dr（Doctor と よまれる）・St（Saint/Street）・Fr などの 文字の かたまりを ことばに かえるか けした（C・客観）。

## なおさなかった おもな もの
- **hotdog**（A+B が「hot dog」に と 指摘）: この レッスンの「2つに わけて よむ ことば（hot-dog）」の 例 なので のこした（hotdog も 辞書に ある かきかた）。
  かえるなら フォニックスの 例ごと（cupcake など）かえる ひつようが ある → BACKLOG。
- C の 声の 1人だけの 指摘（「I see a で」の a、「は」の まえの ピリオド、St-u-ck の ハイフン、26こ・1ぽ の よみ）→ 声を つくる まえに まとめて しらべる（BACKLOG）。
- B: ヒントを ちょうだい／ください の 訳の ちがい（L98〜105）、L96・L97 の「へん」。A: L104 の ブッブー、L105 の Boys and girls。

## なおした 欄（before → after）

| L | 欄 | before | after | 理由 |
|---:|---|---|---|---|
| 91 | `teacherScript` | Hello! ワールド4 なぞなぞ山へ ようこそ！きょうは アルファベットの 大文字。ABCの うたを うたいながら A から M まで みてみよう。「What letter is this?」と きかれたら「It's A.」だよ。 | Hello! ワールド4 なぞなぞやまへ ようこそ！きょうは アルファベットの おおもじ。ABCの うたを うたいながら A から M まで みてみよう。「What letter is this?」と きかれたら「It's A.」だよ。 | 漢字（ワールド3 と おなじ。teacherScript も かなだけ） |
| 91 | `teacher.segments[0].say` | Hello, everyone! Welcome to Riddle Mountain! ワールド4 なぞなぞ山へ ようこそ！ おおきな いしの もんが あるよ。よく みると、もじが ほってある！ | Hello, everyone! Welcome to Riddle Mountain! ワールド4 なぞなぞやまへ ようこそ！ おおきな いしの もんが あるよ。よく みると、もじが ほってある！ | objective(C): 漢字。声で「なぞなぞさん」と よまれる おそれ（字幕は なぞなぞやま） |
| 93 | `teacherScript` | まちには 大文字が いっぱい！STOP、BUS、TAXI… みつけたら「I see a T.」と いってみよう。 | まちには おおもじが いっぱい！STOP、BUS、TAXI… みつけたら「I see a T.」と いってみよう。 | 漢字 |
| 93 | `conversation.rolePlay.turns[3].answers[0].reply.en` | The ropeway station! Let's go! | The cable car station! Let's go! | A+B: ropeway は アメリカ英語では ない（場面と 先生は cable car） |
| 100 | `conversation.lines[3].ja` | まあ、はたと ハート！ありがとう。きにいったわ！ | わあ、はたと ハート！ありがとう。きにいったよ！ | A+B: 「まあ…わ」は ふるい 女ことば。エマせんせいの ふだんの はなしかた（だよ）と ちがう |
| 100 | `teacher.segments[7].subtitleJa` | キコ「エマせんせい！ これ どうぞ。ありがとうカードだよ。」せんせい「まあ、はたと ハート！ ありがとう。きにいったわ！」とっても うれしい！ | キコ「エマせんせい！ これ どうぞ。ありがとうカードだよ。」せんせい「わあ、はたと ハート！ ありがとう。きにいったよ！」とっても うれしい！ | A+B: おなじ |
| 100 | `conversation.rolePlay.turns[1].answers[1].reply.en` | Nice! She helps us a lot! | Nice! The nurse helps us a lot! | A+B: ほけんの せんせいを 女の人と きめつけない（日本語は もともと きめて いない） |
| 101 | `teacherScript` | なぞなぞ山の クイズが はじまるよ！「What's this?」（これ なあに？）と きかれたら「It's a ～.」。わからなければ「I don't know.」で だいじょうぶ。 | なぞなぞやまの クイズが はじまるよ！「What's this?」（これ なあに？）と きかれたら「It's a ～.」。わからなければ「I don't know.」で だいじょうぶ。 | 漢字 |
| 101 | `teacher.segments[0].say` | Hello, everyone! Welcome to Riddle Mountain! きょうから なぞなぞ山の たんけん だよ。くらい どうくつの なかに、ふしぎな はこが ひとつ。なにが はいってるのかな？ ドキドキ するね。 | Hello, everyone! Welcome to the riddle cave! きょうは なぞなぞやまの どうくつを たんけん だよ。くらい どうくつの なかに、ふしぎな はこが ひとつ。なにが はいってるのかな？ ドキドキ するね。 | objective(A+B+C): なぞなぞやまには L91 から いる（「きょうから」は まちがい）。漢字 山 |
| 101 | `teacher.segments[0].subtitleJa` | みんな、こんにちは！ なぞなぞやまへ ようこそ！ くらい どうくつに、ふしぎな はこが ひとつ。なにが はいってるかな？ | みんな、こんにちは！ なぞなぞの どうくつへ ようこそ！ くらい どうくつに、ふしぎな はこが ひとつ。なにが はいってるかな？ | B: 声に あわせる |
| 101 | `teacher.segments[0].subtitleEn` | Hello, everyone! Welcome to Riddle Mountain! | Hello, everyone! Welcome to the riddle cave! | B: 声に あわせる |
| 101 | `conversation.rolePlay.turns[2].partner.en` | Now look! What's this? It's soft and small. | Now touch this! What's this? It's soft and small. | objective(A+B): なかを あてる はこの ゲームで「みて」は なりたたない（soft は さわった ヒント） |
| 101 | `conversation.rolePlay.turns[2].partner.ja` | こんどは みて！ これ なあに？ やわらかくて ちいさいよ。 | こんどは これを さわって！ これ なあに？ やわらかくて ちいさいよ。 | objective(A+B): おなじ |
| 102 | `teacher.segments[10].say` | Sound time! dr は d と r を くっつけて、「ジュル」に ちかい おと。Dr, dr, dr. Like a drum! | Sound time! dr は d と r を くっつけて、「ジュル」に ちかい おと。Drip, drop, drum! Like a drum! | objective(C): Dr は Doctor と よまれる（L89〜 は まだ 声が ない） |
| 103 | `teacher.segments[8].say` | Sound time! fr は「フル」、gr は「グル」。fr は うえの はで したくちびるに かるく さわって、フッ。Fr, fr. Gr, gr. | Sound time! fr は「フル」、gr は「グル」。fr は うえの はで したくちびるに かるく さわって、フッ。Frog, from. Grab, grin. | objective(C): Fr・Gr は 略語として よまれる おそれ |
| 103 | `teacher.segments[16].say` | Your turn! すきな どうぶつを ひとつ おもいうかべて。Is it a... で、おうちの ひとに きいてみよう。 | Your turn! おうちの ひとに、どうぶつを ひとつ おもいうかべて もらってね。Is it a... で きいて、あててみよう。 | objective(A+B): じぶんで おもいうかべた どうぶつを じぶんで きく のは ゲームに ならない |
| 103 | `teacher.segments[16].subtitleJa` | あなたの ばん！ すきな どうぶつを おもいうかべて、Is it a ～? で きいてみよう。 | あなたの ばん！ おうちの ひとが おもいうかべた どうぶつを、Is it a ～? で きいて あててみよう。 | objective(A+B): おなじ |
| 104 | `teacher.segments[5].say` | Look at the shadow. What's this? エマ先生が クイズを だすよ。Is it a train? ハルくん、ざんねん。Good try! It's big. It's on the road. おおきくて、どうろに いるよ。 | Look at the shadow. What's this? エマせんせいが クイズを だすよ。Is it a train? ハルくん、ざんねん。Good try! It's big. It's on the road. おおきくて、どうろに いるよ。 | 漢字（C） |
| 105 | `teacherScript` | ヒントクイズ大会！ボタンを おして こたえよう。「What's this?」「Hint, please.」「Is it a crab?」「That's right!」ぜんぶ つかってね。 | ヒントクイズ たいかい！ボタンを おして こたえよう。「What's this?」「Hint, please.」「Is it a crab?」「That's right!」ぜんぶ つかってね。 | 漢字 |
| 105 | `teacher.segments[0].say` | Boys and girls! Welcome to the big show! きょうは なぞなぞ山の ステージで、ヒントクイズ たいかい！ ライトが キラキラ。みんな、じゅんびは いいかな？ | Boys and girls! Welcome to the big show! きょうは なぞなぞやまの ステージで、ヒントクイズ たいかい！ ライトが キラキラ。みんな、じゅんびは いいかな？ | objective(C): 漢字 山（なぞなぞさん と よまれる おそれ） |
| 105 | `teacher.segments[11].say` | Oops, wrong answer! Try again. ゆびを いっぽん たてて、もう いっかい。Cheer for the winner. りょうてを あげて、おうえん！ | Oops! Try again. ゆびを いっぽん たてて、もう いっかい。Cheer for the winner. りょうてを あげて、おうえん！ | A+B+C: エマせんせいは wrong と いわない |
| 105 | `teacher.segments[11].subtitleEn` | Oops, wrong answer! Try again. Cheer for the winner. | Oops! Try again. Cheer for the winner. | A+B: おなじ |
| 105 | `teacher.segments[11].subtitleJa` | あっ、ちがった！ もう いちど やって。かった ひとを おうえん しよう！ | あっ、おしい！ もう いちど やって。かった ひとを おうえん しよう！ | B: おなじ |
| 106 | `teacher.segments[6].say` | Let's read a picture book. Turn the page. エマ先生が よみはじめるよ。Rustle, rustle... Who are you? くさむらで ガサガサ。リコちゃんが きいたよ。 | Let's read a picture book. Turn the page. エマせんせいが よみはじめるよ。Rustle, rustle... Who are you? くさむらで ガサガサ。リコちゃんが きいたよ。 | A+B+C: 漢字 |
| 107 | `teacher.segments[7].say` | Squeak! Are you a mouse, Birimo? Yes, I am! Squeak, squeak! ビリモは ねずみ。さいごに エマ先生。Are you a cat, Haru? Yes, I am. Meow! | Squeak! Are you a mouse, Birimo? Yes, I am! Squeak, squeak! ビリモは ねずみ。さいごに エマせんせい。Are you a cat, Haru? Yes, I am. Meow! | B+C: 漢字 |
| 108 | `teacher.segments[0].say` | Quack, quack! Guess who! ふふ、エマ先生 だよ。きょうは カーテンの うしろから、どうぶつの なきごえクイズ！ だれの こえか、よーく きいてね。 | Quack, quack! Guess who! ふふ、エマせんせい だよ。きょうは カーテンの うしろから、どうぶつの なきごえクイズ！ だれの こえか、よーく きいてね。 | B+C: 漢字 |
| 109 | `teacher.segments[0].say` | Story time! Come and sit with me, everyone. きょうは エマ先生の よみきかせ。おはなしは、ちいさな ねずみの もりの たび。さあ、はじまり はじまり。 | Story time! Come and sit with me, everyone. きょうは エマせんせいの よみきかせ。おはなしは、ちいさな ねずみの もりの たび。さあ、はじまり はじまり。 | B+C: 漢字 |
| 109 | `teacher.segments[9].say` | Sound time! きょうは 3つの おとの ブレンドに チャレンジ。s-t-r で str、s-p-r で spr、s-c-r で scr。Str, spr, scr. | Sound time! きょうは 3つの おとの ブレンドに チャレンジ。s と t と r、s と p と r、s と c と r を くっつけるよ。 | objective(C): str などが 略語（street）や 文字の 名前で よまれる。つぎの セグメントで ことばを いう |
| 110 | `teacher.segments[7].say` | Let's go together! The end! ビリモが さいごの セリフ。Wonderful play! Take a bow. エマ先生も おおきな はくしゅ！ | Let's go together! The end! ビリモが さいごの セリフ。Wonderful play! Take a bow. エマせんせいも おおきな はくしゅ！ | B+C: 漢字 |
| 110 | `teacher.segments[9].say` | Sound time! ワールド4の ブレンドを まぜて よむよ。st, sw, cl, fr, tw, str. 2つ、3つの おとを くっつけてね。 | Sound time! ワールド4の ブレンドを まぜて よむよ。2つ、3つの おとを くっつけてね。 | objective(C): st・str は Saint・street と よまれる。字幕に のこる |
| 110 | `school.expressions[0].ja` | こんにちは！ぼくは かえる。 | こんにちは！かえるだよ。 | A+B: みんなが まねする 文を おとこのこ だけの「ぼく」に しない（かいわ・ロールプレイは かえるだよ） |
| 110 | `teacher.segments[14].subtitleJa` | まねして いってね。「こんにちは！ ぼくは かえる。」 | まねして いってね。「こんにちは！ かえるだよ。」 | A+B: おなじ |
| 111 | `teacher.segments[0].say` | Hello, everyone! Welcome to the Riddle Mountain Zoo! みんな、こんにちは！ きょうは なぞなぞ山どうぶつえんを キコちゃんたちと おさんぽ するよ。どんな どうぶつに あえるかな？ | Hello, everyone! Welcome to the Riddle Mountain Zoo! みんな、こんにちは！ きょうは なぞなぞやまどうぶつえんを キコちゃんたちと おさんぽ するよ。どんな どうぶつに あえるかな？ | objective(A+B+C): 漢字 山（なぞなぞさん と よまれる おそれ） |
| 111 | `teacher.segments[8].say` | Sound time! s の ブレンドの ふりかえり だよ。s と つぎの おとを ぴったり くっつけて よもう。St, sn, sw, sk. | Sound time! s の ブレンドの ふりかえり だよ。s と つぎの おとを ぴったり くっつけて よもう。 | objective(C): St は Saint・Street と よまれる。つぎの セグメントで ことばを いう |
| 113 | `teacher.segments[8].say` | Sound time! r の ブレンドの ふりかえり。くちびるを まるく して、したは どこにも つけないで r。Cr, dr, tr, fr. | Sound time! r の ブレンドの ふりかえり。くちびるを まるく して、したは どこにも つけないで r。 | objective(C): Dr は Doctor と よまれる |
| 114 | `teacher.segments[8].say` | Sound time! いろいろな ブレンドを しわけよう。さいしょの 2つの おとを くっつけるよ。St, bl, tr, tw. | Sound time! いろいろな ブレンドを しわけよう。さいしょの 2つの おとを くっつけるよ。 | objective(C): St は Saint・Street と よまれる |
| 116 | `teacherScript` | 小3の まとめが はじまるよ。さいごは はっぴょうかい！まずは じこしょうかいポスター。「I'm ～. I like ～. I can ～.」を かこう。 | ワールド4の まとめが はじまるよ。さいごは はっぴょうかい！まずは じこしょうかいポスター。「I'm ～. I like ～. I can ～.」を かこう。 | objective: 1年生の 子に「小3」と いわない |
| 117 | `conversation.rolePlay.turns[1].partner.en` | Look! Here's my other treasure. What's this? | Look! Here's Kiko's treasure. What's this? | objective(A+B): ハートの いしは キコの たからもの（かいわ・クイズ） |
| 117 | `conversation.rolePlay.turns[1].partner.ja` | みて！ ぼくの もう ひとつの たからもの。これ なあに？ | みて！ キコの たからもの。これ なあに？ | objective(A+B): おなじ |
| 119 | `teacher.segments[19].subtitleJa` | いい しつもん！ しつもんも こたえも できたね。このあと ハルくんと おはなし してみてね。バイバイ！ | いい しつもん！ しつもんも こたえも できたね。このあと ハルくんの はっぴょうを きいて、しつもん してみてね。バイバイ！ | objective(B): 先生の 声と ちがう |
| 120 | `teacherScript` | Congratulations! ワールド4 さいごの レッスン！まずは スピード TPR。そのあと 小3の はっぴょうかい。じこしょうかいと すきなものを いって、なぞなぞも だそう！あしたは ボスせんだよ。 | Congratulations! ワールド4 さいごの レッスン！まずは スピード チャレンジ。そのあと はっぴょうかい。じこしょうかいと すきなものを いって、なぞなぞも だそう！あしたは ボスせんだよ。 | objective: 小3・TPR |
| 120 | `teacherScript` | Congratulations! ワールド4 さいごの レッスン！まずは スピード チャレンジ。そのあと はっぴょうかい。じこしょうかいと すきなものを いって、なぞなぞも だそう！あしたは ボスせんだよ。 | Congratulations! ワールド4 さいごの レッスン！まずは スピード チャレンジ。そのあと はっぴょうかい。じこしょうかいと すきなものを いって、なぞなぞも だそう！つぎは ボスせんだよ。 | あした とは かぎらない |
| 120 | `teacher.segments[0].say` | Welcome to the presentation! We made it to the top of Riddle Mountain! なぞなぞ山の ちょうじょうに ついたよ。きょうは ワールド4の そうふくしゅう、小3 はっぴょうかい！ | Welcome to the presentation! We made it to the top of Riddle Mountain! なぞなぞやまの ちょうじょうに ついたよ。きょうは ワールド4の そうふくしゅう、はっぴょうかい！ | objective(A+B+C): 1年生に「小3」と いわない。漢字 |
| 120 | `teacher.segments[0].slide.title` | 3ねんせい はっぴょうかい | ワールド4 はっぴょうかい | objective(A+B): 1年生の 子に「3ねんせい」 |
| 120 | `conversation.sceneJa` | なぞなぞやまの ちょうじょうで 3ねんせい はっぴょうかい | なぞなぞやまの ちょうじょうで はっぴょうかい | objective(A+B): おなじ |
| 120 | `conversation.scene` | The Grade 3 presentation at the top of Riddle Mountain | The World 4 presentation at the top of Riddle Mountain | objective(B): おなじ |
| 120 | `school.topic` | まとめ：3ねんせい はっぴょうかい（ワールド4 ぜんぶ） | まとめ：はっぴょうかい（ワールド4 ぜんぶ） | objective(B): おなじ |
| 120 | `teacher.segments[8].say` | Sound time! ワールド4の おとの そうまとめ。さいしょの ブレンド、st, cl, fr, tw. Stop. Clap. Frog. Twin. | Sound time! ワールド4の おとの そうまとめ。さいしょの ブレンドから。Stop. Clap. Frog. Twin. | objective(C): st などが 略語で よまれる |
| 120 | `recap.highlightsJa[0]` | スピード TPR で ワールド4の めいれいを ふくしゅう | スピード チャレンジで ワールド4の めいれいを ふくしゅう | TPR |
