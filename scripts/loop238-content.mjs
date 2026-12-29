// ループ 238: QA（ランダム 50 レッスン ＋ ループ 237 の のこり）で 見つけた なおし（ほぼ 黒板だけ・say は かえない・声は みじかく なる だけ）
//  - 「Your turn」の マイクが 黒板の れいぶんを まつ → 黒板を ～ の わくに
//  - クイズの まえに こたえ・おなじ 文を 2 回・ばめんの じゅんばん → 黒板を へらす／L583 字幕
//  レッスン: L42・L78・L422・L552・L583・L595・L761・L963・L1022・L1065・L1119・L1131・L1134
// node scripts/loop238-content.mjs [--dry]   （2かい うごかしても おなじ）
// あてた あとは npm run tts:generate -- --reserve 20000 → loop24-voice-audit → .tmp/miss211.ts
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
  [78,"teacher.segments.16.slide.items.0","Wow! It's green!","It's green!"],
  [78,"teacher.segments.17.slide.items.0","Wow! It's green!","It's green!"],
  [42,"teacher.segments.15.slide.items",null,["No, it can't."]],
  [422,"teacher.segments.7.slide.items.1","What am I doing? I'm holding the string!","I'm holding the string!"],
  [552,"teacher.segments.7.slide.items.1","You must wait until it cools down. About ten minutes.","You must wait until it cools down."],
  [583,"teacher.segments.19.subtitleJa","B は おきゃくさんが きた ときの ことばだね。","B は おきゃくさんが きた ときに、むかえる 人が いう ことばだね。"],
  [595,"teacher.segments.8.slide.items",null,["have to ～","must not ～","should ～"]],
  [1065,"teacher.segments.17.slide.items",null,["In short, ～."]],
  [761,"teacher.segments.17.slide.items",null,["We decided to ～."]],
  [963,"teacher.segments.17.slide.items",null,["When ～, ～."]],
  [1134,"teacher.segments.17.slide.items",null,["How about ～?"]],
  [1119,"teacher.segments.18.slide.items",null,["Cheer up! ～"]],
  [1022,"teacher.segments.17.slide.items",null,["I think ～ because ～."]],
  [1131,"teacher.segments.14.slide.items",null,["Who do you look up to?"]],
  [761,"teacher.segments.6.slide.items",null,["Look! The last pages of the script are missing.","Oh dear. Nobody knows the ending."]],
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
    if (cur === undefined) throw new Error(`L${n} ${path}: not found`);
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
