// ループ 325: 2 しゅうめ ランダム QA（22 レッスン）の なおし（声 0・字幕 ＋ ロールプレイ 日本語）
//  - L19／L33／L528 s17: 声の 英語の 日本語 ぬけ・L26 s5 話す 人・L1031／L1053 s7 きょうの 文 → 話す 人
//  - L288／L869／L1031／L1053／L855: きょうの 文を レッスンの ほかと おなじに・L855 s16 1つの「」に
//  - ロールプレイ 日本語（L26／L33／L855／L869／L1031）
// node scripts/loop325-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  // L26: key phrase This is for you. = これ、どうぞ (school / s6 / s12 / CONV) — both lines of the block
  [1, 26, "\"これ、きみに あげる。\"", "\"これ、どうぞ。\""],
  [1, 26, "\"キコに あげる！\"", "\"キコ、これ どうぞ！\""],
  // L33: That's nice! = いいね！ (school / s6 / s14 / CONV / 3rd That's nice! line in the same block)
  [2, 33, "[\"That's nice!\", \"すてきだね！\"", "[\"That's nice!\", \"いいね！\""],
  [2, 33, "\"わあ！ すてきだね！\"", "\"わあ！ いいね！\""],
  // L855: テーマ vs the lesson's ぎだい (whole block: both chair lines)
  [29, 855, "\"きょうの テーマは えんそくです。みなさんは どう おもいますか？\"", "\"きょうの ぎだいは えんそくです。みなさんは どう おもいますか？\""],
  [29, 855, "\"みなさん、こんにちは！ きょうの テーマは えんそくです。", "\"みなさん、こんにちは！ きょうの ぎだいは えんそくです。"],
  // L869: So you mean we SHOULD visit ... — ja lost "should"
  [29, 869, "\"つまり、としょしつを さいしょに たずねるって こと？\"", "\"つまり、さいしょに としょしつに いった ほうが いいって こと？\""],
  // L1031: should = するべき (lesson + other RP lines); しなければ ならない = must
  [35, 1031, "\"しなければ ならない こと だよ。たとえば、いえの おてつだい。\"", "\"するべき こと だよ。たとえば、いえの おてつだい。\""],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */const S = (n) => `teacher.segments.${n}.subtitleJa`;
const J = S;
const C = (n) => `conversation.lines.${n}.ja`;

export const OPS = [
  // L19 s17: voice "もらった ひとは Thank you. だね" had no Japanese
  [19, "teacher.segments.17.subtitleJa", "こたえは「はい、どうぞ（Here you are.）」。せいかい！", "こたえは「はい、どうぞ（Here you are.）」。もらった ひとは「ありがとう（Thank you.）」だね。せいかい！"],
  // L26 s5: intro line and speaker names missing (Kiko/Haru dialogue read as one voice)
  [26, "teacher.segments.5.subtitleJa", "「みて！ ほしと ハート。」「いいね！」「これ、ハルに どうぞ。」「ぼくに？ ありがとう！」「どういたしまして！」", "キコちゃんが カードを つくって いるよ。 キコちゃん「みて！ ほしと ハート。」 ハルくん「いいね！」 キコちゃん「これ、ハルに どうぞ。」 ハルくん「ぼくに？ ありがとう！」 キコちゃん「どういたしまして！」"],
  // L33 s17: voice "I like swimming. と いえるね" had no Japanese
  [33, "teacher.segments.17.subtitleJa", "こたえは「およぐこと（swimming）」。いいね！", "こたえは「およぐこと（swimming）」。I like swimming.（およぐのが すき）と いえるね。いいね！"],
  // L288 s1/s19: today's sentence ending casual while school/s1 quote/s14 are polite
  [288, "teacher.segments.1.subtitleJa", "きょうの ぶん「きれいだよ。」", "きょうの ぶん「こうえんが おすすめです。きれいです。」"],
  [288, "teacher.segments.19.subtitleJa", "きょうの ぶん「きれいだよ。」「はくぶつかんも おすすめ。」", "きょうの ぶん「こうえんが おすすめです。きれいです。」「はくぶつかんも おすすめです。」"],
  // L528 s17: voice appends both board lines, subtitle glossed only the first
  [528, "teacher.segments.17.subtitleJa", "たとえば「わたしも そう おもう。」", "たとえば「わたしも そう おもう。」「わたしは そう おもわない。」"],
  // L855 s16: two-speaker "Q ― A" board split over two 「」 with no ―
  [855, "teacher.segments.16.subtitleJa", "「キコの いけんを きこう。」「かがくかんの", "「キコの いけんを きこう。 ― かがくかんの"],
  // L855 s20: today's sentence worded like s14-16 / school (も added "too"; casual vs polite)
  [855, "teacher.segments.20.subtitleJa", "きょうの 文「きょうの ぎだいは えんそく。どう 思う？」「すいぞくかんに 行きたいな。うみの いきものが 大すきだから。」「キコの いけんも きこう。 ― かがくかんの ほうが いいと 思う。」", "きょうの 文「きょうの ぎだいは えんそくです。どう おもいますか？」「うみの いきものが だいすきだから、すいぞくかんに いきたい。」「キコの いけんを きこう。 ― かがくかんの ほうが いいと おもう。」"],
  // L869 s1/s20: today's sentence worded like s14-16
  [869, "teacher.segments.1.subtitleJa", "きょうの 文「いいたい ことは わかるけど、ちがう かんがえが あるんだ。」「つまり、さきに としょしつへ 行った ほうが いいって こと？ ― うん、そうだよ。」「あんない して くれて ありがとう、ペルせんちょう！」", "きょうの 文「いいたい ことは わかるけど、わたしには べつの かんがえが あるよ。」「つまり、さいしょに としょしつに いった ほうが いいって こと？ ― うん、そのとおり。」「あんないして くれて ありがとう、ペル船長！」"],
  [869, "teacher.segments.20.subtitleJa", "きょうの 文「いいたい ことは わかるけど、ちがう かんがえが あるんだ。」「つまり、さきに としょしつへ 行った ほうが いいって こと？ ― うん、そうだよ。」「あんない して くれて ありがとう、ペルせんちょう！」", "きょうの 文「いいたい ことは わかるけど、わたしには べつの かんがえが あるよ。」「つまり、さいしょに としょしつに いった ほうが いいって こと？ ― うん、そのとおり。」「あんないして くれて ありがとう、ペル船長！」"],
  // L1031 s7: Riko's board line labelled きょうの 文
  [1031, "teacher.segments.7.subtitleJa", " きょうの 文「わたしは、あんぜんで いる けんり。", " リコちゃん「わたしは、あんぜんで いる けんり。"],
  // L1031 s19: today's sentence worded like s14 / s1 / s20
  [1031, "teacher.segments.19.subtitleJa", "きょうの 文「子どもには まなぶ けんりと あそぶ けんりが ある。」", "きょうの 文「子どもには まなんだり あそんだり する けんりが ある。」"],
  // L1053 s7: Kiko's board line labelled きょうの 文; 1,000 written せん only here
  [1053, "teacher.segments.7.subtitleJa", "わたし「せん メートルより", "わたし「1,000 メートルより"],
  [1053, "teacher.segments.7.subtitleJa", " きょうの 文「わたしたちは 3,800", " キコちゃん「わたしたちは 3,800"],
  // L1053 s19/s20: the lesson's key phrase 「くらい りゆうは」 dropped
  [1053, "teacher.segments.19.subtitleJa", "くらいのは、日の ひかりが ここまで とどかない から。", "くらい りゆうは、日の ひかりが こんなに ふかくまで とどかない から。"],
  [1053, "teacher.segments.20.subtitleJa", "きょうの 文「くらいのは、日の ひかりが この ふかさまで とどかないから。」", "きょうの 文「くらい りゆうは、日の ひかりが こんなに ふかくまで とどかない から だよ。」"],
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
