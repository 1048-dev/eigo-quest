// ループ 302: 30 かいめの ランダム QA（24 レッスン）の なおし（声 0・字幕だけ）
//  - L49 かたづけて ください・L247 たいてい・L307 きょうそう（レッスンの ほかと おなじ ことばに）
//  - L1108 ハルくん「…」・L754 しつもんと こたえを ひとつの「」に・L455／L561／L754／L800／L827／L883／L925／L1004: ことばを レッスンの ほかと おなじに
// node scripts/loop302-content.mjs [--dry]   （2かい うごかしても おなじ）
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
  // L49 wrap: today's sentence "Clean up, please." is かたづけて ください everywhere else in the lesson (set by loop266)
  [49, "teacher.segments.18.subtitleJa", "きょうの ぶん「おかたづけ してね。」", "きょうの ぶん「かたづけて ください。」"],
  // L247: usually = たいてい (lesson title, vocab, all other lines); example said いつも (set by loop265)
  [247, "teacher.segments.8.subtitleJa", "たとえば「いつも あるいて がっこうへ いく。」", "たとえば「たいてい あるいて がっこうへ いく。」"],
  // L307: races = きょうそう in the whole lesson; example said かけっこ (set by loop265)
  [307, "teacher.segments.8.subtitleJa", "「かけっこは わくわく した。」", "「きょうそうは わくわく した。」"],
  // L455 s20: とびら everywhere else in the lesson (loop266 set ドア)
  [455, S(20), "「ドアを みつけたよ。」", "「とびらを みつけたよ。」"],
  // L561 s20: rest of lesson = はなすのを たすける (loop266)
  [561, S(20), "「でんわは ひとが はなすのに やくだつ。」", "「でんわは ひとが はなすのを たすける。」"],
  // L754 s16: Q ― A split over two 「」
  [754, S(16), "「つぎの ひと、どうぞ。」「いきます！」", "「つぎの ひと、どうぞ。 ― いきます！」"],
  // L754 s19: rest of lesson = やって みても いいですか (loop183)
  [754, S(19), "やって いいですか？", "やって みても いいですか？"],
  // L800 s20: rest of lesson (s1/s6/s14) wording (loop266)
  [800, S(20), "「ねむるのは 大切だから、早く ねた ほうが いいと 思う。」", "「ねるのは たいせつ だから、はやく ねた ほうが いいと おもうよ。」"],
  // L827 s20: rest of lesson = ずっと たいせつに するね (loop266)
  [827, S(20), "「ずっと だいじに するね。」", "「ずっと たいせつに するね。」"],
  // L883 s14 / s20: rest of lesson = 小さな カメラと 4つの タイヤが あるんだ / あるくと うごいて、とまると とまるよ (loop246, loop267)
  [883, S(14), "ちいさな カメラと 4つの タイヤが ついて いるよ。", "小さな カメラと 4つの タイヤが あるんだ。"],
  [883, S(20), "小さな カメラと タイヤが 4つ あるよ。」「あるくと うごく。止まると 止まる。」", "小さな カメラと 4つの タイヤが あるんだ。」「あるくと うごいて、とまると とまるよ。」"],
  // L925 s1 / s20: rest of lesson = おしえて くれる こと (loop267)
  [925, S(1), "1つめ、かれは やさしい。2つめ、かれは いつも みちを しめして くれる。", "1つめは、やさしい こと。2つめは、いつも みちを おしえて くれる こと。"],
  [925, S(20), "1つめ、かれは やさしい。2つめ、かれは いつも みちを しめして くれる。", "1つめは、やさしい こと。2つめは、いつも みちを おしえて くれる こと。"],
  // L925 s6: event name = ヒーロー はっぴょうかい (loop251)
  [925, S(6), "ヒーロー はっぴょうの 日へ ようこそ！", "ヒーロー はっぴょうかいへ ようこそ！"],
  // L1004 s1 / s18 / s19: rest of lesson wording (loop269, loop179, loop267)
  [1004, S(1), "「川の そばの 魚の レストランは どうですか？」", "「川べりの さかなの レストランは どうですか？」"],
  [1004, S(18), "「いい レストランを おしえて もらえますか？」", "「いい レストランを おすすめ して もらえますか？」"],
  [1004, S(19), "「どんな 食べものが すき？ ― 魚が 大すき。」「川の そばの 魚レストランは どう？」", "「どんな たべものが すきですか？ ― さかなが だいすきです。」「川べりの さかなの レストランは どうですか？」"],
  // L1108 s6: Haru's line without speaker name, split over two 「」 (loop265)
  [1108, S(6), "「わあ、キコちゃん、その 表紙 きれい！」「タイトルは なに？」", "ハルくん「わあ、キコちゃん、その 表紙 きれい！ タイトルは なに？」"],
  // L1108 s17: same today's sentence as s1/s7/s14/s20 (with です) (loop264)
  [1108, S(17), "『風と 話した 女の子』。」", "『風と 話した 女の子』です。」"],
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
