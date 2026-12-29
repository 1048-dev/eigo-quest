// ループ 234: QA（ランダム 50 レッスン ＋ ループ 232／233 の のこり）で 見つけた なおし（ほぼ 黒板だけ・L37／L550／L1031 は say も）
//  - 「Your turn」の マイクが 黒板の れいぶんを まつ・わくの きれはしを 読む → 黒板を わくに
//  - キャラの 文を つぎの 人の あとに もう いちど・おなじ 文を 2 回・ほめた あとに べつの 文 → 黒板を へらす
//  レッスン: L37・L57・L135・L203・L204・L412・L419・L521・L529・L550・L644・L654・L704・L718・L742・L755・L757・L767・L870・L872・L924・L936・L942・L952・L954・L1013・L1031・L1035・L1069・L1106・L1111
// node scripts/loop234-content.mjs [--dry]   （2かい うごかしても おなじ）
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
  [57,"teacher.segments.15.slide.items",null,["I want ～.","goldfish","watermelon"]],
  [37,"teacher.segments.15.say","さいごの please を","I want... の さいごに please を"],
  [37,"teacher.segments.15.subtitleEn","sandwich, tea. please","sandwich, tea. I want... please"],
  [204,"teacher.segments.17.slide.items",null,["He works at ～.","She can ～."]],
  [521,"teacher.segments.17.slide.items",null,["My bag is as big as a ～."]],
  [521,"teacher.segments.7.slide.items",null,["Look at this tooth. It's as long as a banana!","Was it as tall as a giraffe?","I'll be as careful as a scientist!"]],
  [203,"teacher.segments.8.slide.items",null,["I work","he works","she works"]],
  [412,"teacher.segments.8.slide.items",null,["In Japan, many people","I usually have toast."]],
  [529,"teacher.segments.8.slide.items",null,["I like it better","because","Bigger, cuter, softer."]],
  [550,"teacher.segments.7.say","Then give four steps.","Then give four steps. First, Next, Then, Finally."],
  [550,"teacher.segments.7.subtitleEn","Then give four steps.","Then give four steps. First, Next, Then, Finally."],
  [550,"teacher.segments.7.subtitleJa","それから 4つの ステップ。","それから 4つの ステップ（First、Next、Then、Finally）。"],
  [550,"teacher.segments.7.slide.items",null,["Today, I'll show you how to make ～.","First, Next, Then, Finally.","Thank you for watching!"]],
  [529,"teacher.segments.19.slide.items",null,["Because it's softer."]],
  [550,"teacher.segments.18.slide.items",null,["First, Next, Then, Finally."]],
  [135,"teacher.segments.18.slide.items",null,["I like Mondays!"]],
  [419,"teacher.segments.19.slide.items",null,["four hundred yen"]],
  [755,"teacher.segments.17.slide.items",null,["～ plays the knight."]],
  [870,"teacher.segments.17.slide.items",null,["I think ～, because ～."]],
  [942,"teacher.segments.17.slide.items",null,["The ～ is located in the ～ part of the park."]],
  [954,"teacher.segments.16.slide.items",null,["I use water when I ～."]],
  [1031,"teacher.segments.17.say","Choose one and say because.","Choose one. Say, The right to, and give a reason with because."],
  [1031,"teacher.segments.17.subtitleEn","Choose one and say because.","Choose one. Say, The right to, and give a reason with because."],
  [1031,"teacher.segments.17.subtitleJa","ひとつ えらんで、because で りゆうも いってね。","ひとつ えらんで、The right to の あとに いってね。because で りゆうも いおう。"],
  [1031,"teacher.segments.17.slide.items",null,["The right to ～, because ～."]],
  [1106,"teacher.segments.17.slide.items",null,["I think ～, because ～."]],
  [1111,"teacher.segments.18.slide.items",null,["I'm ～, a ～!"]],
  [704,"teacher.segments.17.slide.items",null,["It's a ～ bag with a ～ on it."]],
  [872,"teacher.segments.17.slide.items",null,["This is a robot that ～."]],
  [1069,"teacher.segments.17.slide.items",null,["In conclusion, ～ is full of fun!"]],
  [718,"teacher.segments.17.slide.items",null,["I haven't been abroad yet. I want to visit ～ someday!"]],
  [644,"teacher.segments.17.slide.items",null,["What happened next?","Can you tell me more?","And then?"]],
  [924,"teacher.segments.17.slide.items",null,["When did you ～?","Why did you ～?"]],
  [952,"teacher.segments.17.slide.items",null,["Because of ～, ～."]],
  [936,"teacher.segments.17.slide.items",null,["I can go ～ without ～."]],
  [704,"teacher.segments.15.slide.items",null,["What's inside?"]],
  [1035,"teacher.segments.15.slide.items",null,["I'd like to talk about rights and responsibilities."]],
  [1035,"teacher.segments.16.slide.items",null,["Go ahead. We're listening."]],
  [757,"teacher.segments.7.slide.items.0","“I'm excited.”","I'm excited."],
  [742,"teacher.segments.6.slide.items",null,["I woke up and saw the thief!","Was the thief tall?","No, it wasn't. It was small."]],
  [742,"teacher.segments.7.slide.items",null,["Did it have wings?","Yes, it did. And it had shiny eyes.","Small, with wings. The thief can fly!"]],
  [1013,"teacher.segments.6.slide.items",null,["Ding! The elevator is here.","Which floor are you going to?","The fifth floor, please."]],
  [1013,"teacher.segments.7.slide.items",null,["Sure. I'll press it for you.","Could you hold the door, please?","Of course. After you, Mrs. Brown!"]],
  [654,"teacher.segments.7.slide.items",null,["\"Who are you?\" asked the moon. \"Hello,\" said the fox.","Use a soft voice for the moon and a happy voice for the fox!"]],
  [767,"teacher.segments.7.slide.items",null,["Speak more slowly, Birimo. Breathe in and say each word clearly.","Can you hear me at the back?","Yes, loud and clear!"]],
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
