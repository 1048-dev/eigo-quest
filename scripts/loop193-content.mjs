// ループ 193: QA で 見つけた ないようの なおし（2かい うごかしても おなじ）
// node scripts/loop193-content.mjs [--dry]
// つくりかた: node .tmp/build193.mjs（.tmp/qa193a・qa193b・qa193c の 案から）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to]（B: L20・L47・L227・L740 ほか） */
export const RP_OPS = [
  [1,20,"[\"Yes, I do.\", \"うん、すき。\", \"Great! Have an apple!\"","[\"Yes, I do. I like apples.\", \"うん、すき。りんごが すき。\", \"Great! Have an apple!\""],
  [1,20,"[\"No, I don't.\", \"ううん、すきじゃない。\", \"OK! Have a sandwich!\"","[\"No, I don't. I like sandwiches.\", \"ううん、すきじゃない。サンドイッチが すき。\", \"OK! Have a sandwich!\""],
  [2,47,"[\"It's in the box, too!\", \"それも はこの なか！\"","[\"It's in the box!\", \"はこの なか！\""],
  [25,740,"\"Almost! I'm a big, tall clock! You get a point!\", \"おしい！ ぼくは おおきくて せの たかい とけい だよ！ きみに 1てん！\"","\"Almost! I'm a big, tall clock! Half a point for you!\", \"おしい！ ぼくは おおきくて せの たかい とけい だよ！ きみに 0.5てん！\""],
  [8,227,"T(\"What is your hero like?\", \"きみの ヒーローは どんな ひと？\"","T(\"What is your hero like? Use he or she!\", \"きみの ヒーローは どんな ひと？ he か she で いってね！\""],
];

/** レッスン いがいの JSON: [file, from（1か所だけ）, to]（C: ちからだめし ステージ 2 の 書く もんだい） */
export const FILE_OPS = [
  ["content/yearly/stage-2.json","\"keywords\": [\"like\", \"because\", \"day\", \"saturday\", \"sunday\", \"friday\"]","\"keywords\": [\"like\", \"because\", \"day\", \"monday\", \"tuesday\", \"wednesday\", \"thursday\", \"friday\", \"saturday\", \"sunday\"]"],
];

/** レッスン まるごと: [lesson, from, to] */
export const DEEP_OPS = [];

/** 会話（conversation.lines）に 1ぎょう いれる: [lesson, index, line] */
export const LINE_INSERTS = [];

/** ループ 192 の 差分は きれい ＋「あなたの ばん」の 黒板が 先生の「You could say／For example」と ちがう（黒板だけ） */
export const OPS_LEFTOVER = [
  [1001,"teacher.segments.16.slide.items",null,["I have a reservation under the name Captain Pancake!"]],
  [1042,"teacher.segments.17.slide.items",null,["I suggest that we turn off the lights when we leave the room."]],
  [1043,"teacher.segments.17.slide.items",null,["I see your point, but I think a hamster is a better pet."]],
  [1044,"teacher.segments.17.slide.items",null,["The graph shows that we read more books this month."]],
  [1047,"teacher.segments.17.slide.items",null,["Dear Mayor, I suggest that we plant more trees in the park."]],
  [1048,"teacher.segments.17.slide.items",null,["First, I'd like to say that reading is fun."]],
  [1049,"teacher.segments.17.slide.items",null,["On the one hand, I'm tired. On the other hand, I'm happy."]],
  [1088,"teacher.segments.17.slide.items",null,["I was as busy as a bee today!"]],
  [1165,"teacher.segments.16.slide.items",null,["We all agree that recess is fun."]],
  [817,"teacher.segments.17.slide.items",null,["A pencil is used for writing!"]],
  [842,"teacher.segments.17.slide.items",null,["I think rabbits are great pets because they're gentle."]],
  [849,"teacher.segments.17.slide.items",null,["I partly agree. Winter is fun, but it's too cold."]],
  [850,"teacher.segments.17.slide.items",null,["I disagree because fall is my favorite season."]],
  [862,"teacher.segments.17.slide.items",null,["It's just my opinion, but I think yellow is the best color."]],
  [871,"teacher.segments.17.slide.items",null,["Cars fly and robots dance here!"]],
  [872,"teacher.segments.17.slide.items",null,["This is a robot that waters the flowers."]],
  [874,"teacher.segments.17.slide.items",null,["It's a building which makes energy from the wind."]],
  [875,"teacher.segments.17.slide.items",null,["This is a park that has a big slide."]],
  [876,"teacher.segments.17.slide.items",null,["He's a person who bakes bread."]],
  [877,"teacher.segments.17.slide.items",null,["Teachers are people who help us learn."]],
  [878,"teacher.segments.17.slide.items",null,["I fell off my bike many times, but I didn't give up."]],
  [879,"teacher.segments.17.slide.items",null,["I'm a person who gets up early and makes bread."]],
  [880,"teacher.segments.17.slide.items",null,["I want to be a robot doctor because I like machines."]],
  [894,"teacher.segments.17.slide.items",null,["If we ride bikes, the city will be quieter."]],
  [897,"teacher.segments.16.slide.items",null,["This article is about a bus that drives itself!"]],
  [900,"teacher.segments.17.slide.items",null,["The future is something that we build with kind ideas."]],
  [911,"teacher.segments.16.slide.items",null,["She was born in a big city."]],
  [988,"teacher.segments.17.slide.items",null,["I promise to remember our family meeting place."]],
  [697,"teacher.segments.17.slide.items",null,["I've been to the zoo!"]],
  [700,"teacher.segments.17.slide.items",null,["Have you ever seen a panda?","Have you ever made a cake?"]],
  [748,"teacher.segments.17.slide.items",null,["One night, my sock disappeared!"]],
  [788,"teacher.segments.17.slide.items",null,["Sleeping is good for your body!"]],
];

/** ランダム 25 レッスン ＋ L361・L644・L1128・L227・L20 */
export const OPS_RANDOM = [
  [644,"teacher.segments.7.say","and the cat was waiting there","and a cat was waiting there"],
  [644,"teacher.segments.7.subtitleEn","and the cat was waiting there","and a cat was waiting there"],
  [644,"teacher.segments.7.slide.items",null,["Can you tell me more?","The door was very small, and a cat was waiting there.","And then?","He opened it very slowly. But that's all for today!"]],
  [644,"conversation.lines.4.en","and the cat was waiting there","and a cat was waiting there"],
  [1128,"teacher.segments.7.say","can all find friends. More reasons","can all find friends more easily. More reasons"],
  [1128,"teacher.segments.7.subtitleEn","can all find friends. More reasons","can all find friends more easily. More reasons"],
  [361,"teacher.segments.6.subtitleJa","わあ！ ビリモが あたらしい ちずを もってる。","わあ！ ビリモに あたらしい ちずが ふえたね。"],
  [361,"conversation.lines.1.ja","わあ！ビリモが あたらしい ちずを もってる。","わあ！ビリモに あたらしい ちずが ふえたね。"],
  [915,"teacher.segments.14.slide.items",null,["She was born in a small village.","She became a scientist."]],
  [915,"teacher.segments.17.slide.items",null,["He became a baker.","He is famous for his melon bread!"]],
  [915,"teacher.segments.19.slide.items",null,["She is famous for finding a comet."]],
  [777,"teacher.segments.16.slide.items",null,["Narrator: One day, a cat found a magic shoe!"]],
  [740,"teacher.segments.17.slide.items",null,["I'm round.","I have a handle."]],
  [1170,"teacher.segments.16.slide.items",null,["What's your hope for the future?","I hope every town has clean water."]],
];

/** あたらしい みかた: 図書館／ちからだめしの クイズ（レッスンの なおしは なし） */
export const OPS_SUB = [];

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
