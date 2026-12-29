// ループ 232: QA（ランダム 50 レッスン ＋ ループ 231 の のこり 13）で 見つけた なおし（ほぼ 黒板だけ・L220 は say も）
//  - 黒板に キャラの 文 ぜんぶ・先生は みじかく いう → 声が つぎの 人の あとに もう いちど 読む（ループ 227〜230 と おなじ 形）
//  - 「Your turn」の マイクが 黒板の れいぶんを まつ・わくの きれはしを 読む → 黒板を わくに
//  レッスン: L139・L220・L224・L297・L390・L407・L430・L447・L496・L533・L571・L675・L678・L690・L718・L742・L746・L820・L826・L853・L900・L907・L946・L1015・L1023・L1040・L1045・L1067・L1071・L1073・L1090・L1165・L1167・L1179
// node scripts/loop232-content.mjs [--dry]   （2かい うごかしても おなじ）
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
  [220,"teacher.segments.17.say","I'd like... How much is it?","I'd like... please. How much is it?"],
  [220,"teacher.segments.17.subtitleEn","I'd like... How much is it?","I'd like... please. How much is it?"],
  [220,"teacher.segments.17.subtitleJa","I'd like… How much is it?","I'd like… please. How much is it?"],
  [220,"teacher.segments.8.say","I'd like... How much is it?","I'd like... please. How much is it?"],
  [220,"teacher.segments.8.subtitleEn","I'd like... How much is it?","I'd like... please. How much is it?"],
  [220,"teacher.segments.8.subtitleJa","I'd like. How much is it?","I'd like ～, please. How much is it?"],
  [430,"teacher.segments.7.slide.items",null,["My turn! The ducks are swimming in the pond. A frog is hiding behind a rock.","My report is short. Birimo is eating a cookie. The end!","Birimo! That's not an animal!"]],
  [533,"teacher.segments.7.slide.items",null,["And look at the tent. In picture B, it's untidy. There are shoes everywhere!","That's unusual! Who left their shoes there?","Maybe it was you, Birimo!"]],
  [297,"teacher.segments.7.slide.items",null,["Question two. Where is this chocolate from?","It's from Ghana!","In Japan, people do this. What is it?"]],
  [447,"teacher.segments.17.slide.items",null,["He's wearing ～.","She's holding ～."]],
  [496,"teacher.segments.17.slide.items",null,["Someday I will ～.","I will be ～."]],
  [139,"teacher.segments.17.slide.items",null,["It's morning in ～.","It's night in ～."]],
  [224,"teacher.segments.17.slide.items",null,["It's ～ and ～."]],
  [407,"teacher.segments.17.slide.items",null,["No, thank you.","Yes, please."]],
  [533,"teacher.segments.8.slide.items",null,["In picture A, ～.","I found a difference! ― Where?"]],
  [571,"teacher.segments.8.slide.items",null,["There's ～.","I can hear ～.","What's that sound?"]],
  [496,"teacher.segments.8.slide.items",null,["I will go.","I will be ～."]],
  [390,"teacher.segments.8.slide.items",null,["～ loves ～.","～ always ～.","～ doesn't ～.","Thank you!"]],
  [533,"teacher.segments.17.slide.items",null,["picture A","picture B"]],
  [675,"teacher.segments.7.slide.items.2","My turn! ",""],
  [718,"teacher.segments.7.slide.items.1","Great! ",""],
  [826,"teacher.segments.6.slide.items.1","I'm playing Leo! ",""],
  [853,"teacher.segments.7.slide.items.0","I'm playing Gale! ",""],
  [900,"teacher.segments.6.slide.items.0"," It's working perfectly!",""],
  [907,"teacher.segments.6.slide.items.1","It says many people worked on them. ",""],
  [946,"teacher.segments.7.slide.items.3"," Even the lizards stayed in the shade.",""],
  [1015,"teacher.segments.6.slide.items.0","I'm playing Skye! Every trip is a story! ",""],
  [1045,"teacher.segments.6.slide.items.0",null,"Wow, forty chairs!"],
  [1045,"teacher.segments.6.slide.items.2"," Should we put them in rows?",""],
  [1067,"teacher.segments.7.slide.items.1"," I'm playing a lanternfish with my lights on!",""],
  [1090,"teacher.segments.6.slide.items.0","Welcome to the Story Lab! ",""],
  [1090,"teacher.segments.6.slide.items.1","Sure. ",""],
  [1167,"teacher.segments.7.slide.items.0","I'm writing an essay, too. ",""],
  [746,"teacher.segments.17.slide.items",null,["It must be ～."]],
  [820,"teacher.segments.17.slide.items",null,["This is ～.","You can ～."]],
  [1179,"teacher.segments.17.slide.items",null,["My advice is to ～."]],
  [690,"teacher.segments.18.slide.items",null,["We found out that ～!"]],
  [742,"teacher.segments.17.slide.items",null,["Was it ～?"]],
  [1040,"teacher.segments.17.slide.items",null,["Our proposal is to ～.","It will help ～."]],
  [678,"teacher.segments.17.slide.items",null,["～ are grown in ～."]],
  [1023,"teacher.segments.17.slide.items",null,["I think we should ～ because ～."]],
  [900,"teacher.segments.17.slide.items",null,["The future is something that we ～."]],
  [1040,"teacher.segments.16.slide.items.0","Why not use a phone instead? ― ",""],
  [1071,"teacher.segments.15.slide.items.0","Why is it so dark here? ― ",""],
  [1071,"teacher.segments.16.slide.items.0"," ― Yes, thank you!",""],
  [1073,"teacher.segments.16.slide.items.0"," ― They're as big as dinner plates, about 27 centimeters.",""],
  [1073,"teacher.segments.17.slide.items.0"," ― Females are bigger.",""],
  [1165,"teacher.segments.6.slide.items.0"," ― Yes. No food should go to waste.",""],
  [1165,"teacher.segments.6.slide.items.1","I know! ",""],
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
