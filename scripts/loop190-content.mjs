// ループ 190: QA で 見つけた ないようの なおし（2かい うごかしても おなじ）
// node scripts/loop190-content.mjs [--dry]
// つくりかた: node .tmp/build190.mjs（.tmp/qa190a・qa190b・qa190c の 案から）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  [33,977,"\"Let's pretend I'm Ember. The shaking stopped! Let's run outside!\", \"ぼくは エンバーって ことに しよう。ゆれが おさまった！","\"The shaking stopped! Let's run outside!\", \"ゆれが おさまった！"],
  [6,160,"\"OK! A big parfait!\", \"はい！ おおきな パフェ！\"","\"OK! A big strawberry parfait!\", \"はい！ おおきな いちごパフェ！\""],
];

/** レッスン まるごと: [lesson, from, to] */
export const DEEP_OPS = [];

/** 会話（conversation.lines）に 1ぎょう いれる: [lesson, index, line] */
export const LINE_INSERTS = [];

/** ループ 189 の 差分は きれい → おなじ もれ: クイズの 黒板が ～ の かた だけ（13 レッスン・黒板だけ） */
export const OPS_LEFTOVER = [
  [193,"teacher.segments.18.slide.items",null,["Do you have P.E. on Thursday?","Yes, I do.","No, I don't."]],
  [198,"teacher.segments.18.slide.items",null,["Can she dance?","Yes, she can.","Yes, he can."]],
  [211,"teacher.segments.18.slide.items",null,["Where is the zoo?","It's over there."]],
  [242,"teacher.segments.18.slide.items",null,["My favorite sport is soccer.","My favorite color is soccer."]],
  [291,"teacher.segments.18.slide.items",null,["We can clean the beach.","Let's clean the beach."]],
  [475,"teacher.segments.18.slide.items",null,["When did you learned to ride a bike?","When did you learn to ride a bike?"]],
  [481,"teacher.segments.17.slide.items",null,["I'm going to find the brightest star.","I'm going to finds the brightest star."]],
  [501,"teacher.segments.18.slide.items",null,["Long ago, people see pictures.","Long ago, people saw pictures."]],
  [505,"teacher.segments.18.slide.items",null,["I'm going to study the stars because they're beautiful.","I'm going to study the stars and they're beautiful."]],
  [508,"teacher.segments.18.slide.items",null,["I hope you are happy.","I hope you is happy."]],
  [510,"teacher.segments.17.slide.items",null,["Tonight, we're going to show you the night sky.","Tonight, we going show you the night sky."]],
  [597,"teacher.segments.18.slide.items",null,["Next year, I'm going to learn the drums.","Last year, I couldn't swim."]],
  [952,"teacher.segments.18.slide.items",null,["because of the heat","because of it was hot"]],
];

/** ランダム 25 レッスン（L298・L215 字幕・L998 黒板・L977 goalJa） */
export const OPS_RANDOM = [
  [298,"teacher.segments.11.subtitleJa","むねを はって！ むねを はって！","むねを はって！"],
  [298,"teacher.segments.0.subtitleJa","きょうは スピーチの リハーサル。リハーサル だよ！","きょうは スピーチの リハーサル だよ！"],
  [215,"teacher.segments.0.subtitleJa","たびびとさんが たすけを まって いるよ！ たびびとさんが こまって いるよ。","たびびとさんが こまって いるよ！"],
  [998,"teacher.segments.16.slide.items",null,["Where does Flight seven sixty leave from?","It leaves from gate fifteen."]],
  [977,"conversation.aiTask.goalJa","ハルが エンバーの やくを するよ。エンバーと おちついて","ハルと おちついて"],
];

/** あたらしい みかた: 字幕と 声の ずれ（L450・L1116・L1118・L830・字幕だけ） */
export const OPS_SUB = [
  [450,"teacher.segments.4.subtitleEn","Live. Like a live show! It's happening","Live show! It's happening"],
  [450,"teacher.segments.4.subtitleJa",null,"ライブショー！ いま この しゅんかんに おきている こと。live show は「なまの ショー」。live show！"],
  [1116,"teacher.segments.9.subtitleEn","Chee-rup. UP is strong!","Chee-rup. Say UP strongly!"],
  [1118,"teacher.segments.9.subtitleEn","Link it, o-pe-nup.","Link it, like one word. O-pe-nup."],
  [830,"teacher.segments.9.subtitleEn","And small to is soft.","And the small word to is soft."],
];

/** [lesson, path, from, to]  from が null なら まるごと かえる */
export const OPS = [...OPS_LEFTOVER, ...OPS_RANDOM, ...OPS_SUB];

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
  for (const [n, from, to] of DEEP_OPS) {
    if (to.includes(from)) throw new Error(`L${n}: to に from が ある`);
    const { file, lesson } = lessonOf(n);
    let hits = 0;
    const walk = (o) => {
      for (const k of Object.keys(o)) {
        const v = o[k];
        if (typeof v === "string" && v.includes(from)) { o[k] = v.split(from).join(to); hits++; }
        else if (v && typeof v === "object") walk(v);
      }
    };
    walk(lesson);
    if (!hits) {
      if (JSON.stringify(lesson).includes(to)) continue;
      throw new Error(`L${n}: "${from}" が ない`);
    }
    file.changed = true;
    changed += hits;
    console.log(`L${n} ${from} ×${hits}`);
  }
  for (const [n, index, line] of LINE_INSERTS) {
    const { file, lesson } = lessonOf(n);
    const lines = lesson.conversation?.lines;
    if (!lines) throw new Error(`L${n}: conversation.lines が ない`);
    if (lines.some((l) => l.en === line.en)) continue;
    lines.splice(index, 0, { ...line });
    file.changed = true;
    changed++;
    console.log(`L${n} conversation.lines +${index}`);
  }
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
