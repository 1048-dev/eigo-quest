// ループ 178: QA で 見つけた ないようの なおし（2かい うごかしても おなじ）
// node scripts/loop178-content.mjs [--dry]
// ロールプレイは scripts/roleplay/world-NN.ts を なおして から `npm run roleplay:merge -- <world>` で JSON に うつす。
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to]  ts の L(lesson, … ) の なかで ぜんぶ おきかえる */
export const RP_OPS = [
  // 5. ロールプレイ「Me too」が さかさま（あいてが いった ことを こどもが いったのに「わたしも！」）
  [1, 16, `"I like dogs.", "いぬが すき。", "Me too! Woof!", "わたしも！ ワン！"`,
    `"I like dogs.", "いぬが すき。", "You too? Yay! Woof!", "きみも？ やった！ ワン！"`],
  [5, 125, `"Me too! Here's some jam!", "わたしも！ ジャムを どうぞ！"`,
    `"You too? Here's some jam!", "あなたも？ ジャムを どうぞ！"`],
  [2, 31, `"Me too! Books are the best! But let's try a game, too!", "わたしも！ ほん さいこう！ でも ゲームも して みよう！"`,
    `"Books are the best! But let's try a game, too!", "ほん さいこう！ でも ゲームも して みよう！"`],
  // 5. L1194: どちらを えらんでも「ちょっと はやかった」
  [40, 1194, `"Good start! But you went a little fast.", "いい はじまり！ でも ちょっと はやかったわね。"`,
    `"Good start! Now let's make it even better.", "いい はじまり！ もっと よく して みよう。"`],
  // 5. L1136: しつもんを まるごと くりかえす こたえ
  [38, 1136, `"Learning English is a piece of cake now? Not yet!", "えいごは もう かんたん？ まだまだ！"`,
    `"A piece of cake? Not yet!", "かんたん？ まだまだ！"`],
  // 6. へんじの しつもんが こたえられない（つぎの 文が すぐ くる・おなじ しつもんが 2かい）
  [35, 1038, `"OK! What's your idea?", "わかった！ どんな アイデア？"`, `"OK! I'm listening.", "わかった！ きかせて。"`],
  [23, 663, `"I can see a big black line! What is it?", "おおきな くろい せんが みえる！ なにかな？"`,
    `"I can see a big black line!", "おおきな くろい せんが みえる！"`],
  [23, 663, `"It looks like a big black line! What is it?", "おおきな くろい せんに みえる！ なにかな？"`,
    `"It looks like a big black line!", "おおきな くろい せんに みえる！"`],
  [22, 635, `"Me! Can I borrow your book?", "はい！ その ほん、かして くれる？"`,
    `"Me! I want to read your book, too!", "はい！ わたしも その ほん よみたい！"`],
  [24, 715, `"Me! Can I come on your trip, too?", "はい！ その たびに わたしも いって いい？"`,
    `"Me! I want to go on your trip, too!", "はい！ わたしも その たびに いきたい！"`],
  [28, 827, `"In half. OK, like this?", "はんぶん。わかった、こう？"`, `"In half. OK, I did it!", "はんぶん。できた！"`],
  [37, 1102, `"Ooh! Did he find a treasure?", "わあ！ たからものを みつけたの？"`,
    `"Ooh! I think he found a treasure! What a fun story!", "わあ！ たからものを みつけたと おもう！ たのしい おはなし！"`],
  [20, 583, `["Yes! I had a great time here.", "うん！ ここで すごく たのしかった。"`,
    `["Sure! I had a great time here.", "もちろん！ ここで すごく たのしかった。"`],
  // 4. レッスンの QA（ロールプレイ）
  [25, 732, `"A gold crown! Oh no!", "きんの おうかん！ たいへん！"`, `"A crystal crown! Oh no!", "クリスタルの おうかん！ たいへん！"`],
  [28, 834, `"And my voice is very small. What should I do?", "それに こえが とても ちいさいの。どう したら いい？"`,
    `"And my voice is small, and my face gets stiff. What should I do?", "それに こえが ちいさいし、かおも こわばっちゃう。どう したら いい？"`],
  [9, 269, `"Paintings! You're an artist!", "え！ さすが がかさん！"`, `"Paintings! How nice!", "え！ すてき！"`],
  [15, 421, `"Yes! It moves like the sea!"`, `"Yes! It's moving like the sea!"`],
  [15, 421, `"Don't worry! I caught it!"`, `"Don't worry! I've got it!"`],
  [11, 319, `["Wow! Can I try it?", "わあ！ かぶって みても いい？"`, `["Wow! Can I try it on?", "わあ！ かぶって みても いい？"`],
];

/** レッスン まるごと: [lesson, from, to]  レッスンの すべての 文字列で ぜんぶ おきかえる（to に from を ふくめない） */
export const DEEP_OPS = [];

/** 会話（conversation.lines）に 1ぎょう いれる: [lesson, index, line] */
export const LINE_INSERTS = [
  // 3. L221: 先生が「ビリモが ひょっこり。We have many hot springs!」と いうのに 会話に その 文が ない
  [221, 3, { speaker: "Birimo", en: "We have many hot springs!", ja: "おんせんが たくさん あるよ！" }],
];

/** こたえの セグメント まるごと（say ＝ subtitleEn） */
const A = (n, i, en, ja, items) => [
  [n, `teacher.segments.${i}.say`, null, en],
  [n, `teacher.segments.${i}.subtitleEn`, null, en],
  [n, `teacher.segments.${i}.subtitleJa`, null, ja],
  ...(items ? [[n, `teacher.segments.${i}.slide.items`, null, items]] : []),
];
const B = (n, i, items) => [n, `teacher.segments.${i}.slide.items`, null, items];
const S = (n, i, key, value) => [n, `teacher.segments.${i}.${key}`, null, value];

/** [lesson, path, from, to]  from が null なら まるごと かえる */
export const OPS = [
  // 1. 5年の こたえ: 先生が「It's B!」だけで こたえの 文を いわない（声 あり）
  ...A(905, 20,
    "It's A! People used to walk, but now they take trains. Used to, but now. Then and now. Great job!",
    "こたえは A！「むかしの 人は あるいたけど、いまは でんしゃに のる。」 used to と but now で、むかしと いまを くらべるよ。すばらしい！",
    ["People used to walk, but now they take trains."]),
  ...A(995, 18,
    "It's B! Excuse me. Do you know where gate twenty-three B is? Excuse me, plus Do you know. So polite. Perfect!",
    "こたえは B！「すみません。23B ばんゲートが どこか ごぞんじですか？」 Excuse me と Do you know で、とても ていねい。かんぺき！"),
  ...A(988, 19,
    "It's A! I promise to check my flashlight. I promise to, plus check. Don't forget the to! Wonderful!",
    "こたえは A！「かいちゅうでんとうを たしかめると やくそくします。」 I promise to の あとに check。to を わすれないでね！ すばらしい！",
    ["I promise to check my flashlight."]),
  ...A(940, 19,
    "It's B! A camel has wide feet so that it can walk on sand. Wide feet don't sink. And look! Click! The second crystal is shining!",
    "こたえは B！「ラクダは すなの うえを あるける ように、はばの ひろい あしを もって いる。」 ひろい あしは しずまないんだ。それに 見て！ カチッ！ 2つめの クリスタルが ひかって いる！",
    ["A camel has wide feet so that it can walk on sand.", "Wide feet don't sink."]),
  ...A(957, 19,
    "It's B! No, it's mostly rock and gravel. Most of the Sahara is rock and gravel, not sand. Crunch, crunch! Here's your stamp. Bang!",
    "こたえは B！「ううん、ほとんど いわと じゃり。」 サハラさばくの ほとんどは すなでは なくて、いわと じゃり。ジャリ、ジャリ！ はい、スタンプ。ポン！",
    ["No, it's mostly rock and gravel.", "Most of the Sahara is rock and gravel, not sand."]),
  ...A(806, 19,
    "It's B! I'm going to eat more vegetables. Vegetables are food. Crunch, crunch! Excellent!",
    "こたえは B！「やさいを もっと たべる つもり。」 やさいは たべもの。ぽりぽり！ すばらしい！",
    ["I'm going to eat more vegetables."]),
  ...A(864, 19,
    "It's A! It comes in five colors. We can count the colors, so it's a fact. B is an opinion. Great job!",
    "こたえは A！「いろが 5しょく ある。」 いろは かぞえられるから 事実だね。B は 意見。すばらしい！",
    ["It comes in five colors.", "We can count the colors, so it's a fact."]),
  ...A(996, 18,
    "It's A! Could I have a blanket, please? A blanket keeps you warm. Nice and polite!",
    "こたえは A！「もうふを いただけますか？」 もうふで あたたかく なるね。ていねいで ばっちり！",
    ["Could I have a blanket, please?"]),
  ...A(845, 19,
    "It's A! Opinion, reason, example. I think reading is fun. One reason is that books take us to new places. For example, I visited a dragon island in a story. Five more lenses to go!",
    "こたえは A！ いけん、りゆう、れい。「よむ ことは たのしい。りゆうは、本が あたらしい ばしょへ つれて いって くれる から。たとえば、おはなしで ドラゴンの しまに いったよ。」 レンズは あと 5こ！",
    ["Opinion, reason, example.", "I think reading is fun. One reason is that books take us to new places. For example, I visited a dragon island in a story."]),
  ...A(892, 19,
    "It's B! Maybe it will happen. Students might learn at home with robots. Might is a small maybe. You're kinda amazing!",
    "こたえは B！「そう なるかも しれない。」 Students might learn at home with robots。might は ちいさな「かも」。みんな なんか すごい！",
    ["Maybe it will happen.", "Students might learn at home with robots."]),
  // 9. L996 クイズの 黒板: A だけ 2ぎょうで こたえが わかる・L905 Your turn の 黒板が 先生の れいぶんと ちがう・L985 の いいかた
  B(996, 17, ["Could I have a blanket, please?", "Could I have some water, please?"]),
  B(905, 18, ["People used to read by candlelight, but now we have electric lights."]),
  S(985, 19, "say", "It's B! My voice goes down on the last thing. Pack socks, gloves, and a warm hat. Down means the list is finished. Excellent!"),
  S(985, 19, "subtitleEn", "It's B! My voice goes down on the last thing. Pack socks, gloves, and a warm hat. Down means the list is finished. Excellent!"),
  S(985, 19, "subtitleJa", "こたえは B！ さいごの もので こえが さがる。Pack socks, gloves, and a warm hat。こえが さがると「これで おしまい」の あいず だよ。すばらしい！"),
  [853, "teacher.segments.19.subtitleJa", "ちょっと とまるのを まって", "はなしが ちょっと とぎれるのを まって"],
  // 2. L365: 「Add an S」の すぐ あとに has（have は has に かわる）
  S(365, 8, "say", "Here's the point. Two steps. Step one, This is Kiko. Step two, She likes fish. He or she? Add an S. But have becomes has! The town has a lighthouse!"),
  S(365, 8, "subtitleEn", "Here's the point. Two steps. Step one, This is Kiko. Step two, She likes fish. He or she? Add an S. But have becomes has! The town has a lighthouse!"),
  S(365, 8, "subtitleJa", "ポイント。2ステップ。ステップ1「This is Kiko.」 ステップ2「She likes fish.」 he か she の あとは s を つけるよ。でも have は has に かわる！ The town has a lighthouse！"),
  // 3. L693: キコは ムーン・レイク → リコは「たびは スター・ステーションで おわる」（いきさきが 2つ）
  [693, "conversation.lines.1.en", "Moon Lake, please.", "Star Station, please."],
  [693, "conversation.lines.1.ja", "ムーン・レイクまで おねがいします。", "スター・ステーションまで おねがいします。"],
  [693, "teacher.segments.6.say", "Kiko says, Moon Lake, please.", "Kiko says, Star Station, please."],
  [693, "teacher.segments.6.subtitleEn", "Kiko says, Moon Lake, please.", "Kiko says, Star Station, please."],
  [693, "teacher.segments.6.subtitleJa", "「ムーン・レイクまで おねがいします。」", "「スター・ステーションまで おねがいします。」"],
  B(693, 6, ["Star Station, please."]),
  // 4. L732: クリスタルの おうかん・ガラスの はこ
  [732, "conversation.sceneJa", "たからばこから", "ガラスの はこから"],
  // 7. L1069: Bow down（ひれふす）→ Take a bow
  S(1069, 5, "say", "Take a bow. Bend forward to say thank you. Take a bow!"),
  S(1069, 5, "subtitleEn", "Take a bow. Bend forward to say thank you. Take a bow!"),
  // 8. こまかい ところ
  [163, "tpr.3.emoji", null, "⬆️"], // Go up the stairs.（🪜 は はしご・ほかの レッスンの うごきは ⬆️）
  [64, "teacher.segments.9.subtitleJa", "しずかに「シュー」", "しずかに「シーッ」"],
  [1026, "teacherScript", "Kiko frowns and says, It's not fair", "Riko frowns and says, It's not fair"],
  [598, "conversation.lines.6.speaker", null, "Riko"],
  [964, "conversation.rolePlay.closing.ja", "いろいろな ところで", "いろいろな かたちで"],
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
