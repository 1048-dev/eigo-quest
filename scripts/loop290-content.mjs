// ループ 290: 18 かいめの ランダム QA（24 レッスン）の なおし（声 0・字幕と ロールプレイ ja だけ）
//  - L2 s21／L3 s8・s21／L1124 s1・s20: 声で よむ 文の やくを たす
//  - L107／L171／L416／L472／L682／L703／L772／L836／L1083: ことばを レッスンの ほかと おなじに（L682 は ロールプレイも）
// node scripts/loop290-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  [23, 682, "まず、ねが のびる。それから、くきが のびる。", "まず、ねが のびる。つぎに、くきが のびる。"],
  [23, 682, "つぎに、ちいさな はっぱが 2まい ひらく。", "それから、ちいさな はっぱが 2まい ひらく。"],
  [23, 682, "つぎに、はっぱが 2まい でて くる。て みたい！", "それから、はっぱが 2まい でて くる。て みたい！"],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */
const S = (n) => `teacher.segments.${n}.subtitleJa`;
export const OPS = [
  // L3 s8: voice appends "I'm fine, thanks. How are you?" (the point of the segment = ask back) but the example shows only the answer (loop269 line 289)
  [3, "teacher.segments.8.subtitleJa", "たとえば「げんきだよ、ありがとう。」", "たとえば「げんきだよ、ありがとう。あなたは？」"],
  // L3 s21: voice appends "Clap your hands. Jump. Turn around." but subtitle quotes only the first (loop269 line 34)
  [3, "teacher.segments.21.subtitleJa", "きょうの ぶん「てを たたいて。」", "きょうの ぶん「てを たたいて。」「ジャンプして。」「くるっと まわって。」"],
  // L2 s21: voice appends "Wave your hand." with no Japanese in the subtitle
  [2, "teacher.segments.21.subtitleJa", "さようなら、またね！", "さようなら、またね！ きょうの ぶん「てを ふって。」"],
  // L107 s1: example answer differs from the rest of the lesson (ううん、ちがう。いぬだよ。) and drops the voiced "Yes, I am." (loop267 line 32)
  [107, "teacher.segments.1.subtitleJa", "「あなたは ねこ？ ― ちがうよ。いぬだよ。」", "「あなたは ねこ？ ― うん、そうだよ。／ううん、ちがう。いぬだよ。」"],
  // L171 s8 / s20: Then = それから everywhere else in the lesson (s1, s15, school.expressions); only these say つぎに (loop265 line 55, loop266 line 62)
  [171, "teacher.segments.8.subtitleJa", "「つぎに、サンドイッチを つくる。」", "「それから、サンドイッチを つくる。」"],
  [171, "teacher.segments.20.subtitleJa", "「つぎに、サンドイッチを つくる。」", "「それから、サンドイッチを つくる。」"],
  // L416 s20: wrap quotes differ from s14/s15/school (あかくて まるい。なつに たべます。/ なんでしょう？ トマトですか？) — loop266 set it
  [416, S(20), "「あかくて まるいよ。」「なつに たべるよ。」「なーんだ？」「トマトかな？」", "「あかくて まるい。なつに たべます。」「なんでしょう？ トマトですか？」"],
  // L472 s1: とまったの/みっかかん vs rest of lesson どのくらい いたの？ ― 3日かん。 — loop267 set it
  [472, S(1), "「どのくらい とまったの？ ― みっかかん。」", "「どのくらい いたの？ ― 3日かん。」"],
  // L682 order words: lesson = Then つぎに / Next それから (school, s6, s14, s15, s20, CONV)
  [682, S(1), "きょうの 文「つぎに、ちいさな はっぱが 2まい ひらく。」", "きょうの 文「それから 2まいの ちいさな はっぱが ひらく。」"], // loop269
  [682, S(8), "「それから、くきが のびる。」", "「つぎに、くきが のびる。」"], // loop265
  [682, S(20), "「まず、ねが 出る。」", "「まず、ねが のびる。」"], // loop266
  // L703
  [703, S(7), "わたし「えきの ひとが", "わたし「かかりの ひとが"], // loop250; rest of lesson + CONV = かかりの ひと
  [703, S(20), "「わすれものの まどぐちへ いこう。」", "「わすれもの センターへ いこう。」"], // loop267; vocab = わすれもの センター
  // L772 s14: school/s1/s19/RP = ちいさな ほはばで あるいてね — loop262 touched this string (added ―)
  [772, S(14), "こまかく あるいてね", "ちいさな ほはばで あるいてね"],
  // L836 s20: Please write back soon = また すぐ へんじを ちょうだいね (school, s1, s7, s16, CONV) — loop267
  [836, S(20), "「おへんじ まってるね。 ― ", "「また すぐ へんじを ちょうだいね。 ― "],
  // L1083 s18 (wrap): differs from s12/s14/school/CONV — loop267
  [1083, S(18), "お話を した。」", "お話を かたった。」"],
  [1083, S(18), "ほんとうは かわって いない。明るい 半分の 見える ぶぶんが ちがうんだ。", "ほんとうは かわらないんだ。明るい 半分の 見える ぶぶんが かわるんだよ。"],
  // L1124 s1/s20: voice appends "Let's make up. Friends?" but subtitle drops 友だち？ — loop270
  [1124, S(1), "「なかなおり しよう。」", "「なかなおり しよう。友だち？」"],
  [1124, S(20), "「なかなおり しよう。」", "「なかなおり しよう。友だち？」"],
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
