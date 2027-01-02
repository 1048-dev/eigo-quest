// ループ 344: 2 しゅうめ ランダム QA（22 レッスン）の なおし（声 0・字幕 ＋ ロールプレイ 日本語）
//  - 字幕を レッスンの ことばに（L120／L223／L274／L356／L385／L451／L452／L582／L585）・声が よむ 英語の 日本語（L582）・はなす 人の なまえ（L27／L585）・クイズの えらぶ もの（L123）
//  - ロールプレイ 日本語を レッスンの ことばに（L144／L385）
// node scripts/loop344-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  [5, 144, "えんぴつは なんぼん ある？", "えんぴつは なんぼん もってる？"],
  [5, 144, "えんぴつが 3ぼん あるよ。", "えんぴつを 3ぼん もってるよ。"],
  [5, 144, "えんぴつが 1ぽん あるよ。", "えんぴつを 1ぽん もってるよ。"],
  [5, 144, "クレヨンは なんぼん ある？", "クレヨンは なんぼん もってる？"],
  [5, 144, "クレヨンは 12ほん あるよ！", "クレヨンを 12ほん もってるよ！"],
  // L385: "That's cool!" glossed いいね／すてき in the block, lesson core = かっこいい！ どんなの？ (fix all lines of the block)
  [13, 385, "[\"That's cool! What kind?\", \"いいね！ どんな ペット？\"", "[\"That's cool! What kind?\", \"かっこいい！ どんなの？\""],
  [13, 385, "\"すてき！ ちょうちんが きれい！\"", "\"かっこいい！ ちょうちんが きれい！\""],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */const S = (n) => `teacher.segments.${n}.subtitleJa`;
const J = S;
const C = (n) => `conversation.lines.${n}.ja`;

export const OPS = [
  // L582 wrap: voice appends "Would you like some tea? No, thank you. I'm full." but the subtitle drops "No, thank you" (いいえ、けっこうです) — the lesson's key answer
  [582, "teacher.segments.20.subtitleJa", "「おなか いっぱい。」", "「いいえ、けっこうです。おなか いっぱい。」"],
  // L582 recap: "to は さそう" refers to Would you like to ～, which this lesson never teaches
  [582, "recap.highlightsJa.1", "（to は さそう、some は すすめる）", "（ていねいに ことわる）"],
  // L120 s14/s15: two-speaker "Q ― A" board split over two 「」; s15 wording differs from s19 「これ、どうぞ。 ― ありがとう！」
  [120, "teacher.segments.14.subtitleJa", "「これ なあに？」「ヒントを ください。」", "「これ なあに？ ― ヒントを ください。」"],
  [120, "teacher.segments.15.subtitleJa", "「これ どうぞ。」「ありがとう！」", "「これ、どうぞ。 ― ありがとう！」"],
  // L274 s1/s8: "are in danger" glossed あぶない めに あっている, but school/s14 say きけんな めに あっています and danger = きけん (s2, vocab)
  [274, "teacher.segments.1.subtitleJa", "「ウミガメが あぶない めに あっている」", "「ウミガメが きけんな めに あっている」"],
  [274, "teacher.segments.8.subtitleJa", "are in danger は「あぶない めに あっている」", "are in danger は「きけんな めに あっている」"],
  // L27 s5: five lines by Haru/Riko/Haru/Riko/Birimo, subtitle has no speaker names (reads as Ms. Emma)
  [27, S(5), "「ぼく、はやく はしれるよ！」「わたし、たかく とべるよ！」「およげる？」「うん、できる！ およげるよ。」「ぼく、そらを とべるよ！ みて！」",
    "ハルくん「ぼく、はやく はしれるよ！」 リコちゃん「わたし、たかく とべるよ！」 ハルくん「およげる？」 リコちゃん「うん、できる！ およげるよ。」 ビリモ「ぼく、そらを とべるよ！ みて！」"],
  // L123 s18: voice asks "Rice, please? Or I like rice?" — subtitle never shows the two choices
  [123, S(18), "おねがい したい ときは どっち？", "おねがい したい ときは どっち？ Rice, please? それとも I like rice?"],
  // L223 s1: goal quotes today's sentences casually; school/s14/s15/s20 use あります／たのしめます
  [223, S(1), "「7がつに たなばたが あるよ。」", "「7がつに たなばたが あります。」"],
  [223, S(1), "「はなびが たのしめるよ。」", "「はなびが たのしめます。」"],
  // L356 s8 / s20: "Nice to meet you. I am Kiko." / "I like cake. Do you like cake?" worded unlike school/s15/s16
  [356, S(8), "「はじめまして。」「わたしは キコ。」「ケーキが すき。」「ケーキは すき？」", "「はじめまして。わたしは キコです。」「ケーキが すき。あなたは すき？」"],
  [356, S(20), "「はじめまして。わたしは キコ。」「ケーキが すき。ケーキは すき？」", "「はじめまして。わたしは キコです。」「ケーキが すき。あなたは すき？」"],
  // L385 s14: one "A ― B" board item split over two 「」
  [385, S(14), "「ペットを かってるよ。」「ほんとう？ どんな ペット？」", "「ペットを かってるよ。 ― ほんとう？ どんな ペット？」"],
  // L451 s19 / s20: today's sentence worded unlike school/s14/s16
  [451, S(19), "「むかし、人びとが ここに すんで いました。」", "「むかし ここに 人が すんでいました。」"],
  [451, S(20), "「いしの いえに すんでいたよ。」", "「かれらは いしの いえに すんでいました。」"],
  // L452 s20: today's sentence worded unlike school/s15
  [452, S(20), "「ともだちと サッカーを したよ。」", "「ともだちと サッカーを しました。」"],
  // L585 s6: Haru's line labelled きょうの 文 (it is a character line, and Haru's half is then shown twice)
  [585, S(6), "ハルくん「たのしく なりそう！」 きょうの 文「いっしょに りょうり？ たのしく なりそう！」", "ハルくん「いっしょに りょうり？ たのしく なりそう！」"],
  // L585 s20: board item 1 is ONE item split over two 「」; よてい。 clipped vs school/s14/s16 よていだよ。
  [585, S(20), "「いっしょに りょうりを する よてい。」「たのしく なるよ。」「まず、いちばで さかなを かう よてい。」「おひるの あと、ランタンを つくる よてい。」",
    "「いっしょに りょうりを する よていだよ。たのしく なるよ。」「まず、いちばで さかなを かう よていだよ。」「おひるの あと、ランタンを つくる よていだよ。」"],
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
