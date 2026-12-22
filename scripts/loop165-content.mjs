// ループ 165: QA で 見つけた ないようの なおし（2かい うごかしても おなじ）
// node scripts/loop165-content.mjs [--dry]
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { safeReplaceAll } from "./loop162-content.mjs";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ファイル まるごとの おきかえ [file, from, to] */
export const RAW = [
  // 1. L1198: ループ 164 で teacherScript だけ「Hall of Wisdom」に した。かいわと 先生の ことばも（プリヤと はじめて あったのは ワールド 35）
  [W(40), "Sure. At the Round Table, Priya and I were shy,", "Sure. At the Hall of Wisdom, Priya and I were shy,"],
  //    （かなで: 議事堂 は 3年の 子の よみの ひょうに ない。マップの かなの 名前と おなじ）
  [W(40), "いいよ。えんたくで、プリヤと わたしは", "いいよ。ちえの ぎじどうで、プリヤと わたしは"],
  [W(40), "リコちゃん「もちろん。えんたくで、プリヤと", "リコちゃん「もちろん。ちえの ぎじどうで、プリヤと"],
  [W(40), "ちえの 議事堂で、プリヤと", "ちえの ぎじどうで、プリヤと"],
  // 2. ループ 164 で のこった ワールドの ふるい 名前（L960 の かな・ワールド 37 の さいしょの まとめ）
  ...[W(32), RP(32)].flatMap((f) => [
    [f, "かざん！ ひの しまだ！", "かざん！ ほのおの かざんとうだ！"],
    [f, "そう！ ひの しまだ！", "そう！ ほのおの かざんとうだ！"],
  ]),
  [W(37), "ものがたりの めいきゅうの ことを", "おとぎの めいきゅうの ことを"],
  // 3. L1021: レオ（L625 ハルの ペンパル）は スキーが すき
  [W(35), "Leo, Haru's pen pal, is from a mountain town and loves soccer.", "Leo, Haru's pen pal, is from a mountain town and loves skiing and soccer."],
  // 8. ワールド 39 の マテオ（南アメリカ）は ワールド 28 の マテオ（メキシコ＝北アメリカ）と べつの 子 → なまえを ティアゴに
  ...[W(39), RP(39)].flatMap((f) => [
    [f, "Mateo", "Tiago"],
    [f, "マテオ", "ティアゴ"],
  ]),
  // 10. L802: 「my nose smells cake」は しぜんな 英語 では ない
  ...[W(27), RP(27)].map((f) => [f, "Me too! But my nose smells cake.", "Me too! But I can smell cake."]),
  [W(27), "「ぼくも！ でも はなが ケーキの においを かいでる。」", "「ぼくも！ でも ケーキの においが する。」"],
  [W(27), "ぼくも！ でも はなが ケーキの においを かいでる。すって… ケーキ！", "ぼくも！ でも ケーキの においが する。すって… ケーキ！"],
];

const sayEn = (n, i, from, to) => ["say", "subtitleEn"].map((k) => [n, `teacher.segments.${i}.${k}`, from, to]);

/** [lesson, path, from, to]  from が null なら まるごと かえる */
export const OPS = [
  // 4. ループ 164 で say だけ かえて 日本語の 字幕が のこった
  [1088, "teacher.segments.19.subtitleJa", "こたえは B！ こおりの ように つめたい。", "こたえは B！ 風は こおりの ように つめたかった。"],
  [844, "teacher.segments.19.subtitleJa", "こたえは A！ another は", "こたえは A！ Another reason is that…「もう 1つの りゆうは…」。another は"],
  // 5. L1087: こたえは B（Oren's knees were shaking.）なのに 黒板は キコの 文
  ...sayEn(1087, 19, "It's B! We can see", "It's B! Oren's knees were shaking. We can see"),
  [1087, "teacher.segments.19.subtitleJa", "こたえは B！ ひざが", "こたえは B！ オレンの ひざが ふるえて いた。ひざが"],
  [1087, "teacher.segments.19.slide.items", null, ["Oren's knees were shaking."]],
  // 6. クイズ／こたえの 黒板（L891・L296・L506・L773・L869・L898・L61・L876・L415・L591・L1019・L767・L555）
  ...sayEn(891, 19, "It's B! Nobody", "It's B! No, it's a smart guess with a reason. Nobody"),
  [891, "teacher.segments.19.subtitleJa", "こたえは B！ みらいは", "こたえは B！ りゆうの ある かしこい すいそく。みらいは"],
  [891, "teacher.segments.19.slide.items", null, ["No, it's a smart guess with a reason."]],
  [296, "teacher.segments.18.slide.items", null, ["Let's save the sea turtles.", "Sea turtles are in danger."]],
  [506, "teacher.segments.18.slide.items", null, ["Yes, I am.", "Yes, I do."]],
  [506, "teacher.segments.19.slide.items", null, ["Yes, I am."]],
  [773, "teacher.segments.16.slide.items", null, ["Good luck! You can do it!"]],
  [773, "teacher.segments.18.slide.items", null, ["Good luck!"]],
  [869, "teacher.segments.19.slide.items", null, ["Pip's newsroom"]],
  ...sayEn(898, 18, "It's B! The light", "It's B! No, you fix them yourself. The light"),
  [898, "teacher.segments.18.subtitleJa", "こたえは B！ ライトが", "こたえは B！ じぶんで なおすよ。ライトが"],
  [898, "teacher.segments.18.slide.items", null, ["No, you fix them yourself."]],
  [61, "teacher.segments.18.slide.items", null, ["Hola!"]],
  ...sayEn(876, 19, "It's A! People", "It's A! A person who designs games. People"),
  [876, "teacher.segments.19.subtitleJa", "こたえは A！ ひとには", "こたえは A！ a person who designs games。ひとには"],
  [876, "teacher.segments.19.slide.title", null, "Answer"],
  [876, "teacher.segments.19.slide.items", null, ["A person who designs games."]],
  [415, "teacher.segments.7.slide.items", null, ["The tomatoes are red, and the cucumbers are green.", "My lunch box has fish, fish and fish! And a little rice.", "Mine has one sandwich and fifteen cookies. Please try it!", "Ha ha! Everyone did a great job. The winner is... all of you!"]],
  [591, "teacher.segments.19.slide.items", null, ["Her grandpa plays the big one."]],
  [1019, "teacher.segments.19.slide.items", null, ["Not at all."]],
  [767, "teacher.segments.18.slide.items", null, ["Speak louder, please.", "Speak more slowly."]],
  [767, "teacher.segments.19.slide.items", null, ["Speak more slowly."]],
  [555, "teacher.segments.18.slide.items", null, ["We must clean up.", "We should help each other."]],
  // 7. 黒板の 大文字の 強勢の しるし（run19 P7）: L767・L1154
  [767, "teacher.segments.9.slide.items", null, ["she", "Riko", "She plays the princess.", "Riko sang this song."]],
  [767, "teacher.segments.10.slide.items", null, ["my", "Monday", "This is my line.", "We practice on Monday."]],
  [1154, "teacher.segments.8.slide.items", null, ["We disagree because", "We do not agree", "The other team said"]],
  // 9. じじつの まちがい
  //  L671: ゆげ（みえる みずの つぶ）と すいじょうき（みえない 気体）は ちがう（4年の 理科）
  [671, "school.expressions.1.ja", "ゆげ（すいじょうき）に なるよ。", "ゆげに なるよ。"],
  [671, "vocab.2.ja", null, "ゆげ"],
  //  L1107: オオカミは 月に むかって ほえる わけでは ない
  ...sayEn(1107, 3, "It howls at the moon.", "It howls at night."),
  [1107, "teacher.segments.3.subtitleJa", "月に むかって ほえるよ。", "夜に とおぼえを するよ。"],
  //  L1199: ながれぼしは 星 では ない
  ...sayEn(1199, 3, "A star that flies fast across the sky.", "A tiny space rock that glows across the sky."),
  [1199, "teacher.segments.3.subtitleJa", "そらを すうっと はやく とぶ 星。", "うちゅうの 小さな いしが そらで ひかって とぶよ。"],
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
      // to が from を ふくむ ときは「to が もう ある」で 2かいめを とめる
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
