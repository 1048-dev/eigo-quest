// ループ 257: QA の なおし（声 0・字幕 subtitleJa だけ 9 こ）
//  - ランダム 14（5〜6年）: L1138 s6・s7 で 先生の 声の さいごに よむ 黒板の 文（ハル・キコの セリフ）が 字幕に ない
//  - スキャン（.tmp/qa257/dash.mts）: ループ 250 の スキャンが とばした「Q ― A」黒板の 区切りで、おなじ かたちの もの 7 こ
// node scripts/loop257-content.mjs [--dry]   （2かい うごかしても おなじ）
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
const S = (i) => `teacher.segments.${i}.subtitleJa`;
export const OPS = [
  // L1138 s6: 声の さいごの「And it all started with one kind word to the baker. That's amazing.」（ハル）が 字幕に ない
  [1138, S(6), "「どういたしまして。つぎの 人にも つないでね！」", "「どういたしまして。つぎの 人にも つないでね！」 ハルくん「しかも ぜんぶ パン屋さんへの ひとことから はじまったんだよ。すごいね。」"],
  // L1138 s7: 声の さいごの「She's sitting down next to him! I think she's asking him to play.」（キコ）
  [1138, S(7), "「ほんとに？ うん、あそびたい！」", "「ほんとに？ うん、あそびたい！」 キコちゃん「となりに すわった！ あそぼうって さそってる みたい。」"],
  // L924 s8: 黒板「Thank you for your time, Ms. Moss!」（会話では リコ）
  [924, S(8), "why は「どうして」。", "why は「どうして」。 リコちゃん「おじかんを ありがとう ございました、モスさん！」"],
  // L1061 s7: キコの「Where did you find that?」（おなじ 人の 「」の なかへ）
  [1061, S(7), "キコちゃん「すごく わかりやすい！」", "キコちゃん「すごく わかりやすい！ それ、どこで 見つけたの？」"],
  // L1070 s8: 「The Lamp of Knowledge is glowing.」
  [1070, S(8), "そして 見て！ しんじゅ 4つめ！", "そして 見て！ ちしきの ランプが ひかってる。しんじゅ 4つめ！"],
  // L1095 s8: 「It's the third golden page! It says, The third secret of stories: ...」（ひみつ そのものは もう 字幕に ある）
  [1095, S(8), "いちばん つよく なるんだね！", "いちばん つよく なるんだね！ 3 まいめの 金の ページよ！「物語の 3 つめの ひみつ：ねがいは わけあう とき いちばん つよく なる」って 書いて あるわ。"],
  // L1126 s7: ハルの「I'll set my alarm clock.」
  [1126, S(7), "「わかった、きみの いう とおりに するよ！」", "「わかった、きみの いう とおりに するよ！ めざましを セットするね。」"],
  // L1130 s6: ビリモの「If you forget your words, just look at my funny drawing.」
  [1130, S(6), "ビリモ「元気 だして、ハル！」", "ビリモ「元気 だして、ハル！ ことばを わすれたら、ぼくの おもしろい 絵を 見てね。」"],
  // L1139 s6: リコの「The fog cleared, and the sun came out.」
  [1139, S(6), "リコちゃん「ハルと なかなおり した とき！」", "リコちゃん「ハルと なかなおり した とき！ きりが はれて、お日さまが 出たの。」"],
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
