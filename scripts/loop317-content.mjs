// ループ 317: 45 かいめの ランダム QA（22 レッスン）の なおし（声 0・字幕 ＋ ロールプレイ 日本語）
//  - L604／L839／L919／L1005／L662／L711／L1170／L729／L780／L829／L932／L942／L991／L1102／L1146／L1194 ほか: きょうの 文を レッスンの ほかと おなじに
//  - L785: ロールプレイの 2つの きまり文が いれかわって いた・L1190 s8／L1194 s7: はなす 人の 名前、L729 ブーツ → ながぐつ、L700 のうじょう → ぼくじょう
//  - ロールプレイ 日本語（L604／L662／L711／L734／L782／L785／L839／L1005／L1170／L932／L991／L1070／L1102／L1146）
// node scripts/loop317-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  // L604: I think you have the wrong number. = ばんごうを おまちがえだと おもいます (school/s6/s14/CONV); all 4 lines of the block
  [21, 604, "\"ごめんなさい。ばんごうを まちがえて いると おもいます。\", \"Oh, sorry", "\"すみません、ばんごうを おまちがえだと おもいます。\", \"Oh, sorry"],
  [21, 604, "ばんごうを まちがえて いると おもいます。\", \"Oops!\"", "ばんごうを おまちがえだと おもいます。\", \"Oops!\""],
  [21, 604, "\"ごめんなさい。ばんごうを まちがえて いると おもいます。\"],", "\"すみません、ばんごうを おまちがえだと おもいます。\"],"],
  [21, 604, "\"いいえ、ちがいます。ばんごうを まちがえて いると おもいます。\"],", "\"いいえ、ちがいます。ばんごうを おまちがえだと おもいます。\"],"],
  // L662: Always ask an adult first. = かならず さきに おとなに きいてね (school/s1/s7/s15/CONV)
  [23, 662, "いつも まず おとなに きいてね。", "かならず さきに おとなに きいてね。"],
  // L711: overnight train = よるの れっしゃ (s7/CONV); by subway = ちかてつで 30ぷん くらい (school/s8/s16); two sentences like school/s1
  [24, 711, "それから しんだい れっしゃで", "それから よるの れっしゃで"],
  [24, 711, "\"ちかてつで だいたい 30ぷん かかるよ。\"", "\"ちかてつで 30ぷん くらい かかるよ。\""],
  [24, 711, "2じかん かかるから、ムーン・レイクには 6じに つくよ。", "2じかん かかるよ。ムーン・レイクには 6じに つくよ。"],
  // L734: Sorry, I don't know. = ごめん、わからない (school/s1/s6/s15/CONV); all 5 lines of the block
  [25, 734, "なくなったの。だれが とったか しってる？\", \"Sorry, I don't know.\", \"ごめんね、しらないの。\"", "なくなったの。だれが とったか しってる？\", \"Sorry, I don't know.\", \"ごめん、わからない。\""],
  [25, 734, "おうかんを とったか しってる？\", \"Sorry, I don't know.\", \"ごめんね、しらないの。\"", "おうかんを とったか しってる？\", \"Sorry, I don't know.\", \"ごめん、わからない。\""],
  [25, 734, "\"コーラが どこに いるか しってる？\", \"Sorry, I don't know. Maybe she's by the lake.\", \"ごめんね、しらないの。", "\"コーラが どこに いるか しってる？\", \"Sorry, I don't know. Maybe she's by the lake.\", \"ごめん、わからない。"],
  [25, 734, "\"その カラスが どこに いるか しってる？\", \"Sorry, I don't know. Maybe she's by the lake.\", \"ごめんね、しらないの。", "\"その カラスが どこに いるか しってる？\", \"Sorry, I don't know. Maybe she's by the lake.\", \"ごめん、わからない。"],
  [25, 734, "\"ううん。ごめんね、しらないの。\"", "\"ううん。ごめん、わからない。\""],
  // L782: I need some rest = すこし やすみたい; That's too bad = それは たいへんだね (school/s1/s6/s8/s16/CONV); all "too bad" lines
  [27, 782, "つかれたよ。ちょっと やすみたい。", "つかれたよ。すこし やすみたい。"],
  [27, 782, "まあ、たいへん！ ここに すわって。", "まあ、それは たいへんね！ ここに すわって。"],
  [27, 782, "\"たいへんだね。すわって。\"", "\"それは たいへんだね。すわって。\""],
  [27, 782, "わあ、たいへんだね。おちゃを どうぞ。", "ああ、それは たいへんだね。おちゃを どうぞ。"],
  // L785: I hope you feel better soon = はやく よく なると いいね; Get well soon! = はやく げんきに なってね！ (school/s1/s7/s14/s15) — RP had them swapped; Take care of yourself = からだを たいせつにね
  [27, 785, "\"はやく よく なってね！\", \"Perfect!", "\"はやく げんきに なってね！\", \"Perfect!"],
  [27, 785, "\"はやく げんきに なると いいね。\", \"So kind!", "\"はやく よく なると いいね。\", \"So kind!"],
  [27, 785, "\"からだを たいせつに してね。\"", "\"からだを たいせつにね。\""],
  [27, 785, "これ、どうぞ。はやく げんきに なると いいね。", "これ、どうぞ。はやく よく なると いいね。"],
  [27, 785, "カードを つくったよ。はやく よく なってね！", "カードを つくったよ。はやく げんきに なってね！"],
  [27, 785, "\"はやく げんきに なると いいね！\"", "\"はやく よく なると いいね！\""],
  [27, 785, "\"はやく よく なってね！ きみの こと", "\"はやく げんきに なってね！ きみの こと"],
  // L839: I think you'll love it = きっと だいすきに なるよ; a kind of = 〜の 1しゅるい (school/s6/s14/s15/s17/CONV); all "a kind of" lines
  [28, 839, "きっと きにいるよ。", "きっと だいすきに なるよ。"],
  [28, 839, "おにぎりは ごはんの ボールみたいな もの。", "おにぎりは ごはんの ボールの 1しゅるい。"],
  [28, 839, "てんぷらは あげものの いっしゅ。", "てんぷらは あげものの 1しゅるい。"],
  // L1005: Would you mind waiting a moment? = すこし まって いただけますか？; Not at all = ぜんぜん かまいませんよ (school/s7/s15/CONV); all lines
  [34, 1005, "\"すこし おまち いただけますか？\", [", "\"すこし まって いただけますか？\", ["],
  [34, 1005, "\"はい！ すこし おまち いただけますか？\"", "\"はい！ すこし まって いただけますか？\""],
  [34, 1005, "\"はい、だいじょうぶ です。\", \"Thank you!\"", "\"ぜんぜん かまいませんよ。\", \"Thank you!\""],
  [34, 1005, "\"はい、だいじょうぶ です。ごゆっくり。\"", "\"ぜんぜん かまいませんよ。ごゆっくり。\""],
  [34, 1005, "\"はい、だいじょうぶ です。ここで まって いますね。\"", "\"ぜんぜん かまいませんよ。ここで まって いますね。\""],
  // L1170: every child = すべての 子ども; a better place = もっと よい ところ (school/s1/s6/s7/s14/s19/CONV)
  [39, 1170, "どの こどもも がっこうに いけると いいな。", "すべての こどもが がっこうに いけると いいな。"],
  [39, 1170, "いっしょなら、せかいを もっと いい ばしょに できる。", "いっしょなら、せかいを もっと よい ところに できる。"],
  // L932: Because the dry air doesn't keep the heat in. = あつさを とじこめて おけないから (school/s8/s16/s18-s20/CONV); RP said ねつを ためて おけない (both child lines)
  [32, 932, "かわいた くうきは ねつを ためて おけないから だよ。", "かわいた くうきは あつさを とじこめて おけないから だよ。"],
  [32, 932, "かわいた くうきは ねつを ためて おけないから。くもも", "かわいた くうきは あつさを とじこめて おけないから。くもも"],
  // L991: Thank you! It's beautiful! = ありがとう！ すてきな ところだね！ (school/s6/s15/CONV); RP said すごく きれい！ (all 3 lines)
  [34, 991, "\"ありがとう！ すごく きれい！\", \"I'm so glad", "\"ありがとう！ すてきな ところだね！\", \"I'm so glad"],
  [34, 991, "\"ありがとう！ すごく きれい！ やねを みて！\"", "\"ありがとう！ すてきな ところだね！ やねを みて！\""],
  [34, 991, "\"ありがとう！ すごく きれい！\"],", "\"ありがとう！ すてきな ところだね！\"],"],
  // L1070: First, ... Second, ... = 1つめに、… 2つめに、… (CONV; loop 295/301 style); RP said まず／つぎに
  [36, 1070, "まず、しんかいは くらい。つぎに、つめたい。", "1つめに、しんかいは くらい。2つめに、つめたい。"],
  // L1102: Can you guess what happened next? = つぎに なにが おきたか、わかるかな？ (school/s6/s14/s17/CONV); RP said それから どう なったか (both lines)
  [37, 1102, "それから どう なったか、わかるかい？", "つぎに なにが おきたか、わかるかい？"],
  [37, 1102, "それから どう なったか、わかる？", "つぎに なにが おきたか、わかる？"],
  // L1146: funny-shaped carrots = かたちの おもしろい にんじん (school/s8/s15); RP said へんな かたちの (all 3 lines)
  [39, 1146, "うん。へんな かたちの にんじんは", "うん。かたちの おもしろい にんじんは"],
  [39, 1146, "それに、へんな かたちの にんじんは", "それに、かたちの おもしろい にんじんは"],
  [39, 1146, "きみなら へんな かたちの にんじんを", "きみなら かたちの おもしろい にんじんを"],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */
const S = (n) => `teacher.segments.${n}.subtitleJa`;
const J = S;
const C = (n) => `conversation.lines.${n}.ja`;

export const OPS = [
  // L604: I'm sorry. I think you have the wrong number. = すみません、ばんごうを おまちがえだと おもいます。 / sorry to bother you = おじゃまして すみません (school/s6/s7/s14/s16/CONV)
  [604, S(1), "きょうの 文「あ、おじゃまして ごめんなさい。」", "きょうの 文「あ、おじゃまして すみません。」"],
  [604, S(8), "たとえば「でんわばんごうが ちがうと おもいます。」", "たとえば「ばんごうを おまちがえだと おもいます。」"],
  [604, S(17), "たとえば「まちがい でんわだと おもいます。」", "たとえば「ばんごうを おまちがえだと おもいます。」"],
  [604, S(19), "こたえは B！「ごめんなさい。ばんごうが ちがうと 思います。」", "こたえは B！「すみません、ばんごうを おまちがえだと おもいます。」"],
  [604, S(20), "きょうの 文「すみません。」「でんわばんごうが ちがうと おもいます。」", "きょうの 文「すみません、ばんごうを おまちがえだと おもいます。」"],
  // L662: wrap today's sentences worded unlike school/s1/s15/s16; s19 English read aloud with no Japanese
  [662, S(20), "きょうの 文「じっけんの あとは 手を あらわないと いけない。」「かならず さきに おとなに きこう。」", "きょうの 文「じっけんの あとは てを あらう ひつようが あるよ。」「かならず さきに おとなに きいてね。」"],
  [662, S(19), "こたえは A！ Always ask an adult first. それに", "こたえは A！ Always ask an adult first.「かならず さきに おとなに きいてね。」 それに"],
  // L711: 30ぷん くらい (school/s8/s16)
  [711, S(1), "きょうの 文「ちかてつで 30ぷんぐらい かかるよ。」", "きょうの 文「ちかてつで 30ぷん くらい かかるよ。」"],
  // L782: s19 English read aloud with no Japanese
  [782, S(19), "こたえは A！ What's wrong? ひるごはんは", "こたえは A！ What's wrong?「どう したの？」 ひるごはんは"],
  // L785: Take care of yourself = からだを たいせつにね (school/s1/s7/s16); s19/s8 English with no Japanese; s17 voice ends with the board sentence
  [785, S(20), "さいごに「からだに きを つけてね。」", "さいごに「からだを たいせつにね。」"],
  [785, S(19), "こたえは A！ Get well soon! なんて", "こたえは A！ Get well soon!「はやく げんきに なってね！」 なんて"],
  [785, S(17), "I hope you の あとに しあわせな ねがいを！ たとえば「はやく よく なりますように。」", "I hope you の あとに しあわせな ねがいを！ たとえば「すてきな 1日に なると いいね！」 きょうの 文「はやく よく なると いいね。」"],
  [785, S(8), "I hope you feel better. I hope it's sunny tomorrow. やさしい ことばは ともだちを げんきに できるよ。", "I hope you feel better.「よく なると いいね。」 I hope it's sunny tomorrow.「あした はれると いいな。」 やさしい ことばは ともだちを げんきに できるよ。 きょうの 文「はやく よく なると いいね。」"],
  // L839: today's sentence = school/s6/s14/s15/CONV wording; Q ― A in one 「」
  [839, S(1), "きょうの 文「おもちは おこめから つくる たべもの。」「やわらかくて もちもち だから、きっと きに いるよ。」", "きょうの 文「おもちは おこめで つくる たべものの 1しゅるい だよ。やわらかくて もちもち だから、きっと だいすきに なるよ。」"],
  [839, S(17), "たとえば「もちは おこめから つくる たべもの。やわらかくて もちもち だから、きっと だいすきに なるよ。」", "きょうの 文「おもちは おこめで つくる たべものの 1しゅるい だよ。やわらかくて もちもち だから、きっと だいすきに なるよ。」"],
  [839, S(20), "きょうの 文「おもちは おこめで つくる たべもの。」「やわらかくて もちもち だから、きっと 気に いるよ。」「お正月を おいわい して たべる。」「とうだいに ちがいない！」", "きょうの 文「おもちは おこめで つくる たべものの 1しゅるい だよ。やわらかくて もちもち だから、きっと だいすきに なるよ。」「おしょうがつを おいわいする ために たべるよ。」「きっと とうだいだ！」"],
  [839, S(16), "「見て！ あそこの ひかりは なに？」「きっと とうだいだ！」", "「見て！ あそこの ひかりは なに？ ― きっと とうだいだ！」"],
  // L919: today's sentences = s14/s15/s16 wording (もし … / ほしを 見られる); s7 would = だろう
  [919, S(20), "きょうの 文「でんきが なかったら？」「でんきが なかったら、ろうそくを つかうだろう。」「テレビは 見られないけど、星を 見る ことは できる。」", "きょうの 文「もし でんきが なかったら？」「もし でんきが なかったら、ろうそくを つかうだろう。」「テレビは 見られないけど、ほしを 見られる。」"],
  [919, S(19), "きょうの 文「でんきが なかったら、ろうそくを つかうだろう。」", "きょうの 文「もし でんきが なかったら、ろうそくを つかうだろう。」"],
  [919, S(7), "ハルくん「もし でんきが なかったら、ろうそくを つかうね。」", "ハルくん「もし でんきが なかったら、ろうそくを つかうだろうね。」"],
  // L1005: Not at all = ぜんぜん かまいませんよ (school/s7/s15/CONV); half translation in s16; wrap worded unlike s14/s15
  [1005, S(1), "ぜんぜん いいですよ。」", "ぜんぜん かまいませんよ。」"],
  [1005, S(16), "きょうの 文「かさを かりたいです。」", "きょうの 文「かさを かりたいです。1本 かして もらえますか？」"],
  [1005, S(19), "きょうの 文「かさを かりたいのですが。かして もらえますか？」「少し まって いただけますか？ ― いいですよ。」", "きょうの 文「かさを かりたいです。1本 かして もらえますか？」「すこし まって いただけますか？ ― ぜんぜん かまいませんよ。」"],
  // L1170: goal s1 = the lesson sentence (school/s6/s19 wording), not an example
  [1170, S(1), "たとえば「みらいへの ねがいは なに？ ― どの 子も 学校に いけると いいな。」", "きょうの 文「みらいへの ねがいは なに？ ― すべての 子どもが 学校に いけると いいな。」"],
  // L1190: study the ocean / sea animals = 海の 研究 / 海の 生きもの (school/s21/CONV); Birimo line without speaker; Q ― A in one 「」
  [1190, S(1), "「しょうらい、うみの どうぶつが 大すきだから、うみの べんきょうを したい。」", "「しょうらい、海の 研究を したいな。海の 生きものが 大すきだから。」"],
  [1190, S(6), "ハルくん「しょうらい、うみの どうぶつが 大すきだから、うみの べんきょうを したい。」", "ハルくん「しょうらい、海の 研究を したいな。海の 生きものが 大すきだから。」"],
  [1190, S(15), "「しょうらい、うみの どうぶつが 大すきだから、うみの べんきょうを したい。」", "「しょうらい、海の 研究を したいな。海の 生きものが 大すきだから。」"],
  [1190, S(8), "いいんだよ。」 「ぼくの ブースが いちばん！」", "いいんだよ。」 ビリモ「ぼくの ブースが いちばん！」"],
  [1190, S(16), "「あなたの ゆめは？」「子どもの 本を かきたい。」", "「あなたの ゆめは？ ― 子どもの 本を かきたい。」"],
  [1190, S(17), "「ゆめが かわったら？」「だいじょうぶ！ ゆめは かわって いいんだよ。」", "「ゆめが かわったら どう する？ ― だいじょうぶ！ ゆめは かわっても いいんだよ。」"],
  // L700 s20: appended "Yes, I have. I rode one at a farm. Well done, everyone! Happy 700th lesson!" — gloss said のうじょうで 1かい (farm = ぼくじょう everywhere else), dropped うん、あるよ and 700かい おめでとう
  [700, S(20), "さいごに「のうじょうで 1かい のったよ。」「みんな、よく できました！」", "さいごに「うん、あるよ。ぼくじょうで のったんだ。」「みんな、よく できました！ 700かい おめでとう！」"],
  // L729 s19: boot = ながぐつ (school/s1/s7/s16/s20/RP); s19 said ブーツ
  [729, S(19), "モグラさんの ブーツだ！", "モグラさんの ながぐつだ！"],
  // L729 s20: today's sentences worded unlike s14/s15 (あしあとだね / おおきな いぬ かも)
  [729, S(20), "「たぶん クマの あしあと。」「もしかしたら 大きな 犬かも。」", "「たぶん クマの あしあとだね。」「もしかしたら おおきな いぬ かも。」"],
  // L780 s19: today's sentences worded unlike school/s14/s15 (うれしいです / いままでで いちばんの ショー)
  [780, S(19), "「たのしんで もらえたら うれしいな。」「たのしかった？ ― うん！ さいこうの ショー だった！」", "「たのしんで もらえたら うれしいです。」「たのしかった？ ― うん！ いままでで いちばんの ショー だった！」"],
  // L829 s20: today's sentences worded unlike s1/s14-s16 (すし / 6さいの ときから / みた ことが ないの)
  [829, S(20), "きょうの 文「おすしを つくった ことは ある？」「6さいから サッカーを", "きょうの 文「すしを つくった ことは ある？」「6さいの ときから サッカーを"],
  [829, S(20), "「ゆきを 見た ことが ないんだ。 ― フィンランドに", "「ゆきを みた ことが ないの。 ― フィンランドに"],
  // L932 s1: voice appends "Why is it so cold at night? ― Because the dry air doesn't keep the heat in." with no Japanese; first sentence as in s14
  [932, S(1), "「ひるまは とても あついけど、よるは さむい。」", "「ひるまは とても あついけど、よるは さむいんだ。」 きょうの 文「どうして よるは こんなに さむいの？ ― かわいた くうきは あつさを とじこめて おけないから。」"],
  // L932 s20: today's sentences worded unlike s14-s16 (ひるまは… さむいんだ / どのくらい / こんなに)
  [932, S(20), "「ひるは とても あついけど、よるは さむい。」「どれくらい あついの？", "「ひるまは とても あついけど、よるは さむいんだ。」「どのくらい あついの？"],
  [932, S(20), "どうして よるは そんなに さむいの？", "どうして よるは こんなに さむいの？"],
  // L942 s20: today's sentences worded unlike s1/s8/s14-s16 (山なみは きたに あるよ / ひがし / なんせいに あるよ)
  [942, S(20), "きょうの 文「山は 北に ある。」「川は どこ？ ― くにの 東の ほうに あるよ。」「いちばん 大きな さきゅうは 南西に ある。」", "きょうの 文「山なみは きたに あるよ。」「川は どこ？ ― くにの ひがしの ほうに あるよ。」「いちばん 大きな さきゅうは なんせいに あるよ。」"],
  // L991 s20: today's sentences worded unlike school/s1/s14/s15 (せかいの すみずみへ / すてきな ところだね)
  [991, S(20), "「ひこうきは せかいじゅうへ とびたつ。」「つばさの くうこうへ ようこそ！ ― ありがとう！ きれいだね！」", "「ひこうきは せかいの すみずみへ とびたつ。」「つばさの くうこうへ ようこそ！ ― ありがとう！ すてきな ところだね！」"],
  // L1102 s1/s19/s20: today's sentences worded unlike school/s8/s14-s16 (だれが 山を のぼったと 思う？ / メモじゃなくて… 見てね / おきたか)
  [1102, S(1), "きょうの 文「山に のぼったのは だれだと 思う？ ― クマ！」「メモでは なく、きいて いる 人を 見よう。」", "きょうの 文「だれが 山を のぼったと 思う？ ― クマ！」「メモじゃなくて、きいて いる 人を 見てね。」"],
  [1102, S(19), "きょうの 文「メモでは なく、きいて いる 人を 見よう。」", "きょうの 文「メモじゃなくて、きいて いる 人を 見てね。」"],
  [1102, S(20), "「つぎに なにが あったか わかるかな？」「メモでは なく、きいて いる 人を 見よう。」", "「つぎに なにが おきたか、わかるかな？」「メモじゃなくて、きいて いる 人を 見てね。」"],
  // L1146 s1/s16: today's sentences worded unlike school/s14/s15/s18/s19 (やく 3 か月だよ / 立場から 見ると… たいせつなんだ)
  [1146, S(1), "― 3 か月くらい。」", "― やく 3 か月だよ。」"],
  [1146, S(16), "きょうの 文「のうかの 人から 見ると、どの にんじんも とても たいせつ。」", "きょうの 文「のうかの 人の 立場から 見ると、どの にんじんも たいせつなんだ。」"],
  // L1194 s1/s15/s20: nervous = きんちょう in s8/s15/s18/s19/RP; s1/s20 said ドキドキ and しよう; s15 dropped "Take a deep breath" from the appended sentence
  [1194, S(1), "「すごく ドキドキ する。 ― ドキドキ しても だいじょうぶ。しんこきゅう しよう。」", "「すごく きんちょう する。 ― きんちょう しても だいじょうぶ。しんこきゅう して。」"],
  [1194, S(15), "きょうの 文「すごく きんちょう する。 ― きんちょう しても だいじょうぶ。」", "きょうの 文「すごく きんちょう する。 ― きんちょう しても だいじょうぶ。しんこきゅう して。」"],
  [1194, S(20), "「すごく ドキドキ する。 ― ドキドキ しても だいじょうぶ。しんこきゅう しよう。」", "「すごく きんちょう する。 ― きんちょう しても だいじょうぶ。しんこきゅう して。」"],
  // L1194 s20: "Pause here. Smile. Look at the audience." worded unlike s1/s6/s14 (ここで ひと休み。にっこり。みんなを 見て。)
  [1194, S(20), "「ここで 間を とって。にっこり。聞いて いる 人を 見て。」", "「ここで ひと休み。にっこり。みんなを 見て。」"],
  // L1194 s7: Kiko's appended line split over two 「」 with no speaker name and no あはは
  [1194, S(7), "「わかった、ビリモを 見るね。」「でも 手が ふるえてる。」", "キコちゃん「あはは！ わかった、ビリモを 見るね。でも 手が ふるえてる。」"],
  // L1194 s16: question and answer split over two 「」; worded unlike s1/s20
  [1194, S(16), "「どうだった？」「ずっと よく なったよ！ ぜんぶ きこえた。」", "「いまの どうだった？ ― ずっと よく なった！ ぜんぶの ことばが きこえたよ。」"],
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
