// ループ 215: QA で 見つけた ないようの なおし（声が かわらない 日本語 だけ・2かい うごかしても おなじ）
// node scripts/loop215-content.mjs [--dry]  → npm run roleplay:merge -- <world>（1・3・4・16・18・22・23・27・38 を 1つずつ）→ npm run stickers:index
// つくりかた: node .tmp/build215.mjs（.tmp/qa215a・qa215b・qa215c の 案から）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to]（どうぶつの 名前を レッスンの カードと おなじ ひらがなに・L67 わたしも・L15 わたしの ばん ほか） */
export const RP_OPS = [
  [4,101,"カニ","かに"],
  [4,107,"アザラシ","あざらし"],
  [4,109,"フクロウ","ふくろう"],
  [4,110,"カエル","かえる"],
  [4,113,"カメ","かめ"],
  [4,114,"ヘビ","へび"],
  [4,114,"フクロウ","ふくろう"],
  [4,119,"ヘビ","へび"],
  [4,119,"カエル","かえる"],
  [4,120,"ヘビ","へび"],
  [4,120,"カエル","かえる"],
  [16,454,"トカゲ","とかげ"],
  [16,471,"スイカ","すいか"],
  [18,522,"カメ","かめ"],
  [18,529,"クマ","くま"],
  [18,529,"ウサギ","うさぎ"],
  [22,639,"キツネ","きつね"],
  [22,654,"キツネ","きつね"],
  [3,67,"\"おなじ。つかれた。\"","\"わたしも。つかれた。\""],
  [3,67,"\"おなじ。うれしい！\"","\"わたしも。うれしい！\""],
  [1,15,"\"じぶんの ばん！\"","\"わたしの ばん！\""],
  [22,647,"\"こわかったから、にげたの。\"","\"エンバーは こわかった。だから にげたの。\""],
  [23,688,"おんがくの しょくぶつの ほうが たかく なると","おんがくを きかせた しょくぶつの ほうが たかく なると"],
  [23,688,"おんがくの しょくぶつが 1センチメートル","おんがくを きかせた しょくぶつが 1センチメートル"],
  [27,784,"やすみつづけて くださいね。","そのまま ゆっくり やすんで くださいね。"],
  [38,1138,"まあ、やさしい こね！","まあ、やさしいのね！"],
];

/** レッスン いがいの JSON: [file, from（1か所だけ）, to]（おしらせ: コインと ガチャ） */
export const FILE_OPS = [
  ["content/announcements.json","\"title\": \"おうちの方へ：コインとガチャについて\"","\"title\": \"コインとガチャについて\""],
  ["content/announcements.json","\"titleKana\": \"おうちの かたへ：コインと ガチャに ついて\"","\"titleKana\": \"コインと ガチャに ついて\""],
  ["content/announcements.json","ガチャの出現率は召喚画面で確認できます。","ガチャの出現率は「ずかん」の画面の「出現率（おうちの方へ）」で確認できます。"],
  ["content/announcements.json","ガチャの でる わりあいは しょうかんの がめんで みられます。","ガチャの でる わりあいは「ずかん」の がめんの「でる わりあい（おうちの かたへ）」で みられます。"],
];

/** レッスン まるごと: [lesson, from, to] */
export const DEEP_OPS = [];

/** 会話（conversation.lines）に 1ぎょう いれる: [lesson, index, line] */
export const LINE_INSERTS = [];

/** あたらしい みかた: おなじ ことばの 日本語の ゆれ（L279・L291） */
export const OPS_WORDS = [
  [279,"teacher.segments.11.subtitleJa","ウサギを そっと なでて。うさぎを やさしく なでてね。","ウサギを やさしく なでてね。"],
  [291,"vocab.2.ja","すなはま","すなはま・ビーチ"],
];

/** ランダム 25 レッスン（L92 Thank you・L433・L733 すの なかで・L647・L688・L359） */
export const OPS_RANDOM = [
  [92,"teacher.segments.19.subtitleJa","こたえは Thank you.「はい、どうぞ」と わたされたら","こたえは Thank you.（ありがとう）。Here you are.（はい、どうぞ）と わたされたら"],
  [433,"teacher.segments.7.subtitleJa","みんな ほこらしいよ！","みんなの じまんだよ！"],
  [733,"school.expressions.1.ja","じぶんの すで","じぶんの すの なかで"],
  [733,"teacher.segments.1.subtitleJa","じぶんの すで","じぶんの すの なかで"],
  [733,"teacher.segments.15.subtitleJa","じぶんの すで","じぶんの すの なかで"],
  [733,"teacher.segments.19.subtitleJa","じぶんの すで","じぶんの すの なかで"],
  [647,"teacher.segments.6.subtitleJa","だれも かれを みなかったんだ","だれも エンバーを みかけなかったんだ"],
  [647,"conversation.lines.3.ja","だれも かれを みなかったんだ","だれも エンバーを みかけなかったんだ"],
  [688,"teacher.segments.6.subtitleJa","おんがくの しょくぶつの ほうが","おんがくを きかせた しょくぶつの ほうが"],
  [688,"conversation.lines.1.ja","おんがくの しょくぶつの ほうが","おんがくを きかせた しょくぶつの ほうが"],
  [359,"vocab.2.ja",null,"わ・まる"],
];

/** [lesson, path, from, to]  from が null なら まるごと かえる */
export const OPS = [...OPS_WORDS, ...OPS_RANDOM];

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
