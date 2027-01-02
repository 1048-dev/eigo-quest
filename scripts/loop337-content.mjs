// ループ 337: 2 しゅうめ ランダム QA（22 レッスン）の なおし（声 0・字幕 ＋ ロールプレイ 日本語）
//  - めあての 英語に 日本語を（L396／L419／L474／L542）・黒板の 文を 字幕にも（L474／L542）・はなす 人の なまえ（L396）・1 つの 文を 1 つの 「」に（L419／L817）
//  - きょうの 文を レッスンの ことばに（L419／L474／L542／L616／L892／L972）・ぬけた ことば（L836）・おなじ ことばは おなじ 書きかた（L224）
//  - ロールプレイ 日本語を レッスンの ことばに（L380／L396／L419／L474／L542／L648／L766／L836／L853／L972）
// node scripts/loop337-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  // L380: key phrases worded unlike the lesson (s14/s16/s15, きしゃ)
  [13, 380, "こんにちは、レポーターさん！", "こんにちは、きしゃさん！"],
  [13, 380, "まいにち なにを して いますか？", "まいにち なにを しますか？"],
  [13, 380, "この しごとが すきですか？", "おしごとは すきですか？"],
  [13, 380, "まいばん あかりを しらべるの。", "まいばん あかりを てんけんするの。"],
  // L396: key expression How much are these socks? = いくらですか？
  [14, 396, "この くつしたは いくら？", "この くつしたは いくらですか？"],
  // L419: Can I have five, please? = 5こ もらえますか？ ; The map was right! = ちずは ただしかった！
  [14, 419, "5こ ください。", "5こ もらえますか？"],
  [14, 419, "2こ ください。", "2こ もらえますか？"],
  [14, 419, "ちずの とおりだった！ みつけたね！", "ちずは ただしかった！ みつけたね！"],
  // L474: I was so happy! = とても うれしかった！ (s15, school)
  [16, 474, "したの。すごく うれしかった！", "したの。とても うれしかった！"],
  [16, 474, "はしったの。すごく うれしかった！", "はしったの。とても うれしかった！"],
  [16, 474, "\"すごく うれしかった！\"", "\"とても うれしかった！\""],
  // L542: It's used for ～ing. = ～ ために つかう (school, s6/s7/s15/s18/s19)
  [19, 542, "うん！ きを きるのに つかうよ。", "うん！ きを きる ために つかうよ。"],
  [19, 542, "きを きるのに つかうと おもう。", "きを きる ために つかうと おもう。"],
  [19, 542, "ドライバーだよ！ ネジを まわすのに つかうの。", "ドライバーだよ！ ネジを まわす ために つかうの。"],
  [19, 542, "ネジを まわすのに つかうの！ ドライバーだよ。", "ネジを まわす ために つかうの！ ドライバーだよ。"],
  [19, 542, "くぎを うつのに つかうよ。", "くぎを たたく ために つかうよ。"],
  [19, 542, "いすを なおすのに つかうよ。", "いすを なおす ために つかうよ。"],
  [19, 542, "せんを ひくのに つかうよ。", "せんを ひく ために つかうよ。"],
  [19, 542, "ながさを はかるのに つかうよ。", "ながさを はかる ために つかうよ。"],
  [19, 542, "いろを ぬるのに つかうの。", "いろを ぬる ために つかうの。"],
  [19, 542, "のこぎりが いい。きを きるのに つかうの。", "のこぎりが いい。きを きる ために つかうの。"],
  // L648: bell = ベル in the whole lesson (school, s1-s19, CONV); role-play said かね
  [22, 648, "\"かねが なった とき、ドアが ひらいたよ！\"", "\"ベルが なった とき、ドアが ひらいたよ！\""],
  [22, 648, "みて！ かねが なった とき", "みて！ ベルが なった とき"],
  [22, 648, "かねが なった とき、なにが おこった？", "ベルが なった とき、なにが おこった？"],
  [22, 648, "かねが なった とき、ドラゴンが", "ベルが なった とき、ドラゴンが"],
  [22, 648, "かねが なった とき、ほんが ぜんぶ", "ベルが なった とき、ほんが ぜんぶ"],
  [22, 648, "かねが なった とき、〇〇。", "ベルが なった とき、〇〇。"],
  // L766: I'm free = じゆうだ in the whole lesson; role-play said わたしは じゆう
  [26, 766, "きいて。わたしは じゆう。どう きこえる？", "きいて。「じゆうだ。」 どう きこえる？"],
  [26, 766, "「じゆうだ！」\", \"OK. I'm free.\", \"わかった。わたしは じゆう。\"", "「じゆうだ！」\", \"OK. I'm free.\", \"わかった。じゆうだ。\""],
  [26, 766, "って いって ください。\", \"OK. I'm free.\", \"わかった。わたしは じゆう。\"", "って いって ください。\", \"OK. I'm free.\", \"わかった。じゆうだ。\""],
  [26, 766, "わかった！ わたしは じゆう！ じゆうよ！", "わかった！ じゆうだ！ じゆうだ！"],
  [26, 766, "うれしい！ わたしは じゆう！ じゆうよ！", "うれしい！ じゆうだ！ じゆうだ！"],
  // L836: key phrases worded like the lesson
  [28, 836, "ともだちへ。あなたの ぶんかを", "ともだちへ。あなたの くにの ぶんかを"],
  [28, 836, "\"また すぐ おへんじ ください。\"", "\"また すぐ へんじを ちょうだいね。\""],
  [28, 836, "「また すぐ おへんじ ください。あなたの ともだち、ハル」", "「また すぐ へんじを ちょうだいね。あなたの ともだち、ハルより」"],
  // L853: Can I say something? / Sure, go ahead. / Can I add one more thing? worded like the lesson
  [29, 853, "\"ちょっと いい？\", \"Of course", "\"ちょっと いっても いい？\", \"Of course"],
  [29, 853, "すみません。ちょっと いい？", "すみません。ちょっと いっても いい？"],
  [29, 853, "「ちょっと いい？」だって", "「ちょっと いっても いい？」だって"],
  [29, 853, "\"いいよ、どうぞ。\"", "\"もちろん、どうぞ。\""],
  [29, 853, "\"いいよ、ゲイル、どうぞ。\"", "\"もちろん、ゲイル、どうぞ。\""],
  [29, 853, "もう 1つ いい？ はたも", "もう 1つ つけたしても いい？ はたも"],
  [29, 853, "もう 1つ いい？ いっしょに", "もう 1つ つけたしても いい？ いっしょに"],
  // L972: Make sure you know where the exits are. / Fix tall furniture ... worded like the lesson
  [33, 972, "\"でぐちが どこに あるか、かならず たしかめよう。\"", "\"でぐちが どこに あるか、かならず しって おいてね。\""],
  [33, 972, "まず、でぐちが どこに あるか、かならず たしかめよう。", "まず、でぐちが どこに あるか、かならず しって おいてね。"],
  [33, 972, "ううん。たおれない ように、たかい かぐは かべに とめよう。", "ううん。せの たかい かぐは たおれない ように かべに とめてね。"],
  [33, 972, "まだ だめ！ たおれない ように、たかい かぐは かべに とめよう。", "まだ だめ！ せの たかい かぐは たおれない ように かべに とめてね。"],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */const S = (n) => `teacher.segments.${n}.subtitleJa`;
const J = S;
const C = (n) => `conversation.lines.${n}.ja`;

export const OPS = [
  // L419 s20: today's sentences worded unlike s14 / s7 / CONV of the same lesson
  [419, "teacher.segments.20.subtitleJa", "「この りんごは いくら？」「ちずの とおりだった！」「きんの りんごが ここに ある！」", "「この りんごは いくらですか？」「ちずは ただしかった！ きんの りんごは ここに あった！」"],
  // L419 s1: goal English with no Japanese
  [419, "teacher.segments.1.subtitleJa", "How much are these apples?", "How much are these apples?（この りんごは いくらですか？）"],
  // L474 s1: goal English with no Japanese + appended board line called "たとえば" with the wrong tense
  [474, "teacher.segments.1.subtitleJa", "My best day was my birthday。", "My best day was my birthday.（わたしの いちばんの 日は たんじょうび でした。）"],
  [474, "teacher.segments.1.subtitleJa", "I was so happy! たとえば「どうして それが いちばんの 日なの？」", "I was so happy!（とても うれしかった！） きょうの 文「どうして それが いちばんの 日 だったの？」"],
  // L474 s20: today's sentence worded unlike s15 / school
  [474, "teacher.segments.20.subtitleJa", "きょうの 文「すごく うれしかった！」", "きょうの 文「とても うれしかった！」"],
  // L542 s20: today's sentence worded unlike s15 / school
  [542, "teacher.segments.20.subtitleJa", "「かみを きるのに つかうよ。」", "「かみを きる ために つかうよ。」"],
  // L542 s8: voice appends two board lines, subtitle quotes only one
  [542, "teacher.segments.8.subtitleJa", "たとえば「これは なんの どうぐ？」", "たとえば「これは なんの どうぐ？」「なにに つかうの？」"],
  // L542 s1: goal English with no Japanese
  [542, "teacher.segments.1.subtitleJa", "What's this tool? It's used for cutting paper。", "What's this tool?（これは なんの どうぐ？） It's used for cutting paper.（かみを きる ために つかうよ。）"],
  // L396 s1: goal English with no Japanese
  [396, "teacher.segments.1.subtitleJa", "How much is this hat? It's five hundred yen。ふたつ いじょうなら How much are these socks?", "How much is this hat?（この ぼうしは いくらですか？） It's five hundred yen.（500えんです。） ふたつ いじょうなら How much are these socks?（この くつしたは いくらですか？）"],
  // L396 s7: two speakers (Haru, Emma as clerk) with no speaker names
  [396, "teacher.segments.7.subtitleJa", "「この くつしたは いくらですか？」「200えんです。", "ハルくん「この くつしたは いくらですか？」 わたし「200えんです。"],
  // L224 s8: おもち vs もち (s16 board gloss, school, s7)
  [224, "teacher.segments.8.subtitleJa", "「おもちは あまくて もちもち。」", "「もちは あまくて もちもち。」"],
  [616, "teacher.segments.20.subtitleJa", "「7じに なにを して いたの？」「へやで てがみを かいて いた。」「わたしたちは おさらを あらって いた。」", "「7じに なにを していたの？」「へやで てがみを かいていたよ。」「わたしたちは おさらを あらっていたよ。」"],
  [817, "teacher.segments.1.subtitleJa", "「ぬので できて いる。」「おべんとうばこを つつんで はこべる。」", "「ぬので できて いるよ。おべんとうばこを つつんで はこべるよ。」"],
  [817, "teacher.segments.16.subtitleJa", "「なにに つかうの？」「ものを", "「なにに つかうの？ ― ものを"],
  [836, "teacher.segments.19.subtitleJa", "「ともだちへ、ぶんかを", "「ともだちへ。あなたの くにの ぶんかを"],
  [892, "teacher.segments.16.subtitleJa", "みらいの 学校は どんな ふうに なるかな？", "みらいの がっこうは どう なって いるかな？"],
  [972, "teacher.segments.20.subtitleJa", "かべに とめよう。」", "かべに とめてね。」"],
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
