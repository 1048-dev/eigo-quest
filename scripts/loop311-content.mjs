// ループ 311: 39 かいめの ランダム QA（22 レッスン）の なおし（声 0・字幕 ＋ ロールプレイ 日本語）
//  - L401／L436／L463／L481／L485／L487／L515／L523／L527／L553 s1: こえで よむ めあての 英語に 日本語を つける
//  - L436／L481／L487／L523／L745／L776／L822／L930／L940／L953／L1009 ほか: きょうの 文を レッスンの ほかと おなじに
//  - ロールプレイ 日本語（L485／L745／L880）
// node scripts/loop311-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  // L485: lesson s6/CONV say やねに いく and ホットココア (tpr/s7/s12/s15/CONV); RP used おくじょう / あたたかい ココア (cf. loop 307 L488 おくじょう → やねの うえ)
  [17, 485, "それから、おくじょうに いくよ。", "それから、やねの うえに いくよ。"],
  [17, 485, "その あと、あたたかい ココアを のむよ。", "その あと、ホットココアを のむよ。"],
  // L745 RP: Then = つぎに (goal, s6, s15, tpr "Then!" つぎに, school, conv, RP prompt "next" つぎに) — whole block (4 lines)
  [25, 745, "\"それから、あおい はねを みつけた。\", \"Yes! It was", "\"つぎに、あおい はねを みつけた。\", \"Yes! It was"],
  [25, 745, "それから、ガラスの はこの そばで あおい はねを みつけた。", "つぎに、ガラスの はこの そばで あおい はねを みつけた。"],
  [25, 745, "みつけた。それから、あおい はねを みつけた。", "みつけた。つぎに、あおい はねを みつけた。"],
  [25, 745, "まず、ぬれた あしあと。それから、あおい はね。", "まず、ぬれた あしあと。つぎに、あおい はね。"],
  // L880 RP: space farmer = うちゅうの のうか (school, s1, s6, s15, conv, and the partner reply in the same turn); "vegetables" is not in the English (plants)
  [30, 880, "うちゅうで やさいを そだてる ひとの ポスターが すき！", "うちゅうの のうかの ポスターが すき！"],
  [30, 880, "しょくぶつが すきだから、うちゅうで やさいを そだてる ひとに なりたい。", "しょくぶつが すきだから、うちゅうの のうかに なりたい。"],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */
const S = (n) => `teacher.segments.${n}.subtitleJa`;
const J = S;

export const OPS = [
  // L401 s1: goal sentences read aloud with no Japanese
  [401, S(1), "What's in the soup? There are carrots. There is some cheese.", "What's in the soup?（スープに なにが はいっていますか？） There are carrots.（にんじんが はいっています。） There is some cheese.（チーズが すこし はいっています。）"],
  // L401 s19: answer gloss あります vs はいっています everywhere else in the lesson (owner loop182:39)
  [401, S(19), "「にんじんが あります。」", "「にんじんが はいっています。」"],
  // L436 s1: goal sentence read aloud with no Japanese
  [436, S(1), "In the picture, a boy is reading。「えの なかで」", "In the picture, a boy is reading.（えの なかで、おとこのこが ほんを よんでいます。） 「えの なかで」"],
  // L436 s20: next to him = となり (s6/s15/CONV/RP), wrap said よこ (owner loop266:205)
  [436, S(20), "「その よこに いぬが いるよ。」", "「おとこのこの となりに いぬが いるよ。」"],
  // L463 s1: goal sentences read aloud with no Japanese
  [463, S(1), "Who taught you? My grandpa taught me. みじかく", "Who taught you?（だれに おそわったの？） My grandpa taught me.（おじいちゃんが おしえて くれました。） みじかく"],
  // L463 s17: Emma's example read aloud with no Japanese
  [463, S(17), "My sister taught me.", "My sister taught me.（おねえさんが おしえて くれました。）"],
  // L463 s19: appended board "Who made this pot? ― I did." worded unlike s16/school (owner loop267:97)
  [463, S(19), "「この つぼを つくったのは だれ？ ― わたしだよ。」", "「この つぼは だれが つくったの？ ― わたしです。」"],
  // L481 s1: goal sentence read aloud with no Japanese
  [481, S(1), "We're going to see the stars tonight。よていは", "We're going to see the stars tonight.（こんや、ほしを みる よていです。） よていは"],
  // L481 s19: today's sentence drops よてい (the lesson's point; s14/s7/CONV = みる よてい) (owner loop266:224)
  [481, S(19), "「こんや、ほしを みに いくよ。」", "「こんや、ほしを みる よていだよ。」"],
  // L485 s1: goal sentences read aloud with no Japanese; example worded unlike s16/school (owner loop265:213)
  [485, S(1), "First, we're going to eat。Then, we're going to watch the stars。じゅんばんに", "First, we're going to eat.（まず、たべます。） Then, we're going to watch the stars.（それから、ほしを みます。） じゅんばんに"],
  [485, S(1), "たとえば「さいごに、ねる よていです。」", "たとえば「さいごに、ねます。」"],
  // L485 s19: answer sentence read aloud with no Japanese
  [485, S(19), "Finally, we're going to go to bed。いい", "Finally, we're going to go to bed.（さいごに、ねます。） いい"],
  // L487 s1: goal sentences read aloud with no Japanese
  [487, S(1), "It will be sunny tomorrow。It will rain in the afternoon。will", "It will be sunny tomorrow.（あしたは はれるでしょう。） It will rain in the afternoon.（ごごは あめが ふるでしょう。） will"],
  // L487 s19: 雨 while the whole lesson writes あめ (owner loop182:63)
  [487, S(19), "「ごごは 雨が ふるでしょう。」", "「ごごは あめが ふるでしょう。」"],
  // L487 s20: forecast will = でしょう in school/s14/s15/s6; today's sentence said はれるよ／ふるよ (owner loop266:228)
  [487, S(20), "「あしたは はれるよ。」「ごごは あめが ふるよ。」", "「あしたは はれるでしょう。」「ごごは あめが ふるでしょう。」"],
  // L515 s1: goal sentences read aloud with no Japanese
  [515, S(1), "The cheetah is the fastest land animal。It is faster than a horse。record", "The cheetah is the fastest land animal.（チーターは りくで いちばん はやい どうぶつです。） It is faster than a horse.（うまより はやい。） record"],
  // L523 s1: goal sentences read aloud with no Japanese
  [523, S(1), "Walk quietly. The birds are sleeping。ly", "Walk quietly. The birds are sleeping.（しずかに あるいて。とりが ねているよ。） ly"],
  // L523 s20: voice appends "Walk quietly. The birds are sleeping." but today's sentence drops しずかに あるいて (owner loop266:251)
  [523, S(20), "「とりが ねて いる。」", "「しずかに あるいて。とりが ねているよ。」"],
  // L527 s1: goal sentences read aloud with no Japanese
  [527, S(1), "Be careful! Don't be careless。Don't be で", "Be careful! Don't be careless.（きを つけて！ ゆだん しないで。） Don't be で"],
  // L527 s17: voice appends board "Walk slowly." with no Japanese
  [527, S(17), "さいごまで いってね！", "さいごまで いってね！ たとえば「ゆっくり あるいて。」"],
  // L553 s1: goal sentences read aloud with no Japanese
  [553, S(1), "You don't have to hurry。Take your time。「しなくて", "You don't have to hurry.（いそがなくて いいよ。） Take your time.（ゆっくりで いいよ。） 「しなくて"],
  // L553 s19: answer sentence read aloud with no Japanese
  [553, S(19), "You don't have to hurry。あたたかい", "You don't have to hurry.（いそがなくて いいよ。） あたたかい"],
  // L737: riddle = とれば とるほど、うしろに たくさん のこる (school, s6, s14, s20, conv); s1 alone says のこして いく もの
  [737, S(1), "「とれば とるほど、うしろに のこして いく もの。」", "「とれば とるほど、うしろに たくさん のこる。」"], // owner loop269:456
  // L745: wrap today's sentences worded as s1/s14-s16/school (みつけました / あおい はね / どろぼうは カラス でした)
  [745, S(20), "きょうの 文「まず、ぬれた あしあとを 見つけた。」「つぎに、青い はねを 見つけた。」「だから、はんにんは カラスだった。」", "きょうの 文「まず、ぬれた あしあとを みつけました。」「つぎに、あおい はねを みつけました。」「だから、どろぼうは カラス でした。」"], // owner loop266:399
  // L776: Next time, we should speak more slowly = つぎは もっと ゆっくり はなした ほうが いいね (s1 s7 s14 school conv RP); best part = いちばん よかったのは
  [776, S(18), "「つぎは もっと ゆっくり 話そう。」", "「つぎは もっと ゆっくり はなした ほうが いいね。」"], // owner loop183:191 (null whole value)
  [776, S(19), "きょうの 文「いちばん よかった ところは ドラゴンの うた。」「つぎは もっと ゆっくり はなそう。」", "きょうの 文「いちばん よかったのは ドラゴンの うた。」「つぎは もっと ゆっくり はなした ほうが いいね。」"], // owner loop267:168
  // L822: core sentences worded as s1/s6/s13/s14/school (すばらしいと おもう / たべる じかんが もっと あった ほうが いい)
  [822, S(18), "「わたしの いけんでは、きゅうしょくは さいこう。」", "「わたしの いけんでは、きゅうしょくは すばらしいと おもう。」"], // owner loop180:95 (whole value)
  [822, S(19), "きょうの 文「わたしの いけんでは、きゅうしょくは すばらしい。」「わたしの いけんでは、たべる じかんを もっと ふやす べきだ。」", "きょうの 文「わたしの いけんでは、きゅうしょくは すばらしいと おもう。」「ぼくの いけんでは、たべる じかんが もっと あった ほうが いい。」"], // owner loop267:183
  // L930: wrap sentences worded as s1/s7/s14/s16/school (わたしたちと おなじような ひとびと / ひらいて いる)
  [930, S(20), "さいごに「れきしは、わたしたちの ような 人びとの ものがたり。」", "さいごに「れきしは、わたしたちと おなじような ひとびとの ものがたり。」"], // owner loop267:254
  [930, S(20), "「見て！ さいごの とびらが ひらく！ ― たいようの さばくだ！」", "「見て！ さいごの とびらが ひらいて いる！ ― たいようの さばくだ！」"], // owner loop267:254
  // L930: a board word labelled "today's sentence" (today's sentences are History is the story ... etc.)
  [930, S(19), "きょうの 文「the 21st century（21せいき）」", "さいごに「the 21st century（21せいき）」"], // owner loop265:406
  // L940: What animal is it? ― Is it a camel? = なんの どうぶつかな？ ― ラクダ？ (s6 s7 s15 school conv); wrap worded as s14-s16
  [940, S(1), "きょうの 文「なんの どうぶつ？ ― ラクダかな？」", "きょうの 文「なんの どうぶつかな？ ― ラクダ？」"], // owner loop269:171
  [940, S(20), "きょうの 文「この どうぶつは、やわらかい すなの 上を あるけるように、ひろい 足を して いる。」「なんの どうぶつ？ ― ラクダかな？」「こういう とくべつな 体の つくりを『てきおう』と いうよ。」", "きょうの 文「この どうぶつは、やわらかい すなの うえを あるけるように はばの ひろい あしを もって いるよ。」「なんの どうぶつかな？ ― ラクダ？」「こういう とくべつな からだの つくりを『てきおう』と いうんだ。」"], // owner loop267:267
  // L953: wrap today's sentences worded as s1/s7/s8/s14-s16/school/conv
  [953, S(20), "きょうの 文「人びとが 木を うえた。その けっか、村は また みどりに なった。」「それから どう なったの？ ― その けっか、鳥が もどって きた。」「木が 風を 止めるので、すなが うごかない。」", "きょうの 文「ひとびとは 木を うえた。その けっか、むらは また みどりに なった。」「つぎに どう なったの？ ― その けっか、とりたちが もどって きたよ。」「木が かぜを ふせぐから、すなが とばされないんだ。」"], // owner loop267:281
  // L961: the word erupt labelled as one of today's sentences
  [961, S(21), "ゆげだよ。」「erupt（ふんかする）」", "ゆげだよ。」 さいごに「erupt（ふんかする）」"], // owner loop269:33
  // L1009: Let's stay calm and check our bags = おちついて、かばんを しらべよう (s6 school conv RP); call = 空港に でんわして (s7 s15 school conv)
  [1009, S(1), "きょうの 文「おちついて、かばんを たしかめよう。」", "きょうの 文「おちついて、かばんを しらべよう。」"], // owner loop269:543
  [1009, S(19), "「おちついて、かばんを たしかめよう。」「くうこうに 電話して いただけますか？ ― かしこまりました。」", "「おちついて、かばんを しらべよう。」「空港に でんわして いただけますか？ ― かしこまりました。」"], // owner loop267:340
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
