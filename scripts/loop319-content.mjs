// ループ 319: 47 かいめの ランダム QA（22 レッスン）の なおし（声 0・字幕 ＋ ロールプレイ 日本語）
//  - L640／L709／L765／L803／L965／L970／L1026／L1200／L684／L716／L852／L891／L1032／L1036 ほか: きょうの 文を レッスンの ほかと おなじに
//  - L1064 えさ → 食べもの・L816 ごはんを まるめた たべもの・L694 あって いますか・L606 はっきり きこえる・L751／L852 しつもん ― こたえ を 1つの「」に
//  - ロールプレイ 日本語（L709／L816／L965／L970／L1026／L1064／L1200／L684／L716／L751／L852／L891／L1032／L1127）
// node scripts/loop319-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  // L709: I'll have ～, please. = ～に します (school/s1/s6/s14/CONV) — all three "I'll have" lines of the block
  [24, 709, "はい。サンドイッチセットを ください。", "はい。サンドイッチセットに します。"],
  [24, 709, "はい。クラウドカレーを ください。", "はい。クラウドカレーに します。"],
  [24, 709, "はい！ カレーと めんを ください！", "はい！ カレーと めんに します！"],
  // L816: Onigiri is a kind of rice ball. = おにぎりは ごはんを まるめた たべものの いっしゅだよ。 (school/s1/s6/s14/CONV)
  [28, 816, "おにぎりは ごはんの ボールみたいな ものだよ。", "おにぎりは ごはんを まるめた たべものの いっしゅだよ。"],
  [28, 816, "ごはんの ボール？ かっこいい！", "ごはんを まるめた たべもの？ かっこいい！"],
  // L965: Japan is where four plates meet, so ... = 4つの プレートが であう ところ だから (school/s8/s16/CONV) — all lines of the block
  [33, 965, "にほんは 4つの プレートが あつまる ところ なので、かざんが たくさん あります。\"", "にほんは 4つの プレートが であう ところ だから、かざんが たくさん あります。\""],
  [33, 965, "にほんは 4つの プレートが あつまる ところ なので、かざんや おんせんが", "にほんは 4つの プレートが であう ところ だから、かざんや おんせんが"],
  [33, 965, "4つの プレートが あつまるの？ しらなかった！", "4つの プレートが であうの？ しらなかった！"],
  // L970: buzzer = ブザー (vocab/s3/s6/s11/tpr); RP said はやおし ボタン (both lines)
  [33, 970, "すばらしい！ はやおし ボタンに てを おいて！", "すばらしい！ ブザーに てを おいて！"],
  [33, 970, "よし！ はやおし ボタンに てを おいて！", "よし！ ブザーに てを おいて！"],
  // L1026: Maybe they don't know that ～. = もしかしたら … しらないのかも (school/s7/s16/CONV) — both lines of the block
  [35, 1026, "たぶん、ほかの こたちも あそびたいって しらないんだと おもう。", "もしかしたら、ほかの こたちも あそびたいって しらないのかも しれないと おもう。"],
  [35, 1026, "たぶん、ほかの こたちも あそびたいって しらないんだよ。", "もしかしたら、ほかの こたちも あそびたいって しらないのかも。"],
  // L1064: Take notes: glow, food, dark. = メモを とろう：ひかる、たべもの、くらい。 (school/s1/s20/CONV); RP said メモ、ひかる、えさ、くらい — all lines
  [36, 1064, "\"メモ、ひかる、えさ、くらい。\"", "\"メモを とろう：ひかる、たべもの、くらい。\""],
  [36, 1064, "キーワード だけ。メモ、ひかる、えさ、くらい。", "キーワード だけ。メモを とろう：ひかる、たべもの、くらい。"],
  [36, 1064, "ひかる、えさ、くらい みたいに。", "ひかる、たべもの、くらい みたいに。"],
  [36, 1064, "ひかる、えさ、くらい。わかった！", "ひかる、たべもの、くらい。わかった！"],
  // L1200: Wherever we go, we'll go together! = どこへ いっても、いっしょに いこう！ (school/s1/s8/s15/s19/CONV); will appear = あらわれる (school/s8/s17/s18/CONV)
  [40, 1200, "どこへ いっても、みんな いっしょ だよ！ ここから はじめよう。", "どこへ いっても、いっしょに いこう！ ここから はじめよう。"],
  [40, 1200, "まなびつづけると、ばしょが うかんで くるから。", "まなびつづけると、ばしょが あらわれるから。"],
  // L684: green and strong = みどりで じょうぶ (s6/s18/CONV); notes = きろく (s6/CONV)
  [23, 684, "2つの まめの しょくぶつの メモを みよう。", "2つの まめの しょくぶつの きろくを みて みよう。"],
  [23, 684, "\"みどりで げんき だったよ。\"", "\"みどりで じょうぶ だったよ。\""],
  [23, 684, "\"みどりで げんき！ ぼくみたい！\"", "\"みどりで じょうぶ！ ぼくみたい！\""],
  // L716: Day 1: I've arrived … = ついたよ / Today, I visited … = いったよ (school/s14/s15/CONV)
  [24, 716, "1にちめ：スター・ステーションに つきました！", "1にちめ：スター・ステーションに ついたよ！"],
  [24, 716, "きょうは クリスタル・ミュージアムに いきました。", "きょうは クリスタル ミュージアムに いったよ。"],
  [24, 716, "きょうは こおりの きゅうでんに いきました。", "きょうは こおりの きゅうでんに いったよ。"],
  // L751: Where do we sit? = どこに すわるの？ / Sit in the front row. = いちばん まえの れつに (school/s7/s16/CONV)
  [26, 751, "\"どこに すわれば いいの？\"", "\"どこに すわるの？\""],
  [26, 751, "すみません。どこに すわれば いいですか？", "すみません。どこに すわるんですか？"],
  [26, 751, "\"まえの れつに すわって ください。ぶたいに", "\"いちばん まえの れつに すわって ください。ぶたいに"],
  [26, 751, "\"まえの れつに すわって ください。せきが", "\"いちばん まえの れつに すわって ください。せきが"],
  // L852: Who wants to go first? = だれから はなしたい？ / Thank you, Gus. Next, Gale, please. = ありがとう、ガス。つぎは ゲイル、おねがい。 (school/s1/s7/s15/s16/CONV)
  [29, 852, "\"だれから いきますか？\"", "\"だれから はなしたい？\""],
  [29, 852, "\"だれから いきますか？ てを あげて！\"", "\"だれから はなしたい？ てを あげて！\""],
  [29, 852, "\"ガス、ありがとう。つぎは ゲイル、どうぞ。\"", "\"ありがとう、ガス。つぎは ゲイル、おねがい。\""],
  [29, 852, "\"ガス、ありがとう。つぎは ゲイル、どうぞ。はなして！\"", "\"ありがとう、ガス。つぎは ゲイル、おねがい。はなして！\""],
  // L891: will probably live longer = たぶん もっと ながいき する (school/s1/s6/s14/CONV)
  [30, 891, "2050ねんには、ひとは たぶん いまより ながいき して いるよ。", "2050ねんには、ひとは たぶん もっと ながいき するよ。"],
  // L1032: responsible for = やくわり (school/s1/s6/s15); an adult should come, too = いっしょに いく べき (school/s7/s16); おせわ
  [35, 1032, "\"わたしたちには ペットの せわを する やくわりが ある。\"", "\"わたしたちには ペットの おせわを する やくわりが ある。\""],
  [35, 1032, "\"わたしたちには ペットの せわを する やくわりが ある。ごはんと", "\"わたしたちには ペットの おせわを する やくわりが ある。ごはんと"],
  [35, 1032, "[\"Who is responsible for feeding the cat?\", \"ねこに ごはんを あげる かかりは だれ？\"", "[\"Who is responsible for feeding the cat?\", \"ねこに ごはんを あげるのは だれの やくわり？\""],
  [35, 1032, "\"いぬの さんぽの かかりは だれ？\"", "\"いぬの さんぽは だれの やくわり？\""],
  [35, 1032, "アマラの おせわひょうを みて。ねこに ごはんを あげる かかりは だれ？", "アマラの おせわひょうを みて。ねこに ごはんを あげるのは だれの やくわり？"],
  [35, 1032, "おとなも いっしょに くるべき だよ。", "おとなも いっしょに いく べき だよ。"],
  // L1127: Trust me. It'll be worth it. = しんじて。それだけの ことは あるよ / Are you sure? = ほんとうに？ / Was it worth it? = とおまわり した かいが あった？ / on cloud nine = てんにも のぼる きもち (school/s1/s6/s7/s14/s15/CONV)
  [38, 1127, "おねの ながい みちで いこう。しんじて。きっと いく かちが あるよ。", "おねの ながい みちで いこう。しんじて。それだけの ことは あるよ。"],
  [38, 1127, "わたしが せっとく する。しんじて。きっと いく かちが あるよ！", "わたしが せっとく する。しんじて。それだけの ことは あるよ！"],
  [38, 1127, "T(\"Are you sure?\", \"それ、たしか なの？\"", "T(\"Are you sure?\", \"ほんとうに？\""],
  [38, 1127, "[\"Are you sure?\", \"それ、たしか なの？\"", "[\"Are you sure?\", \"ほんとうに？\""],
  [38, 1127, "\"いく かち、あった？\"", "\"とおまわり した かいが あった？\""],
  [38, 1127, "\"もちろん！ さいこうの きぶん。\"", "\"もちろん！ てんにも のぼる きもち。\""],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */const S = (n) => `teacher.segments.${n}.subtitleJa`;
const J = S;
const C = (n) => `conversation.lines.${n}.ja`;

export const OPS = [
  // L640 s20: wrap ending splits ONE board sentence into two 「」 and words it unlike s1/s14-s16 (この こは ミラ。… だよ。)
  [640, S(20), "きょうの 文「これは ミラ。」「ゆうめいな はつめいか。」「きかいを つくるのが すき。」「いちばんの ともだちは ボルトと いう ちいさな ロボット。」", "きょうの 文「この こは ミラ。ゆうめいな はつめいかだよ。」「きかいを つくるのが すきなんだ。」「いちばんの ともだちは ボルトと いう ちいさな ロボットだよ。」"],

  // L694 s7: "the right platform" = ホームで あって いますか (school/s1/s16/RP); s7 dropped あって いる
  [694, S(7), "「すみません。ここは スター・ステーションへ いく ホームですか？」", "「すみません。ここは スター・ステーションへ いく ホームで あって いますか？」"],
  [694, "conversation.lines.2.ja", "いく ホームですか？", "いく ホームで あって いますか？"],
  // L694 s19: voice ends with the board "It leaves from platform 3." — no Japanese for it
  [694, S(19), "よく できました！", "よく できました！ きょうの 文「3ばんせんから でますよ。」"],
  // L694 s20: voice appends "Is this the right platform for Star Station? Argentina." — subtitle said さいごに + a shortened question, no Argentina
  [694, S(20), "さいごに「ここは スター・ステーションへ いく ホームですか？」", "きょうの 文「ここは スター・ステーションへ いく ホームで あって いますか？」「Argentina（アルゼンチン）」"],

  // L709: I'll have the sandwich set, please. = サンドイッチ セットに します。 (school/s1/s6/s14/CONV); s8 example and s20 ending worded it differently
  [709, S(8), "たとえば「サンドイッチセットを おねがいします。」", "たとえば「サンドイッチ セットに します。」"],
  [709, S(20), "きょうの 文「サンドイッチセットを ください。」", "きょうの 文「サンドイッチ セットに します。」"],

  // L765 s20: problem = じけん everywhere else (school/vocab/s1/s14/tpr/RP); ending said もんだい and dropped わたしたちの
  [765, S(20), "きょうの 文「おはなしには はじめ、もんだい、かいけつ、おわりが ある。」", "きょうの 文「わたしたちの おはなしには、はじめ、じけん、かいけつ、おわりが あるよ。」"],
  [765, S(20), "「さいごに、みんな 友だちに なった。」", "「さいごに、みんなは ともだちに なった。」"],

  // L803: You can write her a letter. = ミミに てがみを かけるよ。 (school/s1/s7/s16); Toto looks sad. ― His friend moved away. = トト、かなしそう。 ― ともだちが ひっこしちゃったんだ。 (school/s15)
  [803, S(8), "たとえば「その子に てがみを かいて みたら？」", "たとえば「ミミに てがみを かけるよ。」"],
  [803, S(20), "「トトは かなしそう。 ― ともだちが ひっこしたんだ。」「かのじょに てがみを かけるよ。」", "「トト、かなしそう。 ― ともだちが ひっこしちゃったんだ。」「ミミに てがみを かけるよ。」"],

  // L816 s1: voice appends the board "What's it like?, It's salty and delicious." — subtitle gave only the answer half (loop 245 shape)
  [816, S(1), "いおう。「しょっぱくて おいしいよ。」", "いおう。「どんな あじ？ ― しょっぱくて おいしいよ。」"],
  // L816 s7: Birimo's "Mmm! One more..." has no speaker (reads as Haru/Emma); say has "Birimo takes a bite."
  [816, S(7), "たべて みて！」「うーん！", "たべて みて！」 ビリモが ぱくっ。「うーん！"],
  // L816 s20: Onigiri is a kind of rice ball. = おにぎりは ごはんを まるめた たべものの いっしゅだよ。 (school/s1/s6/s14/s18/s19); voice also appends "tempura"
  [816, S(20), "きょうの 文「おにぎりは ライスボールの なかまだよ。」「どんな あじ？ ― しょっぱくて おいしいよ。」", "きょうの 文「おにぎりは ごはんを まるめた たべものの いっしゅだよ。」「どんな あじ？ ― しょっぱくて おいしいよ。」「tempura（てんぷら）」"],

  // L965 s19: a today's-sentence line labelled さいごに and worded どれくらい (school/s7/s15/s18: どの くらい)
  [965, S(19), "さいごに「プレートは どれくらいの はやさで", "きょうの 文「プレートは どの くらいの はやさで"],
  // L965 s20: ending worded unlike school/s1/s14/s16 (ちきゅうの『ちかく』… いるんだ / どの くらい / あるんだ)
  [965, S(20), "きょうの 文「ちかくは ゆっくり うごいて いる。」「プレートは どれくらいの", "きょうの 文「ちきゅうの『ちかく』は ゆっくり うごいて いるんだ。」「プレートは どの くらいの"],
  [965, S(20), "かざんが たくさん ある。」", "かざんが たくさん あるんだ。」"],

  // L970: What should you do during a typhoon? = たいふうの とき、どう すれば いい？ / You should stay inside and keep away from windows. = いえの なかに いて、まどから はなれて いよう。 (school/s6/s14/s15/CONV)
  [970, S(1), "きょうの 文「いえの なかに いて、まどから はなれよう。」", "きょうの 文「いえの なかに いて、まどから はなれて いよう。」"],
  [970, S(20), "きょうの 文「台風の とき、どう したら いい？」「いえの 中に いて、", "きょうの 文「たいふうの とき、どう すれば いい？」「いえの なかに いて、"],

  // L1026: today's-sentence lines worded unlike school/s14-s16 (もしかしたら … しらないのかも / そうは 思わない / 一部 / こうへいじゃないよ)
  [1026, S(1), "きょうの 文「ほかの 子も あそびたいって、しらないのかも しれないね。」", "きょうの 文「もしかしたら ほかの 子も あそびたいって しらないのかも。」"],
  [1026, S(20), "きょうの 文「一ぶの 人しか あそべないのは こうへいじゃ ない。」「それって こうへい？ ― ううん、そう おもわない。」「ほかの 子も あそびたいって、しらないのかも。」", "きょうの 文「一部の 人しか あそべないのは こうへいじゃないよ。」「それって こうへい？ ― ううん、そうは 思わない。」「もしかしたら ほかの 子も あそびたいって しらないのかも。」"],

  // L1064 s15: Do I need to write every word? ― No, just the keywords. worded unlike s1/s19/s20 (ことばを ぜんぶ 書かなきゃ いけない？ ― ううん、キーワードだけで いいよ。)
  [1064, S(15), "「ぜんぶの ことばを かく ひつよう ある？ ― ないよ、キーワードだけ。」", "「ことばを ぜんぶ 書かなきゃ いけない？ ― ううん、キーワードだけで いいよ。」"],
  // L1064 s8: voice appends "Let's highlight the most important word., I think it's glow." — subtitle has only the answer half
  [1064, S(8), "そして いちばん 大切な ものを ぬる。「ひかる、だと おもう。」", "そして いちばん 大切な ものを ぬる。 きょうの 文「いちばん 大切な ことばに しるしを つけよう。 ― glow（ひかる）だと おもう。」"],

  // L1200 s15: Where should we go first? = さいしょは どこへ いこう？ (school/s1/s19); s15 said いく
  [1200, S(15), "「さいしょは どこへ いく？ ―", "「さいしょは どこへ いこう？ ―"],
  // L1200 s6: voice appends the board "Congratulations! Here is your certificate., Thank you so much, Ms. Emma! Yes! And Puff, Nib and Lumi, too. They all came to see us graduate." — subtitle skips the Q ― A and Riko's board line
  [1200, S(6), "「オービット、パフ、ニブ、ルミも そつぎょうを 見に きて くれた！」", "「オービット、パフ、ニブ、ルミも そつぎょうを 見に きて くれた！」 きょうの 文「おめでとう！ 卒業証書よ。 ― ほんとうに ありがとう、エマ先生！」 リコちゃん「そう！ パフも ニブも ルミも。みんな 卒業を 見に きて くれたんだ。」"],
  // L606 s8/s17/s20: "Yes, loud and clear." glossed うん、よく きこえるよ (school/s1/s15/CONV/RP: うん、はっきり きこえるよ)
  [606, S(8), "たとえば「うん、よく きこえるよ。」", "たとえば「うん、はっきり きこえるよ。」"],
  [606, S(17), "たとえば「うん、よく きこえるよ。」", "たとえば「うん、はっきり きこえるよ。」"],
  [606, S(20), "きょうの 文「うん、よく きこえるよ。」", "きょうの 文「うん、はっきり きこえるよ。」"],
  // L684 s8: appended board line "We gave both plants the same water." had no Japanese
  // (whole-value set so a second run cannot append twice)
  [684, S(8), null, "ポイント。おなじ みず、おなじ つち。ちがうのは ひかり だけ。これが ただしい くらべかた！ だから しょくぶつが そだつには ひかりが ひつようなんだ。 きょうの 文「どちらの しょくぶつにも おなじ みずを あげたよ。」"],
  // L684 s20: today's sentences worded unlike school/s1/s14-s16 (日の ひかり / 日かげ / 2つの しょくぶつに おなじ 水を あげた)
  [684, S(20), "きょうの 文「しょくぶつが そだつには 日の ひかりが ひつよう。」「日かげの しょくぶつは いろが うすくて ほそかった。」「2つの しょくぶつに おなじ 水を あげた。」", "きょうの 文「しょくぶつが そだつには ひかりが ひつようだよ。」「ひかげの しょくぶつは いろが うすくて ほそかったよ。」「どちらの しょくぶつにも おなじ みずを あげたよ。」"],
  // L716 s1/s7/s16/s20: school's name = がっこうの なまえ (school/CONV/RP); s1/s7/s16 said がっこうめい, s20 学校の 名まえを … のせないで
  [716, S(1), "きょうの 文「かおや がっこうめいは ネットに のせないでね。」", "きょうの 文「かおや がっこうの なまえは ネットに のせないでね。」"],
  [716, S(7), "かおや がっこうめいは ネットに のせないの。", "かおや がっこうの なまえは ネットに のせないの。"],
  [716, S(16), "「かおや がっこうめいは ネットに のせないでね。」", "「かおや がっこうの なまえは ネットに のせないでね。」"],
  [716, S(20), "きょうの 文「1日め：スター・ステーションに ついたよ！」「きょうは クリスタル ミュージアムに 行った。」「かおや 学校の 名まえを ネットに のせないで。」", "きょうの 文「1にちめ：スター・ステーションに ついたよ！」「きょうは クリスタル ミュージアムに いったよ。」「かおや がっこうの なまえは ネットに のせないでね。」"],
  // L751 s8: today's sentences dropped ショーが and added ね (school/s1/s14/s16)
  [751, S(8), "たとえば「げきじょうへ ようこそ！ もう すぐ はじまるよ。」「どこに すわるの？ ― いちばん まえの れつに すわってね。」", "きょうの 文「げきじょうへ ようこそ！ もうすぐ ショーが はじまるよ。」「どこに すわるの？ ― いちばん まえの れつに すわって。」"],
  // L751 s16: question and answer of one "Q ― A" board split over two 「」
  [751, S(16), "「どこに すわるの？」「いちばん まえの れつに すわって。」", "「どこに すわるの？ ― いちばん まえの れつに すわって。」"],
  // L751 s17: appended board "Welcome to the theater! The show starts soon." glossed in two pieces without ショーが
  [751, S(17), "たとえば「げきじょうへ ようこそ！」「もうすぐ はじまるよ。」", "たとえば「げきじょうへ ようこそ！ もうすぐ ショーが はじまるよ。」"],
  // L751 s20: appended "Welcome to the theater! The show starts soon. Listen! Can you hear the echo? Really?!" — subtitle dropped ようこそ / きいて / Really?!
  [751, S(20), "きょうの 文「もうすぐ ショーが はじまるよ。」「こだまが きこえる？」", "きょうの 文「げきじょうへ ようこそ！ もうすぐ ショーが はじまるよ。」「きいて！ こだまが きこえる？」「ほんとうに？！」"],
  // L852 s15: question and answer of one "Q ― A" board split over two 「」
  [852, S(15), "「だれから はなしたい？」「ぼく！」", "「だれから はなしたい？ ― ぼく！」"],
  // L852 s20: today's sentence worded unlike school/s1/s15 (だれから はじめる？ ― はい、わたし！)
  [852, S(20), "「だれから はじめる？ ― はい、わたし！」", "「だれから はなしたい？ ― ぼく！」"],
  // L891 s20: today's sentence worded unlike school/s1/s14/s15 (ながいきに なる / 思うの)
  [891, S(20), "きょうの 文「2050年には、人は たぶん もっと ながいきに なる。」「どうして そう 思うの？ ― くすりが もっと よく なるから。」", "きょうの 文「2050ねんには、ひとは たぶん もっと ながいき するでしょう。」「どうして そう おもうの？ ― くすりが もっと よく なるから。」"],
  // L1032 s19: today's sentence worded unlike school/s7/s16 (子どもは … 行く べき。)
  [1032, S(19), "きょうの 文「子どもは まいにち 犬の さんぽを する べき？ ― そう おもう。でも 大人も いっしょに 行く べき。」", "きょうの 文「子どもが まいにち 犬の さんぽを する べき？ ― そう おもう。でも 大人も いっしょに いく べきだね。」"],
  // L1032 s20: せきにん / えさ / かのじょは … vs school/s1/s6/s14/s15 (やくわり / ごはん / まいばん あげて いるよ)
  [1032, S(20), "きょうの 文「ペットの せわを するのは わたしたちの せきにん。」「ねこに えさを あげるのは だれの やくわり？ ― アマラだよ。かのじょは まいばん ねこに えさを あげる。」「わたしは 犬に えさを あげる。」", "きょうの 文「わたしたちには ペットの おせわを する やくわりが ある。」「ねこに ごはんを あげるのは だれの やくわり？ ― アマラだよ。まいばん あげて いるよ。」「わたしは 犬に ごはんを あげる。」"],
  // L1036 s20: today's sentences worded unlike school/s1/s7/s14-s16 (花の はち / いい アイデアだね / 水を やるの)
  [1036, S(20), "きょうの 文「えきに 花を うえる ことを ていあん します。」「かいさつの そばに 花の はちを おくのは どう？ ― いい アイデアだね。でも だれが 水を やるの？」", "きょうの 文「駅に 花を うえる ことを 提案します。」「かいさつの そばに 植木ばちを おくのは どう？ ― いい 考えだね。でも だれが 水を あげるの？」"],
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
