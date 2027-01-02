// ループ 314: 42 かいめの ランダム QA（22 レッスン）の なおし（声 0・字幕 ＋ ロールプレイ 日本語）
//  - L620／L649／L730／L801／L805／L850／L867／L890／L893／L898／L909／L951／L1037／L1093 ほか: きょうの 文を レッスンの ほかと おなじに
//  - L904 s6・L649 s17・L756 s8・L909 s20・L1199 s7: こえで よむ ことばの 名前と 日本語
//  - ロールプレイ 日本語（L649／L850／L867／L890／L898／L1037／L1199）
// node scripts/loop314-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  // L649: the lesson says あかない / あけられる / あけたら どう なるのかな？ / てがかり (school/s6/s7/s14-s16/CONV); RP ja said ひらかない / ひらける / ひらいたら / ヒント
  [22, 649, "この ほん、ひらかない！ かぎが かかってる。", "この ほん、あかない！ かぎが かかってる。"],
  [22, 649, "かぎを みつけたら、ほんを ひらけるよ。", "もし かぎを みつけたら、ほんを あけられるよ。"],
  [22, 649, "よく みれば、ヒントが みつかるよ。", "よく みれば、てがかりが みつかるよ。"],
  [22, 649, "もし ひらいたら、どう なるの？", "あけたら どう なるのかな？"],
  // L867: key question = クラスの ペットを かった ほうが いいかな？ (school/s1/s13); RP said クラスの ペットが いた ほうが いい？ (both lines)
  [29, 867, "\"がっこうに クラスの ペットが いた ほうが いい？\", \"That's a big question!\"", "\"がっこうで クラスの ペットを かった ほうが いいかな？\", \"That's a big question!\""],
  [29, 867, "うん！ がっこうに クラスの ペットが いた ほうが いい？", "うん！ がっこうで クラスの ペットを かった ほうが いいかな？"],
  // L890: Both sides have good reasons. = どちらの がわにも いい りゆうが あるね (school/s1/s7/s17/CONV); RP said どちらの いけんにも (both lines)
  [30, 890, "どちらの いけんにも いい りゆうが ありますね。みなさん、ありがとう！", "どちらの がわにも いい りゆうが ありますね。みなさん、ありがとう！"],
  [30, 890, "どちらの いけんにも いい りゆうが ありますね。テクノロジーを", "どちらの がわにも いい りゆうが ありますね。テクノロジーを"],
  // L898: One problem is that ～ = もんだいの 1つは (school/s7/s15/CONV); RP said もんだいは (both lines)
  [30, 898, "もんだいは、ねだんが たかいかも しれない こと。", "もんだいの 1つは、ねだんが たかいかも しれない こと。"],
  [30, 898, "もんだいは、こわれやすいかも しれない こと。", "もんだいの 1つは、こわれやすいかも しれない こと。"],
  // L1037: I partly agree. = いちぶは さんせい (school/s7/CONV); RP said ぶぶんてきには さんせい (both lines)
  [35, 1037, "ぶぶんてきには さんせい。おおきな ちずの かんばんも いいよ。", "いちぶは さんせい。おおきな ちずの かんばんも いいよ。"],
  [35, 1037, "ぶぶんてきには さんせい。もって あるけるけど", "いちぶは さんせい。もって あるけるけど"],
  // L850: Both ideas are good! = どちらの いけんも いいね！ (school/s7/s16/s20/CONV); RP ja said どっちの かんがえも (both lines of the block)
  [29, 850, "\"どっちの かんがえも いいね！\",", "\"どちらの いけんも いいね！\","],
  [29, 850, "どっちの かんがえも いいね！ けんかは やめよう。", "どちらの いけんも いいね！ けんかは やめよう。"],
  // L1199: Do you remember when we could only say hello? = あいさつ しか いえなかった ころ、おぼえてる？ (school/s1/s19/CONV); RP said こんにちはしか (both lines of the block)
  [40, 1199, "こんにちはしか いえなかった ころの こと、おぼえてる？\", [", "あいさつ しか いえなかった ころ、おぼえてる？\", ["],
  [40, 1199, "こんにちはしか いえなかった ころの こと、おぼえてる？\", \"Of course!", "あいさつ しか いえなかった ころ、おぼえてる？\", \"Of course!"],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */const S = (n) => `teacher.segments.${n}.subtitleJa`;
const J = S;

export const OPS = [
  // L620 s20: today's sentence worded unlike s14/s15/s16 (dropped ふたりは = "they"; おなかを すかせた vs おなかが すいた)
  [620, S(20), "きょうの 文「ビリモは ほんを よんで いた。」「キコちゃんは えを かいて いた。」「だから パイを たべて いない。」「おなかを すかせた ことりだった！」", "きょうの 文「ビリモは ほんを よんでいた。キコちゃんは えを かいていた。」「だから ふたりは パイを たべていない。」「おなかが すいた ことり だった！」"],
  // L649 s1: appended board "What will happen if we open it?" — subtitle said それを あけたら どう なる？ unlike school/s7/s16 あけたら どう なるのかな？
  [649, S(1), "きょうの 文「それを あけたら どう なる？」", "きょうの 文「あけたら どう なるのかな？」"],
  // L649 s17: English example read aloud with no Japanese
  [649, S(17), "If we open it, we will see…", "If we open it, we will see…（もし あけたら、… が 見えるよ。）"],
  // L867 s6: Haru's key question dropped クラスの ("a class pet") — school/s1/s13 have it
  [867, S(6), "ハルくん「ぼくたちの 学校で ペットを", "ハルくん「ぼくたちの 学校で クラスの ペットを"],
  // L867 s19: today's sentences worded unlike s13/s14/s15 (いい？ / まなべるよ / 毎日 … お休みの 日もね)
  [867, S(19), "きょうの 文「学校で クラスの ペットを かった ほうが いい？」「そう 思う。せきにんを もつ ことを まなべるよ。」「『たいへん』って どういう いみ？ ― ペットは 毎日 おせわが いるんだ。お休みの 日もね。」", "きょうの 文「わたしたちの 学校で クラスの ペットを かった ほうが いいかな？」「そう おもう。せきにんを もつ ことを まなべるから。」「たいへんって どういう いみ？ ― ペットは まいにち おせわが いるの。おやすみの 日も。」"],
  // L890 s20/s21: today's sentence worded unlike s6/s15/CONV; s21 Haru question ハルくんは テクノロジーを どう 思う？ vs school ハル、テクノロジーに ついて どう おもう？
  [890, S(20), "きょうの 文「テクノロジーは 時間の せつやくに なるから、やくに たつと 思う。」「でも、つかいすぎない ほうが いい。」", "きょうの 文「テクノロジーは じかんの せつやくに なるから やくに たつと おもう。」「でも、つかいすぎない ほうが いい。」"],
  [890, S(21), "きょうの 文「時間の せつやくに なるから、テクノロジーは やくに たつと 思う。」「でも、つかいすぎない ほうが いい。」「ハルくんは テクノロジーを どう 思う？」", "きょうの 文「テクノロジーは じかんの せつやくに なるから やくに たつと おもう。でも、つかいすぎない ほうが いい。」「ハル、テクノロジーに ついて どう おもう？」"],
  // L893 s20: today's sentence worded unlike school/s1/s14/s15 (みらいの わたしの / まどが ある)
  [893, S(20), "きょうの 文「みらいの わたしの いえには、やねの 上に にわが ある。」「エネルギーを つくる まどが ある。」", "きょうの 文「わたしの みらいの いえには、やねの 上に にわが あるよ。」「エネルギーを つくる まども あるよ。」"],
  // L898 s19: today's sentences: students = せいと (not みんな), One problem = もんだいの 1つは (school/s1/s7/s15)
  [898, S(19), "きょうの 文「わたしの はつめいは、つづりを チェックする えんぴつ。みんなが もっと じょうずに かけるように なるよ。」「まちがえると 赤く なる 小さな ライトが ついて いる。」「もんだいは、ねだんが 高いかも しれない こと。 ― やすい ぶひんを つかえば いいよ。」", "きょうの 文「わたしの はつめいは、つづりを チェックする えんぴつです。せいとが もっと じょうずに かけるように なります。」「まちがえると あかく なる 小さな ライトが ついて います。」「もんだいの 1つは、ねだんが たかいかも しれない こと。 ― やすい ぶひんを つかえば いいよ。」"],
  // L904 s6: appended board = Birimo's line "Look! My top is spinning! Round and round!" — subtitle called it きょうの 文「くるくる まわる！」
  [904, S(6), " きょうの 文「くるくる まわる！」", " ビリモ「見て！ ぼくの こまが まわってる！ くるくる くるくる！」"],
  // L1037 s20: today's sentences worded unlike school/s1/s14/s15/s16 (かんこうきゃく / のせよう？ / としょかん)
  [1037, S(20), "きょうの 文「かんこうきゃくの ための 地図を つくるのは どう？」「地図に なにを のせよう？ ― としょかんと 公園を のせよう。」", "きょうの 文「まちに くる 人の ために 地図を つくるのは どう？」「地図に なにを のせる？ ― 図書館と 公園を のせよう。」 purchase（buy の かしこまった ことば）"],
  // L1178 s17: today's sentence split into two sentences unlike school/s1/s14/s20
  [1178, S(17), "きょうの 文「いちばん むずかしかったのは 人の まえで 話す こと。だけど、つづけたんだ。」", "きょうの 文「いちばん むずかしかったのは 人の まえで 話す ことだったけど、つづけたんだ。」"],
  // L723 s20: bat = こうもり everywhere in the lesson (school/vocab-free steps/s1/s6/s8/s14/s19/CONV/RP); only the wrap wrote コウモリ (owner loop267:127)
  [723, S(20), "「ひだりうえの すみに コウモリが いるよ。」", "「ひだりうえの すみに こうもりが いるよ。」"],

  // L730 s1/s8/s20: today's sentences worded unlike school/s7/s15/s16/s19/CONV/RP (owner loop265:329/330, loop266:396)
  //   (りんごの はずが ない。やわらかすぎるもの。 = ONE board item; きっと くつしたの ボールだ！)
  [730, S(1), "きょうの 文「りんごの はずは ない。」「やわらかすぎる。」「くつしたボールに ちがいない！」", "きょうの 文「りんごの はずが ない。やわらかすぎるもの。」「きっと くつしたの ボールだ！」"],
  [730, S(8), "たとえば「まるいから ボール かもしれない。」「りんごの はずは ない。」「やわらかすぎる。」", "たとえば「まるいから、ボール かもしれない。」「りんごの はずが ない。やわらかすぎるもの。」"],
  [730, S(20), "きょうの 文「まるいから ボール かも しれない。」「りんごの はずが ない。」「やわらかすぎる。」「くつしたボールに ちがいない！」", "きょうの 文「まるいから、ボール かもしれない。」「りんごの はずが ない。やわらかすぎるもの。」「きっと くつしたの ボールだ！」"],

  // L756 s8: voice appends "I'm nervous. Don't worry. You'll be great." but the subtitle glosses only「しんぱい しないで。」 (owner loop265:339)
  [756, S(8), "たとえば「どきどき する。」「しんぱい しないで。」", "たとえば「どきどき する。」「しんぱい しないで。きっと うまく いくよ。」"],
  // L756 s16: two-speaker "Q ― A" board split over two 「」 (school/s20 use ―) (no older owner)
  [756, S(16), "「つかれた。」「ひとやすみ しよう。」", "「つかれた。 ― ひとやすみ しよう。」"],
  // L756 s20: You'll be great = きっと うまく いくよ (school/s1/s6/s8/s15/s17/CONV/RP); wrap said きっと だいじょうぶ (owner loop267:151)
  [756, S(20), "「しんぱい しないで。きっと だいじょうぶ。」", "「しんぱい しないで。きっと うまく いくよ。」"],

  // L762 s20: They heard a strange sound. = ふしぎな おとが きこえたの (school/s1/s15); wrap said へんな おとが きこえた (owner loop267:156)
  [762, S(20), "へんな おとが きこえた。", "ふしぎな おとが きこえたの。"],

  // L801 s20: today's sentences worded unlike school/s1/s6/s7/s14-s16/CONV/RP (ママに 話すよ / なにを する？ / しんぱい。) (owner loop266:417)
  [801, S(20), "きょうの 文「しんぱいな ときは、ママに 話すよ。」「しんぱいな とき、なにを する？」「おまつりの スピーチが しんぱい。」", "きょうの 文「しんぱいな ときは、おかあさんに はなすよ。」「しんぱいな とき、どう する？」「おまつりの スピーチが しんぱいなの。」"],

  // L805 s6/s7: the lesson calls them おちつく プラン (title/s0/s8/s17/s20/CONV/RP); these two lines said おちつく ための ほうほう / おちつく ほうほう (owner loop251:44/45)
  [805, S(6), "わたし「おちつく ための ほうほうを はなしあいましょう。だれから いく？」", "わたし「おちつく プランを はっぴょう しましょう。だれから いく？」"],
  [805, S(7), "これも おちつく ほうほう？", "これって おちつく プラン？"],
  // L805 s8/s20: I take deep breaths = しんこきゅうを するよ (school/s7/s16/CONV/RP); wrap/point said ふかく いきを する (owner loop265:357, loop266:419)
  [805, S(8), "たとえば「おこった ときは 10まで かぞえる。」「きんちょうした ときは ふかく いきを する。」", "たとえば「おこった ときは、10まで かぞえるよ。」「きんちょうした ときは、しんこきゅうを するよ。」"],
  [805, S(20), "きょうの 文「おこった ときは、10まで かぞえる。」「かなしい ときは、くまの ぬいぐるみを だきしめる。」「きんちょう した ときは、ふかく いきを する。」", "きょうの 文「おこった ときは、10まで かぞえるよ。」「かなしい ときは、くまの ぬいぐるみを だきしめるよ。」「きんちょうした ときは、しんこきゅうを するよ。」"],

  // L850 s8: Both ideas are good! = どちらの いけんも いいね！ (school/s7/s16/s20/CONV); point said どちらの かんがえも (owner loop251:55)
  [850, S(8), "どちらの かんがえも いいね！", "どちらの いけんも いいね！"],
  // L850 s20: today's sentences worded unlike school/s1/s6/s7/s14/s15/s19/CONV (ぼくは さんせい。なつやすみが ながいから。) (owner loop266:441)
  [850, S(20), "きょうの 文「夏休みは ながいから さんせい。」「冬が いちばん すきな きせつだから はんたい。」", "きょうの 文「ぼくは さんせい。なつやすみが ながいから。」「わたしは はんたい。ふゆが いちばん すきな きせつだから。」"],

  // L909 s17: today's sentence must show the lesson's passive point: むかしの 人に よって つくられたんだ (school/s1/s14/s20/CONV) (owner loop264:92)
  [909, S(17), "きょうの 文「この つぼは むかしの 人たちが つくった。」", "きょうの 文「この つぼは むかしの 人に よって つくられたんだ。」"],
  // L909 s20: How old is it? ― It's about 5,000 years old. = どのくらい ふるいの？ ― やく 5000ねん まえの ものだよ (school/s7/s8/s16/CONV); (owner loop267:236)
  //   voice also appends "the 21st century. the 20th century." with no Japanese (s19 style: the 20th century（20せいき）)
  [909, S(20), "きょうの 文「どれくらい ふるいの？ ― だいたい 5000年 まえの ものだよ。」", "きょうの 文「どのくらい ふるいの？ ― やく 5000ねん まえの ものだよ。」「the 21st century（21せいき）」「the 20th century（20せいき）」"],

  // L951 s19/s20: 大切 only here, たいせつ everywhere else; core sentence dropped とても; answer ending からだよ (school/s6/s7/s14/s15/CONV) (owner loop267:278/279)
  [951, S(19), "さいごに「どうして 水は そんなに 大切なの？ ― ここでは ほとんど 雨が ふらないから。」", "さいごに「どうして 水は そんなに たいせつなの？ ― ここでは ほとんど 雨が ふらないからだよ。」"],
  [951, S(20), "きょうの 文「さばくでは 水は 大切。」「どうして 水は そんなに 大切なの？ ― ここでは ほとんど 雨が ふらないから。」", "きょうの 文「さばくでは 水は とても たいせつ なんだ。」「どうして 水は そんなに たいせつなの？ ― ここでは ほとんど 雨が ふらないからだよ。」"],

  // L1093 s1/s20: secret garden = ひみつの にわ (s6/s15/RP; school/CONV 庭); only s1/s20 said 花ぞのへの とびらを あける (owner loop269:563, loop267:452)
  [1093, S(1), "きょうの 文「もし まほうの かぎを 見つけたら、ひみつの 花ぞのへの とびらを あける。」", "きょうの 文「もし まほうの かぎを 見つけたら、ひみつの にわの ドアを あけるよ。」"],
  [1093, S(20), "「もし まほうの かぎを 見つけたら、ひみつの 花ぞのへの とびらを あける。」", "「もし まほうの かぎを 見つけたら、ひみつの にわの ドアを あけるよ。」"],
  // L1093 s16: "Q ― A" board split over two 「」 (s19/s20 use ―) (no older owner)
  [1093, S(16), "「どうして そう するの？」 「ずっと 見て みたかったから。」", "「どうして そう するの？ ― ずっと 見て みたかったから。」"],

  // L1199 s7: voice appends "Same here. Do you remember when we could only say hello?" — subtitle drops Same here. and says ハローしか (school/s1/s19/CONV: あいさつ しか) (no older owner)
  [1199, S(7), "リコちゃん「ハローしか いえなかった ころ、おぼえてる？」", "リコちゃん「わたしも おなじ。あいさつ しか いえなかった ころ、おぼえてる？」"],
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
