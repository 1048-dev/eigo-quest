// ループ 296: 24 かいめの ランダム QA（24 レッスン）の なおし（声 0・字幕だけ）
//  - L842 s16: 2にんの こえの あいだに ― を いれる
//  - L170／L328／L336／L368／L392／L556／L592／L673／L690／L736／L842／L1006／L1031／L1058／L1100: ことばを レッスンの ほかと おなじに
// node scripts/loop296-content.mjs [--dry]   （2かい うごかしても おなじ）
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
  [170, "teacher.segments.20.subtitleJa", "「がっこうに いく。」", "「がっこうへ いく。」"],
  [328, "teacher.segments.8.subtitleJa", "さいごに「もっと ゆっくり はなして くれますか？」", "さいごに「もう すこし ゆっくり はなしてくれますか？」"],
  [336, "teacher.segments.6.subtitleJa", "ぶかつの たいけん しゅうかんだよ！", "ぶかつ たいけん ウィークだよ！"],
  [368, "teacher.segments.20.subtitleJa", "「かれは くもが すきじゃない。」", "「かれは クモが すきじゃない。」"],
  [392, "teacher.segments.20.subtitleJa", "「ごめんね、ひとつも ないの。」", "「ごめんなさい、ありません。」"],
  [556, "teacher.segments.20.subtitleJa", "「おそくまで はたらかない ほうが いいよ。」", "「おそくまで さぎょう しない ほうが いいよ。」"],
  [592, "teacher.segments.8.subtitleJa", "「いま おどって いるよ。きのう、およいだよ。」「いま なに してるの？ ― ランタンを つくってるよ。」", "「いまは おどっているよ。きのうは およいだよ。」「いま なにを しているの？ ― ランタンを つくっているよ。」"],
  [592, "teacher.segments.20.subtitleJa", "「いま おどって いるよ。きのう、およいだよ。」「いま なに してるの？ ― ランタンを つくってるよ。」", "「いまは おどっているよ。きのうは およいだよ。」「いま なにを しているの？ ― ランタンを つくっているよ。」"],
  [673, "teacher.segments.20.subtitleJa", "「みどりに なる！」「あかと きいろを まぜると オレンジに なる。」", "「みどりに なるよ！」「あかと きいろを まぜると、オレンジに なるよ。」"],
  [690, "teacher.segments.9.subtitleJa", "「すごい ことを みつけたね！」", "「すごい ことが わかったよ！」"],
  [690, "teacher.segments.21.subtitleJa", "「たねには さむい 冬と 水と あたたかい 空気が ひつようだった。」", "「その たねには さむい ふゆと みずと あたたかい くうきが ひつようだったんだ。」"],
  [736, "teacher.segments.17.subtitleJa", "「あしが 4ほん あるけど、あるけない。」", "「あしが 4本 あるけど、あるけない。」"],
  [842, "teacher.segments.16.subtitleJa", "「どうして そう おもうの？」「ひとなつっこいから。」", "「どうして そう おもうの？ ― ひとなつっこいから。」"],
  [842, "teacher.segments.20.subtitleJa", "「いぬは いい ペットだと 思う。ちゅうじつだから。」「どの どうぶつが いい ペットに なる？」「どうして そう 思うの？ ― 人なつっこいから。」", "「いぬは すてきな ペットだと おもう。ちゅうじつだから。」「どの どうぶつが いい ペットに なると おもう？」「どうして そう おもうの？ ― ひとなつっこいから。」"],
  [1006, "teacher.segments.18.subtitleJa", "「大きくて 青いです。」", "「大きくて あおいです。」"],
  [1006, "teacher.segments.19.subtitleJa", "「スーツケースが とどきませんでした。」「どんな 見た目ですか？ ― 大きくて 青くて、とってに 黄色い リボンが ついて います。」「この 用紙に 書いて いただけますか？」", "「わたしの スーツケースが とどかなかったんです。」「どんな ものですか？ ― 大きくて あおくて、とってに きいろい リボンが ついて います。」「この ようしに かいて いただけますか？」"],
  [1031, "teacher.segments.20.subtitleJa", "「子どもには 学ぶ けんりと あそぶ けんりが ある。」「きみに とって いちばん 大切な けんりは どれ？", "「子どもには まなんだり あそんだり する けんりが ある。」「あなたに とって いちばん たいせつな けんりは どれ？"],
  [1058, "teacher.segments.18.subtitleJa", "「この 本に よると、ハダカイワシは よるに 上へ およいで きて えさを 食べる。」「どこで 見つけたの？ ― 『ふかい うみの ひかり』と いう 本で 見つけたよ。」「ずっと 上に いるの？ ― ううん。本に よると、ひるまは また 下へ もどる。」", "「この 本に よると、ハダカイワシは よる えさを たべに 上へ およいで いくんだって。」「それ、どこで 見つけたの？ ― 『しんかいの ひかり』という 本で 見つけたよ。」「ずっと 上に いるの？ ― ううん。本に よると、ひるは また 下へ もどるんだって。」"],
  [1100, "teacher.segments.1.subtitleJa", "「1,100かいめの レッスン、おめでとう！ ― ケーキを 切ろう！」", "「1,100 回 おめでとう！ ― ケーキを きろう！」"],
  [1100, "teacher.segments.19.subtitleJa", "「1,100かいめの レッスン、おめでとう！ ― ケーキを 切ろう！」", "「1,100 回 おめでとう！ ― ケーキを きろう！」"],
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
