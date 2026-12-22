// ループ 166: QA で 見つけた ないようの なおし（2かい うごかしても おなじ）
// node scripts/loop166-content.mjs [--dry]
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { safeReplaceAll } from "./loop162-content.mjs";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ファイル まるごとの おきかえ [file, from, to] */
export const RAW = [
  // 1. L474: 「more best days」は 比較が 2じゅう（ロールプレイの さいごの ことば・声 あり）
  ...[W(16), RP(16)].map((f) => [f, "Let's make more best days together!", "Let's make more great days together!"]),
  ...[W(16), RP(16)].map((f) => [f, "いっしょに もっと いちばんの ひを つくろうね！", "いっしょに もっと すてきな ひを つくろうね！"]),
  // 2. 「Tell about ～」（us／me が ない）→ Tell us about／Talk about（きょうの めあて ほか 9 か所・say と subtitleEn）
  [W(21), "Tell about your trip", "Tell us about your trip"],
  [W(24), "Tell about your trip", "Tell us about your trip"],
  [W(24), "You can tell about your trip", "You can tell us about your trip"],
  [W(34), "Tell about your trip", "Tell us about your trip"],
  [W(22), "Tell about the hero and the villain", "Talk about the hero and the villain"],
  [W(23), "Tell about what you did", "Tell us what you did"],
  [W(25), "Tell about something with words", "Tell what something is like, using words"],
  [W(28), "Tell about your town", "Talk about your town"],
  [W(28), "You can tell about your town", "You can talk about your town"],
  // 3. ことばたらずの 先生の ことば（声 あり）
  [W(30), "More fast friend talk!", "More fast, friendly English!"], // L892（teacherScript と おなじ いいかた）
  [W(22), "Sound time! Three person endings.", "Sound time! Three endings for people."], // L634（-er・-or・-ist）
  [W(8), "Sound time! More long oo. Spoon.", "Sound time! More long oo words. Spoon."], // L212
  // 4. 場面の 文（表示 だけ）
  [W(11), "A friends' dream quiz show on the City of Dreams stage", "The friends' dream quiz show on the City of Dreams stage"], // L327
  [W(5), "The seven day rooms of the Tower of Time", "The seven rooms of the week in the Tower of Time"], // L131
  // 5. L1019・L1045: 「Yes, I mind.」は しぜんな 英語 では ない → Would you mind…? への「はい（いやです）」は Yes, I would.
  [W(34), "Yes, I mind", "Yes, I would"],
  [W(35), "Yes, I mind", "Yes, I would"],
  // 6. L689: 「ねむる たねは めを さますと よそう」は たねが よそうする ように よめる → が
  ...[W(23), RP(23)].map((f) => [f, "ねむる たねは めを さますと よそう", "ねむる たねが めを さますと よそう"]),
];

const sayEn = (n, i, from, to) => ["say", "subtitleEn"].map((k) => [n, `teacher.segments.${i}.${k}`, from, to]);

/** [lesson, path, from, to]  from が null なら まるごと かえる */
export const OPS = [
  // 7. L689: こたえの 黒板に クイズと かんけいの ない「こおり」の 文
  [689, "teacher.segments.19.slide.items", null, ["Paper is made from trees."]],
  // 8. L270: 「I usually」と「I went / It was」の ポイントなのに 黒板に I usually の 文が なく Australia の 文
  [270, "teacher.segments.8.slide.items", null, ["I usually get up at six thirty. I always eat lunch with my friends.", "I went to the sea with my family. It was fun."]],
  // 9. こたえ／Say it の 黒板に 先生が いわない つづき（L1045・L740・L1189）
  [1045, "teacher.segments.15.slide.items", null, ["Not at all!"]],
  [1045, "teacher.segments.19.slide.items", null, ["Not at all!"]],
  [740, "teacher.segments.19.slide.items", null, ["No, I'm not!"]],
  ...sayEn(1189, 20, "It's A! Kind and brave advice.", "It's A! If something is difficult, take a breath and keep going. Kind and brave advice."),
  [1189, "teacher.segments.20.subtitleJa", "こたえは A！ やさしくて", "こたえは A！「むずかしい ときは、いきを すって つづけてね。」やさしくて"],
  [1189, "teacher.segments.20.slide.items", null, ["If something is difficult, take a breath and keep going."]],
  // 10. L737: 黒板が 発音記号（IPA）だけ → 子どもには よめない。先生が いう ことばに
  [737, "teacher.segments.10.slide.items", null, ["begin", "finish", "quick", "simple"]],
];

function main() {
  let changed = 0;
  const raws = new Map();
  const readRaw = (f) => {
    if (!raws.has(f)) raws.set(f, { s: readFileSync(f, "utf8"), changed: false });
    return raws.get(f);
  };
  for (const [f, from, to] of RAW) {
    const r = readRaw(f);
    const { s, n } = safeReplaceAll(r.s, from, to);
    if (!n) continue;
    r.s = s;
    r.changed = true;
    changed += n;
    console.log(`${f}: ${from.slice(0, 50)} ×${n}`);
  }
  if (!DRY) for (const [f, r] of raws) if (r.changed) writeFileSync(f, r.s);

  const files = new Map();
  function load(f) {
    if (!files.has(f)) {
      const raw = raws.get(f)?.changed ? raws.get(f).s : readFileSync(f, "utf8");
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
