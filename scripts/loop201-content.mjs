// ループ 201: QA で 見つけた ないようの なおし（2かい うごかしても おなじ）
// node scripts/loop201-content.mjs [--dry]
// つくりかた: node .tmp/build201.mjs（.tmp/qa201a・qa201b・qa201c の 案から）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  [14,403,"[\"Not yet! Mix it well!\", \"まだ！ よく まぜて！\"","[\"Don't stop! Keep mixing!\", \"とめないで！ まぜつづけて！\""],
];

/** レッスン いがいの JSON: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** レッスン まるごと: [lesson, from, to] */
export const DEEP_OPS = [];

/** 会話（conversation.lines）に 1ぎょう いれる: [lesson, index, line] */
export const LINE_INSERTS = [];

/** ループ 200 の 差分は きれい ＋ のこり: くりかえしの 黒板が 先生の 1文と ちがう 17 レッスン ＋ Your turn の 黒板 L1063／L1067 */
export const OPS_LEFTOVER = [
  [40,"teacher.segments.11.slide.items",null,["What do you want?"]],
  [207,"teacher.segments.14.slide.items",null,["My favorite subject is art."]],
  [464,"teacher.segments.16.slide.items",null,["Yes, I was."]],
  [477,"teacher.segments.14.slide.items",null,["Yesterday, Kiko went to the park."]],
  [477,"teacher.segments.15.slide.items",null,["The wind blew hard."]],
  [478,"teacher.segments.14.slide.items",null,["Last Sunday, I went to the library."]],
  [525,"teacher.segments.14.slide.items",null,["The owl flies quietly."]],
  [587,"teacher.segments.15.slide.items",null,["We don't have to buy new cloth."]],
  [633,"teacher.segments.15.slide.items",null,["A famous writer did."]],
  [889,"teacher.segments.15.slide.items",null,["Is that answer right?"]],
  [898,"teacher.segments.14.slide.items",null,["My invention is a pencil that checks spelling."]],
  [928,"teacher.segments.14.slide.items",null,["My hero is my grandma.","She was born in nineteen fifty."]],
  [928,"teacher.segments.15.slide.items",null,["I respect her because she is always kind."]],
  [1040,"teacher.segments.14.slide.items",null,["Our proposal is to make a map for visitors."]],
  [1040,"teacher.segments.15.slide.items",null,["It will help people find their way."]],
  [1043,"teacher.segments.16.slide.items",null,["I think so, too. For example, a monkey needs tall trees."]],
  [1047,"teacher.segments.15.slide.items",null,["Just sign it, The Children's Council."]],
  [1063,"teacher.segments.14.slide.items",null,["This article is about marine snow."]],
  [1063,"teacher.segments.15.slide.items",null,["It says that tiny bits of food fall like snow."]],
  [1063,"teacher.segments.17.slide.items",null,["This book is about a brave cat.","It says that friends help each other."]],
  [1067,"teacher.segments.14.slide.items",null,["First, the deep sea is dark."]],
  [1067,"teacher.segments.15.slide.items",null,["Second, it is cold.","Finally, the pressure is strong."]],
  [1067,"teacher.segments.17.slide.items",null,["First, I wake up.","Second, I eat breakfast.","Finally, I brush my teeth."]],
  [1078,"teacher.segments.16.slide.items",null,["In conclusion, they are small but very important."]],
  [1106,"teacher.segments.14.slide.items",null,["Why did the king change his mind?"]],
];

/** ランダム 25 レッスン（くりかえしの 黒板 L1032／L1106・L754 キコ・L418 I washes・L427・L252・L347・L451・ロールプレイ L403） */
export const OPS_RANDOM = [
  [1032,"teacher.segments.15.slide.items",null,["Who is responsible for feeding the cat?"]],
  [1032,"teacher.segments.16.slide.items",null,["I think so, but an adult should come, too."]],
  [1106,"teacher.segments.14.slide.items",null,["Why did the king change his mind?"]],
  [1106,"teacher.segments.15.slide.items",null,["Because the song made him feel peaceful."]],
  [1032,"teacher.segments.7.slide.items",null,["Should children walk the dog every day?","I think so, but an adult should come, too. The roads can be busy."]],
  [1106,"teacher.segments.8.slide.items",null,["He was just tired.","I see your point, but he stopped everyone from singing!"]],
  [754,"teacher.segments.7.slide.items",null,["I'm not good at dancing, but I'm good at roaring. Here I go! ROAR!"]],
  [754,"teacher.segments.6.slide.items",null,["Next, please.","Hi! I'm good at singing. Can I try?"]],
  [418,"teacher.segments.18.say","B, I washes the strawberries.","B, I washed the strawberries."],
  [418,"teacher.segments.18.subtitleEn","B, I washes the strawberries.","B, I washed the strawberries."],
  [418,"teacher.segments.18.subtitleJa","B「I washes the strawberries.」","B「I washed the strawberries.」"],
  [418,"teacher.segments.18.slide.items",null,["Wash the strawberries.","I washed the strawberries."]],
  [427,"teacher.segments.6.slide.items",null,["Where is the rabbit?","Shh! The rabbit is behind the rock.","Now it's running! It's in front of the rock!"]],
  [427,"teacher.segments.17.slide.items",null,["My bear is behind the sofa.","in front of ～","next to ～"]],
  [427,"teacher.segments.20.slide.items",null,["The rabbit is behind the rock.","in front of ～","next to ～","running"]],
  [252,"teacher.segments.18.slide.items",null,["I want to see the pyramids.","Why do you want to go to Egypt?","What do you want to eat?"]],
  [252,"teacher.segments.19.slide.items",null,["Why do you want to go to Egypt?"]],
  [347,"teacher.segments.18.slide.items",null,["What did you see?","I saw a giant panda.","I will see a giant panda tomorrow."]],
  [451,"teacher.segments.7.slide.items",null,["How long ago?","Maybe a thousand years ago. They lived in stone houses.","The people danced and smiled!"]],
];

/** あたらしい みかた: クイズの こたえと 先生の こたえあわせが あうか（ほんとうの まちがい 0・黒板 L37／L970／L238・Answer の 題 8） */
export const OPS_SUB = [
  [37,"teacher.segments.16.slide.items",null,["I want juice.","I want juice, please."]],
  [970,"teacher.segments.19.slide.items",null,["False! Stay away from tall shelves.","score"]],
  [238,"teacher.segments.19.slide.items",null,["It's 600 yen."]],
  [871,"teacher.segments.19.slide.title","Quiz","Answer"],
  [872,"teacher.segments.19.slide.title","Quiz","Answer"],
  [873,"teacher.segments.19.slide.title","Quiz","Answer"],
  [874,"teacher.segments.19.slide.title","Quiz","Answer"],
  [875,"teacher.segments.19.slide.title","Quiz","Answer"],
  [877,"teacher.segments.19.slide.title","Quiz","Answer"],
  [879,"teacher.segments.19.slide.title","Quiz","Answer"],
  [880,"teacher.segments.19.slide.title","Quiz","Answer"],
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
