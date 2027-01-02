// ループ 354: 3 しゅうめ ランダム QA（22 レッスン）の なおし（声 0・字幕 ＋ ロールプレイ 日本語）
//  - ゴールの 英語に 日本語（L397 s1）
//  - だれの ことばか と ぬけた はんぶん（L1159 s6／s7・L142 s7）
//  - ことばを レッスンと おなじに（L788 s8）
//  - ロールプレイ 日本語（L982 だいじょうぶ・L995 ごぞんじ ですか）
// node scripts/loop354-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  // L995: the lesson teaches the polite 「ごぞんじですか？」 (s1/s13/s17/s18/CONV/school); the role-play ja says しって いますか (3 lines, whole block)
  [34, 995, "\"すみません。23Bばん ゲートが どこか しって いますか？\"", "\"すみません。23Bばん ゲートが どこか ごぞんじ ですか？\""],
  [34, 995, "こんにちは！ すみません。23Bばん ゲートが どこか しって いますか？", "こんにちは！ すみません。23Bばん ゲートが どこか ごぞんじ ですか？"],
  [34, 995, "りょこうしゃ。すみません。23Bばん ゲートが どこか しって いますか？", "りょこうしゃ。すみません。23Bばん ゲートが どこか ごぞんじ ですか？"],
  // L982: "Are you OK?" = だいじょうぶ; the old man's "I'm fine, but ..." is だいじょうぶ。でも… in s6/CONV, but げんき だけど in the role-play
  [33, 982, "げんき だけど、この オレンジの", "だいじょうぶ だけど、この オレンジの"],

];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */const S = (n) => `teacher.segments.${n}.subtitleJa`;
const J = S;
const C = (n) => `conversation.lines.${n}.ja`;

export const OPS = [
  // L397 s1 goal: three English sentences read aloud, subtitle quotes them with no Japanese (grade 2 child cannot read them)
  [397, "teacher.segments.1.subtitleJa", "It's a hundred yen。", "It's a hundred yen.（100えんです。） "],
  [397, "teacher.segments.1.subtitleJa", "How many books are there? There are about a thousand！", "How many books are there? There are about a thousand!（ほんは なんさつ ありますか？ ― やく 1000さつ あります！）"],
  [1159, S(7), "「すごい！」「アイデアどうしで たすけあえるね。」", "キコちゃん「すごい！ みんなの アイデアに やくわりが あるね。」 わたし「ビリモ、ポスターに のせられるよ！ アイデアどうしで たすけあえるね。」"],
  [1159, S(6), "キコちゃん「でも わたしの 歌は おぼえやすいよ！」", "キコちゃん「でも わたしの 歌は おぼえやすいよ！ みんな おぼえて くれる！」"],
  [788, S(8), "たとえば「あるく ことは からだに いい。」「あさごはんを たべる ことは のうに いい。」", "たとえば「あるくのは からだに いいよ。」「あさごはんを たべるのは のうに いいよ。」"],
  [142, S(7), "「ぼく マーカー もってる！ かおを かこう。」", "ビリモ「ぼく マーカー もってる！ かおを かこう。」ビリモは マーカーで かおを かくよ。"],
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
