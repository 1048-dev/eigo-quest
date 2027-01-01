// ループ 292: 20 かいめの ランダム QA（24 レッスン）の なおし（声 0・字幕と マイクの ownAnswer だけ）
//  - L80 s17／L114 s19／L117 s19／L615 s20: 声で よむ 文の やくを たす
//  - L39 s15: 「あなたの ばん」の マイクは じぶんの こたえ（ownAnswer・sour／spicy も OK）
//  - L103／L243／L299／L340／L743／L759／L763／L811／L817／L897／L927／L1187: ことばを レッスンの ほかと おなじに
// node scripts/loop292-content.mjs [--dry]   （2かい うごかしても おなじ）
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
const S = (n) => `teacher.segments.${n}.subtitleJa`;
export const OPS = [
  // L117 s19 wrap: Ms. Emma says "This is my treasure. It's a backpack. It's blue." (+ board "Nice!" appended) — no Japanese at all
  [117, "teacher.segments.19.subtitleJa", "みせてくれて ありがとう！ たからものと", "みせてくれて ありがとう！「これは わたしの たからもの。リュックだよ。あおいよ。」「いいね！」 たからものと"],
  // L80 s17 wrap: voice appends "What color do you like? A blue T-shirt, please. Here you are." — subtitle quoted only the middle one
  [80, "teacher.segments.17.subtitleJa", "きょうの ぶん「あおい Tシャツを ください。」", "きょうの ぶん「なにいろが すき？」「あおい Tシャツを ください。」「はい、どうぞ。」"],
  // L114 s19 wrap: spoken "It's long and green." had no Japanese
  [114, "teacher.segments.19.subtitleJa", "きょうの ぶん「なんの どうぶつ？ ― へびだ！」", "きょうの ぶん「ながくて みどり。」「なんの どうぶつ？ ― へびだ！」"],
  // L299: We can save water = みずを たいせつに できる (school, s7, s16, CONV, RP) — s8/s20 said せつやく
  [299, "teacher.segments.8.subtitleJa", "「みずを せつやく できるよ。」", "「みずを たいせつに できるよ。」"],
  [299, "teacher.segments.20.subtitleJa", "「みずを せつやく できる。」", "「みずを たいせつに できる。」"],
  // L340 s6: Trial week = たいけん ウィーク (s0, CONV, RP) — s6 said たいけん しゅうかん
  [340, "teacher.segments.6.subtitleJa", "わたし「たいけん しゅうかんは おしまい。", "わたし「たいけん ウィークは おしまい。"],
  // L103 s1: That's right! = せいかい！ (school core, vocab right, s6, s14) — s1 said あたり！
  [103, "teacher.segments.1.subtitleJa", "「あたり！」", "「せいかい！」"],
  // L243 s20: Please call me Haru. = ハルと よんでね。 (s1, s8, s14) — s20 said ハルって
  [243, "teacher.segments.20.subtitleJa", "きょうの ぶん「ハルって よんでね。」", "きょうの ぶん「ハルと よんでね。」"],
  // L39 s15: "what did YOU eat today, what taste was it?" — own answer; mic accepts only sweet/salty (It's sour. / It's spicy. -> 0.00)
  [39, "teacher.segments.15.ownAnswer", null, true],
  // L615 s20: voice ends with the 3 board sentences; the subtitle drops "Ms. Emma called." and words them unlike s14/s15/s16
  [615, "teacher.segments.20.subtitleJa",
    "きょうの 文「あなたに でんごんが あるよ。」「かいぎは 4じだって。」「でんごん ありがとう。」",
    "きょうの 文「あなたに でんごんです。」「エマせんせいから でんわが ありました。かいぎは 4じだと いっていました。」「でんごん ありがとう。」"],
  // L743 s20: today's sentences worded unlike s15/s16 (かれは…いたよ / ほんとう？ / たきで いっしょに いたの)
  [743, "teacher.segments.20.subtitleJa",
    "きょうの 文「かれは わたしと いっしょに いたよ。」「ほんとう？ ― うん。たきで いっしょに いたの。」",
    "きょうの 文「わたしと いっしょに いたもの。」「ほんとうに？ ― うん。わたしたちは いっしょに たきに いたよ。」"],
  // L759 s8 / s17: "I remembered all my lines" = おぼえて いたよ in school/s6/s16/s20/CONV/RP; only s8/s17 say おぼえられた
  [759, "teacher.segments.8.subtitleJa",
    "たとえば「しんぱい だったけど、セリフを ぜんぶ おぼえられた。」",
    "たとえば「しんぱい だったけど、セリフを ぜんぶ おぼえて いたよ。」"],
  [759, "teacher.segments.17.subtitleJa",
    "たとえば「しんぱい だったけど、セリフを ぜんぶ おぼえられた。」",
    "たとえば「しんぱい だったけど、セリフを ぜんぶ おぼえて いたよ。」"],
  // L763 s20: today's sentences worded unlike s1/s14/s15/school (うんよく / ちいさな / ふたりを dropped)
  [763, "teacher.segments.20.subtitleJa",
    "きょうの 文「うんよく、ことりが たすけて くれた。」「だれが たすけたの？ ― ことりだよ。」",
    "きょうの 文「よかった ことに、ちいさな ことりが ふたりを たすけた。」「だれが たすけたの？ ― ちいさな ことりだよ。」"],
  // L811 s1: Rainbow Bridge = にじの かけはし everywhere else (school, s6, s15, CONV, RP); only here にじの はし
  [811, "teacher.segments.1.subtitleJa", "きょうの 文「にじの はしへ ようこそ！」", "きょうの 文「にじの かけはしへ ようこそ！」"],
  // L817 s20: today's sentences worded unlike s14/s15/school (つつむのに つかう / おべんとうを いれて)
  [817, "teacher.segments.20.subtitleJa",
    "きょうの 文「ふろしきは ものを つつむのに つかう。」「ぬので できて いる。」「おべんとうを いれて はこべる。」",
    "きょうの 文「ふろしきは ものを つつむ ために つかわれるよ。」「ぬので できて いるよ。おべんとうばこを つつんで はこべるよ。」"],
  // L897 s1 / s19: today's sentences worded unlike s14/s15/school/CONV (これは…きじです / 大切な; main idea = いちばん だいじな こと in vocab)
  [897, "teacher.segments.1.subtitleJa",
    "きょうの 文「これは 木を うえる ロボットの きじです。」「いちばん 大切な ことは、ロボットが しぜんを たすけられる こと。」",
    "きょうの 文「この きじは、木を うえる ロボットに ついて です。」「いちばん だいじな ことは、ロボットが しぜんを たすけられる と いう こと。」"],
  [897, "teacher.segments.19.subtitleJa",
    "きょうの 文「これは 木を うえる ロボットの きじです。」「いちばん 大切な ことは、ロボットが しぜんを たすけられる こと。」",
    "きょうの 文「この きじは、木を うえる ロボットに ついて です。」「いちばん だいじな ことは、ロボットが しぜんを たすけられる と いう こと。」"],
  // L927 s20: today's sentences worded unlike s1/s14/s15/s16/school (ひこうきが とんだのは / 年 / だよ)
  [927, "teacher.segments.20.subtitleJa",
    "きょうの 文「はじめて ひこうきが とんだのは いつ？」「1903年だよ。 ― せいかい！」「でんわを はつめい したのは だれ？ ― アレクサンダー・グラハム・ベルだよ。1876年に。」",
    "きょうの 文「はじめての ひこうきの ひこうは いつ だった？」「1903ねんです。 ― せいかい！」「でんわを はつめい したのは だれ？ ― アレクサンダー・グラハム・ベルです。1876ねんに。」"],
  // L1187: the key sentences are glossed 2 ways. Title/school/s21/CONV/RP: 20 さいに なる ころには…なりたいな / 大学で 海の 生きものを 研究したいな /
  // たぶん せが のびて いるけど、音楽は いまも すきだと 思う. s1/s6/s7/s15 say までに, s8/s16 うみの どうぶつを べんきょう, s17 せは たかく なるけど…ずっと
  [1187, "teacher.segments.1.subtitleJa",
    "「20 さいに なる までに、3 つの ことばを 話せるように なりたい。」",
    "「20 さいに なる ころには、3 つの ことばを 話せるように なりたいな。」"],
  [1187, "teacher.segments.6.subtitleJa", "リコちゃんは 20 さいまでに なにを したい？", "リコちゃんは 20 さいに なる ころには なにを したい？"],
  [1187, "teacher.segments.7.subtitleJa",
    "「20 さいに なる までに、3 つの ことばを 話せるように なりたい。」",
    "「20 さいに なる ころには、3 つの ことばを 話せるように なりたいな。」"],
  [1187, "teacher.segments.8.subtitleJa",
    "ハルくんは 大学で うみの どうぶつを べんきょう したいんだって。",
    "ハルくんは 大学で 海の 生きものを 研究したいんだって。"],
  [1187, "teacher.segments.15.subtitleJa",
    "「20 さいに なる までに、3 つの ことばを 話せるように なりたい。」",
    "「20 さいに なる ころには、3 つの ことばを 話せるように なりたいな。」"],
  [1187, "teacher.segments.16.subtitleJa",
    "大学で うみの どうぶつを べんきょう したい。」",
    "大学で 海の 生きものを 研究したいな。」"],
  [1187, "teacher.segments.17.subtitleJa",
    "たぶん せは たかく なるけど、おんがくは ずっと すきだと 思う。」",
    "たぶん せが のびて いるけど、音楽は いまも すきだと 思う。」"],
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
