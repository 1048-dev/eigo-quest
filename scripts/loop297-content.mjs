// ループ 297: 25 かいめの ランダム QA（24 レッスン）の なおし（声 0・字幕だけ）
//  - L48／L60／L141 Your turn: エマの れいに やくを つける・L407／L505／L789／L1125: こえの 文の やくが ない → たす
//  - L60／L233／L237／L242／L266／L362／L404／L437／L536／L575／L587／L884／L1134: ことばを レッスンの ほかと おなじに
//  - 会話: L241 カード の なまえ・L242 いちばん すきな・L575 ちょうちん
// node scripts/loop297-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  [9, 241, "きみの じこしょうかいカード、すごく いいね！", "きみの「これが わたし」カード、すごく いいね！"],
  [9, 242, "わたしの すきな たべものは カレー。", "わたしの いちばん すきな たべものは カレー。"],
  // L575 role-play: lanterns = ちょうちん everywhere else in the lesson and this block (T6)
  [20, 575, "ゆうがた！ ランタンが きれい だね！", "ゆうがた！ ちょうちんが きれい だね！"],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */
const S = (n) => `teacher.segments.${n}.subtitleJa`;
export const OPS = [
  // missing gloss of the teacher's spoken example in "Your turn"
  [48, S(15), "で ばしょを いって みよう。", "で ばしょを いって みよう。 たとえば ねこが まどの そばに いたら「まどの そばに いるよ。」"],
  [60, S(15), "つなげて いってみよう。", "つなげて いってみよう。 たとえば「ふゆが すき。たこが ほしい。」"],
  [141, S(17), "と きいてみよう。", "と きいてみよう。 たとえば「じょうぎ もってる？」"],
  // word differs from the rest of the same lesson
  [60, S(16), "「アイスが ほしい」", "「アイスクリームが ほしい」"],
  [233, S(1), "「まちに プールが ほしい。」", "「わたしたちの まちに プールが ほしい。」"],
  [233, S(20), "「まちに プールが ほしい。」", "「わたしたちの まちに プールが ほしい。」"],
  [237, S(8), "ぎんこうの となりだよ。」", "ぎんこうの となり。」"],
  [237, S(20), "「ひだりに みえるよ。」", "「ひだりがわに みえます。」"],
  [242, S(7), "わたしの すきな いろは みどり。", "わたしの いちばん すきな いろは みどり。"],
  [242, "conversation.lines.2.ja", "わたしの すきな いろは みどり。", "わたしの いちばん すきな いろは みどり。"],
  [266, S(8), "「わたしの なつやすみの ことを はなすね。」「まず、うみに いった。」", "「わたしの なつやすみに ついて はなします。」「まず、うみへ いきました。」"],
  [266, S(20), "「わたしの なつの はなしを するね。」「まず、うみに いった。」「すてきな なつ だった。」", "「わたしの なつやすみに ついて はなします。」「まず、うみへ いきました。」「すばらしい なつでした。」"],
  [362, S(20), "「ふねは 7じに でるよ。」「せんちょうさんが てを ふってくれる。」", "「ふねは 7じに しゅっぱつします。」「せんちょうさんが わたしたちに てを ふります。」「みんな のって！」"],
  // L404 s8 (loop265 owns) / s20 (loop266 owns): wording differs from s14-s16 for the same sentences
  [404, S(8), "たとえば「いい におい！」「あまい あじ。」「おいしそう。」", "たとえば「いい においが する！ あまい あじが する。」「おいしそうに みえます。」"],
  [404, S(20), "きょうの 文「しょっぱい？」「ううん、しょっぱくないよ。」", "きょうの 文「しょっぱいですか？ ― いいえ。」"],
  // L407 s8 (loop265) / s20 (loop266): s20 misses the 3rd appended sentence "Yes, please. Just a little."
  [407, S(8), "たとえば「デザートは いかが？」「おなかが いっぱいです。」", "たとえば「デザートは いかがですか？」「いいえ、けっこうです。おなかが いっぱいです。」"],
  [407, S(20), "きょうの 文「デザートは いかが？」「いいえ、けっこうです。」「おなか いっぱい。」", "きょうの 文「デザートは いかがですか？」「いいえ、けっこうです。おなかが いっぱいです。」「はい、おねがいします。すこしだけ。」"],
  // L437 s8 (loop265): differs from s14-s16
  [437, S(8), "たとえば「ひだりでは、おんなの こが ふたり おどっているよ。」「まんなかには 大きな 木が あるよ。」「みぎでは、ひとたちが おひるごはんを たべているよ。」", "たとえば「ひだりでは、ふたりの おんなのこが おどっています。」「まんなかには、大きな 木が あります。」「みぎでは、みんなが おひるを たべています。」"],
  // L505 s19 (loop265): differs from s15; s20 (loop266): appended "Any questions?" has no gloss
  [505, S(19), "たとえば「ほしが きれいだから、ほしの べんきょうを する つもりです。」", "たとえば「ほしを けんきゅう します。ほしは きれいだから。」"],
  [505, S(20), "さいごに「きいてくれて ありがとう。」", "さいごに「きいて くれて ありがとう。」「しつもんは ありますか？」"],
  // L536 s1 (loop267): differs from s15
  [536, S(1), "たとえば「いっしょに さけぼうよ。 ― いいね！」", "たとえば「みんなで いっしょに さけぶのは どう？ ― いいね！」"],
  // L575 s1 (loop269) / s20 (loop266): differ from s14-s16
  [575, S(1), "きょうの 文「おまちして います！」", "きょうの 文「そこで あえるのを たのしみに しています！」"],
  [575, S(20), "きょうの 文「どようびの おまつりに きてね。」「5じに はじまるよ。」「まってるね！」", "きょうの 文「土曜日の わたしたちの おまつりに きてください。」「5じに はじまります。」「そこで あえるのを たのしみに しています！」"],
  // L587 s20 (loop266): differs from s14
  [587, S(20), "きょうの 文「いしょうを つくらないと いけない。」", "きょうの 文「いしょうを つくらなきゃ。」"],
  // L789 s20 (loop269): appended "How much screen time do you have?" has no gloss
  [789, S(20), "さいごに「1じかん たったら、", "さいごに「がめんを みる じかんは どのくらい？」「1じかん たったら、"],
  // L884 s15 (loop246): ねこ vs ネコ everywhere else; s18 (loop264): differs from s16
  [884, S(15), "ねこに ついて", "ネコに ついて"],
  [884, S(18), "たとえば「うまく いかなかったので、デザインを かえました。」", "たとえば「うまく いかなかったので、せっけいを かえたんだ。」"],
  // L1125 s16 (loop264): appended voice = all four steps; subtitle quotes two, in other words
  [1125, S(16), "きょうの 文「気もちを いおう。」「かいけつの ほうほうを 見つけよう。」", "きょうの 文「おちついて。きいて。気持ちを つたえて。かいけつほうを 見つけよう。」"],
  // L1134 s7/s15/s16: headline title unmarked / Q-A split differs from s1 and s20
  [1134, S(7), "「じゃあ 子ヒツジから でんせつへ は どう？」", "「じゃあ『子ヒツジから でんせつへ』は どう？」"],
  [1134, S(15), "「どの ことばを 引用 しようか？」「しけんの ときの ことばに しよう。」", "「どの ことばを 引用 しようか？ ― しけんの ときの ことばに しよう。」"],
  [1134, S(16), "「どんな 見出しが いい？」「子ヒツジから でんせつへ は どう？」", "「どんな 見出しが いい？ ― 『子ヒツジから でんせつへ』は どう？」"],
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
