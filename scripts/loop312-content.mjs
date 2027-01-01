// ループ 312: 40 かいめの ランダム QA（22 レッスン）の なおし（声 0・字幕 ＋ ロールプレイ 日本語）
//  - L425／L471／L491 s1・s17・s19: こえで よむ 英語に 日本語を つける
//  - L624／L744／L857／L955／L960／L971／L1035／L1059／L1078／L1097／L1118／L1176 ほか: きょうの 文を レッスンの ほかと おなじに
//  - ロールプレイ 日本語（L858／L960／L1059／L1078／L1118／L1164／L1176）
// node scripts/loop312-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  // L960: its own = その ばしょ だけの (s9 point, school, s1/s15/s19/CONV); RP ja dropped it (only two such lines in the block)
  [32, 960, "ちきゅうの どの ばしょにも、すてきな ものがたりが あるんだね。", "ちきゅうの どの ばしょにも、その ばしょ だけの すばらしい ものがたりが あるんだね。"],
  [32, 960, "ちきゅうの どの ばしょにも、すてきな ものがたりが あると おもう。", "ちきゅうの どの ばしょにも、その ばしょ だけの すばらしい ものがたりが あると おもう。"],
  // L858: target expression ja differs from the lesson (それは いい れいだね。ありがとう！)
  [29, 858, "\"すごく いい れい だね。ありがとう！\"", "\"それは いい れいだね。ありがとう！\""],
  // L1059: anglerfish = アンコウ everywhere in the lesson
  [36, 1059, "チョウチンアンコウは バスくらい", "アンコウは バスくらい"],
  // L1078: child lines vs school ja (けずって、じじつを 1つ たそう / どこで みつけたの)
  [36, 1078, "\"よけいな ことばを けして、じじつを たそう。\"", "\"よけいな ことばを けずって、じじつを 1つ たそう。\""],
  [36, 1078, "いい じじつ！ それ、どこで しったの？", "いい じじつ！ それ、どこで みつけたの？"],
  // L1118: target expressions ja vs the lesson (whole block)
  [38, 1118, "あらら！ アドバイスが ほしい？ それとも きいて ほしい だけ？", "あらら！ アドバイスが ほしい？ それとも、ただ きいて ほしい？"],
  [38, 1118, "\"アドバイスが ほしい？ それとも きいて ほしい だけ？\"", "\"アドバイスが ほしい？ それとも、ただ きいて ほしい？\""],
  [38, 1118, "\"いいよ。きいてるよ。\"", "\"うん。ちゃんと きいてるよ。\""],
  [38, 1118, "\"あみものが なんども ほどけて くやしいの。\"", "\"あみものが ほどけて ばかりで、くやしいんだ。\""],
  [38, 1118, "\"きいて ほしい だけ。おねがい。\"", "\"ただ きいて くれれば いいよ。\""],
  // L1164: core expression ja vs the lesson; helpers = とうばん (lesson 当番 / 当番表, RP itself says とうばんひょう)
  [39, 1164, "\"それは いい ポイント だね。でも、だれかが たなの せわを しないと。\"", "\"それは いい てんですね。でも、だれかが たなの せわを する ひつようが あります。\""],
  [39, 1164, "あたらしい たなの かかりが いるよ。", "あたらしい たなの とうばんが いるよ。"],
  [39, 1164, "まいしゅう あたらしい かかり！", "まいしゅう あたらしい とうばん！"],
  [39, 1164, "うん。かかりが わすれたら", "うん。とうばんが わすれたら"],
  [39, 1164, "\"かかりが たべものを", "\"とうばんが たべものを"],
  [39, 1164, "\"かかりが あまった", "\"とうばんが あまった"],
  // L1176: because-line ja vs the lesson (気に いって くれたから)
  [40, 1176, "\"すごく がんばって つくって、みんなが よろこんで くれたから。\"", "\"すごく がんばって つくったし、みんなが きに いって くれたから。\""],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */
const S = (n) => `teacher.segments.${n}.subtitleJa`;
const J = S;

export const OPS = [
  // L425 s8: ながめている vs みている (school/s15/CONV) (owner loop265:176)
  [425, S(8), "「わたしたちは くもを ながめているよ。」", "「わたしたちは くもを みているよ。」"],
  // L425 s19: answer sentence read aloud with no Japanese
  [425, S(19), "We're watching the clouds。とても", "We're watching the clouds.（わたしたちは くもを みているよ。） とても"],
  // L425 s20: today's sentence worded unlike school/s14/s15 (みんなで vs わたしたちは) (owner loop266:197)
  [425, S(20), "「おかに すわってるよ。」「みんなで くもを みてるよ。」", "「おかの うえに すわっているよ。」「わたしたちは くもを みているよ。」"],
  // L471 s1: goal sentences read aloud with no Japanese
  [471, S(1), "How was your summer? It was great! それから ききかえそう。How about you? たとえば", "How was your summer?（なつやすみは どうだった？） It was great!（さいこう だった！） それから ききかえそう。How about you?（あなたは どう？） たとえば"],
  // L471 s8: appended "How was your summer? It was great! I went to the mountains." glossed as なつは / without さいこう だった (owner loop265:207)
  [471, S(8), "「なつは どうだった？」「やまに いったよ。」", "「なつやすみは どうだった？」「さいこう だった！ やまに いったよ。」"],
  // L471 s18: It was great = さいこう だった everywhere else (school/s6/s15/CONV/RP) (owner loop182:58)
  [471, S(18), "「とても よかった！ うみに 行ったよ。」", "「さいこう だった！ うみに いったよ。」"],
  // L491 s1: goal sentences read aloud with no Japanese
  [491, S(1), "The moon goes around the Earth。じじつは", "The moon goes around the Earth.（つきは ちきゅうの まわりを まわっています。） じじつは"],
  [491, S(1), "It takes about one month。", "It takes about one month.（だいたい 1かげつ かかります。）"],
  // L491 s17: "I'll tell my family!" asked of the child with no Japanese
  [491, S(17), "それから I'll tell my family！", "それから I'll tell my family!（かぞくに おしえよう！）"],
  // L672 s17: voice appends board "Don't put a glass bottle in the freezer." but the subtitle ends with "Don't put…"
  [672, S(17), "Don't put…", "Don't put… たとえば「ガラスの びんを れいとうこに いれないでね。」"],
  // L857 s1: "Not quite. I mean we should finish before lunch." glossed without ちょっと ちがうよ (school/s16) (owner loop270:29)
  [857, S(1), "「つまり、おひるまえに おわらせよう って いう いみ。」", "「ちょっと ちがうよ。おひるまえに おわらせよう って いう いみ。」"],
  // L857 s15: two-speaker board "Yes, exactly. ― Got it!" split over two 「」 (school/s1 use one 「 ― 」)
  [857, S(15), "「うん、その とおり。」「わかった！」", "「うん、その とおり。 ― わかった！」"],
  // L857 s20: today's sentences worded unlike school/s14-16 (おひるまでに おわらせた ほうが, そう, それって dropped) (owner loop267:202)
  [857, S(20), "「つまり、はやく はじめた ほうが いいって こと？」「そう、その とおり。 ― わかった！」「ちょっと ちがう。おひるまでに おわらせた ほうが いいって こと。」", "「それって つまり、はやく はじめた ほうが いいって こと？」「うん、その とおり。 ― わかった！」「ちょっと ちがうよ。おひるまえに おわらせよう って いう いみ。」"],
  // L955 s20: by turning off = しめる ことで (the lesson's by ～ing point; school/s1/s14/s19); 大切 vs たいせつ everywhere else (owner loop267:283)
  [955, S(20), "「じゃぐちを しめて 水を せつやく できる。」", "「じゃぐちを しめる ことで、水を せつやく できる。」"],
  [955, S(20), "1てきが 大切！", "1てきが たいせつ！"],
  // L960 s18/s20/s21: today's sentence drops / rewords "its own" (その ばしょ だけの, s9 point) and ものがたり (school/s1/s7/s15/s19)
  [960, S(18), "「ちきゅうの どの ばしょにも、すばらしい 話が ある。」", "「ちきゅうの どの ばしょにも、その ばしょ だけの すばらしい ものがたりが ある。」"], // owner loop264:107
  [960, S(20), "その ばしょだけの すてきな お話が ある。", "その ばしょ だけの すばらしい ものがたりが ある。"], // owner loop265:411
  [960, S(21), "その ばしょ だけの すてきな ものがたりが ある。", "その ばしょ だけの すばらしい ものがたりが ある。"], // owner loop267:290
  // L1035 s20: responsibilities = やくわり everywhere (title, school, s6/s15/s19, CONV, RP); today's sentence said せきにん (owner loop267:361)
  [1035, S(20), "「けんりと せきにんに ついて 話したいと おもいます。 ― どうぞ。きいて いますよ。」「3まいめの 金の はっぱが 生えて きた！ やったー！」", "「けんりと やくわりに ついて 話したいと おもいます。 ― どうぞ。きいて いるよ。」「3まいめの 金の 葉っぱが はえて きた！ やったー！」"],
  // L1097 s1/s19: today's sentences worded unlike school/s7/s13-15/CONV (かのじょ vs その子, 書き出し wording) (owner loop267:459/460)
  [1097, S(1), "「一年で いちばん さむい よる、ふしぎな 風が かのじょの まどを ノックした。」「どちらの 書き出しが いい？ ― 2つめ。もっと 読みたく なるから。」「音や びっくりで はじめて みよう！」", "「1 年で いちばん さむい 夜、ふしぎな 風が その子の まどを ノック した。」「どっちの 書き出しが いい？ ― 2 つめ。もっと 読みたく なるから。」「音や びっくりする ことから はじめて みて！」"],
  [1097, S(19), "「一年で いちばん さむい よる、ふしぎな 風が かのじょの まどを ノックした。」「どちらの 書き出しが いい？ ― 2つめ。もっと 読みたく なるから。」「音や びっくりで はじめて みよう！」", "「1 年で いちばん さむい 夜、ふしぎな 風が その子の まどを ノック した。」「どっちの 書き出しが いい？ ― 2 つめ。もっと 読みたく なるから。」「音や びっくりする ことから はじめて みて！」"],
  // L1097 s8: beginning = 書き出し (school/s7/s14/CONV); today's sentence said はじまり (owner loop269:238)
  [1097, S(8), "「どっちの はじまりが いい？", "「どっちの 書き出しが いい？"],
  // L1132 s15/s16: question and answer split over two 「」 (school/s1/s20 use one 「 ― 」)
  [1132, S(15), "思ったの？」「友だちが", "思ったの？ ― 友だちが"],
  [1132, S(16), "「なにを まなんだ？」「あきらめない", "「なにを まなんだ？ ― あきらめない"],
  // L624: today's sentences in s1/s17/s20 worded differently from s14-s16 / school / conv
  [624, S(1), "「パスワードは ひみつに する。」", "「パスワードは ひみつに しておこう。」"],
  [624, S(17), "きょうの 文「へんだと おもったら、", "きょうの 文「なにか へんだと おもったら、"],
  [624, S(20), "「パスワードは ひみつに して。」「なにか へんだと かんじたら、おとなに はなして。」", "「パスワードは ひみつに しておこう。」「なにか へんだと おもったら、おとなに はなそう。」"],

  // L651 s1: whale line quoted as 『ここだよ』 while the whole lesson says 「ここに いるよ」
  [651, S(1), "たとえば「『ここだよ』と クジラは いった。」", "たとえば「『ここに いるよ』と クジラは いった。」"],

  // L744: today's sentences worded differently from school / s14-s16 / conv
  [744, S(1), "ランプの ひかりで あおく みえるんです。」", "ランプの ひかりで あおく みえるんだ。」"],
  [744, S(8), "たとえば「はんにんは カラス！」", "たとえば「どろぼうは カラス だったんだ！」"],
  [744, S(20), "きょうの 文「ひかる ものが だいすきなんだ。」", "きょうの 文「ぴかぴかの ものが だいすきなんだ。」"],
  [744, S(20), "ランプの ひかりで あおく みえるから。」", "ランプの ひかりで あおく みえるんだ。」"],

  // L858 s20: today's sentences reordered / cut (board + voice read "That's a great example. Thank you!")
  [858, S(20), "「たとえば、はたを いわまで はこべる。」「それは いい れいだね。」", "「いいよ。たとえば、いわまで はたを はこべるよ。」「それは いい れいだね。ありがとう！」"],

  // L971: today's sentences worded differently from s15-s17 / school
  [971, S(1), "きょうの 文「かいちゅうでんとうの でんちも わすれないでね。」", "きょうの 文「かいちゅうでんとうの でんちを わすれないでね。」"],
  [971, S(21), "「ひじょう もちだし ぶくろには、水と 食べものと かいちゅうでんとうが 入って いる。」「水は どれくらい いるの？ ― 1人 1日 だいたい 3リットル。」", "「ひじょう もちだし ぶくろには、水と たべものと かいちゅうでんとうが 入って いるよ。」「水は どの くらい いるの？ ― 1人 1日 やく 3リットルだよ。」"],

  // L1059: today's sentences worded differently (sources = じょうほうげん; 〜できないと 思う), quiz answer B text
  [1059, S(1), "「この ウェブサイトは しんらい できる？ ― そう おもわない。だれが 書いたか のって いないから。」", "「この ウェブサイトは しんらい できる？ ― できないと 思う。だれが 書いたか 書いて ないから。」"],
  [1059, S(18), "こたえは B！「そうは おもわない。」", "こたえは B！「できないと 思う。」"],
  [1059, S(19), "「どこで しらべたか 書いて ある？ ― ううん、書いて いない。本でも たしかめよう。」「この ウェブサイトは しんらい できる？ ― そう おもわない。だれが 書いたか のって いないから。」", "「じょうほうげんは のって いる？ ― ううん、のって ない。本でも たしかめよう。」「この ウェブサイトは しんらい できる？ ― できないと 思う。だれが 書いたか 書いて ないから。」"],

  // L1078: "How can we make it better? ― Let's cut the extra words and add a fact." worded 3 ways
  [1078, S(1), "きょうの 文「どう すれば もっと よく なる？", "きょうの 文「どう したら もっと よく なる？"],
  [1078, S(7), "「それは じじつ じゃないよ、ビリモ。どう したら よく なる？」", "「それは じじつ じゃないよ、ビリモ。どう したら もっと よく なる？」"],
  [1078, S(8), "ハルくん「よけいな ことばを けして、じじつを くわえよう。」", "ハルくん「よけいな ことばを けずって、じじつを 1つ たそう。」"],
  [1078, S(8), "― よけいな ことばを けして、じじつを くわえよう。」", "― よけいな ことばを けずって、じじつを 1つ たそう。」"],
  [1078, S(17), "「どう したら よく なる？」「よけいな ことばを けして、じじつを くわえよう。」", "「どう したら もっと よく なる？ ― よけいな ことばを けずって、じじつを 1つ たそう。」"],
  [1078, S(21), "「どう すれば もっと よく なる？", "「どう したら もっと よく なる？"],

  // L1118 s6: appended board line "Argh! My scarf fell apart again. It looks like a fishing net!" half translated (ばらばら vs ほどけた)
  [1118, S(6), "「ぼくの マフラー、また ばらばらに なっちゃった。」", "「うわー！ マフラーが また ほどけた。さかなとりの あみ みたい！」"],
  // L1118 s18: today's sentence worded differently from s17 / school / conv
  [1118, S(18), "きょうの 文「あみものが すぐ ほどけて しまって くやしいんだ。」", "きょうの 文「あみものが ほどけて ばかりで、くやしいんだ。」"],

  // L1164 s7: board line read at the end ("Good point. We could put a helper chart ... whose turn it is.") only half translated
  [1164, S(7), "リコちゃん「当番が 食べものを 給食室に わたすよ。」", "リコちゃん「当番が 食べものを 給食室に わたすよ。」 さいごに ハルくん「いい ポイントだね。たなの よこに 当番表を はれば、だれの ばんか みんなに わかるよ。」"],

  // L1176 s8: today's sentences worded differently from school / s1 / s14-s15 / s20
  [1176, S(8), "たとえば「これは ワールド 37 で わたしが かいた お話です。」「どうして それを えらんだの？ ― がんばって かいたし、みんなが とても 気に いって くれたから。」", "たとえば「これは、わたしが ワールド37 で 書いた お話だよ。」「どうして それを えらんだの？ ― すごく がんばって つくったし、みんなが 気に いって くれたから。」"],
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
