// ループ 281: 9 かいめの ランダム QA（24 レッスン）の なおし（声 0・字幕だけ）
//  - L38 s15／s18・L45 s5・L372 s1・L444 s8: 声で よむ 文の やくを 字幕に たす
//  - L719／L879／L972／L1044／L1060／L770: きょうの 文を レッスンの ほかと おなじ ことばに
//  - L719 s6: 「きっぷうりば、おぼえてる？」は ハルくんの ことば（きょうの 文 では ない）
// node scripts/loop281-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */
export const OPS = [
  // L38 s15 Your turn: Ms. Emma asks "What do you want?" (Birimo's line) - the subtitle had no Japanese for it
  [38, "teacher.segments.15.subtitleJa", "すきな あじを えらんで、～, please. で たのんでみよう。",
    "ビリモが「なにに する？」と きくよ。すきな あじを えらんで（vanilla かな、melon かな）、～, please. で たのんでみよう。"],
  // L38 s18 wrap: voice ends with board "Strawberry, please. Two, please." - subtitle never quoted them
  [38, "teacher.segments.18.subtitleJa", "アイス たのしんでね！ バイバイ！",
    "アイス たのしんでね！ バイバイ！ きょうの ぶん「いちごを ください。」「ふたつ ください。」"],
  // L45 s5 expressions: voice ends with board "Can it swim? ― Yes, it can." - subtitle never quoted it
  [45, "teacher.segments.5.subtitleJa", "あたりは That's right!（せいかい！）。",
    "あたりは That's right!（せいかい！）。 たとえば「およげる？ ― うん、およげるよ。」"],
  // L372 s1 goal: voice ends with board "Really? Me too!" - subtitle never quoted it
  [372, "teacher.segments.1.subtitleJa", "never は ぜったい しない。",
    "never は ぜったい しない。 さいごに「ほんとう？ わたしも！」"],
  // L719: today's sentences in check/wrap differ from the rest of the lesson (おうちまで / くもの上の てつどうで とおくまで)
  [719, "teacher.segments.19.subtitleJa", "さいごに「いえに かえるのに どのくらい かかる？", "さいごに「おうちまで どのくらい かかる？"],
  [719, "teacher.segments.20.subtitleJa",
    "きょうの 文「くもの うえの てつどうで ながい たびを したね。」「くもの れっしゃに のった ことは ある？ ― うん、あるよ！」「いえに かえるのに どのくらい かかる？ ― 1にち かかるよ。」",
    "きょうの 文「くもの上の てつどうで とおくまで たびを したね。」「くもの れっしゃに のった ことが ある？ ― うん、あるよ！」「おうちまで どのくらい かかる？ ― 1にち かかるよ。」"],
  // L719 s6: "Remember the ticket office?" is Haru's line, not today's sentence
  [719, "teacher.segments.6.subtitleJa", "ハルくん「スター・ステーションまで", "ハルくん「きっぷうりば、おぼえてる？ スター・ステーションまで"],
  [719, "teacher.segments.6.subtitleJa", " きょうの 文「きっぷうりばを おぼえてる？」", ""],
  // L879: That's right! = せいかい！ everywhere else in the lesson
  [879, "teacher.segments.7.subtitleJa", "きょうの 文「そのとおり！」", "きょうの 文「せいかい！」"],
  [879, "teacher.segments.20.subtitleJa",
    "「わたしは よるに はたらいて、みんなを まもる 人。」「けいさつかん ですか？ ― あたり！」",
    "「わたしは よるに はたらいて、みんなを まもる ひとです。」「けいさつかんですか？ ― せいかい！」"],
  // L972 s21: next to the bed = となり (s8, s17, tpr, school, CONV, RP); とめてね like s7/s16/school
  [972, "teacher.segments.21.subtitleJa",
    "「せの 高い かぐは、たおれないように かべに とめよう。」「かいちゅうでんとうは どこ？ ― ベッドの よこだよ。」",
    "「せの たかい かぐは たおれない ように かべに とめてね。」「かいちゅうでんとうは どこ？ ― ベッドの となりだよ。」"],
  // L1044: school / s8 / s16 wording
  [1044, "teacher.segments.1.subtitleJa", "「水のみばは かいだんの 右に あります。」", "「水のみばは かいだんの みぎがわに あります。」"],
  [1044, "teacher.segments.20.subtitleJa",
    "「グラフを 見ると、こんげつ わたしたちの クラスは プラスチックを へらせた ことが わかる。」「120から 40に へった。 ― 大きな ちがいだね！」「水のみばは かいだんの 右に ある。」",
    "「グラフから、わたしたちの クラスが こんげつ プラスチックを へらした ことが わかります。」「120 から 40 に へったよ。 ― 大きな ちがいだね！」「水のみばは かいだんの みぎがわに あります。」"],
  // L1060: s1/s6/s14/s15/s16 wording
  [1060, "teacher.segments.17.subtitleJa",
    "きょうの 文「まず、本を 読もう。それから、かがくしゃに インタビュー しよう。」",
    "きょうの 文「まず、本を よむよ。それから、かがくしゃに インタビュー するよ。」"],
  [1060, "teacher.segments.20.subtitleJa",
    "きょうの 文「まず、本を 読む。つぎに、かがくしゃに インタビュー する。」「その あとは なにを する？ ― さいごに、しりょうを くらべて、わかった ことを つたえる。」「どのくらい かかる？ ― 3しゅうかんくらい。」",
    "きょうの 文「まず、本を よむよ。それから、かがくしゃに インタビュー するよ。」「その あとは なにを するの？ ― さいごに、じょうほうげんを くらべて、わかった ことを はっぴょう するよ。」「どのくらい かかる？ ― だいたい 3しゅうかん かかるよ。」"],
  // L770 s17: It's me, your friend! = ぼくだよ、きみの ともだちだよ！ (s1, s15, s20, school)
  [770, "teacher.segments.17.subtitleJa", "たとえば「わたしだよ、ともだちだよ！」", "たとえば「ぼくだよ、きみの ともだちだよ！」"],
  // L444 s8: appended "I'm getting sleepy. Good night!" had no Japanese; つき like the rest of the lesson
  [444, "teacher.segments.8.subtitleJa",
    "たとえば「月が おかの うえに のぼって くる。」",
    "たとえば「つきが おかの うえに のぼってくる。」「ねむく なってきた。おやすみなさい！」"],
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
