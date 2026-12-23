// ループ 169: QA で 見つけた ないようの なおし（2かい うごかしても おなじ）
// node scripts/loop169-content.mjs [--dry]
// ロールプレイは scripts/roleplay/world-NN.ts を なおして から `npm run roleplay:merge -- <world>` で JSON に うつす。
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to]  ts の L(lesson, … ) の なか だけで 1かい おきかえる */
export const RP_OPS = [
  // 9. L85: ハルは この レッスンで「サッカーと ピザ」。こたえ A0 だけ「カレーライスが すき」（A1 は ピザ）
  [3, 85, `"なんの たべものが すき？", "I like curry and rice!", "カレーライスが すき！"`, `"なんの たべものが すき？", "I like pizza! Yummy!", "ピザが すき！ おいしいよね！"`],
  // 9. L1077: ループ 168 の「Let's really do it!」は t3 で ほかの アイデアを えらんだ ときに つながらない
  [36, 1077, `T("Let's really do it! Let's share what we learned with our families!", "ほんとうに やろう！ まなんだ ことを かぞくに つたえよう！"`,
    `T("So let's start at home. Let's share what we learned with our families!", "じゃあ、まずは おうちから。まなんだ ことを かぞくに つたえよう！"`],
];

const B = (n, i, items) => [n, `teacher.segments.${i}.slide.items`, null, items];
const sayEn = (n, i, from, to) => ["say", "subtitleEn"].map((k) => [n, `teacher.segments.${i}.${k}`, from, to]);

/** [lesson, path, from, to]  from が null なら まるごと かえる */
export const OPS = [
  // 1. クイズの 黒板が こたえを みせる／かたち だけ（こたえの かたち）
  B(314, 18, ["taller", "teacher"]),
  B(364, 18, ["Riko have a notebook.", "Riko has a notebook."]),
  B(437, 18, ["They're eating lunch.", "She's eating lunch."]),
  B(445, 18, ["Today, I writing my diary.", "Today, I'm writing my diary."]),
  B(522, 18, ["I'm as fast as a horse.", "I'm not as fast as a horse."]),
  B(627, 18, ["I like video calls.", "I like video calls because I can see my friend's face."]),
  B(386, 17, ["Does she works?", "Does she work?"]),
  B(402, 18, ["First, cut the carrots.", "First, the carrots cut."]),
  B(429, 18, ["Yes, it is.", "Yes, it does."]),
  B(551, 18, ["Yes, you do.", "Yes, I am."]),
  B(587, 18, ["They can reuse old shirts.", "The shop is closed."]),
  B(218, 18, ["It's three hundred yen.", "It's three yen."]),
  // 2. クイズの 黒板に A・B が ない（しつもん だけ・ことば 1つ だけ）
  B(315, 18, ["Because I like music.", "I'm a radio."]),
  B(341, 18, ["I get up at seven.", "I get up at the station."]),
  B(346, 18, ["I go to the sea every day.", "I went to the sea in summer."]),
  B(255, 18, ["How about Canada?", "One ticket, please."]),
  B(261, 18, ["I see a big fish.", "I saw a big fish."]),
  B(264, 18, ["I played a movie.", "I watched a movie."]),
  B(275, 18, ["It's a crab.", "It's a dolphin."]),
  B(343, 18, ["They have six classes a day.", "They have six lunches a day."]),
  B(349, 18, ["It was exciting!", "It's on the third floor."]),
  B(282, 18, ["to the beach", "to the snowy mountains"]),
  B(284, 17, ["In Venice, people go by boat.", "In Venice, people go by pony."]),
  B(285, 17, ["The sun is strong.", "It's snowy."]),
  B(293, 18, ["reuse", "recycle"]),
  B(316, 18, ["the giraffe", "the mouse"]),
  B(322, 18, ["I want to say thank you.", "I would like to say thank you."]),
  B(326, 18, ["My best memory is...", "Because..."]),
  B(215, 18, ["Thank you so much!", "You're welcome.", "Excuse me."]),
  B(214, 18, ["next to the park", "between the park and the bookstore"]),
  // 3. 1・2年の 音の クイズ: ことば だけ → ことば ＋ A・B
  B(213, 18, ["moon", "book"]),
  B(225, 18, ["house", "snow"]),
  B(325, 18, ["S, A, I, D", "like red", "like day"]),
  B(374, 18, ["plays", "Y S", "I E S"]),
  B(294, 18, ["stew", "oh", "oo"]),
  B(304, 18, ["smiled", "t", "d"]),
  B(336, 18, ["badminton", "two", "three"]),
  B(339, 18, ["elevator", "three", "four"]),
  B(240, 18, ["house", "cow", "oy", "ow"]),
  B(250, 18, ["park", "ar", "or"]),
  B(195, 18, ["see", "sea", "the same", "different"]),
  // 4. クイズの 黒板の 文が 先生の よむ 文と ちがう
  B(569, 18, ["You don't have to carry it alone.", "We must put the tools back."]),
  B(581, 18, ["Make yourself at home.", "What a lovely house!"]),
  // 5. こたえの 黒板が こたえ では ない／先生が いわない 文
  B(380, 19, ["She checks the lamp."]),
  B(333, 19, ["Yes, he is."]),
  B(806, 19, ["I'm going to eat more vegetables."]), // ループ 178 で こたえの 文に
  B(513, 18, ["The bridge is the safest way."]),
  B(1046, 19, ["a fact"]),
  ...sayEn(450, 18, "It's B! Two people", "It's B! Riko and Kiko are dancing. Two people"),
  [450, "teacher.segments.18.subtitleJa", "こたえは B！ ふたり", "こたえは B！ リコと キコが おどって いる。ふたり"],
  B(450, 18, ["Riko and Kiko are dancing."]),
  ...sayEn(1075, 20, "It's A! Fair and friendly.", "It's A! You first, and then you. Fair and friendly."),
  [1075, "teacher.segments.20.subtitleJa", "こたえは A！ こうへいで", "こたえは A！「さきに きみ、その あとで きみ」。こうへいで"],
  B(1075, 20, ["You first, and then you."]),
  // 6. Your turn の 黒板が 先生の いう れいぶんと ちがう
  B(85, 17, ["I like ～ and ～."]),
  B(310, 17, ["We had ～.", "It was ～.", "There were ～."]),
  B(388, 16, ["This town has ～.", "The people here ～.", "I love ～."]),
  B(725, 17, ["Go straight, and turn left at the stairs."]),
  B(1046, 17, ["I agree with Priya because rest is important, too."]),
  B(1182, 18, ["There are ～."]),
  B(1198, 17, ["I believe that music connects people, because everyone can sing."]),
  B(841, 17, ["My smile shines when my friends share ideas."]),
  B(948, 18, ["There are twice as many pencils as erasers."]),
  B(729, 17, ["It's probably sunny.", "Or maybe it's rainy."]),
  B(65, 16, ["Hello. I'm ～. Nice to meet you.", "What's your name?"]),
  B(1075, 18, ["Yes, Kiko. Go ahead."]),
  B(611, 17, ["He's out right now. Can I take a message?"]),
  B(516, 16, ["Which is more beautiful?", "I think this one is."]),
  B(1132, 17, ["I was nervous before my first lesson."]), // ループ 170: 2つめは つぎの クイズの こたえ だった
  B(1000, 16, ["We've arrived!", "The best part was the window seat!"]),
  B(1020, 16, ["The best part was the boat ride."]),
  B(1097, 16, ["Boom! The sky lit up over my town."]),
  B(1100, 16, ["A little robot wants to be a chef, but it burns every pancake!"]),
  B(1101, 17, ["The old box was very quiet, and then… it moved! BOO!"]),
  B(1143, 17, ["I turn off the water when I brush my teeth."]),
  B(1158, 16, ["I can ～."]),
  B(1121, 16, ["I had a fight about ～."]),
  B(1094, 17, ["Before that day, I had never seen snow."]),
  B(1150, 16, ["Biking is fun. Moreover, it's good for the earth."]),
  B(1065, 17, ["In short, I played outside and had lots of fun."]),
  B(1054, 17, ["It has a special body because ～."]),
  B(1034, 17, ["What can you do for your community?", "We can ～."]),
  B(868, 17, ["I think we should ～.", "First, ～.", "Second, ～."]),
  B(866, 17, ["I think we should ～, because ～."]),
  B(859, 17, ["Which is more fun, a festival or a picnic?"]),
  B(1160, 16, ["Step one, we'll ～."]),
  // 7. くりかえしの 黒板に 先生が いわない 文
  B(1198, 15, ["Can you give an example?"]),
  B(1190, 16, ["What's your dream? ― I'd like to write children's books."]),
  B(1031, 15, ["Which right is the most important to you?"]),
  B(1031, 16, ["The right to be safe, because everyone needs to feel safe."]),
  // 8. のこりの 黒板・字幕・絵
  B(280, 10, ["giant", "goat", "page", "bag"]),
  B(350, 9, ["jumped", "rice", "sunny", "draw"]),
  [1075, "teacher.segments.10.subtitleEn", "The strong beat is on COL.", "The strong beat is the second one."],
  [1117, "teacher.segments.11.subtitleEn", "Link it, ge-dover.", "Link it, like one word. Getover."],
  // L554: nail（くぎ）が 🔨（おなじ レッスンの hammer と おなじ 絵）
  [554, "vocab.2.emoji", null, "🔩"],
  [554, "teacher.segments.4.slide.emoji", null, "🔩"],
  // 10. L1074: 0 は「ビリモが 発表」（JA・6 の After Birimo's talk）・8 は「ねむる？」の こたえが ない（ロールプレイは Scientists are still finding out!）
  ...sayEn(1074, 0, "Today, Birimo asks, Do deep-sea animals sleep?", "Today, Birimo gives a talk. Do deep-sea animals sleep?"),
  ...sayEn(1074, 8, "Birimo says, Many lanternfish", "Birimo says, Scientists are still finding out! But many lanternfish"),
  [1074, "teacher.segments.8.subtitleJa", "ビリモ「おおくの", "ビリモ「かがくしゃも まだ しらべて いる ところ なんだって！ でも おおくの"],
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
