// ループ 203: QA で 見つけた ないようの なおし（2かい うごかしても おなじ）
// node scripts/loop203-content.mjs [--dry]
// つくりかた: node .tmp/build203.mjs（.tmp/qa203a・qa203b・qa203c の 案から）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  [31,903,"\"Messages? I don't know that word!\", \"メッセージ？ その ことば、しらない！\"","\"Messages? Do you mean letters?\", \"メッセージ？ てがみの こと？\""],
  [35,1037,"せんせいと ぼく、えきで ちょっと まよっちゃったんだ。","せんせいと わたし、えきで ちょっと まよっちゃったの。"],
  [35,1037,"まよったのは ぼく だけじゃ ないんだ！","まよったのは わたし だけじゃ ないんだ！"],
  [16,480,"2にんの ともだちが","ふたりの ともだちが"],
  [16,480,"\"2にんの ともだち！","\"ふたりの ともだち！"],
  [27,790,"するのは 2にん だけ です。","するのは ふたり だけ です。"],
  [27,790,"\"2にん だけ！ すくないね。","\"ふたり だけ！ すくないね。"],
  [27,790,"するのは 2にん。すくないね。","するのは ふたり。すくないね。"],
  [29,854,"3にん。にわは 1にん。","3にん。にわは ひとり。"],
  [29,854,"3にん、にわは 1にん。","3にん、にわは ひとり。"],
  [30,897,"1にちに 300ぼん！ ピッ！","1にちに 300ぽん！ ピッ！"],
  [30,897,"やまに！ 1にちに 300ぼん！","やまに！ 1にちに 300ぽん！"],
  [30,897,"1にちに 300ぼんは じじつ だね。","1にちに 300ぽんは じじつ だね。"],
  [35,1024,"たった 2にん！","たった ふたり！"],
  [40,1182,"2にん います。たこを","ふたり います。たこを"],
  [40,1182,"2にん います。たこが さかなみたい","ふたり います。たこが さかなみたい"],
  [40,1182,"2にん います。たこが とても","ふたり います。たこが とても"],
];

/** レッスン いがいの JSON: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** レッスン まるごと: [lesson, from, to] */
export const DEEP_OPS = [];

/** 会話（conversation.lines）に 1ぎょう いれる: [lesson, index, line] */
export const LINE_INSERTS = [];

/** ループ 202 の 差分（L574 ／ L484 の Your turn 黒板）・英語の 字の まちがい（L1047 kiko） */
export const OPS_LEFTOVER = [
  [484,"teacher.segments.16.slide.items",null,["Yes, I am.","No, I'm not."]],
  [574,"teacher.segments.17.slide.items",null,["Shall we dance?"]],
  [1047,"teacher.segments.10.slide.items.0","kiko","Kiko"],
];

/** ランダム 25 レッスン（L811／L1037 字幕・L903／L1037 ロールプレイ） */
export const OPS_RANDOM = [
  [811,"teacher.segments.9.subtitleJa","ながい おと 5つ では ないよ。","さいしょの ところ だけが つよいよ。"],
  [1037,"teacher.segments.9.subtitleJa","パー・チェス。","パー・チス。"],
];

/** あたらしい みかた: 日本語の 字の まちがい（2にん → ふたり・300ぼん → 300ぽん・すきま・まね を） */
export const OPS_SUB = [
  [693,"teacher.segments.17.subtitleJa","2にん？ 3にん？","ふたり？ 3にん？"],
  [790,"school.expressions.2.ja","2にん だけです。","ふたり だけです。"],
  [790,"conversation.lines.3.ja","2にん だけ。","ふたり だけ。"],
  [790,"teacher.segments.1.subtitleJa","2にん だけです。","ふたり だけです。"],
  [790,"teacher.segments.4.subtitleJa","2にん だけ！","ふたり だけ！"],
  [790,"teacher.segments.7.subtitleJa","2にん だけ。","ふたり だけ。"],
  [790,"teacher.segments.16.subtitleJa","2にん だけです。","ふたり だけです。"],
  [897,"conversation.lines.4.ja","300ぼん！","300ぽん！"],
  [897,"conversation.lines.6.ja","300ぼんは","300ぽんは"],
  [897,"teacher.segments.8.subtitleJa","300ぼんは","300ぽんは"],
  [1051,"teacher.segments.0.subtitleJa","せんすいてい が まって","せんすいていが まって"],
  [1051,"teacher.segments.0.subtitleJa","じゅんび は いい？","じゅんびは いい？"],
  [1119,"teacher.segments.19.subtitleJa","なに に なる？","なにに なる？"],
  [995,"tpr.1.action","まね を して","まねを して"],
  [996,"tpr.3.action","まね を して","まねを して"],
  [1056,"tpr.1.action","まね を して","まねを して"],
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
