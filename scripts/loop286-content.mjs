// ループ 286: 14 かいめの ランダム QA（24 レッスン）の なおし（声 0・字幕だけ）
//  - L34 s17／L418 s1／L778 s9／L896 s1／L902 s8／L1013 s17／L1053 s17: 声で よむ 文の やくを たす
//  - L42／L188／L289／L728／L778／L896／L1011／L1013: れいの ことば・きょうの 文を レッスンの ほかと おなじに
// node scripts/loop286-content.mjs [--dry]   （2かい うごかしても おなじ）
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
  // L188 s8: appended board "It's the first. Is it the second? ― No, it's the third." is quoted as ordinals (1ばんめ…) but the same
  // sentences are dates everywhere else in this date lesson (s15 「ついたち です。」, s16 「ふつか？ ― ううん、みっか。」, school.expressions). Owner: loop267-content.mjs:68
  [188, "teacher.segments.8.subtitleJa", "たとえば「1ばんめだよ。」「2ばんめ？ ― ちがうよ、3ばんめだよ。」", "たとえば「ついたち です。」「ふつか？ ― ううん、みっか。」"],
  // L42 s14: "No, it can't." pair with s13 「うん、およげるよ。」; lesson (s16, school.expressions) says 「ううん、およげないよ。」
  [42, "teacher.segments.14.subtitleJa", "「ううん、できないよ。」", "「ううん、およげないよ。」"],
  // L289 s20: today's sentence "It's fun for children." = こどもが たのしめる everywhere else (s6, s16, s19); こどもも changes the meaning. Owner: loop266-content.mjs:133
  [289, "teacher.segments.20.subtitleJa", "「こどもも たのしめるよ。」", "「こどもが たのしめるよ。」"],
  // L34 s17: voice says "I like koalas!" (also board) but subtitle has no Japanese for it
  [34, "teacher.segments.17.subtitleJa", "こたえは「コアラ（koala）」。かわいいね！", "こたえは「コアラ（koala）」。コアラが すき！ かわいいね！"],
  // L1013: "Sure. I'll press it for you." = おして おきますね in s7/s15/school; s1/s20 said おして あげるね (loop267:344/345)
  [1013, S(1), "おして あげるね。」", "おして おきますね。」"],
  [1013, S(20), "おして あげるね。」", "おして おきますね。」"],
  // L1013 s17 Your turn: voice appends "Which floor are you going to?" (mic target) but subtitle never quotes it
  [1013, S(17), "にっこり やさしく たずねて みて！", "にっこり やさしく たずねて みて！ きょうの 文「なんがいに いきますか？」"],
  // L896 s20: Riko's "Sure! I'm gonna win!" = もちろん！ ぜったい かつよ！ everywhere else (s7, s15, school) (loop267:231)
  [896, S(20), "「あそびたい？ ― いいよ！ ぼくが かつぞ！」", "「あそびたい？ ― もちろん！ ぜったい かつよ！」"],
  // L896 s1: voice appends BOTH goal boards; subtitle quotes only the first (loop265:393)
  [896, S(1), "（やって みるよ）と いう いみ。」", "（やって みるよ）と いう いみ。」「ともだちとは gonna と いうけど、かく ときは going to と かく。」"],
  // L778 s1/s16: voice appends "It's your turn!, OK. Dragon!" but subtitle stops at よし。 (s15 has ドラゴン！) (loop270:25/26)
  [778, S(1), "「きみの ばんだよ！ ― よし。」", "「きみの ばんだよ！ ― よし。ドラゴン！」"],
  [778, S(16), "「きみの ばんだよ！ ― よし。」", "「きみの ばんだよ！ ― よし。ドラゴン！」"],
  // L778 s9: English example sentences read with no Japanese (the -ing/-ed point is lost)
  [778, S(9), "The game is boring. I'm bored。", "The game is boring（ゲームが つまらない）。I'm bored（たいくつ だよ）。"],
  // L728 s20: wrap quotes differ from s14-16 (こだまに ちがいない vs きっと こだまだよ, 風 vs かぜ) (loop266:394)
  [728, S(20), "きょうの 文「おばけは いないよ！」「しんぱい しないで。」「ただの 風だよ。」「こだまに ちがいない。」「かいぶつの はずが ない。」", "きょうの 文「おばけは ほんとうは いないもの！」「しんぱい しないで。ただの かぜだよ。」「きっと こだまだよ。かいぶつの はずが ない。」"],
  // L1011: "Could you take our picture?" = いただけますか (s1, s6, s13), "Thank you so much! Could you take one more" = ありがとう ございます！ もう 1まい おねがい できますか (s7, s15)
  [1011, S(1), "「ほんとうに ありがとう！」「もう 1まい とって いただけますか？」", "「ありがとう ございます！ もう 1まい おねがい できますか？」"], // loop265:421
  [1011, S(16), "「わたしたちの しゃしんを とって もらえますか？」", "「すみません。わたしたちの しゃしんを とって いただけますか？」"], // loop264:116
  [1011, S(19), "「しゃしんを とって もらえますか？」「ほんとうに ありがとう！」「もう 1まい おねがい できますか？」", "「すみません。わたしたちの しゃしんを とって いただけますか？」「ありがとう ございます！ もう 1まい おねがい できますか？」"], // loop266:476
  // L418 s1 goal: spoken "You need ten strawberries." left in English only (grade 3)
  [418, S(1), "You need ten strawberries。", "You need ten strawberries（いちごが 10こ いるよ）。"],
  // L902 s8: spoken point sentence left in English only (loop170:76 wrote it)
  [902, S(8), "People used to walk to faraway towns。", "People used to walk to faraway towns（むかしの 人は、とおくの まちまで あるいて いったんだ）。"],
  // L1053 s17 (ownAnswer): spoken frame left in English only
  [1053, S(17), "The reason why I'm happy today is that…", "The reason why I'm happy today is that…（わたしが きょう うれしい りゆうは…）"],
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
