// ループ 223: QA（3〜6年の 文法の ことば・マイクの めあて）で 見つけた なおし
//  - 3〜6年の こどもが 見る testPoints／tipJa の 強勢・動詞・名詞・句動詞 など → こどもの ことば（声 なし）
//  - 「Your turn」の 黒板 14（マイクの めあてが 先生の いう 文と あう ように・声 あり）
// node scripts/loop223-content.mjs [--dry]   （2かい うごかしても おなじ）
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
  [825,"school.testPoints.1","カタカナと ちがう 強勢（","カタカナと ちがう つよく いう ところ（"],
  [827,"school.testPoints.1","しいん ＋ ぼいんで つながる","さいごの おとが つぎの ことばの はじめの おとと つながる"],
  [830,"school.testPoints.1","／強勢）","／つよく いう ところ）"],
  [836,"school.testPoints.1","piano の 強勢・","piano の つよく いう ところ・"],
  [837,"school.testPoints.1","calendar の 強勢・","calendar の つよく いう ところ・"],
  [838,"school.testPoints.1","hamburger の 強勢・","hamburger の つよく いう ところ・"],
  [839,"school.testPoints.1","pajamas の 強勢・","pajamas の つよく いう ところ・"],
  [840,"school.testPoints.1","volunteer の 強勢・","volunteer の つよく いう ところ・"],
  [851,"school.testPoints.1","いけんを つよく する 強勢:","いけんを つよく つたえる ことば:"],
  [852,"school.testPoints.1","いけんを つよく する 強勢:","いけんを つよく つたえる ことば:"],
  [853,"school.testPoints.1","いけんを つよく する 強勢:","いけんを つよく つたえる ことば:"],
  [854,"school.testPoints.1","いけんを つよく する 強勢:","いけんを つよく つたえる ことば:"],
  [855,"school.testPoints.1","まとめ: 強勢（really・do）","まとめ: つよく いう ことば（really・do）"],
  [860,"school.testPoints.1","強勢の absolutely","つよく いう absolutely"],
  [872,"school.testPoints.0","（関係代名詞の はじまり）",""],
  [901,"school.testPoints.1","どうしを なまえの ことばに","うごきの ことばを なまえの ことばに"],
  [917,"school.testPoints.0","（had + 過去分詞）","（had ＋ done・eaten などの 3つめの かたち）"],
  [1006,"school.testPoints.1","-ize の 動詞（","-ize の うごきの ことば（"],
  [1007,"school.testPoints.1","-ize の 動詞（","-ize の うごきの ことば（"],
  [1008,"school.testPoints.1","-ize の 動詞（","-ize の うごきの ことば（"],
  [1009,"school.testPoints.1","-ize の 動詞（","-ize の うごきの ことば（"],
  [1011,"school.testPoints.1","母音に はさまれた t","a・i・u・e・o の おとに はさまれた t"],
  [1024,"school.testPoints.1","もとの ことば（形容詞）は どれ？","もとの ことば（ようすを あらわす ことば）は どれ？"],
  [1036,"school.testPoints.0","＋ どうし. で","＋ うごきの ことば. で"],
  [1081,"school.testPoints.1","物語の 動詞（","物語の うごきの ことば（"],
  [1082,"school.testPoints.1","物語の 動詞（","物語の うごきの ことば（"],
  [1083,"school.testPoints.1","物語の 動詞（","物語の うごきの ことば（"],
  [1084,"school.testPoints.1","物語の 動詞（","物語の うごきの ことば（"],
  [1116,"school.testPoints.1","気持ちの 句動詞（","気持ちの 2つで 1つの いみに なる ことば（"],
  [1117,"school.testPoints.1","気持ちの 句動詞（","気持ちの 2つで 1つの いみに なる ことば（"],
  [1118,"school.testPoints.1","気持ちの 句動詞（","気持ちの 2つで 1つの いみに なる ことば（"],
  [1119,"school.testPoints.1","気持ちの 句動詞（","気持ちの 2つで 1つの いみに なる ことば（"],
  [1178,"school.testPoints.1","-ness ＝ 名詞・","-ness ＝ ものの なまえの ことば・"],
  [1178,"school.testPoints.1","-ment ＝ 名詞）","-ment ＝ ものの なまえの ことば）"],
  [1179,"school.testPoints.1","-ion ＝ 名詞・","-ion ＝ ものの なまえの ことば・"],
  [904,"phonics.tipJa","どうしが なまえの ことばに","うごきの ことばが なまえの ことばに"],
  [905,"phonics.tipJa","もとの どうしを おもいだそう","もとの うごきの ことばを おもいだそう"],
  [1036,"teacher.segments.8.subtitleJa","どうしの もとの かたち","うごきの ことばを そのままの かたちで"],
  [337,"teacher.segments.17.slide.items",null,["Yes, I can.","No, I can't.","I can ～."]],
  [379,"teacher.segments.17.slide.items",null,["Who catches ～?","She does.","I do."]],
  [513,"teacher.segments.16.slide.items",null,["This is the biggest ～ in my house."]],
  [523,"teacher.segments.17.slide.items",null,["Walk ～.","Speak ～."]],
  [566,"teacher.segments.17.slide.items",null,["Squeeze it.","Push it.","Shake it."]],
  [739,"teacher.segments.17.slide.items",null,["It's ～."]],
  [745,"teacher.segments.17.slide.items",null,["First, ～.","Then, ～."]],
  [779,"teacher.segments.16.slide.items",null,["I enjoy ～."]],
  [851,"teacher.segments.17.slide.items",null,["I think they're ～!"]],
  [855,"teacher.segments.17.slide.items",null,["I'd like to go to ～."]],
  [856,"teacher.segments.17.slide.items",null,["What does sailor mean?"]],
  [858,"teacher.segments.17.slide.items",null,["I can ～."]],
  [556,"teacher.segments.17.slide.items",null,["You should ～."]],
  [623,"teacher.segments.17.slide.items",null,["Take care.","Talk to you later."]],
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
