// ループ 160: QA で 見つけた ないようの なおし（2かい うごかしても おなじ）
// node scripts/loop160-content.mjs [--dry]
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ファイル まるごとの おきかえ [file, from, to]（from が もう ない ときは なにも しない） */
export const RAW = [
  // 1. L979: あいて（キコ）は おべんとうを とりに もどりたい 子の やく。エンバーは「あとで」と とめる がわ。
  //    あいては ほかの キャラを 名のらない（run19 P2 の きまり）ので「I'm Haru」とは いわない
  ...[W(33), RP(33)].flatMap((f) => [
    ...["Let's pretend I'm Ember. We're on the playground after the drill.", "Let's pretend I'm Haru. We're on the playground after the drill."].map((from) => [f, from, "Let's pretend I forgot my lunch box. We're on the playground after the drill."]),
    ...["わたしは エンバーって ことに しよう。くんれんの あと、", "わたしは ハルって ことに しよう。くんれんの あと、"].map((from) => [f, from, "わたしが おべんとうばこを わすれた ことに しよう。くんれんの あと、"]),
    ...["Let's switch back! I'm Ember again. Later, do we go back by the stairs or the elevator?", "Let's switch back! I'm Haru again. Later, do we go back by the stairs or the elevator?"].map((from) => [f, from, "Let's switch back! Later, do we go back by the stairs or the elevator?"]),
    ...["もとに もどろう！ わたしは また エンバー。あとで もどる ときは", "もとに もどろう！ わたしは また ハル。あとで もどる ときは"].map((from) => [f, from, "もとに もどろう！ あとで もどる ときは"]),
    // L980: エンバーは しかいを えらぶ がわ。しかいは ビリモ（あいて）と きみ
    [f, "Let's pretend I'm Ember. We're the hosts of the drill today!", "We're the hosts of the drill today!"],
    [f, "ぼくは エンバーって ことに しよう。きょうは ぼくたちが くんれんの しかい", "きょうは ぼくたちが くんれんの しかい"],
  ]),
  // 2. L620: 「So ～ didn't ～」の かたちを のこす（あいては ビリモ）
  ...[W(21), RP(21)].flatMap((f) => [
    [f, "So none of us ate the pie!", "So you and Kiko didn't eat the pie!"],
    [f, "だから だれも パイを たべて いない！", "だから きみも キコも パイを たべて いない！"],
  ]),
  // 3. L1158: じゃぐちが みずを せつやく する のでは ない・whole class turns
  ...[W(39), RP(39)].flatMap((f) => [
    [f, "Yes! If our whole class turns off the faucet, that's twenty faucets.", "Yes! If everyone in our class turns off the faucet, that's twenty faucets."],
    [f, "Great! Your faucet will save so much water.", "Great! That will save so much water."],
  ]),
  // 4. L1027 の のこりの break time（ループ 159）
  [W(35), "The Break Time Ball Plan.", "The Recess Ball Plan."],
  // 5. L490: ばんぐみの なまえは ほかの せりふと おなじ「スターフォール」
  ...[W(17), RP(17)].map((f) => [f, "3、2、1、アクション！ ほしふる てんきよほう です！", "3、2、1、アクション！ スターフォール てんきよほう です！"]),
  [W(17), "リコちゃん「ほしふる てんきよほうです。」", "リコちゃん「スターフォール てんきよほうです。」"],
];

/** クイズの せりふ「A, … B, …」から ふたつの こたえを とりだす */
export function quizChoices(say) {
  const m = String(say).match(/\bA, (.+?)\s+B, (.+)$/);
  if (!m) return null;
  const a = m[1].replace(/\s+Or$/, "").trim();
  const b = m[2].split(/\s+(?=Think!|どっち|Which one|Which is|Hmm)/)[0].trim();
  // 「a carrot.」「because.」の ように 小文字で はじまる みじかい こたえは さいごの「.」を とる
  const tidy = (s) => (/^[a-z]/.test(s) ? s.replace(/\.$/, "") : s);
  return a && b ? [tidy(a), tidy(b)] : null;
}

/**
 * 6. クイズの 黒板が 選択肢と かんけい ない 1語（"height"・"flashlight" など）や、えらぶ まえに こたえを みせて いた もの → A と B。
 *    （L325 said・L452/L453 -ed は つづりの 問題の 見出し なので そのまま）
 */
export const QUIZ_BOARDS = [
  [300, 18], [423, 18], [458, 18], [520, 18], [608, 18], [626, 18], [629, 18], [630, 18], [687, 19], [710, 18], [730, 18], [731, 18],
  [739, 18], [749, 18], [762, 18], [766, 18], [789, 18], [794, 18], [797, 18], [821, 17], [825, 18], [828, 18], [836, 18], [841, 18],
  [842, 18], [854, 18], [857, 18], [860, 18], [863, 18], [864, 18], [867, 17], [869, 18], [870, 18], [882, 19], [890, 19], [918, 18],
  [924, 18], [926, 18], [1185, 20], [721, 18],
  // こたえを さきに みせて いた／ちがう 文
  [1199, 17], [1196, 19], [584, 18], [1117, 19],
];

/** [lesson, path, from, to]  from が null なら まるごと かえる */
export const OPS = [
  // こたえの 黒板 ＝ その セグメントで 先生が いう 文
  [1062, "teacher.segments.19.slide.items", null, ["The deep sea needs our help."]], // ループ 174: こたえ A の 文
  [1117, "teacher.segments.20.slide.items", null, ["One mistake doesn't stop the music.", "Being nervous is normal."]], // ループ 163: こたえ A も 黒板に
  [687, "teacher.segments.18.slide.items", null, ["I ～ every day!"]], // ループ 229: わくに
  // 7. L718: ハルの せりふは「いつか イタリアに」（カナダは リコが いった くに）
  ...["say", "subtitleEn"].map((k) => [718, `teacher.segments.17.${k}`, "I want to visit Canada someday!", "I want to visit Italy someday!"]),
  [718, "teacher.segments.17.subtitleJa", "いつか カナダに いきたい！", "いつか イタリアに いきたい！"],
  [718, "teacher.segments.17.slide.items", null, ["I haven't been abroad yet. I want to visit ～ someday!"]] /* ループ 234 */,
  // 8. だれの ことばか わからない せりふ（L721 は リコの しつもんが なく「Yes!」だけ・L586 は 先生の こたえ）
  ...["say", "subtitleEn"].map((k) => [721, `teacher.segments.7.${k}`, "Kiko says, Yes! Here it is.", "Riko asks, Kiko, you have a flashlight in your blue bag, right? Kiko says, Yes! Here it is."]),
  [721, "teacher.segments.7.subtitleJa", "キコちゃん「うん！ はい、これ。", "リコちゃん「キコ、あおい かばんに かいちゅうでんとうが はいってるよね？」 キコちゃん「うん！ はい、これ。"],
  ...["say", "subtitleEn"].map((k) => [586, `teacher.segments.7.${k}`, "will there be food? Yes! The food stands", "will there be food? I say, Yes! The food stands"]),
  [586, "teacher.segments.7.subtitleJa", "ある？」 あるよ！ やたいは こうみんかんの キッチンに うつるの。", "ある？」 わたし「あるよ！ やたいは こうみんかんの キッチンに うつるの。」 "],
  // 9. L958: -ease が いつも「イース」 では ない（please・ease は イーズ）
  [958, "phonics.tipJa", "decrease（-ease は「イース」→ へる）", "decrease（この ことばの -ease は「イース」。please の ように「イーズ」の ことばも ある → へる）"],
  [958, "teacher.segments.11.subtitleJa", "e a s e で「イース」。", "この ことばの e a s e は「イース」。"],
  // 10. vocab の 絵文字が ちがう ものを みせて いた（ことばの スライドも おなじ 絵）
  ...[
    [464, 3, 5, "🔊"], // rail（かいだんの てすり）: 🛤️ は せんろ
    [503, 3, 5, "🚀"], // capsule（うちゅうへ とぶ はこ）: 💊 は くすり
    [554, 2, 4, "🔩"], // nail（くぎ）: 📌 は がびょう・🔨 は おなじ レッスンの hammer（ループ 169）
    [376, 1, 3, "🐟"], // net（さかなを とる あみ）: 🥅 は ゴール
    [525, 2, 4, "🦉"], // hunter（かりを する どうぶつ・ふくろう）: 🏹 は ひと
    [675, 1, 3, "⬇️"], // fall（おちる）: 🍂 は あき（L56）
    [818, 2, 4, "🍃"], // leaf（はるの レッスン）: 🍁 は あき
    [873, 1, 3, "🚌"], // driver（バスの うんてんしゅ）: 🧑‍✈️ は パイロット（run19 でも「ちがう 絵」）
    [1094, 3, 5, "🐴"], // wagon（ほろ馬車）: 🛻 は トラック
    [450, 2, 4, "🎤"], // live show（なまの ショー）: 📺 は テレビ
    [1166, 1, 3, "💡"], // street light: 🏮 は ちょうちん
    // L991 wing は run19 で 🪶 に きめて いる（tests/run19-emoji）ので そのまま
  ].flatMap(([n, v, s, e]) => [[n, `vocab.${v}.emoji`, null, e], [n, `teacher.segments.${s}.slide.emoji`, null, e]]),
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
    // ループ 161: あとの ループで 大文字・「.」を つけた 黒板（L1199・L1117）は そのまま
    const loose = (xs) => JSON.stringify((xs ?? []).map((x) => String(x).toLowerCase().replace(/\.$/, "")));
    if (loose(seg.slide.items) === loose(ch)) continue;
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
