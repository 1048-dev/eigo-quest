// ループ 218: QA で 見つけた ないようの なおし（声が かわらない 日本語 だけ・2かい うごかしても おなじ）
// node scripts/loop218-content.mjs [--dry]  → npm run stickers:index
// つくりかた: node .tmp/build218.mjs（.tmp/qa218a・qa218b・qa218c の 案から）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [];

/** レッスン いがいの JSON: [file, from（1か所だけ）, to]（ちからだめしの キーワード・ヒント・語数） */
export const FILE_OPS = [
  ["content/yearly/stage-1.json","\"askJa\": \"こんにちは！ きみの ことを おしえて。なにが すき？\",\n        \"keywords\": [\"i\", \"like\"],","\"askJa\": \"こんにちは！ きみの ことを おしえて。なにが すき？\",\n        \"keywords\": [\"i\", \"like\", \"love\", \"cat\", \"dog\", \"rabbit\", \"soccer\", \"baseball\", \"tennis\", \"swimming\", \"game\", \"music\", \"book\", \"red\", \"blue\", \"pink\", \"green\", \"yellow\"],"],
  ["content/yearly/stage-1.json","\"askJa\": \"どんな たべものが すき？\",\n        \"keywords\": [\"i\", \"like\"],","\"askJa\": \"どんな たべものが すき？\",\n        \"keywords\": [\"i\", \"like\", \"love\", \"curry\", \"rice\", \"sushi\", \"pizza\", \"ramen\", \"noodles\", \"udon\", \"bread\", \"cake\", \"ice cream\", \"apple\", \"banana\", \"strawberry\", \"strawberries\", \"grape\", \"melon\", \"chocolate\", \"spaghetti\", \"hamburger\", \"egg\", \"chicken\", \"fish\", \"salad\", \"cookie\", \"donut\", \"candy\", \"onigiri\"],"],
  ["content/yearly/stage-1.json","\"keywords\": [\"i\", \"can\"],","\"keywords\": [\"i\", \"can\", \"swim\", \"swimming\", \"run\", \"running\", \"dance\", \"sing\", \"jump\", \"skate\", \"ski\", \"cook\", \"ride\", \"play\", \"read\", \"draw\", \"write\", \"climb\"],"],
  ["content/yearly/stage-1.json","\"hintJa\": \"どうぶつ（3もじ）\"","\"hintJa\": \"どうぶつ\""],
  ["content/yearly/stage-1.json","\"hintJa\": \"そらに ある もの（3もじ）\"","\"hintJa\": \"そらに ある もの\""],
  ["content/yearly/stage-1.json","\"hintJa\": \"のりもの（3もじ）\"","\"hintJa\": \"のりもの\""],
  ["content/yearly/stage-3.json","\"keywords\": [\"have\", \"been\", \"went\", \"sea\", \"river\", \"swam\"],","\"keywords\": [\"have\", \"been\", \"went\", \"sea\", \"river\", \"swam\", \"ocean\", \"beach\", \"lake\", \"swim\", \"haven't\", \"fishing\"],"],
  ["content/yearly/stage-3.json","\"keywords\": [\"usually\", \"after\", \"school\", \"play\", \"homework\"],","\"keywords\": [\"usually\", \"after\", \"school\", \"play\", \"homework\", \"watch\", \"read\", \"study\", \"practice\", \"lesson\", \"friends\"],"],
  ["content/yearly/stage-3.json","\"keywords\": [\"fishing\", \"reading\", \"book\", \"dog\", \"lake\"],","\"keywords\": [\"fishing\", \"reading\", \"book\", \"dog\", \"lake\", \"fish\", \"boy\", \"girl\", \"tree\"],"],
  ["content/yearly/stage-4.json","\"maxWords\": 70,","\"maxWords\": 60,"],
];

/** レッスン まるごと: [lesson, from, to] */
export const DEEP_OPS = [];

/** 会話（conversation.lines）に 1ぎょう いれる: [lesson, index, line] */
export const LINE_INSERTS = [];

/** あたらしい みかた: 「Nぶん」（文の かず）が「N分」に よめる ＋ だいめい */
export const OPS_COUNT = [
  [365,"school.testPoints.0","2ぶんで","2つの ぶんで"],
  [365,"conversation.aiTask.goalJa","の 2ぶんで","の 2つの ぶんで"],
  [365,"recap.highlightsJa.0","2ぶんで","2つの ぶんで"],
  [370,"school.testPoints.0","3ぶん（","3つの ぶん（"],
  [370,"conversation.aiTask.goalJa","3ぶんで","3つの ぶんで"],
  [370,"recap.highlightsJa.0","3ぶんで","3つの ぶんで"],
  [375,"school.testPoints.0","3〜4ぶんで","3〜4つの ぶんで"],
  [375,"conversation.aiTask.goalJa","3〜4ぶんで","3〜4つの ぶんで"],
  [375,"recap.highlightsJa.0","4ぶんで","4つの ぶんで"],
  [387,"school.testPoints.0","3ぶん いじょう はなせる","3つ いじょうの ぶんで はなせる"],
  [387,"conversation.aiTask.goalJa","3ぶんで","3つの ぶんで"],
  [388,"school.topic","えはがき（3ぶん）","えはがき（3つの ぶん）"],
  [388,"school.testPoints.0","3ぶんで","3つの ぶんで"],
  [388,"conversation.aiTask.goalJa","3ぶんを","3つの ぶんを"],
  [388,"recap.highlightsJa.0","3ぶんが","3つの ぶんが"],
  [388,"teacher.segments.1.subtitleJa","3ぶんで","3つの ぶんで"],
  [388,"teacher.segments.8.subtitleJa","それから 3ぶん。","それから 3つの ぶん。"],
  [388,"teacher.segments.19.subtitleJa","3ぶん いえるね","3つの ぶんが いえるね"],
  [390,"school.testPoints.0","4ぶん いじょう（","4つ いじょうの ぶん（"],
  [390,"conversation.aiTask.goalJa","4ぶんで","4つの ぶんで"],
  [390,"recap.highlightsJa.1","4ぶんで","4つの ぶんで"],
  [390,"teacher.segments.1.subtitleJa","4ぶんで。","4つの ぶんで。"],
  [460,"teacher.segments.1.subtitleJa","2〜3ぶんで","2〜3つの ぶんで"],
  [597,"titleJa",null,"5つの ぶんの スピーチ"],
  [597,"school.topic","5ぶんの スピーチ","5つの ぶんの スピーチ"],
  [597,"school.grammar","5ぶんスピーチ","5つの ぶんの スピーチ"],
  [597,"school.testPoints.0","5ぶん（","5つの ぶん（"],
  [597,"conversation.sceneJa","5ぶんスピーチ","5つの ぶんの スピーチ"],
  [597,"conversation.lines.0.ja","5ぶんスピーチ","5つの ぶんの スピーチ"],
  [597,"conversation.lines.2.ja","5ぶん。","5つの ぶん。"],
  [597,"conversation.aiTask.goalJa","5ぶん（","5つの ぶん（"],
  [597,"teacher.segments.0.subtitleJa","たった 5ぶん！","たった 5つの ぶん！"],
  [597,"teacher.segments.1.subtitleJa","5ぶんの スピーチ","5つの ぶんの スピーチ"],
  [597,"teacher.segments.11.subtitleJa","1ぶんに 1ぽん","1つの ぶんに 1ぽん"],
  [1008,"titleJa",null,"ちがう へやに かえて もらえますか？"],
  [419,"titleJa","にぎわいの市場","にぎわいのいちば"],
];

/** ランダム 25 レッスン（字幕の くりかえし ほか） */
export const OPS_RANDOM = [
  [318,"teacher.segments.0.subtitleJa","いっしょに ぶかつ ガイドを よもう。ぶかつ ガイドを よもう。","いっしょに ぶかつ ガイドを よもう。"],
  [270,"teacher.segments.18.subtitleJa","あなたは ワールド9 チャンピオン！ ワールド9 チャンピオン！","あなたは ワールド9 チャンピオン！"],
  [325,"teacher.segments.1.subtitleJa","パーティーで ありがとうの メッセージを わたそう。ありがとうの メッセージを わたそう。","パーティーで ありがとうの メッセージを わたそう。"],
  [350,"teacher.segments.0.subtitleJa","ことし 1ねんを ふりかえろう！ 1ねんを ふりかえろう！","ことし 1ねんを ふりかえろう！"],
  [97,"teacher.segments.6.subtitleJa","ビリモ「はい、どうぞ。」","ビリモ「はい、どうぞ。あかい ハート 2つ！」"],
];

/** [lesson, path, from, to]  from が null なら まるごと かえる */
export const OPS = [...OPS_COUNT, ...OPS_RANDOM, ...[]];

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
