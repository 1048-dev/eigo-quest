// ループ 289: 17 かいめの ランダム QA（24 レッスン）の なおし（声 0・字幕だけ）
//  - L16 s16／L92 s6: 声で よむ 文の やくを たす
//  - L102／L209／L294／L335／L369／L545／L570／L713／L876／L905: ことばを レッスンの ほかと おなじに（L294 s8 へんな 日本語も）
// node scripts/loop289-content.mjs [--dry]   （2かい うごかしても おなじ）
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
  // L16 s16: voice says "こたえは rabbit！ It's cute! せいかい だね。" — subtitle had no Japanese for "It's cute!" (no older owner)
  [16, "teacher.segments.16.subtitleJa", "こたえは「うさぎ（rabbit）」。せいかい！", "こたえは「うさぎ（rabbit）」。「かわいい！」 せいかい！"],
  // L92 s6: voice reads Kiko's "Q is for queen." — subtitle stopped at 「Q を ください！」 (CONV ja has it; no older owner)
  [92, "teacher.segments.6.subtitleJa", "キコ「Q を ください！」", "キコ「Q を ください！ Q は queen の Q。」"],
  // L102 s1: Hint, please. = ヒントを ください (school, s6, s15, CONV, RP); owner scripts/loop267-content.mjs line 29
  [102, "teacher.segments.1.subtitleJa", "「ヒント ください。 ―", "「ヒントを ください。 ―"],
  // L209 s20: today's sentence = スピーチを れんしゅうしよう。 (school, s6, s14, CONV); owner scripts/loop266-content.mjs line 83
  [209, "teacher.segments.20.subtitleJa", "きょうの ぶん「スピーチの れんしゅうを しよう。」", "きょうの ぶん「スピーチを れんしゅうしよう。」"],
  // L294 s8: broken 「あるくか、じてんしゃに のれるよ。」 -> lesson wording (s1, s14, school, CONV); owner scripts/loop265-content.mjs line 103
  [294, "teacher.segments.8.subtitleJa", "「あるくか、じてんしゃに のれるよ。」", "「あるいたり じてんしゃに のったり できるよ。」"],
  // L335 s8/s20: You are my good friend. = わたしの なかよし (school, s15); owners scripts/loop265-content.mjs line 127, scripts/loop266-content.mjs line 152
  [335, "teacher.segments.8.subtitleJa", "「あなたは いい ともだち。」", "「あなたは わたしの なかよしです。」"],
  [335, "teacher.segments.20.subtitleJa", "「あなたは いい ともだち。」", "「あなたは わたしの なかよしです。」"],
  // L369 s8: milk = ミルク everywhere else (vocab, school, s6, s16, tpr, CONV, RP); owner scripts/loop267-content.mjs line 93
  [369, "teacher.segments.8.subtitleJa", "「かれは ぎゅうにゅうを のむ？", "「かれは ミルクを のみますか。"],
  // L570 s20: wrap ending says まわすと うごくよ / するのに / いっしょに…つくったね, but the lesson teaches by ～ing = 「〜する ことで」 (s1)
  // and s14/s15/s16 + school ja say みんなで…つくったよ / する ために / まわす ことで うごかせるよ (owned by loop266:288)
  [570, "teacher.segments.20.subtitleJa", "「いっしょに ゆめの きかいを つくったね！」「ひとを えがおに するのに つかうよ。」「この ハンドルを まわすと うごくよ。」", "「みんなで ゆめの きかいを つくったよ！」「ひとを えがおに する ために つかうよ。」「この ハンドルを まわす ことで うごかせるよ。」"],
  // L545 s20: It's used for ～ing = 「〜する ために つかう」 in s6/s7/s14/s16, school ja and conversation; the wrap says のに (owned by loop266:267)
  [545, "teacher.segments.20.subtitleJa", "「かんを あけるのに つかうよ。」「きるのに つかうの？」", "「かんを あける ために つかうよ。」「きる ために つかうの？」"],
  // L876 s20: fair = ずるの ない in s1/s7/s15, school ja, conversation and RP; the wrap says こうへいな (owned by loop267:219)
  [876, "teacher.segments.20.subtitleJa", "たのしくて こうへいな ものに する こと。", "たのしくて ずるの ない ものに する こと。"],
  // L905 s21: used to = かいて いた (habit) in s1/s6/s15, school ja, conversation; the wrap says 手紙を 書いたけど (owned by loop266:460)
  [905, "teacher.segments.21.subtitleJa", "「むかしの 人は 手紙を 書いたけど、いまは メッセージを おくる。」", "「むかしの 人は てがみを かいて いたけど、いまは メッセージを おくるんだ。」"],
  // L713 s20: first today's sentence is a fragment and differs from s1/s14/school ja 「ちかてつで はくぶつかんへ いってね。」 (owned by loop266:385)
  [713, "teacher.segments.20.subtitleJa", "「ちかてつに のって はくぶつかんへ。」「クリスタル・スクエアで のりかえて。」「2つめの えきで おりて。」", "「ちかてつで はくぶつかんへ いってね。」「クリスタル・スクエアで のりかえてね。」「2つめの えきで おりてね。」"],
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
