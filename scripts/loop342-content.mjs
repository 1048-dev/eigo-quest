// ループ 342: 2 しゅうめ ランダム QA（22 レッスン）の なおし（声 0・字幕 ＋ ロールプレイ 日本語）
//  - 字幕を レッスンの ことばに（L41／L150／L219／L393／L532／L572／L610／L657／L696／L705／L917／L1023／L1103）・よむ 英語の 日本語・はなす 人の なまえ（L1103）
//  - ロールプレイ 日本語を レッスンの ことばに（L34／L38／L219／L393／L610／L673／L705／L811／L1023／L1103）
// node scripts/loop342-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  // L34: partner asks "What animal do you like?" as どんな; lesson (school, s1, s12, CONV) says どの どうぶつが すき？
  [2, 34, "どんな どうぶつが すき？", "どの どうぶつが すき？"],
  // L38: lesson (school, s6, s13, s14, CONV) writes ひとつ？ ふたつ？ / ふたつ ください; role-play block uses 1つ／2つ — fix the whole block
  [2, 38, "\"1つ？ 2つ？\"", "\"ひとつ？ ふたつ？\""],
  [2, 38, "\"2つ ください。\"", "\"ふたつ ください。\""],
  [2, 38, "\"2つ！ わあ、おおきい！\"", "\"ふたつ！ わあ、おおきい！\""],
  [2, 38, "\"1つ ください。\"", "\"ひとつ ください。\""],
  [2, 38, "\"はい！ 1つね！\"", "\"はい！ ひとつね！\""],
  // L219: That's all, thank you. = いじょうです、ありがとう in the lesson and the rest of this block; partner line says それで ぜんぶです
  [8, 219, "それで ぜんぶです、ありがとう！", "いじょうです、ありがとう！"],
  // L393: partner "Can I have some bread, please?" glossed パンを ください。; lesson/options say パンを もらえますか？
  [14, 393, "ぼく、おなかが すいた。パンを ください。", "ぼく、おなかが すいた。パンを もらえますか？"],
  // L610: key question worded そっちは いま なんじ？ everywhere else in the lesson
  [21, 610, "うん、はっきり きこえるよ！ そっちは なんじ？", "うん、はっきり きこえるよ！ そっちは いま なんじ？"],
  [21, 610, "うん！ やあ！ そっちは なんじ？", "うん！ やあ！ そっちは いま なんじ？"],
  [21, 610, "\"そっちは なんじ？\"", "\"そっちは いま なんじ？\""],
  // L673: What happens if ～? = まぜたら どう なる？ in school/subtitles/CONV
  [23, 673, "あおと きいろを まぜると どう なる？", "あおと きいろを まぜたら どう なる？"],
  [23, 673, "あかと きいろを まぜると どう なる？", "あかと きいろを まぜたら どう なる？"],
  [23, 673, "あかと あおを まぜると どう なる？", "あかと あおを まぜたら どう なる？"],
  // L705: core sentence = しんぱい しないで。てつだうよ。
  [24, 705, "しんぱい しないで。わたしが てつだうよ。", "しんぱい しないで。てつだうよ。"],
  // L811: crane = ツル (tpr, s12, s13)
  [28, 811, "しろい つるの イリス", "しろい ツルの イリス"],
  // L1023: key sentence + I partly agree worded as in the lesson; relax = リラックス (whole block)
  [35, 1023, "のんびり する じかんが ひつよう だから、やすみじかんを ながく するべきだと おもう。", "やすみじかんを もっと ながく するべきだと おもう。だって リラックス する じかんが ひつよう だから。"],
  [35, 1023, "のんびり する じかん！ それは さんせい。", "リラックス する じかん！ それは さんせい。"],
  [35, 1023, "どくしょは のんびり するのに", "どくしょは リラックス するのに"],
  [35, 1023, "どうして のんびり するのが", "どうして リラックス するのが"],
  [35, 1023, "ぶぶんてきには さんせい。でも、それだと がっこうが おわるのが おそく なるよ。\"", "いちぶは さんせい。でも そう すると がっこうが おわるのが おそく なるよ。\""],
  [35, 1023, "ぶぶんてきには さんせい。でも、それだと がっこうが おわるのが おそく なるよ。それは", "いちぶは さんせい。でも そう すると がっこうが おわるのが おそく なるよ。それは"],
  // L1103: dragon = りゅう, cat = ネコ in the whole lesson; key sentence = 大すきだったよ
  [37, 1103, "ちいさな ドラゴンが おしろじゅうに", "ちいさな りゅうが おしろじゅうに"],
  [37, 1103, "ドラゴンが くしゃみを した ところが だいすき。", "りゅうが くしゃみを した ところが だいすきだったよ。"],
  [37, 1103, "ねこまで ピンクに", "ネコまで ピンクに"],
  [37, 1103, "\"ねこが ピンクに なった ところ！\"", "\"ネコが ピンクに なった ところ！\""],
  [37, 1103, "ねこが ピンクに なった ところ！ いちばん", "ネコが ピンクに なった ところ！ いちばん"],
  [37, 1103, "ねこが すごく びっくり", "ネコが すごく びっくり"],
  [37, 1103, "ねこは ふつう", "ネコは ふつう"],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */const S = (n) => `teacher.segments.${n}.subtitleJa`;
const J = S;
const C = (n) => `conversation.lines.${n}.ja`;

export const OPS = [
  // L150 s21: wrap ending says 「ペン もってる？ ― うん、もってるよ。」 but s17 / school say 「ペン もってる？ ― うん。」 (owner: loop267 L52)
  [150, S(21), "「ペン もってる？ ― うん、もってるよ。」", "「ペン もってる？ ― うん。」"],
  // L219 s20: 1,000えん vs 1000えん everywhere else in the lesson (s15, school, CONV) (owner: loop266 L91)
  [219, S(20), "「ごうけいで 1,000えんです。」", "「ごうけいで 1000えんです。」"],
  // L532 s18: voice appends the board "Which is taller, the tower or the tree? ― The tower is." with no Japanese
  [532, S(18), "すばらしい たんけんか！", "すばらしい たんけんか！ 「とうと 木、どっちが たかい？ ― とうだよ。」"],
  // L572 s20: voice appends "Would you like to come to the festival? Yes, I'd love to!" but subtitle quotes only the question
  [572, S(20), "さいごに「おまつりに きませんか？」", "さいごに「おまつりに きませんか？」「うん、ぜひ いきたい！」"],
  // L572 s1: voice appends board "Sure!" with no Japanese
  [572, S(1), "Yes, I'd love to!（ぜひ いきたい！）", "Yes, I'd love to!（ぜひ いきたい！） Sure!（もちろん！）"],
  // L393 s1: goal lines read aloud with no Japanese
  [393, S(1), "Can I have some bread? なにかを", "Can I have some bread?（パンを もらえますか？） なにかを"],
  [393, S(1), "「Sure. Here you go.」と いうよ。", "「Sure. Here you go.」（いいですよ。はい、どうぞ。）と いうよ。"],
  // L393 s8: "I'd like two rolls, please." read aloud with no Japanese (and a full-width 。 glued to the English)
  [393, S(8), "I'd like two rolls, please。", "I'd like two rolls, please.（ロールパンを ふたつ ください）。"],
  // L532 s16: Your-turn example "Which is bigger, a cat or a dog?" has no Japanese
  [532, S(16), "Which is bigger, a cat or a dog? じぶんで", "Which is bigger, a cat or a dog?（ねこと いぬ、どっちが おおきい？） じぶんで"],
  // L41 s15: Your-turn example "A bee! Can it fly?" has no Japanese
  [41, S(15), "と きいて みよう。", "と きいて みよう。たとえば「ハチ！ それは とべる？」"],
  // L610: "Really?" board item is read at the end of s17/s20 but never glossed
  [610, S(17), "It's… here.", "It's… here. Really?（ほんと？）"],
  [610, S(20), "してね！ ばいばい！", "してね！ ばいばい！ きょうの 文「ほんと？」"],
  // L657: wrap voice ends with two board sentences the subtitle never quotes; s19 家 vs いえ (s18)
  [657, S(20), "してね！ バイバイ！", "してね！ バイバイ！ きょうの 文「わたしの おわりかたでは、ドラゴンは いえに とんで かえるよ。」「たぶん おかあさんが まって いるんだ。」"],
  [657, S(19), "きょじんが 家まで", "きょじんが いえまで"],
  // L696: today's sentences are half-translated and in kanji unlike the rest of the lesson
  [696, S(20), "きょうの 文「2年 まえに 見たよ。」「見て みたい！」", "きょうの 文「うん、あるよ。2ねん まえに みたの。」「ううん、ないよ。みて みたい！」"],
  [696, S(1), "たとえば「2ねん まえに みたよ。」", "たとえば「2ねん まえに みたの。」"],
  // L705: board sentence read at the end of s8 has no Japanese
  [705, S(8), "かかりの ひとを さがそう。", "かかりの ひとを さがそう。 きょうの 文「いっしょに えきいんさんに きこう。」"],
  // L917: place name differs from school/CONV/role-play/tpr of the world (ときの げきじょう)
  [917, S(0), "タイム・シアターの チケット", "ときの げきじょうの チケット"],
  // L1023: today's sentences worded unlike school/s1/s14-s16; one board item split over two 「」; s19 board line not glossed
  [1023, S(1), "「たとえば、外で あそんだり 友だちと 話したり できる。」", "「たとえば、そとで あそんだり 友だちと 話したり できるよ。」"],
  [1023, S(19), "おそく なる。わかったかな？", "おそく なる。わかったかな？ キコちゃん「いちぶは さんせい。でも そう すると 学校が おわるのが おそく なるよ。」"],
  [1023, S(20), "きょうの 文「リラックスする 時間が ひつようだから、休み時間を ながく する べきだと 思う。」「たとえば、そとで あそんだり 友だちと 話したり できる。」「いちぶは さんせい。」「でも、学校が おわるのが おそく なるよ。」", "きょうの 文「休み時間を もっと ながく する べきだと 思う。だって リラックス する 時間が ひつようだから。」「たとえば、そとで あそんだり 友だちと 話したり できるよ。」「いちぶは さんせい。でも そう すると 学校が おわるのが おそく なるよ。」"],
  // L1103: characters' lines labelled きょうの 文; one board item split over two 「」; Haru's line shortened
  [1103, S(6), "ハルくん「りゅうが くしゃみを した ところが 大すき。", "ハルくん「りゅうが くしゃみを した ところが 大すきだったよ。"],
  [1103, S(7), "きょうの 文「キラキラが おちる ところで、ヒューッ！ みたいな 音の ことばを いれても いいかも。」「やって みるよ。」", "リコちゃん「わたしも！ キラキラが おちる ところで、ヒューッ！ みたいな 音の ことばを いれても いいかも。」 ビリモ「やって みるよ。」"],
  [1103, S(8), "たとえば「みんな、よく できたね。」「まず やさしい ことば、", "たとえば「みんな、よく できたね。まず やさしい ことば、"],
  [1103, S(17), "大すきだったよ。」「お城の", "大すきだったよ。お城の"],
  [1103, S(20), "大すきだったよ。」「お城の", "大すきだったよ。お城の"],
  [1103, S(20), "「ありがとう！ いい アイデアだね。」「やって みるよ。」", "「ありがとう！ いい アイデアだね。やって みるよ。」"],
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
