// ループ 181: QA で 見つけた ないようの なおし（2かい うごかしても おなじ）
// node scripts/loop181-content.mjs [--dry]
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  // L89: はたは 12まい なのに「10まい」にも「かぞえるの じょうず！」
  [3, 89, `"Ten! Good counting!", "10まい！ かぞえるの じょうず！"`, `"Ten? Let's count again. Twelve!", "10まい？ もう いちど かぞえよう。12まい！"`],
];

/** レッスン まるごと: [lesson, from, to] */
export const DEEP_OPS = [
  // L103: ひらがなの「かえる」は「帰る」にも よめる → カエル（ロールプレイや ほかの レッスンと おなじ）
  [103, "かえる", "カエル"],
];

/** 会話（conversation.lines）に 1ぎょう いれる: [lesson, index, line] */
export const LINE_INSERTS = [];

/** こたえの セグメント まるごと（say ＝ subtitleEn） */
const A = (n, i, en, ja, items) => [
  [n, `teacher.segments.${i}.say`, null, en],
  [n, `teacher.segments.${i}.subtitleEn`, null, en],
  [n, `teacher.segments.${i}.subtitleJa`, null, ja],
  ...(items ? [[n, `teacher.segments.${i}.slide.items`, null, items]] : []),
];
const B = (n, i, items) => [n, `teacher.segments.${i}.slide.items`, null, items];
/** say と subtitleEn を おなじに かえる */
const E = (n, i, from, to) => [
  [n, `teacher.segments.${i}.say`, from, to],
  [n, `teacher.segments.${i}.subtitleEn`, from, to],
];
const J = (n, i, from, to) => [n, `teacher.segments.${i}.subtitleJa`, from, to];
const S = (n, i, from, to) => [n, `teacher.segments.${i}.say`, from, to];
const SE = (n, i, from, to) => [n, `teacher.segments.${i}.subtitleEn`, from, to];

/** [lesson, path, from, to]  from が null なら まるごと かえる */
export const OPS = [
  // 1. 6年の こたえ: 先生が こたえの 文を いう（声 あり）
  ...A(1006, 18, "It's A! It's big and blue. Look like asks about color and size. Great!", "こたえは A！「大きくて 青いです。」 look like は いろや 大きさを きいて いるんだね。すごい！", ["It's big and blue."]),
  ...A(1010, 18, "It's A! Thank you for finding my passport. Add, That's very kind of you. Wonderful!", "こたえは A！「パスポートを 見つけて くれて ありがとう。」 That's very kind of you も つけよう。すばらしい！", ["Thank you for finding my passport."]),
  ...A(1016, 19, "It's A! Dear Front Desk. A polite email starts with Dear. Super writing!", "こたえは A！「フロントの みなさまへ。」 ていねいな メールは Dear で はじまるよ。じょうずに かけたね！", ["Dear Front Desk."]),
  ...A(1027, 19, "It's B! How about taking turns? How about, plus ing. Wonderful!", "こたえは B！「こうたいで やるのは どう？」 How about の あとは ing。すばらしい！", ["How about taking turns?"]),
  ...A(1047, 19, "It's A! Dear Mayor. Dear starts a letter. And we end with, I look forward to hearing from you. Perfect!", "こたえは A！「しちょうさま」。Dear で てがみを はじめるよ。そして さいごは「おへんじを たのしみに して います」。かんぺき！", ["Dear Mayor", "I look forward to hearing from you."]),
  ...A(1071, 19, "It's A! That's a great question. It gives you time, and your friend feels happy. Great!", "こたえは A！「いい しつもんだね。」 かんがえる じかんが できるし、友だちも うれしく なるよ。すごい！", ["That's a great question."]),
  ...A(1082, 17, "It's B! She tricked him with a smart idea. She used her brain, not her legs. Clever!", "こたえは B！「かしこい アイデアで だました。」 あしじゃ なくて あたまを つかったんだ。かしこいね！", ["She tricked him with a smart idea."]),
  ...A(1085, 18, "It's A! Don't give up. Pip tried again and again. Just like you!", "こたえは A！「あきらめないで。」 ピップは なんども なんども がんばったね。みんなと おなじ！", ["Don't give up."]),
  ...A(1112, 20, "It's B! I'm over the moon! It means super, super happy. You got it, and I'm delighted!", "こたえは B！「もう さいこうに しあわせ！」 すごく すごく うれしい ことだよ。せいかい！ わたしも とっても うれしいよ！", ["I'm over the moon!"]),
  ...A(1154, 18, "It's B! Good point, but what about summer vacation? Kind words first, then the question. Superb!", "こたえは B！「いい ポイント。でも 夏休みは？」 まず やさしい ことば、それから しつもん。さいこう！", ["Good point, but what about summer vacation?"]),
  ...A(1182, 20, "It's B! He's walking a dog. In a picture, use is and ing. Super!", "こたえは B！「男の子は いま 犬の さんぽを して いる。」 絵の せつめいは is と ing を つかうよ。すごい！", ["He's walking a dog."]),
  // 2. 5年の こたえ: 先生が こたえの 文を いう（声 あり）
  ...A(820, 19, "It's A! Thank you for watching! See you in Japan! Then wave goodbye. Great job!", "こたえは A！「みて くれて ありがとう！ にほんで あおうね！」 さいごに てを ふってね。よく できました！", ["Thank you for watching! See you in Japan!"]),
  ...A(824, 19, "It's A! Do you have another reason? Another means one more. Great thinking!", "こたえは A！「ほかにも りゆうは ある？」 another は「もう 1つ」。よく かんがえたね！", ["Do you have another reason?"]),
  ...A(830, 19, "It's A! You should practice every day. Practice makes it easier. Well done!", "こたえは A！「まいにち れんしゅう した ほうが いいよ。」 れんしゅう すると かんたんに なるよ。よく できました！", ["You should practice every day."]),
  ...A(852, 19, "It's A! Thank you, Gus. Next, Gale, please. You're a great chair!", "こたえは A！「ありがとう、ガス。つぎは ゲイル、おねがい。」 すてきな しかいさんだね！", ["Thank you, Gus. Next, Gale, please."]),
  ...A(860, 19, "It's B! That's interesting! What happened next? Look, the fourth lens is shining!", "こたえは B！「おもしろいね！ それから どう なったの？」 見て、4つめの レンズが ひかって いる！", ["That's interesting! What happened next?"]),
  ...A(885, 20, "It's A! Thank you for listening. Perfect ending!", "こたえは A！「きいて くれて ありがとう。」 かんぺきな おわりかた！", ["Thank you for listening."]),
  ...A(902, 19, "It's A! People used to walk to faraway towns. Airplanes came much later. Great listening!", "こたえは A！「人は とおくの まちまで あるいて いった。」 ひこうきは ずっと あとに できたよ。よく きけたね！", ["People used to walk to faraway towns."]),
  ...A(904, 20, "It's A! They used to make their own toys. With wood, paper, and cloth!", "こたえは A！「じぶんで おもちゃを つくって いた。」 木や かみや ぬので つくったんだ！", ["They used to make their own toys."]),
  ...A(913, 19, "It's A! Her family was poor, so she borrowed books from the library. Great job!", "こたえは A！「いえが まずしかったので、としょかんで ほんを かりた。」 よく できました！", ["Her family was poor, so she borrowed books from the library."]),
  ...A(980, 19, "It's A! This is a drill. Please listen carefully. Calm and clear. Perfect hosting!", "こたえは A！「これは くんれんです。よく きいて ください。」 おちついて はっきり。かんぺきな しかい！", ["This is a drill. Please listen carefully."]),
  ...A(986, 19, "It's A! Be ready! Know your exits! Short and bright. Great job!", "こたえは A！「そなえよう！ でぐちを しって おこう！」 みじかくて あかるい。すばらしい！", ["Be ready! Know your exits!"]),
  ...A(989, 19, "It's B! If you hear a warning, go to high ground. Bravo!", "こたえは B！「けいほうが きこえたら、たかい ところへ いこう。」 ブラボー！", ["If you hear a warning, go to high ground."]),
  // 3. クイズの 黒板に A・B が ない／こたえが 見える
  B(241, 18, ["I'm good at draw.", "I'm good at drawing."]),
  B(289, 18, ["It's fun for children.", "Hello, Uncle."]),
  B(753, 18, ["Oh no!", "Oh no…"]),
  B(814, 18, ["That's interesting! We do it differently.", "Oops! My rice fell!"]),
  B(877, 18, ["Doctors and nurses do.", "Firefighters do."]),
  B(877, 19, ["Doctors and nurses do."]),
  // 4. 黒板に あるのに 先生が いわない → 先生が いう（声 あり）
  ...E(753, 6, "Riko says, I want to be the princess. Haru says,", "Riko says, I want to be the princess. She's brave and kind. Haru says,"),
  J(753, 6, "おひめさまの やくが やりたい。」", "おひめさまの やくが やりたい。ゆうかんで やさしいから。」"),
  ...E(753, 7, "So Haru says, Let's have an audition! A tryout!", "So Haru says, You too, Birimo? Then let's have an audition! A tryout!"),
  J(753, 7, "ハルくんが「オーディションを しよう！」", "ハルくんが「ビリモも？ じゃあ オーディションを しよう！」"),
  J(657, 7, "わたし「リコちゃんの おわりかたは？」 リコちゃん「わたしの", "わたし「すてきな おわりかた ばかり！ リコちゃんの おわりかたは？」 リコちゃん「うーん… わたしの"),
  ...E(657, 7, "I ask, Riko, what's your ending? Riko says, In my ending,", "I say, What great endings! Riko, what's your ending? Riko says, Hmm... In my ending,"),
  ...E(1089, 8, "Kiko says, How about Splash? Riko says,", "Kiko says, How about Splash? Haru says, I think Crash is better! Riko says,"),
  J(1089, 8, "キコちゃん「Splash は どう？」 リコちゃん", "キコちゃん「Splash は どう？」 ハルくん「Crash の ほうが いいと 思う！」 リコちゃん"),
  // 5. 「やってみよう」の 黒板を 先生の 例に
  B(769, 17, ["Walk to the door. Then, jump!"]),
  B(881, 18, ["The problem is that the park has no shade."]),
  S(113, 16, "It's fast みたいに いってみよう。", "It's fast, It's slow, It's strong みたいに いってみよう。"),
  SE(113, 16, "Your turn. It's fast.", "Your turn. It's fast. It's slow. It's strong."),
  B(113, 16, ["It's fast.", "It's slow.", "It's strong."]),
  // 6. L49: ぜんぶ「せんせいが いったよ」に きこえる
  S(49, 5, "あそびべやを みて、せんせいが いったよ。", "あそびべやで、せんせいと キコちゃん、ハルくんが おかたづけ。よく きいてね。"),
  // 7. 字幕・ことばの 小さな なおし（ひょうじ だけ）
  J(176, 7, "ここは きゅうしょくしつ。", "ここは ランチルーム。"),
  J(1078, 0, "やあ、作家の みんな！", "やあ、書き手の みんな！"),
  J(838, 9, "at は よわく みじかく。", "at は みじかく。"),
  // 8. 2年の 字幕に おなじ 日本語が 2かい（ひょうじ だけ）
  J(241, 0, "つくるよ！ そらの たいりくへ ようこそ！", "つくるよ！"),
  J(241, 1, "と きこう。とくいな ことを いおう。", "と きこう。"),
  J(241, 11, "ゆびさして。ゆびで ほしを かいてね。", "ゆびさして。"),
  J(241, 12, "たかく もちあげて！ カードを みせて！", "たかく もちあげて！"),
  J(241, 19, "きみは スターだね！ ing を わすれないでね。", "きみは スターだね！"),
  J(257, 12, "チョキ、チョキ！ チョキ チョキ！", "チョキ、チョキ！"),
  J(257, 17, "おはなしを つくっても いい！ つくりばなしでも いいよ。", "おはなしを つくっても いい！"),
  J(257, 19, "すごいね！ まえの ことは was！", "すごいね！"),
  J(289, 0, "きいて みよう！ しゅうまつ、どこへ いこう？", "きいて みよう！"),
  J(289, 9, "needle。おわりの le は「ル」。", "needle。"),
  J(353, 17, "どんな りゆうでも いいよ！ どんな りゆうでも いいよ。", "どんな りゆうでも いいよ！"),
  J(209, 11, "すって… はいて。すって、はいて。", "すって… はいて。"),
  J(209, 12, "おやゆびを たてて！ おなかから こえを だして！", "おやゆびを たてて！"),
  J(929, 4, "いちばん すきな もの。いちばん すきな！", "いちばん すきな もの。"),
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
  const lessonOf = (n) => {
    const file = load(W(Math.ceil(n / 30)));
    const lesson = file.json.lessons.find((l) => l.lessonNo === n);
    if (!lesson) throw new Error(`L${n} not found`);
    return { file, lesson };
  };
  for (const [n, from, to] of DEEP_OPS) {
    if (to.includes(from)) throw new Error(`L${n}: to に from が ある`);
    const { file, lesson } = lessonOf(n);
    let hits = 0;
    const walk = (o) => {
      for (const k of Object.keys(o)) {
        const v = o[k];
        if (typeof v === "string" && v.includes(from)) { o[k] = v.split(from).join(to); hits++; }
        else if (v && typeof v === "object") walk(v);
      }
    };
    walk(lesson);
    if (!hits) {
      if (JSON.stringify(lesson).includes(to)) continue;
      throw new Error(`L${n}: "${from}" が ない`);
    }
    file.changed = true;
    changed += hits;
    console.log(`L${n} ${from} ×${hits}`);
  }
  for (const [n, index, line] of LINE_INSERTS) {
    const { file, lesson } = lessonOf(n);
    const lines = lesson.conversation?.lines;
    if (!lines) throw new Error(`L${n}: conversation.lines が ない`);
    if (lines.some((l) => l.en === line.en)) continue;
    lines.splice(index, 0, { ...line });
    file.changed = true;
    changed++;
    console.log(`L${n} conversation.lines +${index}`);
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
