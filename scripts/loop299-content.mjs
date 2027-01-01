// ループ 299: 27 かいめの ランダム QA（24 レッスン）の なおし（声 0・字幕だけ）
//  - L62 I'm Kiko. How about you? の やく・L155 s6 Find signs and letters. の やく・L705 s20／L748 s8 こえの 文の やく
//  - L208／L211／L238／L250／L358／L440／L593／L623／L650／L715／L748／L775／L962／L1071／L1186: ことばを レッスンの ほかと おなじに
// node scripts/loop299-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [


];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */
const S = (n) => `teacher.segments.${n}.subtitleJa`;
export const OPS = [
  // L62: the appended board line is "I'm Kiko. How about you?" = 「キコだよ。あなたは？」 everywhere else in the lesson
  [62, S(7), "たとえば「わたしは キコ。」", "たとえば「キコだよ。あなたは？」"],
  [62, S(16), "たとえば「キコです。」", "たとえば「キコだよ。あなたは？」"],
  [62, S(19), "「なまえは なに？」「わたしは キコ。」", "「なまえは なに？」「キコだよ。あなたは？」"],
  // L211: "Excuse me. I'm lost." = 「すみません。みちに まよいました。」, "It's over there." = 「あそこだよ。」 in the rest of the lesson
  [211, S(8), "たとえば「すみません。まいごに なっちゃった。」", "たとえば「すみません。みちに まよいました。」"],
  [211, S(20), "きょうの ぶん「まいごに なっちゃった。」「あっちだよ。」", "きょうの ぶん「すみません。みちに まよいました。」「あそこだよ。」"],
  // L208: date written 10か (everywhere else とおか); vet = じゅうい; one board item = one 「」
  [208, S(8), "たとえば「かのじょは じゅういさん。」「どうぶつを たすけられる。」「かのじょの たんじょうびは 10がつ 10か。」", "たとえば「かのじょは じゅうい。どうぶつを たすけられる。」「かのじょの たんじょうびは 10がつ とおか。」"],
  [208, S(20), "「かのじょは じゅういさん。」「どうぶつを たすけられる。」「たんじょうびは 10がつ とおか。」", "「かのじょは じゅうい。どうぶつを たすけられる。」「かのじょの たんじょうびは 10がつ とおか。」"],
  // L238: today's sentences worded differently from school / s14-s16
  [238, S(20), "「にほんには ラーメンが あるよ。おいしいよ。」「おにぎりを 2こ ください。」「いくら？ ― 400えんです。」", "「にほんには ラーメンが あります。おいしいです。」「おにぎりを 2つ おねがいします。」「いくら？ ― 400えん。」"],
  // L250: today's sentences worded differently from school / s14-s15
  [250, S(8), "たとえば「オーストラリアでは、せいとは がっこうで ぼうしを かぶる。」「にほんでは、じぶんたちで きょうしつを そうじ する。」", "たとえば「オーストラリアでは がっこうで ぼうしを かぶります。」「にほんでは じぶんたちで きょうしつを そうじします。」"],
  [250, S(20), "「にほんでは きょうしつを そうじ する。」「オーストラリアでは がっこうで ぼうしを かぶる。」", "「にほんでは じぶんたちで きょうしつを そうじします。」「オーストラリアでは がっこうで ぼうしを かぶります。」"],
  // L358: today's sentence vs school / s15
  [358, S(20), "きょうの ぶん「ほしまつりに いったよ。」", "きょうの ぶん「ほしまつりに いきました。」"],
  // L155: Emma's spoken "Find signs and letters." has no Japanese
  [155, S(6), "エマせんせい「かんばん たんけん スタート！」", "エマせんせい「かんばん たんけん スタート！ かんばんと もじを さがしてね。」"],
  // L440: wrap today's sentences use other (casual) words than s14-s16, and split 3 board items into 5 quotes (older: loop266)
  [440, S(20), "「わたしの えを みてね。」「えの なかでは、あめが ふっているよ。」「ひとが はしっているよ。」「おんなのこが かさを もっているよ。」「やさしい こだと おもう。」", "「わたしの えを みてみましょう。」「えの なかでは、あめが ふっています。人たちが はしっています。」「おんなのこが かさを もっています。やさしいんだと おもいます。」"],
  // L440 s8: appended board "A girl is holding an umbrella. I think she's kind." — subtitle glossed only the first half (older: loop269)
  [440, S(8), "たとえば「女の子が かさを もって いる。」", "たとえば「おんなのこが かさを もっています。やさしいんだと おもいます。」"],
  // L440 s19: "It's A! I think she's kind." — the spoken sentence has no Japanese
  [440, S(19), "こたえは A！ I think で", "こたえは A！「やさしいんだと おもいます。」 I think で"],
  // L593 s20: "I think I will be taller next year." = らいねんは もっと せが たかく なると おもう。(s15, school) (older: loop266)
  [593, S(20), "「らいねんは せが のびると おもう。」「らいねん なにを する つもり？」", "「らいねんは もっと せが たかく なると おもう。」「らいねんは なにを する つもり？」"],
  // L623 s1: appended all 3 board items; subtitle words differ from s14-s16 and "Love, Kiko" is missing (older: loop269)
  [623, S(1), "きょうの 文「では また。リコより。」「また あとでね。」", "きょうの 文「また すぐ あおうね。リコより。」「げんきでね。また はなそうね。」「だいすきな キコより。」"],
  // L623 s8: appended "See you soon. Love, Kiko." (older: loop265)
  [623, S(8), "たとえば「また すぐにね。」", "たとえば「また すぐ あおうね。」「だいすきな キコより。」"],
  // L623 s20: appended all 3 board items; wording differs from s14-s16 (older: loop266)
  [623, S(20), "「また すぐにね。」「Best wishes、リコより。」「また あとで はなそうね。」", "「また すぐ あおうね。リコより。」「げんきでね。また はなそうね。」「だいすきな キコより。」"],
  // L650 s1: today's sentence = ともだちが できたから、きもちが かわったんだ。(s15, s19, school) (older: loop269)
  [650, S(1), "「ともだちを みつけたから、かのじょの きもちは かわった。」", "「ともだちが できたから、きもちが かわったんだ。」"],
  // L705 s20: appended "Are you OK? You look worried. Let's ask the station staff together." (older: loop269)
  [705, S(20), "さいごに「しんぱいそうな かおだね。」", "さいごに「だいじょうぶ？ こまって いる みたいだね。」「いっしょに えきいんさんに きこう。」"],
  // L715 s20: train = れっしゃ, market = マーケット everywhere else (s1, s14-s16, school) (older: loop266)
  [715, S(20), "「まず、でんしゃに のります。」「20ぷん かかります。」「つぎに、こおりの きゅうでんへ 行きます。」「さいごに、いちばで ひるごはんを たべます。」", "「まず れっしゃに のります。20ぷん かかります。」「つぎに こおりの きゅうでんに いきます。」「さいごに マーケットで おひるを たべます。」"],
  // L748 s8: appended "A beginning, a clue and an answer. That's a great mystery, Riko." — first half missing (older: loop269)
  [748, S(8), "さいごに「すてきな なぞの おはなしだね、リコ。」", "さいごに「はじまり、てがかり、こたえ。すてきな ミステリーね、リコ。」"],
  // L748 s20: storeroom = そうこ (vocab, s5, s16); wording as s14-s16 (older: loop266)
  [748, S(20), "「ある 夜、はくぶつかんの えが きえた。」「つぎの 朝、けいびいんが てがかりを 見つけた。」「さいごに、えは ものおきに あった。」", "「ある よる、はくぶつかんの え が きえました。」「つぎの あさ、けいびいんさんが てがかりを みつけました。」「さいごに、え は そうこに ありました。」"],
  // L775 s14: question and answer split over two 「」 (board "Q ― A")
  [775, S(14), "「きみの うた、きれい だった。」「ありがとう！ きみも すてき だったよ。」", "「きみの うた、きれい だった。 ― ありがとう！ きみも すてき だったよ。」"],
  // L775 s18: "You were great, too." = きみも すてき だったよ (s6, s14, school) (older: loop183)
  [775, S(18), "「ありがとう！ あなたも すごかったよ。」", "「ありがとう！ きみも すてき だったよ。」"],
  // L775 s19: dark scene = くらやみの ばめん (s1, s5, s15); きみ as in s14 (older: loop267)
  [775, S(19), "「あなたの うた、きれいだった。 ― ありがとう！ あなたも すてきだったよ。」「いちばん すきな ところは くらい ばめん。」", "「きみの うた、きれい だった。 ― ありがとう！ きみも すてき だったよ。」「いちばん すきな ところは くらやみの ばめん。」"],
  // L962 s20: wording as s14/s15 (older: loop267)
  [962, S(20), "「ちきゅうは いくつもの そうで できて いる。」「いちばん うすい そうは？ ― ちかく。りんごの かわみたいな もの。」", "「ちきゅうは いくつかの そうで できて いるんだ。」「いちばん うすい そうは どれ？ ― 『ちかく』だよ。りんごの かわみたいなんだ。」"],
  // L1071: casual lesson sentence made polite (いい しつもんですね。せつめい します。) and "Does that answer your question?" worded differently from s14/s16 (older: loop267)
  [1071, S(1), "「こたえに なって いるかな？ ― うん、ありがとう！」", "「これで こたえに なってる？ ― うん、ありがとう！」"],
  [1071, S(8), "たとえば「いい しつもんですね。せつめい します。」「こたえに なって いるかな？ ― うん、ありがとう！」", "たとえば「いい しつもんだね。せつめい させて。」「これで こたえに なってる？ ― うん、ありがとう！」"],
  [1071, S(20), "きょうの 文「いい しつもんですね。せつめい します。」「こたえに なって いるかな？ ― うん、ありがとう！」", "きょうの 文「いい しつもんだね。せつめい させて。」「これで こたえに なってる？ ― うん、ありがとう！」"],
  // L1186 s16: question and answer split over two 「」 (board "Q ― A"; loop 298 L1162 s8 style)
  [1186, S(16), "「いつか なにを したい？」「イルカと およぎたい。」", "「いつか なにを したい？ ― イルカと およぎたいな。」"],
  // L1186 s17: same split
  [1186, S(17), "「どうして？」「ほかの 国の ぶんかを しりたいから。」", "「どうして？ ― ほかの 国の ぶんかを しりたいから。」"],
  // L1186 s18: today's sentence = いつか たくさんの 国に いって みたい。(s1, s15, s19, s20) (older: loop264)
  [1186, S(18), "きょうの 文「いつか たくさんの 国に 行きたい。」", "きょうの 文「いつか たくさんの 国に いって みたい。」"],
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
