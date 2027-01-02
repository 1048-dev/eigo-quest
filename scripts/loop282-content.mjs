// ループ 282: 10 かいめの ランダム QA（24 レッスン）の なおし（声 0・字幕だけ）
//  - L297 s8: 声で よむ ボードの 文の やくを たす・うみがめ → ウミガメ（L296／L300 s8 も・World 10 の ほかと おなじ）
//  - L881 s6: 声で よむ キコの ことばの やくを たす／s21: ふくろ・見つけよう（レッスンの ほかと おなじ）
//  - L576 s9／s21: とうろうを ながす → ランタンを うかべます（レッスンの ほかと おなじ）
// node scripts/loop282-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */
export const OPS = [
  // L297 s8: voice ends with board "Sea turtles live in warm seas. Where is this chocolate from?" - subtitle wrote うみがめ
  // (the rest of World 10 always writes ウミガメ) and never quoted the chocolate question
  [297, "teacher.segments.8.subtitleJa", "たとえば「うみがめは あたたかい うみに すんでいる。」",
    "たとえば「ウミガメは あたたかい うみに すんでいる。」「この チョコレートは どこから きた？」"],
  // same うみがめ -> ウミガメ family (only 3 hits in all worlds, all from loop265): L296 s8, L300 s8
  [296, "teacher.segments.8.subtitleJa", "たとえば「うみがめが あぶない。」「じぶんの ふくろを つかえるよ。」「うみがめを まもろう。」",
    "たとえば「ウミガメが あぶない。」「じぶんの ふくろを つかえるよ。」「ウミガメを まもろう。」"],
  [300, "teacher.segments.8.subtitleJa", "たとえば「うみがめは うみに すんでいる。」",
    "たとえば「ウミガメは うみに すんでいる。」"],
  // L881 s6: the voice appends Kiko's board line "Look at Mr. Shell. He's stopping again." - subtitle never translates it
  // (loop 265 skipped it as a "Mr." split scanner artifact; the real app reads it whole)
  [881, "teacher.segments.6.subtitleJa", "ハルくん「なにが こまって いるの？ さかの せい？」", "ハルくん「なにが こまって いるの？ さかの せい？」 キコちゃん「シェルさんを 見て。また とまって いるよ。」"],
  // L881 s21: today's sentences say にもつ / さがそう, the rest of the lesson says ふくろ / 見つけよう (owner: loop267)
  [881, "teacher.segments.21.subtitleJa", "さかが きゅうで、にもつが おもいんだ。", "さかが きゅうで、ふくろが おもいんだ。"],
  [881, "teacher.segments.21.subtitleJa", "「たすける ほうほうを さがそう。」", "「たすける ほうほうを 見つけよう。」"],
  // L576 s9: とうろうを ながす / 人びと 川 - everywhere else in the lesson it is ランタンを うかべる (owner: loop265)
  [576, "teacher.segments.9.subtitleJa", "たとえば「人びとは 川に とうろうを ながすよ。」", "たとえば「ひとびとは かわに ランタンを うかべます。」"],
  // L576 s21: ながす -> うかべる like s1/s6/s15 (owner: loop266)
  [576, "teacher.segments.21.subtitleJa", "「ひとびとは かわに ランタンを ながす。」", "「ひとびとは かわに ランタンを うかべます。」"],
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
