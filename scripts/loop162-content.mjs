// ループ 162: QA で 見つけた ないようの なおし（2かい うごかしても おなじ）
// node scripts/loop162-content.mjs [--dry]
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { quizChoices } from "./loop161-content.mjs";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ファイル まるごとの おきかえ [file, from, to]（to が from を ふくんで いても 2かいめは なにも しない） */
export const RAW = [
  // 3. L1190: こうたい した あとの リコが キコの ゆめ（おんがくの せんせい・フルート）を じぶんの ゆめと して いって いた
  //    （台本 だけ かえて `npm run roleplay:merge -- 40`。JSON の かいわには キコの おなじ 文が ある ので JSON は じかに かえない）
  ...[RP(40)].flatMap((f) => [
    [f, "I'd like to be a music teacher and play the flute with children around the world.\", \"おんがくの せんせいに なって、せかいじゅうの こどもたちと フルートを ふきたいの。", "I'd like to write children's books and translate stories, so children everywhere can read them.\", \"こどもの ほんを かいたり、おはなしを ほんやく したり したいの。せかいじゅうの こどもたちが よめる ように。"],
    [f, "First, I'll practice the flute every day, because I want to be a music teacher!", "First, I'll read lots of picture books and practice translating every day!"],
    [f, "まず、まいにち フルートを れんしゅう する。おんがくの せんせいに なりたいから！", "まず、えほんを たくさん よんで、まいにち ほんやくの れんしゅうを する！"],
    [f, "My booth has a flute and a big world map. Ask me one more question!", "My booth has picture books and a big world map. Ask me one more question!"],
    [f, "わたしの ブースには フルートと おおきな せかいちずが あるの。", "わたしの ブースには えほんと おおきな せかいちずが あるの。"],
    [f, "Why do you like music?", "Why do you like stories?"],
    [f, "どうして おんがくが すきなの？", "どうして おはなしが すきなの？"],
    [f, "Because music connects everyone!", "Because stories connect everyone!"],
    [f, "おんがくは みんなを つなぐから！", "おはなしは みんなを つなぐから！"],
  ]),
  // 5. L839・L840: ループ 161 で「1しゅるい」（～ is a kind of ～ が この レッスンの ねらい）が きえて いた
  ...[W(28), RP(28)].map((f) => [f, "おこめで できた たべもの", "おこめで つくる たべものの 1しゅるい"]),
  // 9. L197・L198: 人の しょうかいは「これは」 では なく「こちらは」（ループ 161 の のこり）
  ...[W(7), RP(7)].flatMap((f) => [
    [f, "これは しんゆうだよ！", "こちらは しんゆうだよ！"],
    [f, "これは ママ。", "こちらは ママ。"],
  ]),
  // 9. L384: おなじ porridge が かいわでは オートミール、ロールプレイでは おかゆ
  ...[W(13), RP(13)].flatMap((f) => [
    [f, "れいぞうこの おかゆを たべてる！", "れいぞうこの オートミールを たべてる！"],
    [f, "ハリネズミが おかゆを たべる", "ハリネズミが オートミールを たべる"],
    [f, "おかゆ！ れいぞうこから！", "オートミール！ れいぞうこから！"],
  ]),
  // 10. L610: リコが とつぜん「とおくから こんにちは！」（だれの やくか わからない）→ さきに「〜って ことに しよう」
  ...[W(21), RP(21)].flatMap((f) => [
    [f, "Hello from far away! Can you hear me?", "Let's pretend I'm your friend far away. Hello from far away! Can you hear me?"],
    [f, "とおくから こんにちは！ きこえる？", "わたしは とおくに すむ ともだちって ことに しよう。とおくから こんにちは！ きこえる？"],
  ]),
];

/**
 * 1. クイズの 黒板が 選択肢と かんけい ない（レッスン名・トピックの 1語・かいわの 1文・ちがう しつもん）→ A と B。
 *    えらびかた: L401〜・黒板の ことばの 半分 いじょうが その せりふに 出ない（.tmp/pick162.mjs）。
 *    「～」の パターン・つづりの 問題（-ed・one/won・flour/flower）・1・2年（L1〜400）は そのまま。
 */
export const QUIZ_BOARDS = [
  [431, 18], [433, 18], [449, 18], [454, 18], [511, 17], [512, 17], [549, 18], [560, 18], [585, 18], [588, 18], [598, 18], [599, 18],
  [625, 18], [628, 18], [633, 18], [649, 18], [679, 18], [681, 18], [686, 18], [689, 18], [690, 19], [691, 18], [694, 18], [697, 18],
  [704, 18], [735, 18], [750, 18], [772, 17], [800, 18], [808, 18], [826, 18], [840, 18], [845, 18], [850, 18], [865, 18], [886, 19],
  [898, 17], [905, 19], [908, 19], [910, 19], [921, 18], [927, 18], [968, 18], [973, 18], [977, 18], [978, 18], [985, 18], [1009, 17],
  [1023, 18], [1028, 18], [1038, 18], [1039, 18], [1043, 18], [1045, 18], [1048, 18], [1063, 18], [1065, 18], [1066, 18], [1068, 18],
  [1070, 18], [1075, 19], [1080, 18], [1084, 16], [1091, 18], [1093, 18], [1100, 17], [1101, 18], [1103, 18], [1104, 18], [1106, 18],
  [1107, 18], [1110, 18], [1111, 19], [1120, 18], [1150, 17], [1151, 17], [1158, 17], [1169, 17], [1183, 19], [1187, 19], [1189, 19],
  [1200, 17],
];

/** [lesson, path, from, to]  from が null なら まるごと かえる */
export const OPS = [
  // 1. quizChoices では こわれる 2 こ（「willn't?」・「a fact, or」）
  [493, "teacher.segments.18.slide.items", null, ["willn't", "won't"]],
  [1046, "teacher.segments.18.slide.items", null, ["a fact", "an opinion"]],
  // 2. こたえの 黒板に こたえが ない・ちがう はなし（L1106 は「王さまが こころを かえた わけ」）
  [1106, "teacher.segments.19.slide.items", null, ["The noise gave him headaches."]],
  [1057, "teacher.segments.18.slide.items", null, ["Ask who wrote it and check a book, too.", "Check your sources!"]],
  [1199, "teacher.segments.18.slide.items", null, ["No, we'll keep reading, singing and talking.", "A new journey begins tomorrow."]],
  [929, "teacher.segments.19.slide.items", null, ["The show had already started.", "We were late!"]],
  //    黒板の こたえは その セグメントで 先生も いう（unknownSlideItems）
  ...["say", "subtitleEn"].map((k) => [1057, `teacher.segments.18.${k}`, "It's B! Check...", "It's B! Ask who wrote it and check a book, too. Check..."]),
  [1057, "teacher.segments.18.subtitleJa", "こたえは B！ じょうほうげんを…", "こたえは B！ だれが かいたか たしかめて、本でも しらべる。じょうほうげんを…"],
  ...["say", "subtitleEn"].map((k) => [1199, `teacher.segments.18.${k}`, "It's B! A new journey", "It's B! No, we'll keep reading, singing and talking. A new journey"]),
  [1199, "teacher.segments.18.subtitleJa", "こたえは B！ あした", "こたえは B！ これからも 読んで、うたって、はなす。あした"],
  // 4. L638: ループ 161 の「And I say,」は まちがい（かいわでは キコの ことば）
  ...["say", "subtitleEn"].map((k) => [638, `teacher.segments.7.${k}`, "And I say, But Kai protected it!", "Kiko says, But Kai protected it!"]),
  [638, "teacher.segments.7.subtitleJa", "わたし「でも カイが まもったの！", "キコちゃん「でも カイが まもったの！"],
  // 6. L962: ロールプレイで「4つの そう」を きくのに outer core を おしえて いない・まとめの「わりこんで あやまる」も おしえて いない
  ...["say", "subtitleEn"].map((k) => [962, `teacher.segments.5.${k}`, "So hot! Inner core!", "So hot! Inner core! Around it is the outer core."]),
  [962, "teacher.segments.5.subtitleJa", "とっても あつい！ ないかく！", "とっても あつい！ ないかく！ その まわりが がいかく（outer core）。"],
  ...["say", "subtitleEn"].map((k) => [962, `teacher.segments.20.${k}`, "and say sorry for interrupting.", "and raise your hand instead of interrupting."]),
  [962, "teacher.segments.20.subtitleJa", "わりこんだ ときに あやまる ことも できるね。", "わりこまずに 手を あげる ことも できるね。"],
  // 7. L347 B の 文が 英語と して まちがい・L661「My glasses are white.」（まっしろ の ちょくやく）
  ...["say", "subtitleEn"].map((k) => [347, `teacher.segments.18.${k}`, "B, I see a giant panda tomorrow.", "B, I will see a giant panda tomorrow."]),
  ...["say", "subtitleEn"].map((k) => [661, `teacher.segments.12.${k}`, "My glasses are white.", "My glasses are all fogged up!"]),
  // 8. Your turn の 黒板 ＝ 先生が いう れいぶん
  [922, "teacher.segments.17.slide.items", null, ["I respect him because he is kind."]],
  [661, "teacher.segments.17.slide.items", null, ["Doctors help sick people here."]],
  [962, "teacher.segments.17.slide.items", null, ["A sandwich is made of layers.", "A cake is made of layers."]],
];

/** to が from を ふくむ ときも 2かいめは かわらない おきかえ */
export function safeReplaceAll(s, from, to) {
  const MARK = "\u0000L162\u0000";
  const kept = s.split(to);
  let n = 0;
  const out = kept.map((part) => {
    const c = part.split(from).length - 1;
    n += c;
    return c ? part.split(from).join(to) : part;
  });
  return { s: out.join(MARK).split(MARK).join(to), n };
}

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
