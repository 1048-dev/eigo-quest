# FINAL 3 内容レビュー: ワールド2（レッスン 31〜60・小1）

- 日付: 2026-12-06
- やりかた: ワールド1 と おなじ（`docs/final/review/BRIEF.md`。前半 L31〜45・後半 L46〜60 を A 先生／B ESL 専門家／C 声優 の 3人ずつ、べつべつの エージェント 6人）。
- きめかた: 2人 いじょうの 指摘 か 客観的な まちがい（わたしが データで たしかめた もの）。1人だけの 好みは なおさない。
- 指摘 135（欄 103）→ なおした 欄 **67**（＋ ワールド1 L30 の のこり 4）・クイズの 作りかた（コード）1つ。指摘の ぜんぶは `findings-02.md`。

## 全体で そろえた こと（ワールド1〜5 を しらべて なおした）
- **子どもに 見える「CVC」「ぼいん」「スピード TPR」**（A+B が くりかえし 指摘）: まとめ・テストポイント・コツ・字幕・スライドの タイトルを
  「みじかい ことば」「まんなかの おと」「スピード チャレンジ」に。声の `say`（L30・L60 は 声 つくりずみ）は かえない。
- **子どもの こたえ（ロールプレイ）の「ぼく」**（A+B）: 女の子も えらぶ ので「わたし」か ことばを ぬいた 形に（L34・35・36・46・47・59。ワールド3〜5 には なかった）。
- **「きのう ならった」**（3人）: まえの レッスンが きのう とは かぎらない →「まえの かい」（L3・L32。ワールド3〜5 には なかった）。
- **candy の 訳**: レッスンで「あめ」と ならうのに ロールプレイだけ「キャンディー」（L29・36・40）。

## コードの なおし
- **c で はじまる ことばの 解説**（A+B）: c の コツが なく、その回の コツ（「m-a-p → map！ おわりが -ap の なかま」）が 出ていた →
  L12 の「c と k は おなじ クッの おと。のどの おくで いきを だすよ。」を つかう（`letterTip` が「c と k は」の 文も みる）。

## 絵の 問題
- animal（L34・L45）: 絵を えらぶと コアラ・イルカ（とり・さかな）も どうぶつ で 正解が いくつも ある → `abstract`（音を きいて いみを えらぶ 問題）に。
- fly（L41）: fly の 絵 🕊️ が とり なので bird の 問題で 正解が 2つ → fly は `abstract`、TPR「Fly high.」の 絵は 🛫（Land softly. 🛬 と つい）。

## 声に ついて
- L31〜60 は 声 つくりずみ。`say` を かえた セグメント（2人 いじょう か 客観的な まちがい だけ）は つぎの `npm run tts:generate` まで ブラウザの 声。
- 1人だけ の 声の 指摘（「!？」の ならび、1ぴき・8ぽん の よみ、but-ter-fly の きりかた、u, u の 文字の 名前 など）は BACKLOG（声を つくりなおす ときに まとめて）。

## なおさなかった おもな もの
- A: L57「I want a watermelon.」（a で まるごとの すいか。おまつりでは まちがい とは いえない）。L47 table の 絵 🍽️。
- B: L36・37「ううん、いいよ。」（ことわりの 自然な 日本語）。L46「しんしつ」。L51 おとしもの／なくしもの。L58 の candy の 訳。
- C: L39「いちごなら あまい だったね」、L48「ゆくえふめい」（声 つくりずみ・1人）。

## なおした 欄（before → after）

| L | 欄 | before | after | 理由 |
|---:|---|---|---|---|
| 30 | `teacher.segments[8].slide.title` | スピード TPR | スピード チャレンジ | kid(A・まとめて): TPR は 先生の 専門の ことば |
| 30 | `teacher.segments[9].slide.title` | スピード TPR | スピード チャレンジ | kid: おなじ |
| 30 | `teacher.segments[10].slide.title` | スピード TPR | スピード チャレンジ | kid: おなじ |
| 30 | `teacherScript` | Congratulations! ワールド1 さいごの レッスン！まずは スピード TPR。Look! Stop! Come here! Go! どんどん はやく なるよ。さいごは じこしょうかいに ちょうせん！あしたは ボスせんだよ。 | Congratulations! ワールド1 さいごの レッスン！まずは スピード チャレンジ。Look! Stop! Come here! Go! どんどん はやく なるよ。さいごは じこしょうかいに ちょうせん！あしたは ボスせんだよ。 | kid: おなじ |
| 32 | `teacher.segments[7].say` | おとの じかん。きのうの a の おと、おぼえてる？ くちを よこに ひいて /æ/. きょうは m, a, p. map! map は「ちず」。 | おとの じかん。まえの かいの a の おと、おぼえてる？ くちを よこに ひいて /æ/. きょうは m, a, p. map! map は「ちず」。 | A+B+C: まえの レッスンが きのう とは かぎらない |
| 33 | `conversation.rolePlay.turns[3].answers[1].reply.en` | Yes! A cat and a flower! | Yes! Let's draw a big cat! | objective(A): この こたえの ながれに はなは でて こない |
| 33 | `conversation.rolePlay.turns[3].answers[1].reply.ja` | うん！ ねこと はな！ | うん！ おおきな ねこを かこう！ | objective(A): おなじ |
| 34 | `phonics.tipJa` | f-a-n → fan！ -an と -am の なかまを よもう。a は いつも「ア」と「エ」の あいだの おと。 | f-a-n → fan！ -an と -am の なかまを よもう。この a は「ア」と「エ」の あいだの おと。 | objective(B): a は いつも この おと では ない（cake・ball）。クイズの 解説にも 出る |
| 34 | `vocab[0].abstract` | null | true | objective(B): animal を 絵で えらぶと コアラ・イルカ・ペンギンも ぜんぶ どうぶつ で 正解が 4つ。いみを えらぶ 問題に |
| 34 | `conversation.rolePlay.turns[2].answers[0].ja` | ぼくも！ かわいいよね！ | わたしも！ かわいいよね！ | A+B: 子どもの こたえを おとこのこ だけに しない（L31 で Me too! ＝ わたしも！） |
| 35 | `teacher.segments[1].subtitleEn` | What do you like? / I like ～. / This is my friend, ～. | I'm ～. / I like ～. / This is my friend, ～. | objective(B): 先生の 声と 日本語字幕は I'm ～.（なまえ） |
| 35 | `teacher.segments[1].slide.items[0]` | What do you like? / I like ～. / This is my friend, ～. | I'm ～. / I like ～. / This is my friend, ～. | objective: おなじ |
| 35 | `conversation.rolePlay.turns[3].answers[0].ja` | これが ぼくの え。 | これ、かいた えだよ。 | kid(A・L34 と おなじ): 子どもの こたえを おとこのこ だけに しない |
| 35 | `conversation.rolePlay.turns[3].answers[1].ja` | みて！ ぼくの いぬ。 | みて！ うちの いぬ。 | kid(A): おなじ |
| 35 | `school.testPoints[1]` | a の CVC ことば（cat, map, bag, fan）を よめる | a の みじかい ことば（cat, map, bag, fan）を よめる | A+B（L49 など と おなじ）: CVC は 先生の 専門の ことば |
| 35 | `recap.highlightsJa[2]` | a の CVC ことばを ぜんぶ よめたよ | a の ことばを ぜんぶ よめたよ | A+B: CVC は 子どもに わからない |
| 36 | `conversation.rolePlay.turns[0].answers[0].ja` | ぼくも クッキーが ほしい。 | わたしも クッキーが ほしい。 | kid(A): 子どもの こたえを おとこのこ だけに しない |
| 36 | `conversation.rolePlay.turns[0].answers[1].ja` | キャンディーが ほしい。 | あめが ほしい。 | A+B: candy は「あめ」と ならう |
| 36 | `conversation.rolePlay.turns[0].answers[1].reply.ja` | いいよ！ キャンディーね！ | いいよ！ あめね！ | A+B: おなじ |
| 39 | `conversation.rolePlay.turns[3].answers[2].reply.en` | Wow! You like sour! | Wow! You like sour things! | objective(A+B): like の あとに 形容詞 だけ は まちがい |
| 39 | `recap.highlightsJa[2]` | l-i-d → lid！ i の CVC を よんだよ | l-i-d → lid！ i の ことばを よんだよ | A+B: CVC は 子どもに わからない |
| 40 | `teacher.segments[9].say` | Pay for it. おかねを はらって。100えんを どうぞ。おつりは ないかな？ ちゃんと かぞえて わたせたね。 | Pay for it. おかねを はらって。100えんを どうぞ。ちゃんと わたせたね。 | A+B: どれも 100えん で おつりも かぞえる ことも ない。1年生に わかりにくい |
| 40 | `conversation.rolePlay.turns[0].answers[2].ja` | キャンディーを ください。 | あめを ください。 | A+B: candy は「あめ」 |
| 40 | `conversation.rolePlay.turns[0].answers[2].reply.ja` | キャンディー！ はい！ | あめ！ はい！ | A+B: おなじ |
| 40 | `school.testPoints[1]` | i の CVC ことば（pig, sit, pin, lid）を よめる | i の みじかい ことば（pig, sit, win, lid）を よめる | objective(B): pin は この レッスンの ことばでは ない（win）。CVC は 専門の ことば |
| 40 | `recap.highlightsJa[2]` | i の CVC ことばを ぜんぶ よめたよ | i の ことばを ぜんぶ よめたよ | A+B: CVC |
| 41 | `teacher.segments[6].say` | そこへ ビリモが とびこんで きたよ。I can fly, too! ほんとかな？ ビリモは うちゅうじん だから、とべるのかも！ Can it fly? は「それは とべる？」。it は「それ」、いきものを さす ことばだよ。なまえが わからなくても、it で きけるんだ。とべるなら Yes, it can. と こたえよう。 | そこへ ビリモが とびこんで きたよ。I can fly, too! ほんとかな？ ビリモは うちゅうじん だから、とべるのかも！ Can it fly? は「それは とべる？」。it は「それ」。ここでは いきものを さして いるよ。なまえが わからなくても、it で きけるんだ。とべるなら Yes, it can. と こたえよう。 | objective(A+B): it は いきもの だけの ことば では ない（Pay for it. など） |
| 41 | `vocab[4].abstract` | null | true | objective(A+B): fly の 絵 🕊️ も とり。bird の 問題で 正解が 2つに なる → 絵を えらぶ 問題に しない |
| 41 | `tpr[1].emoji` | 🕊️ | 🛫 | objective(A+B): おなじ（Land softly. 🛬 と ついに） |
| 43 | `teacher.segments[18].say` | きょうは むしの ことばを 5つ おぼえて、I see a で みつけた ものを いえたね。hop の o の おとも よめた。もう むしはかせだね！ このあと キコちゃんと おはなし してみてね。See you! | きょうは むしの ことばを おぼえて、I see a で みつけた ものを いえたね。hop の o の おとも よめた。もう むしはかせだね！ このあと キコちゃんと おはなし してみてね。See you! | objective(A+B+C): むしの ことばは 4つ（small は むしでは ない） |
| 43 | `teacher.segments[18].subtitleJa` | むしの ことば 5つと I see a ～. が できたね。o の おとも ばっちり。このあと キコちゃんと おはなし してみてね。またね！ | むしの ことばと I see a ～. が できたね。o の おとも ばっちり。このあと キコちゃんと おはなし してみてね。またね！ | objective(A+B): おなじ |
| 44 | `teacher.segments[16].say` | クイズ！ チーターに ぴったりなのは どっち？ It can run fast. それとも Move slowly. | クイズ！ チーターに ぴったりなのは どっち？ It can run fast. それとも It can't run fast. | A+B: せつめいの 文と めいれいを くらべて いた。It can / It can't を くらべる |
| 44 | `teacher.segments[16].subtitleJa` | クイズ！ チーターに ぴったりなのは「はやく はしれる」と「ゆっくり うごいて」の どっち？ | クイズ！ チーターに ぴったりなのは「はやく はしれる」と「はやく はしれない」の どっち？ | A+B: おなじ |
| 44 | `teacher.segments[16].subtitleEn` | It can run fast. / Move slowly. | It can run fast. / It can't run fast. | A+B: おなじ |
| 44 | `recap.highlightsJa[2]` | b-o-x → box！ o の CVC を よんだよ | b-o-x → box！ o の ことばを よんだよ | A+B: CVC |
| 45 | `conversation.rolePlay.turns[3].answers[1].reply.en` | Hmm... a cat? A dog? So hard! | Hmm... a cat? A snail? So hard! | objective(A+B): およげない どうぶつ なのに いぬ（いぬは およげる）。L44 の snail に |
| 45 | `conversation.rolePlay.turns[3].answers[1].reply.ja` | うーん… ねこ？ いぬ？ むずかしい！ | うーん… ねこ？ カタツムリ？ むずかしい！ | objective(A+B): おなじ |
| 45 | `vocab[3].abstract` | null | true | objective(B): animal を 絵で えらぶと とり・さかなも どうぶつ（L34 と おなじ） |
| 45 | `school.testPoints[1]` | o の CVC ことば（dog, hot, hop, box）を よめる | o の みじかい ことば（dog, hot, hop, box）を よめる | A+B: CVC |
| 45 | `recap.highlightsJa[2]` | o の CVC ことばを ぜんぶ よめたよ | o の ことばを ぜんぶ よめたよ | A+B: CVC |
| 46 | `conversation.rolePlay.turns[2].answers[0].ja` | ここ！ これが ぼくの へや。 | ここ！ これが わたしの へや。 | kid(A): 子どもの こたえを おとこのこ だけに しない |
| 47 | `conversation.rolePlay.turns[3].answers[1].ja` | まって！ ぼくの ぼうしは どこ？ | まって！ わたしの ぼうしは どこ？ | kid(A): おなじ |
| 49 | `recap.highlightsJa[2]` | l-e-g → leg！ e の CVC を よんだよ | l-e-g → leg！ e の ことばを よんだよ | A+B: CVC |
| 50 | `school.testPoints[1]` | e の CVC ことば（bed, pen, net, leg）を よめる | e の みじかい ことば（bed, pen, net, leg）を よめる | A+B: CVC |
| 50 | `recap.highlightsJa[2]` | e の CVC ことばを ぜんぶ よめたよ | e の ことばを ぜんぶ よめたよ | A+B: CVC |
| 52 | `teacher.segments[10].say` | こんどは バスの なか。バスが ゆれるよ！Ring the bell. チリンチリン。Hold on tight. つりかわを ぎゅっと にぎって！ | こんどは バスの なか。バスが ゆれるよ！ Ring the bell. ピンポーン。Hold on tight. つりかわを ぎゅっと にぎって！ | A+C: チリンチリンは じてんしゃ。バスは ピンポーン（L55 と おなじ）。英語の まえに 間 |
| 53 | `conversation.rolePlay.turns[1].partner.ja` | あおに なった！ どうする？ | みどりに なった！ どうする？ | A+B: この レッスンは green ＝ みどり と おしえる |
| 53 | `conversation.rolePlay.turns[1].answers[1].ja` | すすめ！ あおだよ。 | すすめ！ みどりだよ。 | A+B: おなじ |
| 53 | `conversation.lines[4].ja` | くるま なし。いこう！ | くるま、こないね。いこう！ | A+B: 「くるま なし」は ちょくやく |
| 53 | `conversation.lines[0].ja` | とまって！あかよ。 | とまって！あかだよ。 | B: 表現・先生の 訳（あかだよ）と そろえる |
| 53 | `teacher.segments[5].subtitleJa` | 「とまって！ あかよ。」「うん。まとう。」「みどりに なった！」「ひだりと みぎを みて。」「くるま なし。いこう！」 | 「とまって！ あかだよ。」「うん。まとう。」「みどりに なった！」「ひだりと みぎを みて。」「くるま なし。いこう！」 | かいわに あわせる |
| 53 | `teacher.segments[5].subtitleJa` | 「とまって！ あかだよ。」「うん。まとう。」「みどりに なった！」「ひだりと みぎを みて。」「くるま なし。いこう！」 | 「とまって！ あかだよ。」「うん。まとう。」「みどりに なった！」「ひだりと みぎを みて。」「くるま、こないね。いこう！」 | A: かいわに あわせる |
| 53 | `teacher.segments[15].subtitleJa` | ともだちに「みどりに なった！」「くるま なし。いこう！」と おしえて あげよう。 | ともだちに「みどりに なった！」「くるま、こないね。いこう！」と おしえて あげよう。 | A: かいわに あわせる |
| 53 | `conversation.rolePlay.turns[1].answers[0].reply.ja` | ひだり… みぎ… くるま なし！ | ひだり… みぎ… くるま、こない！ | A: おなじ |
| 54 | `recap.highlightsJa[2]` | b-u-s → bus！ u の CVC を よんだよ | b-u-s → bus！ u の ことばを よんだよ | A+B: CVC |
| 55 | `conversation.rolePlay.closing.ja` | たのしい バスりょこうだね！ | たのしい バスの おでかけだね！ | A+B: どうぶつえんへの おでかけは りょこう では ない（trip ＝ おでかけ） |
| 55 | `school.testPoints[1]` | u の CVC ことば（sun, hug, nut, bus）を よめる | u の みじかい ことば（sun, hug, nut, bus）を よめる | A+B: CVC |
| 55 | `recap.highlightsJa[2]` | u の CVC ことばを ぜんぶ よめたよ | u の ことばを ぜんぶ よめたよ | A+B: CVC |
| 57 | `teacher.segments[4].say` | watermelon は「すいか」。ながい ことばだね。wa, ter, me, lon. goldfish は「きんぎょ」。gold は きんいろ、fish は さかな。Watermelon. Goldfish. | watermelon は「すいか」。ながい ことばだね。water と melon で、watermelon. goldfish は「きんぎょ」。gold は きんいろ、fish は さかな。Watermelon. Goldfish. | objective(C): おとの きりかたが まちがい（wa-ter-mel-on）。me は「ミー」と よまれる。goldfish の せつめいと おなじ かたちに |
| 59 | `teacher.segments[16].say` | クイズ！ 1がつ 1にち、ともだちに あったよ。いう ことばは どっち？ Merry Christmas! それとも Happy New Year! | クイズ！ 1がつ ついたち、ともだちに あったよ。いう ことばは どっち？ Merry Christmas! それとも Happy New Year! | objective(C): 1にち は「いちにち」と よまれる（がんたんは ついたち） |
| 59 | `conversation.rolePlay.turns[2].answers[0].ja` | ぼくも ふゆが すき！ | わたしも ふゆが すき！ | kid: 子どもの こたえを おとこのこ だけに しない |
| 60 | `school.testPoints[1]` | a i o e u の CVC ことばと ff ll ss zz を よめる | a i o e u の みじかい ことばと ff ll ss zz を よめる | A+B: CVC |
| 60 | `recap.highlightsJa[0]` | スピード TPR で ワールド2の めいれいを ふくしゅう | スピード チャレンジで ワールド2の めいれいを ふくしゅう | B: TPR は 専門の ことば |
| 60 | `recap.highlightsJa[2]` | a i o e u の CVC と ff ll ss zz を ぜんぶ よめたよ。ワールド3では sh や ch を ならうよ！ | a i o e u の ことばと ff ll ss zz を ぜんぶ よめたよ。ワールド3では sh や ch を ならうよ！ | A+B: CVC |
| 60 | `phonics.tipJa` | ワールド2で ならった CVC を ぜんぶ よもう。c-a-t、p-i-g、d-o-g、b-e-d、b-u-s！ まんなかの ぼいんを よく きいてね。b-e-ll → bell の ll も わすれずに。 | ワールド2で ならった ことばを ぜんぶ よもう。c-a-t、p-i-g、d-o-g、b-e-d、b-u-s！ まんなかの おとを よく きいてね。b-e-ll → bell の ll も わすれずに。 | A+B: CVC・ぼいん は 1年生が しらない ことば |
| 60 | `teacher.segments[7].subtitleJa` | まんなかの ぼいんを きこう。cat、pig、dog、bed、bus。 | まんなかの おとを きこう。cat、pig、dog、bed、bus。 | B: ぼいん |
| 60 | `teacher.segments[9].subtitleJa` | スピード TPR！ みて！ とまって！ きて！ いって！ つぎは とりの パタパタと さかなの およぎ。 | スピード チャレンジ！ みて！ とまって！ きて！ いって！ つぎは とりの パタパタと さかなの およぎ。 | B: TPR |
| 60 | `teacher.segments[9].slide.title` | スピード TPR | スピード チャレンジ | B: TPR |
| 60 | `teacher.segments[10].slide.title` | スピード TPR | スピード チャレンジ | B: TPR |
| 60 | `teacher.segments[11].slide.title` | スピード TPR | スピード チャレンジ | B: TPR |
| 60 | `teacherScript` | Congratulations! ワールド2 さいごの レッスン！まずは スピード TPR。どんどん はやく なるよ。さいごは ビリモの ショーで、すきな もの・ほしい もの・おでかけを ぜんぶ はなそう！あしたは ボスせんだよ。 | Congratulations! ワールド2 さいごの レッスン！まずは スピード チャレンジ。どんどん はやく なるよ。さいごは ビリモの ショーで、すきな もの・ほしい もの・おでかけを ぜんぶ はなそう！あしたは ボスせんだよ。 | B: TPR |

（あとで: L35 の スライドの 項目は check:data の きまり（スライドは school.grammar の まま）で もとに もどした。字幕の なおしは そのまま。）
