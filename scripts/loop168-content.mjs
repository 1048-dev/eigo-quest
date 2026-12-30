// ループ 168: QA で 見つけた ないようの なおし（2かい うごかしても おなじ）
// node scripts/loop168-content.mjs [--dry]
// ロールプレイは scripts/roleplay/world-NN.ts を なおして から `npm run roleplay:merge -- <world>` で JSON に うつす。
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/**
 * ロールプレイ: [world, lesson, from, to]  ts の L(lesson, … ) の なか だけで 1かい おきかえる
 */
export const RP_OPS = [
  // 7. L693: この レッスンの おはなしでは「スター・ステーションで おわるから かたみち」なのに、おうふく 5まいでも「はい、どうぞ」
  [24, 693, `["Five round-trip tickets to Moon Lake, please.", "ムーン・レイクまで おうふくの きっぷを 5まい ください。", "Five round trips. Here you are!", "おうふくで 5まい ですね。はい、どうぞ！"]`,
    `["We need five one-way tickets, please.", "かたみちの きっぷを 5まい おねがいします。", "Five one-way tickets. Here you are!", "かたみちで 5まい ですね。はい、どうぞ！"]`],
  // 8. L1077: t3 で「かぞくに つたえよう」を えらんだ あとでも「もう 1つ アイデアが あるよ」と あたらしい ように いう
  [36, 1077, `T("I have one more idea. Let's share what we learned with our families!", "もう 1つ アイデアが あるよ。まなんだ ことを かぞくに つたえよう！"`,
    `T("So let's start at home. Let's share what we learned with our families!", "じゃあ、まずは おうちから。まなんだ ことを かぞくに つたえよう！"`], // ループ 169 で かえた
  // 8. L440: こどもが「わたしの えを みてください」→ きいて いる リコが「じゅんび できたよ！」
  [15, 440, `"Let's look at my picture.", "わたしの えを みてください。", "Yes! I'm ready!", "うん！ じゅんび できたよ！"`,
    `"Let's look at my picture.", "わたしの えを みてください。", "OK! Show me!", "うん！ みせて！"`],
  // 8. L685: 「もう はなは さいた？」「まだ」→「Me neither!」（しつもんの こたえに ならない）
  [23, 685, `"Me neither! Birimo's flower`, `"Mine neither! Birimo's flower`],
  // 9. L738: リコの ノートは「いえと おなじくらい たかい（as tall as a house）」なのに「いえより たかい」
  [25, 738, `"It's a huge rock with a tiny hole.", "ちいさな あなが ある、とても おおきな いわ だよ。", "Wow! It's taller than a house!", "わあ！ いえより たかいね！"`,
    `"It's a huge rock with a tiny hole.", "ちいさな あなが ある、とても おおきな いわ だよ。", "Wow! It's as tall as a house!", "わあ！ いえと おなじくらい たかいね！"`],
  [25, 738, `"There's a huge rock!", "とても おおきな いわが ある！", "Wow! It's taller than a house!", "わあ！ いえより たかいね！"`,
    `"There's a huge rock!", "とても おおきな いわが ある！", "Wow! It's as tall as a house!", "わあ！ いえと おなじくらい たかいね！"`],
  // 10. L106: 先生の セグメントは「ガサガサ」、ロールプレイ だけ「がさ がさ」
  [4, 106, `"えほんを よもう！ がさ がさ… あなたは だれ？"`, `"えほんを よもう！ ガサガサ… あなたは だれ？"`],
];

const B = (n, i, items) => [n, `teacher.segments.${i}.slide.items`, null, items];
const sayEn = (n, i, from, to) => ["say", "subtitleEn"].map((k) => [n, `teacher.segments.${i}.${k}`, from, to]);

/** [lesson, path, from, to]  from が null なら まるごと かえる */
export const OPS = [
  // 1. クイズの 黒板が こたえを みせて しまう（L147・L1137）／ちがう 文（L144）
  B(147, 19, ["Good morning.", "Good afternoon."]),
  B(1137, 18, ["two s's", "two p's"]),
  B(144, 18, ["I have five pencil.", "I have five pencils."]),
  // 2. クイズの 黒板の じゅんばんが 先生の A・B と はんたい（こたえの B が さきに みえる）
  B(467, 18, ["After that, ～.", "First, ～."]),
  B(473, 18, ["Oh no! What happened?", "Sounds fun!"]),
  B(513, 17, ["jump on the biggest rock", "walk on the bridge"]), // ループ 170: ことば だけ → A・B の 文
  B(756, 18, ["tiring", "tired"]),
  B(757, 18, ["exciting", "excited"]),
  B(759, 18, ["surprising", "surprised"]),
  B(806, 18, ["I'm going to play outside.", "I'm going to eat more vegetables."]), // ループ 170
  B(994, 17, ["41C", "23B"]), /* ループ 241 */
  // 3. クイズの 黒板に A・B が ない（しつもん だけ・ちがう 文・かたち だけ）
  B(333, 18, ["Yes, he is.", "Yes, I am."]),
  B(369, 18, ["Yes, she does.", "Yes, she likes."]),
  B(376, 18, ["What is he doing now?", "What is his job?"]),
  B(380, 18, ["She check the lamp.", "She checks the lamp."]),
  B(370, 18, ["Yes, he does.", "Yes, he cooks does."]),
  B(399, 18, ["a hundred yen", "two hundred yen"]),
  B(427, 18, ["It's in front of the rock.", "It's behind the rock."]),
  B(675, 18, ["It falls.", "It flies up to the moon."]),
  B(682, 18, ["The root grows up.", "The root grows down."]),
  B(280, 18, ["It's from the sea near Shizuoka.", "It's a fish."]),
  B(142, 18, ["I have scissors.", "I don't have scissors."]),
  B(381, 18, ["Me too!", "Me neither."]),
  // 4. よまない もじの クイズ（ループ 167 の L417 と おなじ）
  B(403, 18, ["the W", "the R"]),
  B(420, 17, ["the K", "the F"]),
  // 5. こたえの 黒板が こたえ では ない（L1077・L350・L370・L399・L430・L440）
  ...sayEn(1077, 20, "It's B! That's why", "It's B! Even in the deepest trench. That's why"),
  [1077, "teacher.segments.20.subtitleJa", "こたえは B！ だから", "こたえは B！ いちばん ふかい かいこうでも。だから"],
  B(1077, 20, ["Even in the deepest trench.", "Thank you for caring about my home!"]),
  [350, "teacher.segments.19.say", "It's A! What happened", "It's A! I saw many stars at camp. It was beautiful. What happened"],
  [350, "teacher.segments.19.subtitleEn", "It's A! What happened", "It's A! I saw many stars at camp. It was beautiful. What happened"],
  B(350, 19, ["I saw many stars at camp. It was beautiful."]),
  B(370, 19, ["Yes, he does."]),
  B(399, 19, ["A hundred yen.", "Here's your change."]),
  ...sayEn(430, 19, "It's B! Two lambs", "It's B! The lambs are jumping. Two lambs"),
  B(430, 19, ["The lambs are jumping."]),
  ...sayEn(440, 19, "It's A! I think tells", "It's A! I think she's kind. I think tells"),
  B(440, 19, ["I think she's kind."]),
  // 6. Your turn の 黒板が 先生の いう れいぶんと ちがう
  B(179, 17, ["This is my favorite place."]),
  B(684, 17, ["Kids need sleep to grow!"]),
  B(733, 17, ["I was playing in the park."]),
  B(847, 17, ["I see your point, but I think the park is more fun."]),
  B(967, 17, ["During a typhoon, I stay inside and read a book."]),
  B(1061, 17, ["In short, cats love to sleep in the sun."]),
  B(1144, 17, ["What book would you borrow? ― A book about dinosaurs, because I love them!"]),
  B(1145, 17, ["Maybe learning, because books can change a life."]),
  B(693, 17, ["Three round-trip tickets to Moon Lake, please."]),
  B(695, 17, ["The next train leaves at eleven o'clock from platform 8!"]),
  B(953, 17, ["I practiced every day. As a result, I can swim now!"]),
  B(934, 17, ["I like places with four seasons."]),
  B(1161, 17, ["Our talk is two minutes, so we will probably practice three times."]),
  B(749, 17, ["There's a bed by the window!"]),
  B(1017, 17, ["I'd choose the Market Food Tour because I love soup."]),
  B(1092, 17, ["I wish I could make sick animals better."]),
  B(361, 17, ["He has ～.", "She likes ～."]),
  B(365, 17, ["This is ～.", "He likes ～.", "She has ～."]),
  // 10. L609「your room is in disorder」（こどもの ことば では ない）・L459 字幕・L955 leaky 🚱（のめない 水の しるし）
  [609, "conversation.lines.6.en", "your room is in disorder!", "your room is so messy!"],
  [459, "teacher.segments.18.subtitleEn", "Kiko blank to the aquarium.", "Kiko, blank, to the aquarium."],
  [955, "vocab.2.emoji", null, "🚰"],
  [955, "teacher.segments.4.slide.emoji", null, "🚰"],
];

function main() {
  let changed = 0;
  const raws = new Map();
  const readRaw = (f) => {
    if (!raws.has(f)) raws.set(f, { s: readFileSync(f, "utf8"), changed: false });
    return raws.get(f);
  };
  for (const [w, n, from, to] of RP_OPS) {
    const r = readRaw(RP(w));
    const start = r.s.indexOf(`L(${n},`);
    if (start < 0) throw new Error(`L${n} が ${RP(w)} に ない`);
    let end = r.s.indexOf("\n  L(", start + 1);
    if (end < 0) end = r.s.length;
    const body = r.s.slice(start, end);
    if (body.includes(to)) continue;
    if (!body.includes(from)) throw new Error(`L${n}: "${from.slice(0, 60)}" が ない`);
    r.s = r.s.slice(0, start) + body.replace(from, to) + r.s.slice(end);
    r.changed = true;
    changed++;
    console.log(`${RP(w)} L${n}`);
  }
  if (!DRY) for (const [f, r] of raws) if (r.changed) writeFileSync(f, r.s);

  const files = new Map();
  function load(f) {
    if (!files.has(f)) {
      const raw = readFileSync(f, "utf8");
      files.set(f, { crlf: raw.includes("\r\n"), json: JSON.parse(raw), changed: false });
    }
    return files.get(f);
  }
  for (const [n, path, from, to] of OPS) {
    const file = load(W(Math.ceil(n / 30)));
    const lesson = file.json.lessons.find((l) => l.lessonNo === n);
    if (!lesson) throw new Error(`L${n} not found`);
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
      if (cur.includes(to)) continue;
      if (!cur.includes(from)) throw new Error(`L${n} ${path}: "${from}" が ない: ${cur}`);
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
