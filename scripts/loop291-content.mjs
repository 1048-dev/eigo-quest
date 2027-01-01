// ループ 291: 19 かいめの ランダム QA（24 レッスン）の なおし（声 0・字幕と ロールプレイ ja だけ）
//  - L59 s18／L366 s1／L510 s1／L599 s1／L865 s17: 声で よむ 文の やくを たす
//  - L145／L210／L269／L270／L602／L630／L856／L865／L985／L1103／L1197: ことばを レッスンの ほかと おなじに（L81／L602／L630 は ロールプレイも）
// node scripts/loop291-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  // L81 role-play: lesson (and loop 99) use なんの スポーツ; the block still had どんな in 2 lines (all どんな lines of the block)
  [3, 81, "こうていを みて！ どんな スポーツが すき？", "こうていを みて！ なんの スポーツが すき？"],
  [3, 81, "ハルは どんな スポーツが すき？", "ハルは なんの スポーツが すき？"],
  // L602: "Just a moment, please." = すこし おまちください in the lesson (school, s6, s15, CONV); the block says しょうしょう twice
  [21, 602, "\"はい。しょうしょう おまちください。\"],", "\"はい。すこし おまちください。\"],"],
  [21, 602, "\"はい。しょうしょう おまちください。\", \"Thanks!\"", "\"はい。すこし おまちください。\", \"Thanks!\""],
  // L630: "Talk to you soon!" = また はなそうね！ everywhere in the lesson (school, s1, s8, s16, s18, s19, CONV); block says また おはなし しましょう twice
  [21, 630, "\"おでんわ ありがとう。また おはなし しましょう！\",", "\"おでんわ ありがとう。また はなそうね！\","],
  [21, 630, "\"おでんわ ありがとう。また おはなし しましょう！ バイバイ！\"", "\"おでんわ ありがとう。また はなそうね！ バイバイ！\""],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */
const S = (n) => `teacher.segments.${n}.subtitleJa`;
export const OPS = [
  // L59 s18 wrap: voice says "See you next year! Oops, too early. See you!" — the joke had no Japanese
  [59, "teacher.segments.18.subtitleJa", "おしゃべりを してね。またね！", "おしゃべりを してね。「また らいねん！」 あ、まだ はやいね。またね！"],
  // L145 s20 wrap: today's sentence worded differently from the whole lesson (もってる？ / うん、もってる。はい どうぞ。) and lost "Here you are"
  [145, "teacher.segments.20.subtitleJa", "きょうの ぶん「あかい ペン ある？」「うん、あるよ。」", "きょうの ぶん「あかい ペン もってる？」「うん、もってる。はい どうぞ。」"],
  // L210: dance well = おどりが じょうず (school.expressions, s15)
  [210, "teacher.segments.8.subtitleJa", "「かのじょは ダンスが じょうず。」", "「かのじょは おどりが じょうず。」"],
  [210, "teacher.segments.20.subtitleJa", "ダンスが じょうずだよ。", "おどりが じょうずだよ。"],
  // L269: usually = たいてい (school.expressions, s15, s7, CONV, RP) — not いつも
  [269, "teacher.segments.8.subtitleJa", "「いつも 7じに おきる。」", "「たいてい 7じに おきる。」"],
  [269, "teacher.segments.20.subtitleJa", "「いつもは 7じに おきる。」", "「たいてい 7じに おきる。」"],
  // L270 s8: I usually get up at six thirty = たいてい 6じ30ぷん (s7, CONV) — いつも clashed with "always" in the next sentence
  [270, "teacher.segments.8.subtitleJa", "「いつも 6じはんに おきる。」", "「たいてい 6じ30ぷんに おきる。」"],
  // L366 s1 goal: spoken "My brother plays the guitar." had no Japanese; ママ vs おかあさん (s8, s15, school)
  [366, "teacher.segments.1.subtitleJa", "My brother plays the guitar。", "My brother plays the guitar（おにいさんは ギターを ひく）。"],
  [366, "teacher.segments.1.subtitleJa", "「ママは にちようびに", "「おかあさんは にちようびに"],
  // L510 s1: the two goal sentences Ms. Emma says are left in English in the subtitle (no Japanese); use s13/s14 glosses
  [510, "teacher.segments.1.subtitleJa",
    "Tonight, we're going to show you the night sky。Someday we will travel to the stars!",
    "「こんや、よぞらを おみせ します。」「いつか わたしたちは ほしへ たびを します！」"],
  // L599 s1: same — the two goal sentences are only in English; gloss as in s14/s15 (keep the I can't wait note)
  [599, "teacher.segments.1.subtitleJa",
    "Tomorrow is the big day! I can't wait for the festival! I can't wait は",
    "「あしたは だいじな 日！」「おまつりが まちきれない！」 I can't wait は"],
  // L602 s1: "This is Riko speaking." = 「リコです。」 in s7/s16/CONV; 「はい、」 is not in the English. Owner: loop269 line 376
  [602, "teacher.segments.1.subtitleJa", "きょうの 文「はい、リコです。」", "きょうの 文「リコです。」"],
  // L630 s1: news = しらせ (s15, school); タワーラジオ without ・ (s6, s14, CONV). Owner: loop265 line 286
  [630, "teacher.segments.1.subtitleJa", "「タワー・ラジオへ ようこそ！」", "「タワーラジオへ ようこそ！」"],
  [630, "teacher.segments.1.subtitleJa", "「ニュースを きいた とき、", "「その しらせを きいた とき、"],
  // L630 s20: "Can you hear me?" = 「きこえますか？」 in s6/s8/s17/CONV. Owner: loop266 line 338
  [630, "teacher.segments.20.subtitleJa", "「また はなそうね！」「きこえる？」", "「また はなそうね！」「きこえますか？」"],
  // L856 s20: galley = 「ふねの 台どころの ことだよ。」 in s1/s7/s16/school. Owner: loop267 line 201
  [856, "teacher.segments.20.subtitleJa", "ふねの 中の だいどころの ことだよ。", "ふねの 台どころの ことだよ。"],
  // L865 s17: voice ends with "That's a fact. We checked it in a book." but the subtitle quotes only half. Owner: loop264 line 84
  [865, "teacher.segments.17.subtitleJa", "さいごに「それは 事実だね。」", "さいごに「それは 事実です。本で たしかめました。」"],
  // L865 s20: today's sentences worded differently from s1/s14/s15/school. Owner: loop267 line 208
  [865, "teacher.segments.20.subtitleJa",
    "「それは 事実。本で たしかめたよ。」「どうやって たしかめたの？ ― ペルせんちょうに きいたよ。」",
    "「それは 事実です。本で たしかめました。」「どうやって たしかめたの？ ― ペル船長に ききました。」"],
  // L985 s20: today's sentences differ from s15/s16/s17/school (みちに まよって しまって / つめて ちょうだい). Owner: loop267 line 316
  [985, "teacher.segments.20.subtitleJa",
    "「だいじょうぶ？ ― ちょっと まよっちゃった。」",
    "「だいじょうぶ？ ― ちょっと みちに まよって しまって。」"],
  [985, "teacher.segments.20.subtitleJa",
    "あたたかい ぼうしを つめて ください。」",
    "あたたかい ぼうしを つめて ちょうだい。」"],
  // L1103: the same sentences are glossed 4 ways (ドラゴン/りゅう, おしろ/お城, 話して/おしえて, なる/なった).
  // Use the repeat lines s14/s15/s16 + school (りゅう, お城, おしえて, ネコ, 大すきだったよ).
  // s1 owner: loop267 line 469
  [1103, "teacher.segments.1.subtitleJa",
    "「ドラゴンが くしゃみを した ところが 大すき。おしろの ことを もっと 話して くれても いいかも。」「どこが いちばん すきだった？ ― ねこが",
    "「りゅうが くしゃみを した ところが 大すきだったよ。お城の ことを もっと おしえて くれても いいかも。」「どこが いちばん すきだった？ ― ネコが"],
  // s7 owner: loop269 line 241 ("I'll try it." = やって みるよ in s1/school/CONV)
  [1103, "teacher.segments.7.subtitleJa", "「やって みるね。」", "「やって みるよ。」"],
  // s17 owner: loop264 line 136
  [1103, "teacher.segments.17.subtitleJa",
    "「ドラゴンが くしゃみを した ところが 大すき。」「おしろの ことも もっと 話して くれると いいな。」",
    "「りゅうが くしゃみを した ところが 大すきだったよ。」「お城の ことを もっと おしえて くれても いいかも。」"],
  // s19 owner: loop185 line 125 (board/s18 say "turned pink" = なった; s18 subtitle: ネコが ピンクに なった ところが 大すきだったよ)
  [1103, "teacher.segments.19.subtitleJa",
    "「ねこが ピンクに なる ところが 大すき。」",
    "「ネコが ピンクに なった ところが 大すきだったよ。」"],
  // s20 owner: loop266 line 487 (board: "Thanks! That's a great idea. I'll try it.")
  [1103, "teacher.segments.20.subtitleJa",
    "「ドラゴンが くしゃみを した ところが すきだった。」「おしろの ことを もっと 話して くれても いいかも。」「それは いい アイデアだね。」「やって みる。」",
    "「りゅうが くしゃみを した ところが 大すきだったよ。」「お城の ことを もっと おしえて くれても いいかも。」「ありがとう！ いい アイデアだね。」「やって みるよ。」"],
  // L1197: "They followed the map from world to world." = 「地図を たどって ワールドから ワールドへ 旅したよ。」 in school/s1/s20,
  // but 「みんなは ちずに そって…すすみました」 in s8/s15 (owner: loop269 lines 286/287)
  [1197, "teacher.segments.8.subtitleJa",
    "「それから どう なった？ ― みんなは ちずに そって、ワールドから ワールドへ すすみました。」",
    "「それから どう なったの？ ― 地図を たどって ワールドから ワールドへ 旅したよ。」"],
  [1197, "teacher.segments.15.subtitleJa",
    "「それから どう なったの？ ― みんなは ちずに そって、ワールドから ワールドへ すすみました。」",
    "「それから どう なったの？ ― 地図を たどって ワールドから ワールドへ 旅したよ。」"],
  // s16: "How does the story end? ― It isn't finished yet!" = 「物語は どう おわるの？ ― まだ おわって いないよ！」 in school/s1/s20 (owner: loop246 line 55)
  [1197, "teacher.segments.16.subtitleJa", null, "「物語は どう おわるの？ ― まだ おわって いないよ！」"],
  // s20: "four friends" = 4 人の 友だちが ちずを in s1/s6/s14 (なかまが 地図を only here). Owner: loop267 line 635
  [1197, "teacher.segments.20.subtitleJa",
    "「むかし むかし、4 人の なかまが 地図を 見つけました。」",
    "「むかし むかし、4 人の 友だちが ちずを 見つけました。」"],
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
