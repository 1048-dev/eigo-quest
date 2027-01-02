// ループ 357: 3 しゅうめ ランダム QA（22 レッスン）の なおし（声 0・字幕 ＋ ロールプレイ 日本語 ＋ ownAnswer）
//  - 声の さいごの ことばを 字幕にも（L800 s1 ありがとう・L1037 s20 purchase）
//  - だれの ことばか（L997 s7 ビリモ・L1172 s8 ハルくん／ビリモ）
//  - ことばを そろえる（L1073 夕ごはんの おさら・L1200 s7 6 つめの 光・L1200 s19 これは おわりじゃ ない・L907 s7 とんだのは）
//  - L1200 s16 じぶんの こたえ（ownAnswer）・ロールプレイ 日本語（L749 あかり／ちがいない）
// node scripts/loop357-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [

  [25, 749, `"トンネルの おわりに ひかりが ある。", "A light! Let's walk to it.", "ひかり！`, `"トンネルの おわりに あかりが ある。", "A light! Let's walk to it.", "あかり！`],
  [25, 749, `"ひかりが ある！ すごく あかるい！", "A light! Let's walk to it.", "ひかり！`, `"あかりが ある！ すごく あかるい！", "A light! Let's walk to it.", "あかり！`],
  [25, 749, `"ううん、きっと かぜだよ。"`, `"ううん、かぜに ちがいないよ。"`],
  [25, 749, `"ううん、きっと かぜだよ。くうきを`, `"ううん、かぜに ちがいないよ。くうきを`],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */const S = (n) => `teacher.segments.${n}.subtitleJa`;
const J = S;
const C = (n) => `conversation.lines.${n}.ja`;

export const OPS = [
  // L800 s1: voice appends "That's good advice. Thank you!" but the subtitle quotes only the first half
  [800, S(1), "きょうの 文「いい アドバイスだね。」", "きょうの 文「いい アドバイスだね。ありがとう！」"],
  // L997 s7: Birimo (the officer) asks this line, but the subtitle has no speaker name -> reads as Ms. Emma
  [997, S(7), "「どのくらい たいざい しますか？ それと、", "ビリモ「どのくらい たいざい しますか？ それと、"],
  // L1172 s8: the two board lines read at the end are Haru's and Birimo's; subtitle gave no speaker names
  [1172, S(8), "」 「さいしょの レッスン、", "」 ハルくん「さいしょの レッスン、"],
  [1172, S(8), "「その ころ、ぼくは", "ビリモ「その ころ、ぼくは"],
  // L1073: dinner plate = 夕ごはんの おさら (school / CONV / tpr / s1), but s7 and s13 say ごはんの お皿
  [1073, S(7), "ごはんの お皿くらい 大きいよ。", "夕ごはんの おさらくらい 大きいよ。"],
  [1073, S(13), "ごはんの お皿くらいの まるを", "夕ごはんの おさらくらいの まるを"],
  // L1200 s16: "Your turn! ... about you. I did it! And my new journey begins today!" — the mic target is the board
  // "This is not the end..." so the child's own line (and Emma's own example) gets "again" (0.34). ownAnswer: no voice change.
  [1200, "teacher.segments.16.ownAnswer", null, true],
  // L1200 s7: the sixth ray is 「6 つめの 光（の 先）」 in school topic, CONV and RP; only s7 says 「6 本目の すじ」 (loop 251 owner)
  [1200, S(7), "6 本目の すじ、はじまりの ひかりが ともった！ 6 本 ぜんぶ", "6 つめの 光の 先、はじまりの 光が ともった！ 6 つ ぜんぶ"],
  // L1200 s19: today's sentence worded like s1 / s14 / s16 (「これは おわりじゃ ない。」) (loop 267 owner)
  [1200, S(19), "きょうの 文「これで おわりじゃない。あたらしい はじまりだ！」", "きょうの 文「これは おわりじゃ ない。あたらしい はじまりだ！」"],
  // L907 s7: "the first airplane flight was only twelve seconds long" — 「ひこうきは 12びょう だった」 reads as if the plane was 12 seconds; CONV says 「とんだのは」
  [907, S(7), "さいしょの ひこうきは たった 12びょう だったんだ！", "さいしょの ひこうきが とんだのは たった 12びょう だったんだ！"],
  // L1037 s20: the voice ends with the board word "purchase." but the subtitle never shows it (like L899 s20 "clock（とけい）")
  [1037, S(20), "「地図に なにを のせる？ ― 図書館と 公園を のせよう。」", "「地図に なにを のせる？ ― 図書館と 公園を のせよう。」 purchase（buy の かしこまった ことば）"],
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
