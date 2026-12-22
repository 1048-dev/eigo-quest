// ループ 159: QA で 見つけた ないようの なおし（2かい うごかしても おなじ）
// node scripts/loop159-content.mjs [--dry]
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const DRY = process.argv.includes("--dry");

/**
 * 1. 日にちの かず（ループ 158 の のこり）: 「、」の あとも（「ううん、3にち」「B、3にちかん」）・10 / 14 / 24 にち。
 *    「2、3にち」（かずの すぐ あとの 、）と 1にち（いちにち）は そのまま。
 */
export const DAY_KANA = { 2: "ふつか", 3: "みっか", 4: "よっか", 5: "いつか", 6: "むいか", 7: "なのか", 8: "ようか", 9: "ここのか", 10: "とおか", 14: "じゅうよっか", 20: "はつか", 24: "にじゅうよっか" };
export const DAY_RE = /(?<![0-9０-９]|[0-9０-９] ?[、,])(24|20|14|10|[2-9]) ?にち(?!よう|じ)/g;
export const fixDays = (s) => s.replace(DAY_RE, (_, d) => DAY_KANA[d]);

const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ファイル まるごとの おきかえ [file, from, to]（日にちの あとに する。from が もう ない ときは なにも しない） */
export const RAW = [
  // 1. 日にち（regex の あと）
  [W(23), "1 にちめ、ふつかめ", "いちにちめ、ふつかめ"],
  [W(2), "1がつ 1にちの", "1がつ ついたちの"],
  [W(27), "こんどは ゆびで いつか かぞえて", "こんどは ゆびで いつかぶん かぞえて"],
  [W(27), "カレンダー！ いつか！", "カレンダー！ いつかぶん！"],
  // 2. アメリカ英語: tap → faucet（L954〜960・L1158。tests/final-content-review は L1087 など で faucet に きめて いる）
  ...[W(32), W(39), RP(32), RP(39)].flatMap((f) => [
    [f, "the tap", "the faucet"],
    [f, "Tap off!", "Faucet off!"],
    [f, "Captain Tap", "Captain Faucet"],
    [f, "twenty taps", "twenty faucets"],
    [f, "Twenty taps", "Twenty faucets"],
    [f, "Your tap will", "Your faucet will"],
    [f, "leaky tap", "leaky faucet"],
  ]),
  [W(32), "Tap. Turn it on, and water comes out. Turn it off, and it stops. Tap!", "Faucet. Turn it on, and water comes out. Turn it off, and it stops. Faucet!"],
  [W(32), "tap。ひねると 水が でる。", "faucet。ひねると 水が でる。"],
  [W(39), "Tap. Water comes out of it. Turn it on, turn it off. Tap!", "Faucet. Water comes out of it. Turn it on, turn it off. Faucet!"],
  [W(39), "tap。水が 出て くる ところ。", "faucet。水が 出て くる ところ。"],
  [W(39), "Speed challenge! Tap! Bottle! Fold! Fly! Faster! Fold! Tap! Fly!", "Speed challenge! Faucet! Bottle! Fold! Fly! Faster! Fold! Faucet! Fly!"],
  // 3. break time → recess（ループ 111 で L33 を なおした のと おなじ。longer breaks は そのまま）
  ...[W(35), RP(35)].flatMap((f) => [
    [f, "Our break time is only ten minutes", "Our recess is only ten minutes"],
    [f, "break time is only ten minutes", "recess is only ten minutes"],
    [f, "make break time fair", "make recess fair"],
    [f, "Now break time is fair", "Now recess is fair"],
    [f, "what about break time?", "what about recess?"],
    [f, "Just like at break time!", "Just like at recess!"],
    [f, "fairness at break time", "fairness at recess"],
    [f, "a fair break time plan", "a fair recess plan"],
    [f, "Break time is also an important activity", "Recess is also an important activity"],
    [f, "at break time", "at recess"],
  ]),
  [W(35), "Break time. The free time between lessons. No books, just fun! Break time!", "Recess. The free time between lessons. No books, just fun! Recess!"],
  [W(35), "break time。じゅぎょうと", "recess。じゅぎょうと"],
  [W(27), "Break time! Turn off the screen.", "Take a break! Turn off the screen."],
  // 4. bird post → bird mail（by post は イギリス英語）
  ...[W(21), RP(21)].flatMap((f) => [[f, "bird post", "bird mail"], [f, "Bird post", "Bird mail"], [f, "Bird Post", "Bird Mail"]]),
  // 5. bin → trash can（L595）・coach は trainer では ない（L351）・Monday through Friday（L794）
  [W(20), "trash in the bin", "trash in the trash can"],
  [RP(20), "trash in the bin", "trash in the trash can"],
  [W(12), "Coach. Your team's trainer.", "Coach. Your team's teacher."],
  [W(27), "Monday to Friday!", "Monday through Friday!"],
  // 6. L546: er を つけると「いつも」どうぐ では ない（teacher・helper）。L620: 子どもは パイの はなしに いない
  [W(19), "Add E R, and it becomes a tool or machine.", "Add E R, and it can name a tool or machine."],
  [W(19), "er を つけると どうぐや きかいに なるよ。", "er を つけると どうぐや きかいの なまえに なる ことが あるよ。"],
  ...[W(21), RP(21)].flatMap((f) => [
    [f, "So you and I didn't eat the pie!", "So none of us ate the pie!"],
    [f, "だから きみも わたしも パイを たべて いない！", "だから だれも パイを たべて いない！"],
  ]),
  // 7. ar の ふりかえりも r の したを わすれない（L245）
  [W(9), "ぜんぶ くちを おおきく「アー」！", "ぜんぶ くちを おおきく「アー」、さいごに したを まるめて！"],
];

/** [lesson, path, from, to]  from が null なら まるごと かえる（こたえ・「Your turn」の 黒板 ＝ その セグメントで 先生が いう ことば） */
export const OPS = [
  [718, "teacher.segments.17.slide.items", null, ["I haven't been abroad yet. I want to visit Canada someday!"]],
  [718, "teacher.segments.19.slide.items", null, ["Yes, I have.", "No, I haven't."]],
  [199, "teacher.segments.18.slide.items", null, ["She is good at drawing.", "She is good at soccer."]],
  [199, "teacher.segments.19.slide.items", null, ["She is good at drawing."]],
  [730, "teacher.segments.17.slide.items", null, ["It must be a pencil because you can write with it!"]],
  [512, "teacher.segments.18.slide.items", null, ["The cat is shorter than the giraffe."]],
  [584, "teacher.segments.19.slide.items", null, ["They were too loud."]],
  [233, "teacher.segments.19.slide.items", null, ["I like swimming."]],
  [738, "teacher.segments.17.slide.items", null, ["It's a huge bed!", "It's a tiny eraser!"]],
  [803, "teacher.segments.17.slide.items", null, ["You can draw her a picture.", "You can call her."]],
  [715, "teacher.segments.17.slide.items", null, ["First, we'll go to the park.", "Then, we'll have lunch.", "Finally, we'll go home."]],
  [902, "teacher.segments.17.slide.items", null, ["People used to carry big packs."]],
  [961, "teacher.segments.18.slide.items", null, ["That tree is a cherry tree."]],
  [1164, "teacher.segments.8.slide.items", null, ["That's a great point. However, someone needs to look after the shelf."]],
  [1164, "teacher.segments.18.slide.items", null, ["That's a great point.", "That's wrong."]],
  [856, "teacher.segments.6.slide.items", null, ["Cool? I touched it. It's warm, not cold!", "What do you mean by \"cool\"?", "Here, it means great.", "Oh, it means great!"]],
  [856, "teacher.segments.19.slide.items", null, ["A galley is a kitchen on a ship."]],
  // アメリカ英語の ことば（vocab と ことばの スライド）
  [954, "vocab.2.en", null, "faucet"],
  [954, "teacher.segments.4.slide.items", null, ["faucet"]],
  [1158, "vocab.1.en", null, "faucet"],
  [1158, "teacher.segments.3.slide.items", null, ["faucet"]],
  [1023, "vocab.0.en", null, "recess"],
  [1023, "teacher.segments.2.slide.items", null, ["recess"]],
  [819, "teacher.segments.20.slide.items", null,["Let me tell you about my town.", "My town has a big river and a famous festival."]],
];

let changed = 0;
const raws = new Map();
const readRaw = (f) => {
  if (!raws.has(f)) raws.set(f, { s: readFileSync(f, "utf8"), changed: false });
  return raws.get(f);
};
const worldFiles = readdirSync("content/curriculum/worlds").filter((f) => f.endsWith(".json")).map((f) => `content/curriculum/worlds/${f}`);
const dayFiles = [
  ...worldFiles,
  ...readdirSync("scripts/roleplay").filter((f) => /^world-\d+\.ts$/.test(f)).map((f) => `scripts/roleplay/${f}`),
  ...readdirSync("content/library").filter((f) => f.endsWith(".json")).map((f) => `content/library/${f}`),
  ...readdirSync("content/yearly").filter((f) => f.endsWith(".json")).map((f) => `content/yearly/${f}`),
];
for (const f of dayFiles) {
  const r = readRaw(f);
  const n = (r.s.match(DAY_RE) ?? []).length;
  if (!n) continue;
  r.s = fixDays(r.s);
  r.changed = true;
  changed += n;
  console.log(`${f}: 日にち ${n}`);
}
for (const [f, from, to] of RAW) {
  const r = readRaw(f);
  const n = r.s.split(from).length - 1;
  if (!n) continue;
  r.s = r.s.split(from).join(to);
  r.changed = true;
  changed += n;
  console.log(`${f}: ${from} ×${n}`);
}
for (const [f, r] of raws) if (r.changed && !DRY) writeFileSync(f, r.s);

// JSON（RAW の あとの 中身を よむ）
const files = new Map();
function load(f) {
  if (!files.has(f)) {
    const raw = raws.get(f)?.changed ? raws.get(f).s : readFileSync(f, "utf8");
    files.set(f, { crlf: raw.includes("\r\n"), json: JSON.parse(raw), changed: false });
  }
  return files.get(f);
}
function lessonOf(n) {
  const file = load(W(Math.ceil(n / 30)));
  const lesson = file.json.lessons.find((l) => l.lessonNo === n);
  if (!lesson) throw new Error(`L${n} not found`);
  return { file, lesson };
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
    if (!cur.includes(from)) {
      if (cur.includes(to)) continue;
      throw new Error(`L${n} ${path}: "${from}" が ない: ${cur}`);
    }
    parent[last] = cur.replace(from, to);
  }
  file.changed = true;
  changed++;
  console.log(`L${n} ${path}`);
}

/**
 * 8. ことばの スライド（kind "words"・1語）の 絵文字は その レッスンの vocab と おなじ 絵に する。
 *    run19 は vocab と うごきカードの 絵文字を なおしたが、先生の スライドは そのままだった（🦯 walking stick・♨️ steam・🧴 glue …）。
 */
export function wordSlideEmojiMismatches(lesson) {
  const vmap = new Map((lesson.vocab ?? []).map((v) => [String(v.en).toLowerCase(), v.emoji]));
  const out = [];
  (lesson.teacher?.segments ?? []).forEach((s, i) => {
    if (s.kind !== "words" || !s.slide?.emoji || (s.slide.items ?? []).length !== 1) return;
    const ve = vmap.get(String(s.slide.items[0]).toLowerCase());
    if (ve && ve !== s.slide.emoji) out.push({ i, emoji: ve });
  });
  return out;
}
let emo = 0;
for (const f of worldFiles) {
  const file = load(f);
  for (const lesson of file.json.lessons) {
    for (const { i, emoji } of wordSlideEmojiMismatches(lesson)) {
      lesson.teacher.segments[i].slide.emoji = emoji;
      file.changed = true;
      emo++;
    }
  }
}
if (emo) console.log(`ことばの スライドの 絵文字: ${emo}`);
changed += emo;

if (!DRY) for (const [f, file] of files) {
  if (!file.changed) continue;
  let s = JSON.stringify(file.json, null, 2) + "\n";
  if (file.crlf) s = s.replace(/\n/g, "\r\n");
  writeFileSync(f, s);
}
console.log(`${DRY ? "dry: " : ""}${changed} かえた`);
