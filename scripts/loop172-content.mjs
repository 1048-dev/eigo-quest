// ループ 172: QA で 見つけた ないようの なおし（2かい うごかしても おなじ）
// node scripts/loop172-content.mjs [--dry]
// ロールプレイは scripts/roleplay/world-NN.ts を なおして から `npm run roleplay:merge -- <world>` で JSON に うつす。
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to]  ts の L(lesson, … ) の なかで ぜんぶ おきかえる */
export const RP_OPS = [
  // 1. L657 さいご: あいては ハル。ハルの おわりかたは「ドラゴンは いえに とんで かえる」（リコ・キコの おわりかた では ない）
  [22, 657, `"In my ending, Sparky makes new friends in the forest!", "ぼくの おわりかたでは、スパーキーは もりで あたらしい ともだちを つくるんだ！"`,
    `"In my ending, the dragon flies home. The stars show him the way!", "ぼくの おわりかたでは、ドラゴンは いえに とんで かえるんだ。ほしが みちを おしえて くれるの！"`],
  [22, 657, `"In my ending, Ember comes and helps him!", "ぼくの おわりかたでは、エンバーが たすけに きて くれるんだ！"`,
    `"The dragon flies home! The stars show him the way.", "ドラゴンは いえに とんで かえるんだ！ ほしが みちを おしえて くれるの。"`],
  // 2. L190: 5がつの たんじょうびの かずは おはなしに でて こない（でるのは ハルの 5がつ いつか だけ）
  [7, 190, `T("Look at the calendar! How many birthdays are in May?", "カレンダーを みて！ 5がつの たんじょうびは いくつ？", [
      ["Three!", "3つ！", "That's right! Three!", "そのとおり！ 3つ！"],
      ["Four!", "4つ！", "Count with me. One, two, three. Three!", "いっしょに かぞえて。1、2、3。3つ！"],`,
    `T("Look at the calendar! When is Haru's birthday?", "カレンダーを みて！ ハルの たんじょうびは いつ？", [
      ["It's May 5th!", "5がつ いつか！", "That's right! Children's Day!", "そのとおり！ こどもの ひ！"],
      ["May 5th. It's Children's Day!", "5がつ いつか。こどもの ひ だね！", "Yes! Haru is lucky!", "うん！ ハル、いいなあ！"],`],
  // 3. L164: ほけんしつは まっすぐ いって ひだり（みぎ では ない）・「こもじの n」は いみが とおらない
  [6, 164, `["Go straight and turn right. It's there.", "まっすぐ いって みぎに まがって。そこだよ。", "Straight and right. OK!", "まっすぐ いって みぎ。わかった！"]`,
    `["It's near here. Go straight and turn left.", "この ちかくだよ。まっすぐ いって ひだりに まがって。", "Near here. Straight and left. OK!", "ちかくね。まっすぐ いって ひだり。わかった！"]`],
  [6, 164, `"Oh! I see a small n! Nurse!", "あ！ こもじの n が みえる！ nurse の n！"`,
    `"Oh! It says Nurse's Office! Thank you!", "あ！ ほけんしつって かいてある！ ありがとう！"`],
  // 4. L973: レッスンの ポイントは「あんぜんで みつけやすい ばしょ」（ひろい ばしょは あいにくい）
  [33, 973, `["A big place! Let's choose a place that is easy to find.", "ひろい ばしょ！ みつけやすい ばしょを えらぼう。", "Yes! Big and easy to find.", "うん！ ひろくて みつけやすい ところ。"]`,
    `["A safe place! Let's choose a place that is easy to find.", "あんぜんな ばしょ！ みつけやすい ばしょを えらぼう。", "Yes! Safe and easy to find.", "うん！ あんぜんで みつけやすい ところ。"]`],
  // 5. L343: 「つくえで たべる」→「ともだちと いっしょね！」は つながらない
  [12, 343, `"I eat lunch at my desk.", "じぶんの つくえで たべるよ。", "Nice! With your friends!", "いいね！ ともだちと いっしょね！"`,
    `"I eat lunch at my desk.", "じぶんの つくえで たべるよ。", "Nice! Junior high kids do, too!", "いいね！ ちゅうがくせいも そうなの！"`],
];

const B = (n, i, items) => [n, `teacher.segments.${i}.slide.items`, null, items];
const sayEn = (n, i, from, to) => ["say", "subtitleEn"].map((k) => [n, `teacher.segments.${i}.${k}`, from, to]);
const say = (n, i, from, to) => [n, `teacher.segments.${i}.say`, from, to];
const ja = (n, i, from, to) => [n, `teacher.segments.${i}.subtitleJa`, from, to];
const tip = (n, from, to) => [n, "phonics.tipJa", from, to];
const tp = (n, k, from, to) => [n, `school.testPoints.${k}`, from, to];

/** [lesson, path, from, to]  from が null なら まるごと かえる */
export const OPS = [
  // 1. L657: クイズの B「キコの おわりかた」を こどもは きいて いない → 先生が キコの ことばも いう（声 あり）
  ...sayEn(657, 7, "carries him home! I ask,", "carries him home! Kiko says, In my ending, Ember and Lulu come and help him. I say,"), // ループ 181 で I ask → I say, What great endings!
  ja(657, 7, "はこんで くれるんだ！」 わたし", "はこんで くれるんだ！」 キコちゃん「わたしの おわりかたでは、エンバーと ルルが たすけに くるの。」 わたし"),
  // L1117: クイズの こたえ「まちがいが 1つ あっても おんがくは とまらない」を こどもは きいて いない（声 あり）
  ...sayEn(1117, 8, "I practiced slowly and kept going. Here's", "I practiced slowly and kept going. One mistake doesn't stop the music. Here's"),
  ja(1117, 8, "つづけたんだ。」 ポイント", "つづけたんだ。まちがいが 1つ あっても おんがくは とまらないよ。」 ポイント"),
  // 2. L990: こたえは B の 文（レッスンの 文型）その まま（ループ 170・171 の スクリプトの to も）
  ...sayEn(990, 19, "It's B! We know, we prepare, and we help each other.", "It's B! Know it, prepare for it, and help each other."),
  B(990, 19, ["Know it, prepare for it, and help each other."]),
  // L1192: クイズは いまの こと では なく おわった こと（did）・A と B を おなじ かたちに・こたえの 黒板（声 あり）
  ...sayEn(1192, 19, "Why does Birimo ask me about pancakes? A, to keep me busy for the surprise. B, Birimo wants to sell pancakes.",
    "Why did Birimo ask me about pancakes? A, To keep me busy for the surprise. B, To sell pancakes."),
  B(1192, 19, ["To keep me busy for the surprise.", "To sell pancakes."]),
  ...sayEn(1192, 20, "It's A! Birimo kept me busy", "It's A! To keep me busy for the surprise. Birimo kept me busy"),
  ja(1192, 20, "こたえは A！ ビリモが", "こたえは A！ サプライズの ために 先生の あいてを する ため。ビリモが"),
  B(1192, 20, ["To keep me busy for the surprise.", "What a team!"]),
  // 3. クイズの 黒板が ヒント・ひながた・キャラクターの セリフ → 先生が いう A・B（1・2年）
  B(483, 17, ["This is for my brother.", "This is for my grandma."]),
  B(166, 18, ["I wake up at six.", "I wake up at seven."]),
  B(152, 18, ["j", "l"]),
  B(152, 19, ["It's a small j!"]),
  B(151, 18, ["b", "d"]),
  B(151, 19, ["It's a small d!"]),
  B(158, 18, ["How many cherries?", "What do you want?"]),
  B(160, 18, ["Two, please.", "Here you are."]),
  B(160, 19, ["Two, please."]),
  B(168, 18, ["I walk to school.", "I fly to school!"]),
  B(171, 18, ["First, wash your hands.", "First, eat the ham."]),
  B(180, 18, ["Go straight. Then, turn left.", "I want a parfait."]),
  B(44, 16, ["It can run fast.", "It can't run fast."]),
  B(140, 18, ["It's snack time!", "It's bedtime!"]),
  B(1149, 17, ["Everyone recycles.", "It seems that more people are recycling."]),
  // 4. こたえの 黒板 ＝ 先生が いう こたえ
  B(222, 19, ["You can eat ramen."]),
  ...sayEn(349, 19, "It's A! That question wants a feeling. Exciting!", "It's A! It was exciting! That question wants a feeling."),
  ja(349, 19, "こたえは A！ How was は きもちを きいて いるよ。わくわく！", "こたえは A！ わくわく した！ How was は きもちを きいて いるよ。"),
  B(349, 19, ["It was exciting!"]),
  B(886, 20, ["Robots can break."]),
  B(1188, 20, ["I want to use English to read stories."]),
  ...sayEn(248, 19, `It's B! "Not every day"`, `It's B! I sometimes forget it. "Not every day"`),
  ja(248, 19, "こたえは B！ まいにち", "こたえは B！ ときどき わすれる。まいにち"),
  B(248, 19, ["I sometimes forget it."]),
  ...sayEn(316, 19, "It's A, the giraffe! The mouse is the smallest.", "It's A! The giraffe is the tallest. The mouse is the smallest."),
  ja(316, 19, "こたえは A、キリン！ ねずみは", "こたえは A！ キリンが いちばん たかい。ねずみは"),
  B(316, 19, ["The giraffe is the tallest.", "The mouse is the smallest."]),
  // 5. 黒板が 先生の いわない 文（くりかえしは 先生が いう はんぶん だけ）
  B(708, 16, ["Can I put my bag up there?"]),
  // （L1126[7] は はなしの 黒板 ＝ レッスンの 文 しか とおらない ので のこす）
  // 6. 字幕（日本語）の くいちがい
  ja(248, 11, "ポン、ポン、ポン！ つぎは おはようと いって。にっこり！ てを パッと ひらいて！", "ポン、ポン、ポン！ てを パッと ひらいて！ つぎは おはようと いって。にっこり！"),
  ja(140, 10, "running と swimming は もじを ふやす。", "running と swimming は おなじ もじが ふたつ ならぶ。"),
  say(140, 10, "running と swimming は もじが ふたつ。", "running と swimming は おなじ もじが ふたつ ならぶ。"),
  ja(337, 19, "ネイティブみたいな はつおん！", "えいごの くにの ひとみたいな はつおん！"),
  // 7. 1・2年の むずかしい ことば（はじめて でる ところに こどもの ことばで せつめい・ひょうじ だけ）
  tip(82, "ck の まえの ぼいんは", "ck の まえの ぼいん（a・i・u・e・o の おと）は"),
  tip(95, "s の ブレンドを ぜんぶ よもう。", "s の ブレンド（2つの おとを くっつけた もの）を ぜんぶ よもう。"),
  tip(180, "まえの ぼいんを なまえの おとに する", "まえの a・i・o・u を ABCの うたの よみかた（エイ・アイ・オウ・ユー）に する"),
  tip(306, "サイトワード was（ワズ）。", "サイトワード（みたら すぐ よみたい ことば）was（ワズ）。"),
  ja(306, 9, "サイトワードの じかん！", "サイトワード（みたら すぐ よみたい ことば）の じかん！"),
  tip(331, "「be どうし」の なかま", "am・is の なかま"),
  // 8. testPoints（こどもの 画面にも でる）の 文法の ことば → こどもの ことば
  tp(391, 1, "ことばの ふくすうけい -es", "ことばが 2つ いじょうの とき -es が つく かたち"),
  tp(392, 1, "ことばの ふくすうけい -es", "ことばが 2つ いじょうの とき -es が つく かたち"),
  tp(393, 1, "ことばの ふくすうけい -es", "ことばが 2つ いじょうの とき -es が つく かたち"),
  tp(394, 1, "しいん＋o で おわる ことばの ふくすうけい -es", "o で おわる ことばが 2つ いじょうの とき -es が つく かたち"),
  tp(395, 1, "-es の ふくすうけい", "2つ いじょうの とき -es が つく かたち"),
  tp(396, 1, "しいん＋y の ふくすうけい -ies", "y で おわる ことばが 2つ いじょうの とき -ies に なる かたち"),
  tp(397, 1, "ことばの ふくすうけい -ves", "ことばが 2つ いじょうの とき -ves に なる かたち"),
  tp(398, 1, "ことばの ふくすうけい -ves", "ことばが 2つ いじょうの とき -ves に なる かたち"),
  tp(399, 1, "-ies・-ys・-ves の ふくすうけいを", "2つ いじょうの ときの かたち -ies・-ys・-ves を"),
  tp(371, 1, "しいん＋y で おわる うごきは", "y で おわる うごき（study・try）は"),
  tp(389, 0, "3にんしょう たんすうの ぶんで", "He / She ＋ うごき-s の ぶんで"),
  tp(375, 0, "じこくと ひんどの ことば", "じこくと いつも・ときどき などの ことば"),
  tp(387, 0, "ひんどの ことばで", "いつも・ときどき などの ことばで"),
  tp(390, 0, "ひんど・", "いつも する こと・"),
  tp(115, 1, "ごとうブレンド（s- l- r- tw）", "ことばの はじめの ブレンド（s- l- r- tw）"),
  tp(120, 1, "ごとうブレンドと", "ことばの はじめの ブレンドと"),
  tp(203, 1, "ow（2おんせつ）の", "ow の"),
  tp(209, 1, "2おんせつの ぼいんチームの", "2つに わけて よむ ぼいんチームの"),
  tp(239, 1, "2おんせつの ことばで", "2つに わけて よむ ことばで"),
  // （ループ 171 の なおし）字幕を クイズと おなじ 日本語に
  ja(1055, 18, "「どこで しったの？」", "「それ、どこで 見つけたの？」"),
  ja(1040, 19, "「なるほど。でも みんなが スマホを もって いる わけじゃ ないよ。」", "「言いたい ことは わかりますが、みんなが スマホを もって いる わけでは ありません。」"),
];

/** 1・2年の フォニックスの tip の「そうまとめ」→「ぜんぶ まとめ」（ぜんぶ さがす） */
function sweepTips(files, load) {
  let n = 0;
  for (let w = 1; w <= 14; w++) {
    const file = load(W(w));
    for (const l of file.json.lessons) {
      if (l.lessonNo > 400 || typeof l.phonics?.tipJa !== "string" || !l.phonics.tipJa.includes("そうまとめ")) continue;
      l.phonics.tipJa = l.phonics.tipJa.split("そうまとめ").join("ぜんぶ まとめ");
      file.changed = true;
      n++;
      console.log(`L${l.lessonNo} phonics.tipJa（そうまとめ）`);
    }
  }
  return n;
}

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
  if (!DRY) for (const [f, r] of raws) if (r.changed) writeFileSync(f, r.crlf ? r.s.replace(/\n/g, "\r\n") : r.s);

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
  changed += sweepTips(files, load);
  if (!DRY) for (const [f, file] of files) {
    if (!file.changed) continue;
    let s = JSON.stringify(file.json, null, 2) + "\n";
    if (file.crlf) s = s.replace(/\n/g, "\r\n");
    writeFileSync(f, s);
  }
  console.log(`${DRY ? "dry: " : ""}${changed} かえた`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
