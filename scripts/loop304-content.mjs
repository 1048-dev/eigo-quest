// ループ 304: 32 かいめの ランダム QA（22 レッスン）の なおし（声 0・字幕だけ）
//  - L422／L443／L468／L507／L511／L521／L541／L634／L746／L818／L860／L895／L916／L1112／L1172: ことばを レッスンの ほかと おなじに
//  - L464／L533／L818: こえで よむ 英語に 日本語を つける・L541 エコーバレー → こだまの たに
// node scripts/loop304-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [


];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */
const S = (n) => `teacher.segments.${n}.subtitleJa`;
export const OPS = [
  // L521 s20: 「はは バナナくらい」 reads as laughter "haha"; match s15/s19 「その はの ながさは バナナと おなじくらい！」 (owner loop266:249)
  [521, "teacher.segments.20.subtitleJa", "「この きょうりゅうは バスくらい おおきかった。」「はは バナナくらい ながい！」", "「この きょうりゅうは バスと おなじくらい おおきかった。」「その はの ながさは バナナと おなじくらい！」"],
  // L464 s20: voice ends "Were you tired? Yes, I was. No, I wasn't." — subtitle gave only the No answer (owner loop266:219)
  [464, "teacher.segments.20.subtitleJa", "「つかれた？」「ううん、つかれなかったよ。」", "「つかれた？」「うん、つかれた。／ううん、つかれなかったよ。」"],
  // L541 s0: エコーバレー — World 18 calls it こだまの たに everywhere (L511); only occurrence in all worlds
  [541, "teacher.segments.0.subtitleJa", "エコーバレーで", "こだまの たにで"],
  // L511 s19: today's sentence worded differently from s14 「こだまの たには へいげんより ひろい。」 (owner loop266:240)
  [511, "teacher.segments.19.subtitleJa", "「こだまの谷は そうげんより 大きい。」", "「こだまの たには へいげんより ひろい。」"],
  // L507 s20: board item "Great idea! We'll have fun." — rest of lesson 「いい かんがえ！ きっと たのしいね。」 (owner loop266:239)
  [507, "teacher.segments.20.subtitleJa", "「きっと たのしいよ。」", "「いい かんがえ！ きっと たのしいね。」"],
  // L468 s20: さみしく vs さびしく everywhere else in the lesson (owner loop266:221)
  [468, "teacher.segments.20.subtitleJa", "「もう さみしく ありませんでした。」", "「もう さびしく ありませんでした。」"],
  // L466 s8: 「ことりが かれに」 — lesson says 「ちいさな とりが 王さまに」 (s16); かれ is odd for a grade-3 child (owner loop265:203)
  [466, "teacher.segments.8.subtitleJa", "「ある日、ことりが かれに はこを もってきたよ。」", "「ある日、ちいさな とりが 王さまに はこを もってきたよ。」"],
  // L422 s20: 「たこあげ してるよ。」 vs 「たこを あげているよ。」 everywhere else (owner loop266:195)
  [422, "teacher.segments.20.subtitleJa", "「たこあげ してるよ。」", "「たこを あげているよ。」"],
  // L443 s8/s19: ぐんぐん のびて vs 「ひまわりが おおきく そだっています。」 (s6, s14, school) (owners loop265:188, loop182:47)
  [443, "teacher.segments.8.subtitleJa", "「ひまわりが ぐんぐん のびているよ。」", "「ひまわりが おおきく そだっているよ。」"],
  [443, "teacher.segments.19.subtitleJa", "「ひまわりが ぐんぐん のびて います。」", "「ひまわりが おおきく そだっています。」"],
  // L541 s19: polite 作ります vs 「この きかいは おもちゃを つくる。」 in s14/s20/school (owner loop183:43)
  [541, "teacher.segments.19.subtitleJa", "「この きかいは おもちゃを 作ります。」", "「この きかいは おもちゃを つくる。」"],
  // L533 s18: English answer read aloud with no Japanese
  [533, "teacher.segments.18.subtitleJa", "In picture B, the sun is bigger。", "In picture B, the sun is bigger.（Bの えでは おひさまの ほうが おおきい。） "],
  // L464 s8: three English sentences read aloud with no Japanese (s19 already has the first one's gloss)
  [464, "teacher.segments.8.subtitleJa", "The stairs weren't wide, so we were careful. Were you tired? Yes, I was. No, I wasn't.", "The stairs weren't wide, so we were careful.（かいだんは ひろく なかったので、きを つけました。） Were you tired?（つかれた？） Yes, I was.（うん、つかれた。） No, I wasn't.（ううん、つかれなかった。）"],
  // L746 wrap: パンくず (bread crumbs) for cookie crumbs + words differ from the rest of the lesson (owner loop266:400)
  [746, "teacher.segments.20.subtitleJa", "きょうの 文「おはなしを よもう。」「犬に ちがいない。」「はなに パンくずが ついて いる。」", "きょうの 文「おはなしを よんで。それから あててね。」「イヌに ちがいない。はなに くずが ついて いるもの。」"],
  // L746 s8 point: いぬ／たべかす differ from イヌ／くず everywhere else (owner loop265:335)
  [746, "teacher.segments.8.subtitleJa", "たとえば「いぬに ちがいない。」「はなに たべかすが ついて いる。」", "たとえば「イヌに ちがいない。はなに くずが ついて いるもの。」"],
  // L1112 s6: I'm thrilled glossed 大よろこび; rest of lesson = もう わくわくが とまらない！ (owner loop269:242)
  [1112, "teacher.segments.6.subtitleJa", "― もう 大よろこび！」", "― もう わくわくが とまらない！」"],
  // L1112 s18: today's sentence worded differently (おばあちゃん vs おばあさん everywhere) (owner loop264:140)
  [1112, "teacher.segments.18.subtitleJa", "きょうの 文「あなたの やさしさに かんしゃ して いるよ、ローワンおばあちゃん。」", "きょうの 文「ローワンおばあさん、やさしく して くれて、ほんとうに ありがとう。」"],
  // L1172 s8: "Hello! I'm Haru." split into 3 quotes; words differ from the rest (owner loop265:476)
  [1172, "teacher.segments.8.subtitleJa", "「さいしょの じゅぎょうを おぼえてる？」「ぼくたち、Hello! って いったね。」「ぼくは ハル。」「その ころ", "「さいしょの レッスン、おぼえてる？ ぼくたち『Hello! I'm Haru.』って いったんだよ。」ビリモ「その ころ"],
  // L860 wrap: today's sentences half-quoted / worded differently (owner loop266:446)
  [860, "teacher.segments.20.subtitleJa", "きょうの 文「もっと おしえて くれる？」「おもしろいね！」「つぎに なにが あったの？」", "きょうの 文「どうして そう おもうの？ もっと おしえて くれる？」「おもしろいですね！ それから どう なったんですか？」"],
  // L895 goal + wrap: today's sentences worded differently from s14/s15/s6 (owner loop265:392, loop266:455)
  [895, "teacher.segments.1.subtitleJa", "きょうの 文「みらいの まちには、公園と しずかな バスが たくさん あるでしょう。」「ひとつの りゆうは、きれいな 空気は みんなに いいからです。」", "きょうの 文「わたしたちの みらいの まちには、こうえんと しずかな バスが たくさん あるよ。」「りゆうの 1つは、きれいな くうきは みんなに いいから。」"],
  [895, "teacher.segments.19.subtitleJa", "きょうの 文「みらいの まちには、公園と しずかな バスが たくさん あるでしょう。」「ひとつの りゆうは、きれいな 空気は みんなに いいからです。」", "きょうの 文「わたしたちの みらいの まちには、こうえんと しずかな バスが たくさん あるよ。」「りゆうの 1つは、きれいな くうきは みんなに いいから。」"],
  // L916 wrap: "a market was built" = いちばが つくられた in s7/s16, wrap says できた (owner loop266:466)
  [916, "teacher.segments.20.subtitleJa", "「そのあと、1950ねんに いちばが できた。」", "「そのあと、1950ねんに いちばが つくられた。」"],
  // L818 s17: Your-turn example "I think spring is the best!" has no translation (no owner)
  [818, "teacher.segments.17.subtitleJa", "「わたしは ～が いちばんだと おもう！」と いってね。", "たとえば「はるが いちばんだと おもう！」 じぶんの きせつを いってね。"],
  // L818 wrap: today's sentences worded differently from s14/s15 (owner loop266:425)
  [818, "teacher.segments.20.subtitleJa", "きょうの 文「春は さくらが 見られる。」「夏は 花火が 見られる。」", "きょうの 文「はるには さくらが 見られるよ。」「なつには はなびが 見られるよ。」"],
  // L634 wrap: "Thanks. I'll borrow it today." quoted without ありがとう (owner loop266:340)
  [634, "teacher.segments.20.subtitleJa", "「きょう かりるね。」", "「ありがとう。きょう かりるね。」"],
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
    // ループ 244: ownAnswer は まだ ない キー（あたらしく つける）
    if (cur === undefined && !(last === "ownAnswer" && to === true && parent && typeof parent.say === "string")) throw new Error(`L${n} ${path}: not found`);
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
