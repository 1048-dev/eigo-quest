// ループ 277: 5 かいめの ランダム QA（24 レッスン）の なおし（声 0）
//  - L375 s10: 「Your turn! He gets. She washes. He studies. She goes.」の マイクが ボードの「goes」1語 だけ を まつ
//    → 4つ ぜんぶ いうと「もう いちど」。ボードを「she goes」に（声は おなじ）
//  - L224／L229／L284 s10: エマせんせいが いう じゅんばんと ボードの じゅんばんが ぎゃく → いわれた とおり いうと「もう いちど」。ボードを いれかえ（声は おなじ）
//  - L625 s6: リコちゃんの ことばに 話し手（ループ 250 の 文）
//  - L688 s20・L826 s20・L1126 s16・L456 s1: 字幕の ことばを レッスンの ほかと おなじに（ループ 266／267／264／265 の 文）
// node scripts/loop277-content.mjs [--dry]   （2かい うごかしても おなじ）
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
  [375, "teacher.segments.10.slide.items", null, ["-s", "-es", "-ies", "she goes"]],
  [224, "teacher.segments.10.slide.items", null, ["growl", "howl"]],
  [229, "teacher.segments.10.slide.items", null, ["oyster", "cowboy"]],
  [284, "teacher.segments.10.slide.items", null, ["dry", "pony"]],
  [625, "teacher.segments.6.subtitleJa", "みてみて！」「なんて", "みてみて！」 リコちゃん「なんて"],
  [688, "teacher.segments.20.subtitleJa", "「まだ はっきり いえない。」「もう いちど やって みよう。」", "「まだ たしかとは いえない。」「もう いちど ためす ひつようが ある。」"],
  [826, "teacher.segments.20.subtitleJa", "きょうの 文「きこえる？ ― うん、よく きこえるよ！」", "きょうの 文「きこえる？ ― うん、はっきり きこえるよ！」"],
  [1126, "teacher.segments.16.subtitleJa", "きょうの 文「早めに 出た", "きょうの 文「早く 出た"],
  [456, "teacher.segments.1.subtitleJa", "あたたかい ぎゅうにゅうを のんだよ。", "あたたかい ミルクを のみました。"],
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
