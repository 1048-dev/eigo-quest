// ループ 192: QA で 見つけた ないようの なおし（2かい うごかしても おなじ）
// node scripts/loop192-content.mjs [--dry]
// つくりかた: node .tmp/build192.mjs（.tmp/qa192a・qa192b・qa192c の 案から）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to]（B: L612） */
export const RP_OPS = [
  [21,612,"[\"No, that's all. Thank you.\", \"いいえ、それで ぜんぶ です。ありがとう。\", \"You're welcome!\", \"どういたしまして！\"]","[\"Could you tell her the game starts at three?\", \"ゲームは 3じから だと つたえて もらえますか？\", \"The game starts at three. Got it!\", \"ゲームは 3じから。わかりました！\"]"],
];

/** レッスン まるごと: [lesson, from, to] */
export const DEEP_OPS = [];

/** 会話（conversation.lines）に 1ぎょう いれる: [lesson, index, line] */
export const LINE_INSERTS = [];

/** ループ 191 の 差分は きれい ＋「あなたの ばん」の 黒板が 先生の いう 文と ちがう（黒板だけ） */
export const OPS_LEFTOVER = [
  [666,"teacher.segments.17.slide.items",null,["I predict the carrot will ～."]],
  [671,"teacher.segments.17.slide.items",null,["If you heat chocolate, it melts!"]],
  [673,"teacher.segments.17.slide.items",null,["What happens if we mix red and blue?"]],
  [674,"teacher.segments.17.slide.items",null,["Does a magnet stick to a spoon?"]],
  [676,"teacher.segments.17.slide.items",null,["My desk is made of wood!"]],
  [677,"teacher.segments.17.slide.items",null,["We can recycle old boxes!"]],
  [703,"teacher.segments.17.slide.items",null,["I left my hat on the train."]],
  [704,"teacher.segments.17.slide.items",null,["It's a ～ bag with a ～ on it."]] /* ループ 234 */,
  [706,"teacher.segments.17.slide.items",null,["What a view! I can see a big tree."]],
  [707,"teacher.segments.17.slide.items",null,["Look out the window! There's a big tree."]],
  [709,"teacher.segments.17.slide.items",null,["I'll have rice balls, please."]],
  [713,"teacher.segments.17.slide.items",null,["Take the Red Line to the zoo.","Get off at the third stop."]],
  [714,"teacher.segments.17.slide.items",null,["I want to go to the garden the most."]],
  [717,"teacher.segments.17.slide.items",null,["I'll buy this for my friend."]],
  [720,"teacher.segments.16.slide.items",null,["My favorite part was the souvenir shop."]],
  [722,"teacher.segments.17.slide.items",null,["There's a window at the back of my room."]],
  [723,"teacher.segments.17.slide.items",null,["In the top left corner, there's a sun."]],
  [724,"teacher.segments.17.slide.items",null,["There's an eraser next to my pencil."]],
  [728,"teacher.segments.17.slide.items",null,["Don't worry. It's only the rain!"]],
  [731,"teacher.segments.17.slide.items",null,["They might be Mr. Rabbit's."]],
  [732,"teacher.segments.17.slide.items",null,["My sock was here yesterday. Now it's gone!"]],
  [734,"teacher.segments.17.slide.items",null,["I saw a cat near the park."]],
  [783,"teacher.segments.17.slide.items",null,["My leg hurts."]],
  [804,"teacher.segments.17.slide.items",null,["Don't give up. I can do it!"]],
  [518,"teacher.segments.16.slide.items",null,["I like ～ better than ～."]],
  [493,"teacher.segments.17.slide.items",null,["I can float.","I can't take a bath!"]],
  [331,"teacher.segments.17.slide.items",null,["I am excited.","I am a new student."]],
  [323,"teacher.segments.17.slide.items",null,["I'm happy because ～."]],
  [354,"teacher.segments.17.slide.items",null,["I want to go to ～.","Because ～."]],
  [479,"teacher.segments.16.slide.items",null,["I climbed ～.","I found ～.","I went to ～."]],
];

/** ランダム 25 レッスン ＋ L345・L612（黒板・字幕・L345 の say） */
export const OPS_RANDOM = [
  [893,"teacher.segments.17.slide.items",null,["My future home will have a door that opens by itself!"]],
  [973,"teacher.segments.17.slide.items",null,["Our family meeting place is the school.","By the red bench!"]],
  [1003,"teacher.segments.16.slide.items",null,["Do you know where the nearest park is?"]],
  [1008,"teacher.segments.16.slide.items",null,["Could I have juice instead?"]],
  [1008,"teacher.segments.18.slide.items",null,["Could I have a different soup instead?"]],
  [893,"teacher.segments.16.slide.items",null,["What will your future home have?"]],
  [160,"teacher.segments.7.subtitleJa","おおきい おおきい パフェ！」","おおきい おおきい パフェが ほしい！」"],
  [160,"conversation.lines.5.ja","おおきい おおきい パフェ！","おおきい おおきい パフェが ほしい！"],
  [71,"teacher.segments.7.subtitleJa","「すごい、キコ！」","「すごい、キコ！ 15まい！」"],
  [345,"teacher.segments.10.say","My name is Riko.","My name is Emma."],
  [345,"teacher.segments.10.subtitleEn","My name is Riko.","My name is Emma."],
  [345,"teacher.segments.10.subtitleJa","My name is Riko.","My name is Emma."],
];

/** あたらしい みかた: クイズで まちがいの 選択肢も 正解に みえる（日本語の やく だけ） */
export const OPS_SUB = [
  [27,"school.expressions.1.ja","およげる？","あなたは およげる？"],
  [120,"school.expressions.2.ja","これ どうぞ。","これ、あなたに。"],
  [600,"school.expressions.1.ja","いっしょに おどりませんか？","わたしたちと いっしょに おどりませんか？"],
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
