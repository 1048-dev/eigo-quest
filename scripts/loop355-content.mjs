// ループ 355: 3 しゅうめ ランダム QA（22 レッスン）の なおし（声 0・字幕 ＋ ロールプレイ 日本語）
//  - ゴールの 英語に 日本語（L338／L501／L509／L548 s1）・クイズの えらびに 日本語（L860 s18）
//  - ことばを レッスンと おなじに（L806 s8・L860 s19）・ぬけた ことば（L791 s20 ここに・L654 s18 おしまい）
//  - だれの ことか（L797 s20 ハルくん）
//  - ロールプレイ 日本語（L1179 えいごを はじめた こ・L909 どのくらい ふるいの）
// node scripts/loop355-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  // key phrase "new learners" = 英語を はじめた 子 everywhere else in L1179 (school, s1, s16, tpr)
  [40, 1179, "いいよ！ はじめたばかりの ひとは なにを したら いい？", "いいよ！ えいごを はじめた こは なにを したら いい？"],
  // L909: How old is it? = どのくらい ふるいの？ everywhere else in the lesson (school, s7, s16, s20, CONV)
  [31, 909, "[\"How old is it?\", \"どのくらい むかしの もの？\"", "[\"How old is it?\", \"どのくらい ふるいの？\""],
  [31, 909, "ロープの もよう！ どのくらい むかしの もの？", "ロープの もよう！ どのくらい ふるいの？"],
  [31, 909, "それで、どのくらい むかしの もの？", "それで、どのくらい ふるいの？"],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */const S = (n) => `teacher.segments.${n}.subtitleJa`;
const J = S;
const C = (n) => `conversation.lines.${n}.ja`;

export const OPS = [
  // goal lines: English read aloud with no Japanese (loop 305 style: English.（ja。）)
  [501, S(1), "Long ago, people saw pictures in the stars。They called it the Sleepy Bear。", "Long ago, people saw pictures in the stars.（むかし、ひとびとは ほしの なかに えを みました。） They called it the Sleepy Bear.（それを『ねむい くま』と よびました。）"],
  [509, S(1), "Will it be clear tonight? I think it will. I'm going to remember this place。", "Will it be clear tonight?（こんや はれるかな？） I think it will. I'm going to remember this place.（はれると おもう。この ばしょを ずっと おぼえておくよ。）"],
  [548, S(1), "First, put the gears in。Then, wind it up。Finally, it works!", "First, put the gears in.（まず、はぐるまを いれて。） Then, wind it up.（それから、ネジを まいて。） Finally, it works!（ついに、うごいた！）"],
  [338, S(1), "I want a racket. I want to join the club.", "I want a racket.（ラケットが ほしい。） I want to join the club.（ぶに はいりたい。）"],
  // today's sentence worded unlike the rest of the lesson (s1/s6/s14-s16/s20/school)
  [806, S(8), "たとえば「げつようびは あるいて がっこうへ いく つもり。」「どようびは そとで あそぶ つもり。」", "たとえば「げつようびは、がっこうまで あるいて いく つもりだよ。」「どようびは、そとで あそぶ つもりだよ。」"],
  // half translation: voice "How long have you lived here?" (s1 gloss has ここに)
  [791, S(20), "「どのくらい すんで いるの？」と きけるね。", "「ここに どのくらい すんで いるの？」と きけるね。"],
  // L860 s19: quoted answer worded unlike s16 / s20 / school (loop181 owns this subtitle)
  [860, S(19), "「おもしろいね！ それから どう なったの？」", "「おもしろいですね！ それから どう なったんですか？」"],
  // L860 s18: quiz options read aloud in English with no Japanese
  [860, S(18), "A、OK, bye。B、That's interesting! What happened next?", "A、OK, bye（じゃあね、バイバイ）。B、That's interesting! What happened next?（おもしろいですね！ それから どう なったんですか？）"],
  // L654 s18: appended board "The end. Did you like the story?" glossed without おしまい (loop265 owns)
  [654, S(18), "さいごに「おはなし、たのしかった？」", "「おしまい。おはなし、たのしかった？」"],
  // L797 s20: "I hope he had a big breakfast!" is about Haru; subtitle read as asking the child
  [797, S(20), "きょうは しっかり たべたかな？", "ハルくん、きょうは しっかり たべたかな？"],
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
