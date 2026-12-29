// ループ 236: QA（ランダム 50 レッスン ＋ ループ 235 の のこり）で 見つけた なおし（ぜんぶ 黒板だけ・say は かえない・声は みじかく なる だけ）
//  - 「Your turn」の マイクが 黒板の れいぶんを まつ（じぶんの こたえが again）→ 黒板を ～ の わくに（声 かわらず）
//  - わくの きれはしを 読む・キャラの 文を 2 回・ほめた あとに こたえ → 黒板を へらす
//  レッスン: L50・L77・L137・L242・L369・L374・L595・L760・L811・L829・L965・L991・L1024・L1058・L1086・L1100・L1141・L1169・L1170
// node scripts/loop236-content.mjs [--dry]   （2かい うごかしても おなじ）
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
  [374,"teacher.segments.17.slide.items.0","I ～ after school.","～ after school."],
  [369,"teacher.segments.7.slide.items.0","Oh, I see. Does this kitten like toys?","Does this kitten like toys?"],
  [595,"teacher.segments.7.slide.items.1","Stay in one place and ask a festival helper. Don't walk around alone.","Stay in one place and ask a festival helper."],
  [50,"teacher.segments.16.slide.items.1","Look! It's in the box! Found it!","Found it!"],
  [137,"teacher.segments.19.slide.items.0","Ding! It's six o'clock. It's dinner time.","It's dinner time!"],
  [77,"teacher.segments.17.slide.items",null,["No, I don't.","I like yellow."]],
  [242,"teacher.segments.19.slide.items",null,["Soccer is a sport, not a color."]],
  [1024,"teacher.segments.17.slide.items",null,["Most students want to ～."]],
  [1086,"teacher.segments.17.slide.items",null,["The story takes place in ～."]],
  [1100,"teacher.segments.16.slide.items",null,["～ wants to ～, but ～!"]],
  [1141,"teacher.segments.16.slide.items",null,["～, because ～!"]],
  [1169,"teacher.segments.16.slide.items",null,["What did you learn here?","I learned that ～."]],
  [1170,"teacher.segments.16.slide.items",null,["What's your hope for the future?","I hope ～."]],
  [760,"teacher.segments.17.slide.items",null,["You look ～."]],
  [965,"teacher.segments.17.slide.items",null,["～ moves slowly."]],
  [829,"teacher.segments.17.slide.items",null,["I've ～ since ～."]],
  [811,"teacher.segments.8.slide.items",null,["connects","Why ～?"]],
  [991,"teacher.segments.8.slide.items",null,["Welcome!","Thank you!","It's beautiful!"]],
  [1058,"teacher.segments.8.slide.items",null,["According to ～."]],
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
