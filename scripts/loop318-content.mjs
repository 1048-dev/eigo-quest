// ループ 318: 46 かいめの ランダム QA（22 レッスン）の なおし（声 0・字幕 ＋ ロールプレイ 日本語）
//  - L687／L887／L894／L982／L1076／L1107／L1180／L1185／L725／L899／L907／L1081／L1094／L786／L710 ほか: きょうの 文を レッスンの ほかと おなじに
//  - L1076: きょうの 文から「けど」が きえて いた・L982 s6／L1094 s6／L1107 s8／L1180 s7: はなす 人の 名前と 日本語、L1185 テスト → しけん、L674 ううん、くっつかない
//  - ロールプレイ 日本語（L660／L725／L786／L887／L894／L899／L900／L907／L1081／L1094／L1111）
// node scripts/loop318-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  // L887: the lesson question "How much screen time is OK?" worded differently (school/s16: がめんを 見る じかんは どのくらいなら いいの？)
  [30, 887, "\"うん！ がめんは どれくらい みて いいの？\"", "\"うん！ がめんを みる じかんは どのくらいなら いいの？\""],
  // L894: "We'll need less power." = つかう でんきが へるよ (school/s7/s16/CONV) — both lines of the block
  [30, 894, "\"でんきが すこしで すむよ。\"", "\"つかう でんきが へるよ。\""],
  [30, 894, "\"そう！ それに でんきも すこしで すむの。\"", "\"そう！ それに つかう でんきも へるの。\""],
  // L1111: "stopped sharing their feelings" = きもちを はなさなく なった (school/s8/s17/CONV and the rest of this block) — both switch lines
  [38, 1111, "\"わたしは パフ、ちいさな くもだよ。みんなが きもちを わけあわなく なったからなの。\"", "\"わたしは パフ、ちいさな くもだよ。みんなが きもちを はなさなく なったからなの。\""],
  [38, 1111, "みんなが きもちを わけあわなく なって、いろが きえたの。", "みんなが きもちを はなさなく なって、いろが きえたの。"],
  // L660: I loved it! = すごく よかった (school/s1/s6/s15/s17); RP said だいすきです (both child lines)
  [22, 660, "これは ゆうきの おはなしです。だいすきです！", "これは ゆうきの おはなしです。すごく よかったです！"],
  [22, 660, "これは ゆうじょうの おはなしです。だいすきです！", "これは ゆうじょうの おはなしです。すごく よかったです！"],
  // L725: Go straight, and turn left at the big rock. = まっすぐ いって、おおきな いわの ところを ひだりに まがって (school/s1/s15/tpr); RP said すすんで / ところで (all 3 lines)
  [25, 725, "まっすぐ すすんで、おおきな いわの ところで ひだりに まがって。", "まっすぐ いって、おおきな いわの ところを ひだりに まがって。"],
  [25, 725, "まっすぐ すすんで。それから おおきな いわの ところで ひだりに まがって。", "まっすぐ いって。それから おおきな いわの ところを ひだりに まがって。"],
  [25, 725, "まっすぐ すすんで、おおきな いわで ひだりに まがって。", "まっすぐ いって、おおきな いわの ところを ひだりに まがって。"],
  // L786: Three times a week. = しゅうに 3かい / I stretch every morning. = まいあさ ストレッチ するよ (school/s1/s15/s16)
  [27, 786, "1しゅうかんに 3かい。", "しゅうに 3かい。"],
  [27, 786, "まいあさ ストレッチを するよ。", "まいあさ ストレッチ するよ。"],
  // L899: One good point is that ... = いい ところの 1つは (school/s6/s15/CONV); I'm not sure. = よく わからない (school/s7/CONV)
  [30, 899, "いい ところは、みずを せつやく できる こと。", "いい ところの 1つは、みずを せつやく できる こと。"],
  [30, 899, '"わからない。とびらに おおきな とけいが', '"よく わからない。とびらに おおきな とけいが'],
  // L900: The future is something that we create together. = みらいは、わたしたちが いっしょに つくる もの (school/s1/s14); is opening = ひらいて いる (school/s7/s16)
  [30, 900, "みらいは みんなで いっしょに つくる もの。", "みらいは、わたしたちが いっしょに つくる もの。"],
  [30, 900, "とけいの とびらが ひらいて いく！", "とけいの とびらが ひらいて いる！"],
  // L907: I'm not sure. Let's read the card. = わからない。カードを よんで みよう (school/s1/s6/s16/CONV); improved by = に よって もっと よく された (both lines)
  [31, 907, "よく わからない。カードを よもう。", "わからない。カードを よんで みよう。"],
  [31, 907, "はつめいかが もっと よく したんだって。", "はつめいかに よって もっと よく されたんだって。"],
  [31, 907, "はつめいかが もっと よく したって かいて あるよ。", "はつめいかに よって もっと よく されたって かいて あるよ。"],
  // L1081: Who are you? = きみは だれ (school/s1/s6/s13); Every path in this maze tells a story. = この めいろの どの みちも、ものがたりを かたって いる (s1/s12);
  // the guide of this maze = あんないがかり; the secrets of stories = ものがたりの ひみつ (s7/s14) — all lines of the block
  [37, 1081, "こんにちは！ あなたは だれ？", "こんにちは！ きみは だれ？"],
  [37, 1081, "マントの ネズミだ！ あなたは だれ？", "マントの ネズミだ！ きみは だれ？"],
  [37, 1081, "ネズミさん！ あなたは だれ？", "ネズミさん！ きみは だれ？"],
  [37, 1081, "うん！ この めいろの みちは どれも おはなしを かたるんだ。", "うん！ この めいろの どの みちも、ものがたりを かたって いるんだ。"],
  [37, 1081, "この めいろの みちは どれも おはなしを かたるんだよ。", "この めいろの どの みちも、ものがたりを かたって いるんだよ。"],
  [37, 1081, "おはなしの ひみつを まって いるんだ。いっしょに", "ものがたりの ひみつを まって いるんだ。いっしょに"],
  [37, 1081, "おはなしの ひみつで うめて", "ものがたりの ひみつで うめて"],
  [37, 1081, "あんないやく だよ。ページは おはなしの ひみつ", "あんないがかり だよ。ページは ものがたりの ひみつ"],
  [37, 1081, "ぼくは ニブ！ ページは おはなしの ひみつ", "ぼくは ニブ！ ページは ものがたりの ひみつ"],
  // L1094: I think she felt excited because everything was new. = ぜんぶ はじめてだったから… (school/s7/s16/s20/CONV)
  [37, 1094, "なにもかも はじめて だったから、わくわく したと おもう。", "ぜんぶ はじめて だったから、わくわく したと おもう。"],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */const S = (n) => `teacher.segments.${n}.subtitleJa`;
const J = S;
const C = (n) => `conversation.lines.${n}.ja`;

export const OPS = [
  // L687: wrap today's sentences worded unlike school/s6/s15-s17; s1 added たかさ that the English does not have
  [687, S(21), "きょうの 文「毎日 1つの しょくぶつに 音楽を きかせた。」「2つに おなじ 水と 日の ひかりを あげた。」「毎朝 しょくぶつを はかった。」", "きょうの 文「まいにち、しょくぶつの 1つに おんがくを ながしました。」「どちらの しょくぶつにも おなじ みずと ひかりを あげました。」「まいあさ しょくぶつを はかりました。」"],
  [687, S(1), "きょうの 文「まいあさ、しょくぶつの たかさを はかりました。」", "きょうの 文「まいあさ しょくぶつを はかりました。」"],
  // L887: wrap today's sentences worded unlike school/s16/s17
  [887, S(21), "きょうの 文「がめんは どのくらいなら いい？」「とおくを 見て 目を やすめよう。」", "きょうの 文「がめんを 見る じかんは どのくらいなら いいの？」「とおくを 見て、めを やすめよう。」"],
  // L894: wrap today's sentences worded unlike school/s14/s15; s16 Q ― A split over two 「」
  [894, S(20), "きょうの 文「きれいな エネルギーを つかえば、空気が もっと きれいに なる。」「きれいな エネルギーは たいようや 風や 水から くる。」", "きょうの 文「きれいな エネルギーを つかえば、くうきは もっと きれいに なる。」「きれいな エネルギーは、たいよう・かぜ・みずから うまれる。」"],
  [894, S(16), "「エネルギーを せつやく したら どう なる？」「つかう でんきが へるよ。」", "「エネルギーを せつやく したら どう なる？ ― つかう でんきが へるよ。」"],
  // L982: wrap today's sentences worded unlike school/s14-s16; s6 the man's reply has no speaker name
  [982, S(20), "きょうの 文「だいじょうぶ？ なにか いる ものは ある？」「それ、はこぶのを てつだおうか？ ― ありがとう。とても やさしいのね。」「となりの いえの 人の ようすも 見に 行こう。」", "きょうの 文「だいじょうぶですか？ なにか ひつような ものは ありますか？」「それ、はこぶのを てつだいましょうか？ ― ありがとう。とても しんせつね。」「となりの いえの 人たちの ようすも 見に いこう。」"],
  [982, S(6), "ありますか？」「だいじょうぶ。でも", "ありますか？」 おじいさん「だいじょうぶ。でも"],
  // L1076: today's sentence 1 drops "but" (school: …と 書いて あるけど、…); s17 worded a third way; s15/s16 Q ― A split over two 「」
  [1076, S(1), "きょうの 文「しりょう A には イカの 長さは 12メートル、しりょう B には 13メートルと 書いて ある。」", "きょうの 文「しりょう A には イカは 12 メートルと 書いて あるけど、しりょう B には 13 メートルと 書いて ある。」"],
  [1076, S(20), "きょうの 文「しりょう A には イカの 長さは 12メートル、しりょう B には 13メートルと 書いて ある。」", "きょうの 文「しりょう A には イカは 12 メートルと 書いて あるけど、しりょう B には 13 メートルと 書いて ある。」"],
  [1076, S(17), "きょうの 文「しりょう A では イカは 12 メートル、でも しりょう B では 13 メートル。」", "きょうの 文「しりょう A には イカは 12 メートルと 書いて あるけど、しりょう B には 13 メートルと 書いて ある。」"],
  [1076, S(15), "「どっちが ただしいの？」「しりょうは くいちがう ことが ある。だから もっと しりょうを たしかめよう。」", "「どっちが ただしいの？ ― しりょうは くいちがう ことが ある。だから もっと しりょうを たしかめよう。」"],
  [1076, S(16), "「しりょう C は なんて いってる？」「かがくしゃたちは まだ しらべて いる ところ だって。」", "「しりょう C は なんて いってる？ ― かがくしゃたちは まだ しらべて いる ところ だって。」"],
  // L1107: s6/s17 today's sentence worded unlike school/s1/s14/s20; s8 Ms. Emma's board line read at the end has no Japanese
  [1107, S(6), "「もし オオカミが お話を したら？」", "きょうの 文「もし その お話を オオカミが 語ったら どう なる？」"],
  [1107, S(17), "きょうの 文「もし その お話を オオカミが 語ったら？」", "きょうの 文「もし その お話を オオカミが 語ったら どう なる？」"],
  [1107, S(8), "語り手を かえると、お話が かわるよ！", "語り手を かえると、お話が かわるよ！ わたし「そのとおり。語り手を かえると、お話 ぜんぶが かわる ことも あるのよ。」"],
  // L1180: wrap/s17 today's sentence worded unlike school/s1/s15 (理科, これで…わかる); s7 voice order and a stray unlabelled 「すごいね！」
  [1180, S(20), "「これで、えいごで 理科を せつめい できる ことが わかる。」", "「これは、わたしが 英語で 科学の せつめいが できる ことを しめして いるよ。」"],
  [1180, S(17), "きょうの 文「これは、わたしが えいごで かがくを せつめい できる ことを しめして いるよ。」", "きょうの 文「これは、わたしが 英語で 科学の せつめいが できる ことを しめして いるよ。」"],
  [1180, S(7), "たのしかった？」 「すごいね！」", "たのしかった？」 ハルくん「うん。それで これが 深海の 発表。これは、ぼくが 英語で 科学の せつめいが できる ことを しめして いるよ。」 キコちゃん「すごい！ しつもんが あります。どの 作品を つくるのが いちばん たのしかった？」"],
  // L1185: test = しけん (school/CONV/RP/s22); s17/s18 Q ― A split over two 「」
  [1185, S(1), "「ありがとう ございました。これで テストは おわりです。」", "「ありがとう ございました。これで しけんは おわりです。」"],
  [1185, S(8), "さいごに わたしが「ありがとう ございました。これで テストは おわりです。」", "さいごに わたしが「ありがとう ございました。これで しけんは おわりです。」"],
  [1185, S(16), "「ありがとう ございました。これで テストは おわりです。」", "「ありがとう ございました。これで しけんは おわりです。」"],
  [1185, S(17), "「この 文章を こえに 出して 読んで ください。」「はい。」", "「この 文章を こえに 出して 読んで ください。 ― はい。」"],
  [1185, S(18), "「いまの きもちは？」「きんちょう したけど、さいごまで がんばりました。」", "「いまの きもちは？ ― きんちょう したけど、さいごまで がんばりました。」"],
  // L660 s1: appended "Which story did you like the best? Why?" — subtitle dropped どうして？ (s16/school)
  [660, S(1), "さいごに「どの おはなしが いちばん すきだった？」", "さいごに「どの おはなしが いちばん すきだった？ どうして？」"],
  // L660 s20: appended "This story is about friendship. I loved it! Goodbye, Amber Library! We'll come back to read more!" — I loved it = すごく よかった (school/s1/s15); さようなら missing from the quoted board line
  [660, S(20), "さいごに「これは ゆうじょうの おはなし。」「だいすき！」「また よみに くるね！」", "さいごに「これは ゆうじょうの おはなし。すごく よかった！」「さようなら、こはくの図書館！ また よみに くるね！」"],
  // L674 s7 + CONV: "No, it doesn't. Most coins..." — ja dropped くっつかない (school ja: ううん、くっつかない。たいていの…)
  [674, S(7), "キコちゃん「ううん。たいていの", "キコちゃん「ううん、くっつかない。たいていの"],
  [674, "conversation.lines.3.ja", "ううん。たいていの", "ううん、くっつかない。たいていの"],
  // L710 s7: appended "Yes, I have! Last year, I caught a fish as big as me!" — きょねん never glossed
  [710, S(7), "リコちゃん「すごい！ たのしそう！ よい たびを！」", "リコちゃん「すごい！ たのしそう！ よい たびを！」 さいごに ビリモ「ありますよ！ きょねん、ぼくと おなじ くらい おおきな さかなを つったんです！」"],
  // L710 s8: appended Ms. Emma's line "Great train talk. You asked one more question, too!" glossed as たとえば + でんしゃ (train = れっしゃ all lesson); question worded unlike s1/s7/s17 (ありますか)
  [710, S(8), "たとえば「でんしゃの おしゃべり、じょうずだったね。」「もう 1つ しつもんも できたね！」「おおきな さかなを つった ことが ある？」", "さいごに「すてきな れっしゃの おしゃべりね。もう 1つ しつもんも できたわ！」「おおきな さかなを つった ことは ありますか？」"],
  // L710 s20: today's question worded unlike school/s1/s7/s17 (ありますか)
  [710, S(20), "「おおきな さかなを つった ことは ある？」", "「おおきな さかなを つった ことは ありますか？」"],
  // L725 s20: today's sentences worded unlike school/s1/s14-s16 (あるよ / いって / おおきな いわの ところを ひだりに / いりぐち)
  [725, S(20), "きょうの 文「トンネルの おわりに みずうみが ある。」「まっすぐ 行って、大きな いわで 左に まがって。」「入り口の ちかくに トンネルが 2つ ある。」", "きょうの 文「トンネルの おわりに みずうみが あるよ。」「まっすぐ いって、おおきな いわの ところを ひだりに まがって。」「いりぐちの ちかくに トンネルが 2つ あるよ。」"],
  // L786 s20: I stretch every morning. = まいあさ ストレッチ するよ (school/s1/s16)
  [786, S(20), "さいごに「まいあさ ストレッチを するよ。」", "さいごに「まいあさ ストレッチ するよ。」"],
  // L899 s1: appended lesson sentences labelled たとえば and worded unlike school/s15/s16
  [899, S(1), "たとえば「いい ところは、みずの せつやくに なる こと。」「テスは ロボットを はつめいする 女の子。」", "きょうの 文「いい ところの 1つは、みずを せつやく できる こと。」「テスは ロボットを はつめいする おんなのこ。」"],
  // L899 s19: designs games = ゲームを つくる ひと (school/s1/s7/CONV/RP); 女の子 vs おんなのこ
  [899, S(19), "きょうの 文「リンさんは ゲームを デザインする 人。」「テスは ロボットを はつめいする 女の子。」", "きょうの 文「リンさんは ゲームを つくる ひと。テスは ロボットを はつめいする おんなのこ。」"],
  // L899 s20: today's sentences worded unlike school/s14-s16; board "clock" read at the end with no gloss
  [899, S(20), "きょうの 文「これは 花に 水を やる ロボット。」「いい ところは、水の せつやくに なる こと。」「リンさんは ゲームを デザインする 人。」「テスは ロボットを はつめいする 女の子。」", "きょうの 文「これは 花に みずを やる ロボット。いい ところの 1つは、みずを せつやく できる こと。」「リンさんは ゲームを つくる ひと。テスは ロボットを はつめいする おんなのこ。」 clock（とけい）"],
  // L900 s20: appended "Congratulations on 900 lessons!" had no Japanese
  [900, S(20), "さいごに「みらいは わたしたちが いっしょに つくる もの。」「ときの かいろうだ！」「行こう！」", "さいごに「みらいは、わたしたちが いっしょに つくる もの。」「900かいの レッスン、おめでとう！」「ときの かいろうだ！ 行こう！」"],
  // L907 s20: today's sentences worded unlike school/s1/s14/s15 (によって もっと よく されたんだ / に よって はつめい されたよ)
  [907, S(20), "きょうの 文「電きゅうは たくさんの はつめいかに よって よく なった。」「電話は アレクサンダー・グラハム・ベルが はつめい した。」", "きょうの 文「でんきゅうは たくさんの はつめいかに よって もっと よく されたんだ。」「でんわは アレクサンダー・グラハム・ベルに よって はつめい されたよ。」"],
  // L1081 s18: maze = めいろ, guide = あんないがかり, stories = ものがたり everywhere else (s1/s6/s12-s15); wrap said めいきゅう / あんないやく / お話
  [1081, S(18), "きょうの 文「この めいきゅうの どの 道も、お話を かたって いる。」「きみは だれ？ ― ぼくは ニブ。この めいきゅうの あんないやくだよ。」「どうして さいごの 6ページは まっしろなの？ ― お話の ひみつを まって いるんだよ。」", "きょうの 文「この めいろの どの みちも、ものがたりを かたって いる。」「きみは だれ？ ― ぼくは ニブ。この めいろの あんないがかりだよ。」「どうして さいごの 6 ページは まっしろなの？ ― ものがたりの ひみつを まって いるんだよ。」"],
  // L1094 s6: appended line is Kiko's (CONV) — no speaker name, split over two 「」, かのじょ instead of ペル
  [1094, S(6), "「すてきな お話だった。」「かのじょは それまで 海を 見た ことが なかったんだ。」", "キコちゃん「すてきな お話だった。ペルは それまで いちども 海を 見た ことが なかったんだね。」"],
  // L1094 s9: appended board sentence worded unlike the lesson sentence (その子は それまで)
  [1094, S(9), "「かのじょは 海を 見た ことが なかった。そして いま、", "「その子は それまで 海を 見た ことが なかった。そして いま、"],
  // L1094 s16: question and answer split over two 「」 (school/s20: ― and はじめてだったから)
  [1094, S(16), "「ペルは どんな 気もちだった？」 「ぜんぶ はじめてだから、わくわく したと 思う。」", "「ペルは どんな 気もちだった？ ― ぜんぶ はじめてだったから、わくわく したと 思う。」"],
  // L1094 s19/s20: She had never seen the sea before. = その子は それまで いちども… (school/s1/s14); s20 Before that day = その日まで、ペルは (school)
  [1094, S(19), "きょうの 文「かのじょは それまで いちども", "きょうの 文「その子は それまで いちども"],
  [1094, S(20), "きょうの 文「かのじょは それまで 海を", "きょうの 文「その子は それまで いちども 海を"],
  [1094, S(20), "「その日まで、かのじょは ほんものの", "「その日まで、ペルは ほんものの"],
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
