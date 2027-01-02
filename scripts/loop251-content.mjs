// ループ 251: QA（ループ 250 スキャンの のこり 204 区切り L752〜L1200 ＋ ランダム 14〈5〜6年〉）の なおし（声 0）
//  - おはなしの 区切りで 黒板から 声に つづく 文が 字幕に ない もの（字幕 subtitleJa だけ）
//  - L866・L1106〜L1110 s10: フォニックスの Your turn の マイクの こたえ（黒板の はじめ 3 つ）を 先生が いう ことばに そろえる（黒板の ならび だけ・ことばは ぜんぶ say に ある → 声は かわらない）
// node scripts/loop251-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */
export const OPS = [
  [752,"teacher.segments.6.subtitleJa","ルル「こんにちは！","ルル「わたしは ルルの やく！ こんにちは！"],
  [752,"teacher.segments.7.subtitleJa","キコちゃん「ビリモは うたうの すき？」","キコちゃん「わたしは うたうのが すき。ビリモは うたうの すき？」"],
  [755,"teacher.segments.7.subtitleJa","キコちゃん「みんな、おめでとう！」","キコちゃん「わたしは ことりの やく。みんな、おめでとう！」"],
  [756,"teacher.segments.7.subtitleJa","ハルくん「ひとやすみ しよう。」","ハルくん「ひとやすみ しよう。それから また れんしゅう しよう。」"],
  [759,"teacher.segments.6.subtitleJa","わたしが「いま どんな きもち？」","わたしが「みんな、いい れんしゅう だったね！ いま どんな きもち？」"],
  [759,"teacher.segments.7.subtitleJa","ハルくん「ぼくは ほっと してる。」","ハルくん「ぼくは ほっと してる。けんの たたかいは たいへん だったけど、たのしかった。」"],
  [759,"teacher.segments.7.subtitleJa","そして ビリモ「きいた？ こだまが ほえかえしたよ！」","そして ビリモ「ありがとう！ きいた？ こだまが すこし ほえかえしたよ！」"],
  [761,"teacher.segments.7.subtitleJa","かく ことに したよ。」","かく ことに したよ。ぼくは ナレーターも やるね。」"],
  [761,"teacher.segments.7.subtitleJa","リコちゃん「げきは なんの はなしに する？」","リコちゃん「げきは なんの はなしに する？ ゆうかんな おひめさまが いいな。」"],
  [766,"teacher.segments.7.subtitleJa","こだまが「じゆう… じゆう…」","こだまが「じゆう… じゆう…」 さっきより すこし 大きく なったよ！"],
  [772,"teacher.segments.7.subtitleJa","ハルくん「ちいさく あるいて、ビリモ。つづけよう！」","ハルくん「ちいさく あるいて、ビリモ。とまらないで。つづけよう！」"],
  [774,"teacher.segments.6.subtitleJa","「ドアに かぎが かかってる！」","「ドアに かぎが かかってる！ だれか いますか？」"],
  [775,"teacher.segments.7.subtitleJa","「ほんとう？！ ありがとう！」","「ほんとう？！ ありがとう！ ちょっと こわかったんだ。」"],
  [776,"teacher.segments.7.subtitleJa","はなした ほうが いいね。」","はなした ほうが いいね。はやすぎる セリフも あったよ。」「いい かんがえだね。ふりかえると、もっと よく できるよ。」"],
  [777,"teacher.segments.6.subtitleJa","キコちゃんが よむ。「ナレーター","キコちゃん「みじかい だいほんを かいたの。」 そして よむ。「ナレーター"],
  [777,"teacher.segments.7.subtitleJa","それから セリフ。かんたん！","それから セリフ。かんたん！ 「すてき！ なまえを かいて、それから セリフ。8〜10 ぎょう かいて みてね。」"],
  [789,"teacher.segments.6.subtitleJa","わたし「ハルは がめんを","わたし「きょうは あめだね。ハルは がめんを"],
  [789,"teacher.segments.7.subtitleJa","わたし「いい バランスね。」","わたし「いい バランスね。目を やすめて、ストレッチ しましょう！」"],
  [791,"teacher.segments.7.subtitleJa","カピーおばあちゃんの やくね！」","カピーおばあちゃんの やくね！ ここには 10ねん すんで いるのよ。」"],
  [792,"teacher.segments.7.subtitleJa","えを かいて いるの。」","えを かいて いるの。わたしの スケッチブックを 見て！」"],
  [792,"teacher.segments.7.subtitleJa","りょうりして いるよ！」","りょうりして いるよ！ つまり、ずーっと！」"],
  [795,"teacher.segments.6.subtitleJa","わたし「ハルくん、はじめて ください。」","わたし「いずみやどの しゅみの よるへ ようこそ！ ハルくん、はじめて ください。」"],
  [795,"teacher.segments.7.subtitleJa","ハルくん「むずかしいけど だいすきです。」","ハルくん「むずかしいけど だいすきです。きいて くれて ありがとう！」"],
  [800,"teacher.segments.6.subtitleJa","ビリモ「ぼくは トトの やく。","ビリモ「やったー！ さあ、アドバイス ショーだ！ ぼくは トトの やく。"],
  [805,"teacher.segments.6.subtitleJa","わたし「だれから いく？」","わたし「おちつく プランを はっぴょう しましょう。だれから いく？」"],
  [805,"teacher.segments.7.subtitleJa","ビリモ「おなかが すいた ときは、たべる！」","ビリモ「おなかが すいた ときは、たべる！ これって おちつく プラン？」"],
  [810,"teacher.segments.7.subtitleJa","「みて！ にじが また でてる。」","「みて！ にじが また でてる。やまの むこうまで つづいてる。」"],
  [810,"teacher.segments.7.subtitleJa","わたし「にじを おいかけましょう！」","わたし「にじを おいかけましょう！ つぎは にじの はしよ！」"],
  [816,"teacher.segments.7.subtitleJa","「ビリモ、それで 4こ目よ！」","「ビリモ、それで 4こ目よ！ ともだちの ぶんも のこしてね。」"],
  [831,"teacher.segments.7.subtitleJa","いちばん よかった。」","いちばん よかった。わたしたちの げき、だいすき だった。」"],
  [833,"teacher.segments.6.subtitleJa","リコちゃん「きいて くれる？」","リコちゃん「ゆうじょうの スピーチを かいて いるの。きいて くれる？」"],
  [838,"teacher.segments.6.subtitleJa","リコちゃんが かくよ。「日本には","リコちゃん「日本の ことを かくね。」 そして かくよ。「日本には"],
  [838,"teacher.segments.7.subtitleJa","ハルくん「日本の ひとは","「ごはんの ことも かこう。」 ハルくん「日本の ひとは"],
  [843,"teacher.segments.8.subtitleJa","まいにち かおを あらうの。」","まいにち かおを あらうの。」「いい れいだね！」"],
  [847,"teacher.segments.8.subtitleJa","ちがう かんがえでも だいじょうぶ！","ちがう かんがえでも だいじょうぶ！ おたがいの はなしを きこう。"],
  [850,"teacher.segments.8.subtitleJa","やさしい ことばが ひかりを かがやかせるよ。","やさしい ことばが ひかりを かがやかせるよ。どちらの いけんも いいね！"],
  [851,"teacher.segments.6.subtitleJa","わたしが「おまつりに なにを","わたしが「しまの おまつりが もうすぐ。おまつりに なにを"],
  [851,"teacher.segments.7.subtitleJa","キコちゃん「ほんとうに そう おもう！ でも","キコちゃん「ほんとうに そう おもう！ きれい だもんね。でも"],
  [851,"teacher.segments.7.subtitleJa","リコちゃん「ビリモは どう？」","リコちゃん「さんせい。ちょうちんと たこ！ ビリモは どう？」"],
  [852,"teacher.segments.7.subtitleJa","ハルくん「りょうほう つくれるかも！」","ハルくん「どちらの アイデアも いいね。りょうほう つくれるかも！」"],
  [854,"teacher.segments.6.subtitleJa","リコちゃん「アイデアは 3つ。","リコちゃん「アイデアは 3つ。こうえん、うみべ、にわ。"],
  [854,"teacher.segments.6.subtitleJa","キコちゃん「うみべが いい ひとは","キコちゃん「いいたい ことは わかるけど、うみべも たのしいよ。うみべが いい ひとは"],
  [855,"teacher.segments.7.subtitleJa","かがくかんの ほうが いいと おもう。」","かがくかんの ほうが いいと おもう。じっけんが できるから。」"],
  [855,"teacher.segments.8.subtitleJa","ハルくん「たすうけつで きめよう。","ハルくん「みんな、ありがとう。たすうけつで きめよう。"],
  [855,"teacher.segments.8.subtitleJa","すいぞくかんを えらんだよ！」","すいぞくかんを えらんだよ！ いい かいぎ だったね！」"],
  [856,"teacher.segments.6.subtitleJa","ビリモ「ああ、『すごい』って いみなんだ！」","ビリモ「ああ、『すごい』って いみなんだ！」「そうだね。すごくて、あったかい！」"],
  [860,"teacher.segments.7.subtitleJa","「ケーキ？ ビリモ、それは ビリモでしょ！」","「ケーキ？ ビリモ、それは アンカーじゃ なくて ビリモでしょ！」"],
  [861,"teacher.segments.6.subtitleJa","きょうは ビリモが ピップの やく。","きょうは ビリモが ピップの やく。「とうだい しんぶんの ために、事実と 意見を わけよう！」"],
  [864,"teacher.segments.6.subtitleJa","ハルくんが よむよ。「これは","ハルくん「この こうこくを 見て。」 そして よむよ。「これは"],
  [865,"teacher.segments.7.subtitleJa","それで いいんです。」","それで いいんです。いつも やさしいから、そう おもうの。」"],
  [869,"teacher.segments.6.subtitleJa","ビリモ「まず ランプの へやに いこう！」","ビリモ「おわかれ ツアーへ ようこそ！ まず ランプの へやに いこう！」"],
  [869,"teacher.segments.6.subtitleJa","としょしつから はじめよう。」","としょしつから はじめよう。1かいに あるから。」"],
  [869,"teacher.segments.7.subtitleJa","キコちゃん「うん、そのとおり。」","キコちゃん「うん、そのとおり。それから 1かいずつ のぼって いけるよ。」"],
  [870,"teacher.segments.6.subtitleJa","リコちゃんが しかい。「きょうの テーマは","リコちゃんが しかい。「はなしあい ショーへ ようこそ！ きょうの テーマは"],
  [870,"teacher.segments.6.subtitleJa","アンカーの え！」","アンカーの え！ ペル船長が ずっと とって おけるよ。」"],
  [870,"teacher.segments.7.subtitleJa","いちばん おおいのは え！」","いちばん おおいのは え！ みんな、ありがとう。」"],
  [876,"teacher.segments.7.subtitleJa","ものに するのが しごと。」","ものに するのが しごと。子どもたちと いっしょに ためしても いるよ。」"],
  [877,"teacher.segments.7.subtitleJa","キコちゃん「ロボットを なおす ひとだよ。」","キコちゃん「ロボットを なおす ひとだよ。あの 女の ひとは ロボットの うでを なおして いるね。」"],
  [880,"teacher.segments.6.subtitleJa","ハルくん「うみを きれいに する ひとに なりたい。」","ハルくん「うみを きれいに する ひとに なりたい。きれいな うみが ほしいんだ。」"],
  [882,"teacher.segments.8.subtitleJa","「わたしの アイデアは、ついて くる かばん。」","「わたしの アイデアは、ついて くる かばん。シェルさんは もたなくて いいの。」"],
  [884,"teacher.segments.6.subtitleJa","キコちゃん「たいへん！」","キコちゃん「たいへん！ かばんが にわに はいって いく！」"],
  [884,"teacher.segments.8.subtitleJa","ビリモが よろこぶ。「こんどは","ビリモが よろこぶ。「ぼくが シェルさんの やく！ 見て！ こんどは"],
  [887,"teacher.segments.6.subtitleJa","キコちゃん「どこにでも がめんが ある！」","キコちゃん「どこにでも がめんが ある！ かべにも、バスにも、テーブルにも！」"],
  [890,"teacher.segments.7.subtitleJa","「どちらの がわにも いい りゆうが あるね。」","「どちらの がわにも いい りゆうが あるね。みんな、ありがとう。」"],
  [897,"teacher.segments.7.subtitleJa","リコちゃん「山に うえたんだって。」","リコちゃん「山に うえたんだって。1日に 300本も！」"],
  [910,"teacher.segments.8.subtitleJa","こちらへ どうぞ。」 すると、","こちらへ どうぞ。」 わたし「すてきな ガイドさん！ きいて、オールド・トックが なって いる。」 すると、"],
  [915,"teacher.segments.8.subtitleJa","ほしの がっこうへ ようこそ！」","ほしの がっこうへ ようこそ！ ぼうえんきょうを のぞいて みて！」"],
  [922,"teacher.segments.8.subtitleJa","ハルくん「ゆうきが あって、がまんづよかったから。」","ハルくん「ゆうきが あって、がまんづよかったから。ヘレンが ことばを おぼえるのを たすけたんだ。」"],
  [925,"teacher.segments.6.subtitleJa","わたし「だれが さいしょに やる？」","わたし「ヒーロー はっぴょうかいへ ようこそ！ だれが さいしょに やる？」"],
  [928,"teacher.segments.6.subtitleJa","1950ねんに うまれた。」","1950ねんに うまれた。いつも やさしいから、そんけいして いるの。」"],
  [929,"teacher.segments.8.subtitleJa","リコちゃん「わたしたちが ついた とき、","リコちゃん「ときの げきじょうを おぼえてる？ わたしたちが ついた とき、"],
  [933,"teacher.segments.7.subtitleJa","フェン「じめんの 下から くるんだ。」","フェン「じめんの 下から くるんだ。ひとしずく ひとしずくが おくりものだよ！」"],
  [936,"teacher.segments.7.subtitleJa","みずじゃ なくて しぼうなんだ。」","みずじゃ なくて しぼうなんだ。よく ある まちがいだよ！」"],
  [939,"teacher.segments.7.subtitleJa","キコちゃん「ホッキョクギツネは どう？」","キコちゃん「ホッキョクギツネは どう？ みみが とても ちいさいよ！」"],
  [949,"teacher.segments.8.subtitleJa","わたしが つけたす。「でも","わたしが つけたす。「そのとおり。でも"],
  [972,"teacher.segments.7.subtitleJa","ハルくん「あっ、おもちゃばこが","ハルくん「げんかんと うらぐち。あっ、おもちゃばこが"],
  [987,"teacher.segments.7.subtitleJa","ビリモ「かいだんを つかう？","ビリモ「ぼく、やどの おきゃくさんの やく！ かいだんを つかう？"],
  [988,"teacher.segments.6.subtitleJa","「ハル、あなたの ぼうさいの やくそくは なに？」","「やくそくを はっぴょう しあおう。ハル、あなたの ぼうさいの やくそくは なに？」"],
  [1002,"teacher.segments.7.subtitleJa","キコちゃん「リコ、カーテンを しめて もらえる？」","キコちゃん「リコ、カーテンを しめて もらえる？ 日が 目に はいって まぶしいの。」"],
  [1010,"teacher.segments.6.subtitleJa","リコちゃん「もんだい かいけつ！」","リコちゃん「ありがとう。もんだい かいけつ！ さあ、カードを わたそう。」"],
  [1010,"teacher.segments.7.subtitleJa","キコちゃんが カードを わたすよ。「たすけて","キコちゃんが カードを わたすよ。「この カードを どうぞ。たすけて"],
  [1012,"teacher.segments.7.subtitleJa","わたしが「おかんじょうを","わたしが「とても おいしかったです。おかんじょうを"],
  [1017,"teacher.segments.6.subtitleJa","わたし「どの ツアーを えらぶ？」","わたし「パンフレットを 読んで。どの ツアーを えらぶ？」"],
  [1017,"teacher.segments.6.subtitleJa","リコちゃん「やく 2じかん かかるよ。」","リコちゃん「やく 2じかん かかるよ。てっぺんからの ながめは 町で いちばん！」"],
  [1021,"teacher.segments.6.subtitleJa","ここに あつまって 話しあうのよ。」","ここに あつまって 話しあうのよ。まるく すわると、みんなが おたがいの かおを 見られるの。」"],
  [1021,"teacher.segments.7.subtitleJa","キコちゃん「いちぶは さんせい。でも ちょっと きんちょう しちゃう。」","キコちゃん「いちぶは さんせい。すてき だけど、みんなに 見られながら 話すと ちょっと きんちょう しちゃう。」"],
  [1022,"teacher.segments.6.subtitleJa","じぶんの ふくを えらぶのが すき。」","じぶんの ふくを えらぶのが すき。じぶんらしさが 出るから。」"],
  [1027,"teacher.segments.6.subtitleJa","まぜた チームも つくらない？」","まぜた チームも つくらない？ 大きい 子も 小さい 子も いっしょに あそべるよ。」"],
  [1027,"teacher.segments.7.subtitleJa","でも 小さい 子は きんちょう するかも。」","でも 小さい 子は きんちょう するかも。だから 上の 子は やさしく してね。」"],
  [1028,"teacher.segments.6.subtitleJa","トムを からかうの。","トムを からかうの。いじわるを して いる 人を 見たら、なんて いえる？"],
  [1030,"teacher.segments.6.subtitleJa","かかげるよ。「これが","かかげるよ。「みなさん、こんにちは。これが"],
  [1030,"teacher.segments.6.subtitleJa","リコちゃん「1つめ、","リコちゃん「アイデアは 3つ あります。1つめ、"],
  [1030,"teacher.segments.7.subtitleJa","「どの アイデアが いちばん だいじ？」","「どの アイデアが いちばん だいじ？ どうして？」"],
  [1030,"teacher.segments.7.subtitleJa","見て！ 2まいめの","見て！ こえの きが ひかってる。2まいめの"],
  [1031,"teacher.segments.6.subtitleJa","「あなたに とって いちばん","「子どもには 学ぶ けんりと あそぶ けんりが あるよ。あなたに とって いちばん"],
  [1033,"teacher.segments.7.subtitleJa","リコちゃん「うん。かぞくは チームだから。」","リコちゃん「うん。かぞくは チームだから。たとえば、わたしは まいあさ しょくぶつに 水を やって いるよ。」"],
  [1033,"teacher.segments.7.subtitleJa","小さな しごとで じゅうぶんだよ。」","小さな しごとで じゅうぶんだよ。しゅくだいの じかんも ひつようだから。」"],
  [1035,"teacher.segments.7.subtitleJa","ほかの 人の 話を きく べきです。」","ほかの 人の 話を きく べきです。たとえば 話しあいでは、手を あげて まちます。」"],
  [1035,"teacher.segments.7.subtitleJa","キコちゃんも いうよ。「あそぶ","キコちゃんも いうよ。「いちぶは さんせい。きく ことは 大切。でも ボールを わける ことも 大切だよ。あそぶ"],
  [1039,"teacher.segments.7.subtitleJa","キコちゃん「わたしは 花に とうひょう したけど、地図も いいね。」","キコちゃん「わたしは 花に とうひょう したの。えきが はいいろに 見えるから。でも 地図も いいね。おきゃくさんが まよわないから。」"],
  [1049,"teacher.segments.6.subtitleJa","「いちばん すきだった ことは なに？」","「ちえの ぎじどうで いちばん すきだった ことは なに？」"],
  [1049,"teacher.segments.8.subtitleJa","ハルくんが よむよ。「しんかいの みやこ！」","ハルくんが よむよ。「ちいさな ドームが ひかってる。『しんかいの みやこ！』だって。」"],
  [1057,"teacher.segments.6.subtitleJa","ハルくん「どこで じょうほうを","ハルくん「ダイオウイカに ついて しらべたいな。どこで じょうほうを"],
  [1059,"teacher.segments.8.subtitleJa","ビリモ「これからは","ビリモ「しまった！ しんじる ところ だった。これからは"],
  [1062,"teacher.segments.6.subtitleJa","ひれの タコ？」","ひれの タコ？ かっこいい！」"],
  [1062,"teacher.segments.6.subtitleJa","リコちゃん「それは こまかい ことだと おもう。」","リコちゃん「かっこいいけど、それは こまかい ことだと おもう。見出しには、しんかいには わたしたちの たすけが ひつようって かいて あるよ。」"],
  [1065,"teacher.segments.6.subtitleJa","光を つかって えさを つかまえるの。」","光を つかって えさを つかまえるの。じっと して まって いるんだ。」"],
  [1065,"teacher.segments.7.subtitleJa","すごく いい まとめ だったよ。」","すごく いい まとめ だったよ。こんどは ぼくの ばん！ だいじな ことは、ダイオウイカは ほんとうに 大きいって こと。」"],
  [1068,"teacher.segments.6.subtitleJa","ビリモ「あんまり！ グラフが","ビリモ「あんまり！ うしろの れつ だから、グラフが"],
  [1079,"teacher.segments.6.subtitleJa","「ここで なにを 学んだ？」","「しんかいの みやこの ツアーも これで さいご。ここで なにを 学んだ？」"],
  [1084,"teacher.segments.6.subtitleJa","3 かい おなじ ことが おこるね。」","3 かい おなじ ことが おこるね。どうしてかな？」"],
  [1092,"teacher.segments.6.subtitleJa","ハルくんが わらう。「あきない？」","ハルくんが わらう。「ずっと？ パンケーキに あきない？」"],
  [1092,"teacher.segments.7.subtitleJa","リコちゃん「キコちゃんは なにが","リコちゃん「おもしろすぎる！ キコちゃんは なにが"],
  [1092,"teacher.segments.7.subtitleJa","ねがいだね！」 水が きらきら！","ねがいだね！ 見て、水が きらきら！」"],
  [1094,"teacher.segments.7.subtitleJa","きいた ことが なかったのよ。」","きいた ことが なかったのよ。そうぞう できる？」"],
  [1095,"teacher.segments.6.subtitleJa","リコちゃんが 三つの ねがいを いうよ。","リコちゃんが 三つの ねがいを いうよ。「ねがいが 三つ あったら、空とぶ じてんしゃと、じぶんの へやの としょかんと、みんなの ための はれの 日を おねがい するな。」"],
  [1095,"teacher.segments.6.subtitleJa","みんな 外で あそべるから。」","みんな 外で あそべるから。だれの ピクニックも 雨で だめに ならないよ！」"],
  [1101,"teacher.segments.6.subtitleJa","リコちゃん「とりはだが たって きた！」","リコちゃん「とりはだが たって きた！ それって なんだったの？」"],
  [1103,"teacher.segments.6.subtitleJa","「で、どう だった？」","「これで ぼくの お話は おしまい！ で、どう だった？ しょうじきに いってね！」"],
  [1104,"teacher.segments.8.subtitleJa","ビリモ「ぼくの りゅうは 火山みたいに","ビリモ「ぼくも お話を かえるよ。ぼくの りゅうは ただ くしゃみ したんじゃない。火山みたいに"],
  [1112,"teacher.segments.7.subtitleJa","ハートの おかに のぼりたい！」","ハートの おかに のぼって、にじを ちかくで 見たい！」"],
  [1113,"teacher.segments.6.subtitleJa","ビスケットが くつしたを もって にげて いくよ。","ビスケットが くつしたを もって にげて いくよ。ビリモ「おーい！ ビスケット、もどって きて！ それ ぼくの くつした！」"],
  [1117,"teacher.segments.6.subtitleJa","キコちゃん「もし 手が ふるえたら","キコちゃん「土曜日が すごく しんぱい。もし 手が ふるえたら"],
  [1120,"teacher.segments.6.subtitleJa","リコちゃん「わたしの 絵が","リコちゃん「ああ、キコちゃん、すごく おちこんでるの。わたしの 絵が"],
  [1121,"teacher.segments.7.subtitleJa","「どうして しんじて くれないの？」","「でも 左の ほうが はやいんだ！ どうして しんじて くれないの？」"],
  [1121,"teacher.segments.7.subtitleJa","リコちゃん「どうして きいて くれないの？」","リコちゃん「どうして きいて くれないの？ わたしの かんがえを きいても くれなかったじゃない！」"],
  [1122,"teacher.segments.6.subtitleJa","きずつける つもりは なかったんだ。」","きずつける つもりは なかったんだ。リコの かんがえも ちゃんと たいせつだよ。はやく いずみに つきたかった だけなんだ。」"],
  [1122,"teacher.segments.7.subtitleJa","どなる つもりは なかったの。」","どなる つもりは なかったの。ごめんね。」"],
  [1123,"teacher.segments.7.subtitleJa","せつめい できたよね。」","せつめい できたよね。すぐに カッと なっちゃった。」"],
  [1123,"teacher.segments.7.subtitleJa","それから りゆうを いうよ。左の みちは","それから りゆうを いうよ。ローワンおばあさんが いってたの。左の みちは 川の そばで"],
  [1124,"teacher.segments.6.subtitleJa","リコちゃん「いいね！」","リコちゃん「いいね！ それなら みちも いっしょに えらべるね。」"],
  [1124,"teacher.segments.7.subtitleJa","おひさまの ひかりが ふって くる。","おひさまの ひかりが ふって くる。キコちゃん「見て！ きりが はれて いく！ また ハートの おかが 見えるよ！」"],
  [1128,"teacher.segments.5.subtitleJa","リコちゃん「なかよし ベンチが あれば いいな。","リコちゃん「はずかしがりやなんだと 思う。なかよし ベンチが あれば いいな。ほかの 子たちが 来て くれるから。"],
  [1135,"teacher.segments.7.subtitleJa","ハルくん「雨の 日は","ハルくん「ぼくの しつもんは 長い 道のりの こと。雨の 日は"],
  [1142,"teacher.segments.6.subtitleJa","「あっ、もう 1 口も","「ごはん、めん、パンケーキ… あっ、もう 1 口も"],
  [1142,"teacher.segments.7.subtitleJa","ハルくん「食べものの やく","ハルくん「サムが びっくりする ことを おしえて くれたよ。食べものの やく"],
  [1142,"teacher.segments.7.subtitleJa","キコちゃん「すごい りょうだね。」","キコちゃん「え、ほんとう？ 3 分の 1？ すごい りょうだね。」"],
  [1146,"teacher.segments.7.subtitleJa","「どうして 売りにくいの？」","「おもしろいね。でも ティアゴさんは こういう にんじんは 売りにくいって いうんだ。どうして？」"],
  [1147,"teacher.segments.6.subtitleJa","「どうして お店は","「サムの おばさんの お店は ときどき 食べものを すてるんだって。どうして お店は"],
  [1148,"teacher.segments.6.subtitleJa","ビリモ「鼻の 上に","ビリモ「リアムの 水の ボトル、すごく かるい！ 鼻の 上に"],
  [1154,"teacher.segments.7.subtitleJa","リコちゃん「生徒が じゅんばんに できるよ。」","リコちゃん「生徒が じゅんばんに できるよ。クラスごとに 1 週間に 1 日、水やりを すれば いい。」"],
  [1154,"teacher.segments.7.subtitleJa","でも 夏休みは？」","でも 夏休みは？ その ときは 学校に だれも いないよ。」"],
  [1154,"teacher.segments.7.subtitleJa","ハルくんは かんがえる。「おうちの","ハルくんは かんがえる。「うーん、むずかしい しつもんだね。おうちの"],
  [1159,"teacher.segments.6.subtitleJa","ハルくん「ぼくの ポスターが いちばん！」","ハルくん「ぼくの ポスターが いちばん！ みんなに れいぞうこの ことを しって もらわなきゃ。」"],
  [1160,"teacher.segments.6.subtitleJa","ステップ 1、公民館に きいて みる。","ステップ 1、公民館に ふるい れいぞうこを つかえるか きいて みる。"],
  [1160,"teacher.segments.6.subtitleJa","ステップ 2、ポスターと わたしの 歌。","ステップ 2、ポスターを つくって、わたしの 歌を れんしゅう。"],
  [1160,"teacher.segments.6.subtitleJa","ステップ 3、わけあい","ステップ 3、おうちの 人たちと いっしょに わけあい"],
  [1173,"teacher.segments.6.subtitleJa","「できる ことリストを つくりましょう！」","「できる ことリストを つくりましょう！ まえは できなかったけど、いまは できる ことは なに？」"],
  [1173,"teacher.segments.7.subtitleJa","たくさん まなんだよ。」","たくさん まなんだよ。英語で 気もちも 話せるように なったの。」"],
  [1178,"teacher.segments.6.subtitleJa","went じゃなくて goed って いってた。","went じゃなくて goed、ate じゃなくて eated って いってた。"],
  [1178,"teacher.segments.7.subtitleJa","ハルくん「なにが たすけに なった？」","ハルくん「え、ほんとう？ いつも おちついて 見えるのに。なにが たすけに なった？」"],
  [1180,"teacher.segments.6.subtitleJa","「わあ、すごく 小さい！」","「わあ、すごく 小さい！ 見て、下に fish って 書いて あるよ。」"],
  [1181,"teacher.segments.7.subtitleJa","まいしゅう 友だちと うたって います。」","まいしゅう 友だちと うたって います。リコちゃんと お話を 読むのも 大すきです。」"],
  [1181,"teacher.segments.8.subtitleJa","ビリモが とびこんで「どんな","ビリモが とびこんで「いいね！ こんどは ぼくが めんせつかん！ どんな"],
  [1182,"teacher.segments.6.subtitleJa","赤い リードが ついて います。」","赤い リードが ついて います。犬は とても うれしそうです。」 ビリモ「ぼく、めんせつかん やるね！ 絵を 見て ください。」"],
  [1184,"teacher.segments.7.subtitleJa","ビリモ「おっと！ すきな","ビリモ「おっと！ 口に パンケーキが 入ってた。すきな"],
  [1184,"teacher.segments.7.subtitleJa","花が また さくから。」","花が また さくし、あたたかいから。」"],
  [1184,"teacher.segments.8.subtitleJa","イルカを えらぶと 思う。」","イルカを えらぶと 思う。イルカは かしこくて、およぐのが 大すきだから。」"],
  [1186,"teacher.segments.6.subtitleJa","小さな ひかりが のぼるよ。」","小さな ひかりが のぼるよ。だれから いく？」"],
  [1186,"teacher.segments.7.subtitleJa","ほかの 国の ぶんかを しりたいから。」","ほかの 国の ぶんかを しりたいし、その 国の ことばで お話を 読みたいから。」"],
  [1187,"teacher.segments.6.subtitleJa","キコちゃんは わらって「とっても おしゃれ！」","キコちゃんは わらって「とっても おしゃれ！ リコちゃんは 20 さいに なる ころには なにを したい？」"],
  [1187,"teacher.segments.8.subtitleJa","ハルくんは 大学で","ハルくん「キコに ぴったりだね。」 ハルくんは 大学で"],
  [1190,"teacher.segments.6.subtitleJa","キコちゃん「ゆめの フェアへ ようこそ！」","キコちゃん「ゆめの フェアへ ようこそ！ ハルくん、ブースの ことを おしえて。」"],
  [1190,"teacher.segments.7.subtitleJa","キコちゃんは おんがくの 先生に なりたいんだって。","キコちゃんは おんがくの 先生に なって、せかいの 子どもたちと フルートを ふきたいんだって。"],
  [1190,"teacher.segments.8.subtitleJa","そして わたしが「ゆめは","そして わたしが「ここの ゆめは どれも すてき。ゆめは"],
  [1193,"teacher.segments.6.subtitleJa","わたしが きくよ。「だれが スピーチを する？」","わたしが きくよ。「セレストが、みんなの だれかに そつぎょうの スピーチを して ほしいって。だれが する？」"],
  [1193,"teacher.segments.6.subtitleJa","「わたし？ ほんとうに？」","「わたし？ ほんとうに？ できるか わからないよ。」"],
  [1193,"teacher.segments.7.subtitleJa","みんなで てつだうから。」","みんなで てつだうから。さいしょに なにを いいたい？」"],
  [1194,"teacher.segments.8.subtitleJa","きんちょう しても だいじょうぶ。」","きんちょう しても だいじょうぶ。わたしも 発表の まえは いつも どきどき するよ。」"],
  [1194,"teacher.segments.8.subtitleJa","ビリモ「ぜんぶ きこえたよ！」","ビリモ「ぜんぶ きこえたよ！ いちばん うしろの れつからでも！ とりはだが たったよ！」"],
  [1195,"teacher.segments.8.subtitleJa","キコちゃん「ビリモは ずっと","キコちゃん「それに つらい 日は いつも げんきづけて くれたよね。ビリモは ずっと"],
  [1195,"teacher.segments.9.subtitleJa","ありがとうの ひかりが ともったよ！","ありがとうの ひかりが ともったよ！ セレストが「かがやきつづけて！」って。"],
  [1198,"teacher.segments.7.subtitleJa","ハルくん「ことばが あると、","ハルくん「いい れいだね。ぼくの りゆうは すこし ちがうよ。ことばが あると、"],
  [1199,"teacher.segments.6.subtitleJa","ハルくん「そつぎょうの","ハルくん「見て、星が いっぱい。そつぎょうの"],
  [1200,"teacher.segments.7.subtitleJa","6 本目の すじが ひかった！","6 本目の すじ、はじまりの ひかりが ともった！"],
  [1109,"teacher.segments.10.slide.items",null,["stumble","whoosh","nervously","as quiet as a mouse","The thing under the bed was not a monster, but a puppy"]],
  [1106,"teacher.segments.10.slide.items",null,["glance","sizzle","gently","as cold as ice","She had never seen the sea before, and now it was right in front of her"]],
  [1107,"teacher.segments.10.slide.items",null,["wander","rustle","curiously","as light as a feather","Little by little, the fog cleared, and they saw the castle"]],
  [1108,"teacher.segments.10.slide.items",null,["grin","drip","proudly","sleep like a log","He reached into his pocket and pulled out a glowing stone"]],
  [1110,"teacher.segments.10.slide.items",null,["glimmer","creak","bravely","like a shooting star","The voice in the dark whispered one word, welcome"]],
  [866,"teacher.segments.10.slide.items",null,["I strongly believe it","Wait for me","strongly","for"]],
];

function main() {
  let changed = 0;
  const raws = new Map();
  const readRaw = (f) => {
    if (!raws.has(f)) {
      const s = readFileSync(f, "utf8");
      raws.set(f, { s: s.replace(/\r\n/g, "\n"), crlf: s.includes("\r\n"), changed: false });
    }
    return raws.get(f);
  };
  for (const [w, n, from, to] of RP_OPS) {
    const r = readRaw(RP(w));
    const start = r.s.indexOf(`L(${n},`);
    if (start < 0) throw new Error(`L${n} が ${RP(w)} に ない`);
    let end = r.s.indexOf("\n  L(", start + 1);
    if (end < 0) end = r.s.length;
    const body = r.s.slice(start, end);
    if (!body.includes(from)) {
      if (body.includes(to)) continue;
      throw new Error(`L${n}: "${from.slice(0, 60)}" が ない`);
    }
    r.s = r.s.slice(0, start) + body.split(from).join(to) + r.s.slice(end);
    r.changed = true;
    changed++;
    console.log(`${RP(w)} L${n}`);
  }
  for (const [f, from, to] of FILE_OPS) {
    const r = readRaw(f);
    const n = r.s.split(from).length - 1;
    if (n === 0) {
      if (r.s.includes(to)) continue;
      throw new Error(`${f}: "${from.slice(0, 60)}" が ない`);
    }
    if (n > 1) throw new Error(`${f}: "${from.slice(0, 60)}" が ${n} か所`);
    r.s = r.s.replace(from, to);
    if (f.endsWith(".json")) JSON.parse(r.s);
    r.changed = true;
    changed++;
    console.log(f);
  }
  if (!DRY) for (const [f, r] of raws) if (r.changed) writeFileSync(f, r.crlf ? r.s.replace(/\n/g, "\r\n") : r.s);

  const files = new Map();
  function load(f) {
    if (!files.has(f)) {
      const raw = readFileSync(f, "utf8");
      files.set(f, { crlf: raw.includes("\r\n"), json: JSON.parse(raw), changed: false });
    }
    return files.get(f);
  }
  const lessonOf = (n) => {
    const file = load(W(Math.ceil(n / 30)));
    const lesson = file.json.lessons.find((l) => l.lessonNo === n);
    if (!lesson) throw new Error(`L${n} not found`);
    return { file, lesson };
  };
  for (const [n, path, from, to] of OPS) {
    const { file, lesson } = lessonOf(n);
    const keys = path.split(".");
    let parent = lesson;
    for (const k of keys.slice(0, -1)) parent = parent?.[k];
    const last = keys.at(-1);
    const cur = parent?.[last];
    // ループ 244: ownAnswer は まだ ない キー（あたらしく つける）
    if (cur === undefined && !(last === "ownAnswer" && to === true && parent && typeof parent.say === "string")) throw new Error(`L${n} ${path}: not found`);
    if (from === null) {
      if (JSON.stringify(cur) === JSON.stringify(to)) continue;
      parent[last] = to;
    } else {
      if (typeof cur !== "string") throw new Error(`L${n} ${path}: not a string`);
      if (!cur.includes(from) || (to.includes(from) && cur.includes(to))) {
        if (cur.includes(to)) continue;
        throw new Error(`L${n} ${path}: "${from}" が ない: ${cur}`);
      }
      parent[last] = cur.replace(from, to);
    }
    file.changed = true;
    changed++;
    console.log(`L${n} ${path}`);
  }
  if (!DRY) for (const [f, file] of files) {
    if (!file.changed) continue;
    let s = JSON.stringify(file.json, null, 2) + "\n";
    if (file.crlf) s = s.replace(/\n/g, "\r\n");
    writeFileSync(f, s);
  }
  console.log(`${DRY ? "dry: " : ""}${changed} かえた`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
