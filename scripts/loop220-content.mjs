// ループ 220: QA（ループ 219 の 差分・クイズの こたえ・ロールプレイの 英語）で 見つけた なおし（声が かわる ものも ある）
//  - クイズの ちがう ほうの こたえも ただしい 英語（L331・L466・L550・L903）→ ちがう ほうを かえる（こたえの 文字は おなじ）
//  - L1155 s6 ピピッ は ビリモ・L771 黒板・L771 ロールプレイ（キコは マントを ぬえる）・L551 again・L150 Me too
//  - ちからだめし ステージ4 y4-r04 の えらぶ ことば（hesitate／refuse は どの レッスンにも ない）
// node scripts/loop220-content.mjs [--dry]   （2かい うごかしても おなじ）
// あてた あとは roleplay:merge 5・19・26 → npm run tts:generate -- --reserve 20000 → loop24-voice-audit → .tmp/miss211.ts
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  [26,771,"\"Oh, sorry! I'm busy with my bird costume.\", \"あ、ごめんね！ ことりの いしょうで いそがしいの。\"","\"Sure! I can sew the cape.\", \"いいよ！ わたし、マントを ぬえるよ。\""],
  [26,771,"T(\"Can you make it instead?\", \"かわりに つくって くれる？\", [","T(\"Can you help me? You cut the cloth, and I'll sew it.\", \"てつだって くれる？ きみが ぬのを きって、わたしが ぬうね。\", ["],
  [19,551,"T(\"Now I'm the master again. Ask me something!\", \"こんどは また わたしが おやかた。なにか きいて！\", [","T(\"Now I'm the master. Ask me something!\", \"こんどは わたしが おやかた。なにか きいて！\", ["],
  [5,150,"\"Me too! No school!\", \"わたしも！ がっこう おやすみ！\"","\"Sundays are fun, too! No school!\", \"にちようびも いいね！ がっこう おやすみ！\""],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [
  ["content/yearly/stage-4.json","\"choices\": [\"refuse\", \"hesitate\", \"decide\", \"promise\"]","\"choices\": [\"worry\", \"forget\", \"decide\", \"promise\"]"],
];

/** [lesson, path, from, to] */
export const OPS = [
  [1155,"teacher.segments.6.say","have gardens. I say, Beep! Thank you.","have gardens. Birimo says, Beep! I say, Thank you."],
  [1155,"teacher.segments.6.subtitleEn","have gardens. I say, Beep! Thank you.","have gardens. Birimo says, Beep! I say, Thank you."],
  [1155,"teacher.segments.6.subtitleJa","わたし「ピピッ！ ありがとう。","ビリモ「ピピッ！」 わたし「ありがとう。"],
  [771,"teacher.segments.7.slide.items.0","What about my dragon wings? I need big green wings!","What about my dragon wings?"],
  [331,"teacher.segments.18.say","You talk to Riko.","You tell Riko about her class."],
  [331,"teacher.segments.18.subtitleEn","You talk to Riko.","You tell Riko about her class."],
  [331,"teacher.segments.18.subtitleJa","リコちゃんに はなしかけるよ。","リコちゃんに、リコちゃんの クラスを おしえて あげるよ。"],
  [466,"teacher.segments.18.say","A, One day. Or B,","A, The end. Or B,"],
  [466,"teacher.segments.18.subtitleEn","A, One day. Or B,","A, The end. Or B,"],
  [466,"teacher.segments.18.subtitleJa","A「One day」","A「The end」"],
  [466,"teacher.segments.18.slide.items",null,["The end","Once upon a time"]],
  [466,"teacher.segments.19.say","One day comes next.","The end comes last."],
  [466,"teacher.segments.19.subtitleEn","One day comes next.","The end comes last."],
  [466,"teacher.segments.19.subtitleJa","つぎに One day。","さいごは The end。"],
  [550,"teacher.segments.17.say","A, First, Then, Next, Finally.","A, Finally, Then, Next, First."],
  [550,"teacher.segments.17.subtitleEn","A, First, Then, Next, Finally.","A, Finally, Then, Next, First."],
  [550,"teacher.segments.17.subtitleJa","A「First、Then、Next、Finally」","A「Finally、Then、Next、First」"],
  [550,"teacher.segments.17.slide.items.0","First, Then, Next, Finally.","Finally, Then, Next, First."],
  [903,"teacher.segments.18.say","A, They sent messages.","A, They sent emails."],
  [903,"teacher.segments.18.subtitleEn","A, They sent messages.","A, They sent emails."],
  [903,"teacher.segments.18.subtitleJa","A、メッセージを おくった。","A、メールを おくった。"],
  [903,"teacher.segments.18.slide.items.0","They sent messages.","They sent emails."],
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
