// ループ 235: QA（ランダム 50 レッスン ＋ ループ 234 の のこり）で 見つけた なおし（ぜんぶ 黒板／ロールプレイの まがった 引用符だけ・say は かえない）
//  - 「Your turn」の マイクが 黒板の れいぶんを まつ・わくの きれはしを 読む → 黒板を わくに
//  - キャラの 文を 2 回・おなじ 文を 2 回・ほめた あとに こたえ／べつの 文・クイズの こたえを 先に 読む → 黒板を へらす
//  レッスン: L14・L149・L173・L269・L332・L333・L354・L355・L378・L436・L507・L523・L549・L567・L652・L668・L757・L770・L791・L872・L893・L915・L966・L1010・L1031・L1037・L1049・L1058・L1138・L1140・L1166・L1185・L1191
// node scripts/loop235-content.mjs [--dry]   （2かい うごかしても おなじ）
// あてた あとは npm run tts:generate -- --reserve 20000 → loop24-voice-audit → .tmp/miss211.ts
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  [34,1013,"“The seventh floor, please.”","The seventh floor, please."],
  [34,1013,"“The seventh floor. Thank you!”","The seventh floor. Thank you!"],
  [34,1013,"“Thank you! You're very kind.”","Thank you! You're very kind."],
  [34,1005,"“Great job with your hotel English!”","Great job with your hotel English!"],
  [35,1049,"“Deep Sea City!”","Deep Sea City!"],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */
export const OPS = [
  [14,"teacher.segments.15.slide.items",null,["That's OK."]],
  [378,"teacher.segments.17.slide.items",null,["He uses ～.","She fixes ～."]],
  [355,"teacher.segments.17.slide.items",null,["She likes ～.","He likes ～.","because ～"]],
  [354,"teacher.segments.8.slide.items",null,["Where do you want to go?","Why?"]],
  [436,"teacher.segments.8.slide.items",null,["In the picture, ～ is ～ing.","I think ～."]],
  [507,"teacher.segments.8.slide.items",null,["How about you?","Why don't we ～?","We'll have fun."]],
  [567,"teacher.segments.8.slide.items",null,["Should is a good idea.","Have to is a must."]],
  [332,"teacher.segments.6.slide.items",null,["Kiko, who is he?","This is Haru. He is my friend.","And who is she?","She is Riko. She is very kind."]],
  [333,"teacher.segments.7.slide.items",null,["Is he your brother?","Yes, he is. He is tall, right?"]],
  [269,"teacher.segments.19.slide.items",null,["You can see famous paintings."]],
  [149,"teacher.segments.18.slide.items",null,["Do you have your homework?","I have a pencil and a ruler."]],
  [523,"teacher.segments.19.slide.items",null,["Walk quietly."]],
  [549,"teacher.segments.19.slide.items",null,["Let's try again!"]],
  [173,"teacher.segments.18.slide.items",null,["Mix the eggs?","Cook it?"]],
  [173,"teacher.segments.19.slide.items",null,["Cook it!"]],
  [1140,"teacher.segments.17.slide.items",null,["I learned to ～."]],
  [1138,"teacher.segments.17.slide.items",null,["～ Pass it on!"]],
  [1058,"teacher.segments.15.slide.items",null,["According to this book, ～."]],
  [1166,"teacher.segments.17.slide.items",null,["I agree with ～, because ～."]],
  [915,"teacher.segments.17.slide.items",null,["He became ～.","He is famous for ～!"]],
  [893,"teacher.segments.17.slide.items",null,["My future home will have ～ that ～."]],
  [1037,"teacher.segments.17.slide.items",null,["How about ～?"]],
  [668,"teacher.segments.17.slide.items",null,["The result was surprising! ～"]],
  [1037,"teacher.segments.15.slide.items",null,["What should we put on the map?"]],
  [1037,"teacher.segments.16.slide.items",null,["Let's put the library and the park on it."]],
  [1191,"teacher.segments.15.slide.items",null,["Thank you for reading with me."]],
  [1185,"teacher.segments.17.slide.items",null,["Please read this passage aloud. ― OK."]],
  [1185,"teacher.segments.19.slide.items",null,["I was nervous, but I kept going."]],
  [1010,"teacher.segments.16.slide.items",null,["Thank you for helping me. That's very kind of you."]],
  [652,"teacher.segments.7.slide.items",null,["Wow! The stone is glowing!","Lord Grim said it! He wanted the stone.","Who asked, \"Can I be your friend?\"","Ember did."]],
  [1031,"teacher.segments.8.slide.items",null,["What do you mean by ～?"]],
  [872,"teacher.segments.8.slide.items",null,["A robot that ～."]],
  [757,"teacher.segments.17.slide.items",null,["It's exciting. I'm excited!"]],
  [966,"teacher.segments.17.slide.items",null,["During the shaking, I stay away from ～."]],
  [791,"teacher.segments.8.slide.items",null,["I've lived here","for ten years"]],
  [770,"conversation.lines.5.en","said, “Friend… friend…” They're","said, Friend… friend… They're"],
  [1010,"tpr.0.en","“Thank you!”","Thank you!"],
  [1010,"teacher.segments.11.say","“Thank you!”","Thank you!"],
  [1010,"teacher.segments.11.subtitleEn","“Thank you!”","Thank you!"],
  [1010,"teacher.segments.11.slide.items.0","“Thank you!”","Thank you!"],
  [1010,"teacher.segments.13.slide.items.0","“Thank you!”","Thank you!"],
  [1049,"conversation.lines.6.en","“Deep Sea City!”","Deep Sea City!"],
  [1049,"teacher.segments.8.slide.items.2","“Deep Sea City!”","Deep Sea City!"],
  [1191,"tpr.3.en","“Thank you!”","Thank you!"],
  [1191,"teacher.segments.13.say","“Thank you!”","Thank you!"],
  [1191,"teacher.segments.13.subtitleEn","“Thank you!”","Thank you!"],
  [1191,"teacher.segments.13.slide.items.3","“Thank you!”","Thank you!"],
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
