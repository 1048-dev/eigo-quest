# FINAL 3 内容レビュー: ワールド1（レッスン 1〜30・小1）

- 日付: 2026-12-06
- やりかた: `docs/final/review/BRIEF.md`（docs/run9/BRIEF.md の 3人レビュー）。`scripts/content-review-dump.ts` で レッスンの 文字の 欄 ぜんぶ ＋ 生成される クイズと 解説 を テキストに し、
  前半（L1〜15）・後半（L16〜30）を それぞれ A=アメリカの 小学校の 先生 / B=こどもの ESL 専門家（日英） / C=先生の 声を よむ 声優 の 3人（べつべつの エージェント・6人）が みた。
  見た もの: 先生の 台本・字幕、かいわ、ロールプレイ、クイズの 解説、まとめ、日本語の 自然さと レベル、まえの レッスンとの つながり、子どもに ふさわしいか。
- きめかた: **2人 いじょうが 指摘** か **客観的な まちがい**（文法・事実・いみの ずれ・ちがう 話し手・漢字 など。わたしが データで たしかめた もの）だけ なおした。1人だけの 好みの 指摘は なおさない。
- 指摘 132（欄 94）→ なおした 欄 **64**（データ）＋ クイズの 作りかた（コード）2つ。指摘の ぜんぶは `findings-01.md`。

## コードの なおし（クイズの 解説・問題）
1. **x の レッスン（L26）の フォニックス問題が x を ためして いなかった**（A+B）: box・fox を「さいしょの おとは どれ？」（こたえ b・f）で きき、解説は「x は おわりで クス」。
   → その回の 文字が ことばの おわりに しか ない ときは「さいごの おとは どれ？」（こたえ x）に した（`src/lib/curriculum/questions.ts`）。
2. **まとめの 回（L5・L15・L20・L25・L30 など）の 解説が ちがう 文字の コツ**（B）: 「bed は b の おとで はじまるよ。r h b f を つかって よもう。h-a-t → hat！」
   → その 文字を ならった まえの 回の コツ（「b は p と おなじ くちで、こえを だして ブッ」）を つける（`letterTip`）。

## 声（ElevenLabs）に ついて
- L1〜88 の 先生の 声は もう つくって ある。`say` を かえた セグメントは つぎの `npm run tts:generate`（2027-01 の クォータ）まで ブラウザの 声に なる。
  なので `say` は 2人 いじょう か 客観的な まちがい の とき だけ かえ、1人の 好み（間・ことばえらび）は かえなかった。ワールド1 で `say` を かえた セグメント: 21（うち いまの 声が つかえなく なった もの 17。ワールド1〜3 ぜんぶで 29／3815。2027-01 の `npm run tts:generate` で つくりなおす）。
- 発音記号（/æ/ /ɪ/ /ɒ/ /ʌ/）は そのまま 声の 文に 入る（声優 C の 指摘・`cleanForSpeech` で たしかめた）。
  文字の 名前に なって まちがいに なる **L27 の /j/（y の 回で「ジェイ」）と L22 の /dʒ/** だけ かなの おと（ィヤ・ヂュ）に した。
  /æ/ などは ElevenLabs が どう よんだか きいて たしかめられない ので のこした（つぎに 声を つくりなおす ときの こうほ。BACKLOG）。

## なおさなかった おもな もの（1人だけ・好み・声の つくりなおしが いる）
- C: L5・L15 の「s, a, t」「c, u, p」（文字の 名前で よまれる。つなげる れんしゅうとしては おとが よい）→ 声を つくりなおす ときに まとめて（BACKLOG）。
- C: 数字＋かぞえかた（1ぽん・6ぽん）の よみ。L28 の z の「ブーン」。L18 の「NA を つよく」。
- A: L30 の 先生の 声の「スピード TPR」（字幕・まとめは スピード チャレンジ に なおした）。
- B: L19 の「うわの は」（ただしい 日本語）。L25 の「はれです」。L22 の「はいて」の せつめい。

## なおした 欄（before → after）

| L | 欄 | before | after | 理由 |
|---:|---|---|---|---|
| 3 | `teacher.segments[0].say` | Good morning! おはよう、みんな。きのうは Goodbye. を ならったね。きょうは あった ときに「げんき？」と きく ことばを れんしゅう するよ。 | Good morning! おはよう、みんな。まえの レッスンでは Goodbye. を ならったね。きょうは あった ときに「げんき？」と きく ことばを れんしゅう するよ。 | A+B: まえの レッスンが きのう とは かぎらない |
| 3 | `teacher.segments[0].subtitleJa` | おはよう！ きのうは「さようなら」を ならったね。きょうは「げんき？」の ききかただよ。 | おはよう！ まえは「さようなら」を ならったね。きょうは「げんき？」の ききかただよ。 | A+B: おなじ |
| 5 | `teacher.segments[6].say` | さいごは See you, Riko! Bye-bye! で おわかれ。あいさつ、なまえ、きもち、おわかれ。ぜんぶ つながると、ちゃんとした かいわに なるね。Hello. I'm Kiko. I'm happy. | さいごは See you, Riko! Bye-bye! で おわかれ。あいさつ、なまえ、きもち、おわかれ。ぜんぶ つながると、ちゃんとした かいわに なるね。キコちゃんなら、こう いうよ。Hello. I'm Kiko. I'm happy. | A+B+C: だれの セリフか わからず、エマが「I'm Kiko」と いう ように きこえる |
| 5 | `teacher.segments[9].say` | もう ひとつ。t-i-p は tip。そして s-a-t は sat。おとを かえると、ちがう ことばに なるんだね。おもしろい！ | もう ひとつ。t-i-p は tip。そして t-a-p は tap。まんなかの おとを かえると、ちがう ことばに なるんだね。おもしろい！ | objective(A+B): tip と sat は おとが ぜんぶ ちがい「おとを かえると ちがう ことば」の れいに ならない |
| 5 | `teacher.segments[9].subtitleEn` | tip, sat | tip, tap | objective: say に あわせる |
| 5 | `teacher.segments[9].slide.items[1]` | sat | tap | objective: say に あわせる |
| 5 | `recap.highlightsJa[2]` | あしたは まとめテスト。がんばろう！ | つぎは まとめテスト。がんばろう！ | A+B: テストは この レッスンの すぐ あと（あした とは かぎらない） |
| 8 | `conversation.rolePlay.turns[2].answers[1].reply.en` | Right! One funny nose! | Right! One cute nose! | A+B: 子どもの はなを funny と いうと からかいに きこえる |
| 8 | `conversation.rolePlay.turns[2].answers[1].reply.ja` | そうだね！ おもしろい はなが 1つ！ | そうだね！ かわいい はなが 1つ！ | A+B: おなじ |
| 11 | `phonics.sounds[0]` | /ɒ/ | /ɑ/ | objective(A+B): /ɒ/ は イギリスの o。アメリカ英語は /ɑ/（コツの「アに ちかい」とも あう） |
| 11 | `teacher.segments[8].subtitleEn` | /ɒ/ /ɒ/ on, off | /ɑ/ /ɑ/ on, off | objective: アメリカ英語の 記号に |
| 12 | `teacher.segments[8].say` | k の ことばも いってみよう。kite, key. kite は「たこ」、key は「かぎ」。こえを ださずに、いきだけで「クッ」だよ。 | k の ことばも いってみよう。kite, key. kite は そらに あげる「たこ」、key は「かぎ」。こえを ださずに、いきだけで「クッ」だよ。 | A+B: L11 で octopus も「たこ」。かなだけでは わからない |
| 12 | `teacher.segments[8].subtitleJa` | kite（たこ）、key（かぎ）。いきだけで「クッ」。 | kite（そらに あげる たこ）、key（かぎ）。いきだけで「クッ」。 | A+B: おなじ |
| 12 | `conversation.rolePlay.turns[1].answers[0].ja` | これは じぶんの はな。 | これは わたしの はな。 | A+B: 子どもは「じぶんの はな」と いわない（表現の 訳は わたしの） |
| 12 | `conversation.rolePlay.turns[1].answers[1].ja` | これは じぶんの くち。 | これは わたしの くち。 | A+B: おなじ |
| 12 | `conversation.rolePlay.turns[1].answers[2].ja` | これは じぶんの 〇〇。 | これは わたしの 〇〇。 | A+B: おなじ |
| 13 | `conversation.rolePlay.turns[0].answers[1].reply.en` | No, it's a pencil! Look! | Oh, it's a pencil! Look! | A+B: 見えない ものの あてっこに「No」は きつい |
| 13 | `conversation.rolePlay.turns[0].answers[1].reply.ja` | ざんねん、えんぴつ だよ！ ほら！ | あっ、えんぴつ だよ！ ほら！ | A+B: 英語に あわせる |
| 13 | `conversation.rolePlay.turns[1].answers[1].reply.en` | No, it's a book! Look! | Oh, it's a book! Look! | A+B: おなじ |
| 13 | `conversation.rolePlay.turns[1].answers[1].reply.ja` | ざんねん、ほん だよ！ ほら！ | あっ、ほん だよ！ ほら！ | A+B: おなじ |
| 15 | `conversation.rolePlay.turns[0].answers[0].ja` | じぶんの ばん！ | わたしの ばん！ | A+B: My turn! の 訳は ほかで「わたしの ばん」 |
| 15 | `conversation.rolePlay.turns[0].partner.ja` | 「エマが いいました」ゲームを しよう！ だれから？ | 「エマせんせいが いいました」ゲームを しよう！ だれから？ | A+B: ゲームの なまえを レッスンの ほかの ところと おなじに（せんせいを よびすて しない） |
| 15 | `conversation.rolePlay.turns[1].answers[0].ja` | エマが いいました、あたまを さわって！ | エマせんせいが いいました、あたまを さわって！ | A+B: おなじ |
| 15 | `conversation.rolePlay.turns[1].answers[1].ja` | エマが いいました、ほんを ひらいて！ | エマせんせいが いいました、ほんを ひらいて！ | A+B: おなじ |
| 15 | `conversation.rolePlay.turns[2].answers[0].reply.ja` | あーん！ あっ！「エマが いいました」って いってない！ | あーん！ あっ！「エマせんせいが いいました」って いってない！ | A+B: おなじ |
| 15 | `teacher.segments[11].subtitleJa` | ほんを とじて。すわって。はなを さわって…は Emma says なし！ | Emma says ほんを とじて。Emma says すわって。はなを さわって…は Emma says なし！ | objective(B): 字幕で はじめの 2つの Emma says が ぬけて いて、ゲームの いみが かわる |
| 17 | `teacher.segments[6].say` | It's a lion. は「ライオンだよ」。elephant の ように ア、エ、イ、オ、ウ の おとで はじまる ときは an に なって It's an elephant. It's big! は「おおきい！」、It's small. は「ちいさい」。おおきい ときは りょうてを ひろげて、ちいさい ときは ゆびで ちょっぴり。からだも つかうと たのしいよ。 | It's a lion. は「ライオンだよ」。elephant の ように ア・イ・ウ・エ・オ に にた おとで はじまる ときは an に なるよ。It's an elephant. そして It's big! は「おおきい！」、It's small. は「ちいさい」。おおきい ときは りょうてを ひろげて、ちいさい ときは ゆびで ちょっぴり。からだも つかうと たのしいよ。 | B+C: ア、エ、イ、オ、ウ は ならびが へん。れいの まえで くぎらないと It's an elephant. It's big! が 1つの れいに きこえる |
| 18 | `conversation.lines[3].ja` | ううん。いちごが すき。 | ううん、すきじゃない。いちごが すき。 | objective(B): No, I don't. の 訳が ない（表現・字幕は「ううん、すきじゃない」） |
| 20 | `teacher.segments[0].say` | Hello, everyone! What a nice day! きょうは まとめの レッスン。おべんとうを もって、こうえんへ ピクニックに いこう！ワールドの まとめの ひだから、これまでの ちからを ぜんぶ だしてみよう。 | Hello, everyone! What a nice day! きょうは まとめの レッスン。おべんとうを もって、こうえんへ ピクニックに いこう！まとめの ひだから、これまでの ちからを ぜんぶ だしてみよう。 | objective(A): L20 は ワールドの とちゅうの まとめ（ワールド1 の まとめは L30） |
| 20 | `teacher.segments[17].say` | きょうは ピクニックで I like や Do you like を つかって、Thank you. も いえたね。hat や bed も よめた。ワールドの まとめ、だいせいこう！ このあと ビリモが サンドイッチを もって まってるよ。いっしょに ピクニックを してみてね。ここまで つづけた じぶんを、いっぱい ほめて あげてね。See you! | きょうは ピクニックで I like や Do you like を つかって、Thank you. も いえたね。hat や bed も よめた。まとめの レッスン、だいせいこう！ このあと ビリモが サンドイッチを もって まってるよ。いっしょに ピクニックを してみてね。ここまで つづけた じぶんを、いっぱい ほめて あげてね。See you! | objective(A): おなじ |
| 20 | `school.grammar` | I like ～. / Do you like ～? / ～, please. | I like ～. / Do you like ～? / Thank you. | objective(B+C): please は この レッスンで れんしゅう しない。先生の 声は Thank you. |
| 20 | `teacher.segments[1].subtitleJa` | きょうの ゴール：I like ～. / Do you like ～? / ～, please. を ピクニックで つかう。 | きょうの ゴール：I like ～. / Do you like ～? / Thank you. を ピクニックで つかう。 | objective(B+C): 先生の 声（Thank you.）と ちがう |
| 20 | `teacher.segments[1].subtitleEn` | Today's goal: I like ～. / Do you like ～? / ～, please. | Today's goal: I like ～. / Do you like ～? / Thank you. | objective(B+C): おなじ |
| 20 | `teacher.segments[1].slide.items[0]` | I like ～. / Do you like ～? / ～, please. | I like ～. / Do you like ～? / Thank you. | objective: おなじ |
| 22 | `teacher.segments[7].say` | おとの じかん。きょうは j。くちびるを すこし まえに だして「ヂュ」。/dʒ/, /dʒ/, jam, jet. jam は「ジャム」、jet は「ジェットき」。 | おとの じかん。きょうは j。くちびるを すこし まえに だして「ヂュ」。ヂュ、ヂュ、jam, jet. jam は「ジャム」、jet は「ジェットき」。 | objective(C): 記号 dʒ が そのまま 声に なる（ʒ は よめない）。コツの「ヂュ」に |
| 22 | `teacher.segments[8].say` | もっと いくよ。jump, jelly. jump は ぴょんと とぶ、jelly は ぷるぷるの「ゼリー」。さいしょの /dʒ/ を つよく いってみてね。 | もっと いくよ。jump, jelly. jump は ぴょんと とぶ、jelly は ぷるぷるの「ゼリー」。さいしょの「ヂュ」を つよく いってみてね。 | objective(C): おなじ |
| 22 | `teacher.segments[16].subtitleJa` | クイズ！ ゆきの ひで さむい とき、いうのは「あつい」と「さむい」の どっち？ | クイズ！ ゆきの ひ、さむい ときに いうのは「あつい」と「さむい」の どっち？ | objective(A): 「ゆきの ひで さむい とき」は 日本語が おかしい |
| 23 | `teacher.segments[4].say` | grandma. grandma は「おばあちゃん」。grandpa. grandpa は「おじいちゃん」。こしを まげて、つえを つく まねを しても いいね。grandma, grandpa. | grandma. grandma は「おばあちゃん」。grandpa. grandpa は「おじいちゃん」。grandma, grandpa. | B+C: こしを まげて つえ は おとしよりの かたい イメージ（まねで からかいに なる）。1文 けす |
| 23 | `teacher.segments[6].say` | This is my は「これは わたしの ～です」。しゃしんを ゆびさして、This is my mom. しらない ひとが いたら Who's this? と きいてみよう。 | This is my は「これは わたしの ～です」。しゃしんを ゆびさして、This is my mom. しゃしんに わからない ひとが いたら Who's this? と きいてみよう。 | kid(C): 1年生には「しらない ひと」は ふしんしゃ。しゃしんの なかの ひと と はっきり |
| 24 | `teacher.segments[15].say` | あなたの ばん。なにで あそびたい？ Let's play のあとに、tag でも blocks でも、すきな あそびを いれて さそってみて。 | あなたの ばん。なにで あそびたい？ Let's play のあとに、tag でも catch でも、すきな あそびを いれて さそってみて。 | objective(B): Let's play blocks. は 英語として まちがい（play with blocks） |
| 24 | `teacher.segments[15].subtitleJa` | あなたの ばん。Let's play ～. の ～に すきな あそび（tag・blocks など）を いれて さそおう。 | あなたの ばん。Let's play ～. の ～に すきな あそび（tag・catch など）を いれて さそおう。 | objective(B): おなじ |
| 24 | `teacher.segments[15].slide.items[2]` | blocks | catch | objective: おなじ |
| 24 | `teacher.segments[18].say` | きょうは あそびの ことばと Let's play で ともだちを さそえたね。Throw, catch, kick も げんきいっぱい。w の おとも ばっちり！ このあと ハルくんを あそびに さそって みてね。See you later! | きょうは あそびの ことばと Let's play で ともだちを さそえたね。Throw, catch, kick も げんきいっぱい。w の おとも ばっちり！ このあと キコちゃんを あそびに さそって みてね。See you later! | objective(A+B): ロールプレイの あいては キコ |
| 24 | `teacher.segments[18].subtitleJa` | きょうは あそびの ことばと Let's play ～. が できたね。w の おとも ばっちり！ このあと ハルくんを あそびに さそって みてね。またね！ | きょうは あそびの ことばと Let's play ～. が できたね。w の おとも ばっちり！ このあと キコちゃんを あそびに さそって みてね。またね！ | objective(A+B): おなじ |
| 24 | `teacher.segments[18].subtitleEn` | Awesome! Invite Haru to play next. See you later! | Awesome! Invite Kiko to play next. See you later! | objective(A+B): おなじ |
| 27 | `teacher.segments[7].say` | おとの じかん。きょうは y。「イ」の くちから すぐ つぎの おとへ「ィヤ」。/j/, /j/, yes, yellow. yes は「はい」、yellow は「きいろ」。 | おとの じかん。きょうは y。「イ」の くちから すぐ つぎの おとへ「ィヤ」。ィヤ、ィヤ、yes, yellow. yes は「はい」、yellow は「きいろ」。 | objective(C): 記号 /j/ が「ジェイ」と よまれ、y の レッスンで J の 名前に なる |
| 27 | `teacher.segments[18].say` | きょうは run, jump, swim, dance, sing を おぼえて、I can で できる ことを いえたね。y の おとも げんきいっぱい！ このあと ハルくんに できる ことを じまん してみてね。See you! | きょうは run, jump, swim, dance, sing を おぼえて、I can で できる ことを いえたね。y の おとも げんきいっぱい！ このあと ビリモに できる ことを じまん してみてね。See you! | objective(A+B): ロールプレイの あいては ビリモ |
| 27 | `teacher.segments[18].subtitleJa` | きょうは うごきの ことばと I can ～. が できたね。y の おとも ばっちり！ このあと ハルくんに できる ことを じまん してね。またね！ | きょうは うごきの ことばと I can ～. が できたね。y の おとも ばっちり！ このあと ビリモに できる ことを じまん してね。またね！ | objective(A+B): おなじ |
| 27 | `teacher.segments[18].subtitleEn` | You can do it! Tell Haru what you can do next. See you! | You can do it! Tell Birimo what you can do next. See you! | objective(A+B): おなじ |
| 28 | `vocab[0].emoji` | 🎂 | 🥳 | objective(A): 🎂 と ケーキ 🍰 が おなじ 問題の えらぶ 絵に なり、どちらも ケーキ |
| 29 | `teacher.segments[18].say` | きょうは please, thank you, you're welcome の まほうの ことばを つかえたね。qu の クワッも じょうず。あしたから おうちでも つかって みてね。このあと リコちゃんと おやつの じかんに おはなし してね。Bye-bye! | きょうは please, thank you, you're welcome の まほうの ことばを つかえたね。qu の クワッも じょうず。あしたから おうちでも つかって みてね。このあと キコちゃんと おやつの じかんに おはなし してね。Bye-bye! | objective(A+B): ロールプレイの あいては キコ |
| 29 | `teacher.segments[18].subtitleJa` | きょうは まほうの マナーの ことばが つかえたね。qu の おとも じょうず。おうちでも つかって みてね。このあと リコちゃんと おはなし してね。バイバイ！ | きょうは まほうの マナーの ことばが つかえたね。qu の おとも じょうず。おうちでも つかって みてね。このあと キコちゃんと おはなし してね。バイバイ！ | objective(A+B): おなじ |
| 29 | `teacher.segments[18].subtitleEn` | Well done! Have snack time with Riko next. Bye-bye! | Well done! Have snack time with Kiko next. Bye-bye! | objective(A+B): おなじ |
| 29 | `conversation.rolePlay.turns[0].partner.ja` | おやつの じかん！ クッキーと キャンディーが あるよ。どっちが いい？ | おやつの じかん！ クッキーと あめが あるよ。どっちが いい？ | A+B: candy は この レッスンで「あめ」 |
| 29 | `conversation.rolePlay.turns[0].answers[1].ja` | キャンディーを ください。 | あめを ください。 | A+B: おなじ |
| 29 | `conversation.rolePlay.turns[0].answers[1].reply.ja` | はい！ キャンディーね。 | はい！ あめね。 | A+B: おなじ |
| 30 | `tpr[0].action` | Session 1 の 4つの めいれいを はやく | さいしょの レッスンの 4つの めいれいを はやく | A+B: 子どもに 見える ところに 英語の 内部の ことば |
| 30 | `teacher.segments[8].subtitleJa` | スピード TPR！ さいしょに ならった「みて！ とまって！ きて！ いって！」を はやく！ | スピード チャレンジ！ さいしょに ならった「みて！ とまって！ きて！ いって！」を はやく！ | kid(A): TPR は 先生の 専門の ことば（ほかの レッスンは スピード チャレンジ） |
| 30 | `recap.highlightsJa[0]` | スピード TPR で ワールド1の めいれいを ぜんぶ ふくしゅう | スピード チャレンジで ワールド1の めいれいを ぜんぶ ふくしゅう | kid(A): おなじ |
| 30 | `conversation.rolePlay.turns[0].answers[0].reply.ja` | また あえて うれしい！ | あえて うれしい！ | objective(A): 英語 Great to see you! に「また」は ない |
| 11 | `teacher.segments[8].slide.items[1]` | /ɒ/ | /ɑ/ | objective: アメリカ英語の 記号に（phonics.sounds と おなじ） |
| 24 | `teacher.segments[15].say` | あなたの ばん。なにで あそびたい？ Let's play のあとに、tag でも catch でも、すきな あそびを いれて さそってみて。 | あなたの ばん。なにで あそびたい？ Let's play のあとに、tag でも ball でも、すきな あそびを いれて さそってみて。 | objective(B): Let's play blocks. は まちがい。この レッスンの ことば ball（Let's play ball. は 自然）に |
| 24 | `teacher.segments[15].subtitleJa` | あなたの ばん。Let's play ～. の ～に すきな あそび（tag・catch など）を いれて さそおう。 | あなたの ばん。Let's play ～. の ～に すきな あそび（tag・ball など）を いれて さそおう。 | objective(B): おなじ |
| 24 | `teacher.segments[15].slide.items[2]` | catch | ball | objective: おなじ |
