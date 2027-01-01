// ループ 280: 8 かいめの ランダム QA（24 レッスン）の なおし（声 0・字幕だけ）
//  - L12 s15: 先生の れい「This is my face.」と「はなや かおでも いいよ」を 字幕にも
//  - L337 s8: 「I can't. I can't.」の かさなりを なおす
//  - L354／L944／L589／L473／L1007 s19-20・L1007 s1・L1157 s7: きょうの 文を レッスンの ほかと おなじ ことばに
//  - L1157 s1・L406 s20・L680 s8: 声で よむ ボードの 文の やくを 字幕に たす
// node scripts/loop280-content.mjs [--dry]   （2かい うごかしても おなじ）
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
  // L12 s15: Ms. Emma says the example "This is my face." and "はなや かおでも いいよ" but the subtitle has neither
  [12, "teacher.segments.15.subtitleJa",
    "くちを さわって「これは わたしの くちです」と いってみよう。",
    "せんせいは「これは わたしの かおです」。つぎは あなた。くちを さわって「これは わたしの くちです」と いってみよう。はなや かおでも いいよ。"],
  // L337 s8: "No, I can't. I can't. と いっても" reads like a doubled typo; voice = "Yes, I can, or No, I can't. And it's OK to say I can't."
  [337, "teacher.segments.8.subtitleJa",
    "No, I can't. I can't. と いっても",
    "No, I can't. できない ときは I can't. と いっても"],
  // L354 s20: wrap today's sentences differ from s6/s7/s14/s15 (どこへ / 1ねん / さいこう). Set by scripts/loop267-content.mjs line 92.
  [354, "teacher.segments.20.subtitleJa",
    "「どこに いきたい？」「ことしは どうだった？ ― すごく よかったよ。」",
    "「どこへ いきたい？」「1ねんは どうだった？ ― さいこう！」"],
  // 1. L1007 s1/s19: "Could you check it for us, please?" is 「しらべて いただけますか？」 in s7, s15, school, recap; wrap also reworded s7's reply.
  [1007, "teacher.segments.1.subtitleJa", "きょうの 文「見て いただけますか？」", "きょうの 文「しらべて いただけますか？」"], // owner: loop269 line 542
  [1007, "teacher.segments.19.subtitleJa", "「へんな 音が します。 ― もうしわけ ありません。すぐに だれかを 行かせます。」「見て いただけますか？」", "「へんな 音が して います。 ― もうしわけ ありません。すぐに 人を いかせます。」「しらべて いただけますか？」"], // owner: loop267 line 338
  // 2. L1157 s1: voice appends "Isn't it dangerous in the dark? ― The lights on busy roads stay on." but the subtitle never quotes it.
  [1157, "teacher.segments.1.subtitleJa", "もっと エネルギーを せつやく できる。」", "もっと エネルギーを せつやく できる。」「くらいと あぶなくない？ ― 車の おおい 道の 電気は ついた ままだよ。」"], // owner: loop269 line 263
  // 3. L1157 s7: 「…せつやくに なるのに。」 (regret nuance) vs 「…せつやく できるよ。」 everywhere else.
  [1157, "teacher.segments.7.subtitleJa", "エネルギーの せつやくに なるのに。」", "エネルギーを せつやく できるよ。」"], // owner: loop269 line 568
  // 4. L944 s20: 「南アメリカの くにです。」 vs 「みなみアメリカの くにだよ。」 (s1, s6, s14).
  [944, "teacher.segments.20.subtitleJa", "きょうの 文「南アメリカの くにです。」", "きょうの 文「みなみアメリカの くにだよ。」"], // owner: loop267 line 272
  // 5. L589 s20: 「おわりに ダンスは どう？」 vs 「さいごに おどるのは どう？」 (s6, s16, school, CONV).
  [589, "teacher.segments.20.subtitleJa", "「おわりに ダンスは どう？」", "「さいごに おどるのは どう？」"], // owner: loop266 line 305
  // 6. L473 s20: 「もう だいじょうぶ？」 vs 「いまは だいじょうぶ？」 (s16, school).
  [473, "teacher.segments.20.subtitleJa", "さいごに「もう だいじょうぶ？」", "さいごに「いまは だいじょうぶ？」"], // owner: loop266 line 222
  // 7. L406 s20: voice appends the core sentence "Try this! It's delicious." but きょうの 文 shows only half of it.
  [406, "teacher.segments.20.subtitleJa", "きょうの 文「おいしいよ。」", "きょうの 文「これ たべてみて！ とても おいしいよ。」"], // owner: loop266 line 185
  // 8. L680 s8: voice ends with the appended board question "What is it made of?" - no Japanese for it in the subtitle.
  [680, "teacher.segments.8.subtitleJa", "ざいりょうを きいてから、あてよう！", "ざいりょうを きいてから、あてよう！ たとえば「それは なにで できて いるの？」"], // no older owner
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
