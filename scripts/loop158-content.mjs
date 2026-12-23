// ループ 158: QA で 見つけた ないようの なおし（2かい うごかしても おなじ）
// node scripts/loop158-content.mjs [--dry]
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const DRY = process.argv.includes("--dry");

/** 1. 日にちの かず「2にち」「7にち」は 声も 子も まちがえて よむ → ふつか・なのか（1にち ＝ いちにち は そのまま。「2、3にち」も そのまま） */
export const DAY_KANA = { 2: "ふつか", 3: "みっか", 4: "よっか", 5: "いつか", 6: "むいか", 7: "なのか", 8: "ようか", 9: "ここのか", 20: "はつか" };
export const DAY_RE = /(?<![0-9０-９、,])(20|[2-9]) ?にち(?!よう|じ)/g;
export const fixDays = (s) => s.replace(DAY_RE, (_, d) => DAY_KANA[d]);

/** ファイル まるごとの おきかえ [file, from, to]（from が もう ない ときは なにも しない） */
export const RAW = [
  // 2. L399: アメリカ英語は hundred の あとに and を いれない（L946・w32Phonics と おなじ）
  ["content/curriculum/worlds/world-14.json", "hundred and fifty", "hundred fifty"],
  ["content/curriculum/worlds/world-14.json", "Hundred and fifty", "Hundred fifty"],
  ["content/curriculum/worlds/world-14.json", "How much is it all together?", "How much is it altogether?"],
  ["scripts/roleplay/world-14.ts", "hundred and fifty", "hundred fifty"],
  ["scripts/roleplay/world-14.ts", "Hundred and fifty", "Hundred fifty"],
  ["scripts/roleplay/world-14.ts", "How much is it all together?", "How much is it altogether?"],
  // 3. L953: please・ease の -ease は「イーズ」→ この レッスンの ことばの -ease だけ
  ["content/curriculum/worlds/world-32.json", "Sound time! E, A, S, E sounds like the end of geese.", "Sound time! Here, E, A, S, E sounds like the end of geese."],
  // 4. L207: 「すきな きょうかが かようび です」は へんな 英語
  ["content/curriculum/worlds/world-07.json", "Kiko's favorite subject is on Tuesday.", "Kiko has her favorite subject on Tuesday."],
];

/** [lesson, path, from, to]  from が null なら まるごと かえる */
export const OPS = [
  [953, "phonics.tipJa", "-ease は e-a-s-e と かいて「イース」と よむよ。", "この ことばの -ease は e-a-s-e と かいて「イース」と よむよ（please・ease は「イーズ」）。"],
  [953, "teacher.segments.9.subtitleJa", "おとの じかん！ e、a、s、e は「イース」。", "おとの じかん！ ここの e、a、s、e は「イース」。"],
  [207, "teacher.segments.18.subtitleJa", "キコちゃんの いちばん すきな きょうかは かようび。", "キコちゃんは かようびに いちばん すきな きょうかが あるよ。"],
  // 5. L456: 声は「sing や swim に ED は つけない」→ 字幕も（singed は「こげた」で ある ことば）
  [456, "teacher.segments.10.subtitleJa", "singed や swimmed とは いわないよ。", "sing や swim に ed は つけないよ。"],
  // 6. L696: ループ 157 の「ゴン と みじかく」は まちがい（米語の gone は のばす。声も「まるい くち」）
  [696, "phonics.tipJa", "gone は「ゴン」と みじかく よむよ。", "gone は くちを まるく して「ゴーン」と よむよ。"],
  // 7. こたえの 黒板（その セグメントで 先生が いう ことば）
  [1118, "teacher.segments.20.slide.items", null, ["Nod and let them finish.", "Talk to a grown-up you trust."]], // ループ 174
  [953, "teacher.segments.19.slide.items", null, ["The village became green.", "The birds came back, too."]],
  [816, "teacher.segments.18.slide.items", null, ["Onigiri is a kind of rice ball.", "Onigiri is a kind of fish."]],
  // 8. 絵文字（スライドと おなじ 絵）
  // L456 marshmallow・L615 stamp の 🔊 は run19 の きまり（🍡・🏷️ は ちがう 絵。tests/run19-emoji）なので そのまま
  [657, "teacher.segments.4.slide.emoji", null, "🐲"],
];

let changed = 0;
const raws = new Map();
const readRaw = (f) => {
  if (!raws.has(f)) raws.set(f, { s: readFileSync(f, "utf8"), changed: false });
  return raws.get(f);
};
// 1. 日にち
const dayFiles = [
  ...readdirSync("content/curriculum/worlds").filter((f) => f.endsWith(".json")).map((f) => `content/curriculum/worlds/${f}`),
  ...readdirSync("scripts/roleplay").filter((f) => /^world-\d+\.ts$/.test(f)).map((f) => `scripts/roleplay/${f}`),
  "src/lib/curriculum/w27Phonics.ts",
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

// パスで かえる（日にちの あとの JSON を よむ）
const files = new Map();
function lessonOf(n) {
  const f = `content/curriculum/worlds/world-${String(Math.ceil(n / 30)).padStart(2, "0")}.json`;
  if (!files.has(f)) {
    const raw = DRY && raws.get(f)?.changed ? raws.get(f).s : readFileSync(f, "utf8");
    files.set(f, { crlf: raw.includes("\r\n"), json: JSON.parse(raw), changed: false });
  }
  const file = files.get(f);
  const lesson = file.json.lessons.find((l) => l.n === n || l.number === n || l.lessonNo === n);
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
      if (cur.includes(to)) continue; // もう なおして ある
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
