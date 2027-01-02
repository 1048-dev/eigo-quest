// ループ 348: 2 しゅうめ ランダム QA（22 レッスン）の なおし（声 0・字幕 ＋ ロールプレイ 日本語）
//  - 声が よむ 英語の 日本語（L115 swan・L72／L73 かず・L446 No）・レッスンの ことばに（L189 ほしい・L339・L552・L360・L320）・黒板 「」 ひとつに（L235／L360）
//  - ロールプレイ 日本語 じぶんたちで（L250）・ひるねを する（L172）・あう ぶかつ（L320）・ために／ことで（L570）
// node scripts/loop348-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  // L250 child option "In Japan, we clean our classroom." drops じぶんたちで (= we) used everywhere else in the lesson
  [9, 250, "\"にほんでは きょうしつを そうじするよ。\"", "\"にほんでは じぶんたちで きょうしつを そうじするよ。\""],
  // L172: Then, I take a nap. = 「それから、ひるねを する。」 in school / s8 / s16 / s20 / CONV (loop293 fixed the subtitles)
  [6, 172, "\"それから、おひるねする。\"", "\"それから、ひるねを する。\""],
  // L320: It's the best club for me! = 「わたしに いちばん あう ぶかつ！」 in school / s7 / s16 / s20 / CONV
  [11, 320, "\"わたしに いちばん いい ぶかつ！\"", "\"わたしに いちばん あう ぶかつ！\""],
  // L570: It's used for ～ing = 「～ ために つかうよ」, by ～ing = 「～ ことで」 (school / s1 / s15 / s16 / s19 / s20) — all lines of the block
  [19, 570, "\"みんなを えがおに するのに つかうよ。\"", "\"ひとを えがおに する ために つかうよ。\""],
  [19, 570, "\"みんなを えがおに！ すてき！\"", "\"ひとを えがおに！ すてき！\""],
  [19, 570, "\"にじを かくのに つかうよ。\"", "\"にじを かく ために つかうよ。\""],
  [19, 570, "\"この ハンドルを まわせば うごかせるよ。\"", "\"この ハンドルを まわす ことで うごかせるよ。\""],
  [19, 570, "\"この ボタンを おせば うごかせるよ。\"", "\"この ボタンを おす ことで うごかせるよ。\""],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */const S = (n) => `teacher.segments.${n}.subtitleJa`;
const J = S;
const C = (n) => `conversation.lines.${n}.ja`;

export const OPS = [
  // L72 wrap: voice ends with board "Twenty stickers!" — no Japanese in subtitle
  [72, "teacher.segments.18.subtitleJa", "おはなし してみてね。バイバイ！", "おはなし してみてね。バイバイ！ きょうの ぶん「シール 20まい！」"],
  // L115 goal + wrap: Emma reads "This is a swan. It's white. It can swim." with no Japanese
  [115, "teacher.segments.1.subtitleJa", "きょうの ゴール：", "きょうの ゴール：「これは はくちょう。しろいよ。およげるよ。」 "],
  [115, "teacher.segments.19.subtitleJa", "ありがとう、ガイドさん！ ", "ありがとう、ガイドさん！「これは はくちょう。しろいよ。およげるよ。」 "],
  // L189 Kiko's "I want a new bike!" glossed without ほしい (the lesson's key phrase)
  [189, "teacher.segments.6.subtitleJa", "「あたらしい じてんしゃ！あと あまい ケーキ！」", "「あたらしい じてんしゃが ほしい！ あと あまい ケーキも！」"],
  [189, "conversation.lines.1.ja", "あたらしい じてんしゃ！あと あまい ケーキ！", "あたらしい じてんしゃが ほしい！あと あまい ケーキも！"],
  // L235 wrap: one board sentence split over two 「」 and worded unlike s6/CONV
  [235, "teacher.segments.20.subtitleJa", "「おおきな こうえんが ある。」「そこで サッカーが できるよ。」「どうぶつえんは ないけど、ぼくじょうが ある。」", "「おおきな こうえんが あるよ。そこで サッカーが できる。」「どうぶつえんは ないけど、ぼくじょうが あるよ。」"],
  // L339 "I can draw well." glossed 3 ways; s8 doubled "It's fantastic!"
  [339, "teacher.segments.6.subtitleJa", "えを かくのが とくいなの。", "えが じょうずに かけるの。"],
  [339, "conversation.lines.0.ja", "えを かくのが とくいなの。", "えが じょうずに かけるの。"],
  [339, "teacher.segments.8.subtitleJa", "ほめる ときは It's fantastic! ほめる ときは It's fantastic! たとえば", "ほめる ときは It's fantastic! たとえば"],
  [339, "teacher.segments.20.subtitleJa", "「えを じょうずに かけるよ。」", "「えが じょうずに かける。」"],
  // L552 s20: two board items split over three 「」 and worded unlike school / s14 / s15 (いけません, またないと)
  [552, S(20), "「さわっては いけません。」「あついよ。」「さめるまで またないと いけないよ。」", "「さわっては いけないよ。あついから。」「さめるまで またなければ いけないよ。」"],
  // L552 s19: the appended board item "You must not touch it. It's hot." glossed only as たとえば「あついよ。」 (half, wrong label)
  [552, S(19), "たとえば「あついよ。」", "きょうの 文「さわっては いけないよ。あついから。」"],
  // L552 s1: appended "You must wait until it cools down." worded unlike school / s7 / s15 / RP
  [552, S(1), "「さめるまで またなきゃ だめ。」", "「さめるまで またなければ いけないよ。」"],
  // L552 s17: mic target "You must not touch it. It's hot." worded unlike school / s14 / CONV
  [552, S(17), "「さわっちゃ だめ。あついよ。」", "「さわっては いけないよ。あついから。」"],
  // L360 s19: ONE board item split over two 「」 and worded unlike school / s14
  [360, S(19), "「ぼくは ハル。」「いまは えいごが はなせるよ。」", "「ぼくは ハルです。いまは えいごが はなせます。」"],
  // L360 s20: appended line is Birimo's (s7 / CONV), worded unlike s15 / school 「らいねんも また あおう！」
  [360, S(20), "さいごに「また らいねん！」「まいにち えいごを はなそう！」", "さいごに ビリモ「らいねんも また あおう！ まいにち えいごを はなそうね！」"],
  // L320 s8: example reverses today's sentence unlike school / s6 / s14 / s20 / CONV
  [320, S(8), "「テニスが すきだから、テニスぶに はいりたい。」", "「テニスぶに はいりたい。テニスが すきだから。」"],
  // L446 s1: appended "Yes, I am! No, I'm not." (ONE board item) glossed only as the No half
  [446, S(1), "たとえば「ううん、ちがうよ。」", "たとえば「うん、そうだよ！ ／ ううん、ちがうよ。」"],
  // L73 s18: voice appends "Thirteen balls." with no Japanese in the subtitle
  [73, S(18), "おはなし してみてね。またね！", "おはなし してみてね。またね！ きょうの ぶん「ボールは 13こ。」"],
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
