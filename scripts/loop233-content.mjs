// ループ 233: QA（ランダム 50 レッスン ＋ ループ 232 の のこり）で 見つけた なおし（ほぼ 黒板だけ・L48／L437／L1132 は say も）
//  - 黒板に キャラの 文 ぜんぶ・先生は みじかく いう → 声が つぎの 人の あとに もう いちど 読む（ループ 227〜230 と おなじ 形）
//  - 「Your turn」の マイクが 黒板の れいぶんを まつ・わくの きれはしを 読む → 黒板を わくに
//  レッスン: L48・L94・L345・L375・L419・L437・L538・L563・L653・L832・L835・L943・L956・L970・L975・L1055・L1059・L1073・L1132・L1145・L1152・L1179
// node scripts/loop233-content.mjs [--dry]   （2かい うごかしても おなじ）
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
  [48,"teacher.segments.15.say","under か by で ばしょを","It's under か It's by で ばしょを"],
  [94,"teacher.segments.18.slide.items",null,["Y","X"]],
  [94,"teacher.segments.19.slide.items",null,["It's a Y!"]],
  [345,"teacher.segments.8.slide.items",null,["Morning","After school","Night"]],
  [375,"teacher.segments.18.slide.items",null,["get","gets"]],
  [419,"teacher.segments.8.slide.items",null,["80 yen each","400 yen","That's too expensive."]],
  [437,"teacher.segments.17.say","there's a window!","there's a window! On the right, there's a door!"],
  [437,"teacher.segments.17.subtitleEn","there's a window!","there's a window! On the right, there's a door!"],
  [437,"teacher.segments.17.subtitleJa","there's a window！","there's a window！（ひだりには まどが ある！） On the right, there's a door！"],
  [538,"teacher.segments.7.slide.items.0",null,"You can see colorful birds here. It's quieter in the morning."],
  [538,"teacher.segments.8.slide.items",null,["the biggest rock","the most beautiful place","You can ～."]],
  [538,"teacher.segments.16.slide.items.0",null,"This is the most ～ place."],
  [563,"teacher.segments.8.slide.items",null,["You can start it by ～ing.","You can stop it by ～ing."]],
  [975,"teacher.segments.17.slide.items",null,["If there's ～, we will ～."]],
  [970,"teacher.segments.17.slide.items",null,["You should ～."]],
  [943,"teacher.segments.17.slide.items",null,["There are ～ in my room."]],
  [1055,"teacher.segments.16.slide.items",null,["One amazing fact is that ～."]],
  [1059,"teacher.segments.16.slide.items",null,["I don't think it's reliable, because ～."]],
  [832,"teacher.segments.17.slide.items",null,["I can ～ in English."]],
  [653,"teacher.segments.17.slide.items",null,["I found it!"]],
  [835,"teacher.segments.17.slide.items",null,["The ～ was so much fun!"]],
  [835,"teacher.segments.16.slide.items",null,["Mateo's piñata game was so much fun!"]],
  [1055,"teacher.segments.15.slide.items",null,["I read it on a sign in the aquarium hall."]],
  [1145,"teacher.segments.8.slide.items.1",null,"The Lantern of Knowing lit up!"],
  [1152,"teacher.segments.6.slide.items",null,["Which side are you on, Haru?","We're the yes team.","We believe that schools should have gardens."]],
  [1152,"teacher.segments.7.slide.items",null,["I'm playing the toughest no team in history!","Be tough on ideas, but kind to people.","We believe that"]],
  [1132,"teacher.segments.17.say","Ask me a deep question.","Ask me a deep question, like, Why were you nervous?"],
  [1132,"teacher.segments.17.subtitleEn","Ask me a deep question.","Ask me a deep question, like, Why were you nervous?"],
  [1132,"teacher.segments.17.subtitleJa","ふかい 質問を してみて。","ふかい 質問を してみて。たとえば「どうして ドキドキしたの？」"],
  [1132,"teacher.segments.17.slide.items",null,["Why ～?"]],
  [1145,"teacher.segments.6.slide.items",null,["Blue pins for water, green pins for food and yellow pins for learning.","Look, this bread has a face!"]],
  [1132,"teacher.segments.6.slide.items",null,["My hands were shaking before I played my flute.","How did you feel at that moment?"]],
  [1132,"teacher.segments.7.slide.items",null,["Ooh, follow-up question! Why did you decide to try again?","Because my friends believed in me."]],
  [835,"teacher.segments.7.slide.items",null,["Mateo's piñata game was so much fun!","I loved Aino's dance. Look! The bridge is shining blue now.","And indigo, too!"]],
  [832,"teacher.segments.7.slide.items",null,["I can tell stories in English.","I can order three desserts! Cake, pudding, and ice cream, please!"]],
  [956,"teacher.segments.8.slide.items.0",null,"The villagers dug and dug, and cool water came up!"],
  [1073,"teacher.segments.6.slide.items.0",null,"Does anyone want to ask something?"],
  [1179,"teacher.segments.6.slide.items",null,["Look! There are new children in the forest!","Let's write advice cards for them."]],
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
