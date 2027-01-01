// ループ 195: QA で 見つけた ないようの なおし（2かい うごかしても おなじ）
// node scripts/loop195-content.mjs [--dry]
// つくりかた: node .tmp/build195.mjs（.tmp/qa195a・qa195b・qa195c の 案から）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [];

/** レッスン いがいの JSON: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** レッスン まるごと: [lesson, from, to] */
export const DEEP_OPS = [];

/** 会話（conversation.lines）に 1ぎょう いれる: [lesson, index, line] */
export const LINE_INSERTS = [];

/** ループ 194 の 差分は きれい ＋ 字幕の くりかえし 9 ＋ こたえの 黒板を 先生が よむ（L455・L501・L539・L88・L1077） */
export const OPS_LEFTOVER = [
  [228,"teacher.segments.12.subtitleJa","フライパンを ふって！ フライパンを ふって！","フライパンを ふって！"],
  [242,"teacher.segments.11.subtitleJa","おもいよ！ おもいよ！","おもいよ！"],
  [245,"teacher.segments.11.subtitleJa","ワン、ワン！ ワン、ワン！","ワン、ワン！"],
  [247,"teacher.segments.11.subtitleJa","ボールを けって！ ボールを けって！","ボールを けって！"],
  [253,"teacher.segments.11.subtitleJa","ぴょん、ぴょん！ ぴょんぴょん！","ぴょんぴょん！"],
  [254,"teacher.segments.12.subtitleJa","はい、チーズ！ はい、チーズ！","はい、チーズ！"],
  [297,"teacher.segments.7.subtitleJa","みんなで おじぎ！ みんなで おじぎ！","みんなで おじぎ！"],
  [325,"teacher.segments.5.subtitleJa","サプライズ！ サプライズ！","サプライズ！"],
  [357,"teacher.segments.0.subtitleJa","おおきな ケーキ！ おおきな ケーキ！","おおきな ケーキ！"],
  [455,"teacher.segments.19.say","It's B, weren't! We means","It's B! It was dark, but we weren't scared. We means"],
  [455,"teacher.segments.19.subtitleEn","It's B, weren't! We means","It's B! It was dark, but we weren't scared. We means"],
  [455,"teacher.segments.19.subtitleJa","こたえは B、weren't！","こたえは B！「くらかったけど、わたしたちは こわく なかった。」"],
  [501,"teacher.segments.19.say","It's B! Long ago is the past","It's B! Long ago, people saw pictures in the stars. Long ago is the past"],
  [501,"teacher.segments.19.subtitleEn","It's B! Long ago is the past","It's B! Long ago, people saw pictures in the stars. Long ago is the past"],
  [501,"teacher.segments.19.subtitleJa","こたえは B！ long ago","こたえは B！「むかし、ひとびとは ほしの なかに えを みました。」 long ago"],
  [539,"teacher.segments.18.say","It's B! As blue as","It's B! The lake is as blue as the sky. As blue as"],
  [539,"teacher.segments.18.subtitleEn","It's B! As blue as","It's B! The lake is as blue as the sky. As blue as"],
  [539,"teacher.segments.18.subtitleJa","こたえは B！ as blue as","こたえは B！「みずうみは そらと おなじくらい あおい。」 as blue as"],
  [88,"teacher.segments.18.say","Do you like tennis? わたしは","Do you like tennis? Yes, I do. I play tennis. わたしは"],
  [88,"teacher.segments.18.subtitleEn","Do you like tennis? Bingo!","Do you like tennis? Yes, I do. I play tennis. Bingo!"],
  [88,"teacher.segments.18.subtitleJa","こたえは「テニスは すき？」。","こたえは「テニスは すき？」。「うん、すき。テニスを するよ。」"],
  [1077,"teacher.segments.7.say","in the ocean. Haru looks at the glowing fish outside. We need","in the ocean. Scientists have found plastic even in the deepest trench. Haru says, we need"],
  [1077,"teacher.segments.7.subtitleEn","in the ocean. Haru looks at the glowing fish outside. We need","in the ocean. Scientists have found plastic even in the deepest trench. Haru says, we need"],
  [1077,"teacher.segments.7.subtitleJa","ながれて いくの。ハルくんが そとの 光る さかなを 見て、「この","ながれて いくの。いちばん ふかい かいこうでも プラスチックが 見つかって いるんだよ。ハルくんが いうよ。「この"],
];

/** ランダム 25 レッスン（「あなたの ばん」・くりかえしの 黒板） */
export const OPS_RANDOM = [
  [640,"teacher.segments.17.slide.items",null,["This is ～. He's a ～.","He likes ～."]],
  [627,"teacher.segments.17.slide.items",null,["I like ～.","because ～"]],
  [1027,"teacher.segments.17.slide.items",null,["How about sharing the ball?","Why don't we play together?"]],
  [1193,"teacher.segments.17.slide.items",null,["Long ago, I didn't know any English.","Now, I can read stories!"]],
  [904,"teacher.segments.18.slide.items",null,["Which do you like better?","I like kites!","I like both!"]],
  [1193,"teacher.segments.15.slide.items",null,["I vote for Kiko."]],
  [1193,"teacher.segments.16.slide.items",null,["Mistakes help us learn."]],
  [1054,"teacher.segments.15.slide.items",null,["The water pushes harder and harder as you go deeper."]],
  [1054,"teacher.segments.16.slide.items",null,["Because many of them have soft bodies and no air sacs."]],
];

/** あたらしい みかた: レッスンの めあて（testPoints・grammar・recap・ロールプレイの goalJa）と ほんとうに ならう ことが ちがう */
export const OPS_SUB = [
  [755,"school.testPoints.0","（ふりかえり: I enjoy ～ing. / I'm good at ～ing.）",""],
  [760,"school.testPoints.0","（ふりかえり: nervous・excited・bored・proud）","（ふりかえり: excited・bored・proud）"],
  [930,"school.testPoints.0","used to / was built / had already を","used to / was built を"],
  [959,"school.testPoints.0","so that / the graph shows / because of / as a result を つかいわけて","so that / the graph shows を つかって"],
  [960,"school.testPoints.0","hardly ever / so that / the graph shows / because of / as a result を","so that / because of を"],
  [990,"school.testPoints.0","make sure / as soon as / unless / How can we help? を","make sure / as soon as を"],
  [1010,"school.testPoints.0","I'm afraid ～. / Could you ～ instead? で","I'm afraid ～. ― I'm so sorry. We'll ～. で"],
  [1016,"school.testPoints.0","（Dear ～, / Best wishes, の かたちも）","（Dear ～, / We look forward to hearing from you. の かたちも）"],
  [1020,"school.testPoints.0","Could you ～? / Would you mind ～ing? / I'm afraid ～. / Thank you for ～. を","Could you ～? / Could we have ～, please? を"],
  [615,"school.testPoints.1","（Hold on, please. / Can I take a message? / Could you tell her ～?）","（Can I take a message? / Could you tell her ～?）"],
  [620,"school.testPoints.1","てがかりを じゅんばんに ならべて はなせる（First / Then / So）","てがかりを つなげて、So ～ didn't ～. で けつろんを いえる"],
  [345,"school.testPoints.0","What time と Where を つかって","じかん（at seven）や ばしょ（in the park）を いれて"],
  [345,"school.topic","（What time / Where）","（じかん・ばしょ）"],
  [375,"school.testPoints.1","（goes, does, has）","（gets, washes, studies, goes）"],
  [479,"school.testPoints.0","What / Where / Who did you ～?","What / Where did you ～?"],
  [479,"school.grammar","What / Where / Who did you ～?・How was ～?・Did you ～?","What / Where did you ～?・Did you ～? ― Yes, I did."],
  [766,"school.grammar","Say it like you're ～.","Try this line: ～."],
  [15,"school.grammar","Touch your ～. / What's this? / I'm sorry.","Touch your ～. / Emma says, ～. / My turn!"],
  [195,"school.grammar","My favorite subject is ～.","This is my dream schedule."],
  [330,"school.grammar","My best memory is ～. / We had ～. / I want to be ～ because ～. / I want to join ～. / Thank you for ～.","My best memory is ～. / My dream is to be ～. / Thank you for ～."],
  [428,"recap.highlightsJa.1","behind・in front of・next to・between の まとめ","between・next to・behind（ばしょの ことば）"],
  [516,"recap.highlightsJa.1","more beautiful / more exciting","more beautiful than ～ / Which ～ is more beautiful?"],
  [53,"conversation.aiTask.goalJa","Stop! / Go! / Wait! を","Stop! / Look left and right. / Go! を"],
  [164,"conversation.aiTask.goalJa","Go straight. / Turn right. / Turn left. を つなげて","Go straight and turn left. の ように つなげて"],
  [170,"conversation.aiTask.goalJa","I go to school. / I go to bed. を","I go to school. / I go home. を"],
  [368,"conversation.aiTask.goalJa","ビリモの すきな もの・にがてな ものを きいて、He likes ～. / He doesn't like ～. と いってみよう","ビリモと、にがてな ものを He doesn't like ～. / I don't like ～. で いってみよう。こわがる ビリモには Don't worry. と いおう"],
  [428,"conversation.aiTask.goalJa","とりや どうぶつの ばしょを between / behind / in front of / next to で いってみよう","とりの ばしょを between ～ and ～ で いって、Where is the bird now? と きいてみよう"],
  [569,"conversation.aiTask.goalJa","First / Next / Finally で いい、","First, ～. で はじめて、"],
  [625,"conversation.aiTask.goalJa","First, / Then, / Also, で","First, / Then, で"],
  [658,"conversation.aiTask.goalJa","It's about ～. / The main character is ～. / You should","It's about ～. / You should"],
  [689,"conversation.aiTask.goalJa","If ～, ～. / Plants need ～. の なかから 3つ えらんで、","If ～, ～. を つかって、"],
  [690,"conversation.aiTask.goalJa","/ The result was ～. /","/ The seed needed ～. /"],
  [708,"conversation.aiTask.goalJa","と ていねいに きいて、ビリモの こたえに Thank you. と こたえよう","と ていねいに きいて、こうたいしたら No, it isn't. Please sit down. と こたえよう"],
  [959,"conversation.aiTask.goalJa","so that ～ / The graph shows ～ / because of ～ / As a result, ～ を","so that ～ / The graph shows ～ を"],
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
