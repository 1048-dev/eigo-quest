// ループ 205: QA で 見つけた ないようの なおし（2かい うごかしても おなじ）
// node scripts/loop205-content.mjs [--dry]
// つくりかた: node .tmp/build205.mjs（.tmp/qa205a・qa205b・qa205c の 案から）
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

/** ループ 204 の のこり（L1048 会話の じゅん・L847〜850 Move your hand）・L1101〜1200 の 10 レッスン（だれが いったか・ちゃん／くん） */
export const OPS_LEFTOVER = [
  [1048,"conversation.lines.4.speaker",null,"Kiko"],
  [1048,"conversation.lines.4.en",null,"I see your point. Maybe families can take turns during vacation."],
  [1048,"conversation.lines.4.ja",null,"言いたい ことは わかるよ。休みの あいだは かぞくで じゅんばんに せわを すれば いいかも。"],
  [1048,"conversation.lines.5.speaker",null,"Birimo"],
  [1048,"conversation.lines.5.en",null,"I'm on the No Team! Some schools have no space, so a plant box in each classroom could be another idea."],
  [1048,"conversation.lines.5.ja",null,"ぼくは はんたいチーム！ ばしょが ない 学校も あるから、きょうしつごとの プランターも いい かんがえだと 思う。"],
  [1104,"teacher.segments.7.say","What else did you change? I cut","What else did you change? Riko says, I cut"],
  [1104,"teacher.segments.7.subtitleEn","What else did you change? I cut","What else did you change? Riko says, I cut"],
  [1104,"teacher.segments.7.subtitleJa","かえたの？」 「いらない","かえたの？」 リコちゃん「いらない"],
  [1118,"teacher.segments.7.say","listen? I just want you to listen, please. Sure.","listen? Birimo says, I just want you to listen, please. Riko says, Sure."],
  [1118,"teacher.segments.7.subtitleEn","listen? I just want you to listen, please. Sure.","listen? Birimo says, I just want you to listen, please. Riko says, Sure."],
  [1118,"teacher.segments.7.subtitleJa","「ただ きいて くれれば いいよ。」「うん。","ビリモ「ただ きいて くれれば いいよ。」 リコちゃん「うん。"],
  [1171,"teacher.segments.20.subtitleJa","このあと キコと","このあと キコちゃんと"],
  [1173,"teacher.segments.20.subtitleJa","このあと ハルと","このあと ハルくんと"],
  [1174,"teacher.segments.20.subtitleJa","このあと リコと","このあと リコちゃんと"],
  [1175,"teacher.segments.20.subtitleJa","このあと キコと","このあと キコちゃんと"],
  [1177,"teacher.segments.20.subtitleJa","このあと ハルと","このあと ハルくんと"],
  [1178,"teacher.segments.20.subtitleJa","このあと リコと","このあと リコちゃんと"],
  [1179,"teacher.segments.20.subtitleJa","このあと キコと","このあと キコちゃんと"],
  [847,"teacher.segments.9.say","Hand from your mouth!","Move your hand from your mouth!"],
  [847,"teacher.segments.9.subtitleEn","Hand from your mouth!","Move your hand from your mouth!"],
  [848,"teacher.segments.9.say","Hand from your mouth!","Move your hand from your mouth!"],
  [848,"teacher.segments.9.subtitleEn","Hand from your mouth!","Move your hand from your mouth!"],
  [849,"teacher.segments.9.say","Hand from your mouth!","Move your hand from your mouth!"],
  [849,"teacher.segments.9.subtitleEn","Hand from your mouth!","Move your hand from your mouth!"],
  [850,"teacher.segments.9.say","Hand from your mouth!","Move your hand from your mouth!"],
  [850,"teacher.segments.9.subtitleEn","Hand from your mouth!","Move your hand from your mouth!"],
];

/** ランダム 25 レッスン（L1002／L1122 だれが こたえたか・L1093／L894／L533 黒板と 声） */
export const OPS_RANDOM = [
  [1002,"teacher.segments.6.say","Haru? Not at all!","Haru? Haru says, Not at all!"],
  [1002,"teacher.segments.6.subtitleEn","Haru? Not at all!","Haru? Haru says, Not at all!"],
  [1002,"teacher.segments.6.subtitleJa","もらえる？」「もちろん","もらえる？」 ハルくん「もちろん"],
  [1002,"teacher.segments.7.say","curtains? Not at all.","curtains? Riko says, Not at all."],
  [1002,"teacher.segments.7.subtitleEn","curtains? Not at all.","curtains? Riko says, Not at all."],
  [1002,"teacher.segments.7.subtitleJa","もらえる？」「ぜんぜん","もらえる？ 日が 目に はいって まぶしいの。」 リコちゃん「ぜんぜん"], // ループ 251 で 字幕に 1 文 たした,
  [1122,"teacher.segments.7.say","Are you OK now? Better.","Are you OK now? Riko says, Better."],
  [1122,"teacher.segments.7.subtitleEn","Are you OK now? Better.","Are you OK now? Riko says, Better."],
  [1122,"teacher.segments.7.subtitleJa","だいじょうぶ？」「さっきより","だいじょうぶ？」 リコちゃん「さっきより"],
  [1093,"teacher.segments.6.say","Riko says, I would open the door to a secret garden. Why? Because","Riko says, If I found a magic key, I would open the door to a secret garden. Kiko asks, Why would you do that? Riko says, Because"],
  [1093,"teacher.segments.6.subtitleEn","Riko says, I would open the door to a secret garden. Why? Because","Riko says, If I found a magic key, I would open the door to a secret garden. Kiko asks, Why would you do that? Riko says, Because"],
  [1093,"teacher.segments.6.subtitleJa","リコちゃん「ひみつの にわの ドアを あけるわ。」 「どうして？」 「ずっと","リコちゃん「もし まほうの かぎを 見つけたら、ひみつの にわの ドアを あけるわ。」 キコちゃん「どうして そう するの？」 リコちゃん「ずっと"],
  [894,"teacher.segments.16.say",null,"What will happen if we save energy? We'll need less power."],
  [894,"teacher.segments.16.subtitleEn",null,"What will happen if we save energy? We'll need less power."],
  [894,"teacher.segments.16.subtitleJa",null,"「エネルギーを せつやく したら どう なる？ ― つかう でんきが へるよ。」"],
  [894,"teacher.segments.7.say","Nova says, We'll","Birimo says, We'll"],
  [894,"teacher.segments.7.subtitleEn","Nova says, We'll","Birimo says, We'll"],
  [894,"teacher.segments.7.subtitleJa","ノバ「つかう","ビリモ「つかう"],
  [533,"teacher.segments.7.say","Riko says, In picture B, the tent is untidy.","Riko says, And look at the tent. In picture B, it's untidy. There are shoes everywhere!"],
  [533,"teacher.segments.7.subtitleEn","Riko says, In picture B, the tent is untidy.","Riko says, And look at the tent. In picture B, it's untidy. There are shoes everywhere!"],
  [533,"teacher.segments.7.subtitleJa","リコちゃん「Bの えでは テントが ちらかってる。」","リコちゃん「それに テントを みて。Bの えでは ちらかってる。くつが あちこちに ある！」"],
  [533,"teacher.segments.7.slide.items",null,["And look at the tent. In picture B, it's untidy. There are shoes everywhere!","That's unusual! Who left their shoes there?","Maybe it was you, Birimo!"]], // ループ 232: 2 回 よまない
  [486,"teacher.segments.7.slide.items",null,["I think it will. The clouds are dark.","I don't think so. The wind is strong. It will blow the clouds away.","I hope Birimo is right!"]],
  [840,"teacher.segments.7.slide.items",null,["We finished Stage 3! Thank you, Iris! Thank you, everyone!","Next stop, the Lighthouse of Ideas!","Do they have snacks there?"]],
  [1080,"teacher.segments.7.slide.items",null,["How big are their eyes?","As big as dinner plates!","Do giant squid sleep?","I'm not sure. Scientists are still finding out."]],
];

/** あたらしい みかた: 発音の せつめい（音節・韻・つよさ・よまない 字・-ed／-s）→ L174 tube だけ */
export const OPS_SUB = [
  [174,"phonics.tipJa","tub と tube も くらべよう！","tub と tube も くらべよう！ tube は「トゥーブ」（t の あとの u_e は「ウー」）。"],
  [174,"teacher.segments.10.subtitleJa","tub と tube。","tub と tube。tube は「トゥーブ」。"],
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
