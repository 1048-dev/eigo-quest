// ループ 339: 2 しゅうめ ランダム QA（22 レッスン）の なおし（声 0・字幕 ＋ ロールプレイ 日本語）
//  - きょうの 文を レッスンの ことばに（L176／L198／L204／L395／L636／L1013／L1151／L1165）・はなす 人の なまえ（L421／L750）・ほしい（L157）
//  - かいわ 日本語を レッスンの ことばに（L157／L623／L1165／L1187）
//  - ロールプレイ 日本語を レッスンの ことばに（L75／L113／L198／L204／L623／L750／L983／L1013／L1151／L1165／L1187）
// node scripts/loop339-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  // L75: How many pins? = ピンは なんぼん？ / Good job! = よく がんばったね！ (school, s12, s14, CONV)
  [3, 75, "\"なんぼん たおれた？\"", "\"ピンは なんぼん？\""],
  [3, 75, "\"わあ！ なんぼん？\"", "\"わあ！ ピンは なんぼん？\""],
  [3, 75, "ころがして！ わあ！ なんぼん？", "ころがして！ わあ！ ピンは なんぼん？"],
  [3, 75, "\"Good job!\", \"やったね！\"", "\"Good job!\", \"よく がんばったね！\""],
  [3, 75, "\"わあ！ キコ、やったね！\"", "\"わあ！ キコ、よく がんばったね！\""],
  // L113: slow = ゆっくり, strong = つよい (school, s14/s15, quiz s17, CONV)
  [4, 113, "チーター！ はやい？ おそい？", "チーター！ はやい？ ゆっくり？"],
  [4, 113, "こんどは かめ！ はやい？ おそい？", "こんどは かめ！ はやい？ ゆっくり？"],
  [4, 113, "\"It's slow.\", \"おそい。\"", "\"It's slow.\", \"ゆっくり。\""],
  [4, 113, "\"とっても おそい！\"", "\"とっても ゆっくり！\""],
  [4, 113, "\"ううん！ おそい！\"", "\"ううん！ ゆっくり！\""],
  [4, 113, "\"It's strong!\", \"ちからもち！\"", "\"It's strong!\", \"つよい！\""],
  [4, 113, "\"わあ！ ちからもち！\"", "\"わあ！ つよい！\""],
  [4, 113, "\"そう！ すごい ちからもち！\"", "\"そう！ すごく つよい！\""],
  // L198: This is Kiko. = こちらは キコ (lesson: This is Riko. = こちらは リコです)
  [7, 198, "\"これは キコ。ダンスが できるよ。", "\"こちらは キコ。ダンスが できるよ。"],
  // L204: Hint, please. = ヒント ちょうだい。 (school, s6, s15, CONV)
  [7, 204, "\"ヒントを ちょうだい。\", \"She works at a zoo!\"", "\"ヒント ちょうだい。\", \"She works at a zoo!\""],
  [7, 204, "\"ヒントを ちょうだい。\", \"She takes care", "\"ヒント ちょうだい。\", \"She takes care"],
  [7, 204, "\"ヒントを ちょうだい。\", \"His car", "\"ヒント ちょうだい。\", \"His car"],
  // L623: See you soon = また すぐ あおうね (lesson wording), both options
  [21, 623, "「また すぐにね」って", "「また すぐ あおうね」って"],
  [21, 623, "「また すぐにね」は", "「また すぐ あおうね」は"],
  // L750: Great detective work = みごとな たんていの しごと; The case is closed = じけんは かいけつ; crown mystery = おうかんの なぞ (whole block)
  [25, 750, `"すばらしい たんていの しごと`, `"みごとな たんていの しごと`],
  [25, 750, "みんな、すばらしい たんていの しごと", "みんな、みごとな たんていの しごと"],
  [25, 750, "だった！ じけん かいけつ！", "だった！ じけんは かいけつ！"],
  [25, 750, "じけん かいけつ！ みなさん", "じけんは かいけつ！ みなさん"],
  [25, 750, "つぎは おうかんの じけん！", "つぎは おうかんの なぞ！"],
  // L983: Do you speak English? = えいごを はなせますか？ (lesson wording, whole block); announcement = アナウンス
  [33, 983, "こんにちは！ えいごを はなしますか？", "こんにちは！ えいごを はなせますか？"],
  [33, 983, "しましょうか？ えいごを はなしますか？", "しましょうか？ えいごを はなせますか？"],
  [33, 983, "おてつだいの ひと。えいごを はなしますか？", "おてつだいの ひと。えいごを はなせますか？"],
  [33, 983, "あの ほうそうは なに？", "あの アナウンスは なに？"],
  // L1013: I'll press it for you = おして おきますね; Could you hold the door = おさえて いただけますか (whole block)
  [34, 1013, `"いいですよ。おしますね。ピッ！"]`, `"はい。おして おきますね。ピッ！"]`],
  [34, 1013, `"いいですよ。おしますね。", "Thank you so much`, `"はい。おして おきますね。", "Thank you so much`],
  [34, 1013, `"いいですよ。おしますね。ピッ！", "Ha`, `"はい。おして おきますね。ピッ！", "Ha`],
  [34, 1013, `"ドアを おさえて もらえますか？"`, `"ドアを おさえて いただけますか？"`],
  [34, 1013, "まって！ ドアを おさえて もらえますか？", "まって！ ドアを おさえて いただけますか？"],
  [34, 1013, "くるよ。ドアを おさえて もらえますか？", "くるよ。ドアを おさえて いただけますか？"],
  // L1151: share different opinions = つたえあう; argument = くちげんか (lesson wording)
  [39, 1151, "ちがう いけんを いいあうんだよ。", "ちがう いけんを つたえあうんだよ。"],
  [39, 1151, "ううん。けんかと おなじ なの？", "ううん。くちげんかと おなじ なの？"],
  // L1165: beaches = ビーチ (s0); Here's my signature = はい、サインだよ。
  [39, 1165, "みず、ほん、はまべ、たべもの。", "みず、ほん、ビーチ、たべもの。"],
  [39, 1165, "もちろん！ はい、わたしの サイン。", "もちろん！ はい、サインだよ。"],
  // L1187: when you're older = おおきく なったら (lesson wording)
  [40, 1187, "おとなに なったら なにを したい？", "おおきく なったら なにを したい？"],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */const S = (n) => `teacher.segments.${n}.subtitleJa`;
const J = S;
const C = (n) => `conversation.lines.${n}.ja`;

export const OPS = [
  // L157: Birimo's line drops the lesson's "want" (ほしい)
  [157, "teacher.segments.7.subtitleJa", "ビリモ「ぼくは アイスと ゼリーと プリン！」", "ビリモ「ぼくは アイスと ゼリーと プリンが ほしい！」"],
  [157, "conversation.lines.3.ja", "ぼくは アイスと ゼリーと プリン！", "ぼくは アイスと ゼリーと プリンが ほしい！"],
  // L176: today's sentence drops わたしの (s1/s6/s8/s15/school all say ここが わたしの おきにいりの ばしょ)
  [176, "teacher.segments.20.subtitleJa", "「ここが おきにいりの ばしょ。」", "「ここが わたしの おきにいりの ばしょ。」"],
  // L198: today's sentence worded unlike school / s14-s16
  [198, "teacher.segments.20.subtitleJa", "きょうの ぶん「こちらは リコ。」「かのじょは ピアノが ひけるよ。」「りょうりは できる？ ― うん、できるよ。」", "きょうの ぶん「こちらは リコです。」「かのじょは ピアノが ひける。」「かのじょは りょうりが できる？ ― うん、できる。」"],
  // L204: appended "Hint, please." has no gloss; "かのじょは しいくいんさんだ" differs from the lesson's しいくいんさんだ！
  [204, "teacher.segments.20.subtitleJa", "さいごに「かのじょは しいくいんさんだ！」", "さいごに「ヒント ちょうだい。」「しいくいんさんだ！」"],
  // L395: today's sentence ううん、ないよ vs school / s15 ううん、ない。
  [395, "teacher.segments.20.subtitleJa", "きょうの ぶん「ううん、ないよ。」", "きょうの ぶん「ううん、ない。」"],
  // L421: Haru's thank-you line has no speaker name (reads as Kiko thanking herself)
  [421, "teacher.segments.7.subtitleJa", "はい、ハル。」「ありがとう、キコ！", "はい、ハル。」 ハルくん「ありがとう、キコ！"],
  // L623 CONV Haru ja: the closing is また すぐ あおうね everywhere else in the lesson
  [623, "conversation.lines.1.ja", "「また すぐ あいましょう。リコより」は どう？", "「また すぐ あおうね。リコより」は どう？"],
  // L636 wrap: today's sentences worded like s14-s16 / school, one board item = one 「」
  [636, "teacher.segments.20.subtitleJa", "きょうの 文「しゅじんこうは はずかしがりの ドラゴン。」「なまえは エンバー。」「山に すんで いる。」「おおきいけど、とても やさしい。」", "きょうの 文「しゅじんこうは はずかしがりの ドラゴンだよ。」「なまえは エンバー。やまに すんで いるよ。」「からだは おおきいけど、とても やさしいんだ。」"],
  // L750 s7: the appended board line is Kiko's line, not today's sentence (and "Now, the crown mystery" = つぎは おうかんの なぞ as in CONV)
  [750, "teacher.segments.7.subtitleJa", "きょうの 文「さて、おうかんの なぞです。」", "キコちゃん「つぎは おうかんの なぞ。まず ぬれた あしあと。つぎに あおい はね。だから どろぼうは カラス でした。」"],
  // L1013 s8: 行きますか → いきますか like every other step of the lesson
  [1013, "teacher.segments.8.subtitleJa", "きょうの 文「なんがいに 行きますか？」", "きょうの 文「なんがいに いきますか？」"],
  // L1151 s7: Kiko's one line "Got it. That sounds fair." split over two 「」
  [1151, "teacher.segments.7.subtitleJa", "「わかった。」 「それなら こうへいだね。」", "「わかった。それなら こうへいだね。」"],
  // L1165 s7: Kiko says today's core sentence; subtitle worded it differently from s1/s14/s19/school
  [1165, "teacher.segments.7.subtitleJa", "どんな 食べものも むだに しない ことに、みんな 賛成。」", "どんな 食べものも むだに しては いけない ことに、みんな 賛成です。」"],
  // L1165 CONV Haru: beaches = ビーチ as in s0
  [1165, "conversation.lines.1.ja", "水、本、海岸、食べもの。", "水、本、ビーチ、食べもの。"],
  // L1187 s8: Kiko's line worded like CONV and s18 today's sentence
  [1187, "teacher.segments.8.subtitleJa", "小さい 子どもたちに おんがくを おしえたい。", "小さな 子どもたちに 音楽を おしえたい。"],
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
  for (const [f, from, to] of FILE_OPS) {
    const r = readRaw(f);
    const n = r.s.split(from).length - 1;
    if (n === 0) {
      if (r.s.includes(to)) continue;
      throw new Error(`${f}: "${from.slice(0, 60)}" が ない`);
    }
    if (n > 1) throw new Error(`${f}: "${from.slice(0, 60)}" が ${n} か所`);
    r.s = r.s.replace(from, to);
    if (f.endsWith(".json")) JSON.parse(r.s);
    r.changed = true;
    changed++;
    console.log(f);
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
  for (const [n, path, from, to] of OPS) {
    const { file, lesson } = lessonOf(n);
    const keys = path.split(".");
    let parent = lesson;
    for (const k of keys.slice(0, -1)) parent = parent?.[k];
    const last = keys.at(-1);
    const cur = parent?.[last];
    // ループ 244: ownAnswer は まだ ない キー（あたらしく つける）
    if (cur === undefined && !(last === "ownAnswer" && to === true && parent && typeof parent.say === "string")) throw new Error(`L${n} ${path}: not found`);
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
