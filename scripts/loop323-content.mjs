// ループ 323: 2 しゅうめ ランダム QA（22 レッスン）の なおし（声 0・字幕 ＋ ロールプレイ 日本語）
//  - L384／L976／L1002: きょうの 文・きまり文を レッスンの ほかと おなじに
//  - L384 s8 声の 英語の 日本語 ぬけ・L340 ううん、すきじゃない・L81 話す 人・L205／L658／L1133 1つの「」に
//  - ロールプレイ 日本語（L384／L812／L831／L976／L1060／L1075／L1125／L1133）
// node scripts/loop323-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  // L384 role-play: Can you speak more slowly, please? = もう すこし ゆっくり はなして くれる？ (s7, CONV, school) — both child options
  [13, 384, `"もっと ゆっくり はなして くれる？", "Sure!`, `"もう すこし ゆっくり はなして くれる？", "Sure!`],
  [13, 384, `"もっと ゆっくり はなして くれる？", "OK! The badger`, `"もう すこし ゆっくり はなして くれる？", "OK! The badger`],
  // L812: "Is it the same or different?" = おなじ？ ちがう？ in the lesson and in T5 of the same block
  [28, 812, "\"おなじ？ それとも ちがう？\", \"Good question!", "\"おなじ？ ちがう？\", \"Good question!"],
  [28, 812, "どっちも いえで くつを ぬぐね。おなじ？ それとも ちがう？", "どっちも いえで くつを ぬぐね。おなじ？ ちがう？"],
  [28, 812, "どの かぞくも ちがう。だから たのしいんだね！", "いえに よって ちがうんだね。だから たのしいんだ！"],
  // L831: "I liked ... the best." = いちばん よかった (school/s1/s7/s17); place list worded like the lesson
  [28, 831, "ゆきの やまが いちばん すきだった！", "ゆきの やまが いちばん よかった！"],
  [28, 831, "ひびきの げきじょうが いちばん すきだった。", "ひびきの げきじょうが いちばん よかった。"],
  [28, 831, "いずみの さとが いちばん すきだった。", "いずみの さとが いちばん よかった。"],
  [28, 831, "〇〇 が いちばん すきだった。", "〇〇 が いちばん よかった。"],
  [28, 831, "とうと、としょかんと、けんきゅうじょと、どうくつに いったよ！", "とう、としょかん、けんきゅうじょ、それに どうくつにも いったよ！"],
  // L976: Get under a desk = つくえの 下に もぐって (whole lesson, tpr, CONV)
  [33, 976, "うん、これは くんれん だよ。つくえの したに はいって、", "うん、これは くんれん だよ。つくえの したに もぐって、"],
  [33, 976, "うん！ つくえの したに はいって、", "うん！ つくえの したに もぐって、"],
  // L1060: about three weeks = だいたい 3しゅうかん; checked carefully = ていねいに たしかめて ある
  [36, 1060, "ちゃんと たしかめて ある から です。", "ていねいに たしかめて ある から です。"],
  [36, 1060, "やく 3しゅうかん かかります。", "だいたい 3しゅうかん かかります。"],
  [36, 1060, "やく 3しゅうかん かかるので、", "だいたい 3しゅうかん かかるので、"],
  [36, 1060, "やく 3しゅうかん かかるよ。", "だいたい 3しゅうかん かかるよ。"],
  [36, 1060, "やく 3しゅうかん だから、", "だいたい 3しゅうかん だから、"],
  // L1075: core "Does anyone have any questions?" = しつもんが ある 人は いますか？; "time for one more question" = しつもんの じかん
  [36, 1075, "ルミ、ありがとう！ なにか しつもんは ありますか？", "ルミ、ありがとう！ しつもんが ある ひとは いますか？"],
  [36, 1075, "\"なにか しつもんは ありますか？\", \"Wow", "\"しつもんが ある ひとは いますか？\", \"Wow"],
  [36, 1075, "\"あと 1つ しつもんを うける じかんが あります。\", \"Me, please! I have", "\"あと 1つ しつもんの じかんが あります。\", \"Me, please! I have"],
  [36, 1075, "すてきな こたえ！ あと 1つ しつもんを うける じかんが", "すてきな こたえ！ あと 1つ しつもんの じかんが"],
  [36, 1075, "わたしが しかい。あと 1つ しつもんを うける じかんが", "わたしが しかい。あと 1つ しつもんの じかんが"],
  // L1125: the 4 steps worded like the lesson (おちついて。きいて。きもちを つたえて。かいけつほうを みつけよう。)
  [38, 1125, "おちつく。きく。きもちを いう。かいけつほうを みつける。", "おちついて。きいて。きもちを つたえて。かいけつほうを みつけよう。"],
  [38, 1125, "\"きもちを いう！\"", "\"きもちを つたえる！\""],
  // L1133: farm = のうじょう (lesson 農場); What was school like? = どんな ところ; far away answer like the lesson
  [38, 1133, "この のうかで そだったんだよ。", "この のうじょうで そだったんだよ。"],
  [38, 1133, "この のうかで だよ。", "この のうじょうで だよ。"],
  [38, 1133, "\"がっこうは どんな かんじ でしたか？\", \"I walked", "\"がっこうは どんな ところ でしたか？\", \"I walked"],
  [38, 1133, "うれしいです。がっこうは どんな かんじ でしたか？", "うれしいです。がっこうは どんな ところ でしたか？"],
  [38, 1133, "とおかったよ。おかを 3つ こえた ところ。", "とおくて、おかを 3つ こえた ところに あったよ。"],
  // L1002: school/s7/s15/会話 5 = まくらを もう 1つ もらえますか？ (main loop 323 addition)
  [34, 1002, "もしもし。まくらを もう 1つ いただけますか？", "もしもし。まくらを もう 1つ もらえますか？"],
  [34, 1002, "512ごうしつ です。まくらを もう 1つ いただけますか？", "512ごうしつ です。まくらを もう 1つ もらえますか？"],
  [34, 1002, "はい。タオルを あと 2まい いただけますか？", "はい。タオルを あと 2まい もらえますか？"],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */const S = (n) => `teacher.segments.${n}.subtitleJa`;
const J = S;
const C = (n) => `conversation.lines.${n}.ja`;

export const OPS = [
  // L205: one board sentence-pair split over two 「」 (owner loop266:81)
  [205, S(20), "「かのじょは じゅういさん。」「どうぶつびょういんで はたらいて いる。」", "「かのじょは じゅういさん。どうぶつびょういんで はたらいて いる。」"],
  // L384: half translation of the appended board lines (owner loop265:149)
  [384, S(8), "たとえば「もう いちど いって くれる？」「あ、わかった。」", "たとえば「えっ？ もういちど いって くれる？」「ああ、わかった。ありがとう！」"],
  // L384: wording unlike the rest of the lesson (owner loop264:28, loop266:174)
  [384, S(17), "つかう ことば「もう いちど いって くれる？」「もっと ゆっくり はなして くれる？」", "つかう ことば「えっ？ もういちど いって くれる？」「もう すこし ゆっくり はなして くれる？」"],
  [384, S(20), "きょうの ぶん「もっと ゆっくり はなして くれる？」「あ、わかった。」", "きょうの ぶん「もう すこし ゆっくり はなして くれる？」「ああ、わかった。」"],
  // L340: Kiko's "No, I don't." (answer to Do you like tennis?) glossed only ううん — lesson key phrase is ううん、すきじゃない
  [340, S(7), "キコちゃん「ううん。びじゅつぶに", "キコちゃん「ううん、すきじゃない。びじゅつぶに"],
  [340, C(3), "ううん。びじゅつぶに", "ううん、すきじゃない。びじゅつぶに"],
  // L81: two speakers without names (s6 names them; voice says Riko asks this time)
  [81, S(7), "「ハルは なんの スポーツが すき？」「サッカーが すき。キック！」", "リコちゃん「ハルは なんの スポーツが すき？」 ハルくん「サッカーが すき。キック！」"],
  // L658 s8: one board item split over two 「」, title without 『』 and おんなのこ unlike s15/school
  [658, S(8), "「タイトル：はずかしがりの ドラゴン。」「はずかしがりの ドラゴンと まいごの おんなのこの おはなし。」", "「タイトル：『はずかしがりの ドラゴン』。はずかしがりの ドラゴンと まいごの 女の子の おはなし。」"],
  // L976: "What should we do if there's no desk?" worded 3 ways; school/CONV/RP = つくえが なかったら どう すれば いい？
  [976, S(7), "つくえが ない ときは どう するの？", "つくえが なかったら どう すれば いい？"],
  [976, S(16), "つくえが ない ときは どう する？", "つくえが なかったら どう すれば いい？"],
  [976, S(21), "つくえが なかったら どう する？ ― かばんで あたまを まもって。", "つくえが なかったら どう すれば いい？ ― かばんで あたまを まもってね。"],
  // L1002: today's sentence glossed いただけますか / いいですよ unlike school, s14, s15, s7 (もらえますか / ぜんぜん いいよ)
  [1002, S(1), "「カーテンを しめて いただけますか？ ― ぜんぜん いいですよ。」", "「カーテンを しめて もらえますか？ ― ぜんぜん いいよ。」"],
  [1002, S(18), "「カーテンを しめて いただけますか？ ― ぜんぜん いいですよ。」", "「カーテンを しめて もらえますか？ ― ぜんぜん いいよ。」"],
  [1002, S(19), "「まどを あけて いただけますか？」「カーテンを しめて いただけますか？ ― いいですよ。」「まくらを もう 1つ いただけますか？」", "「まどを あけて もらえますか？」「カーテンを しめて もらえますか？ ― ぜんぜん いいよ。」「まくらを もう 1つ もらえますか？」"],
  // L1133 s15/s16: question and answer of ONE board item split over two 「」 (s1/s19/s20 use 「Q ― A」)
  [1133, S(15), "ありましたか？」「どうぶつの", "ありましたか？ ― どうぶつの"],
  [1133, S(16), "でしたか？」「とおくて、", "でしたか？ ― とおくて、"],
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
