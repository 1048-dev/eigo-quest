// ループ 350: 2 しゅうめ ランダム QA（22 レッスン）の なおし（声 0・字幕 ＋ ロールプレイ 日本語）
//  - 声が よむ 英語の 日本語（L589／L534／L462／L559／L448／L145／L64）・L9 s21 エマの ことばに そろえる・L128 きみの ばん
//  - ことばを レッスンと おなじに（L559 ごめん／いいよ・L448 ていねい・L296 じぶんの ふくろ・L192 かばんに つめて・L354 s6 はなす ひと）
//  - ロールプレイ 日本語 1ねんは どうだった？／さいこう！（L354）
// node scripts/loop350-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [

  // L354 role-play: lesson (s7/s15/s20/CONV, loop280) says 1ねんは どうだった？ ― さいこう！
  [12, 354, "\"ことしは どうだった？\"", "\"1ねんは どうだった？\""],
  [12, 354, "\"すごく よかった！ ほんを 50さつ よんだの！\"", "\"さいこう！ ほんを 50さつ よんだの！\""],
  [12, 354, "[\"It was great!\", \"すごく よかった！\"", "[\"It was great!\", \"さいこう！\""],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */const S = (n) => `teacher.segments.${n}.subtitleJa`;
const J = S;
const C = (n) => `conversation.lines.${n}.ja`;

export const OPS = [
  // L9 s21: spoken Japanese says ハルくんと いっしょに 10まで かぞえてね, subtitle said a different sentence
  [9, "teacher.segments.21.subtitleJa", "このあと ハルくんと おはなし してみてね。", "このあと ハルくんと いっしょに 10まで かぞえてね。"],
  // L128 s10: Your turn is きみの ばん everywhere else in this lesson (school, s8, s16, RP)
  [128, "teacher.segments.10.subtitleJa", "あなたの ばん！", "きみの ばん！"],
  // L462 s17: Your-turn example read aloud with no Japanese
  [462, "teacher.segments.17.subtitleJa", "It was just a hat.", "It was just a hat.（ねこだと おもったら、ただの ぼうし だった！）"],
  // L534 s1: goal sentence read aloud with no Japanese
  [534, "teacher.segments.1.subtitleJa", "My bag is heavier than Riko's bag.", "My bag is heavier than Riko's bag.（ぼくの かばんは リコの かばんより おもい。）"],
  // L534 s8: lesson sentence read aloud with no Japanese (and a Japanese 。 after English)
  [534, "teacher.segments.8.subtitleJa", "but my bag is bigger。", "but my bag is bigger.（リコの かばんの ほうが カラフルだけど、ぼくの かばんの ほうが おおきい。）"],
  // L589 s1: three goal sentences read aloud with no Japanese
  [589, "teacher.segments.1.subtitleJa", "Why don't we sing together? That's a great idea! How about a dance at the end?", "Why don't we sing together?（いっしょに うたわない？） That's a great idea!（それは いい かんがえだね！） How about a dance at the end?（さいごに おどるのは どう？）"],
  // L589 s8: the two answers read aloud with no Japanese
  [589, "teacher.segments.8.subtitleJa", "That's a great idea! や Maybe later。", "That's a great idea!（それは いい かんがえだね！） や Maybe later.（また こんどね。）"],
  // L64 s19: spoken "Let's do it together. Hands together, Namaste!" had no Japanese
  [64, S(19), "（インドの あいさつ）。ハイタッチ！", "（インドの あいさつ）。いっしょに やろう。てを あわせて、ナマステ！ ハイタッチ！"],
  // L145 s17: the two spoken Your-turn examples had no Japanese
  [145, S(17), "Do you have ～? と きいてみよう。", "Do you have ～? と きいてみよう。 たとえば「あおい えんぴつ もってる？」「きいろの マーカー もってる？」"],
  // L192: Pack your bag = かばんに つめて (tpr card + spoken Japanese); subtitles said かばんに いれて
  [192, S(11), "かばんに いれて。かえる じかん！", "かばんに つめて。かえる じかん！"],
  [192, S(12), "かばんに いれて！", "かばんに つめて！"],
  [192, S(17), "B「かばんに いれて。」", "B「かばんに つめて。」"],
  // L296 s20: 「マイバッグ」 differs from じぶんの ふくろ used everywhere else in the lesson (loop266 line 136 owns it)
  [296, S(20), "「マイバッグを つかえる。」", "「じぶんの ふくろを つかえる。」"],
  // L354 s6: four alternating Kiko/Haru lines without speaker names
  [354, S(6), "「ハル、どこへ いきたい？」「ブラジルに いきたい。」「どうして ブラジルに いきたいの？」「サッカーが すきだから！」", "「ハル、どこへ いきたい？」 ハルくん「ブラジルに いきたい。」 キコちゃん「どうして ブラジルに いきたいの？」 ハルくん「サッカーが すきだから！」"],
  // L448 s1: spoken example sentence had no Japanese
  [448, S(1), "In my picture, Birimo is eating a sandwich. そして", "In my picture, Birimo is eating a sandwich.（わたしの えでは、ビリモが サンドイッチを たべています。） そして"],
  // L448 s8/s19: today's sentences worded unlike s6/s14-s16/school (たべています・すわっています・そらに にじが あります)
  [448, S(8), "「わたしの えでは、ビリモが サンドイッチを たべているよ。」「かれは ひまわりの したに すわっているよ。」「そらには にじが あるよ。」", "「わたしの えでは、ビリモが サンドイッチを たべています。」「かれは ひまわりの したに すわっています。」「そらに にじが あります。」"],
  [448, S(19), "サンドイッチを たべているよ。」", "サンドイッチを たべています。」"],
  // L559 s1: goal English had no Japanese; board "Sorry. You're right. Let's play again." glossed unlike s7/s16
  [559, S(1), "Let's check the rules。fair", "Let's check the rules（それは ずるいよ！ ルールを たしかめよう）。fair"],
  [559, S(1), "たとえば「きみの いう とおりだね。」「もう いちど あそぼう。」", "たとえば「ごめん。きみの いう とおり。もう いちど やろう。」"],
  // L559 s8: board "It's OK. It's just a game." glossed as only half, unlike s7
  [559, S(8), "たとえば「ただの ゲームだよ。」", "たとえば「いいよ。ただの ゲーム だもん。」"],
  // L559 s19: spoken answer line had no Japanese
  [559, S(19), "Let's have fun! やさしい", "Let's have fun!（いいよ。ただの ゲーム だもん。たのしもう！） やさしい"],
  // L559 s20: voice ends with the three board sentences; subtitle quoted none
  [559, S(20), "フェアに あそぼう。またね！", "フェアに あそぼう。またね！ きょうの 文「それは ずるいよ！ ルールを たしかめよう。」「ごめん。きみの いう とおり。もう いちど やろう。」「いいよ。ただの ゲーム だもん。」"],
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
