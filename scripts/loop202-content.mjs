// ループ 202: QA で 見つけた ないようの なおし（2かい うごかしても おなじ）
// node scripts/loop202-content.mjs [--dry]
// つくりかた: node .tmp/build202.mjs（.tmp/qa202a・qa202b・qa202c の 案から）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  [20,585,"After we make lanterns, what are we going to do?","After lunch, what are we going to do?"],
  [20,585,"ランタンを つくった あとは なにを するの？","おひるの あとは なにを するの？"],
  [29,842,"Because they sleep quietly next to me.","Because they sleep quietly next to you."],
  [29,842,"わたしの となりで しずかに ねるから。","そばで しずかに ねるから。"],
  [22,647,"Lulu was cold, so he made a fire.","Lulu was cold, so Ember made a fire."],
  [22,647,"ルルが さむかった。だから、ひを おこしたの。","ルルが さむかった。だから、エンバーが ひを おこしたの。"],
];

/** レッスン いがいの JSON: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** レッスン まるごと: [lesson, from, to] */
export const DEEP_OPS = [];

/** 会話（conversation.lines）に 1ぎょう いれる: [lesson, index, line] */
export const LINE_INSERTS = [];

/** ループ 201 の 差分（ないようは きれい・src の Your turn は phonics と しつもんを のぞいた） */
export const OPS_LEFTOVER = [];

/** ランダム 25 レッスン（L585 ロールプレイの しつもん・L585／L565 字幕） */
export const OPS_RANDOM = [
  [585,"teacher.segments.7.subtitleJa","レモン いりの さかなスープ。おひるの あとは ランタンを つくるよ。","わたし「レモン いりの さかなスープ。おひるの あとは ランタンを つくるよ。」 "],
  [565,"teacher.segments.19.subtitleJa","こたえは A、Any questions? Is it heavy? は","こたえは A、Any questions?「Is it heavy?」は"],
];

/** あたらしい みかた: なまえの ある 人の かれ／かのじょ・家族・ペットが くいちがわないか（L717 妹・L842 ねこ・L647・L363・L1087） */
export const OPS_SUB = [
  [717,"conversation.lines.0.speaker","Haru","Riko"],
  [717,"conversation.lines.2.speaker","Haru","Riko"],
  [717,"conversation.lines.2.ja","かうよ。ほしが だいすきなんだ。","かうね。ほしが だいすきなの。"],
  [717,"conversation.lines.3.speaker","Riko","Haru"],
  [717,"conversation.lines.3.ja",null,"ぼくは おじいちゃんと おばあちゃんに くもクッキーを かう。あまい ものが だいすきなんだ。"],
  [717,"teacher.segments.6.say","Haru says, I want","Riko says, I want"],
  [717,"teacher.segments.6.say","Haru says, Good idea","Riko says, Good idea"],
  [717,"teacher.segments.6.subtitleEn","Haru says, I want","Riko says, I want"],
  [717,"teacher.segments.6.subtitleEn","Haru says, Good idea","Riko says, Good idea"],
  [717,"teacher.segments.6.subtitleJa","ハルくん「かぞくに","リコちゃん「かぞくに"],
  [717,"teacher.segments.6.subtitleJa","ハルくん「いいね。これを いもうとに かうよ。ほしが だいすきなんだ。」","リコちゃん「いいね。これを いもうとに かうね。ほしが だいすきなの。」"],
  [717,"teacher.segments.7.say","Riko says, I'll buy","Haru says, I'll buy"],
  [717,"teacher.segments.7.subtitleEn","Riko says, I'll buy","Haru says, I'll buy"],
  [717,"teacher.segments.7.subtitleJa","リコちゃん「わたしは","ハルくん「ぼくは"],
  [842,"conversation.lines.5.en","next to me.","next to you."],
  [842,"conversation.lines.5.ja",null,"そばで しずかに ねて くれるから。"],
  [842,"teacher.segments.7.say","sleep quietly next to me.","sleep quietly next to you."],
  [842,"teacher.segments.7.subtitleEn","sleep quietly next to me.","sleep quietly next to you."],
  [842,"teacher.segments.7.slide.items.2","next to me.","next to you."],
  [842,"teacher.segments.7.subtitleJa","わたしの となりで しずかに","そばで しずかに"],
  [363,"school.grammar","She loves ～.","Riko loves ～."],
  [1087,"conversation.aiTask.goalJa","「Oren was cold.」","「The girl was scared.」"],
];

/** [lesson, path, from, to]  from が null なら まるごと かえる */
export const OPS = [...OPS_LEFTOVER, ...OPS_RANDOM, ...OPS_SUB];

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
    JSON.parse(r.s);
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
  for (const [n, from, to] of DEEP_OPS) {
    if (to.includes(from)) throw new Error(`L${n}: to に from が ある`);
    const { file, lesson } = lessonOf(n);
    let hits = 0;
    const walk = (o) => {
      for (const k of Object.keys(o)) {
        const v = o[k];
        if (typeof v === "string" && v.includes(from)) { o[k] = v.split(from).join(to); hits++; }
        else if (v && typeof v === "object") walk(v);
      }
    };
    walk(lesson);
    if (!hits) {
      if (JSON.stringify(lesson).includes(to)) continue;
      throw new Error(`L${n}: "${from}" が ない`);
    }
    file.changed = true;
    changed += hits;
    console.log(`L${n} ${from} ×${hits}`);
  }
  for (const [n, index, line] of LINE_INSERTS) {
    const { file, lesson } = lessonOf(n);
    const lines = lesson.conversation?.lines;
    if (!lines) throw new Error(`L${n}: conversation.lines が ない`);
    if (lines.some((l) => l.en === line.en)) continue;
    lines.splice(index, 0, { ...line });
    file.changed = true;
    changed++;
    console.log(`L${n} conversation.lines +${index}`);
  }
  for (const [n, path, from, to] of OPS) {
    const { file, lesson } = lessonOf(n);
    const keys = path.split(".");
    let parent = lesson;
    for (const k of keys.slice(0, -1)) parent = parent?.[k];
    const last = keys.at(-1);
    const cur = parent?.[last];
    if (cur === undefined) throw new Error(`L${n} ${path}: not found`);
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
