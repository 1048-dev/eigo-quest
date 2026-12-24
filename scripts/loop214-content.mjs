// ループ 214: QA で 見つけた ないようの なおし（声が かわらない 日本語 だけ・2かい うごかしても おなじ）
// node scripts/loop214-content.mjs [--dry]  → npm run roleplay:merge -- 23 → npm run roleplay:merge -- 4 → npm run stickers:index
// つくりかた: node .tmp/build214.mjs（.tmp/qa214a・qa214b・qa214c の 案から）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to]（L681 コップ → カップ・だっしめん → わた／L111 へび） */
export const RP_OPS = [
  [23,681,"コップAを みて！","カップ A を みて！"],
  [23,681,"でも かわいた コップは どう？","でも かわいた カップは どう？"],
  [23,681,"\"かわいた コップの たねは かわらなかった。\"","\"かわいた カップの たねは かわらなかった。\""],
  [23,681,"かわいた コップでは なにも","かわいた カップでは なにも"],
  [23,681,"コップCは れいぞうこに","カップ C は れいぞうこに"],
  [23,681,"コップは どこに おけば いい？","カップは どこに おけば いい？"],
  [23,681,"だっしめんを ぬらして おかないと いけない。","わたを ぬらして おかないと いけない。"],
  [4,111,"ヘビを みて！","へびを みて！"],
];

/** レッスン いがいの JSON: [file, from（1か所だけ）, to]（チャンツ Magic e・talk・ちからだめしの ヒント） */
export const FILE_OPS = [
  ["content/library/chants.json","マジック e、しずかな e、まえの もじが なまえで よまれるよ！","マジック e、しずかな e、まえの a・i・o・u が なまえの おとに なるよ！"],
  ["content/library/talk.json","わたしは イルカが すき。はやく およげるの。イルカは すき？","わたしは イルカが すき。イルカって はやく およげるんだよ。イルカは すき？"],
  ["content/yearly/stage-2.json","\"promptJa\": \"もって いく もの\"","\"promptJa\": \"クッキーの コーナーに もって いく もの\""],
  ["content/yearly/stage-2.json","\"promptJa\": \"どうやって いった？\"","\"promptJa\": \"どうぶつえんへ どうやって いった？\""],
  ["content/yearly/stage-5.json","はっきり、くぎりで ひと息 いれよう。","はっきり、コンマ（,）や ピリオド（.）で ひと息 いれよう。"],
  ["content/yearly/stage-5.json","どの 町にも、市長に","どの 市や 町にも、市長や 町長に"],
];

/** レッスン まるごと: [lesson, from, to] */
export const DEEP_OPS = [];

/** 会話（conversation.lines）に 1ぎょう いれる: [lesson, index, line] */
export const LINE_INSERTS = [];

/** あたらしい みかた: クイズの 字幕が こたえを 先に いう（ききとり L413・969・992・994／いみ L698・699・749・769） */
export const OPS_QUIZ = [
  [992,"teacher.segments.18.subtitleJa","「チェックインは seven fifteen（fif・「teen」） に はじまります。」","「チェックインは 7じ ＿＿ふんに はじまります。」"],
  [994,"teacher.segments.17.subtitleJa","「205びんは ただいま 23B ばんゲートで","「205びんは ただいま ＿＿ ばんゲートで"],
  [969,"teacher.segments.18.subtitleJa","ピンポンパンポン。まどを しめて ください。","ピンポンパンポン。「Please close your windows.」 "],
  [413,"teacher.segments.18.subtitleJa","きいてね。Thirty！","きいてね。ビリモ「＿＿！」"],
  [769,"teacher.segments.18.subtitleJa","だいほんに「みぎへ さがる」と ある。","だいほんに「Exit to the right.」と ある。"],
  [749,"teacher.segments.18.subtitleJa","A、かぜ かもしれない。B、かぜに ちがいない。","A、It might be the wind. B、It must be the wind. "],
  [699,"teacher.segments.18.subtitleJa","A、1かい いった ことが ある。B、2かい いった ことが ある。","A、I've been there once. B、I've been there twice. "],
  [698,"teacher.segments.18.subtitleJa","A、たべた ことが ないよ。B、きのう たべたよ。","A、I've never eaten it. B、I ate it yesterday. "],
];

/** ランダム 25 レッスン（L147 うん、もってる・L771 What else? = ほかには？） */
export const OPS_RANDOM = [
  [147,"teacher.segments.17.subtitleJa","― うん。」","― うん、もってる。」"],
  [147,"school.expressions.2.ja","― うん。","― うん、もってる。"],
  [771,"teacher.segments.7.subtitleJa","What else？ は「もっと おしえて！」だよ。","What else？ は「ほかには？ もっと おしえて！」と いう かんじだよ。"],
];

/** レッスン いがいの みかたで 見つけた レッスン（L649 じょうまえ → ロック） */
export const OPS_OTHER = [
  [649,"vocab.1.ja","じょうまえ・ロック","ロック（かぎの しかけ）"],
];

/** [lesson, path, from, to]  from が null なら まるごと かえる */
export const OPS = [...OPS_QUIZ, ...OPS_RANDOM, ...OPS_OTHER];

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
