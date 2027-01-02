// ループ 189: QA で 見つけた ないようの なおし（2かい うごかしても おなじ）
// node scripts/loop189-content.mjs [--dry]
// つくりかた: node .tmp/build189.mjs（.tmp/qa189b・qa189c の 案から。qa189a は 0 こ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  [12,341,"\"I get up at six! I walk my dog.\", \"6じに おきるよ！","\"I get up at six thirty! I walk my dog.\", \"6じ30ぷんに おきるよ！"],
  [13,377,"That was fun! Look at the baker's apron. Now you ask me!\", \"たのしかった！ パンやさんの エプロンを みて。","That was fun! Look at that lady in the apron. Now you ask me!\", \"たのしかった！ あの エプロンの おんなの ひとを みて。"],
  [14,415,"Let's play contest! I'm the judge today.","Let's have our own contest! I'm the judge today."],
  [14,415,"T(\"What does it look like?\", \"どんな みため？\"","T(\"What's it like?\", \"どんな おべんとう？\""],
  [14,415,"\"カラフルで けんこうだよ。\"","\"カラフルで からだに いいよ。\""],
  [14,415,"\"さかな！ とても けんこう！\"","\"さかな！ からだに とても いいね！\""],
  [14,415,"\"どうして けんこうなの？\"","\"どうして カラフルな おべんとうは からだに いいの？\""], // ループ 191 で 英語と いっしょに かえた
];

/** レッスン まるごと: [lesson, from, to] */
export const DEEP_OPS = [];

/** 会話（conversation.lines）に 1ぎょう いれる: [lesson, index, line] */
export const LINE_INSERTS = [];

/** ループ 188 の 差分と のこり: なし（きれい） */
export const OPS_LEFTOVER = [];

/** ランダム 25 レッスン（L538・L934・L288・L88）＋ クイズの 黒板（L465・L537・L539） */
export const OPS_RANDOM = [
  [538,"teacher.segments.17.slide.items",null,["This is the beautifulest place.","This is the most beautiful place."]],
  [934,"teacher.segments.6.say","Fen rolls out a huge climate map.","Birimo rolls out Fen's huge climate map."],
  [934,"teacher.segments.6.subtitleEn","Fen rolls out a huge climate map.","Birimo rolls out Fen's huge climate map."],
  [934,"teacher.segments.6.subtitleJa","フェンが 大きな きこう マップを ひろげる。","ビリモが フェンの 大きな きこう マップを ひろげる。"],
  [934,"teacher.segments.7.say","Fen nods.","Birimo nods."],
  [934,"teacher.segments.7.subtitleEn","Fen nods.","Birimo nods."],
  [934,"teacher.segments.7.subtitleJa","フェンが うなずく。","ビリモが うなずく。"],
  [288,"teacher.segments.16.say","ばしょの なまえは いわなくて いいよ。","ほんとうの なまえじゃ なくて、park や museum で いいよ。"],
  [288,"teacher.segments.16.subtitleJa","ほんとうの ばしょの なまえは いわなくて いいよ。","ほんとうの なまえじゃ なくて、park や museum で いいよ。"],
  [88,"teacher.segments.18.slide.items",null,["Do you like tennis?","Yes, I do. I play tennis."]],
  [465,"teacher.segments.18.slide.items",null,["We climbed and, we found a key, we laughed.","We climbed, we found a key, and we laughed."]],
  [537,"teacher.segments.18.slide.items",null,["Thank you for play with us.","Thank you for playing with us."]],
  [539,"teacher.segments.17.slide.items",null,["The lake is bluer than the sky.","The lake is as blue as the sky."]],
];

/** あたらしい みかた: 日本語と 英語の いみの ずれ（L1129・L596） */
export const OPS_JA = [
  [1129,"conversation.lines.2.ja","つめたい 水は にがてだって。","フィンも つめたい 水は にがてだって。"],
  [596,"teacher.segments.19.subtitleJa","こたえは B！ 天文台の ほしは ぜったい わすれない。","こたえは B！ ハルくん「天文台の ほしは ぜったい わすれない。」 "],
];

/** [lesson, path, from, to]  from が null なら まるごと かえる */
export const OPS = [...OPS_LEFTOVER, ...OPS_RANDOM, ...OPS_JA];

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
