// ループ 294: 22 かいめの ランダム QA（24 レッスン）の なおし（声 0・字幕と 会話 ja だけ）
//  - L105 s19／L148 s21／L637 s20／L605 s20: 声で よむ 文の やくを たす（L605 は「キコです」→「キコだよ」＝ レッスンの ポイント）
//  - L999 s19: ていねいな 文を まとめで くだけさせない ／ L1160 s16: わけあい だな を「」で くくる
//  - L223／L312／L332／L339／L399／L403／L525／L976／L981／L1142: ことばを レッスンの ほかと おなじに
// node scripts/loop294-content.mjs [--dry]   （2かい うごかしても おなじ）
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
  // L339 s8/s20: art = びじゅつ everywhere in the lesson (vocab, expressions, s2, s6, s14); ずこう / え here (set by loop265 L129 / loop266 L153)
  [339, "teacher.segments.8.subtitleJa", "「ずこうが すき。」", "「びじゅつが すき。」"],
  [339, "teacher.segments.20.subtitleJa", "「えが すき。」", "「びじゅつが すき。」"],
  // L332 s20: today's sentence "They are my classmates." glossed 「みんな クラスメイトだよ。」 vs s16 「かれらは わたしの クラスメートです。」 (loop266 L151)
  [332, "teacher.segments.20.subtitleJa", "「みんな クラスメイトだよ。」", "「かれらは わたしの クラスメートです。」"],
  // L332 s8: "He is my friend" = かれは わたしの ともだち (expressions, s14, Kiko in s6); ぼくの here (loop265 L125)
  [332, "teacher.segments.8.subtitleJa", "「かれは ぼくの ともだち。」", "「かれは わたしの ともだちです。」"],
  // L223 s20: 「…たなばたが ある。」 half-plain; lesson says ある(よ)/あります — match the repeat lines s14/s15 (loop266 L94)
  [223, "teacher.segments.20.subtitleJa", "「7がつに たなばたが ある。」「はなびが たのしめるよ。」", "「7がつに たなばたが あります。」「はなびが たのしめます。」"],
  // L399 s1: 「よい 1にちを！」 vs 「よい いちにちを！」 everywhere else (s7, s16, conv, RP) (loop265 L160)
  [399, "teacher.segments.1.subtitleJa", "「よい 1にちを！」", "「よい いちにちを！」"],
  // L312 s6 + conversation: "Because I like bread!" glossed だいすき, while s16/RP/expressions say すきだから (like ≠ love; Kiko's "love music" is すき)
  [312, "teacher.segments.6.subtitleJa", "ビリモ「パンが だいすきだから！」", "ビリモ「パンが すきだから！」"],
  [312, "conversation.lines.3.ja", "パンが だいすきだから！", "パンが すきだから！"],
  // L105 s19 wrap: voice says "What's this? Hint, please. Is it a crab? That's right!" — no gloss in the subtitle
  [105, "teacher.segments.19.subtitleJa", "ゆうしょうは… あなた！", "ゆうしょうは… あなた！ 「これ なあに？ ― ヒントを ください。」「かに？」「せいかい！」"],
  // L148 s21 wrap: voice says "I like Saturdays. I play tennis on Saturdays." — no gloss in the subtitle
  [148, "teacher.segments.21.subtitleJa", "じぶんの 1しゅうかんを しょうかい できたね。", "じぶんの 1しゅうかんを しょうかい できたね。「どようびが すき。」「どようびに テニスを するよ。」"],
  // L403 s8: egg/milk example worded oddly and unlike the rest of the lesson (s6, s14, s20, conv)
  [403, "teacher.segments.8.subtitleJa", "「たまごを 2こと ぎゅうにゅうを カップ 1ぱい いれて。」", "「たまご 2こと ぎゅうにゅう 1カップを いれて。」"],
  // L525 s19/s20: ふくろう / いちばんの かりうど differ from フクロウ / かりが いちばん じょうずな どうぶつの 1つ (s6, s14, s15, conv)
  [525, "teacher.segments.19.subtitleJa", "「ふくろうは しずかに とぶよ。」「いちばんの かりうどの 1つだよ。」", "「フクロウは しずかに とぶ。」「かりが いちばん じょうずな どうぶつの 1つです。」"],
  [525, "teacher.segments.20.subtitleJa", "「ふくろうは しずかに とぶ。」「いちばんの かりうどの 1つ。」", "「フクロウは しずかに とぶ。」「かりが いちばん じょうずな どうぶつの 1つです。」"],
  // L605 s20: polite キコです contradicts the lesson point (friendly Hi, it's Kiko = キコだよ); voice also reads the rest of the first item and "Sounds great! What time?"
  [605, "teacher.segments.20.subtitleJa", "きょうの 文「もしもし、キコです。」", "きょうの 文「もしもし、キコだよ。どようび あいてる？」「いいね！ なんじに？」"],
  // L637 s20: voice reads "What's Kai like?, She's smart and funny." — subtitle quotes only the answer
  [637, "teacher.segments.20.subtitleJa", "「かしこくて おもしろいよ。」", "「カイって どんな ひと？ ― かしこくて おもしろいよ。」"],
  // L976 s1/s21: until the shaking stops = ゆれが おさまるまで その ばに いてね (s8, s9, s17)
  [976, "teacher.segments.1.subtitleJa", "「ゆれが とまるまで、その ばしょに いてね。」", "「ゆれが おさまるまで その ばに いてね。」"],
  [976, "teacher.segments.21.subtitleJa", "「ゆれが おさまるまで、その ばしょに いよう。」", "「ゆれが おさまるまで その ばに いてね。」"],
  // L976 s11: Drop, cover, and hold on = ふせて、まもって、つかまって (s14, s18)
  [976, "teacher.segments.11.subtitleJa", "「ふせて、かくれて、じっと して。」", "「ふせて、まもって、つかまって。」"],
  // L981 s20: today's sentences worded differently from s1/s6/s7/s14/s15/conv (Kiko asks, so わたし; You can fold = たたんで くれる？)
  [981, "teacher.segments.20.subtitleJa", "「どう やって てつだえる？ 水を はこべるよ。」「ぼくは なにが できる？ ― もうふを たためるよ。」", "「なにを てつだえる？ ぼくたち、水を はこべるよ。」「わたしは なにが できる？ ― もうふを たたんで くれる？」"],
  // L999 s19: the polite lesson sentences (したいのですが / いただけますか) made casual in the wrap
  [999, "teacher.segments.19.subtitleJa", "「円を すこし りょうがえ したいです。」「コインも もらえますか？", "「円を りょうがえ したいのですが。」「コインも いただけますか？"],
  // L1142 s19: today's sentence worded differently (すてられて いる vs むだに なって いるんだ everywhere else)
  [1142, "teacher.segments.19.subtitleJa", "「食べものの やく 3 分の 1が すてられて いる。」", "「食べものの やく 3 分の 1 が むだに なって いるんだ。」"],
  // L1160 s16: "たとえば わけあい だな。" reads as the sentence ending だな; quote the World 39 term
  [1160, "teacher.segments.16.subtitleJa", "たとえば わけあい だな。", "たとえば「わけあい だな」。"],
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
