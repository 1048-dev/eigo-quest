// ループ 352: 3 しゅうめ ランダム QA（22 レッスン）の なおし（声 0・字幕 ＋ ロールプレイ 日本語）
//  - 声が よむ 英語の 日本語（L694 s8・L468 s1／s17・L561 s1・L1184 s18 キコちゃん「ええと」）
//  - 黒板 1 文を 1 つの 「」に（L1080 s1）
//  - ことばを レッスンと おなじに（L108 s20 ぶた？・L468 s19・L1080 s19・L916 s1／s20 ねん／こうえん）
//  - ロールプレイ 日本語（L108 だれでしょう？・L394 おちゃ・L762 ふしぎな おと）
// node scripts/loop352-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  // L108: Guess who! = だれでしょう？ everywhere in the lesson (s0, s6, s8, s14, school, CONV)
  [4, 108, "ガー ガー！ だれだ？", "ガー ガー！ だれでしょう？"],
  // L394: tea = おちゃ everywhere in the lesson (school, s7, s8, s15, CONV); RP block said こうちゃ (fix both lines)
  [14, 394, "こうちゃを 1ぱい ください。", "おちゃを 1ぱい ください。"],
  [14, 394, "あつい こうちゃ！", "あつい おちゃ！"],
  // L762: "strange sound" = ふしぎな おと in school/s1/s15/s20; role-play says へんな おと (both lines of the block)
  [26, 762, "へんな おとが きこえた。", "ふしぎな おとが きこえた。"],
  [26, 762, "へんな おと！ ほんとに", "ふしぎな おと！ ほんとに"],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */const S = (n) => `teacher.segments.${n}.subtitleJa`;
const J = S;
const C = (n) => `conversation.lines.${n}.ja`;

export const OPS = [
  // L108 s20: today's sentence worded unlike s8/s15/school (「ぶた？ ― ちがうよ。」); owner: loop267 L33
  [108, "teacher.segments.20.subtitleJa", "きょうの ぶん「ぶた なの？ ― ちがうよ。」", "きょうの ぶん「ぶた？ ― ちがうよ。」"],
  // L694 s8: the voice reads Ms. Emma's board line "Good job asking. And always check the board, too." at the end; no Japanese
  [694, "teacher.segments.8.subtitleJa", "あるいてね。はしらないで！", "あるいてね。はしらないで！ さいごに「よく きけたわね。それから いつも あんないばんも たしかめてね。」"],
  // L1184 s18: appended board is Kiko's line (from s7/CONV), not today's sentence; also drops ええと (Let me see)
  [1184, S(18), "きょうの 文「春が すき。", "たとえば キコちゃん「ええと。春が すき。"],
  // L1080 s1: one board sentence split over two 「」
  [1080, S(1), "「きいて くれて ありがとう。」「しつもんは ありますか？」", "「きいて くれて ありがとう。しつもんは ありますか？」"],
  // L1080 s19: same answer worded differently from s7/s18/CONV
  [1080, S(19), "わからない。かがくしゃも まだ しらべて いるところ。", "わからないな。科学者たちも まだ 調べて いる ところ。"],
  // L468 s1: goal sentences read aloud with no Japanese
  [468, S(1), "Finally, the king smiled. かわった", "Finally, the king smiled.（さいごに、王さまは にっこり わらいました。） かわった"],
  [468, S(1), "He wasn't lonely anymore. Finally", "He wasn't lonely anymore.（王さまは もう さびしく ありませんでした。） Finally"],
  // L468 s17: spoken example ending with no Japanese
  [468, S(17), "Finally, the dog found its friend. The end! ", "Finally, the dog found its friend. The end!（さいごに、いぬは ともだちを みつけました。おしまい！） "],
  // L468 s19: answer sentence worded unlike s15/school/CONV
  [468, S(19), "「王さまは もう さびしく なかった。」", "「王さまは もう さびしく ありませんでした。」"],
  // L561 s1: goal sentence read aloud with no Japanese
  [561, S(1), "The telephone helps people talk。", "The telephone helps people talk.（でんわは ひとが はなすのを たすける。）"],
  // L916 s1/s20: 年/公園 in kanji while every other line of the lesson writes ねん/こうえん
  [916, S(1), "「まず、1900年に", "「まず、1900ねんに"],
  [916, S(1), "「つぎに、1920年に", "「つぎに、1920ねんに"],
  [916, S(20), "「まず、1900年に", "「まず、1900ねんに"],
  [916, S(20), "「つぎに、1920年に", "「つぎに、1920ねんに"],
  [916, S(20), "「そのあと、1950年に", "「そのあと、1950ねんに"],
  [916, S(20), "「さいごに、1985年に あたらしい 公園が", "「さいごに、1985ねんに あたらしい こうえんが"],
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
