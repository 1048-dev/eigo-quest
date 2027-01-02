// ループ 347: 2 しゅうめ ランダム QA（22 レッスン）の なおし（声 0・字幕 ＋ ロールプレイ 日本語）
//  - 字幕を レッスンの ことばに（L593 つもり／おもう・L537 いちばんの ともだち・L147・L275）・声が よむ 英語の 日本語（L593／L537／L473／L156／L493／L99）
//  - ロールプレイ 日本語 going to = つもり（L505）・だいじょうぶ（L368）・きにいった（L99）
// node scripts/loop347-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [

  // L368: Don't worry = だいじょうぶ in the whole lesson (s6, s16, s20, CONV) and in the 2nd option of the same turn
  [13, 368, "\"しんぱい しないで。ちいさいよ。\"", "\"だいじょうぶ。ちいさいよ。\""],
  // L99: I like it! = きにいった (school, s6, s15, option 1 of the block)
  [4, 99, "\"わあ！ すき！\"", "\"わあ！ きにいった！\""],
  // L505: I'm going to = つもり / よてい (school, s6, s14, CONV) — every going-to line of the block
  [17, 505, "\"いいよ！ しょうらい、じゅういさんに なります。\"", "\"いいよ！ しょうらい、じゅういさんに なる つもりです。\""],
  [17, 505, "\"いいよ！ しょうらい、パンやさんに なります。\"", "\"いいよ！ しょうらい、パンやさんに なる つもりです。\""],
  [17, 505, "\"いいよ！ しょうらい、〇〇 に なります。\"", "\"いいよ！ しょうらい、〇〇 に なる つもりです。\""],
  [17, 505, "\"どこで はたらくの？\"", "\"どこで はたらく よてい？\""],
  [17, 505, "\"おおきな まちで はたらきます。\"", "\"おおきな まちで はたらく つもりです。\""],
  [17, 505, "\"いえの ちかくで はたらきます。\"", "\"いえの ちかくで はたらく つもりです。\""],
  [17, 505, "\"なにに なるの？\"", "\"なにに なる つもり？\""],
  [17, 505, "\"かがくしゃに なるの。ほしが きれい だから！\"", "\"かがくしゃに なる つもりなの。ほしが きれい だから！\""],
  [17, 505, "\"ほしの けんきゅうを するの！ とても きれい だから！\"", "\"ほしの けんきゅうを する つもりなの！ とても きれい だから！\""],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */const S = (n) => `teacher.segments.${n}.subtitleJa`;
const J = S;
const C = (n) => `conversation.lines.${n}.ja`;

export const OPS = [
  // L147 s9: appended voice "Good afternoon. Let's play soccer. It's three o'clock. It's snack time." — subtitle quoted only half
  [147, S(9), "たとえば「サッカーを しよう。」「おやつの じかん。」", "たとえば「こんにちは。サッカーを しよう。」「3じ。おやつの じかん。」"],
  // L147 s21: today's sentences worded like school / s16 / s17
  [147, S(21), "「3じだよ。おやつの じかん。」「ボール もってる？ ― うん、もってるよ。」", "「3じ。おやつの じかん。」「ボール もってる？ ― うん、もってる。」"],
  // L156 s19: "I want spaghetti. Yummy!" read aloud, only おいしそう glossed
  [156, S(19), "せいかい！ おいしそう！", "せいかい！「スパゲッティが ほしい。おいしそう！」"],
  // L265 s20: "It was delicious." has no とても (s15 / school: おいしかった)
  [265, S(20), "「とても おいしかった。」", "「おいしかった。」"],
  // L473 s1: lesson phrases read with no Japanese
  [473, S(1), "いい ニュース？ Sounds fun! わるい ニュース？ Oh no! What happened?", "いい ニュース？ Sounds fun!（たのしそう！） わるい ニュース？ Oh no! What happened?（えっ、たいへん！ どう したの？）"],
  // L473 s8: "Yes, I'm fine。" dangling with no Japanese and a Japanese full stop
  [473, S(8), "Are you OK now? と きいてあげよう。Yes, I'm fine。", "Are you OK now?（いまは だいじょうぶ？）と きいてあげよう。こたえは Yes, I'm fine.（うん、だいじょうぶ。）"],
  // L493 s20: appended board "They float." not in subtitle
  [493, S(20), "きょうの 文「うちゅうひこうしは ねぶくろで ねるよ。」", "きょうの 文「うちゅうひこうしは ねぶくろで ねるよ。」「ういているよ。」"],
  // L537 s1: goal sentences read with no Japanese
  [537, S(1), "Thank you for playing with us. You're the best friend in the valley!", "Thank you for playing with us.（いっしょに あそんで くれて ありがとう。） You're the best friend in the valley!（きみは たにで いちばんの ともだちだよ！）"],
  // L537 s8/s20: "You're the best friend." = いちばんの ともだち in the rest of the lesson (school, s6, s15); s19 きみは like s7
  [537, S(8), "「あなたは さいこうの ともだち。」", "「きみは いちばんの ともだち。」"],
  [537, S(19), "あなたは さいこう！", "きみは さいこう！"],
  [537, S(20), "「あなたは さいこうの ともだち。」", "「きみは いちばんの ともだち。」"],
  // L593 s1: goal sentences read with no Japanese + appended board line
  [593, S(1), "Next year, I'm going to learn the drums. I think I will be taller. よていは going to、よそうは will。", "Next year, I'm going to learn the drums.（らいねん、たいこを ならう つもり。） I think I will be taller.（もっと せが たかく なると おもう。） よていは going to、よそうは will。 さいごに「らいねんは もっと せが たかく なると おもう。」"],
  // L593 s8: example sentence read with no Japanese
  [593, S(8), "I think I will be taller next year。", "I think I will be taller next year（らいねんは もっと せが たかく なると おもう）。"],
  // L593 s17: voice ends with appended "I think I will."
  [593, S(17), "おおきな ゆめを！", "おおきな ゆめを！ よそうなら I think I will ～.（～と おもう）も つかえるよ。"],
  // L593: "I think it will be long!" = よそう (と おもう), the lesson's point; "I'm going to practice" = つもり
  [593, S(6), "ながく なりそう！」", "ながく なると おもう！」"],
  [593, C(2), "きっと ながく なるよ！", "ながく なると おもう！"],
  [593, C(3), "およぎの れんしゅうを する。", "およぎの れんしゅうを する つもり。"],
  // L275 s20: board item "They live in the sea. They eat fish." is ONE item (split over two 「」) and today's sentences are worded unlike school / s14 / s16 (polite)
  [275, "teacher.segments.20.subtitleJa", "「うみに すんでいる。」「さかなを たべる。」「イルカだ！」", "「うみに すんでいます。さかなを たべます。」「イルカです！」"],
  // L99 s20: voice appends "Thank you. I like it!" but the subtitle glossed only half, worded unlike s15 「ありがとう。きにいったよ！」 (same fix as loop300 L100 s1)
  [99, "teacher.segments.20.subtitleJa", "「きに いった！」", "「ありがとう。きにいったよ！」"],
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
