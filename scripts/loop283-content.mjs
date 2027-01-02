// ループ 283: 11 かいめの ランダム QA（24 レッスン）の なおし（声 0・字幕だけ）
//  - L61 s17／L565 s20: 声で よむ ボードの 文の やくを たす
//  - L149 s8／L217 s8・s20／L647／L854／L892／L938 s1・s20: きょうの 文・れいの ことばを レッスンの ほかと おなじに
//  - L1075 s20: すぐ まえ（s19）と おなじ やくに
// node scripts/loop283-content.mjs [--dry]   （2かい うごかしても おなじ）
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
  // L61 s17: voice appends the board "Hola! I'm Riko. Ni hao! Hello!" but the subtitle quotes only 「わたしは リコ。」 (set by loop265 line 30)
  [61, "teacher.segments.17.subtitleJa", "さいごに「わたしは リコ。」", "さいごに「オラ！ リコです。」「ニーハオ！ こんにちは！」"],
  // L149 s8: appended board = the 3 lesson sentences; subtitle cut them short ("8じ。" without いこう！) and words differ from s14-s16 (set by loop265 line 51)
  [149, "teacher.segments.8.subtitleJa", "たとえば「げつようび。」「しゅくだいは もった？」「えんぴつと じょうぎが あるよ。」「8じ。」", "たとえば「げつようびだよ。しゅくだい もった？」「えんぴつと じょうぎを もってる。」「8じだ。いこう！」"],
  // L217 s8: question wording differs from the rest of the lesson (のみものは なにに しますか？ / ほかには？) (set by loop267 line 76)
  [217, "teacher.segments.8.subtitleJa", "たとえば「なにを のみますか？ ― オレンジジュースを ください。」「ほかに なにか？ ― いいえ、だいじょうぶです。」", "たとえば「のみものは なにに しますか？ ― オレンジジュースを ください。」「ほかには？ ― いいえ、だいじょうぶです。」"],
  // L217 s20: today's sentence differs from s14/s16 and drops "That's all." (いじょうです) that the voice reads (set by loop266 line 89)
  [217, "teacher.segments.20.subtitleJa", "きょうの ぶん「スパゲッティを ください。」「のみものは なにに しますか？」「オレンジジュースを ください。」", "きょうの ぶん「スパゲッティを おねがいします。」「のみものは なにに しますか？」「オレンジジュース。いじょうです。」"],
  // L647 wrap: today's sentence worded differently from s1/s14/s22 and the school expression
  [647, "teacher.segments.20.subtitleJa", "きょうの 文「かれは こわくて、にげだした。」", "きょうの 文「かれは こわかった。だから にげたんだ。」"],
  // L854 wrap: うみ -> うみべ (beach = うみべ everywhere else in the lesson), vote/result sentence as in s1/s14/s16
  [854, "teacher.segments.20.subtitleJa", "きょうの 文「たすうけつを しよう。いちばん おおかったのは こうえん。」「うみが いい 人は 手を あげて。」", "きょうの 文「たすうけつで きめよう。いちばん おおくの ひとが こうえんを えらんだよ。」「うみべが いい ひとは 手を あげて。」"],
  // L892 wrap: 子どもたち/まなぶ -> せいと/べんきょう as in s1/s6/s14/s15
  [892, "teacher.segments.20.subtitleJa", "きょうの 文「子どもたちは いえで ロボットと まなぶ かも しれない。」「たのしそう だけど、友だちに あえないのは さびしいな。」", "きょうの 文「せいとは いえで ロボットと べんきょう するかも しれない。」「それは たのしいかも しれないけど、ともだちに あえなくて さびしいな。」"],
  // L938 goal: とげ / different reasons -> the lesson's own sentence (s7/s16)
  [938, "teacher.segments.1.subtitleJa", "きょうの 文「サボテンに とげが あるのは どうして？ ― 水が へりにくい ように、そして どうぶつが ちかよらない ように。」", "きょうの 文「どうして サボテンには トゲが あるの？ ― みずを にがさない ためと、どうぶつを ちかづけない ためだよ。」"],
  // L938 wrap: ふとい/とげ/へらさない -> ぶあつい/トゲ/にがさない as in the rest of the lesson
  [938, "teacher.segments.20.subtitleJa", "きょうの 文「サボテンは ふとい くきに 水を ためる。」「サボテンの とげは とくべつな はっぱ。」「どうして サボテンには とげが あるの？ ― 水を へらさない ためと、どうぶつを 近づけない ため。」", "きょうの 文「サボテンは ぶあつい くきに みずを ためて いる。」「サボテンの トゲは とくべつな はっぱ。」「どうして サボテンには トゲが あるの？ ― みずを にがさない ためと、どうぶつを ちかづけない ため。」"],
  // L565 wrap: voice ends with "Any questions?" (board item 3) but the subtitle stops before it
  [565, "teacher.segments.20.subtitleJa", "「この ひもを ひっぱって つかう。」", "「この ひもを ひいて つかいます。」「しつもんは ありますか？」"],
  // L1075 s20: same sentence "You first, and then you." glossed differently from s19 one line earlier
  [1075, "teacher.segments.20.subtitleJa", "「さきに きみ、その あとで きみ」。", "「あなたが さき、つぎは あなた。」"],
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
