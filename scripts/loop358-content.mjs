// ループ 358: 3 しゅうめ ランダム QA（22 レッスン）の なおし（声 0・字幕 ＋ ロールプレイ 日本語）
//  - 声で よむ 黒板を 字幕にも（L798 s20 ― の 2 つ・L1199 s6 わたしも・L430 s1 たとえば）
//  - ことばを そろえる（L1199 s14 すこし・L980 s1・L948 s21・L943 s20・L1191 きみたち）
//  - ロールプレイ 日本語（L775 ワールド 26・L980 ワールド 33）
// node scripts/loop358-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [

  // L775 (world 26): child options word the lesson's key sentences differently from school/s13-s15
  [26, 775, "あなたの うた、きれい だった。", "きみの うた、きれい だった。"],
  [26, 775, "すごかったよ！ おわりの ところ、だいすき。", "すごかったよ！ さいごの ところが だいすき。"],
  [26, 775, "ありがとう！ あなたも すばらしかったよ。", "ありがとう！ きみも すてき だったよ。"],
  [26, 775, "いちばん すきな ところは まっくらな ばめん。", "いちばん すきな ところは くらやみの ばめん。"],
  // L980 (world 33): get under your desk / line up at the door glossed はいって / ドアの ところに (lesson: もぐって / ドアの まえに)
  [33, 980, "\"まず、つくえの したに はいって ください。ゆれが おさまったら すぐに、ドアの ところに", "\"まず、つくえの したに もぐって ください。ゆれが おさまったら すぐに、ドアの まえに"],
  [33, 980, "はい！ まず、つくえの したに はいって ください。ゆれが おさまったら すぐに、ドアの ところに", "はい！ まず、つくえの したに もぐって ください。ゆれが おさまったら すぐに、ドアの まえに"],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */const S = (n) => `teacher.segments.${n}.subtitleJa`;
const J = S;
const C = (n) => `conversation.lines.${n}.ja`;

export const OPS = [
  // voice appends the whole board "Why don't we go for a walk? ― That's a good idea." but the ending quoted only the answer half
  [798, S(20), "「それは いい かんがえ。」", "「いっしょに さんぽに いかない？ ― それは いい かんがえ。」"],
  // voice appends Kiko's board line "Me neither. I'm a little sad, but I'm excited, too." — subtitle dropped "Me neither" and used ちょっと (lesson: すこし)
  [1199, S(6), "キコちゃん「ちょっと さみしいけど、わくわくも してる。」", "キコちゃん「わたしも。すこし さみしいけど、わくわくも してる。」"],
  // repeat of the school expression: school / goal / wrap / CONV all say すこし さみしいけど
  [1199, S(14), "「ちょっと さみしいけど、", "「すこし さみしいけど、"],
  // L980 s1: today's sentence split into 4 「」 and worded unlike s6/s14/s15/s20/school (もぐろう/ドアの ところに ならぼう)
  [980, S(1), "きょうの 文「まず、つくえの 下に もぐろう。」「ゆれが おさまったら すぐに、ドアの ところに ならぼう。」「これは くんれんです。」「よく きいて ください。」",
    "きょうの 文「まず、つくえの 下に もぐって。ゆれが おさまったら すぐに、ドアの まえに ならんでね。」「これは くんれんです。よく きいて ください。」"],
  // L948 s21: wrap today's sentence uses kanji/wording (半分・赤ちゃん・4分の1) unlike s15-s17 and school
  [948, S(21), "きょうの 文「ラクダは ウマの 2ばい いる。」「どうぶつの 半分は ヤギ。」「ラクダの うち、赤ちゃんは どれくらい？ ― 4分の1だよ。」",
    "きょうの 文「ラクダは ウマの 2ばい いるよ。」「どうぶつの はんぶんは ヤギだよ。」「ラクダの うち、あかちゃんは どれくらい？ ― 4ぶんの 1だよ。」"],
  // L943 s20: wrap today's sentence worded unlike s1/s14/s15/school
  [943, S(20), "きょうの 文「たいりくは 7つ ある。」「アジアが いちばん 大きな たいりく。」",
    "きょうの 文「たいりくは 7つ あるよ。」「アジアは いちばん 大きな たいりくだよ。」"],
  // L430 s1: the two example sentences Emma reads are shown in English only (no Japanese)
  [430, S(1), "どこに いる？ The cows are sleeping. The lambs are jumping.",
    "どこに いる？ たとえば「うしたちは ねています。こひつじたちは はねています。」"],
  // L1191 conversation line 3: core sentence glossed みんなが いなかったら (lesson/school: きみたちが いなかったら)
  [1191, "conversation.lines.3.ja", "みんなが いなかったら、できなかったよ。", "きみたちが いなかったら、できなかったよ。"],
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
