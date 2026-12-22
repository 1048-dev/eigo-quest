// ループ 161: QA で 見つけた ないようの なおし（2かい うごかしても おなじ）
// node scripts/loop161-content.mjs [--dry]
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ファイル まるごとの おきかえ [file, from, to]（from が もう ない ときは なにも しない） */
export const RAW = [
  // 1. L979・L980 の 目標（goalJa）が ループ 160 の ロールプレイと あって いなかった（キコは もう エンバーの やく では ない）
  [W(33), "キコが エンバーの やくを するよ。エンバーが「もどって いい？」と きいて きたら、", "キコが おべんとうばこを わすれた 子の やくを するよ。「もどって いい？」と きいて きたら、"],
  [W(33), "ビリモが エンバーの やくを するよ。エンバーと いっしょに ひなん くんれんの しかいを しよう。", "ビリモと いっしょに ひなん くんれんの しかいを しよう。"],
  // 2. L792: 「What have you done for a long time?」は「（もう おわった）なにを した？」に きこえる → しぜんな しつもんに
  ...[W(27), RP(27)].map((f) => [f, "What have you done for a long time?", "What's something you've done for a long time?"]),
  // 3. L1127: 「How do you feel?」に「Totally!」は あわない。せっとく された 子は「Was it worth it?」と きかない（ループ 154）
  //    → 「It was so worth it! Don't you think?」（Totally! が しぜんな こたえに なる）
  ...[W(38), RP(38)].flatMap((f) => [
    ...["How do you feel?", "Was it worth it?"].map((q) => [f, `The valleys are full of clouds! You were right. ${q}`, "The valleys are full of clouds! You were right. It was so worth it! Don't you think?"]),
    ...["どんな きもち？", "きて よかった？"].map((q) => [f, `たにが くもで いっぱい！ きみの いう とおり だった。${q}`, "たにが くもで いっぱい！ きみの いう とおり だった。ほんとうに きて よかった！ そう おもわない？"]),
  ]),
  // 4. L839・L840: おしょうがつの おもちは あまく ない（soft and chewy）・「おこめの ケーキの 1しゅるい」は ちょくやく
  ...[W(28), RP(28)].flatMap((f) => [
    [f, "because it's soft and sweet", "because it's soft and chewy"],
    [f, "Soft and sweet? Yum!", "Soft and chewy? Yum!"],
    [f, "やわらかくて あまい？ おいしそう！", "やわらかくて もちもち？ おいしそう！"],
    [f, "やわらかくて あまいから", "やわらかくて もちもち だから"],
    [f, "おもちは おこめの ケーキの 1しゅるいだよ", "おもちは おこめで できた たべもの だよ"],
    [f, "おもちは おこめの おかしの いっしゅ", "おもちは おこめで できた たべもの"],
  ]),
  // 5. L200 ほか: 人を しょうかい する ときは「これは」 では なく「こちらは」
  ...[W(7), RP(7)].flatMap((f) => [
    [f, "\"これは 〇〇。\"", "\"こちらは 〇〇。\""],
    [f, "\"これは しんゆうの 〇〇。\"", "\"こちらは しんゆうの 〇〇。\""],
  ]),
];

/** クイズの せりふ「A, … B, …」から ふたつの こたえを とりだす（scripts/loop160-content.mjs と おなじ） */
export function quizChoices(say) {
  const m = String(say).match(/\bA, (.+?)\s+B, (.+)$/);
  if (!m) return null;
  const a = m[1].replace(/\s+Or$/, "").trim();
  const b = m[2].split(/\s+(?=Think!|どっち|Which one|Which is|Hmm)/)[0].trim();
  const tidy = (s) => (/^[a-z]/.test(s) ? s.replace(/\.$/, "") : s);
  return a && b ? [tidy(a), tidy(b)] : null;
}

/** 6. クイズの 黒板が こたえを みせて いた（L200 she・L1057 B の 文）・レッスンの 名前 だけ（L929）→ A と B */
export const QUIZ_BOARDS = [[200, 18], [1057, 17], [929, 18]];

/** [lesson, path, from, to]  from が null なら まるごと かえる */
export const OPS = [
  // 7. 文の かたちの 黒板は 大文字で はじめる（ループ 160 の L1199・L1117）
  [1199, "teacher.segments.17.slide.items", null, ["Yes, it's the end.", "No, we'll keep reading, singing and talking."]],
  [1117, "teacher.segments.19.slide.items", null, ["One mistake doesn't stop the music.", "Never play again."]],
  // 8. こたえの 黒板に こたえが ない・ちがう（L660 courage・L739 "correct"・L939 みみの はなし）
  [660, "teacher.segments.19.slide.items", null, ["courage", "Look! The last page of the open book has a picture of a green leaf.", "And a map! It says Green Laboratory. That's our next stop."]],
  [739, "teacher.segments.19.slide.items", null, ["A carrot!"]],
  ...["say", "subtitleEn"].map((k) => [939, `teacher.segments.19.${k}`, "It's A! They share their heat. Opposite homes, opposite ears! Great thinking!", "It's A, to keep warm! They share their heat. Great thinking!"]),
  [939, "teacher.segments.19.subtitleJa", "こたえは A！ ねつを わけあうんだ。「はんたいの すみか、はんたいの みみ！」 よく かんがえたね！", "こたえは A、あたたかく いる ため！ ねつを わけあうんだ。よく かんがえたね！"],
  [939, "teacher.segments.19.slide.items", null, ["To keep warm.", "They share their heat."]],
  // 「Your turn」の 黒板 ＝ 先生が いう れいぶん
  [939, "teacher.segments.17.slide.items", null, ["I wear a thick coat to keep warm."]],
  [792, "teacher.segments.17.slide.items", null, ["I've drawn pictures since I was six!"]],
  // 9. だれの ことばか わからない（L451 先生の こたえ・L638 ビリモの こたえ／おはなしに ない マントの ばめん）
  ...["say", "subtitleEn"].map((k) => [451, `teacher.segments.7.${k}`, "Riko asks, How long ago? Maybe a thousand years.", "Riko asks, How long ago? And I say, Maybe a thousand years ago."]),
  ...["say", "subtitleEn"].map((k) => [638, `teacher.segments.7.${k}`, "Riko asks, Why did he want it? He wanted to control the storms. He tried to steal it at night. But Kai protected it! Silly Lord Grim tripped on his cape!", "Riko asks, Why did he want it? Birimo says, He wanted to control the storms. He tried to steal it at night. Kiko says, But Kai protected it! She's the protector of the village!"]), // ループ 162: キコの ことば
  [638, "teacher.segments.7.subtitleJa", null, "リコちゃん「どうして ほしかったの？」 ビリモ「あらしを あやつりたかったんだ。よるに ぬすもうと したんだよ。」 キコちゃん「でも カイが まもったの！ カイは むらの まもりて なの！」"], // ループ 162
  // 10. L40: the の スライドに i の おと（/ɪ/）と the の ことばが まざって いた
  [40, "teacher.segments.7.slide.items", null, ["the", "the snack", "the shop"]],
];


// ループ 161: テストが import した ときは うごかさない（まえは vitest の なかで --dry なしで かきかえて いた）
function main() {
  let changed = 0;
  const raws = new Map();
  const readRaw = (f) => {
    if (!raws.has(f)) raws.set(f, { s: readFileSync(f, "utf8"), changed: false });
    return raws.get(f);
  };
  for (const [f, from, to] of RAW) {
    const r = readRaw(f);
    const n = r.s.split(from).length - 1;
    if (!n) continue;
    r.s = r.s.split(from).join(to);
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
  function lessonOf(n) {
    const file = load(W(Math.ceil(n / 30)));
    const lesson = file.json.lessons.find((l) => l.lessonNo === n);
    if (!lesson) throw new Error(`L${n} not found`);
    return { file, lesson };
  }
  for (const [n, i] of QUIZ_BOARDS) {
    const { file, lesson } = lessonOf(n);
    const seg = lesson.teacher.segments[i];
    if (seg?.kind !== "check") throw new Error(`L${n} s${i}: check では ない`);
    const ch = quizChoices(seg.say);
    if (!ch) throw new Error(`L${n} s${i}: A／B が ない: ${seg.say}`);
    if (JSON.stringify(seg.slide.items) === JSON.stringify(ch)) continue;
    seg.slide.items = ch;
    file.changed = true;
    changed++;
    console.log(`L${n} s${i} クイズの 黒板: ${ch.join(" | ")}`);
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
      if (cur.includes(to)) continue; // to が from を ふくむ ときも 2かいめは なにも しない
      if (!cur.includes(from)) {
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
