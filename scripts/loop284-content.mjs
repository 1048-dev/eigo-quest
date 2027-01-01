// ループ 284: 12 かいめの ランダム QA（24 レッスン）の なおし（声 0・字幕だけ）
//  - L87 s8・s21／L395 s8／L585 s6: 声で よむ 文の やくを たす
//  - L320／L349／L359／L966／L990／L1022／L1040: きょうの 文・れいの ことばを レッスンの ほかと おなじに
//  - L1189 s1・s18: every weekend = まいしゅうまつ（まいしゅう では ない）
// node scripts/loop284-content.mjs [--dry]   （2かい うごかしても おなじ）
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
  // L87 s8: voice appends "Roll the dice. How many? I'm happy. How are you?"; subtitle quotes only 「サイコロを ふって。」 (set by loop265 line 34)
  [87, "teacher.segments.8.subtitleJa", "さいごに「サイコロを ふって。」", "さいごに「サイコロを ふって。いくつ？」「うれしいよ。あなたは？」"],
  // L87 s21: voice appends "Roll the dice. How many?"; subtitle drops いくつ？ (set by loop266 line 44)
  [87, "teacher.segments.21.subtitleJa", "さいごに「サイコロを ふって。」", "さいごに「サイコロを ふって。いくつ？」"],
  // L320 s8: 「わたしに いちばん あう ぶ！」 vs ぶかつ everywhere else in the lesson (set by loop265 line 117)
  [320, "teacher.segments.8.subtitleJa", "「わたしに いちばん あう ぶ！」", "「わたしに いちばん あう ぶかつ！」"],
  // L320 s20: today's sentence words differ from s14/s16/CONV (set by loop266 line 146)
  [320, "teacher.segments.20.subtitleJa", "きょうの ぶん「テニスが すきだから テニスぶに はいりたい。」「わたしに ぴったりの クラブ！」", "きょうの ぶん「テニスぶに はいりたい。テニスが すきだから。」「わたしに いちばん あう ぶかつ！」"],
  // L349 s8: 「がっこうの おまつり」 vs がくえんさい everywhere else (s1/s2/s7/s14/s20/CONV/vocab) (set by loop265 line 134)
  [349, "teacher.segments.8.subtitleJa", "さいごに「がっこうの おまつりは どうだった？」", "さいごに「がくえんさいは どうだった？」"],
  // L359 s8: ならった vs まなんだ everywhere else (set by loop265 line 139)
  [359, "teacher.segments.8.subtitleJa", "さいごに「ことし なにを ならった？」", "さいごに「ことし なにを まなんだ？」"],
  // L359 s20: おぼえたよ vs まなんだ (s6/s15/CONV/RP) (set by loop266 line 162)
  [359, "teacher.segments.20.subtitleJa", "「えいごの ことばを たくさん おぼえたよ。」", "「えいごの ことばを たくさん まなんだよ。」"],
  // L395 s8: voice ends "...Tomatoes, check! Bread, check! We win!"; "We win!" never translated (ending set by loop269 line 346)
  [395, "teacher.segments.8.subtitleJa", "たとえば「たまごが いくつかと、りんごが 2こ いるね。」", "たとえば「たまごが いくつかと、りんごが 2こ いるね。」 ビリモ「トマト、よし！ パン、よし！ ぼくたちの かち！」"],
  // L1189 s1 goal: "every weekend" glossed 毎週 (every week); the lesson says まいしゅうまつ (s16, school, RP)
  [1189, "teacher.segments.1.subtitleJa", "「いまも 毎週 およいでいる？」", "「いまも まいしゅうまつ およいで いる？」"],
  // L1189 s18 Your turn: same sentence glossed まいしゅう (every week); also 本もの -> ほんもの as in s16/s21
  [1189, "teacher.segments.18.subtitleJa", "「いまも まいしゅう およいで いる？」「本ものの サンゴしょうを 見た？」", "「いまも まいしゅうまつ およいで いる？」「ほんものの サンゴしょうを 見た？」"],
  // L1040 wrap: today's sentences worded differently from s1/s6/s7/s14-16 (かんこうきゃく, なるほど instead of the lesson's 言いたい ことは わかりますが = I see your point)
  [1040, "teacher.segments.20.subtitleJa", "きょうの 文「わたしたちの ていあんは、かんこうきゃく むけの 地図を つくる ことです。みんなが 道に まよわなく なります。」「どうして かんこうきゃくに 地図が いると おもうの？ ― えきで 道に まよう 人が 多いから。」「かわりに スマホを つかえば？ ― なるほど。でも みんなが スマホを もって いる わけじゃ ない。」", "きょうの 文「わたしたちの 提案は、まちに くる 人の ための 地図を つくる ことです。みんなが みちを 見つけやすく なります。」「どうして まちに くる 人に 地図が いると おもうの？ ― 駅で まよう 人が おおいからです。」「かわりに スマホを つかえば いいのでは？ ― 言いたい ことは わかりますが、みんなが スマホを もって いる わけでは ありません。」"],
  // L1022 wrap: today's sentences worded differently from s1/s6/s14-16 and school ja
  [1022, "teacher.segments.20.subtitleJa", "きょうの 文「学校で せいふくを きた ほうが いい？」「みんなで 1つの チームに なれるから、せいふくは いいと 思う。」「いいたい ことは わかるけど、じぶんで ふくを えらぶのが すき。」", "きょうの 文「生徒は せいふくを きる べき？」「せいふくは いいと 思う。だって みんなが ひとつの チームみたいに かんじるから。」「いいたい ことは わかるよ。でも わたしは じぶんの ふくを えらぶのが すき。」"],
  // L990 wrap: "shining" = ひかって いる everywhere else (s7, s15, CONV, RP, school); only the wrap says かがやいて
  [990, "teacher.segments.20.subtitleJa", "6つの まどが ぜんぶ かがやいて いる！", "6つの まどが ぜんぶ ひかって いる！"],
  // L966 wrap: "plates push against each other" = プレートどうしが おしあう (s6, s15, school); wrap drops どうし
  [966, "teacher.segments.20.subtitleJa", "「どうして じしんは おきるの？ ― プレートが おしあう から。」", "「どうして じしんは おきるの？ ― プレートどうしが おしあう からだよ。」"],
  // L585 s6: the voice appends Haru's board line "We're going to cook together? It will be fun!" but the subtitle has only たのしく なりそう
  [585, "teacher.segments.6.subtitleJa", "ハルくん「たのしく なりそう！」", "ハルくん「たのしく なりそう！」 きょうの 文「いっしょに りょうり？ たのしく なりそう！」"],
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
