// ループ 285: 13 かいめの ランダム QA（24 レッスン）の なおし（声 0・字幕だけ）
//  - L165 s20／L175 s20／L462 s1／L506 s1／L508 s1・s8: 声で よむ 文の やくを たす
//  - L175／L421／L807／L851／L1001／L1028／L1090／L1115: きょうの 文・れいの ことばを レッスンの ほかと おなじに
// node scripts/loop285-content.mjs [--dry]   （2かい うごかしても おなじ）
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
const J = (s) => `teacher.segments.${s}.subtitleJa`;
export const OPS = [
  // L165 s20 wrap: voice appends "Go straight. Turn right. Here it is!" (board item 2) but the subtitle skipped it
  [165, "teacher.segments.20.subtitleJa", "「わたしたちの がっこうへ ようこそ！」「ここが", "「わたしたちの がっこうへ ようこそ！」「まっすぐ いって。みぎに まがって。ここだよ！」「ここが"],
  // L175 s8: today's sentences worded differently from the rest of the lesson (ちいさな ねこ / それから)
  [175, "teacher.segments.8.subtitleJa", "たとえば「むかしむかし…」「わたしは こねこ。」「まず、こうえんに いく。」「つぎに、おにごっこを する。」", "たとえば「むかし むかし…」「わたしは ちいさな ねこ。」「まず、こうえんに いく。」「それから、おにごっこを する。」"],
  // L175 s20 wrap: same wording fix + the appended "The end. Thank you for listening." board sentence
  [175, "teacher.segments.20.subtitleJa", "「わたしは こねこ。」「まず、こうえんに いく。」「つぎに、おにごっこを する。」", "「わたしは ちいさな ねこ。」「まず、こうえんに いく。」「それから、おにごっこを する。」「おしまい。きいてくれて ありがとう。」"],
  // words differ from the rest of the SAME lesson (today's sentence / たとえば endings)
  [421, J(8), "「くさが うごいて いる。」", "「くさが ゆれて いる。」"],
  [807, J(8), "「こどもは なんじかん ねむると いい？」「9から 12じかん。」", "「こどもは なんじかん ねると いい？」「9じかんから 12じかん。」"],
  [807, J(20), "「こどもは なんじかん ねる ほうが いい？」「9から 12じかん。」", "「こどもは なんじかん ねると いい？」「9じかんから 12じかん。」"],
  [851, J(20), "「キコちゃんは どう 思う？」", "「キコは どう おもう？」"],
  [1001, J(18), "「なんぱく しますか？", "「なんぱく されますか？"],
  [1001, J(19), "「ハルの なまえで よやく して います。」「なんぱく しますか？", "「ハルの なまえで よやくして います。」「なんぱく されますか？"],
  [1028, J(1), "「それは やさしく ないよ。」「だいじょうぶ？」「いっしょに いるよ。」「すぐ 先生に いおう。」", "「やめて。それは やさしく ないよ。」「だいじょうぶ？ そばに いるからね。」「すぐに 先生に しらせよう。」"],
  [1028, J(20), "「それは やさしくないよ。」「だいじょうぶ？」「そばに いるよ。」「すぐに 先生に いおう。」", "「やめて。それは やさしく ないよ。」「だいじょうぶ？ そばに いるからね。」「すぐに 先生に しらせよう。」"],
  [1090, J(1), "「文しょうに なにを つかったの？", "「きみの 文には なにを つかったの？"],
  [1090, J(1), "「きみの 文しょう、ぞくっと したよ！", "「きみの 文で ぞくっと したよ！"],
  [1090, J(19), "「文しょうに なにを つかったの？", "「きみの 文には なにを つかったの？"],
  [1090, J(19), "「きみの 文しょう、ぞくっと したよ！", "「きみの 文で ぞくっと したよ！"],
  [1115, J(17), "「きょうの わたしの 気もちは、くもり ときどき はれ。」", "「きょうの わたしの 気持ちは、くもり ときどき はれです。」"],
  // English the voice reads with no Japanese in the subtitle
  [508, J(8), "たとえば「From me と かく だけで いいよ。」", "たとえば「ううん、かかなくて いいよ。From me と かく だけで いいよ。」"],
  [462, J(1), "I thought it was a ghost! It was just a sheet. think", "I thought it was a ghost!（おばけだと おもった！） It was just a sheet.（ただの シーツ だった。） think"],
  [506, J(1), "What are you going to eat tonight? I'm going to eat curry and rice。", "What are you going to eat tonight?（こんや なにを たべる よてい？） I'm going to eat curry and rice.（カレーライスを たべる よていだよ。）"],
  [508, J(1), "Dear future me, I will keep studying English。それから ねがいを ひとつ。I hope you are happy。", "Dear future me, I will keep studying English.（みらいの わたしへ。わたしは えいごの べんきょうを つづけます。） それから ねがいを ひとつ。I hope you are happy.（あなたが しあわせだと いいな。）"],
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
