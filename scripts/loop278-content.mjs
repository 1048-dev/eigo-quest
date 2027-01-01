// ループ 278: 6 かいめの ランダム QA（24 レッスン）の なおし（声 0・字幕だけ）
//  - L219 s8: 「That's all, thank you.」を レッスンの ほかと おなじ「いじょうです、ありがとう。」に（ループ 265 の 文）
//  - L204 s8: 「ヒント ちょうだい。」「しいくいんさんだ！」（レッスンの ほかと おなじ・ループ 267 の 文）
//  - L90 s20: きょうの 文を s14〜s16 と おなじ ことばに（ループ 267 の 文）
//  - L1195 s9・L1193 s6: セレステ → セレスト（ワールド 40 の ほか ぜんぶ・ループ 251 の 文）
//  - L750 s1・s20: なぞときショー／みごとな たんていの しごと（ループ 269／266 の 文）
//  - L591 s20: ドラム／クモ → たいこ／くも（ループ 267 の 文）
// node scripts/loop278-content.mjs [--dry]   （2かい うごかしても おなじ）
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
  [219, "teacher.segments.8.subtitleJa", "さいごに「これで ぜんぶです、ありがとう。」", "さいごに「いじょうです、ありがとう。」"],
  [204, "teacher.segments.8.subtitleJa", "「ヒント ください。 ― どうぶつえんで はたらいて いるよ。」「どうぶつえんの しいくいんさんだ！」", "「ヒント ちょうだい。 ― どうぶつえんで はたらいているよ。」「しいくいんさんだ！」"],
  [90, "teacher.segments.20.subtitleJa", "「ぼくは ハル。あおと サッカーが すき。」「げんき？ ― とっても げんき！」「すきな たべものは なに？ ― おすしが すき。」", "「ハルです。あおと サッカーが すき。」「げんき？ ― すごく げんき！」「なんの たべものが すき？ ― おすしが すき。」"],
  [1195, "teacher.segments.9.subtitleJa", "セレステが「かがやきつづけて！」", "セレストが「かがやきつづけて！」"],
  [1193, "teacher.segments.6.subtitleJa", "「セレステが、", "「セレストが、"],
  [750, "teacher.segments.20.subtitleJa", "さいごに「すばらしい たんていだったね！」「なぞなぞショーに", "さいごに「みごとな たんていの しごと！」「なぞときショーに"],
  [750, "teacher.segments.1.subtitleJa", "きょうの 文「なぞなぞショーに", "きょうの 文「なぞときショーに"],
  [591, "teacher.segments.20.subtitleJa", "かのじょは ドラムを たたくよ。」「かれは クモが", "かのじょは たいこを たたくよ。」「かれは くもが"],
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
