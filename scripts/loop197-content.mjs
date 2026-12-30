// ループ 197: QA で 見つけた ないようの なおし（2かい うごかしても おなじ）
// node scripts/loop197-content.mjs [--dry]
// つくりかた: node .tmp/build197.mjs（.tmp/qa197a・qa197b・qa197c の 案から）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  [4,111,"T(\"Look at my pencil! Long or short?\", \"わたしの えんぴつを みて！ ながい？ みじかい？\"","T(\"Look at my tiny pencil! Long or short?\", \"わたしの ちいさな えんぴつを みて！ ながい？ みじかい？\""],
];

/** レッスン いがいの JSON: [file, from（1か所だけ）, to] */
export const FILE_OPS = [
  ["content/yearly/stage-5.json","\"A packed lunch.\"","\"A lunch from home.\""],
];

/** レッスン まるごと: [lesson, from, to] */
export const DEEP_OPS = [];

/** 会話（conversation.lines）に 1ぎょう いれる: [lesson, index, line] */
export const LINE_INSERTS = [];

/** ループ 196 の 差分は きれい ＋ のこり（L763／L765 フォニックスの 黒板・L539 s18・L125 字幕） */
export const OPS_LEFTOVER = [
  [763,"teacher.segments.9.say","Wait… what's that sound?","Wait… what's that sound? asked the knight."],
  [763,"teacher.segments.9.subtitleEn","Wait… what's that sound?","Wait… what's that sound? asked the knight."],
  [763,"teacher.segments.9.subtitleJa","「まって… あの おとは なに？」","「まって… あの おとは なに？」と きしが きいた。"],
  [763,"teacher.segments.19.slide.items",null,["…","Wait… what's that sound?"]],
  [765,"teacher.segments.9.say","The door is… locked! Long pause!","The door is… locked! said the bird. Long pause!"],
  [765,"teacher.segments.9.subtitleEn","The door is… locked! Long pause!","The door is… locked! said the bird. Long pause!"],
  [765,"teacher.segments.9.subtitleJa","「ドアに… かぎが かかってる！」 ながい","「ドアに… かぎが かかってる！」と ことり。ながい"],
  [539,"teacher.segments.18.say","Perfect! I think so, too!","Perfect! Did you get it?"],
  [539,"teacher.segments.18.subtitleEn","Perfect! I think so, too!","Perfect! Did you get it?"],
  [539,"teacher.segments.18.subtitleJa","かんぺき！ わたしも そう おもう！","かんぺき！ わかったかな？"],
  [125,"teacher.segments.9.subtitleJa","re-st、ba-nd、sta-mp、du-st。",""],
];

/** ランダム 25 レッスン（だれが いったか・クイズの こたえ・黒板） */
export const OPS_RANDOM = [
  [1092,"teacher.segments.7.say","I wish I could talk to animals. That's a kind wish!","I wish I could talk to animals. Riko says, That's a kind wish!"],
  [1092,"teacher.segments.7.subtitleEn","I wish I could talk to animals. That's a kind wish!","I wish I could talk to animals. Riko says, That's a kind wish!"],
  [1092,"teacher.segments.7.subtitleJa","「やさしい ねがいだね！」","リコちゃん「やさしい ねがいだね！"], // ループ 251 で「見て、水が きらきら！」も リコの「…」に
  [1007,"teacher.segments.7.say","Birimo says, I'm sorry.","At the front desk, Birimo says, I'm sorry."],
  [1007,"teacher.segments.7.subtitleEn","Birimo says, I'm sorry.","At the front desk, Birimo says, I'm sorry."],
  [1007,"teacher.segments.7.subtitleJa","しらべて いただけますか？」「もうしわけ","しらべて いただけますか？」 フロントの やくは ビリモ。「もうしわけ"],
  [887,"teacher.segments.8.say","look far away. That's right.","look far away. I say, That's right."],
  [887,"teacher.segments.8.subtitleEn","look far away. That's right.","look far away. I say, That's right."],
  [887,"teacher.segments.8.subtitleJa","その とおり。とおくを 見て、めを やすめましょう。","わたし「その とおり。とおくを 見て、めを やすめましょう。」"],
  [398,"teacher.segments.18.say","ten thousand yen. What do you say?","ten thousand yen. You have only one thousand yen. What do you say?"],
  [398,"teacher.segments.18.subtitleEn","ten thousand yen. What do you say?","ten thousand yen. You have only one thousand yen. What do you say?"],
  [398,"teacher.segments.18.subtitleJa","10000えん。なんて いう？","10000えん。でも もって いるのは 1000えん だけ。なんて いう？"],
  [1049,"teacher.segments.14.slide.items",null,["On the one hand, I'm sad to leave."]],
  [1049,"teacher.segments.15.slide.items",null,["On the other hand, I'm excited about our next adventure."]],
  [1049,"teacher.segments.16.slide.items",null,["We learned to listen to both sides."]],
  [1049,"teacher.segments.10.slide.items",null,["Saturday","provide","port","We clean on Saturday","transport"]],
  [993,"teacher.segments.16.slide.items",null,["Can we sit together? ― Of course."]],
  [770,"teacher.segments.7.slide.items",null,["Good, but say it with more feeling. The dragon is very surprised.","Let's try that scene again. From the top!"]],
  [130,"teacher.segments.8.subtitleEn","Sound review! nt, lk, ft. Sent.","Sound review! Sent."],
  [1092,"school.topic","ねがいの 泉","ねがいの いど"],
];

/** あたらしい みかた: アメリカ英語の ことばと いいかた（exclamation point・new term・packed lunch・' ' → “ ”） */
export const OPS_SUB = [
  [258,"teacher.segments.0.say","It's the first day of the new term.","Let's pretend it's our first day back at school."],
  [258,"teacher.segments.0.subtitleEn","It's the first day of the new term.","Let's pretend it's our first day back at school."],
  [258,"teacher.segments.0.subtitleJa","きょうから あたらしい がっき。","2がっきの さいしょの ひの つもりで いこう。"],
  [258,"conversation.scene","The first day of the second term on the Sky Continent","The first day back at school after summer vacation, on the Sky Continent"],
  [753,"teacher.segments.9.say","exclamation mark","exclamation point"],
  [753,"teacher.segments.9.subtitleEn","exclamation mark","exclamation point"],
  [754,"teacher.segments.10.say","exclamation mark","exclamation point"],
  [754,"teacher.segments.10.subtitleEn","exclamation mark","exclamation point"],
  [762,"phonics.sounds.1",null,"exclamation point"],
  [762,"teacherScript","exclamation mark","exclamation point"],
  [762,"teacher.segments.9.say","exclamation mark","exclamation point"],
  [762,"teacher.segments.9.subtitleEn","exclamation mark","exclamation point"],
  [762,"teacher.segments.9.slide.items.3",null,"exclamation point"],
  [762,"teacher.segments.20.say","exclamation mark","exclamation point"],
  [762,"teacher.segments.20.subtitleEn","exclamation mark","exclamation point"],
  [764,"phonics.sounds.1",null,"exclamation point"],
  [764,"teacher.segments.9.slide.items.3",null,"exclamation point"],
  [765,"phonics.sounds.0",null,"exclamation point"],
  [765,"teacherScript","exclamation mark","exclamation point"],
  [776,"phonics.sounds.2",null,"exclamation point"],
  [776,"teacherScript","exclamation mark","exclamation point"],
  [776,"teacher.segments.9.say","exclamation mark","exclamation point"],
  [776,"teacher.segments.9.subtitleEn","exclamation mark","exclamation point"],
  [776,"teacher.segments.9.slide.items.2",null,"exclamation point"],
  [779,"phonics.sounds.2",null,"exclamation point"],
  [779,"teacherScript","exclamation mark","exclamation point"],
  [779,"teacher.segments.8.say","exclamation mark","exclamation point"],
  [779,"teacher.segments.8.subtitleEn","exclamation mark","exclamation point"],
  [779,"teacher.segments.8.slide.items.4",null,"exclamation point"],
  [651,"teacherScript","exclamation mark","exclamation point"],
  [651,"teacherScript","exclamation mark","exclamation point"],
  [652,"teacherScript","exclamation mark","exclamation point"],
  [654,"teacherScript","exclamation mark","exclamation point"],
  [175,"conversation.lines.0.en","'The Little Cat.'","“The Little Cat.”"],
  [175,"teacher.segments.6.say","'The Little Cat.'","“The Little Cat.”"],
  [175,"teacher.segments.6.subtitleEn","'The Little Cat.'","“The Little Cat.”"],
  [175,"teacher.segments.6.slide.items.0","'The Little Cat.'","“The Little Cat.”"],
  [175,"teacher.segments.19.say","'The Little Cat.'","“The Little Cat.”"],
  [175,"teacher.segments.19.subtitleEn","'The Little Cat.'","“The Little Cat.”"],
  [642,"conversation.lines.4.en","'Help!'","“Help!”"],
  [642,"teacher.segments.7.slide.items.0","'Help!'","“Help!”"],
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
