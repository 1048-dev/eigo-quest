# FINAL 3 内容レビュー: ワールド24（レッスン 691〜720・ぜんぶ 小4）

- 日付: 2026-12-06
- やりかた: ワールド1〜23 と おなじ（3人 × 前半・後半）。なおしは `.tmp/review/w24-gen.cjs` で つくり（1 欄 1 なおし）、`content-review-apply` で あてた。4年生の きまり（1〜3年の 漢字は よい・4年 いじょうの 漢字と 文法の ことば〈現在完了・過去分詞・短縮形・ぼいん など〉は かな／こどもの ことば・文を かく かだいは いう／はなす に）。なおした あと `w21-scan.cjs` で 4年 いじょうの 漢字が こどもの 欄に のこって いない ことを たしかめた（のこりは 親の 画面の `school.testPoints[1]` の「音節と 強勢」〈L691〜L694〉・「過去分詞の かたち」〈L696〜L699〉・「短縮形」〈L701〜L704〉の 12 欄だけ。どれも B 1人の 指摘。〇 は ロールプレイの あなうめ）。こどもを 5・6年生／ちゅうがくせいに する ことばは なかった。
- 指摘 191（欄 125・2人 いじょう 41・客観 66）→ なおし **61 欄**（台本 `scripts/roleplay/world-24.ts` も おなじ ように）。指摘の ぜんぶは `findings-24.md`。

## おもな なおし
- **4年 いじょうの 漢字・文法の ことば（3人・客観）**: L691・L692 tipJa「英語」→ えいご、L696 school.topic「現在完了」→「〜した ことが ある」の いいかた、L698 tipJa・seg9 ja「ぼいんが みじかい」→ まんなかの おとが みじかい、L700 tipJa「過去分詞の まとめ」→ 3つめの かたちの まとめ、L704・L705 tipJa「短縮形の まとめ」→ みじかく した かたちの まとめ。
- **文を かく かだい → はなす（3人・4年生の きまり）**: L716 seg1「Write a travel blog」→ Tell about your trip like a travel blog（ja たびの ことを はなそう）、seg20「You can write a travel blog」→ You can tell about your trip（ja はなせるね）。リコが ブログを かく 場面 そのものは のこした。
- **なりたたない・あわない（客観）**: L717 おみやげの ねだん「500 yen／800 yen」→ three coins／five coins（みせの かんばん・この ワールドは コイン・3人）。L697 goalJa「ハルが Whenの やくを するよ」→ ハルと おはなし するよ（こわれた ぶん・3人）。L696 reply「You were a baby then!」→ Wow, that's a long time ago!（4年生は 10ねん まえ うまれて いない ことも・3人）。L692 ロールプレイ「Moon Lake」→ Star Station（7コインの えきなのに あとで 8コイン・はんがく 4コイン に なる・A）。L711「by bus」→ by subway（ろせんず・A）。L718 マルコ「I want to visit Canada! I've never been there.」→ Argentina（マルコの ノートでは カナダは いった くに・B）。L692 seg9・tipJa かんこくを「にほんの ばしょ」に いれて いた → にほんと かんこく（C）。L702 seg0 ja エマ先生の「ぼくたち」→ わたしたち（C）。L712 seg7 さいごの ことばに I say／わたし を たす（ビリモが じぶんで こたえた ように きこえる・C）。L715 reply「みじかい のりもの だね」→ すぐ つくね（A short ride の ちょくやく・A）。L718 seg8「means some time」→ means at some time（A）。
- **なまえを 1つに（2人）**: L714・L715 アイス・パレス → こおりの きゅうでん（L711・L716 の ロールプレイも そろえた）、L709 くもカレー → クラウドカレー、L719・L720 Cave of Riddles は「なぞときの どうくつ」に そろえた（2人の 案は なぞなぞ だが、L720 の 会話・seg7・seg19 と ワールド25 の なまえが なぞとき なので、すくない ほうの L719 会話・seg7 と L720 ロールプレイを なおした）。
- **ほかの 2人 いじょう**: L696 vocab「luck ＝ うん」→ うん（ラッキー）（クイズで「はい」に みえる・3人）、L701 seg9 ja「しるしは もじが きえた めじるし」→「' の しるしは、もじが きえた ところに つくよ」、L705 会話・seg7 ja「てつだいます。…きこう」→ てつだうよ（expressions と おなじ）。

## なおさなかった おもな もの
- **L696 ロールプレイの こたえ「Yes, I have. I saw it ten years ago.」**（A+B: two years ago／last year）→ この 文は `aiTask.targetExpressions[1]`（エマ先生の 会話の 文）そのもので、かえると `roleplay-sim` が「目標を つかう 候補が ない」に なる。reply だけ なおした。こたえを かえるなら ならう 文（targetExpressions・expressions・slide・seg15）ごと かえる ひつようが ある → リードへ。
- 親の 画面／なかの メモ（B 1人）: `school.testPoints[1]` の 音節と 強勢・過去分詞・短縮形（L691〜L704 の 12 欄）、L716 school.topic・testPoints「ブログを かく／かける」、L693・L695・L700 teacherScript の「Let's read」「write their name」、L699 school.topic「ノートを よんで」→ 2人の 指摘 なし。
- L701 ロールプレイ「Moon Lake … Take the Rainbow Line」（A）→ Rainbow Line が Moon Lake へ いかない とは どこにも かいて いない（まちがいと いえない）。
- L716 ロールプレイ「No. Let's ask our family first.」（A）→ かおの しゃしんを のせる？ への こたえとして なりたつ。
- 1人の 指摘（このみ・ゆれ）: L691 All aboard の やく（B）、L693 seg5「or your teacher」（A）、L693 goalJa（B）、L699「Only one time」（A）・くもの はし（B）・drawn ドローン（B）、L703「the staff are」（A）・クラウドトップ てつどう（B）、L707 よこに（B）、L711「quiet h」（A）、L712 expressions ja「あした の」（B・ならう ことば）、L713 いこう（B）、L714 にわ／いちば（B）、L715 いちば（B）、L716 がっこうめい（B）、L720 partner「What have you done…」（A）。
- `check:data` で かわる `docs/run10/report/data.md` は もとに もどした。

## リードの あとの なおし（コード・のこり）
- **L696「I saw it ten years ago.」→ two years ago（リード）**: 4年生の こどもが 10ねん まえに みた とは いえない。目標の 文 なので ことば・スライド・声・字幕・台本 22 欄を いっしょに かえた（返事は「Two years ago? Wow, lucky you!」）。
- **クイズの 解説（コード・リード）**: ワールド21〜25 の テンプレートから ぼいん・しいん・英語・接頭辞・以外 を けした（`w21〜w25Phonics.ts`。「y の まえが a・i・u・e・o では ない ときは」「みじかい おとの あとに」「えいご」など）。テスト `tests/final-content-review.test.ts`（L601〜750 × seed 12 で 解説に のこり 0）。

## BACKLOG
- **コードの クイズ（`quiz-template`）**: L691〜L695・L718・L719 解説「英語の 地名は…」「英語の なかでは…」→ えいご（英 は 4年・3人・客観）。L698・L700・L719〜L720 解説「hidden／forgotten／written／ridden の まんなかの ぼいんは みじかい おと」→「まんなかの おとは みじかい ので」（3人・客観）。L712・L713・L714・L717・L720 解説「p・b・m 以外で はじまるので in」→ いがい（以 は 4年・B）。
- **ロールプレイの チェック（コード）**: ワールド21・22 の `partner-third-person`・`targetVariants` は まだ。ワールド24 では L696 の ならう 文が こたえの 文 そのもの なので なおせなかった（上）。
- 声（C だけ）: 大文字の くぎり（L691・L717 の IT〈I.T.〉、L691・L718 の 文の はじめの A〈エー〉、L720 Aus・TRA）、L695 seg17「11:00」、L696 seg10・L700 seg9「een」「O, n」「W, n」、L698 seg9「t's／d's」、L701 seg10「Vvv」、L702 seg10「Nt, nt」、L704 seg10 It's／Its（おなじ おと）、L711 seg8「Add by」・seg9「Im.」・seg20「im words」、L712 seg20「in words」、L720 seg8「My favorite part was.」→ 声を つくる まえに まとめて。
- titleJa は かえて いない（curriculum-index は ふよう）。

## なおした 欄（61）

| L | 欄 | before | after | 理由 |
|---:|---|---|---|---|
| 691 | `phonics.tipJa` | 英語の 地名は 1つの はくを つよく よむ。CAN・a・da（カナダ）、a・MER・i・ca（アメリカ）、IT・a・ly（イタリア）、MEX・i・co（メキシコ）。日本語の よみかたと つよい ところが ちがうので、大きい もじの ところを つよく ながく いおう。 | えいごの 地名は 1つの はくを つよく よむ。CAN・a・da（カナダ）、a・MER・i・ca（アメリカ）、IT・a・ly（イタリア）、MEX・i・co（メキシコ）。日本語の よみかたと つよい ところが ちがうので、大きい もじの ところを つよく ながく いおう。 | objective(A+B+C): 英 は 4年の 漢字 |
| 692 | `phonics.tipJa` | 日本の 地名も 英語の なかでは 1つの はくを つよく よむ。o・SA・ka（おおさか）、hok・KAI・do（ほっかいどう）、o・ki・NA・wa（おきなわ）。ko・RE・a（かんこく）は まんなかの RE を「リー」と ながく。 | 日本や かんこくの 地名も えいごの なかでは 1つの はくを つよく よむ。o・SA・ka（おおさか）、hok・KAI・do（ほっかいどう）、o・ki・NA・wa（おきなわ）。ko・RE・a（かんこく）は まんなかの RE を「リー」と ながく。 | objective(A+B+C): 英 は 4年の 漢字＋かんこくは 日本の 地名 では ない（C） |
| 692 | `teacher.segments[9].say` | Sound time! Japanese places in English. One part is strong. O, SA, ka. Hok, KAI, do. Ko, RE, a, with a long REE. O, ki, NA, wa. | Sound time! Places in Japan and Korea, in English. One part is strong. O, SA, ka. Hok, KAI, do. Ko, RE, a, with a long REE. O, ki, NA, wa. | objective(C): Korea は 日本の 地名 では ない |
| 692 | `teacher.segments[9].subtitleEn` | Sound time! Japanese places in English. One part is strong. O, SA, ka. Hok, KAI, do. Ko, RE, a, with a long REE. O, ki, NA, wa. | Sound time! Places in Japan and Korea, in English. One part is strong. O, SA, ka. Hok, KAI, do. Ko, RE, a, with a long REE. O, ki, NA, wa. | objective(C): Korea は 日本の 地名 では ない |
| 692 | `teacher.segments[9].subtitleJa` | おとの じかん！ えいごで いう にほんの ばしょ。1つの ところが つよい。o・SA・ka。hok・KAI・do。ko・RE・a、RE は ながく「リー」。o・ki・NA・wa。 | おとの じかん！ えいごで いう にほんと かんこくの ばしょ。1つの ところが つよい。o・SA・ka。hok・KAI・do。ko・RE・a、RE は ながく「リー」。o・ki・NA・wa。 | objective(C): おなじ |
| 692 | `conversation.rolePlay.turns[0].answers[1].en` | Hi! I want to go to Moon Lake. | Hi! I want to go to Star Station. | objective(A): ムーン・レイクは 7コイン（ねだんひょう）。あとの「8コイン・はんがく 4コイン」と あわない |
| 692 | `conversation.rolePlay.turns[0].answers[1].ja` | こんにちは！ ムーン・レイクに いきたいです。 | こんにちは！ スター・ステーションに いきたいです。 | objective(A): おなじ |
| 692 | `conversation.rolePlay.turns[0].answers[1].reply.en` | Moon Lake. Sure! | Star Station. Sure! | objective(A): おなじ |
| 692 | `conversation.rolePlay.turns[0].answers[1].reply.ja` | ムーン・レイク ですね。わかりました！ | スター・ステーション ですね。わかりました！ | objective(A): おなじ |
| 696 | `school.topic` | Have you ever seen a rainbow train?：しゃないで、にじいろの れっしゃの はなしを する（現在完了・けいけんの はじまり） | Have you ever seen a rainbow train?：しゃないで、にじいろの れっしゃの はなしを する（「〜した ことが ある」の いいかたの はじまり） | objective(A+B): 現在完了 は 文法の ことば・4年 いじょうの 漢字 |
| 696 | `conversation.rolePlay.turns[1].answers[1].reply.en` | Ten years ago? You were a baby then! | Ten years ago? Wow, that's a long time ago! | objective(A+B+C): 4年生は 10ねん まえ まだ うまれて いない ことも（こたえの 文は ならう 文なので reply だけ） |
| 696 | `conversation.rolePlay.turns[1].answers[1].reply.ja` | 10ねん まえ？ その ころは あかちゃん だよね！ | 10ねん まえ？ わあ、ずっと まえ だね！ | objective(A+B+C): おなじ |
| 696 | `vocab[3].ja` | うん | うん（ラッキー） | A+B+C: うん だけ だと「はい」に きこえる（クイズ）。じゅぎょうの ことば ラッキー を そえる |
| 697 | `conversation.aiTask.goalJa` | ハルが Whenの やくを するよ。ハルに いった ことの ある ばしょを はなそう。I've been to ～. と いって、When did you go? / How was it? に こたえよう。じぶんからも 1つ しつもんしよう | ハルと おはなし するよ。ハルに いった ことの ある ばしょを はなそう。I've been to ～. と いって、When did you go? / How was it? に こたえよう。じぶんからも 1つ しつもんしよう | objective(A+B+C):「When の やく」は こわれた ぶん |
| 698 | `phonics.tipJa` | まんなかの ぼいんが みじかい おとの ときは、もじを かさねて en。write → wrote → written（t を 2つ）、ride → rode → ridden（d を 2つ）、forget → forgot → forgotten、hide → hid → hidden。 | まんなかの おとが みじかい ときは、もじを かさねて en。write → wrote → written（t を 2つ）、ride → rode → ridden（d を 2つ）、forget → forgot → forgotten、hide → hid → hidden。 | objective(A+B+C): ぼいん（母音）は こどもの ことばに |
| 698 | `teacher.segments[9].subtitleJa` | おとの じかん！ みじかい ぼいんの ときは、もじを かさねて en。write、written、t が 2つ。ride、ridden、d が 2つ。forget、forgotten。hide、hidden。 | おとの じかん！ まんなかの おとが みじかい ときは、もじを かさねて en。write、written、t が 2つ。ride、ridden、d が 2つ。forget、forgotten。hide、hidden。 | objective(A+B+C): おなじ |
| 700 | `phonics.tipJa` | 過去分詞の まとめ: see → saw → seen、go → went → gone、eat → ate → eaten、write → wrote → written（t を 2つ）、fly → flew → flown。have の あとは いつも 3つめの かたち！ | 3つめの かたちの まとめ: see → saw → seen、go → went → gone、eat → ate → eaten、write → wrote → written（t を 2つ）、fly → flew → flown。have の あとは いつも 3つめの かたち！ | objective(A+B+C): 過去分詞 は 文法の ことば・4年 いじょうの 漢字 |
| 704 | `phonics.tipJa` | 短縮形の まとめ: we have → we've、has not → hasn't、she has → she's、it has → it's。' は きえた もじの ばしょに おく。it's（it has / it is）と its（その）は ちがう ことばだよ。 | みじかく した かたちの まとめ: we have → we've、has not → hasn't、she has → she's、it has → it's。' は きえた もじの ばしょに おく。it's（it has / it is）と its（その）は ちがう ことばだよ。 | objective(A+B+C): 短縮形 は 文法の ことば（縮 は 6年） |
| 705 | `phonics.tipJa` | 短縮形の まとめ: I have → I've、have not → haven't、who has → who's、it has → it's。それに take → took → taken。I've taken ～ / Who's taken ～? の ように つかうよ。 | みじかく した かたちの まとめ: I have → I've、have not → haven't、who has → who's、it has → it's。それに take → took → taken。I've taken ～ / Who's taken ～? の ように つかうよ。 | objective(A+B+C): おなじ |
| 701 | `teacher.segments[9].subtitleJa` | おとの じかん！ have は みじかく なるよ。I have は I've。you have は you've。we have は we've。they have は they've。しるしは もじが きえた めじるしだよ。 | おとの じかん！ have は みじかく なるよ。I have は I've。you have は you've。we have は we've。they have は they've。' の しるしは、もじが きえた ところに つくよ。 | A+B: しるし／めじるし の くりかえしで わかりにくい |
| 702 | `teacher.segments[0].subtitleJa` | こんにちは、たびびとの みんな！ ハルくんが みんなの おやつを かって きたよ。おいしそう！ でも… あれ？ ぼくたちの れっしゃは どこ？ | こんにちは、たびびとの みんな！ ハルくんが みんなの おやつを かって きたよ。おいしそう！ でも… あれ？ わたしたちの れっしゃは どこ？ | objective(C): はなして いるのは エマ先生（わたし） |
| 705 | `conversation.lines[4].ja` | しんぱい しないで。てつだいます。いっしょに えきいんさんに きこう。 | しんぱい しないで。てつだうよ。いっしょに えきいんさんに きこう。 | A+B: てつだいます と きこう が まざる（expressions の ja は てつだうよ） |
| 705 | `teacher.segments[7].subtitleJa` | ビリモ「きっぷを なくして しまって、れっしゃが もうすぐ でるんです！」 ハルくん「しんぱい しないで。てつだいます。いっしょに えきいんさんに きこう。」 | ビリモ「きっぷを なくして しまって、れっしゃが もうすぐ でるんです！」 ハルくん「しんぱい しないで。てつだうよ。いっしょに えきいんさんに きこう。」 | A+B: 会話と おなじ |
| 709 | `conversation.rolePlay.turns[0].answers[1].ja` | はい。くもカレーを ください。 | はい。クラウドカレーを ください。 | A+B: 会話・seg6 は クラウドカレー |
| 709 | `conversation.rolePlay.turns[0].answers[1].reply.ja` | くもカレー ですね。かしこまりました！ | クラウドカレー ですね。かしこまりました！ | A+B: おなじ |
| 711 | `conversation.rolePlay.turns[3].answers[1].en` | About thirty minutes by bus, I think. | About thirty minutes by subway, I think. | objective(A): ろせんずでは クリスタル・シティから スター・ステーションは ちかてつで 30ぷん |
| 711 | `conversation.rolePlay.turns[3].answers[1].ja` | バスで だいたい 30ぷん だと おもう。 | ちかてつで だいたい 30ぷん だと おもう。 | objective(A): おなじ |
| 712 | `teacher.segments[7].say` | I say, You're on the top bunk, Kiko. A bunk is a bed on top of another bed. Birimo asks, Where do I sleep? The bed next to mine, Birimo. | I say, You're on the top bunk, Kiko. A bunk is a bed on top of another bed. Birimo asks, Where do I sleep? I say, The bed next to mine, Birimo. | objective(C): 名前が ないと ビリモが じぶんで こたえた ように きこえる（会話では エマ先生） |
| 712 | `teacher.segments[7].subtitleEn` | I say, You're on the top bunk, Kiko. A bunk is a bed on top of another bed. Birimo asks, Where do I sleep? The bed next to mine, Birimo. | I say, You're on the top bunk, Kiko. A bunk is a bed on top of another bed. Birimo asks, Where do I sleep? I say, The bed next to mine, Birimo. | objective(C): 名前が ないと ビリモが じぶんで こたえた ように きこえる（会話では エマ先生） |
| 712 | `teacher.segments[7].subtitleJa` | わたし「キコは 2だんベッドの うえよ。」 bunk は ベッドの うえに ベッドが ある もの。ビリモ「ぼくは どこで ねるの？」 「わたしの となりの ベッドよ、ビリモ。」 | わたし「キコは 2だんベッドの うえよ。」 bunk は ベッドの うえに ベッドが ある もの。ビリモ「ぼくは どこで ねるの？」 わたし「わたしの となりの ベッドよ、ビリモ。」 | objective(C): おなじ |
| 714 | `conversation.rolePlay.turns[2].answers[1].ja` | アイス・パレスに いちばん いきたい。 | こおりの きゅうでんに いちばん いきたい。 | A+B: レッスンの ほかの ところは こおりの きゅうでん |
| 714 | `conversation.rolePlay.turns[2].answers[1].reply.ja` | アイス・パレス！ いいね！ | こおりの きゅうでん！ いいね！ | A+B: おなじ |
| 715 | `conversation.rolePlay.turns[1].answers[0].ja` | それから、アイス・パレスに いきます。 | それから、こおりの きゅうでんに いきます。 | A+B: expressions・会話は こおりの きゅうでん |
| 715 | `conversation.rolePlay.turns[1].answers[0].reply.ja` | アイス・パレス！ あたたかい ジャケットを もって いってね！ | こおりの きゅうでん！ あたたかい ジャケットを もって いってね！ | A+B: おなじ |
| 711 | `conversation.rolePlay.turns[4].answers[0].ja` | アイス・パレスまで どのくらい かかる？ | こおりの きゅうでんまで どのくらい かかる？ | A+B（L714・L715）と おなじ なまえに そろえる |
| 716 | `conversation.rolePlay.turns[2].answers[1].ja` | きょうは アイス・パレスに いきました。 | きょうは こおりの きゅうでんに いきました。 | A+B（L714・L715）と おなじ なまえに そろえる |
| 716 | `conversation.rolePlay.turns[2].answers[1].reply.ja` | アイス・パレス！ いいね！ | こおりの きゅうでん！ いいね！ | A+B（L714・L715）と おなじ |
| 715 | `conversation.rolePlay.turns[0].answers[0].reply.ja` | うん！ みじかい のりもの だね！ | うん！ すぐ つくね！ | objective(A): A short ride! の ちょくやくで「みじかい のりもの」は いみが ちがう |
| 715 | `conversation.rolePlay.turns[0].answers[1].reply.ja` | うん！ みじかい のりもの だね！ | うん！ すぐ つくね！ | objective(A): おなじ |
| 716 | `teacher.segments[1].say` | Today's goal. Write a travel blog. Day 1: I've arrived at Star Station! Today, I visited the Crystal Museum. And learn how to stay safe online. | Today's goal. Tell about your trip like a travel blog. Day 1: I've arrived at Star Station! Today, I visited the Crystal Museum. And learn how to stay safe online. | objective(A+B+C): 4年生に 文を かく かだいは しない → はなす |
| 716 | `teacher.segments[1].subtitleEn` | Today's goal. Write a travel blog. Day 1: I've arrived at Star Station! Today, I visited the Crystal Museum. And learn how to stay safe online. | Today's goal. Tell about your trip like a travel blog. Day 1: I've arrived at Star Station! Today, I visited the Crystal Museum. And learn how to stay safe online. | objective(A+B+C): 4年生に 文を かく かだいは しない → はなす |
| 716 | `teacher.segments[1].subtitleJa` | きょうの ゴール。たびの ブログを かこう。「1にちめ：スター・ステーションに ついたよ！ きょうは クリスタル ミュージアムに いったよ。」 それから ネットで あんぜんに すごす ほうほうも まなぼう。 | きょうの ゴール。たびの ブログみたいに たびの ことを はなそう。「1にちめ：スター・ステーションに ついたよ！ きょうは クリスタル ミュージアムに いったよ。」 それから ネットで あんぜんに すごす ほうほうも まなぼう。 | objective(A+B+C): おなじ |
| 716 | `teacher.segments[20].say` | Great blogging! You can write a travel blog with I've arrived and I visited. And you know how to stay safe online. Next, go and talk with Birimo! See you! | Great blogging! You can tell about your trip with I've arrived and I visited. And you know how to stay safe online. Next, go and talk with Birimo! See you! | objective(A+B+C): おなじ（はなせる ように なった） |
| 716 | `teacher.segments[20].subtitleEn` | Great blogging! You can write a travel blog with I've arrived and I visited. And you know how to stay safe online. Next, go and talk with Birimo! See you! | Great blogging! You can tell about your trip with I've arrived and I visited. And you know how to stay safe online. Next, go and talk with Birimo! See you! | objective(A+B+C): おなじ（はなせる ように なった） |
| 716 | `teacher.segments[20].subtitleJa` | すてきな ブログだったね！ I've arrived や I visited で たびの ブログが かけるね。ネットで あんぜんに すごす ほうほうも わかったね。このあと ビリモと おはなし してね！ またね！ | すてきな ブログだったね！ I've arrived や I visited で たびの ことを はなせるね。ネットで あんぜんに すごす ほうほうも わかったね。このあと ビリモと おはなし してね！ またね！ | objective(A+B+C): おなじ |
| 717 | `conversation.rolePlay.turns[1].answers[0].reply.en` | Great choice! It's 500 yen. | Great choice! It's three coins. | A+B+C: みせの かんばんは「ほしの キーホルダー 3コイン」（この ワールドは コイン） |
| 717 | `conversation.rolePlay.turns[1].answers[0].reply.ja` | いい えらびかた ですね！ 500えん です。 | いい えらびかた ですね！ コイン 3まい です。 | A+B+C: おなじ |
| 717 | `conversation.rolePlay.turns[1].answers[1].reply.en` | Great choice! It's 500 yen. | Great choice! It's three coins. | A+B+C: おなじ |
| 717 | `conversation.rolePlay.turns[1].answers[1].reply.ja` | いい えらびかた ですね！ 500えん です。 | いい えらびかた ですね！ コイン 3まい です。 | A+B+C: おなじ |
| 717 | `conversation.rolePlay.turns[2].answers[1].reply.en` | Yes! They're 800 yen. | Yes! They're five coins. | A+B+C: かんばんは「くもクッキー 5コイン」 |
| 717 | `conversation.rolePlay.turns[2].answers[1].reply.ja` | はい！ 800えん です。 | はい！ コイン 5まい です。 | A+B+C: おなじ |
| 718 | `conversation.rolePlay.turns[4].answers[0].reply.en` | I want to visit Canada! I've never been there. | I want to visit Argentina! I've never been there. | objective(B): マルコの ノートでは カナダは いった くに。つぎは アルゼンチンと かんこく |
| 718 | `conversation.rolePlay.turns[4].answers[0].reply.ja` | カナダに いって みたい です！ いった ことが ないので。 | アルゼンチンに いって みたい です！ いった ことが ないので。 | objective(B): おなじ |
| 718 | `conversation.rolePlay.turns[4].answers[1].reply.en` | Canada! I want to see the mountains there. | Argentina! I want to see the mountains there. | objective(B): おなじ |
| 718 | `conversation.rolePlay.turns[4].answers[1].reply.ja` | カナダ！ そこの やまを みたい です。 | アルゼンチン！ そこの やまを みたい です。 | objective(B): おなじ |
| 718 | `teacher.segments[8].say` | Here's the point. I went to Canada last year tells when. I've been to Canada means some time in my life. | Here's the point. I went to Canada last year tells when. I've been to Canada means at some time in my life. | objective(A): at が ぬけて いる |
| 718 | `teacher.segments[8].subtitleEn` | Here's the point. I went to Canada last year tells when. I've been to Canada means some time in my life. | Here's the point. I went to Canada last year tells when. I've been to Canada means at some time in my life. | objective(A): at が ぬけて いる |
| 719 | `conversation.lines[5].ja` | なぞなぞの どうくつに いった こと ある？ない？ぼくも ない！ | なぞときの どうくつに いった こと ある？ない？ぼくも ない！ | A+B: なまえを 1つに（ワールド25 は なぞときの どうくつ） |
| 719 | `teacher.segments[7].subtitleJa` | ビリモ「ニンバスしゃしょうが てがみを くれたよ。それに ふるい ちずも！」 リコちゃん「おおきな はてなマークの ついた どうくつが ある。」 ハルくん「なぞなぞの どうくつに いった こと ある？ ない？ ぼくも ない！」 | ビリモ「ニンバスしゃしょうが てがみを くれたよ。それに ふるい ちずも！」 リコちゃん「おおきな はてなマークの ついた どうくつが ある。」 ハルくん「なぞときの どうくつに いった こと ある？ ない？ ぼくも ない！」 | A+B: 会話と おなじ |
| 720 | `conversation.rolePlay.turns[5].answers[1].ja` | なぞなぞの どうくつに つづいてる！ | なぞときの どうくつに つづいてる！ | A+B: 会話・seg7・seg19・ワールド25 と おなじ |
| 720 | `conversation.rolePlay.turns[5].answers[1].reply.ja` | なぞなぞの どうくつ？ いこう！ | なぞときの どうくつ？ いこう！ | A+B: おなじ |
