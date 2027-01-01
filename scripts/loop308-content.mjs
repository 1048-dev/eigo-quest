// ループ 308: 36 かいめの ランダム QA（22 レッスン）の なおし（声 0・字幕だけ）
//  - L408／L438／L530／L574／L670／L738／L747／L799／L808／L844／L939 ほか: きょうの 文を レッスンの ほかと おなじに
//  - L549／L558／L738 s8／L799／L808／L979 s17／L1150 s8: こえで よむ 英語に 日本語を ぜんぶ つける
//  - L979 s20: unless を「～まで」と まちがえて いた → 「～なければ」・L1150: 見かた／点
// node scripts/loop308-content.mjs [--dry]   （2かい うごかしても おなじ）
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
const S = (n) => `teacher.segments.${n}.subtitleJa`;
const J = S;
export const OPS = [
  // L408 s20: today's sentences worded casually, unlike s14-s16 / school.expressions (owner loop266:187)
  [408, S(20), "きょうの 文「たまごが たべられないの。」「この ケーキ、たまごは はいってる？」「ううん、はいってないよ。」「たべられるよ。」", "きょうの 文「わたしは たまごが たべられません。」「この ケーキには たまごが はいっていますか？」「いいえ、はいっていません。たべられますよ。」"],
  // L438: picture = しゃしん everywhere (s14 / school / conv); wrap "That's a good idea!" = それは いい アイデアだね (s16/s19) (owners loop265:183, loop266:206)
  [438, S(8), "たとえば「この えでは なにが おきているかな？」", "たとえば「この しゃしんでは なにが おきていますか？」"],
  [438, S(20), "きょうの 文「この えで なにが おきてる？」「こうえんを そうじ している ひとたちが いるよ。」「いい かんがえだね！」", "きょうの 文「この しゃしんでは なにが おきていますか？」「人たちが こうえんを そうじしています。」「それは いい アイデアだね！」"],
  // L502 s14: stilted これらの ほしは vs school.expressions この ほしたちは
  [502, S(14), "「これらの ほしは くまみたいに みえる。」", "「この ほしたちは くまみたいに みえる。」"],
  // L530 s20: friendly = ひとなつっこい in s6/s14/school; wrap says やさしい (owner loop266:258)
  [530, S(20), "「いぬの ほうが すき。やさしいから。」", "「いぬの ほうが すき。ひとなつっこいから。」"],
  // L549 s20: voice appends "It didn't work. Let's remake it." but the subtitle quotes only the second half (owner loop266:271)
  [549, S(20), "きょうの 文「つくりなおそう。」「あきらめないで！」", "きょうの 文「うまく いかなかった。つくりなおそう。」「あきらめないで！」"],
  // L558 s20: voice ends with 3 board sentences (Whose turn is it? / It's your turn. You can move three spaces. / Oh no! Go back two spaces.) — no Japanese at all
  [558, S(20), "がんばってね。またね！", "がんばってね。またね！ きょうの 文「だれの ばん？」「きみの ばんだよ。3マス すすめるよ。」「あーあ！ 2マス もどって。」"],
  // L574: Shall we dance? = いっしょに おどろうか？ (s6/s8/s14/s18/school); join the circle = わに はいろうか (s16/s20) (owners loop269:366, loop264:47, loop266:291)
  [574, S(1), "きょうの 文「わに 入ろうか？」", "きょうの 文「わに はいろうか？」"],
  [574, S(17), "たとえば「いっしょに おどらない？」", "たとえば「いっしょに おどろうか？」"],
  [574, S(20), "きょうの 文「おどろうか？」「いっしょに おどろう。」", "きょうの 文「いっしょに おどろうか？」「うん！ いっしょに おどろう。」"],
  // L670: one sentence split into two 「」 and worded unlike s1/s14/s15 (owner loop265:303, loop266:360)
  [670, S(8), "「たまごは しずむと よそう した。」「けっかは ちがった。」", "「たまごが しずむと よそうしました。けっかは ちがいました。」"],
  [670, S(20), "「じっけんは うくか しずむかに ついて。」「たまごは しずむと よそう した。」「けっかは ちがった。」", "「わたしたちの じっけんは うくことと しずむことに ついてです。」「たまごが しずむと よそうしました。けっかは ちがいました。」"],
  // L738: huge = とても おおきい everywhere else; s8 voice also reads "The hole is too small for me." (owner loop265:333, loop266:398)
  [738, S(8), "「ちいさな あなの ある おおきな いわ。」", "「ちいさな あなの ある、とても おおきな いわだ。」「あなは わたしには ちいさすぎる。」"],
  [738, S(20), "「小さな あなの ある 大きな いわだ。」「あの きょだいな キノコを 見て！」", "「ちいさな あなの ある、とても おおきな いわだ。」「あの きょだいな キノコを みて！」"],
  // L747 s20: "すみで、木に" differs from s1/s6/s16/CONV "すみに、き の うえに" (owner loop266:401)
  [747, S(20), "「とけいに はりが ない。」「右上の すみで、木に 魚が いる！」", "「とけいに はりが ないよ。」「みぎうえの すみに、き の うえに さかなが いる！」"],
  // L799: the letter is ねむれません in s6/s14/CONV; s20 also drops "What should I do?" (owner loop269:478, loop266:415)
  [799, S(1), "「ビリモへ。よく ねむれないの。」", "「ビリモへ。よく ねむれません。」"],
  [799, S(20), "「ビリモへ、よく ねむれないの。」「ねる まえに 本を よむと いいよ。」「ねる まえに がめんを 見ないで。」", "「ビリモへ。よく ねむれません。どう したら いい？」「ねる まえに ほんを よむと いいよ。」「ねる まえに がめんを みないでね。」"],
  // L808: s20 translates "Your friend, Kiko" as only キコより; wording differs from s1/s7/s14-16 (owner loop265:360-361, loop266:421)
  [808, S(8), "「ともだちへ、あさの さんぽを して みてね。」", "「ともだちへ、あさの さんぽを して みると いいよ。」"],
  [808, S(19), "「ともだちへ、あさの さんぽを して みてね。」", "「ともだちへ、あさの さんぽを して みると いいよ。」"],
  [808, S(20), "「友だちへ、朝の さんぽを して みて。」「からだにも 心にも いいよ。」「キコより。」", "「ともだちへ、あさの さんぽを して みると いいよ。」「からだにも こころにも いいよ。」「あなたの ともだち、キコより。」"],
  // L844: Q and A split over two 「」 (s14); wrap reasons worded unlike s1/s6/s15/s16 (owner loop265:380, loop267:193)
  [844, S(8), "「りゆうが 2つ あります。」", "「りゆうが 2つ あるの。」"],
  [844, S(14), "「どうして ねこが すきなの？」「りゆうが 2つ あるの。」", "「どうして ねこが すきなの？ ― りゆうが 2つ あるの。」"],
  [844, S(20), "「1つめの りゆうは、ねこは しずかだから。もう 1つの りゆうは、せわが かんたんだから。」「いぬも いいね。1つの りゆうは、あそぶのが 大すきだから。」", "「りゆうの 1つは、ねこが しずかな こと。もう 1つの りゆうは、せわが しやすい こと。」「いぬも すてきだよ。りゆうの 1つは、あそぶのが だいすきな こと。」"],
  // L939 s20: thick = ぶあつい and the fox answer worded unlike s14-s16/CONV (owner loop267:266)
  [939, S(20), "「ペンギンは あたたかく いる ために、あつい はねを もって いる。」「コウテイペンギンは あたたかく いる ために、みんなで くっつきあう。」「ホッキョクギツネは どう？ ― 小さな 耳と あつい 毛で、体の ねつを にがさないよ。」", "「ペンギンは、あたたかく いる ために ぶあつい はねを もって いるんだ。」「コウテイペンギンは、あたたかく いる ために みんなで くっつきあうんだよ。」「ホッキョクギツネは どう？ ― ねつを にがさない ために、ちいさな みみと ぶあつい けを もって いるよ。」"],
  // L979: s17 board answer "Not now. It can wait." half translated (owner loop270:31); s20 unless-sentence worded as "until" unlike s1/s6/s14 (owner loop267:309)
  [979, S(17), "「おべんとうばこを とりに もどって いい？ ― いまは だめ。」", "「おべんとうばこを とりに もどって いい？ ― いまは だめ。あとで だいじょうぶ。」"],
  [979, S(20), "「おとなが だいじょうぶと いうまで、中に もどらないで。」「もどって おべんとうばこを とって きても いい？ ― いまは だめ。あとで いいよ。」「ものは あとで いいけど、あんぜんが いちばん だいじ。」", "「大人が あんぜんだと いわなければ、なかに もどっては いけないよ。」「おべんとうばこを とりに もどって いい？ ― いまは だめ。あとで だいじょうぶ。」「ものは あとで いい。あんぜんが いちばんだよ。」"],
  // L1074 s6: appended board line (Haru) has no speaker and drops the question (owner loop269:559); s15/s16 Q and A split over two 「」
  [1074, S(6), " 「いい 発表だったよ、ビリモ！」", " ハルくん「いい 発表だったよ、ビリモ！ ハダカイワシも ねむるの？」"],
  [1074, S(15), "「ハダカイワシも ねむるの？」「まだ わからない。」", "「ハダカイワシも ねむるの？ ― まだ わからない。」"],
  [1074, S(16), "「しらべたよ！」「ほんとう？ なにが わかったの？」", "「しらべたよ！ ― ほんとう？ なにが わかったの？」"],
  // L1150: point of view = 見かた (title, s15, school ja); s18 point = 点 like s1/s17; s8 half translation; s19 農家 → のうか like the rest of the subtitles
  [1150, S(1), "「のうかの 人の 立場は？", "「のうかの 人の 見かたは？"],
  [1150, S(8), "「だれが わけられる？", "「あまった 食べものは だれが わけられる？"],
  [1150, S(18), "つよい りゆうを もう 1つ たす", "つよい 点を もう 1 つ たす"],
  [1150, S(19), "「農家の 人の 見かたは？", "「のうかの 人の 見かたは？"],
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
