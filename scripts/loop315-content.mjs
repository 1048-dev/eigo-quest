// ループ 315: 43 かいめの ランダム QA（22 レッスン）の なおし（声 0・字幕 ＋ ロールプレイ 日本語）
//  - L653／L676／L685／L689／L702／L708／L777／L779／L934／L945／L1055／L1114／L1121／L1173／L1179／L1198 ほか: きょうの 文を レッスンの ほかと おなじに
//  - L1179 s8（いみの まちがい）・L1114 s6・L1198 s6・L689 s8: はなす 人の 名前と 日本語、よみあげる 英語に 日本語
//  - ロールプレイ 日本語（L603／L653／L779／L1055／L1114／L1179）
// node scripts/loop315-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  // L653: "Oh no!" she cried sadly. = 「ああ、どうしよう！」と かのじょは かなしそうに さけんだ。 (school/s1/s15/s20); RP said 「どうしよう！」と ルルは かなしそうに いった。
  [22, 653, "「どうしよう！」と ルルは かなしそうに いった。", "「ああ、どうしよう！」と かのじょは かなしそうに さけんだ。"],
  // L653: Hooray! We fixed the robot! = ばんざい！ロボットを なおしたよ！ (s18/CONV), The robot works again! = ばんざい！ ロボットが また うごいた！ (s19); RP said やったー！ ロボットが なおった！ (all 3 lines)
  [22, 653, "「やったー！ ロボットが なおった！」", "「ばんざい！ ロボットを なおしたよ！」"],
  [22, 653, "\"やったー！ ロボットが なおった！\"", "\"ばんざい！ ロボットを なおしたよ！\""],
  [22, 653, "やったー！ ロボットが また うごいた！", "ばんざい！ ロボットが また うごいた！"],
  // L1114: At first I was nervous = さいしょは きんちょう したけど (school/s1/s8/s16/s21/CONV); RP said どきどき (both lines)
  [38, 1114, "あたらしい ことで どきどき した ことは ある？", "あたらしい ことで きんちょう した ことは ある？"],
  [38, 1114, "さいしょは どきどき したけど、", "さいしょは きんちょう したけど、"],
  // L1179: Everyone makes them. = みんな まちがえるよ (school/s1/s15); RP said だれでも
  [40, 1179, "まちがいを こわがらないで。だれでも まちがえるよ。", "まちがいを こわがらないで。みんな まちがえるよ。"],
  // L603: Hold on, please. (I'll get him.) = すこし まってね。よんでくるね。 (school/s1/s6/s14/CONV); RP said すこし おまちください (all 4 lines of the block)
  [21, 603, "はい。すこし おまちください。よんで きますね。", "はい。すこし まってね。よんでくるね。"],
  [21, 603, "\"はい！ すこし おまちください。\"", "\"はい！ すこし まってね。\""],
  [21, 603, "ありがとう。すこし おまちください！", "ありがとう。すこし まってね！"],
  [21, 603, "わかった、すこし おまちください！", "わかった、すこし まってね！"],

  // L779: enjoy = たのしい (school/s1/s2/s6/s13/CONV); RP said すき for "What do you enjoy? / I enjoy ～" (all 4 lines of the block)
  [26, 779, "ここで なにを するのが すき？", "ここで なにを するのが たのしい？"],
  [26, 779, "ステージで うたうのが すき。", "ステージで うたうのが たのしい。"],
  [26, 779, "ステージで えんじるのが すき。", "ステージで えんじるのが たのしい。"],
  [26, 779, "\"〇〇 が すき。\"", "\"〇〇 が たのしい。\""],

  // L1055: One/Another amazing fact = ひとつ／もう ひとつ おどろきの じじつ (school/s1/s6/s7/s14/CONV); RP said おどろきの はなし (all lines)
  [36, 1055, "わたしに おどろきの はなしを おしえて くれる？", "わたしに おどろきの じじつを おしえて くれる？"],
  [36, 1055, "\"うん！ おどろきの はなしの 1つは、ダイオウイカの めが おさらくらい おおきい ことだよ。\", \"As big", "\"うん！ ひとつ おどろきの じじつは、ダイオウイカの めが おさらくらい おおきい ことだよ。\", \"As big"],
  [36, 1055, "おどろきの はなしの 1つは、ダイオウイカの めが おさらくらい おおきい ことだよ。やく 27センチ", "ひとつ おどろきの じじつは、ダイオウイカの めが おさらくらい おおきい ことだよ。やく 27センチ"],
  [36, 1055, "ほかにも はなしは ある？", "ほかにも おどろきの じじつは ある？"],
  [36, 1055, "うん！ もう 1つの おどろきの はなしは、じぶんで", "うん！ もう ひとつ おどろきの じじつは、じぶんで"],
  [36, 1055, "いいよ！ もう 1つの おどろきの はなしは、きみ みたいに", "いいよ！ もう ひとつ おどろきの じじつは、きみ みたいに"],
  [36, 1055, "わたしが はなしを する ばん。もう 1つの おどろきの はなしは、チューブワームが", "わたしが じじつを しょうかい する ばん。もう ひとつ おどろきの じじつは、チューブワームが"],
  [36, 1055, "きみたちの おどろきの はなしで ひかったのよ！", "きみたちの おどろきの じじつで ひかったのよ！"],
  //   Where did you find that? = それ、どこで みつけたの？ (school/s1/s6/s17/s18/CONV); RP said しったの (all 4 lines)
  [36, 1055, "\"Where did you find that?\", \"それ、どこで しったの？\"", "\"Where did you find that?\", \"それ、どこで みつけたの？\""],
  [36, 1055, "すごく かっこいい！ それ、どこで しったの？", "すっごーい！ それ、どこで みつけたの？"],
  [36, 1055, "ええっ！ それ、どこで しったの？", "ええっ！ それ、どこで みつけたの？"],
  [36, 1055, "ないんだ！ それ、どこで しったの？", "ないんだ！ それ、どこで みつけたの？"],
  //   That's so cool! = すっごーい！ (school/s7/CONV); RP said すごく かっこいい (both lines; the other one is in the op above)
  [36, 1055, "\"すごく かっこいい！\", \"Right?", "\"すっごーい！\", \"Right?"],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */const S = (n) => `teacher.segments.${n}.subtitleJa`;
const J = S;

export const OPS = [
  // L653 s7: appended board lines "Great!" (Emma) and "Ha ha!" (Kiko) had no Japanese
  [653, S(7), "「つぎは ビリモ、", "「いいわね！ つぎは ビリモ、"],
  [653, S(7), "「おなじ ことばなのに、ぜんぜん ちがって きこえる。」", "「あはは！ おなじ ことばなのに、ぜんぜん ちがって きこえる。」"],
  // L653 s8: appended she cried sadly glossed ああ、たいへん！ unlike school/s1/s15/s20 ああ、どうしよう！
  [653, S(8), "たとえば「『ああ、たいへん！』と", "たとえば「『ああ、どうしよう！』と"],
  // L676 s8: appended "Is this spoon made of metal? Yes, it is." — subtitle dropped the answer; いる vs いるよ
  [676, S(8), "たとえば「この いすは きで できて いる。」「この スプーンは きんぞくで できて いる？」", "たとえば「この いすは きで できて いるよ。」「この スプーンは きんぞくで できて いる？ ― うん、そうだよ。」"],
  // L676 s16: question and answer split over two 「」
  [676, S(16), "「この スプーンは きんぞくで できて いる？」「うん、そうだよ。」", "「この スプーンは きんぞくで できて いる？ ― うん、そうだよ。」"],
  // L676 s20: today's sentences worded unlike school/s1/s14-s16 (木 / いる) and the answer "Yes, it is." missing
  [676, S(20), "きょうの 文「この いすは 木で できて いる。」「まどは ガラスで できて いる。」「この スプーンは きんぞくで できて いる？」", "きょうの 文「この いすは きで できて いるよ。」「まどは ガラスで できて いるよ。」「この スプーンは きんぞくで できて いる？ ― うん、そうだよ。」"],
  // L702 s1/s20: in twenty minutes = 20ぷんごに (school/s7/s16/CONV), not 20ぷんで
  [702, S(1), "きょうの 文「つぎのは 20ぷんで くるよ。」", "きょうの 文「つぎのは 20ぷんごに くるよ。」"],
  [702, S(20), "さいごに「つぎのは 20ぷんで くるよ。」", "さいごに「つぎのは 20ぷんごに くるよ。」"],
  // L702 s8: appended board "I missed the train! When's the next one?" glossed でんしゃに のりおくれた！ (train = れっしゃ in this lesson) and split into two 「」
  [702, S(8), "たとえば「でんしゃに のりおくれた！」「つぎのは いつ？」", "たとえば「のりおくれた！ つぎのは いつ？」"],
  // L777 s6: script = だいほん everywhere else (title/vocab/school/CONV); subtitle said きゃくほん
  [777, S(6), "「みじかい きゃくほんを かいたの。」", "「みじかい だいほんを かいたの。」"],
  // L777 s7: appended Emma line "Wonderful! Write the name, then the line. Try eight to ten lines." glossed セリフを 8から 10こ (elsewhere 8〜10 ぎょう)
  [777, S(7), "セリフを 8から 10こ かいて みよう。", "「すてき！ なまえを かいて、それから セリフ。8〜10 ぎょう かいて みてね。」"],
  // L777 s19: today's sentences worded unlike school/s1/s13/s14 (ある日 / 見つけた / ぼうしを 見て)
  [777, S(19), "きょうの 文「ナレーター：ある日、キツネが まほうの ぼうしを 見つけた。」「キツネ：ぼくの あたらしい ぼうしを 見て！」", "きょうの 文「ナレーター：ある ひ、キツネが まほうの ぼうしを みつけました。」「キツネ：みて、ぼくの あたらしい ぼうし！」"],
  // L934 s1: appended board worded unlike school/s7/s16 (4つの きせつが ある)
  [934, S(1), "たとえば「日本のように、4つの きせつが ある ところも ある。」", "たとえば「日本の ように、きせつが 4つ ある ところも あるよ。」"],
  // L934 s19/s20: today's sentences worded unlike school/s14-s16 (てんきは どう？ / 1年じゅう 雨)
  [934, S(19), "さいごに「ねったいうりんの てんきは どう？ ― 1年じゅう あつくて 雨が おおいよ。」", "さいごに「ねったいうりんは どんな てんき？ ― 1ねんじゅう あつくて あめが おおいよ。」"],
  [934, S(20), "きょうの 文「1年じゅう 雨が おおい ところも ある。」「ねったいうりんの てんきは どう？ ― 1年じゅう あつくて 雨が おおいよ。」「日本の ように きせつが 4つ ある ところも ある。」", "きょうの 文「1ねんじゅう あめが おおい ところも あるんだ。」「ねったいうりんは どんな てんき？ ― 1ねんじゅう あつくて あめが おおいよ。」「日本の ように、きせつが 4つ ある ところも あるよ。」"],
  // L945 s7/s16: It's two kilometers to the north of the big red rock. = 大きな あかい いわから きたへ 2キロの ところだよ (school/s20/CONV); subtitle said いわの 2キロ きただよ
  [945, S(7), "リコちゃん「大きな あかい いわの 2キロ きただよ。」", "リコちゃん「大きな あかい いわから きたへ 2キロの ところだよ。」"],
  [945, S(16), "「いどは どこ？ ― 大きな あかい いわの 2キロ きただよ。」", "「いどは どこ？ ― 大きな あかい いわから きたへ 2キロの ところだよ。」"],
  // L1114 s6: four appended character lines with no speaker names (Kiko asks, Riko answers)
  [1114, S(6), "「リコちゃん、だいじょうぶ？」「すごい 水しぶきだったね！」「へいき。でも 顔が すごく あつい。」「この ピンクの もや、見て！」", "キコちゃん「リコちゃん、だいじょうぶ？ すごい 水しぶきだったね！」 リコちゃん「へいき。でも 顔が すごく あつい。この ピンクの もや、見て！」"],
  // L1114 s18/s20: today's sentence worded unlike school/s1/s15/s16/s21 (はじめは / それから / とても)
  [1114, S(18), "きょうの 文「はじめは きんちょう したけど、それから たのしく なった。」", "きょうの 文「さいしょは きんちょう したけど、そのあと たのしく なったよ。」"],
  [1114, S(20), "きょうの 文「とても はずかしかったけど、それから ほっと した。」", "きょうの 文「すごく はずかしかったけど、そのあと ほっと したんだ。」"],
  // L1121 s8: today's sentences worded unlike school/s1/s15/s19 (どっちへ / そのほうが / いっしょに)
  [1121, S(8), "きょうの 文「どっちへ いけば いい？ ― 右が いいと 思う。そのほうが あんぜんだから。」「きりが こく なって きた。 ― とまって、いっしょに いよう。」", "きょうの 文「どっちに いけば いい？ ― 右が いいと 思う。そっちの ほうが あんぜんだから。」「きりが こく なって きた。 ― とまって、みんなで いっしょに いよう。」"],
  // L1173 s6: appended Haru line starts "No way!" (CONV うそ！) — missing
  [1173, S(6), "ハルくん「深海魚が", "ハルくん「うそ！ 深海魚が"],
  // L1173 s8: appended board = today's sentence, glossed unlike school/s1/s14/s20
  [1173, S(8), "たとえば「はじめた ときから たくさん まなんで きたよ。」", "たとえば「はじめた ときから、ほんとうに たくさん まなんだよ。」"],
  // L1179 s8: WRONG meaning: "Mine taught me so much" = my mistakes taught me a lot (CONV), subtitle said ぼくの 先生も…; no speaker names
  [1179, S(8), "「まちがいを こわがらないで、と かくよ。」「ぼくの 先生も たくさん おしえて くれた。」「ぼくのは、歌を うたおう！」", "ハルくん「ぼくは『まちがいを こわがらないで』って 書く。ぼくは まちがいから たくさん まなんだから。」 ビリモ「ぼくのは『歌を うたおう！』。歌うと 英語が あったかい パンケーキみたいに なるんだ。」"],
  // L1179 s20: today's sentences worded unlike school/s1/s14/s15 (毎日 えいご / こと。 / だれでも, one board item split in two)
  [1179, S(20), "きょうの 文「わたしの アドバイスは、毎日 えいごを きく こと。」「まちがいを こわがらないで。」「だれでも まちがえるよ。」", "きょうの 文「わたしの アドバイスは、まいにち 英語を きく ことだよ。」「まちがいを こわがらないで。みんな まちがえるよ。」"],
  // L1198 s6: subtitle dropped "I am." / "I agree." and put Emma's "Who's first?" at the end without a speaker
  [1198, S(6), "あるの。」 リコちゃんが むねを はって「", "あるの。だれから する？」 リコちゃんが むねを はって「わたし。"],
  [1198, S(6), "キコちゃん「れいを あげて くれる？」 「だれから する？」", "キコちゃん「さんせい。れいを あげて くれる？」"],
  // L1198 s8/s16: Because when you share food, you share stories, too. = 食べものを わけあうと、お話も わけあう からだよ (school/s1/s20/CONV); subtitle said わけあえるから
  [1198, S(8), "ビリモ「たべものを わけあうと、お話も わけあえるから。」", "ビリモ「食べものを わけあうと、お話も わけあう からだよ。」"],
  [1198, S(16), "「どうして そう おもうの？ ― たべものを わけあうと、お話も わけあえるから。」", "「どうして そう 思うの？ ― 食べものを わけあうと、お話も わけあう からだよ。」"],
  // L603 s8: voice appends "Hold on, please. Thank you for waiting."; Hold on, please = すこし まってね (school/s1/s6/s14/CONV), here おまちください
  [603, S(8), "たとえば「おまちください。」「おまたせ しました。」", "たとえば「すこし まってね。」「おまたせしました。」"],

  // L685 s1/s21: today's sentences worded unlike school/s15-s17 (いつかめ／とおかめ／みっか in kana; 5日め・10日め・3日 only in s21)
  [685, S(1), "きょうの 文「とおかめには、はっぱが 4まい あった。」", "きょうの 文「とおかめには、はっぱが 4まい ありました。」"],
  [685, S(21), "きょうの 文「5日めに、くきは 3センチ だった。」「10日めに、はっぱが 4まい あった。」「3日で 2センチ のびた。」", "きょうの 文「いつかめに、くきは 3 センチメートルの たかさでした。」「とおかめには、はっぱが 4まい ありました。」「みっかで 2 センチメートル のびました。」"],

  // L689 s8: voice appends Riko's line "And in the storeroom, we found a dusty box. It's made of wood!"; subtitle said ものおき (s6/CONV/RP: ざいりょうこ) and had no speaker
  [689, S(8), "そして ものおきで ほこりだらけの きの はこを みつけたのよ。", "リコちゃん「それに ざいりょうこで ほこりだらけの はこを みつけたね。きで できて いる！」"],
  // L689 s20: today's sentences worded unlike school/s1/s14/s16/CONV (まなんだね／ねむる たねが めを さますと よそうするよ)
  [689, S(20), "「みどりの けんきゅうじょで たくさん まなんだ。」「こおりを あたためると とける。」「ねむる たねは 目を さますと よそう します。」", "「みどりの けんきゅうじょで たくさん まなんだね。」「こおりを あたためると とける。」「ねむる たねが めを さますと よそうするよ。」"],

  // L708 s8: today's sentence「この せき、あいて いますか？」 vs school/s1/s6/s14/s17/CONV「この せき、だれか すわって いますか？」
  [708, S(8), "きょうの 文「すみません。この せき、あいて いますか？」", "きょうの 文「すみません。この せき、だれか すわって いますか？」"],
  // L708 s20: answer / bag line worded unlike school/s1/s15/s16/s19
  [708, S(20), "「いいえ。どうぞ すわって ください。」「かばんを うえに おいても いい？ ― いいよ。てつだうね。」", "「いいえ、あいて いますよ。どうぞ すわって ください。」「かばんを うえに のせても いい？ ― もちろん。ほら、てつだうよ。」"],

  // L769 s8: voice appends "What does it say here?, It says, The princess cries quietly." — the answer half has no Japanese
  [769, S(8), "ゆびさして「ここには なんて かいて ある？」と きこう。", "ゆびさして「ここには なんて かいて ある？」と きこう。 たとえば「ここには なんて かいて ある？ ―『おひめさまは しずかに なく』って かいて あるよ。」"],
  // L769 s20: voice reads the whole Q ― A board item; subtitle gave only the answer half (school/s16 style)
  [769, S(20), "「『おひめさまは しずかに なく』って かいて あるよ。」", "「ここには なんて かいて ある？ ―『おひめさまは しずかに なく』って かいて あるよ。」"],

  // L771 s19: 「けんと オルゴールが いる。」 vs school/s1/s14/s18「いるよ。」
  [771, S(19), "「ほかに なにが いる？ ― けんと オルゴールが いる。」", "「ほかに なにが いる？ ― けんと オルゴールが いるよ。」"],

  // L779 s18/s19: on the stage = ステージで (school/s1/s6/s13/CONV/RP); decided to try something new = チャレンジ する ことに したんだ (s1/s6/s14/CONV)
  [779, S(18), "たとえば「ぶたいで うたうのが たのしい。」", "たとえば「ステージで うたうのが たのしい。」"],
  [779, S(19), "きょうの 文「ぶたいで うたうのが たのしい。」「あたらしい ことに ちょうせん する ことに したよ。」", "きょうの 文「ステージで うたうのが たのしい。」「あたらしい ことに チャレンジ する ことに したんだ。」"],

  // L783 s8: voice appends "My stomach hurts. I ate too much." but the gloss gave only「たべすぎちゃった。」
  [783, S(8), "たとえば「たべすぎちゃった。」", "たとえば「おなかが いたい。たべすぎちゃった。」"],
  // L783 s15: Q ― A board split over two 「」 (s1/s20/school use ―)
  [783, S(15), "「だいじょうぶ？」「あんまり。」", "「だいじょうぶ？ ― あんまり。」"],

  // L1055 s8/s19: today's sentences worded unlike school/s1/s6/s7/s14/s15/CONV (ひとつ おどろきの じじつ / おさらくらい / すっごーい / それ、どこで 見つけたの)
  [1055, S(8), "たとえば「もう 1つの すごい じじつは、じぶんで ひかりを つくる 魚が いる こと。 ― すごく かっこいい！」", "たとえば「もう ひとつ おどろきの じじつは、じぶんで ひかりを つくる 魚が いる ことです。 ― すっごーい！」"],
  [1055, S(19), "きょうの 文「すごい じじつの 1つは、ダイオウイカの 目が おさらほど 大きい こと。」「もう 1つの すごい じじつは、じぶんで ひかりを つくる 魚が いる こと。 ― すごく かっこいい！」「どこで 見つけたの？ ― すいぞくかんの ホールの かんばんで 読んだよ。」", "きょうの 文「ひとつ おどろきの じじつは、ダイオウイカの 目が おさらくらい 大きい ことです。」「もう ひとつ おどろきの じじつは、じぶんで ひかりを つくる 魚が いる ことです。 ― すっごーい！」「それ、どこで 見つけたの？ ― すいぞくかんの ホールの かんばんで よんだよ。」"],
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
