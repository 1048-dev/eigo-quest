// ループ 196: QA で 見つけた ないようの なおし（2かい うごかしても おなじ）
// node scripts/loop196-content.mjs [--dry]
// つくりかた: node .tmp/build196.mjs（.tmp/qa196a・qa196b・qa196c の 案から）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  [3,78,"\"OK! Mix, mix... wow!\", \"いいよ！ まぜ まぜ… わあ！\"","\"OK! Mix, mix... wow! It's green!\", \"いいよ！ まぜ まぜ… わあ！ みどりに なった！\""],
  [3,78,"\"OK! Mix, mix... oh!\", \"いいよ！ まぜ まぜ… あっ！\"","\"OK! Mix, mix... oh! It's pink!\", \"いいよ！ まぜ まぜ… あっ！ ピンクに なった！\""],
  [3,78,"\"OK! Mix, mix... look!\", \"いいよ！ まぜ まぜ… みて！\"","\"OK! Mix, mix... look! It's purple!\", \"いいよ！ まぜ まぜ… みて！ むらさきに なった！\""],
  [3,78,"T(\"Look at the paint! What color is it?\", \"えのぐを みて！ なにいろに なった？\", [\n      [\"It's green!\", \"みどり だよ！\", \"Yes! Blue and yellow make green!\", \"そう！ あおと きいろで みどり！\"],\n      [\"It's pink!\", \"ピンク だよ！\", \"Yes! Red and white make pink!\", \"そう！ あかと しろで ピンク！\"],\n      [\"It's purple!\", \"むらさき だよ！\", \"Yes! Red and blue make purple!\", \"そう！ あかと あおで むらさき！\"],","T(\"Look! Birimo mixed red and white. What color is it?\", \"みて！ ビリモが あかと しろを まぜたよ。なにいろに なった？\", [\n      [\"It's pink!\", \"ピンク だよ！\", \"Yes! Red and white make pink!\", \"そう！ あかと しろで ピンク！\"],\n      [\"It's orange!\", \"オレンジ だよ！\", \"Oops! Red and yellow make orange. This is pink!\", \"おしい！ あかと きいろで オレンジ。これは ピンクだよ！\"],"],
  [6,171,"T(\"And then? Ham or cheese?\", \"そのあとは？ ハム？ チーズ？\", [","T(\"And then? What's next?\", \"そのあとは？ つぎは なに？\", ["],
  [6,171,"[\"Then, put on ham and cheese!\", \"それから、ハムと チーズを のせよう。\", \"Both! Yummy!\", \"りょうほう！ おいしそう！\"]","[\"Then, put on the tomatoes.\", \"それから、トマトを のせよう。\", \"Red tomatoes! Yummy!\", \"あかい トマト！ おいしそう！\"]"],
  [30,896,"ワナは ウォント トゥの こと","ワナは ワント トゥの こと"],
];

/** レッスン いがいの JSON: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** レッスン まるごと: [lesson, from, to] */
export const DEEP_OPS = [];

/** 会話（conversation.lines）に 1ぎょう いれる: [lesson, index, line] */
export const LINE_INSERTS = [];

/** ループ 195 の 差分は きれい ＋ のこり（L609 grammar・L4／L114 goalJa・L959 砂漠・L78／L171 ロールプレイ） */
export const OPS_LEFTOVER = [
  [609,"school.grammar"," / Next to the ～, there's ～.",""],
  [609,"school.testPoints.1","On the left / On the right / Next to で","On the left / On the right で"],
  [4,"conversation.aiTask.goalJa","（happy, sad, hungry, sleepy）","（happy, hungry, sleepy）"],
  [114,"conversation.aiTask.goalJa","（long / big / small / fast / いろ）","（big / small / long / いろ）"],
  [959,"school.testPoints.0","たいようの砂漠で","たいようの さばくで"],
];

/** ランダム 25 レッスン（こたえの 文・だれが いったか・黒板） */
export const OPS_RANDOM = [
  [481,"teacher.segments.18.say","It's A! After going to,","It's A! I'm going to find the brightest star. After going to,"],
  [481,"teacher.segments.18.subtitleEn","It's A! After going to,","It's A! I'm going to find the brightest star. After going to,"],
  [481,"teacher.segments.18.subtitleJa","こたえは A！ going to","こたえは A！「いちばん あかるい ほしを みつけるよ。」 going to"],
  [481,"teacher.segments.18.slide.items",null,["I'm going to find the brightest star."]],
  [455,"teacher.segments.6.say","Was it dark inside? Yes, it was.","Was it dark inside? Haru says, Yes, it was."],
  [455,"teacher.segments.6.subtitleEn","Was it dark inside? Yes, it was.","Was it dark inside? Haru says, Yes, it was."],
  [481,"teacher.segments.7.say","Are we going to stay here? Yes.","Are we going to stay here? I say, Yes."],
  [481,"teacher.segments.7.subtitleEn","Are we going to stay here? Yes.","Are we going to stay here? I say, Yes."],
  [481,"teacher.segments.7.subtitleJa","「ここに いる よてい？」「ええ。","「ここに いる よてい？」 わたし「ええ。"],
  [854,"teacher.segments.14.slide.items",null,["Let's vote."]],
  [854,"teacher.segments.16.slide.items",null,["Most people chose the park.","It's decided!"]],
  [854,"teacher.segments.19.slide.items",null,["Most people chose the park."]],
  [591,"teacher.segments.6.slide.items",null,["The baker at Sunrise Harbor gets up very early.","My new friend lives by the sea. She plays the drums."]],
  [255,"teacher.segments.14.slide.items",null,["Where do you want to go?"]],
  [255,"teacher.segments.20.slide.items",null,["Where do you want to go?","Let's go to ～.","You can ～."]],
  [860,"teacher.segments.15.slide.items",null,["What's the best part of your job?"]],
  [831,"teacher.segments.17.slide.items",null,["I liked the Theater of Echoes the best."]],
  [878,"teacher.segments.19.slide.title",null,"Answer"],
  [878,"teacher.segments.8.slide.title",null,"Point"],
  [1105,"teacher.segments.17.slide.items",null,["Once, in a land beyond the sea, there lived…"]],
];

/** あたらしい みかた: フォニックスが アメリカ英語で ただしいか（was・want・auto-・A の よみ・フォニックスの 黒板） */
export const OPS_SUB = [
  [306,"teacher.segments.9.say","The A sounds almost like o.","The A sounds like the U in cup."],
  [306,"teacher.segments.9.subtitleEn","The A sounds almost like o.","The A sounds like the U in cup."],
  [306,"teacher.segments.9.subtitleJa","a が「オ」に ちかい おと。","a は cup の u の ような みじかい「ア」の おと。"],
  [306,"phonics.tipJa","a が「オ」に ちかい おと。","a は cup の u の ような みじかい「ア」の おと。"],
  [303,"phonics.tipJa","wanted（ウォンティド）","wanted（ワンティド）"],
  [351,"phonics.tipJa","want（ウォント）","want（ワント）"],
  [871,"phonics.tipJa","auto は「オートウ」と はっきり いおう。","auto の au は「オー」と のばして いおう。"],
  [875,"phonics.tipJa","の auto を「オートウ」と はっきり いい、","の au を「オー」と のばして いい、"],
  [900,"teacher.segments.9.subtitleJa","それから エー、アイ。","それから エイ、アイ。"],
  [900,"phonics.tipJa","AI（エー・アイと 1もじずつ）","AI（エイ・アイと 1もじずつ）"],
  [85,"teacher.segments.10.slide.items",null,["ring","pink"]],
  [116,"teacher.segments.9.slide.items",null,["hotdog","bathtub","laptop"]],
  [118,"teacher.segments.9.slide.items",null,["drumstick","handstand","gumdrop"]],
  [119,"teacher.segments.9.slide.items",null,["shellfish","hilltop","dustpan"]],
  [125,"teacher.segments.9.slide.items",null,["stamp"]],
  [244,"teacher.segments.9.slide.items",null,["ar","garden","market"]],
  [341,"teacher.segments.10.slide.items",null,["wake","ride","home"]],
  [761,"teacher.segments.10.slide.items",null,["\"I'll be the narrator,\" said Haru.","Kiko said, \"I have an idea.\""]],
  [791,"teacher.segments.10.slide.items",null,["for many years","for a long time","for six months"]],
  [794,"teacher.segments.10.slide.items",null,["for a week","since lunch"]],
  [975,"teacher.segments.9.slide.items",null,["-proof","-ency","waterproof","fireproof","emergency"]],
  [1034,"teacher.segments.10.slide.items",null,["I want the small poster","It's near the library"]],
  [1136,"teacher.segments.10.slide.items",null,["Oh no","creative"]],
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
