// ループ 316: 44 かいめの ランダム QA（22 レッスン）の なおし（声 0・字幕 ＋ ロールプレイ 日本語）
//  - L712／L764／L788／L790／L889／L1088／L1145／L1177 ほか: きょうの 文を レッスンの ほかと おなじに
//  - L814 s7・L1128 s5・L1120 s7・L1177 s6・L1196 s6／s8: はなす 人の 名前、L1110 みどりの おか（おかね → おかだわ）
//  - ロールプレイ 日本語（L642／L643／L814／L823／L889／L1014／L1033／L1110／L1120／L1122／L1145）
// node scripts/loop316-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  // L642: met = であった (school/s1/s14/s19); RP said あったの (both "met" lines)
  [22, 642, "なかごろで、ドラゴンは ちいさな おんなのこに あったの。", "なかごろで、ドラゴンは ちいさな おんなのこに であったの。"],
  [22, 642, "ルルって いう おんなのこに あったの。", "ルルって いう おんなのこに であったの。"],
  // L814: That's interesting! We do it differently. = わたしたちは ちがう やりかたを するよ (school/s1/s14/s19); RP dropped を するよ
  [28, 814, "わたしたちは ちがう やりかた。おはしを つかうよ。", "わたしたちは ちがう やりかたを するよ。おはしを つかうよ。"],
  // L823: Do you agree? = さんせい？ (school/s1/s14/s20 + RP replies); RP asked そう おもう？ (all 3 lines)
  [28, 823, "とても たのしいの！ そう おもう？", "とても たのしいの！ さんせい？"],
  [28, 823, "なつは たのしいと おもう。そう おもう？", "なつは たのしいと おもう。さんせい？"],
  [28, 823, "ゆきより うみの ほうが いいと おもう。そう おもう？", "ゆきより うみの ほうが いいと おもう。さんせい？"],
  // L1014: Science Center = サイエンス・センター, family discount/ticket = ファミリー わりびき／チケット (school/vocab/s1/s6/s15/CONV); RP said かがくセンター / かぞく (all lines)
  [34, 1014, "\"おとな 1まいと こども 4まい おねがいします。かぞくの わりびき", "\"おとな 1まいと こども 4まい おねがいします。ファミリー わりびき"],
  [34, 1014, "おきゃくさん。おとな 1まいと こども 4まい おねがいします。かぞくの わりびき", "おきゃくさん。おとな 1まいと こども 4まい おねがいします。ファミリー わりびき"],
  [34, 1014, "かぞく チケットは 30ドル です。\"]", "ファミリー チケットは 30ドル です。\"]"],
  [34, 1014, "かぞく チケットは 30ドル です。\", \"Thirty", "ファミリー チケットは 30ドル です。\", \"Thirty"],
  [34, 1014, "かぞく チケットは 30ドル です。たのしんで", "ファミリー チケットは 30ドル です。たのしんで"],
  [34, 1014, "かぞく チケットが ありますよ", "ファミリー チケットが ありますよ"],
  [34, 1014, "かぞく チケットで よろしい", "ファミリー チケットで よろしい"],
  [34, 1014, "2かいの かがくセンター です。\"]", "2かいの サイエンス・センター です。\"]"],
  [34, 1014, "2かいの かがくセンター です。\", \"The second", "2かいの サイエンス・センター です。\", \"The second"],
  [34, 1014, "2かいの かがくセンター です。たのしんで", "2かいの サイエンス・センター です。たのしんで"],
  // L1033: I partly agree = いちぶは さんせい (school/s7/s16/s20/CONV); I'm responsible for washing the dishes = おさらを あらう 係 (school/s1/s14/s19)
  [35, 1033, "ぶぶんてきには さんせい。", "いちぶは さんせい。"],
  [35, 1033, "わたしは おさらあらいの かかり。", "わたしは おさらを あらう かかり。"],
  // L1110: "The green hills!" ja みどりの おかね reads as お金 (money) — closing line
  [37, 1110, "まるい まどから みえた みどりの おかね！", "まるい まどから みえた みどりの おかだわ！"],
  // L1120: Tell me what happened. = なにが あったか 話して (school/s1/s6/s14/s17/s20/CONV); I feel calmer. = おちついたよ
  [38, 1120, "そんな。なにが あったか おしえて。", "そんな。なにが あったか はなして。"],
  [38, 1120, "おちこんでる みたい。なにが あったか おしえて！", "おちこんでる みたい。なにが あったか はなして！"],
  [38, 1120, "おちついて きたよ。きいて くれて ありがとう。", "おちついたよ。きいて くれて ありがとう。"],
  // L1122: Better. We're getting there. = さっきより いいよ。すこしずつね。 (school/s1/s7/s19/CONV)
  [38, 1122, "だいぶ ましに なったよ。もう すこしだね。", "さっきより いいよ。すこしずつね。"],
  // L643: At the end = おわりに (school/s1/s6/s14/CONV; Finally = さいごに). RP glossed "At the end" as さいごに(は) (both lines of the block)
  [22, 643, "うん！ さいごに、ふたりは ともだちに なったね。", "うん！ おわりに、ふたりは ともだちに なったね。"],
  [22, 643, "うん、はじめはね。でも さいごは ちがったよ！", "うん、はじめはね。でも おわりには ちがったよ！"],
  //   The children cheered = こどもたちが かんせいを あげたの (s7/s19/CONV); RP said よろこんで さけんだの (the only line)
  [22, 643, "ううん！ こどもたちが よろこんで さけんだの。", "ううん！ こどもたちが かんせいを あげたの。"],

  // L889: AI can help us, but we should check the answers = AIは たすけて くれるけど、こたえは たしかめた ほうが いい (school/s1/s8/s17/CONV); RP said やくに たつけど (the only line)
  [30, 889, "AIは やくに たつけど、こたえは たしかめた ほうが いいよ。", "AIは たすけて くれるけど、こたえは たしかめた ほうが いいよ。"],

  // L1145: The Lantern of Knowing = 知る ランタン (school/s8/s20/CONV); RP said しる ことの ランタン (both lines of the block)
  [39, 1145, "しる ことの ランタンが ともったんだ！", "しる ランタンが ともったんだ！"],
  [39, 1145, "しる ことの ランタンが かがやいて いるよ！", "しる ランタンが かがやいて いるよ！"],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */const S = (n) => `teacher.segments.${n}.subtitleJa`;
const J = S;
const C = (n) => `conversation.lines.${n}.ja`;

export const OPS = [
  // L631 s8: appended Emma line "Let's ask Professor Quill. He's the librarian. He's an owl!" had no Japanese
  [631, S(8), "としょかんいんの クイルはかせ！", "としょかんいんの クイルはかせ！ わたし「クイルはかせに きいて みましょう。としょかんいんで、ふくろうなの！」"],
  // L631 s20: today's sentences worded unlike school/s1/s14-s16 and dropped すみません
  [631, S(20), "きょうの 文「この としょかんには ほんが 100まんさつ ある。」「どの たなにも ふるい ほんが ある。」「えほんは どこに ありますか？」", "きょうの 文「この としょかんには 100まんさつの ほんが あるよ。」「どの たなにも ふるい ほんが あるね。」「すみません。えほんは どこに ありますか？」"],
  // L642 s6 + CONV 1: "he met" = であった (past), subtitle said であうの
  [642, S(6), "「なかごろで、ちいさな おんなの子に であうの。」", "「なかごろで、ちいさな おんなの子に であったの。」"],
  [642, C(1), "であうの。", "であったの。"],
  // L814 s7: Mateo's appended line "Chopsticks? Can you show me, too?" labelled きょうの 文; "Wonderful." had no Japanese
  [814, S(7), "わたし「たべかたには", "わたし「すてきね。たべかたには"],
  [814, S(7), " きょうの 文「わたしにも やって みせて くれる？」", " マテオ「おはし？ ぼくにも やって みせて くれる？」"],
  // L814 CONV 3: Can you show me, too? = やって みせて くれる？ (lesson phrase), ja said おしえて
  [814, C(3), "ぼくにも おしえて！", "ぼくにも やって みせて くれる？"],
  // L823 s18: quiz options A/B were left in English only
  [823, S(18), "A、No! Summer is bad! B、I see your point, but I like winter better。", "A「いや！ なつなんて だめ！」 B「いいたい ことは わかるけど、わたしは ふゆの ほうが すき。」"],
  // L823 s19: answer worded unlike school/s1/s16 (わかるけど)
  [823, S(19), "「いいたい ことは わかるよ。でも、わたしは ふゆの ほうが すき。」", "「いいたい ことは わかるけど、わたしは ふゆの ほうが すき。」"],
  // L823 s20: today's sentence said ぼくは (school/s1/s16: わたしは)
  [823, S(20), "わかるけど、ぼくは ふゆの", "わかるけど、わたしは ふゆの"],
  // L873 s20: today's sentences worded unlike school/s15/s16 (うんてんしゅは いないよ / いく in kana)
  [873, S(20), "きょうの 文「うんてんしゅが いない。じぶんで はしるんだ。」「この バスは どこへ 行くの？ ― サンタワーへ 行くよ。」", "きょうの 文「うんてんしゅは いないよ。じぶんで はしるんだ。」「この バスは どこへ いくの？ ― サンタワーへ いくよ。」"],
  // L1014 s1: answer worded unlike school/s7/CONV (2かいの サイエンス・センターに あります)
  [1014, S(1), "― サイエンスセンターの 2かいです。", "― 2かいの サイエンス・センターに あります。"],
  // L1014 s19: today's sentences worded unlike school/s1/s13/s14 (1まい/ください/ファミリー) and the answer
  [1014, S(19), "きょうの 文「おとな 1人と 子ども 4人、おねがい します。かぞく わりびきは ありますか？」「きょうりゅうは どこで 見られますか？ ― サイエンス・センターの 2かいです。」", "きょうの 文「おとな 1まいと こども 4まい ください。ファミリー わりびきは ありますか？」「きょうりゅうは どこで 見られますか？ ― 2かいの サイエンス・センターに あります。」"],
  // L1033 s20: today's sentences said たんとう / 家で (every other step: 係 / いえでは)
  [1033, S(20), "きょうの 文「わたしは おさらあらいの たんとう。」「家で なんの たんとう？ ― せんたくものを たたむ たんとう。」", "きょうの 文「わたしは おさらを あらう 係です。」「いえでは なんの 係？ ― わたしは せんたくものを たたむ 係です。」"],
  // L1110 CONV 9: "The green hills!" みどりの おかね reads as お金 (money)
  [1110, C(9), "みどりの おかね！", "みどりの おかだわ！"],
  // L1120 s7: Emma's narration "Biscuit ran right across it!" in 「」 with no speaker reads as Kiko's line
  [1120, S(7), "「ビスケットが その 上を はしって いったの！」", "ビスケットが その 上を はしって いったんだって！"],
  // L1120 s8: question and answer split over two 「」 (s1/s16/s20 use one 「」 with ―)
  [1120, S(8), "「いまは どんな 気持ち？」「おちついたよ。", "「いまは どんな 気持ち？ ― おちついたよ。"],
  // L1122 s8: board "I'm sorry. I didn't mean to hurt you." split in two 「」 and worded unlike school/s14 (なかったんだ)
  [1122, S(8), "たとえば「ごめんね。」「きずつける つもりは なかったの。」", "たとえば「ごめんね。きずつける つもりは なかったんだ。」"],
  // L1122 s16: today's sentence dropped "I'm sorry." (ごめんね。)
  [1122, S(16), "きょうの 文「きずつける つもりは なかったんだ。」", "きょうの 文「ごめんね。きずつける つもりは なかったんだ。」"],
  // L1128 s1: example worded unlike school/s6/s17 (だれが ペンキを ぬるんだい？ ― わたしたちも)
  [1128, S(1), "たとえば「だれが ぬるの？ ― わたしたちが ぬるのを 手つだいます！」", "たとえば「だれが ペンキを ぬるんだい？ ― わたしたちも ぬるのを 手つだいます！」"],
  // L1128 s5: appended Kiko line "Did you see Finn? He's watching the game, but he isn't joining in." — only half, no speaker
  [1128, S(5), " 「フィンを 見た？」", " キコちゃん「フィンを 見た？ ゲームを 見てるけど、入って こないね。」"],
  // L712 s8: voice appends "We're taking the overnight train."; gloss said やこう れっしゃに のるよ, the rest of the lesson (school/s1/s14/CONV) says よるの れっしゃに のるんだよ
  [712, S(8), "きょうの 文「わたしたちは やこう れっしゃに のるよ。」", "きょうの 文「よるの れっしゃに のるんだよ。」"],
  // L712 s15: Q ― A board split over two 「」 (s1/s17/school use ―)
  [712, S(15), "「どの ベッドが わたしの？」「あなたは 2だんベッドの うえよ。」", "「どの ベッドが わたしの？ ― あなたは 2だんベッドの うえよ。」"],
  // L712 s20: today's sentences worded unlike school/s1/s14/s15/s17
  [712, S(20), "きょうの 文「よるの れっしゃに のるよ。」「どの ベッドが わたしの？ ― あなたは うえの だんだよ。」", "きょうの 文「よるの れっしゃに のるんだよ。」「どの ベッドが わたしの？ ― あなたは 2だんベッドの うえよ。」"],

  // L764 s19/s20: today's sentences worded unlike school/s1/s15/s16 (とったの？ ― さびしかったからだよ。 / おもすぎたよ。)
  [764, S(19), "さいごに「どうして ドラゴンは オルゴールを もって いったの？ ― さびしかったから。」", "さいごに「どうして ドラゴンは オルゴールを とったの？ ― さびしかったからだよ。」"],
  [764, S(20), "きょうの 文「あけようと したけど、おもすぎた。」「どうして ドラゴンは オルゴールを もって いったの？ ― さびしかったから。」", "きょうの 文「あけようと したけど、おもすぎたよ。」「どうして ドラゴンは オルゴールを とったの？ ― さびしかったからだよ。」"],

  // L788 s19/s20: Washing your hands is important = てを あらうのは だいじだよ (school/s1/s7/s15/CONV); here 大切(です); Walking ... = あるくのは からだに いいよ (school/s16)
  [788, S(19), "「手を あらう ことは 大切です。」", "「てを あらうのは だいじだよ。」"],
  [788, S(20), "きょうの 文「手を あらうのは 大切。」「歩くのは からだに いい。」", "きょうの 文「てを あらうのは だいじだよ。」「あるくのは からだに いいよ。」"],

  // L790 s17/s20: presentation sentences are polite in school/s1/s6/s14-s16/CONV (たべます／ねむります／ふたり だけです); here plain form + 2人/ねる
  [790, S(17), "たとえば「5にんが まいにち あさごはんを たべる。」", "たとえば「5にんが まいにち あさごはんを たべます。」"],
  [790, S(20), "きょうの 文「5人が 毎日 朝ごはんを たべる。」「ほとんどの 人が 9時間 いじょう ねる。」「毎日 うんどう するのは 2人だけ。」", "きょうの 文「5にんが まいにち あさごはんを たべます。」「ほとんどの ひとが 9じかん いじょう ねむります。」「まいにち うんどう するのは ふたり だけです。」"],

  // L889 s1/s20/s21: the board item "Is that answer right? Let's check it in a book." is ONE item read whole; subtitles split it / said あってる (school/s6/s15/CONV: あって いる？)
  [889, S(1), "きょうの 文「本で たしかめよう。」", "きょうの 文「その こたえ、あって いる？ 本で たしかめよう。」"],
  [889, S(20), "きょうの 文「その こたえ、あってる？」", "きょうの 文「その こたえ、あって いる？ 本で たしかめよう。」"],
  [889, S(21), "きょうの 文「その こたえ、あってる？」「本で たしかめよう。」「AIも まちがえる ことが あるよ。」", "きょうの 文「その こたえ、あって いる？ 本で たしかめよう。」「AI も まちがえる ことが あるんだ。」"],
  // L889 s18: today's sentence example said こたえを; school/s1/s8/s17 say こたえは
  [889, S(18), "たとえば「AIは たすけて くれるけど、こたえを たしかめた ほうが いいね。」", "たとえば「AI は たすけて くれるけど、こたえは たしかめた ほうが いいね。」"],

  // L1088 s1/s20: cave sentence worded unlike school/s8/s16 (その どうくつは … ― かべが … 見えたよ。)
  [1088, S(1), "「ほらあなを なにに たとえられる？ ― かべは ガラスの ように 見えた。」", "「その どうくつは なにに たとえられる？ ― かべが ガラスの ように 見えたよ。」"],
  [1088, S(20), "「ほらあなを なにに たとえられる？ ― かべは ガラスの ように 見えた。」", "「その どうくつは なにに たとえられる？ ― かべが ガラスの ように 見えたよ。」"],

  // L1145 s1: blue-pins sentence worded unlike school/s7/s15/s20 (あらわして いるの？ ― きれいな 水だよ。)
  [1145, S(1), "「青い ピンは なにを しめして いるの？ ― きれいな 水を しめして いるよ。」", "「青い ピンは なにを あらわして いるの？ ― きれいな 水だよ。」"],

  // L1177 s6: voice appends Haru's line "That's awesome, Kiko. You used to hide behind trees!"; subtitle had no speaker and split it over two 「」 (CONV: Haru)
  [1177, S(6), "「すごいね、キコちゃん。」「まえは 木の うしろに かくれて いたのに！」", "ハルくん「すごいね、キコちゃん。まえは 木の うしろに かくれて いたのに！」"],
  // L1177 s20: today's sentences worded unlike school/s1/s14/s15 (こんにちはしか / one board item = one 「」)
  [1177, S(20), "きょうの 文「さいしょは、ハローしか いえなかった。」「いまは えいごで スピーチが できる。」「まえは はずかしがりやだったけど、いまは あたらしい 友だちと 話すのが たのしい。」", "きょうの 文「さいしょは、こんにちはしか いえなかった。いまは、英語で スピーチが できるよ。」「まえは はずかしがりや だったけど、いまは あたらしい 友だちと 話すのが たのしいよ。」"],

  // L1196 s6: voice appends Emma's "Who wants to spin the wheel first?" and Birimo's "Me!"; subtitle had no speaker and no ぼく！ (CONV)
  [1196, S(6), "「さいしょに ルーレットを まわしたい 人は？」", "わたし「さいしょに ルーレットを まわしたい 人は？」 ビリモ「ぼく！」"],
  // L1196 s8: Kiko's line "That sounds exciting. What happened at the end?" was labelled きょうの 文 (and half missing); the today's sentence was worded unlike school/s1/s21
  [1196, S(8), "きょうの 文「わくわく する お話だね。」「それから どう なったの？ ― おしゃべりする 鳥で いっぱいの しまへ ふねで いったの！」", "キコちゃん「わくわく する お話だね。さいごは どう なったの？」 きょうの 文「それから どう なったの？ ― しゃべる 鳥で いっぱいの 島に 船で いったんだよ！」"],
  // L1196 s18: voice appends the whole board item incl. "Have you ever tried it?"; subtitle dropped it
  [1196, S(18), "さいごに「パンケーキ いがいで すきな 食べものは？ ― いちごの スープ！」", "さいごに「パンケーキ いがいで すきな 食べものは？ ― いちごの スープ！ 食べた こと ある？」"],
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
