// ループ 340: 2 しゅうめ ランダム QA（22 レッスン）の なおし（声 0・字幕 ＋ ロールプレイ 日本語）
//  - 字幕を レッスンの ことばに（L116／L160／L284／L577／L759／L1027／L1068）・L1068 s8 黒板の ことばの 日本語
//  - かいわ 日本語を レッスンの ことばに（L759）
//  - ロールプレイ 日本語を レッスンの ことばに（L284／L1006／L1027／L1048）
// node scripts/loop340-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  // L284 role-play: boat = ボート in the whole lesson (vocab, s1, s3, s14, s18); RP said ふね — whole block
  [10, 284, "ベネチアでは ふねで いくよ。", "ベネチアでは ボートで いくよ。"],
  [10, 284, "そこでは ふねが バスみたいなの！", "そこでは ボートが バスみたいなの！"],
  [10, 284, "ふね！ かっこいい！", "ボート！ かっこいい！"],
  [10, 284, "ふねの まちが すき！", "ボートの まちが すき！"],
  [10, 284, "どこでも ふね！", "どこでも ボート！"],
  // L284 RP: some people = 「～する ひとも いる」 (the lesson's point, s8)
  [10, 284, "すむ ひとが いるよ。", "すむ ひとも いるよ。"],
  // L284 RP: many houses are red = たくさん (as s15 / school)
  [10, 284, "あかい いえが おおいね。", "あかい いえが たくさん あるね。"],
  // L1006: Could you fill out this form, please? = この ようしに かいて いただけますか？ (lesson wording; きにゅう is hard)
  [34, 1006, "\"この ようしに きにゅう して いただけますか？\", [", "\"この ようしに かいて いただけますか？\", ["],
  [34, 1006, "この ようしに きにゅう して いただけますか？\", \"Sure!", "この ようしに かいて いただけますか？\", \"Sure!"],
  // L1027: That's a good idea = いい アイデア (lesson wording), both lines
  [35, 1027, "\"それは いい かんがえ だね。\", \"Thanks!", "\"それは いい アイデア だね。\", \"Thanks!"],
  [35, 1027, "\"それは いい かんがえ だね。みんなに", "\"それは いい アイデア だね。みんなに"],
  // L1048: key sentences worded like the lesson (Second = つぎに, That's true, but = たしかに。でも, vacation = やすみ not なつやすみ, good points = いい いけんを だしました)
  [35, 1048, "help bees.\", \"2つめに、", "help bees.\", \"つぎに、"],
  [35, 1048, "need flowers!\", \"2つめに、", "need flowers!\", \"つぎに、"],
  [35, 1048, "さんせい チーム。2つめに、", "さんせい チーム。つぎに、"],
  [35, 1048, "\"それは そう だけど、なつやすみ ちゅうは だれが みずを あげるの？\"", "\"たしかに。でも やすみの あいだ だれが みずを やるの？\""],
  [35, 1048, "\"それは そう だけど、はたけの", "\"たしかに。でも はたけの"],
  [35, 1048, "いい ポイントを あげました。\", \"Well said!", "いい いけんを だしました。\", \"Well said!"],
  [35, 1048, "いい ポイントを あげました。みんな、", "いい いけんを だしました。みんな、"],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */const S = (n) => `teacher.segments.${n}.subtitleJa`;
const J = S;
const C = (n) => `conversation.lines.${n}.ja`;

export const OPS = [
  // L116 s17: voice appends "I'm Kiko. I can swim." — subtitle had only 「わたしは キコ。」 (half, and worded unlike s15/CONV キコです。およげるよ。)
  [116, "teacher.segments.17.subtitleJa", "「わたしは キコ。」", "「キコです。およげるよ。」"],
  // L160 s8/s20: 「いくつ？ ― ふたつ ください。」 vs s16/school/CONV 「2つ ください」
  [160, "teacher.segments.8.subtitleJa", "「いくつ？ ― ふたつ ください。」", "「いくつ？ ― 2つ ください。」"],
  [160, "teacher.segments.20.subtitleJa", "「いくつ？ ― ふたつ ください。」", "「いくつ？ ― 2つ ください。」"],
  // L284 s8/s19: "many houses are red" = たくさん (s15, school, CONV), not おおい
  [284, "teacher.segments.8.subtitleJa", "あかい いえが おおいよ。", "あかい いえが たくさん あるよ。"],
  [284, "teacher.segments.19.subtitleJa", "あかい いえが おおい。」", "あかい いえが たくさん ある。」"],
  // L577 s20: today's sentence 「いろの ついた こな」 vs s1/s14/school/CONV 「いろの こな」
  [577, "teacher.segments.20.subtitleJa", "いろの ついた こなを", "いろの こなを"],
  // L759: Q ― A split over two 「」 (house style: ONE 「」)
  [759, "teacher.segments.15.subtitleJa", "きもち？」「ほっと", "きもち？ ― ほっと"],
  // L759: core sentence "I feel proud of myself." worded like s1/s8/s14/s20/school
  [759, "teacher.segments.6.subtitleJa", "じぶんが ほこらしい。」", "じぶんを ほこらしく おもう。」"],
  [759, "conversation.lines.1.ja", "じぶんが ほこらしい。", "じぶんを ほこらしく おもう。"],
  // L1027: That's a good idea = いい アイデアだね (s6/s15/s20/school); s19 How about taking turns = じゅんばんに したら どう？
  [1027, "teacher.segments.1.subtitleJa", "それは いい 考えだね。」", "それは いい アイデアだね。」"],
  [1027, "teacher.segments.19.subtitleJa", "「こうたいで やるのは どう？」", "「じゅんばんに したら どう？」"],
  // L1068: today's sentence in s1/s20 worded like s14/s15 (what the child repeats)
  [1068, "teacher.segments.1.subtitleJa", "ライトが ある。」", "ライトが あります。」"],
  [1068, "teacher.segments.1.subtitleJa", "見て。 ― ふかく なるほど ひかりが よわく なる ことが わかる。」", "見て ください。 ― ふかく なるほど 光が よわく なる ことが わかります。」"],
  [1068, "teacher.segments.20.subtitleJa", "ライトが ある。」", "ライトが あります。」"],
  [1068, "teacher.segments.20.subtitleJa", "見て。 ― ふかく なるほど ひかりが よわく なる ことが わかる。」", "見て ください。 ― ふかく なるほど 光が よわく なる ことが わかります。」"],
  // L1068 s16: "Yes!" was glossed 見える！; use the school / s20 wording
  [1068, "teacher.segments.16.subtitleJa", "「みんな、スライド 見える？ ― 見える！ 大きくて はっきり。」", "「みんな スライドが 見える？ ― うん！ 大きくて はっきり 見えるよ。」"],
  // L1068 s8: board line appended to the voice (Ms. Emma's CONV line) had no Japanese
  [1068, "teacher.segments.8.subtitleJa", "スクリーンの よこに 立とう。", "スクリーンの よこに 立とう。 わたし「すばらしい チームワーク！ それと リコちゃん、さしぼうを つかって、スクリーンの よこに 立つのを わすれないでね。」"],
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
