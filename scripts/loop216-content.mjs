// ループ 216: QA で 見つけた ないようの なおし（声が かわらない 日本語 だけ・2かい うごかしても おなじ）
// node scripts/loop216-content.mjs [--dry]  → npm run roleplay:merge -- <world>（4 を 1つずつ）→ npm run stickers:index
// つくりかた: node .tmp/build216.mjs（.tmp/qa216a・qa216b・qa216c の 案から）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to]（L105 かに） */
export const RP_OPS = [
  [4,105,"\"カニ かな？\"","\"かに かな？\""],
  [4,105,"\"おしい！ カニだよ！\"","\"おしい！ かにだよ！\""],
];

/** レッスン いがいの JSON: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** レッスン まるごと: [lesson, from, to] */
export const DEEP_OPS = [];

/** 会話（conversation.lines）に 1ぎょう いれる: [lesson, index, line] */
export const LINE_INSERTS = [];

/** あたらしい みかた: やりかたを おしえる ヒント（L・t の したの ばしょ・wh・w の あとの a） */
export const OPS_WORDS = [
  [773,"teacher.segments.9.subtitleJa","したの さきを うえの はの うらに つけて。","したの さきを うえの まえばの うしろの はぐきに つけて。"],
  [1191,"teacher.segments.9.subtitleJa","L は したを うえの まえばの うらに つけるよ。","L は したの さきを うえの まえばの うしろの はぐきに つけるよ。"],
  [1191,"phonics.tipJa","light の L は したを 上の 前歯の うらに つける","light の L は したの さきを 上の 前歯の うしろの はぐきに つける"],
  [1200,"phonics.tipJa","L は したを 上の 前歯の うらに","L は したの さきを 上の 前歯の うしろの はぐきに"],
  [2,"phonics.tipJa","t は したを うわの はの うらに つけて","t は したの さきを うえの まえばの うしろの はぐきに つけて"],
  [158,"phonics.tipJa","wh-i-t-e「ホワイト」","wh-i-t-e「ワイト」"],
  [859,"phonics.tipJa","「ブラックンホワイト」","「ブラックンワイト」"],
  [366,"phonics.tipJa","（ウォッシズ）","（ワッシズ）"],
  [367,"phonics.tipJa","（ウォッチズ）","（ワッチズ）"],
];

/** ランダム 25 レッスン（L802 はいて・L1070・L376） */
export const OPS_RANDOM = [
  [802,"teacher.segments.2.subtitleJa","とめて。んー。はい、はなして。はぁ。","いきを とめて。んー。じゃあ、はいて。はぁ。"],
  [1070,"teacher.segments.8.subtitleJa","いい ところ、それから 一つの アイデア。","まず いい ところ、それから やくに たつ アイデアを 1つ。"],
  [376,"teacher.segments.5.subtitleJa","job。する しごと。","job。はたらいて する しごと。"],
];

/** [lesson, path, from, to]  from が null なら まるごと かえる */
export const OPS = [...OPS_WORDS, ...OPS_RANDOM];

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
    JSON.parse(r.s);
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
