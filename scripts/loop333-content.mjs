// ループ 333: 2 しゅうめ ランダム QA（22 レッスン）の なおし（声 0・字幕 ＋ ロールプレイ 日本語）
//  - きょうの 文を レッスンの ことばに（L768／L846／L877／L969／L1057／L1079／L1096／L1099）・L460／L846 ひとつの 「」
//  - 話す 人の なまえ（L143／L784／L1057／L1099／L1175）・声に でる 日本語を 字幕に（L28／L117／L143）
//  - ロールプレイ 日本語を レッスンの ことばに（L92／L191／L846／L1079）
// node scripts/loop333-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  [4, 92, "N と Q と Z。どれが ほしい？", "N と Q と Z。なにが ほしい？"],
  [7, 191, "じかんわりを みて！ どの きょうかが すき？", "じかんわりを みて！ なんの きょうかが すき？"],
  [7, 191, "\"どの きょうかが すき？\", \"I like math and English!\"", "\"なんの きょうかが すき？\", \"I like math and English!\""],
  [7, 191, "キコ、どの きょうかが すき？", "キコ、なんの きょうかが すき？"],
  // L846: key phrase agree = さんせい (lesson), role-play said そう おもう — whole block
  [29, 846, "わたしも そう おもう。よむのは たのしいね。", "あなたに さんせい。よむのは たのしいね。"],
  [29, 846, "わたしも そう おもう。まいばん よんでるよ。", "あなたに さんせい。まいばん よんでるよ。"],
  [29, 846, "ほんは よるの ほうが いいと おもうの。きみも そう おもう？", "ほんは よるの ほうが いいと おもうの。わたしに さんせい？"],
  [29, 846, "うん、おもうよ。よるの ほんは", "うん、さんせい。よるの ほんは"],
  [29, 846, "うん、おもうよ。ほんも おやつも", "うん、さんせい。ほんも おやつも"],
  [29, 846, "わくわく すると おもう。あなたも そう おもう？", "わくわく すると おもう。わたしに さんせい？"],
  [29, 846, "いごこちが いいと おもう。あなたも そう おもう？", "いごこちが いいと おもう。わたしに さんせい？"],
  [29, 846, "うん、おもう！ おはなしで", "うん、さんせい！ おはなしで"],
  [29, 846, "うん、おもう！ 1にちじゅう", "うん、さんせい！ 1にちじゅう"],
  // L1079: In short = つまり like the lesson
  [36, 1079, "\"ひとことで いうと、しらべかた", "\"つまり、しらべかた"],
  [36, 1079, "たくさん まなんだよ！ ひとことで いうと、", "たくさん まなんだよ！ つまり、"],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */const S = (n) => `teacher.segments.${n}.subtitleJa`;
const J = S;
const C = (n) => `conversation.lines.${n}.ja`;

export const OPS = [
  [28, "teacher.segments.6.subtitleJa", "Happy birthday! は「おめでとう」。", "Happy birthday! は「おたんじょうび おめでとう」。"],
  [117, "teacher.segments.18.subtitleJa", "さいごに「これが わたしの たからもの。」", "さいごに「これは わたしの たからもの。かいがらだよ。ピンクなの。」"],
  [143, "teacher.segments.6.subtitleJa", "「これが わたしの ふでばこ。サボテンなの！」「かわいい！", "リコちゃん「これが わたしの ふでばこ。サボテンなの！」 キコちゃん「かわいい！"],
  [143, "teacher.segments.6.subtitleJa", "「えんぴつと けしゴム。」キコちゃんが", " リコちゃん「えんぴつと けしゴム。」 リコちゃんの ふでばこは サボテン！ キコちゃんが"],
  [143, "teacher.segments.7.subtitleJa", "「これが ぼくの ふでばこ。むし！ カブトムシ！」ビリモは「", "ハルくん「これが ぼくの ふでばこ。むし！ カブトムシ！」 ハルくんの ふでばこは カブトムシ！ ビリモは「"],
  [460, "teacher.segments.20.subtitleJa", "「かわに いったよ。」「さかなを つったよ。」", "「かわに いったよ。さかなを つったよ。」"],
  // L768: today's-sentence endings worded unlike school/s14/s16
  [768, "teacher.segments.8.subtitleJa", "たとえば「あなたの ケーキは たべて ないよ。」「じゃあ、だれの ケーキを たべたの？ ― じぶんの ケーキを たべたよ！」", "たとえば「あなたの ケーキは たべて いないよ。」「じゃあ だれの ケーキを たべたの？ ― じぶんの ケーキを たべたんだ！」"],
  [768, "teacher.segments.20.subtitleJa", "きょうの 文「あなたの ケーキは たべて ないよ。」「どの ことばが だいじ？ ― YOUR が だいじ。」「じゃあ、だれの ケーキを たべたの？ ― じぶんの ケーキを たべたよ！」", "きょうの 文「あなたの ケーキは たべて いないよ。」「どの ことばが だいじ？ ― YOUR が だいじだよ。」「じゃあ だれの ケーキを たべたの？ ― じぶんの ケーキを たべたんだ！」"],
  // L784 s6: Birimo's board line read at the end has no Japanese / speaker
  [784, "teacher.segments.6.subtitleJa", "ハルくん「きのうから。せきが でて、のども いたいです。」", "ハルくん「きのうから。せきが でて、のども いたいです。」 ビリモ「ぼくが ファーン先生の やくね！ こんにちは、ハル。いつから ねつが あるの？」"],
  // L846: Q ― A split over two 「」; wrap ending worded unlike the lesson
  [846, "teacher.segments.15.subtitleJa", "「わたしに さんせい？」「うん、さんせい。」", "「わたしに さんせい？ ― うん、さんせい。」"],
  [846, "teacher.segments.20.subtitleJa", "きょうの 文「あなたに さんせい。本を よむのは たのしいね。」「わたしに さんせい？ ― うん、さんせい。」「わたしも！ うみの おはなしが 大すき。」", "きょうの 文「あなたに さんせい。ほんを よむのは たのしいよね。」「わたしに さんせい？ ― うん、さんせい。」「わたしも！ うみの おはなしが だいすき。」"],
  // L877 s20: today's sentence worded unlike school/s14/s15
  [877, "teacher.segments.20.subtitleJa", "きょうの 文「おいしゃさんは びょうきの 人を たすける 人。」「しょうぼうしは 火を けす 人。」", "きょうの 文「おいしゃさんは びょうきの ひとを たすける ひとです。」「しょうぼうしは 火を けす ひとです。」"],
  // L969 s20: today's sentence drops いえの
  [969, "teacher.segments.20.subtitleJa", "「ほうそうは 中に いてって いってた。」", "「ほうそうは いえの なかに いてって いってたよ。」"],
  // L1057: Kiko's line called きょうの 文; today's sentence worded unlike school/s14
  [1057, "teacher.segments.7.subtitleJa", " きょうの 文「いいたい ことは わかるけど、", " キコちゃん「いいたい ことは わかるけど、"],
  [1057, "teacher.segments.16.subtitleJa", "きょうの 文「本や ウェブサイトや インタビューが つかえる。」", "きょうの 文「本や ウェブサイトや インタビューを つかえるよ。」"],
  [1057, "teacher.segments.19.subtitleJa", "きょうの 文「本、ウェブサイト、インタビューを つかえる。」「イカの 本は どこに ある？ ― サンゴ図書館に 行って みて。オズウィンさんが 手つだって くれるよ。」「けんきゅうの ために インタビュー しても いいですか？ ― もちろん！ なにが ききたい？」", "きょうの 文「本や ウェブサイトや インタビューを つかえるよ。」「イカの 本は どこで 見つかる？ ― サンゴ図書館に いって ごらん。オズウィンさんが てつだって くれるよ。」「けんきゅうの ために インタビュー しても いいですか？ ― もちろん！ なにが しりたい？」"],
  // L1079: In short = つまり, helped = たすけて, door line like s16
  [1079, "teacher.segments.1.subtitleJa", "きょうの 文「かんたんに いうと、しらべて、まとめて、発表する ことを 学んだ。」「いちばん すきな ばしょは？ ― サンゴ図書館。オズウィンさんが 手つだって くれたから。」", "きょうの 文「つまり、調べて、まとめて、発表する 方法を 学んだんだ。」「いちばん すきな 場所は どこだった？ ― サンゴ図書館。オズウィンさんが たすけて くれたから。」"],
  [1079, "teacher.segments.17.subtitleJa", "たとえば「いちばん すきな ばしょは？ ― サンゴ図書館。オズウィンさんが 手つだって くれたから。」", "たとえば「いちばん すきな 場所は どこだった？ ― サンゴ図書館。オズウィンさんが たすけて くれたから。」"],
  [1079, "teacher.segments.19.subtitleJa", "きょうの 文「かんたんに いうと、しらべて、まとめて、発表する ことを 学んだ。」", "きょうの 文「つまり、調べて、まとめて、発表する 方法を 学んだんだ。」"],
  [1079, "teacher.segments.20.subtitleJa", "きょうの 文「かんたんに いうと、しらべて、まとめて、発表する ことを 学んだ。」「いちばん すきな ばしょは？ ― サンゴ図書館。オズウィンさんが 手つだって くれたから。」「この 古い とびらを 見て！ ― かぎが かかって いる。どこに つながって いるの？」", "きょうの 文「つまり、調べて、まとめて、発表する 方法を 学んだんだ。」「いちばん すきな 場所は どこだった？ ― サンゴ図書館。オズウィンさんが たすけて くれたから。」「この 古い とびらを 見て！ ― かぎが かかってる。どこへ つづいて いるんだろう？」"],
  // L1096: place/problem sentences worded unlike school/s15/s16 (かのじょ, ぶたい)
  [1096, "teacher.segments.1.subtitleJa", "「きみの お話の ぶたいは どこ？ ― 雲の 上の 村だよ。」「かのじょの 問題は？ ― ふしぎな 風が かのじょを 家から とおくへ はこんで しまう。」", "「あなたの 物語は どこで おこるの？ ― 雲の 上の むらで おこるよ。」「その子の 問題は なに？ ― ふしぎな 風が その子を 家から 遠くへ はこんで しまうの。」"],
  [1096, "teacher.segments.20.subtitleJa", "「きみの お話の ぶたいは どこ？ ― 雲の 上の 村だよ。」「かのじょの 問題は？ ― ふしぎな 風が かのじょを 家から とおくへ はこんで しまう。」", "「あなたの 物語は どこで おこるの？ ― 雲の 上の むらで おこるよ。」「その子の 問題は なに？ ― ふしぎな 風が その子を 家から 遠くへ はこんで しまうの。」"],
  // L1099: today's sentences worded unlike s14/s15; Birimo line without speaker
  [1099, "teacher.segments.1.subtitleJa", "「主人公は どう かわる？ ― よく きく ことを 学ぶ。」「おわりで 問題は かいけつ する？ ― うん。アリアは 家に かえって、あたらしい 友だちが できる。」", "「主人公は どう かわるの？ ― よく きく ことを 学ぶの。」「おわりで 問題は かいけつ するの？ ― うん。アリアは 家に かえって、あたらしい 友だちも できるの。」"],
  [1099, "teacher.segments.19.subtitleJa", "「主人公は どう かわる？ ― よく きく ことを 学ぶ。」「おわりで 問題は かいけつ する？ ― うん。アリアは 家に かえって、あたらしい 友だちが できる。」", "「主人公は どう かわるの？ ― よく きく ことを 学ぶの。」「おわりで 問題は かいけつ するの？ ― うん。アリアは 家に かえって、あたらしい 友だちも できるの。」"],
  [1099, "teacher.segments.8.subtitleJa", " 「ぼくの おわりかたが いちばん しあわせだと 思う。」", " ビリモ「ぼくの おわりかたが いちばん しあわせだと 思う。」"],
  // L1175: character lines read at the end with no speaker names
  [1175, "teacher.segments.7.subtitleJa", " 「いつも 何年目だったか まざっちゃう。」", " キコちゃん「いつも 何年目だったか まざっちゃう。」"],
  [1175, "teacher.segments.8.subtitleJa", " 「まって、あれは なに？」「すごく まぶしい！」「この まま すすもう！」", " ハルくん「まって、あれは なに？」 リコちゃん「すごく まぶしい！」 ビリモ「どんどん いこう！」"],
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
