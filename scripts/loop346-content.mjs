// ループ 346: 2 しゅうめ ランダム QA（22 レッスン）の なおし（声 0・字幕 ＋ ロールプレイ 日本語）
//  - 字幕を レッスンの ことばに（L426／L508／L591／L433）・声が よむ 英語の 日本語（L382／L297／L499／L517）
//  - ロールプレイ 日本語 her = かのじょの（L208）
// node scripts/loop346-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [

  // L208: the lesson's point is her = かのじょの; Birimo's "Her birthday is October 10th." dropped it
  [7, 208, "\"たんじょうびは 10がつ とおか。あててね！\"", "\"かのじょの たんじょうびは 10がつ とおか。あててね！\""],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */const S = (n) => `teacher.segments.${n}.subtitleJa`;
const J = S;
const C = (n) => `conversation.lines.${n}.ja`;

export const OPS = [
  [591, "teacher.segments.20.subtitleJa", "きょうの 文「ともだちは うみの そばに すんで いるよ。かのじょは たいこを たたくよ。」", "きょうの 文「わたしの ともだちは うみの そばに すんでいて、たいこを たたくよ。」"],
  [382, "teacher.segments.8.subtitleJa", "たとえば「にほんから きたよ。」", "たとえば「にほんから きたよ。あなたは？」"],
  [433, "teacher.segments.20.subtitleJa", "「もう すこしだよ！」", "「もう すこしで ゴールだよ！」"],
  // L426: They're trotting slowly = ゆっくり あるいて いる (school / s1 / s15 / CONV / RP) — s8 and s20 said はしって いる
  [426, "teacher.segments.8.subtitleJa", "「ゆっくり はしっているよ。」", "「うまたちは ゆっくり あるいているよ。」"],
  [426, "teacher.segments.20.subtitleJa", "きょうの 文「うまが くさを たべてる。」「ゆっくり パカパカ はしってるよ。」", "きょうの 文「うまたちが くさを たべてる。」「うまたちは ゆっくり あるいてる。」"],
  // L297 s20: the voice reads three board sentences, the subtitle quotes only two (chocolate line missing)
  [297, "teacher.segments.20.subtitleJa", "すんでいる。」「にほんでは", "すんでいる。」「この チョコレートは どこから きた？」「にほんでは"],
  // L508 s6: the lesson (vocab note = メモ, CONV, s7, s20, RP) calls it メモ; s6 alone says てがみ
  [508, "teacher.segments.6.subtitleJa", "みらいの じぶんに てがみを かこう。", "みらいの じぶんへ メモを かきましょう。"],
  // goal lines read the new sentence in English with no Japanese (style of L426 s1 / L508 s1)
  [499, "teacher.segments.1.subtitleJa", "I want to go to Mars because it's exciting。", "I want to go to Mars because it's exciting.（かせいに いきたい。わくわく するから。）"],
  [517, "teacher.segments.1.subtitleJa", "Pandas are the most popular。", "Pandas are the most popular.（パンダが いちばん 人気です。）"],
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
