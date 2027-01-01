// ループ 279: 7 かいめの ランダム QA（24 レッスン）の なおし（声 0・字幕だけ）
//  - L125 s19・L205 s20・L1027 s20・L695 s20・L794 s20: きょうの 文を レッスンの ほかと おなじ ことばに
//  - L478 s1／s8: I was happy ＝ しあわせ（レッスンの ほかと おなじ）
//  - L202 s8: 先生が いう れいぶん「He is a farmer. He can grow rice.」の 字幕を たす
// node scripts/loop279-content.mjs [--dry]   （2かい うごかしても おなじ）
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
  // 1. L125 s19 wrap: today's sentences differ from s13/s14 + school.expressions (set by scripts/loop267-content.mjs line 42)
  [125, "teacher.segments.19.subtitleJa", "きょうの ぶん「おはよう。わたしは リコ。」「あさごはんは なに？ ― ごはんが すき。」", "きょうの ぶん「おはよう。リコです。」「あさごはん なに？ ― ごはんが すき。」"],
  // 2. L205 s20 wrap: "What do you do?" = おしごとは なんですか？ everywhere else (set by scripts/loop266-content.mjs line 81)
  [205, "teacher.segments.20.subtitleJa", "きょうの ぶん「おしごとは なに？」", "きょうの ぶん「おしごとは なんですか？」"],
  // 3. L202 s8 expressions: spoken example "He is a farmer. He can grow rice." has no subtitle
  [202, "teacher.segments.8.subtitleJa", "ポイント：さきに しごと、つぎに can。", "ポイント：さきに しごと、つぎに can。「かれは のうかです。おこめを そだてられる。」"],
  // L695 s20: wrap quote differs from the rest of the lesson (s1/s6/s14/school/conv: どう しましたか？); one board item = one 「」 (from loop266 line 380)
  [695, "teacher.segments.20.subtitleJa", "「クラウド・ジャンクションへ ようこそ！」「ご用は なんですか？」「つぎの れっしゃは 10じ15ふんに 3ばんせんから 出ます。」", "「クラウド・ジャンクションへ ようこそ！ どう しましたか？」「つぎの れっしゃは 10じ15ふんに 3ばんせんから でます。」"],
  // L794 s20: いずみやど (missing の) and ぐあいが いい vs げんき everywhere else (from loop269 line 477)
  [794, "teacher.segments.20.subtitleJa", "「いずみやどに 5かかん とまって いるよ。」「ハルくんは すいようびから ずっと ぐあいが いいよ。」", "「いずみの やどに 5かかん とまって いるよ。」「ハルくんは すいようびから ずっと げんきだよ。」"],
  // L1027 s20: today's sentences differ from s1/s15/s16/school (from loop267 line 355)
  [1027, "teacher.segments.20.subtitleJa", "「こうたいで やるのは どう？ ― いい アイデアだね。」「まぜこぜの チームを つくらない？」", "「じゅんばんに したら どう？ ― それは いい アイデアだね。」「いろいろな 子を まぜた チームを つくらない？」"],
  // L478 s1 / s8: "I was happy" glossed たのしかった / うれしかった, but しあわせ in s7, school, conv, RP (from loop264 line 35, loop265 line 212)
  [478, "teacher.segments.1.subtitleJa", "（つかれたけど、たのしかった）", "（つかれたけど、しあわせ だった）"],
  [478, "teacher.segments.8.subtitleJa", "「つかれたけど、うれしかったです。」", "「つかれたけど、しあわせ でした。」"],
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
