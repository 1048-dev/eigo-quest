// ループ 287: 15 かいめの ランダム QA（24 レッスン）の なおし（声 0・字幕だけ）
//  - L129 s18／L385 s1・s8・s16・s19／L417 s1・s8／L423 s8・s20／L477 s1／L493 s1・s10／L567 s1: 声で よむ 文の やくを たす
//  - L176／L185／L567／L843／L886／L983: れいの ことばを レッスンの ほかと おなじに
// node scripts/loop287-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */
const S = (i) => `teacher.segments.${i}.subtitleJa`;
export const OPS = [
  // L385 s1: voice appends all 4 goal tricks "Really? Me too! That's cool! What kind? How about you? Sorry? Can you say that again?"
  // but the subtitle quotes only 3 and misses "Really? Me too!" and "What kind?". Wording as s14/s15 and RP. Owner: loop265-content.mjs:150
  [385, "teacher.segments.1.subtitleJa", "たとえば「かっこいいね！」「あなたは？」「もう いちど いって くれる？」", "たとえば「ほんとう？ わたしも！」「かっこいい！ どんなの？」「あなたは？」「えっ？ もう いちど いって くれる？」"],
  // L385 s19: same 4 tricks appended; subtitle has 「すごいね！」 for That's cool (s15 = 「かっこいい！ どんなの？」) and misses 2 tricks. Owner: loop266-content.mjs:175
  [385, "teacher.segments.19.subtitleJa", "たとえば「すごいね！」「あなたは？」「もう いちど いって くれる？」", "たとえば「ほんとう？ わたしも！」「かっこいい！ どんなの？」「あなたは？」「えっ？ もう いちど いって くれる？」"],
  // L385 s16: appended "That's cool! What kind? How about you?" quoted as 「すごいね！」 (s15 = 「かっこいい！ どんなの？」). Owner: loop264-content.mjs:29
  [385, "teacher.segments.16.subtitleJa", "たとえば「すごいね！」「あなたは？」", "たとえば「かっこいい！ どんなの？」「あなたは？」"],
  // L385 s8: appended "That's cool! What kind?" quoted as only 「かっこいいね！」. Owner: loop265-content.mjs:151
  [385, "teacher.segments.8.subtitleJa", "たとえば「かっこいいね！」", "たとえば「かっこいい！ どんなの？」"],
  // L129 s18: voice appends "It's hot. Let's swim. It's cold. Let's make a snowman." but subtitle ends 「あつい。」「さむい。」 (the Let's halves,
  // i.e. the quiz answer itself, are missing). Wording as s14/s15. Owner: loop265-content.mjs:43
  [129, "teacher.segments.18.subtitleJa", "さいごに「あつい。」「さむい。」", "さいごに「あついね。およごう。」「さむいね。ゆきだるまを つくろう。」"],
  // L176 s8: "This is my favorite place." = おきにいりの ばしょ everywhere else (s1, s6, s15, expressions, title); here すきな ばしょ. Owner: loop265-content.mjs:59
  [176, "teacher.segments.8.subtitleJa", "「ここが わたしの すきな ばしょ。」", "「ここが わたしの おきにいりの ばしょ。」"],
  // L185 s8: spelling K-I-K-O written in roman letters; the rest of the lesson (s6, s15, s19, conversation) writes ケイ・アイ・ケイ・オウ. Owner: loop267-content.mjs:66
  [185, "teacher.segments.8.subtitleJa", "「どう つづるの？ ― K-I-K-O。」", "「どう つづるの？ ― ケイ・アイ・ケイ・オウ。」"],
  // L886 s21: wrap calls the problem こまる ところ and drops ぜったいに / かわりに; every other step (s1, s6, s14-17, s19-20, school) says しんぱいな ところ (loop267:229)
  [886, S(21), "「いい ところは、ロボットが つかれない こと。こまる ところは、こわれる ことが ある こと。」「いい ところは なに？ ― たいへんな しごとを して くれるよ。」", "「いい ところは、ロボットが ぜったいに つかれない こと。しんぱいな ところは、こわれる ことが ある こと。」「いい ところは なに？ ― たいへんな しごとを かわりに して くれるよ。」"],
  // L983 s8/s20: あちら / 話せますか / 少し, but s7, s14, s15, s17, s19, school say あそこです / はなせますか / すこし (loop267:313/314)
  [983, S(8), "「こちらへ どうぞ。ひなんじょは あちらです。」「えいごを 話せますか？ ― はい、少し。」", "「こちらへ どうぞ。ひなんじょは あそこです。」「えいごを はなせますか？ ― はい、すこし。」"],
  [983, S(20), "「こちらへ どうぞ。ひなんじょは あちらです。」「えいごを 話せますか？ ― はい、少し。」", "「こちらへ どうぞ。ひなんじょは あそこです。」「えいごを はなせますか？ ― はい、すこし。」"],
  // L843 s20: wrap says うちの 犬 / わたし / ネコ / 毎日; s14/s15/school say ぼくの いぬ … ぼくを / ねこ / まいにち (loop266:438)
  [843, S(20), "「たとえば、うちの 犬は 毎日 わたしを まって いる。」「ネコは きれいずき。」「たとえば、毎日 かおを あらう。」", "「たとえば、ぼくの いぬは まいにち ぼくを まって いるんだ。」「ねこは きれいずきだよ。たとえば、まいにち かおを あらうんだ。」"],
  // L423 s20/s8: voice appends "Look! She's running fast." and "Go, go, go! You can do it!" but the quotes drop みて！ and できるよ！ (s14/s16 have them) (loop266:196, loop265:175)
  [423, S(20), "「かのじょは はやく はしってる。」「かれも はしってる！」「いけ、いけ、いけー！」", "「みて！ かのじょ、はやく はしってる。」「かれも はしってる！」「いけ、いけ、いけ！ できるよ！」"],
  [423, S(8), "たとえば「かのじょは はやく はしっているよ。」「かれも はしっているよ！」", "たとえば「みて！ かのじょ、はやく はしってる。」「かれも はしってる！」"],
  // L567 s20: 「みつけないと いけない」 is a 3rd wording; s16/school say みつけなければ ならない (loop266:286)
  [567, S(20), "「あたらしい ばねを みつけないと いけない。」", "「あたらしい ばねを みつけなければ ならない。」"],
  // L567 s1 goal: spoken sentences left in English only (grade 3)
  [567, S(1), "It's broken。What should we do? We have to find a new spring。", "It's broken. What should we do?（こわれてる。どう したら いい？）We have to find a new spring（あたらしい ばねを みつけなきゃ）。"],
  // L417 s1 goal: spoken example left in English only (grade 3)
  [417, S(1), "I love curry. My dad makes it on Sundays。", "I love curry. My dad makes it on Sundays（カレーが だいすき。にちようびに おとうさんが つくるんだ）。"],
  // L417 s8: voice appends "Really? What kind of curry?" but the quote drops ほんとう？ (s6 has it) (loop265:171)
  [417, S(8), "たとえば「どんな カレー？」", "たとえば「ほんとう？ どんな カレー？」"],
  // L477 s1 goal: spoken story sentences left in English only (grade 3)
  [477, S(1), "Yesterday, Kiko went to the park. She lost her hat. たとえば", "Yesterday, Kiko went to the park. She lost her hat.（きのう、キコは こうえんに いきました。ぼうしを なくしました。） たとえば"],
  // L493 s1 goal: spoken sentences left in English only (grade 3)
  [493, S(1), "Astronauts sleep in sleeping bags。They float。でも They can't take a bath！", "Astronauts sleep in sleeping bags（うちゅうひこうしは ねぶくろで ねる）。They float（ういている）。でも They can't take a bath（おふろに はいれない）！"],
  // L493 s10: Riko's line read aloud with no Japanese (s7 translates it)
  [493, S(10), "I couldn't live there！", "I couldn't live there（わたしは くらせないな）！"],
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
