// ループ 221: QA（としょかんの 英語・先生の 英語の 文法）で 見つけた なおし（声が かわる ものも ある）
//  - としょかん s3-07: まどの そばの まめは ハルの（水なしの キコの まめと まざらない）
//  - L618 s1「during a long time」→ while you were doing something・L466 s0 いしは おはなし では ない → There's a story on it.
//  - L381・L383・L390 tpr: 文の とちゅうの 大文字（Nod・Look・Point・Give・Tap・Take）
// node scripts/loop221-content.mjs [--dry]   （2かい うごかしても おなじ）
// あてた あとは npm run tts:generate -- --reserve 20000 → loop24-voice-audit → .tmp/miss211.ts
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [
  ["content/library/stories-3.json","\"On day three, the bean by the window had a small green shoot.\"","\"On day three, Haru's bean by the window had a small green shoot.\""],
  ["content/library/stories-3.json","3日め、まどの そばの まめから ちいさな みどりの めが でました。","3日め、まどの そばの ハルの まめから ちいさな みどりの めが でました。"],
];

/** [lesson, path, from, to] */
export const OPS = [
  [618,"teacher.segments.1.say","Say what happened during a long time.","Say what happened while you were doing something."],
  [618,"teacher.segments.1.subtitleEn","Say what happened during a long time.","Say what happened while you were doing something."],
  [618,"teacher.segments.1.subtitleJa","ながい あいだに おきた ことを いおう。","なにかを している あいだに おきた ことを いおう。"],
  [466,"teacher.segments.0.say","I think it's a story.","There's a story on it."],
  [466,"teacher.segments.0.subtitleEn","I think it's a story.","There's a story on it."],
  [466,"teacher.segments.0.subtitleJa","おはなし みたい。","おはなしが かいて あるよ。"],
  [381,"teacher.segments.11.say","something new, Nod your head","something new, nod your head"],
  [381,"teacher.segments.11.say","amazing, Look surprised","amazing, look surprised"],
  [381,"teacher.segments.11.subtitleEn","something new, Nod your head","something new, nod your head"],
  [381,"teacher.segments.11.subtitleEn","amazing, Look surprised","amazing, look surprised"],
  [381,"teacher.segments.12.say","Point to yourself, then Give a high five","point to yourself, then give a high five"],
  [381,"teacher.segments.12.subtitleEn","Point to yourself, then Give a high five","point to yourself, then give a high five"],
  [383,"teacher.segments.11.say","Now Tap your foot.","Now tap your foot."],
  [383,"teacher.segments.11.subtitleEn","Now Tap your foot.","Now tap your foot."],
  [390,"teacher.segments.12.say","At the end, Take a bow.","At the end, take a bow."],
  [390,"teacher.segments.12.subtitleEn","At the end, Take a bow.","At the end, take a bow."],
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
