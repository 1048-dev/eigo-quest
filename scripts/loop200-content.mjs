// ループ 200: QA で 見つけた ないようの なおし（2かい うごかしても おなじ）
// node scripts/loop200-content.mjs [--dry]
// つくりかた: node .tmp/build200.mjs（.tmp/qa200a・qa200b・qa200c の 案から）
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

/** ループ 199 の 差分は きれい ＋ のこり（L85 nk・L1130 Frustrated・L435）＋ くりかえしの 黒板が 先生の 1文と ちがう 10 レッスン */
export const OPS_LEFTOVER = [
  [85,"teacher.segments.9.slide.items",null,["ck","ng","nk","duck","ring","pink"]],
  [1130,"teacher.segments.11.say","Frustrated. No extra e.","Frustrated. Three beats. Frus, trat, ed."],
  [1130,"teacher.segments.11.subtitleEn","Frustrated. No extra e.","Frustrated. Three beats. Frus, trat, ed."],
  [1130,"teacher.segments.11.subtitleJa","frustrated。よけいな e は ないよ。","frustrated。はくは みっつ。frus、trat、ed。"],
  [1130,"phonics.tipJa","frustrated（frus-trat-ed。よけいな e は ない ＝ イライラ する）","frustrated（frus-trat-ed。はくは みっつ ＝ イライラ する）"],
  [435,"teacher.segments.11.say","From below, into the basket!","Throw it into the basket!"],
  [435,"teacher.segments.11.subtitleEn","From below, into the basket!","Throw it into the basket!"],
  [435,"teacher.segments.11.subtitleJa","したから、かごの なかへ！","かごの なかに なげいれて！"],
  [702,"teacher.segments.14.slide.items",null,["I missed the train!"]],
  [702,"teacher.segments.15.slide.items",null,["When's the next one?"]],
  [706,"teacher.segments.14.slide.items",null,["What a view!"]],
  [706,"teacher.segments.15.slide.items",null,["I can see the mountains."]],
  [839,"teacher.segments.14.slide.items",null,["Mochi is a kind of rice cake."]],
  [839,"teacher.segments.15.slide.items",null,["I think you'll love it because it's soft and chewy."]],
  [886,"teacher.segments.16.slide.items",null,["One good point is that robots never get tired."]],
  [886,"teacher.segments.17.slide.items",null,["One problem is that they can break."]],
  [890,"teacher.segments.14.slide.items",null,["What do you think about technology?"]],
  [890,"teacher.segments.15.slide.items",null,["I think technology is helpful because it saves time."]],
  [890,"teacher.segments.16.slide.items",null,["However, we shouldn't use it too much."]],
  [899,"teacher.segments.14.slide.items",null,["This is a robot that waters flowers."]],
  [899,"teacher.segments.15.slide.items",null,["One good point is that it saves water."]],
  [899,"teacher.segments.16.slide.items",null,["Tess is a girl who invents robots."]],
  [950,"teacher.segments.15.slide.items",null,["This graph shows the rain in our desert town."]],
  [950,"teacher.segments.16.slide.items",null,["As you can see, it hardly ever rains in summer."]],
  [989,"teacher.segments.14.slide.items",null,["When the ground shakes, get under a desk."]],
  [989,"teacher.segments.15.slide.items",null,["If you hear a warning, go to high ground."]],
  [989,"teacher.segments.16.slide.items",null,["Make sure your kit is ready."]],
  [1018,"teacher.segments.14.slide.items",null,["On the first day, we visited the market."]],
  [1018,"teacher.segments.15.slide.items",null,["The best part was the boat ride."]],
  [1025,"teacher.segments.14.slide.items",null,["On the one hand, uniforms save time."]],
  [1025,"teacher.segments.15.slide.items",null,["On the other hand, students can't choose their clothes."]],
];

/** ランダム 25 レッスン（くりかえしの 黒板 L1199／L1090／L784／L1052／L1028／L696・L449・L617 だれが・L1090 金の ページ） */
export const OPS_RANDOM = [
  [1199,"teacher.segments.14.slide.items",null,["A little sad, but excited, too."]],
  [1199,"teacher.segments.15.slide.items",null,["Of course! It feels like yesterday."]],
  [1199,"teacher.segments.16.slide.items",null,["I feel happy, and a little nervous, too."]],
  [1090,"teacher.segments.16.slide.items",null,["My room was so quiet that I could hear the clock."]],
  [1090,"teacher.segments.8.say","Then the Storybook glows. Our second golden page!","Then the Storybook glows. Our second golden page! It says, Paint pictures with your words."],
  [1090,"teacher.segments.8.subtitleEn","Then the Storybook glows. Our second golden page!","Then the Storybook glows. Our second golden page! It says, Paint pictures with your words."],
  [1090,"teacher.segments.8.subtitleJa","2まいめの 金の ページ！","2まいめの 金の ページ！「ことばで 絵を かこう。」と かいて あるよ。"],
  [784,"teacher.segments.17.slide.items",null,["Since Sunday."]],
  [1052,"teacher.segments.16.slide.items",null,["They glow to ～."]],
  [1028,"teacher.segments.17.slide.items",null,["Stop it. That's not kind.","Are you OK?","Let's tell a teacher."]],
  [696,"teacher.segments.17.slide.items",null,["Yes, I have.","No, I haven't."]],
  [449,"teacher.segments.19.slide.items",null,["Riko is making a crown."]],
  [696,"teacher.segments.7.slide.items",null,["Yes, I have! I saw it two years ago.","Look out the window!","Now we've seen it, too!"]],
  [617,"teacher.segments.7.say","I didn't hear the phone! Then who ate the pie?","I didn't hear the phone! I say, Hmm. Then who ate the pie?"],
  [617,"teacher.segments.7.subtitleEn","I didn't hear the phone! Then who ate the pie?","I didn't hear the phone! I say, Hmm. Then who ate the pie?"],
  [617,"teacher.segments.7.subtitleJa"," じゃあ だれが パイを たべたの？ てがかりを さがしつづけよう。"," わたし「うーん。じゃあ だれが パイを たべたの？ てがかりを さがしつづけよう。」"],
  [487,"teacher.segments.6.say","Haru says, Here is tomorrow's weather.","Haru says, Good evening! Here is tomorrow's weather."],
  [487,"teacher.segments.6.subtitleEn","Haru says, Here is tomorrow's weather.","Haru says, Good evening! Here is tomorrow's weather."],
  [487,"teacher.segments.6.subtitleJa","ハルくん「あしたの てんきです。」","ハルくん「こんばんは！ あしたの てんきです。」"],
  [487,"teacher.segments.7.say","Birimo asks, Will it be clear tomorrow night?","Birimo asks, What about tomorrow night? Will it be clear?"],
  [487,"teacher.segments.7.subtitleEn","Birimo asks, Will it be clear tomorrow night?","Birimo asks, What about tomorrow night? Will it be clear?"],
  [487,"teacher.segments.7.subtitleJa","ビリモ「あしたの よるは はれるかな？」","ビリモ「あしたの よるは？ はれるかな？」"],
];

/** あたらしい みかた: 1つの レッスンの なかで じかん・きせつ・てんき・ばしょが くいちがわないか（136 → 0） */
export const OPS_SUB = [];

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
