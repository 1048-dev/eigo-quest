// ループ 174: QA で 見つけた ないようの なおし（2かい うごかしても おなじ）
// node scripts/loop174-content.mjs [--dry]
// ロールプレイは scripts/roleplay/world-NN.ts を なおして から `npm run roleplay:merge -- <world>` で JSON に うつす。
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to]  ts の L(lesson, … ) の なかで ぜんぶ おきかえる */
export const RP_OPS = [
  // 1. ループ 173 の なおしの まちがい: L268「そこで なにを した？」に また ばしょ・L106「き に すんでるのは？」に うさぎ
  [9, 268, `["I went to the sea. It was fun!", "うみに いきました。たのしかった！"`, `["I went swimming. It was fun!", "およぎに いきました。たのしかった！"`],
  [4, 106, `["A rabbit!", "うさぎ！", "Oh! Hello, Rabbit!", "あっ！ こんにちは、うさぎさん！"]`,
    `["A bird!", "とり！", "Oh! Hello, Bird!", "あっ！ こんにちは、ことりさん！"]`],
  // 6. おはなしの くいちがい: L577 せつめい した エマ先生に「エマ先生に おしえよう」・L785 ハルは ラーメン（おにぎりは ビリモ）
  [20, 577, `T("Let's tell Ms. Emma about it! What can we say?", "エマせんせいに おしえよう！ なんて いう？"`,
    `T("Let's tell our families about it! What can we say?", "おうちの ひとに おしえよう！ なんて いう？"`],
  [20, 577, `"Great! She'll love that!"`, `"Great! They'll love that!"`],
  [27, 785, `"Ha ha! He loves rice balls.", "あはは！ ハルは おにぎりが だいすきだもんね。"`,
    `"Ha ha! Food makes everyone happy!", "あはは！ たべものは みんなを しあわせに するもんね。"`],
];

const B = (n, i, items) => [n, `teacher.segments.${i}.slide.items`, null, items];
const sayEn = (n, i, from, to) => ["say", "subtitleEn"].map((k) => [n, `teacher.segments.${i}.${k}`, from, to]);
const ja = (n, i, from, to) => [n, `teacher.segments.${i}.subtitleJa`, from, to];
/** こたえの セグメント: 先生が こたえの 文を いう ＋ 黒板を こたえに */
const ans = (n, i, letter, en, jaText, items, after = "") => [
  ...sayEn(n, i, `It's ${letter}! ${after}`, `It's ${letter}! ${en} ${after}`),
  // ループ 175: 「。」の あとの くうはくは いれない（「」の あとは いれる）
  ja(n, i, `こたえは ${letter}！ `, `こたえは ${letter}！ ${jaText}${jaText.endsWith("。") ? "" : " "}`),
  B(n, i, items),
];
const tpr = (n, i, key, from, to) => [n, `tpr.${i}.${key}`, from, to];

/** [lesson, path, from, to]  from が null なら まるごと かえる */
export const OPS = [
  // 2. ループ 173 の のこり: 先生が こたえを いわない・黒板が べつの 文（声 あり）
  ...ans(1160, 18, "B", "Ask people why, and change our plan.", "りゆうを きいて、けいかくを かえる。", ["Ask people why, and change our plan."], "A good"),
  ...ans(1028, 19, "B", "Calmly say, Stop it, and tell a teacher.", "おちついて「やめて」と いって、先生に しらせる。", ["calmly say, Stop it, and tell a teacher"], "Calm words"),
  ...ans(1068, 19, "B", "Stand to the side of the screen.", "スクリーンの よこに 立とう。", ["to the side of the screen"], "Then"),
  ...ans(1151, 18, "B", "I see your point, but here's my reason.", "「いいたい ことは わかるよ。でも わたしの りゆうは こうだよ。」", ["I see your point, but here's my reason."], "Kind"),
  ...ans(1104, 19, "B", "She ran like the wind up the stairs.", "風の ように かいだんを かけあがった。" /* ループ 240 */, ["She ran like the wind up the stairs."], "A strong"),
  // 3. 6年の こたえの 黒板が ごほうびの 文・べつの 文 → こたえ（声 あり）
  ...ans(1062, 19, "A", "The deep sea needs our help. That's the main point.", "しんかいは わたしたちの たすけが ひつよう。それが いちばん 大切な こと。", ["The deep sea needs our help."], "The ear"),
  ...ans(1118, 20, "B", "Nod and let them finish.", "うなずいて、さいごまで きこう。", ["Nod and let them finish.", "Talk to a grown-up you trust."], "And if"),
  ...ans(1072, 19, "B", "I'm not sure, but I think, then check.", "「よく わからないけど、～だと おもう」と いって、たしかめる。", ["I'm not sure, but I think, then check."], "Honest"),
  ...ans(1187, 20, "B", "Yes. Dreams can grow and change.", "うん。ゆめは そだって、かわって いく。", ["Yes. Dreams can grow and change."], "It's OK"),
  ...ans(1190, 20, "A", "That's OK. You'll have a new adventure.", "だいじょうぶ。あたらしい ぼうけんが まって いるよ。", ["That's OK. You'll have a new adventure."], "Dreams"),
  ...ans(1110, 19, "B", "A pressed purple flower, with a note.", "むらさきの おし花。手紙も いっしょだよ。", ["a pressed purple flower"], "The note"),
  ...ans(1003, 18, "B", "Do you know where the station is?", "「Do you know where the station is?」", ["Do you know where the station is?"], "The word"),
  ...ans(1159, 18, "B", "Let's combine our ideas.", "「わたしたちの アイデアを あわせよう。」", ["Let's combine our ideas."], "Listen"),
  ...ans(1158, 18, "B", "It adds up to a big difference.", "つみかさなって、大きな ちがいに なる。", ["it adds up to a big difference"], "One raindrop"),
  ...ans(1185, 21, "B", "You feel nervous, but you keep going.", "きんちょう しても、つづける。", ["You feel nervous, but you keep going."], "Being"),
  ...ans(1005, 18, "B", "Could you lend me a raincoat?", "「Could you lend me a raincoat?」", ["Could you lend me a raincoat?", "The hotel lends, and you borrow."], "The hotel"),
  ...ans(1186, 20, "A", "I hope to visit many countries someday.", "いつか たくさんの 国に いって みたい。", ["I hope to visit many countries someday."], "I hope to, and"),
  B(1018, 19, ["7:15", "the end"]),
  // 4. 4・5年の こたえの 黒板（L865／L881／L945 は 黒板 だけ・声 なし）
  B(865, 19, ["ninety-nine"]),
  B(881, 20, ["the heavy bags"]),
  B(945, 19, ["the big red rock"]),
  ...sayEn(961, 20, "It's B! E means", "It's B, to break out! E means"),
  ja(961, 20, "こたえは B！ e は", "こたえは B、やぶって そとへ でる！ e は"),
  B(961, 20, ["to break out", "erupt"]),
  ...sayEn(1025, 19, "It's B! Finishing later is a minus.", "It's B! School will finish later. That's a minus."),
  ja(1025, 19, "こたえは B！ おそく おわるのは マイナス。", "こたえは B！ 学校が おわるのが おそく なる。それは マイナス。"),
  B(1025, 19, ["School will finish later."]),
  ...sayEn(817, 19, "It's A! Wrapping and carrying.", "It's A! A furoshiki is used for wrapping things. It's used for carrying things, too."),
  ja(817, 19, "こたえは A！ つつむ ことも はこぶ ことも できる。", "こたえは A！ ふろしきは ものを つつむ ために つかうよ。ものを はこぶ ためにも つかうよ。"),
  // 6. L881 まえの かいの はなしが ちがう（会った → みらいの しごとの よそう）
  ...sayEn(881, 0, "Last time, we met people who take care of robots.", "Last time, we talked about future jobs, like taking care of robots."),
  ja(881, 0, "まえの かいは、ロボットの おせわを する ひとたちに 会ったね。", "まえの かいは、ロボットの おせわなど、みらいの しごとの はなしを したね。"),
  // 10. L999 Look again が 2かい
  ...sayEn(999, 18, "Revise your homework. Look again, fix it, and it's better.", "Revise your homework. Fix it, and it gets better."),
  // 5. L483 ハルは おにいちゃんが いる（ループ 163 の せってい）→ おとうと を おにいちゃん に（ひょうじ だけ）
  [483, "conversation.lines.4.ja", "おとうとの ぶん", "おにいちゃんの ぶん"],
  [483, "school.expressions.2.ja", "おとうとの ぶん", "おにいちゃんの ぶん"],
  ja(483, 7, "おとうとの ぶん", "おにいちゃんの ぶん"),
  ja(483, 15, "おとうとの ぶん", "おにいちゃんの ぶん"),
  ja(483, 18, "おとうとの ぶん", "おにいちゃんの ぶん"),
  // 7. TPR: ほんとうに はしる・なげる・とびのる → その ばで／まね（ひょうじと ふりかえりの 声）
  tpr(431, 1, "action", "まえへ はしる", "その ばで はしる"),
  tpr(904, 1, "action", "いとを もって 上を 見ながら はしる", "いとを もって 上を 見ながら その ばで あしぶみ"),
  tpr(702, 0, "action", "はしって きゅうに とまる", "その ばで かけあしして きゅうに とまる"),
  tpr(937, 2, "action", "ひくい しせいで ちょこちょこ すばやく はしる", "ひくい しせいで その ばで ちょこちょこ あしぶみ"),
  tpr(522, 0, "action", "スタートの かまえから はしりだす", "スタートの かまえから その ばで はしりだす"),
  tpr(197, 2, "action", "したから かるく なげる", "したから かるく なげる まね"),
  tpr(691, 3, "action", "ジャンプして のる まね", "あしもとを 見て 1ぽ ふみだす まね"),
  // 8. TPR: 火・はさみ・ほうちょう・ひとりでは できない うごき
  tpr(1101, 1, "action", "体を まえに のりだす", "すわった まま 体を まえに のりだす まね"),
  tpr(919, 0, "action", "マッチを する まねを して ろうそくに ちかづける", "そっと 火を つける まね"),
  tpr(1100, 0, "action", "マッチで 火を つける まね", "そっと 火を つける まね"),
  tpr(257, 3, "ja", "かみを きって。", "かみを きって もらって。"),
  tpr(257, 3, "action", "はさみで きる まね", "とこやさんの いすに すわって じっと する まね"),
  tpr(257, 3, "emoji", "✂️", "💈"),
  tpr(405, 1, "action", "とん とん とん", "ほうちょうで とん とん とん と きる まね"),
  tpr(145, 0, "action", "もちてを あいてに むけて わたす", "もちてを あいてに むけて わたす まね"),
  tpr(919, 1, "action", "めを とじて となりの ひとと てを つなぐ", "となりの ひとと てを つなぐ まね（ひとりなら じぶんの てを にぎる）"),
  tpr(998, 3, "action", "となりの 人に ぴったり よりそう", "がめんの エマ先生の そばに すっと よる"),
  // 9. L345 ふりかえり: What time／Where は この レッスンで つかって いない
  [345, "recap.highlightsJa.1", "What time と Where を つかえたね", "I get up at ～. と I go to bed at ～. で じかんを いえたね"],
];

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
  if (!DRY) for (const [f, file] of files) {
    if (!file.changed) continue;
    let s = JSON.stringify(file.json, null, 2) + "\n";
    if (file.crlf) s = s.replace(/\n/g, "\r\n");
    writeFileSync(f, s);
  }
  console.log(`${DRY ? "dry: " : ""}${changed} かえた`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
