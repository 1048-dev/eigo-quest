// ループ 288: 16 かいめの ランダム QA（24 レッスン）の なおし（声 0・字幕だけ）
//  - L43 s17: 声で よむ 文の やくを たす
//  - L43 s6／L178／L239／L378／L726／L740／L885／L975／L1016／L1079／L933 会話: ことばを レッスンの ほかと おなじに（L975 げんかの → げんかん）
// node scripts/loop288-content.mjs [--dry]   （2かい うごかしても おなじ）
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
  // L43 s6: テントウムシ is katakana everywhere else in the lesson (s3, s5, s12, s16, vocab, school)
  [43, "teacher.segments.6.subtitleJa", "たとえば「てんとうむしが みえるよ。」", "たとえば「テントウムシが みえるよ。」"],
  // L43 s17: voice says "I see a ladybug." — subtitle had no Japanese for it
  [43, "teacher.segments.17.subtitleJa", "こたえは「テントウムシ（ladybug）」。みつけられたかな？", "こたえは「テントウムシ（ladybug）」。「テントウムシが みえるよ。」 みつけられたかな？"],
  // L178 s8/s20: five cakes = 5つ everywhere else (s1, s16, school ja, CONV)
  [178, "teacher.segments.8.subtitleJa", "ケーキが 5こ ほしい。", "ケーキが 5つ ほしい。"],
  [178, "teacher.segments.20.subtitleJa", "ケーキが 5こ ほしい。", "ケーキが 5つ ほしい。"],
  // L239 s20: today's sentence = わたしの ヒーローに ついて はなします。 (s1, s6, s14, school, RP)
  [239, "teacher.segments.20.subtitleJa", "「わたしの ヒーローの はなしを するね。」", "「わたしの ヒーローに ついて はなします。」"],
  // L378 s20: brush = はけ (s15, school ja, RP)
  [378, "teacher.segments.20.subtitleJa", "「かなづちと おおきな ブラシを つかうよ。」", "「かなづちと おおきな はけを つかうよ。」"],
  // L975 s20: typo げんかの → げんかん (front door), and そば like the rest of the lesson (owned by loop267)
  [975, "teacher.segments.20.subtitleJa", "げんかの よこに あります。", "げんかんの そばに あります。"],
  // L726 s20: コウモリ/風/かも しれない differ from the rest of the lesson (こうもり かもしれない / かぜ) (owned by loop266)
  [726, "teacher.segments.20.subtitleJa", "「コウモリ かも しれない。」「よく わからない。」「風 かも しれない。」", "「こうもり かもしれない。」「よく わからない。かぜ かもしれない。」"],
  // L885 s21: 「しくみを 見せますね。」 differs from s7/s16/school ja 「どう うごくか お見せします。」 (owned by loop266)
  [885, "teacher.segments.21.subtitleJa", "「しくみを 見せますね。」", "「どう うごくか お見せします。」"],
  // L1016 s20: today's sentences differ from s6/s14/s15 (おたずね したくて / いただけますか) (owned by loop266)
  [1016, "teacher.segments.20.subtitleJa", "「くうこうバスに ついて ききたくて 書いて います。」「バスが 何時に 出るか おしえて もらえますか？」", "「くうこう バスに ついて おたずね したくて かいて います。」「バスが なんじに でるか おしえて いただけますか？」"],
  // L740 s20: differs from s1/s8/s15/s16 (そう、そのとおり！ / ちいさな ヒントだよ。) (owned by loop267)
  [740, "teacher.segments.20.subtitleJa", "「あなたは とけい？ ― そうだよ！」「ちいさな ヒント。あさ わたしを みるよ。」", "「あなたは とけい？ ― そう、そのとおり！」「ちいさな ヒントだよ。あさ わたしを みるよ。」"],
  // L1079 s19: In short = まとめると here, but かんたんに いうと in s1/s20 for the same today's sentence (owned by loop265)
  [1079, "teacher.segments.19.subtitleJa", "「まとめると、しらべかた、まとめかた、発表の しかたを まなんだ。」", "「かんたんに いうと、しらべて、まとめて、発表する ことを 学んだ。」"],
  // L933 conversation: "Every drop is a gift!" = おくりもの everywhere else (s7, role-play); conversation says たからもの
  [933, "conversation.lines.5.ja", "たからものだよ！", "おくりものだよ！"],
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
