// ループ 199: QA で 見つけた ないようの なおし（2かい うごかしても おなじ）
// node scripts/loop199-content.mjs [--dry]
// つくりかた: node .tmp/build199.mjs（.tmp/qa199a・qa199b・qa199c の 案から）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  [11,322,"[\"Yes! Thank you for your kind words.\", \"はい！ やさしい ことばを ありがとう ございます。\"","[\"Yes! Thank you for being so kind to us.\", \"はい！ いつも やさしく して くれて ありがとう ございます。\""],
];

/** レッスン いがいの JSON: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** レッスン まるごと: [lesson, from, to] */
export const DEEP_OPS = [];

/** 会話（conversation.lines）に 1ぎょう いれる: [lesson, index, line] */
export const LINE_INSERTS = [];

/** ループ 198 の 差分は きれい ＋ のこり（L365 gangway・まっすぐな "" → “ ”・びっくりマーク・L765 すきま・L80 だれの おみせ） */
export const OPS_LEFTOVER = [
  [365,"tpr.0.en","Walk down the gangway.","Walk off the ship."],
  [365,"tpr.0.ja","ふねから おりる はしを あるいて。","ふねから あるいて おりて。"],
  [365,"teacher.segments.11.say","Walk down the gangway.","Walk off the ship."],
  [365,"teacher.segments.11.subtitleEn","Walk down the gangway.","Walk off the ship."],
  [365,"teacher.segments.11.subtitleJa","ふねから おりる はしを あるいて。","ふねから あるいて おりて。"],
  [365,"teacher.segments.11.slide.items.0","Walk down the gangway.","Walk off the ship."],
  [365,"teacher.segments.13.say","Walk down the gangway!","Walk off the ship!"],
  [365,"teacher.segments.13.subtitleEn","Walk down the gangway!","Walk off the ship!"],
  [365,"teacher.segments.13.subtitleJa","はしを あるいて おりて！","ふねから あるいて おりて！"],
  [365,"teacher.segments.13.slide.items.3","Walk down the gangway.","Walk off the ship."],
  [776,"teacher.segments.9.subtitleJa","\"Help!\" shouted the princess。","“Help!” shouted the princess。"],
  [779,"teacher.segments.8.subtitleJa","\"We're free!\" shouted the friends。","“We're free!” shouted the friends。"],
  [777,"teacher.segments.8.subtitleJa","Kiko said, \"I have an idea.\"","Kiko said, “I have an idea.”"],
  [778,"teacher.segments.8.subtitleJa","\"Wait… what's that sound?\" asked the knight。","“Wait… what's that sound?” asked the knight。"],
  [780,"teacher.segments.8.subtitleJa","\"Good idea,\" said Ms. Emma。","“Good idea,” said Ms. Emma。"],
  [308,"teacher.segments.8.subtitleJa","Our teacher said, \"Well done!\"","Our teacher said, “Well done!”"],
  [762,"teacher.segments.9.subtitleJa","ビックリマーク","びっくりマーク"],
  [762,"teacher.segments.20.subtitleJa","ビックリマーク","びっくりマーク"],
  [765,"teacher.segments.9.subtitleJa","と ことり。 ながい","と ことり。ながい"],
  [80,"teacher.segments.4.say","Haru comes in.","Haru comes to Birimo's shop."],
  [80,"teacher.segments.4.subtitleEn","Haru comes in.","Haru comes to Birimo's shop."],
  [80,"teacher.segments.4.subtitleJa","「Tシャツやさんへ ようこそ！","ハルくんが ビリモの おみせに きたよ。 ビリモ「Tシャツやさんへ ようこそ！"],
];

/** ランダム 25 レッスン（黒板と 声の ずれ L1041／L1042／L782／L652・L1130・L782 はいた） */
export const OPS_RANDOM = [
  [1041,"teacher.segments.15.slide.items",null,["On the one hand, people love animals."]],
  [1041,"teacher.segments.16.slide.items",null,["On the other hand, wild animals need lots of space."]],
  [1041,"teacher.segments.17.slide.items",null,["On the one hand, a dog is fun. On the other hand, a dog needs a walk every day."]],
  [1042,"teacher.segments.15.slide.items",null,["How about using reusable bags?"]],
  [782,"teacher.segments.15.slide.items",null,["I have a headache."]],
  [782,"teacher.segments.17.slide.items",null,["That's too bad.","Do you need some rest?"]],
  [1130,"teacher.segments.13.say","Pat your friend on the back!","Cheer up your friend with a pat on the back, or pat your own shoulder!"],
  [1130,"teacher.segments.13.subtitleEn","Pat your friend on the back!","Cheer up your friend with a pat on the back, or pat your own shoulder!"],
  [1130,"teacher.segments.13.subtitleJa","友だちの せなかを ぽんと たたいて！","友だちの せなかを ぽんと たたいて はげまして！"],
  [652,"teacher.segments.9.slide.items",null,["Wow","!","Where are you","↘","Can you help me","↗"]],
  [782,"phonics.tipJa","toothache（はいた）","toothache（はの いたみ）"],
];

/** あたらしい みかた: まえの レッスンの ふりかえりが ほんとうか（L1176／L1177 The Moon Fox → The Lighthouse Cat・L1042 Last time） */
export const OPS_SUB = [
  [1176,"conversation.lines.1.en","It's called The Moon Fox.","It's called The Lighthouse Cat."],
  [1176,"conversation.lines.1.ja","「月の キツネ」って いうの。","「とうだいの ネコ」って いうの。"],
  [1176,"teacher.segments.6.say","It's called The Moon Fox.","It's called The Lighthouse Cat."],
  [1176,"teacher.segments.6.subtitleEn","It's called The Moon Fox.","It's called The Lighthouse Cat."],
  [1176,"teacher.segments.6.subtitleJa","『月の キツネ』って いうの。","『とうだいの ネコ』って いうの。"],
  [1176,"teacher.segments.6.slide.items",null,["This is the story I wrote in World 37. It's called The Lighthouse Cat."]],
  [1176,"teacherScript","The Moon Fox. This is the story I wrote in World 37, in the Labyrinth of Tales. It's about a little fox who wants to touch the moon. At first, the fox is unhappy because the moon is too far away. Then she learns that the moon's light touches her softly every night.","The Lighthouse Cat. This is the story I wrote in World 37, in the Labyrinth of Tales. It's about a small cat who lives in a lighthouse. At first, the cat is unhappy because the big light goes out on a stormy night. Then she helps a little boat get home safely."],
  [1177,"teacher.segments.0.say","Riko showed us The Moon Fox.","Riko showed us The Lighthouse Cat."],
  [1177,"teacher.segments.0.subtitleEn","Riko showed us The Moon Fox.","Riko showed us The Lighthouse Cat."],
  [1177,"teacher.segments.0.subtitleJa","リコちゃんが『月の キツネ』を 見せて くれたね","リコちゃんが『とうだいの ネコ』を 見せて くれたね"],
  [1042,"teacher.segments.0.say","Amara decided to draw foxes instead.","Amara decided to visit foxes at a sanctuary instead."],
  [1042,"teacher.segments.0.subtitleEn","Amara decided to draw foxes instead.","Amara decided to visit foxes at a sanctuary instead."],
  [1042,"teacher.segments.0.subtitleJa","アマラが かわりに キツネの えを かく ことに したね。","アマラは かわりに、どうぶつを まもる しせつへ キツネに あいに いく ことに したね。"],
  [1042,"teacherScript","Amara decided to draw foxes instead.","Amara decided to visit foxes at a sanctuary instead."],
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
