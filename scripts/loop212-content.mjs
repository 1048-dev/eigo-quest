// ループ 212: QA で 見つけた ないようの なおし（声が かわらない 日本語 だけ・2かい うごかしても おなじ）
// node scripts/loop212-content.mjs [--dry]  → npm run roleplay:merge -- 29 ／ -- 35（1かいに 1つ）
// つくりかた: node .tmp/build212.mjs（.tmp/qa212a・qa212b・qa212c の 案から）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to]（I partly agree の 日本語） */
export const RP_OPS = [
  [29,849,"すこしだけ さんせい。なつは","いちぶは さんせい。なつは"],
  [29,866,"すこしだけ さんせい。10ぷん","いちぶは さんせい。10ぷん"],
  [29,868,"すこしだけ さんせい。2つめ","いちぶは さんせい。2つめ"],
  [35,1041,"いけんに ちょっと さんせい！","いけんに いちぶ さんせい！"],
];

/** レッスン いがいの JSON: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** レッスン まるごと: [lesson, from, to] */
export const DEEP_OPS = [];

/** 会話（conversation.lines）に 1ぎょう いれる: [lesson, index, line] */
export const LINE_INSERTS = [];

/** I partly agree = ちょっと／すこし さんせい → いちぶは さんせい（L849〜L1050）・L71 の すきま・L963 s7 の はなす 人・L942 east north */
export const OPS_AGREE = [
  [849,"school.expressions.0.ja","すこしだけ さんせい","いちぶは さんせい"],
  [849,"conversation.lines.1.ja","すこしだけ さんせい","いちぶは さんせい"],
  [849,"conversation.lines.3.ja","すこしだけ さんせい","いちぶは さんせい"],
  [849,"conversation.rolePlay.turns.1.answers.0.ja","すこしだけ さんせい","いちぶは さんせい"],
  [849,"teacher.segments.1.subtitleJa","すこしだけ さんせい","いちぶは さんせい"],
  [849,"teacher.segments.6.subtitleJa","すこしだけ さんせい","いちぶは さんせい"],
  [849,"teacher.segments.7.subtitleJa","すこしだけ さんせい","いちぶは さんせい"],
  [849,"teacher.segments.14.subtitleJa","すこしだけ さんせい","いちぶは さんせい"],
  [849,"teacher.segments.17.subtitleJa","すこしだけ さんせい","いちぶは さんせい"],
  [849,"teacher.segments.18.subtitleJa","すこしだけ さんせい","いちぶは さんせい"],
  [849,"teacher.segments.20.subtitleJa","すこしだけ さんせい できて","いちぶだけ さんせい できて"],
  [866,"conversation.lines.3.ja","は ちょっと さんせい","は いちぶ さんせい"],
  [866,"conversation.rolePlay.turns.4.answers.1.ja","すこしだけ さんせい","いちぶは さんせい"],
  [866,"teacher.segments.7.subtitleJa","は ちょっと さんせい","は いちぶ さんせい"],
  [868,"conversation.lines.5.ja","ちょっとだけ さんせい","いちぶは さんせい"],
  [868,"conversation.rolePlay.turns.2.answers.0.ja","すこしだけ さんせい","いちぶは さんせい"],
  [868,"teacher.segments.7.subtitleJa","ちょっとだけ さんせい","いちぶは さんせい"],
  [1021,"conversation.lines.4.ja","ちょっと さんせい","いちぶは さんせい"],
  [1021,"teacher.segments.7.subtitleJa","ちょっと さんせい","いちぶは さんせい"],
  [1023,"school.expressions.2.ja","ちょっと さんせい","いちぶは さんせい"],
  [1023,"conversation.lines.4.ja","ちょっと さんせい","いちぶは さんせい"],
  [1023,"teacher.segments.7.subtitleJa","ちょっと さんせい","いちぶは さんせい"],
  [1023,"teacher.segments.16.subtitleJa","ちょっと さんせい","いちぶは さんせい"],
  [1023,"teacher.segments.20.subtitleJa","ちょっと さんせいも","「いちぶは さんせい」も"],
  [1024,"conversation.lines.4.ja","ちょっと さんせい","いちぶは さんせい"],
  [1024,"teacher.segments.7.subtitleJa","ちょっと さんせい","いちぶは さんせい"],
  [1026,"conversation.lines.4.ja","ちょっと さんせい","いちぶは さんせい"],
  [1027,"conversation.lines.5.ja","ちょっと さんせい","いちぶは さんせい"],
  [1027,"teacher.segments.7.subtitleJa","ちょっと さんせい","いちぶは さんせい"],
  [1028,"conversation.lines.4.ja","ちょっと さんせい","いちぶは さんせい"],
  [1029,"conversation.lines.2.ja","ちょっと さんせい","いちぶは さんせい"],
  [1029,"teacher.segments.6.subtitleJa","ちょっと さんせい","いちぶは さんせい"],
  [1030,"conversation.lines.5.ja","ちょっと さんせい","いちぶは さんせい"],
  [1031,"conversation.lines.2.ja","ちょっと さんせい","いちぶは さんせい"],
  [1032,"conversation.lines.4.ja","ちょっと さんせい","いちぶは さんせい"],
  [1033,"school.expressions.2.ja","ちょっと さんせい","いちぶは さんせい"],
  [1033,"conversation.lines.4.ja","ちょっと さんせい","いちぶは さんせい"],
  [1033,"teacher.segments.7.subtitleJa","ちょっと さんせい","いちぶは さんせい"],
  [1033,"teacher.segments.16.subtitleJa","ちょっと さんせい","いちぶは さんせい"],
  [1033,"teacher.segments.20.subtitleJa","ちょっと さんせい","いちぶは さんせい"],
  [1035,"conversation.lines.4.ja","ちょっと さんせい","いちぶは さんせい"],
  [1037,"school.expressions.2.ja","ちょっと さんせい","いちぶは さんせい"],
  [1037,"conversation.lines.4.ja","ちょっと さんせい","いちぶは さんせい"],
  [1037,"teacher.segments.7.subtitleJa","ちょっと さんせい","いちぶは さんせい"],
  [1041,"conversation.lines.6.ja","は すこし さんせい","は いちぶ さんせい"],
  [1041,"conversation.rolePlay.closing.ja","に ちょっと さんせい","に いちぶ さんせい"],
  [1042,"conversation.lines.2.ja","すこし さんせい","いちぶは さんせい"],
  [1042,"teacher.segments.7.subtitleJa","すこし さんせい","いちぶは さんせい"],
  [1044,"conversation.lines.4.ja","すこし さんせい","いちぶは さんせい"],
  [1047,"conversation.lines.3.ja","すこし さんせい","いちぶは さんせい"],
  [1047,"teacher.segments.7.subtitleJa","すこし さんせい","いちぶは さんせい"],
  [1049,"conversation.lines.2.ja","すこし さんせい","いちぶは さんせい"],
  [1049,"teacher.segments.6.subtitleJa","すこし さんせい","いちぶは さんせい"],
  [1050,"conversation.lines.2.ja","すこし さんせい","いちぶは さんせい"],
  [1050,"teacher.segments.7.subtitleJa","すこし さんせい","いちぶは さんせい"],
  [963,"teacher.segments.7.subtitleJa","「じめんの したの とけた いわよ。","ビリモ「じめんの したの とけた いわよ。"],
  [942,"teacher.segments.9.subtitleJa","eastnorth とは","east north とは"],
  [942,"teacher.segments.18.subtitleJa","A、eastnorth。","A、east north。"],
  [71,"teacher.segments.18.subtitleJa","あたったかな？eleven","あたったかな？ eleven"],
];

/** ランダム 25 レッスン（L453 の 過去形・L1182 port・L1020 ボート・L402 はなす 人・L948 ウマ） */
export const OPS_RANDOM = [
  [453,"teacher.segments.6.subtitleJa","えの なかの 人たち、てを たたいてる。","えの なかの 人たち、てを たたいたんだ。"],
  [453,"conversation.lines.2.ja","えの 人たち、てを たたいてる。","えの 人たち、てを たたいたんだ。"],
  [453,"conversation.lines.3.ja","うさぎみたいに はねてる。","うさぎみたいに はねたんだ。"],
  [1182,"teacher.segments.10.subtitleJa","export と おなじだね。","export（外へ はこぶ）と おなじ port だね。"],
  [1020,"teacher.segments.16.subtitleJa","いちばん よかったのは ボート。","いちばん よかったのは ボートに のった こと。"],
  [402,"teacher.segments.7.subtitleJa","かんぺき、ハル！ つぎは じゃがいもを あらって、キコ。","わたし「かんぺき、ハル！ つぎは じゃがいもを あらって、キコ。」 "],
  [948,"teacher.segments.20.subtitleJa","ラクダは 馬の 2ばい","ラクダは ウマの 2ばい"],
];

/** あたらしい みかた: クイズ・カードの 日本語の いみ（L879 パンやさん・〜 の もじ） */
export const OPS_VOCAB = [
  [879,"vocab.1.ja",null,"パンやさん"],
  [664,"vocab.1.ja","～","〜"],
  [790,"vocab.2.ja","～","〜"],
  [792,"vocab.0.ja","～","〜"],
  [800,"vocab.1.ja","～","〜"],
  [829,"vocab.2.ja","～","〜"],
  [829,"vocab.3.ja","～","〜"],
  [869,"vocab.3.ja","～","〜"],
];

/** [lesson, path, from, to]  from が null なら まるごと かえる */
export const OPS = [...OPS_AGREE, ...OPS_RANDOM, ...OPS_VOCAB];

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
