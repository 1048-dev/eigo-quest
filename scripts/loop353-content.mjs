// ループ 353: 3 しゅうめ ランダム QA（22 レッスン）の なおし（声 0・字幕 ＋ ロールプレイ 日本語 ＋ ownAnswer）
//  - じぶんの いけんを いう マイク（L890 s18 ownAnswer）
//  - 声が よむ 英語の 日本語（L551 s17）
//  - ことばを レッスンと おなじに（L487 s17・L488 s1・L586 s6／s7／会話 5 あめが ふったら）
//  - ロールプレイ 日本語（L488・L586・L779・L820・L890・L998・L1112・L1169・L1194）
// node scripts/loop353-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  // L488: It won't be cold. / No, it won't. = さむく ならないよ / つよく ならないよ in the title, school, s7, s14, s15, CONV; RP said ないよ (all 3 key lines)
  [17, 488, "さむく ないよ。しんぱい しないで。", "さむく ならないよ。しんぱい しないで。"],
  [17, 488, "ううん、つよく ないよ。", "ううん、つよく ならないよ。"],
  [17, 488, "さむく ないけど、ぽかぽかだよ！", "さむく ならないけど、ぽかぽかだよ！"],
  // L779: try something new = チャレンジ in school/s1/s6/s14/s19/CONV (loop315 fixed s19 the same way); RP said ちょうせん (all 3 lines)
  [26, 779, "あたらしい ことに ちょうせん した？", "あたらしい ことに チャレンジ した？"],
  [26, 779, "あたらしい ことに ちょうせん する ことに したの。", "あたらしい ことに チャレンジ する ことに したの。"],
  [26, 779, "はじめて えんぎに ちょうせん したの。", "はじめて えんぎに チャレンジ したの。"],
  // L890: the core sentence is worded 「テクノロジーは じかんの せつやくに なるから やくに たつと おもう。」 in school/s1/s6/s15/s20/s21/CONV
  [30, 890, "じかんを せつやく できるから、テクノロジーは やくに たつと おもう。", "テクノロジーは じかんの せつやくに なるから やくに たつと おもう。"],
  // L998: How do I transfer to my next flight? = つぎの びんには どうやって のりつげば いいですか？ in school/s1/s6/s13/CONV (all 3 RP lines)
  [34, 998, "すみません。つぎの ひこうきには", "すみません。つぎの びんには"],
  [34, 998, "おねがいします。つぎの ひこうきには", "おねがいします。つぎの びんには"],
  [34, 998, "りょこうしゃ。つぎの ひこうきには", "りょこうしゃ。つぎの びんには"],
  // L1194: key phrases worded as in s1/s6/s8/s14/s15/s16/s18/s19/s20 (loop317 set those): Pause here. Smile. Look at the audience. /
  // It's OK to be nervous. / I heard every word. (all RP lines of each phrase)
  [40, 1194, "きんちょう しても いいのよ。", "きんちょう しても だいじょうぶよ。"],
  [40, 1194, "きんちょう しても いいんだよ。", "きんちょう しても だいじょうぶだよ。"],
  [40, 1194, "アドバイスよ。ここで ひと いき おいて。にっこり して。きいて いる ひとを みて。", "アドバイスよ。ここで ひとやすみ。にっこり。みんなを みて。"],
  [40, 1194, "だいじょうぶ！ ここで ひと いき おいて。にっこり して。きいて いる ひとを みて。", "だいじょうぶ！ ここで ひとやすみ。にっこり。みんなを みて。"],
  [40, 1194, "ずっと よく なった！ ひとことも のこさず きこえたわ。", "ずっと よく なった！ ぜんぶの ことばが きこえたわ。"],
  [40, 1194, "ずっと よく なった！ ひとことも のこさず きこえたよ。", "ずっと よく なった！ ぜんぶの ことばが きこえたよ。"],
  // L586 close: "Rain or sun, we will dance!" = おどるよ (will), not おどろう (loop 309 rule)
  [20, 586, "あめでも はれでも、おどろうね！", "あめでも はれでも、おどるよ！"],
  // L1112: core phrase "I'm grateful for your kindness" = やさしく して くれて、ほんとうに ありがとう (like the whole lesson)
  [38, 1112, "ローワンおばあさん、やさしく して くれて ありがとう。", "ローワンおばあさん、やさしく して くれて、ほんとうに ありがとう。"],
  // L1112: "I'm thrilled about these pancakes" — thrilled = わくわく everywhere else (さいこう is "over the moon")
  [38, 1112, "うん、おねがい！ この パンケーキ、ほんとうに さいこう。", "うん、おねがい！ この パンケーキに すごく わくわく してるよ。"],
  // L1169: believe = しんじる, matter = だいじ (school / s1 / s14 / CONV: どの 見かたも だいじだと 信じて います); whole block
  [39, 1169, "それで、いま ぼくたちは どう かんがえて いる？", "それで、いま ぼくたちは なにを しんじて いる？"],
  [39, 1169, "どの みかたも たいせつだと、わたしたちは かんがえて いるよ。", "わたしたちは、どの みかたも だいじだと しんじて いるよ。"],
  [39, 1169, "それが えんたくで いちばん たいせつな まなび だね。", "それが えんたくで いちばん だいじな まなび だね。"],
  [39, 1169, "こどもでも せかいを かえられると、わたしたちは かんがえて いるよ。", "わたしたちは、こどもでも せかいを かえられると しんじて いるよ。"],
  [39, 1169, "どの みかたも たいせつ。またね、えんたく！", "どの みかたも だいじ。またね、えんたく！"],
  // L1169: "It was a pleasure." = どう いたしまして、うれしかったよ。 (school / s8 / s15 / wrap)
  [39, 1169, "こちらこそ、たのしかったよ。", "どう いたしまして、うれしかったよ。"],
  [39, 1169, "こちらこそ！ さみしく なるよ。", "どう いたしまして、うれしかったよ！ さみしく なるよ。"],
  // L820: "Sure! There you go." after fixing the camera = ほら、これで よし (not はい、どうぞ = here you are)
  [28, 820, "いいよ！ はい、どうぞ。もう だいじょうぶ。", "いいよ！ ほら、これで よし。もう だいじょうぶ。"],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */const S = (n) => `teacher.segments.${n}.subtitleJa`;
const J = S;
const C = (n) => `conversation.lines.${n}.ja`;

export const OPS = [
  // L890 s18: "Now you! Opinion, reason, worry." asks for the child's OWN opinion, but the mic target is the fixed board sentence;
  // even Ms. Emma's own example (robots ... can break) gets "again" (0.33). ownAnswer = zero voice.
  [890, "teacher.segments.18.ownAnswer", null, true],
  // L487 s17: It will rain. = あめが ふるでしょう in school/s1/s15/s20 (loop311 made s20 でしょう); here ふるよ (owner loop264:36)
  [487, "teacher.segments.17.subtitleJa", "たとえば「あめが ふるよ。」", "たとえば「あめが ふるでしょう。」"],
  // L488 s1: today's sentence worded unlike s15/school (「こんや かぜは つよいかな？ ― ううん、つよく ならないよ。」) (owner loop267:101)
  [488, "teacher.segments.1.subtitleJa", "たとえば「こんや、かぜは つよく なる？ ― ううん、ならないよ。」", "たとえば「こんや かぜは つよいかな？ ― ううん、つよく ならないよ。」"],
  // L586: "If it rains" = あめが ふったら (the lesson's key phrase; loop 309 already fixed s20 あめなら → もし あめが ふったら)
  [586, S(6), "あめなら、こうみんかんの なかで おどるよ。", "あめが ふったら、こうみんかんの なかで おどるよ。"],
  [586, S(7), "ビリモ「あめでも たべものは ある？」", "ビリモ「あめが ふったら、たべものは ある？」"],
  [586, C(5), "ええ！あめなら、やたいは", "ええ！あめが ふったら、やたいは"],
  // L551 s17: the voice ends with the board line "You have to wear gloves." — no Japanese for it
  [551, S(17), "てぶくろ？ えらんでね！", "てぶくろ？ えらんでね！ たとえば「てぶくろを つけなければ ならないよ。」"],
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
