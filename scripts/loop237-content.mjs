// ループ 237: QA（ランダム 50 レッスン ＋ ループ 236 の のこり）で 見つけた なおし（ほぼ 黒板だけ・say は かえない・声は みじかく なる だけ）
//  - 「Your turn」の マイクが 黒板の れいぶんを まつ・こたえを 先に 読む → 黒板を ～ の わくに
//  - わくの きれはし・おなじ 文を 2 回・ほめた あとに こたえ・クイズの まえに こたえ → 黒板を へらす
//  レッスン: L113・L198・L202・L246・L275・L381・L453・L468・L489・L530・L587・L836・L867・L878・L879・L881・L914・L941・L1016・L1128
// node scripts/loop237-content.mjs [--dry]   （2かい うごかしても おなじ）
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
  [489,"teacher.segments.17.slide.items",null,["I'll ～."]],
  [381,"teacher.segments.17.slide.items",null,["I like ～."]],
  [275,"teacher.segments.6.slide.items.0","Quiz time! They live in the sea.","They live in the sea."],
  [453,"teacher.segments.7.slide.items.0","And this boy hopped like a rabbit. Look at his legs!","And this boy hopped like a rabbit!"],
  [198,"teacher.segments.19.slide.items",null,["Yes, she can."]],
  [530,"teacher.segments.19.slide.items",null,["That's a good point."]],
  [202,"teacher.segments.19.slide.items",null,["He is a farmer!"]],
  [113,"teacher.segments.18.slide.items",null,["You're slow, Birimo."]],
  [246,"teacher.segments.12.subtitleJa","はいよー！ つぎは フォークを つかって。ツン、ツン！ パカパカ！","はいよー！ パカパカ！ つぎは フォークを つかって。ツン、ツン！"],
  [468,"teacher.segments.8.slide.items.1","He wasn't ～ anymore.","not ～ anymore"],
  [587,"teacher.segments.8.slide.items",null,["have to ～","don't have to ～"]],
  [879,"teacher.segments.17.slide.items",null,["I'm a person who ～."]],
  [881,"teacher.segments.18.slide.items",null,["The problem is that ～."]],
  [941,"teacher.segments.17.slide.items",null,["～ is to the ～ of ～."]],
  [867,"teacher.segments.16.slide.items",null,["I think so. ～.","I'm not sure about that. ～."]],
  [881,"teacher.segments.14.slide.items",null,["What's the problem?"]],
  [881,"teacher.segments.15.slide.items",null,["The hill is steep, and the bags are heavy."]],
  [836,"teacher.segments.16.slide.items",null,["Please write back soon."]],
  [1128,"teacher.segments.15.slide.items",null,["under the weather","getting cold feet"]],
  [867,"teacher.segments.8.slide.items",null,["What do you mean by ～?"]],
  [881,"teacher.segments.8.slide.items",null,["The problem is that ～."]],
  [878,"teacher.segments.8.slide.items",null,["who","I made it when I was ten."]],
  [879,"teacher.segments.8.slide.items",null,["I'm a person who ～.","Works at night and keeps you safe."]],
  [1016,"teacher.segments.8.slide.items",null,["Dear ～,","a kind ending"]],
  [914,"teacher.segments.17.slide.items",null,["～, but I never gave up!"]],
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
