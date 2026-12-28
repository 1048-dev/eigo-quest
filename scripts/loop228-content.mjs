// ループ 228: QA（ランダム 50 レッスン）で 見つけた なおし
//  - 黒板に キャラの 文 ぜんぶ・先生は みじかく いう → 声が つぎの 人の あとに もう いちど 読む（ループ 227 と おなじ 形）
//  - 「Your turn」の マイクが 黒板の 文を まつ → じぶんの 文が「もういちど」に なる（黒板を わくに）
//  - L1058 s14 こたえ だけ いう くりかえし・L1077 s11 フォニックスの じゅん・L1042 の まがった 引用符
//  レッスン: L55・L194・L415・L427・L498・L619・L637・L768・L786・L863・L901・L1011・L1016・L1042・L1051・L1058・L1077・L1098・L1111
// node scripts/loop228-content.mjs [--dry]   （2かい うごかしても おなじ）
// あてた あとは npm run tts:generate -- --reserve 20000 → loop24-voice-audit → .tmp/miss211.ts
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
  [55,"teacher.segments.15.slide.items",null,["Let's go to the ～ by ～."]],
  [415,"teacher.segments.17.slide.items",null,["My lunch box has ～."]],
  [427,"teacher.segments.17.slide.items",null,["My ～ is behind the ～."]],
  [637,"teacher.segments.17.slide.items",null,["What's ～ like?","She's ～ and ～."]],
  [498,"teacher.segments.17.slide.items",null,["I think ～ will ～."]],
  [194,"teacher.segments.17.slide.items",null,["My favorite subject is ～.","It's ～."]],
  [1016,"teacher.segments.7.slide.items",null,["We only write our room number. That's enough.","We look forward to hearing from you.","Ding! The bus leaves at seven fifteen."]],
  [1016,"teacher.segments.6.slide.items",null,["How should we start?","Dear Front Desk, I'm writing to ask about the airport bus.","Could you tell me what time the bus leaves?"]],
  [1111,"teacher.segments.6.slide.items",null,["Hello! Who are you?","Who are you? ― I'm Puff, a little cloud."]],
  [1111,"teacher.segments.7.say","Riko feels excited, but a little nervous.","Riko says, Honestly? I'm excited, but a little nervous, because everything here is new."],
  [1111,"teacher.segments.7.subtitleEn","Riko feels excited, but a little nervous.","Riko says, Honestly? I'm excited, but a little nervous, because everything here is new."],
  [1111,"teacher.segments.7.subtitleJa","リコちゃんは わくわく して いるけど、ちょっと きんちょうも して いるの。","リコちゃん「しょうじきに いうと？ わくわく してるけど、ちょっと きんちょう してる。ここは ぜんぶ はじめてだから。」"],
  [1058,"teacher.segments.14.say",null,"Where did you find that? I found it in a book called Lights of the Deep."],
  [1058,"teacher.segments.14.subtitleEn",null,"Where did you find that? I found it in a book called Lights of the Deep."],
  [1058,"teacher.segments.14.subtitleJa",null,"「それ、どこで 見つけたの？ ― 『しんかいの ひかり』という 本で 見つけたよ。」"],
  [1058,"teacher.segments.7.slide.items",null,["Do they stay up there? ― No. According to the book, they go back down during the day.","According to my tummy, it's time for us to eat, too!"]],
  [1077,"teacher.segments.6.slide.items",null,["There's a plastic bag at the bottom of the trench!","How did it get all the way down there?"]],
  [1077,"teacher.segments.8.slide.items",null,["But the deep sea is so far away. What can kids do?","What can kids do? ― We can use less plastic and bring our own bottles."]],
  [1042,"teacher.segments.7.slide.items",null,["I partly agree, but sometimes I forget mine.","Why don't we put a bottle sticker on the door to remind us?"]],
  [1042,"teacher.segments.8.slide.items",null,["How about using reusable bags, too?","That's a good idea, because they last a long time."]],
  [1042,"teacher.segments.18.slide.items",null,["I suggest that we bring our own bottles.","Priya counted thirty-one plastic bottles."]],
  [863,"teacher.segments.6.slide.items",null,["There's a giant cake under the lighthouse!","Is that true? Where did you read that?","I read it on a note at the harbor."]],
  [863,"teacher.segments.7.slide.items",null,["Let's check it together. Look! The note says lake, not cake.","Oh no! A cake is better, because I can eat it!"]],
  [901,"teacher.segments.6.slide.items",null,["Wow, this hallway is so long!","Listen! Tick, tock. Something is coming. Who are you?"]],
  [901,"teacher.segments.7.slide.items",null,["I'm Old Tock, the keeper of the corridor.","Welcome to the Corridor of Time!"]],
  [1011,"teacher.segments.6.slide.items",null,["Let's take a picture together!","Stay with me, everyone.","Excuse me. Could you take our picture?"]],
  [1098,"teacher.segments.6.slide.items",null,["Just then, she heard a voice behind her.","Whoa! Whose voice was it?"]],
  [1098,"teacher.segments.8.slide.items",null,["Wait, what happened next? ― You'll have to wait and see!","That little pause makes us lean in!"]],
  [1051,"teacher.segments.6.slide.items",null,["Look through the porthole! The water is getting darker and darker.","So there's no sunlight at all down here?","This is the place where light never reaches."]],
  [619,"teacher.segments.7.slide.items",null,["While I was talking on the phone, the pancake burned.","The smoke is going out the window."]],
  [768,"teacher.segments.7.slide.items",null,["Which word is important? YOUR is important.","So whose cake did you eat?","I ate MY cake! But… I ate the LAST cookie, too."]],
  [1077,"teacher.segments.11.slide.items",null,["evidence","zoology","200 meters","If you take notes, you can remember more"]],
  [786,"teacher.segments.17.slide.items",null,["Once a week.","Every day."]],
  [1042,"teacher.segments.12.slide.items.1",null,"Shake your head and say, No straw, thank you!"],
  [1042,"teacher.segments.13.slide.items.3",null,"Shake your head and say, No straw, thank you!"],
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
