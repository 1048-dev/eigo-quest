// ループ 343: 2 しゅうめ ランダム QA（22 レッスン）の なおし（声 0・字幕 ＋ ロールプレイ 日本語）
//  - 字幕を レッスンの ことばに（L59／L105／L326／L435／L465／L504／L531／L644／L650／L719／L795／L968／L1090／L1163）・よむ 英語の 日本語・はなす 人の なまえ（L59／L968）
//  - ロールプレイ 日本語を レッスンの ことばに（L644／L650／L719／L770／L968／L981／L1022／L1090／L1163）
// node scripts/loop343-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [

  // L644: Can you tell me more? = もっと くわしく おしえて くれる？ (whole block)
  [22, 644, "ちいさな ドア？ もっと おしえて くれる？", "ちいさな ドア？ もっと くわしく おしえて くれる？"],
  [22, 644, "\"もっと おしえて くれる？\", \"A cat", "\"もっと くわしく おしえて くれる？\", \"A cat"],
  [22, 644, "\"もっと おしえて くれる？\", \"The books", "\"もっと くわしく おしえて くれる？\", \"The books"],
  // L650: later = あとで, happy = しあわせ, at the end = おわりに (school, vocab, s1, s14, s16, s19, CONV) — whole block
  [22, 650, "じゃあ、その あとは どんな きもち だった？", "じゃあ、あとで どんな きもちに なった？"],
  [22, 650, "その あと、うれしく なったの。", "あとで、しあわせに なったの。"],
  [22, 650, "\"うれしい！ おおきな えがおを かくね！\"", "\"しあわせ！ おおきな えがおを かくね！\""],
  [22, 650, "その あと、あんしんして あたたかく なったの。", "あとで、あんしんして あたたかく なったの。"],
  [22, 650, "それで、さいごは？", "それで、おわりには？"],
  [22, 650, "さいごは、うれしく なったの！", "おわりには、しあわせに なったの！"],
  // L719: How long does it take to go home? = おうちまで どのくらい かかる？ (school, s1, s11, s16, s19, s20)
  [24, 719, "\"おうちに かえるのに どのくらい かかるの？\"", "\"おうちまで どのくらい かかる？\""],
  // L770: Let's try that scene again. = その ばめんを もう いちど やろう。 (school, s1, s7, s16, s19, s20, CONV)
  [26, 770, "その ばめんを もう いちど やって みよう。", "その ばめんを もう いちど やろう。"],
  // L968: beach = はまべ (s7, s18, CONV)
  [33, 968, "うみべに なみを みに いっても いい？", "はまべに なみを みに いっても いい？"],
  [33, 968, "うみべは あぶなすぎるね。", "はまべは あぶなすぎるね。"],
  // L981: How can we help? We can carry water. = なにを てつだえる？ … はこべるよ。 (school, s1, s6, s14, s20, CONV)
  [33, 981, "\"なにを てつだえば いい？ みずを はこべるよ。\"", "\"なにを てつだえる？ みずを はこべるよ。\""],
  [33, 981, "こんにちは！ なにを てつだえば いい？", "こんにちは！ なにを てつだえる？"],
  // L1022: I think ～ because ～. = せいふくは いいと おもう。だって ～から。 ; choosing my own clothes = じぶんの ふくを えらぶ (whole block)
  [35, 1022, "\"みんなが 1つの チームみたいに かんじるから、せいふくは いいと おもう。\"", "\"せいふくは いいと おもう。だって みんなが 1つの チームみたいに かんじるから。\""],
  [35, 1022, "\"あさが はやくて らくだから、せいふくは いいと おもう。\"", "\"せいふくは いいと おもう。だって あさが はやくて らくだから。\""],
  [35, 1022, "みんなが 1つの チームみたいに かんじるから、せいふくは いいと おもう！", "せいふくは いいと おもう！ だって みんなが 1つの チームみたいに かんじるから！"],
  [35, 1022, "わたしは じぶんで ふくを えらぶのが すき。\"", "わたしは じぶんの ふくを えらぶのが すき。\""],
  [35, 1022, "わたしは じぶんで ふくを えらぶのが すき。わたしらしさ", "わたしは じぶんの ふくを えらぶのが すき。わたしらしさ"],
  // L1090: key sentence = もりは とても しずかで、かのじょは じぶんの しんぞうの おとが きこえた。 (school, s1, s6, s13, s19, CONV)
  [37, 1090, "うん。もりは とても しずかで、じぶんの しんぞうの おとが きこえる ほど だった。", "うん。もりは とても しずかで、かのじょは じぶんの しんぞうの おとが きこえた。"],
  [37, 1090, "うん！ もりは とても しずかで、じぶんの しんぞうの おとが きこえる ほど だった。", "うん！ もりは とても しずかで、かのじょは じぶんの しんぞうの おとが きこえた。"],
  // L1163: key sentences worded as in the lesson (school, s1, s6, s14-s16, s20)
  [39, 1163, "これで たべものの むだを へらせます。", "たべものの むだを へらすのに やくだちます。"],
  [39, 1163, "たべきれない ときは、たなに おけば いいの。", "たべきれない ものが あったら、たなに おけるよ。"],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */const S = (n) => `teacher.segments.${n}.subtitleJa`;
const J = S;
const C = (n) => `conversation.lines.${n}.ja`;

export const OPS = [
  // L504 s20: voice appends "I'll call you tomorrow. I promise. Don't forget!" but the ending drops I promise
  [504, S(20), "「あした でんわ するね。」「わすれないでね！」", "「あした でんわ するね。やくそく する。」「わすれないでね！」"],
  // L435 s19: voice ends with "Look! Kiko and Birimo are jumping rope." — no Japanese in the subtitle
  [435, S(19), "すばらしい リポート！", "すばらしい リポート！ きょうの 文「みて！ キコちゃんと ビリモが なわとびを しています。」"],
  // L435 s1: same board line worded unlike s15 (みて！ / キコちゃんと ビリモが)
  [435, S(1), "たとえば「キコと ビリモは なわとびを しているよ。」", "たとえば「みて！ キコちゃんと ビリモが なわとびを しているよ。」"],
  // L105 s7: Is it a crab? = かに？ everywhere else in the lesson (school, s6, s15, s19)
  [105, S(7), "「かに かな？」", "「かに？」"],
  // L59 s5: spoken Japanese intro missing + five lines with no speaker names (CONV: Riko, Haru, Kiko, Birimo, Haru)
  [59, S(5), "「あけまして おめでとう、ハル！」「おめでとう、リコ！」「たこあげ しよう！」「それに おもちを たべよう！」「おいしい！ ふゆ だいすき！」", "おしょうがつの あさ。リコちゃん「あけまして おめでとう、ハル！」 ハルくん「おめでとう、リコ！」 キコちゃん「たこあげ しよう！」 ビリモ「それに おもちを たべよう！」 ハルくん「おいしい！ ふゆ だいすき！」"],
  // L465 s1/s8/s17: English Emma reads with no Japanese
  [465, S(1), "and we laughed. さいごの", "and we laughed.（のぼって、かぎを みつけて、わらった）さいごの"],
  [465, S(8), "3つ めの まえに and！ In the morning, we explored the tower.", "3つ めの まえに and！ In the morning, we explored the tower.「あさは とうを たんけん しました。」"],
  [465, S(17), "I ate, I played, and I slept!", "I ate, I played, and I slept!（たべて、あそんで、ねた！）"],
  // L465 s19: the quiz answer B (read at the end) is labelled たとえば (for example)
  [465, S(19), "たとえば「のぼって、", "こたえの 文「のぼって、"],
  // L326 s19: the answer is left in English; s8/s20 and neighbours L221/L261/L266 s19 give Japanese
  [326, S(19), "「My best memory is the school trip.」", "「いちばんの おもいでは えんそく。」"],
  // L531 s18: same sentence written くるまより たかく in s15, school, RP
  [531, S(18), "車より 高く とべる", "くるまより たかく とべる"],
  // L644: Can you tell me more? = もっと くわしく おしえて くれる？ (school, s15, s17); s1/s7/CONV drop くれる
  [644, S(1), "「もっと くわしく おしえて？」", "「もっと くわしく おしえて くれる？」"],
  [644, S(7), "「もっと くわしく おしえて？」", "「もっと くわしく おしえて くれる？」"],
  [644, C(3), "もっと くわしく おしえて？", "もっと くわしく おしえて くれる？"],
  // L644 s16: question ― answer split over two 「」
  [644, S(16), "「それで？」「とても", "「それで？ ― とても"],
  // L650 s4: at first = はじめは (vocab, school, s1, s14, CONV, RP); s4 alone says さいしょは
  [650, S(4), "さいしょは。さいしょは どきどきした", "はじめは。はじめは どきどきした"],
  // L719 s15/s16: question ― answer split over two 「」 (board is one "Q ― A" item)
  [719, S(15), "ある？」「うん、あるよ！」", "ある？ ― うん、あるよ！」"],
  [719, S(16), "かかる？」「1にち", "かかる？ ― 1にち"],
  // L795 s6: Spring Inn = いずみの やど (s0, CONV); s6 alone says いずみやど
  [795, S(6), "いずみやどの しゅみの よる", "いずみの やどの しゅみの よる"],
  // L968 s7: voice says "Birimo says," — first quote has no speaker name
  [968, S(7), "「けいほうが きこえたら、たかい ところへ いこう。みどりの", "ビリモ「けいほうが きこえたら、たかい ところへ いこう。みどりの"],
  // L968 s17/s20: today's sentence worded 高い ところへ 行って／行こう; rest of lesson = たかい ところへ いこう
  [968, S(17), "高い ところへ 行って。", "たかい ところへ いこう。"],
  [968, S(20), "高い ところへ 行こう。", "たかい ところへ いこう。"],
  // L968 s20: a series of huge waves = 大きな なみが つづけて くる (school, s6, s15, CONV)
  [968, S(20), "つぎつぎに くる ことだよ", "つづけて くる ことだよ"],
  // L1090 s8: Ms. Emma's CONV line glossed as きょうの 文 (and half of it); it is not today's sentence
  [1090, S(8), "きょうの 文「白い ページに ひかる ことばが うかんで くる。」", "わたし「まっしろな ページに かがやく 文字が うかんで くる。2まいめの 金の ページよ！」"],
  // L1163 s8: the board read at the end is today's sentence, but the subtitle calls it たとえば, splits it, and words it unlike the lesson
  [1163, S(8), "たとえば「どの 学校にも わけあいの たなを おく ことを ていあん します。」「これで 食べものの むだを へらせます。」", "きょうの 文「どの 学校にも わけあい だなを おく ことを 提案します。食べものの むだを へらすのに 役立ちます。」"],
  // L1163 s17: today's sentence worded わけあいの たな／たべもの unlike school/s1/s14/s20
  [1163, S(17), "わけあいの たなを おく ことを 提案します。たべものの", "わけあい だなを おく ことを 提案します。食べものの"],
  // L918 s0: same place name as L917 (ときの げきじょう; loop 342 fixed L917)
  [918, S(0), "まえの かいは タイム・シアターに", "まえの かいは ときの げきじょうに"],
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
