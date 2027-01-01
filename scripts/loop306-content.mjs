// ループ 306: 34 かいめの ランダム QA（22 レッスン）の なおし（声 0・字幕だけ）
//  - L402／L500／L501／L566／L600／L633／L755／L878／L918／L950／L1000／L1034／L1131／L1192: きょうの 文を レッスンの ほかと おなじに
//  - L412／L459／L486／L501／L516／L566／L755／L834: こえで よむ 英語に 日本語を つける・L755／L834／L1131 s15-16: 「」の くぎり
// node scripts/loop306-content.mjs [--dry]   （2かい うごかしても おなじ）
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
const J = S;
export const OPS = [
  // L402 First = さいしょに (school.expressions, s6, s14); wrap also ナイフ / ～ます like s14-s16
  [402, J(8), "たとえば「まず、にんじんを きります。」", "たとえば「さいしょに、にんじんを きります。」"],
  [402, J(19), "「まず、にんじんを きります。」", "「さいしょに、にんじんを きります。」"],
  [402, J(20), "きょうの 文「まず、にんじんを きって。」「つぎに、じゃがいもを あらって。」「ほうちょうに きを つけて。」", "きょうの 文「さいしょに、にんじんを きります。」「つぎに、じゃがいもを あらいます。」「ナイフに きを つけて。」"],
  // L412 wrap: voice ends with both board sentences, subtitle has no Japanese for them
  [412, J(20), "このあと キコちゃんと おはなし してね。ばいばい！", "このあと キコちゃんと おはなし してね。ばいばい！ きょうの 文「にほんでは、おおくの ひとが あさごはんに ごはんを たべます。」「あさごはんに ふだん なにを たべますか？」"],
  // L459 s8: board "Sounds fun! Was it hot?" read at the end, subtitle quoted only half
  [459, J(8), "たとえば「あつかった？」", "たとえば「たのしそう！ あつかった？」"],
  // L486 wrap: voice ends with "I think it will. I don't think so." — no Japanese
  [486, J(20), "このあと キコちゃんと おはなし してね。ばいばい！", "このあと キコちゃんと おはなし してね。ばいばい！ きょうの 文「あした あめは ふるかな？」「ふると おもう。」「ふらないと おもう。」"],
  // L500 s8: We will keep going! = これからも つづけるよ！ everywhere else
  [500, J(8), "「これからも がんばるぞ！」", "「これからも つづけるよ！」"],
  // L501 s8: spoken sentence without Japanese + examples worded unlike the lesson (s14/s16)
  [501, J(8), "They connected the stars with lines。 たとえば「むかし、人びとは ほしの なかに えを みたよ。」「それを ねむい くまと よんだよ。」", "They connected the stars with lines（ほしと ほしを せんで つなぎました）。 たとえば「むかし、ひとびとは ほしの なかに えを みました。」「それを『ねむい くま』と よびました。」"],
  [501, J(19), "「むかしの ひとは、ほしぞらに えを みたんだ。」", "「むかし、ひとびとは ほしの なかに えを みました。」"],
  // L516: board Q ― A read at the end of s8 / "I think this one is." at the end of s19, no Japanese
  [516, J(8), "beautifuller とは いわないよ！ あはは。", "beautifuller とは いわないよ！ あはは。 たとえば「どっちの はなが きれい？ ― こっちだと おもう。」"],
  [516, J(19), "きょうの 文「この はなの ほうが きれい。」", "きょうの 文「この はなの ほうが きれい。」「こっちだと おもう。」"],
  // L566: "Squeeze it. Turn it. Pull it." read at the end of s8/s20 with no Japanese; s20 よんで vs lesson よもう
  [566, J(8), "だいじょうぶ。もう いちど！", "だいじょうぶ。もう いちど！ たとえば「にぎって。まわして。ひっぱって。」"],
  [566, J(20), "きょうの 文「つぎは どう したら いい？」「ヒントを もう いちど よんで。」", "きょうの 文「にぎって。まわして。ひっぱって。」「つぎは どう したら いい？」「ヒントを もう いちど よもう。」"],
  // L600 wrap: Would you like to dance with us? = いっしょに おどりませんか？ (s6, s15, expressions, RP)
  [600, J(20), "「いっしょに おどらない？」", "「いっしょに おどりませんか？」"],
  // L633 s8: example wording differs from the rest of the lesson (この ほんは だれが かいたの？ / えは だれが かいたの？)
  [633, "teacher.segments.8.subtitleJa", "たとえば「この ほんを かいたのは だれ？ ゆうめいな さっかだよ。」「えを かいたのは だれ？ ― かのじょの おにいさんだよ。」", "たとえば「この ほんは だれが かいたの？ ゆうめいな さっかだよ。」「えは だれが かいたの？ ― かのじょの おにいさんだよ。」"],
  // L755 s8: appended voice = "Riko plays the princess. Birimo plays the dragon. You're right. I'll be the best knight ever!" — 「そのとおり。」 alone + リコは
  [755, "teacher.segments.8.subtitleJa", "たとえば「リコは おひめさまの やく。」「ビリモは ドラゴンの やく。」「そのとおり。」", "たとえば「リコが おひめさまの やく。ビリモが ドラゴンの やく。」 ハルくん「そうだね。ぼく、さいこうの きしに なるよ！」"],
  // L755 s15: Q and A split over two 「」 (board is one "Q ― A" item)
  [755, "teacher.segments.15.subtitleJa", "「だれが きしの やく？」「ハルだよ。」", "「だれが きしの やく？ ― ハルだよ。」"],
  // L755 s20: today's sentences worded differently from s14-s16
  [755, "teacher.segments.20.subtitleJa", "きょうの 文「リコは おひめさまの やく。ビリモは ドラゴンの やく。」「きしの やくは だれ？ ― ハルだよ。」「おめでとう！ すてきな ことりに なれるよ。」", "きょうの 文「リコが おひめさまの やく。ビリモが ドラゴンの やく。」「だれが きしの やく？ ― ハルだよ。」「おめでとう！ すてきな ことりに なるよ。」"],
  // L830 s20: 3 board sentences split into 6 「」 with other wording (紙/毎日/ちょっと) than s14-s16
  [830, "teacher.segments.20.subtitleJa", "きょうの 文「紙で できて いるよ。」「やって みてね！」「これは けんだま。」「あそぶのに つかうよ。」「ちょっと むずかしい。」「毎日 れんしゅう すると いいよ。」", "きょうの 文「かみで できて いるよ。やって みて！」「これは けんだまだよ。あそぶ ための ものだよ。」「すこし むずかしいよ。まいにち れんしゅう した ほうが いいよ。」"],
  // L834 s15: advice and answer split over two 「」 (board "A ― B")
  [834, "teacher.segments.15.subtitleJa", "「かみから かおを あげて。」「うん、やって みる。」", "「かみから かおを あげて。 ― うん、やって みる。」"],
  // L834 s20: half translation (Speak clearly missing) + words differ (きいて いる 人 / いそがないで vs おきゃくさん / あわてないで)
  [834, "teacher.segments.20.subtitleJa", "きょうの 文「きいて いる 人に ほほえんで。」「いそがないで。」「ゆっくりで いいよ。」", "きょうの 文「はっきり はなして。おきゃくさんに ほほえんで。」「あわてないで。ゆっくりで いいよ。」"],
  // L878 s20: wording differs from s1/s14/s15 (この 子が ロボットいぬを… / しっぱいしたけど)
  [878, "teacher.segments.20.subtitleJa", "きょうの 文「これが ロボットの いぬを はつめいした 女の子。」「たくさん まちがえたけど、あきらめなかった。」", "きょうの 文「この 子が ロボットいぬを はつめいした 女の子です。」「たくさん しっぱいしたけど、あきらめなかったの。」"],
  // L918 s17/s19/s20: "the train" = steam train; lesson says きしゃ / とおか everywhere, endings say でんしゃ / 十日 / 10日
  [918, "teacher.segments.17.subtitleJa", "きょうの 文「でんしゃが できる まえは、その たびに 十日 かかった。」", "きょうの 文「きしゃが できる まえは、たびに とおか かかった。」"],
  [918, "teacher.segments.19.subtitleJa", "きょうの 文「でんしゃが できる まえは、たびに 10日 かかった。」", "きょうの 文「きしゃが できる まえは、たびに とおか かかった。」"],
  [918, "teacher.segments.20.subtitleJa", "きょうの 文「でんしゃが できる まえは、たびに 10日 かかった。」「てつどうが できた あとは、たった 1日で 行けた。」「日本で さいしょの てつどうは 1872年に できた。」", "きょうの 文「きしゃが できる まえは、たびに とおか かかった。」「てつどうが できた あとは、たびは たった 1にち だった。」「にほんで はじめての てつどうは 1872ねんに できた。」"],
  // L950 s18/s21: s9 teaches 「～を あらわして います」「見て わかるように」; s21 ending says しめして / 見ての とおり, other words differ from s1/s7/s8
  [950, "teacher.segments.18.subtitleJa", "きょうの 文「この グラフは わたしたちの さばくの 町の 雨を あらわして います。見て わかるように、夏は ほとんど 雨が ふりません。」", "きょうの 文「この グラフは、わたしたちの さばくの まちの あめの りょうを あらわして います。見て わかるように、なつは ほとんど あめが ふりません。」"],
  [950, "teacher.segments.21.subtitleJa", "きょうの 文「この グラフは、わたしたちの さばくの 町の 雨の りょうを しめして います。見ての とおり、なつは ほとんど 雨が ふりません。」「ぼう 1本が 1か月です。 ― いちばん 高い ぼうは 1月です。」", "きょうの 文「この グラフは、わたしたちの さばくの まちの あめの りょうを あらわして います。見て わかるように、なつは ほとんど あめが ふりません。」「ぼう 1本が 1かげつぶん。 ― いちばん たかい ぼうは 1がつです。」"],
  // L1000 s19: wording differs from s6/s13/s14/s15 (ついたよ！…レッスンだ！ / きて くれたんだ！ / スタンプよ)
  [1000, "teacher.segments.19.subtitleJa", "きょうの 文「ついた！ これが わたしたちの 1,000かいめの レッスン！」「ブライトウォーターへ ようこそ！ ― スカイ！ 会えたね！」「おめでとう！ 2つめの スタンプだよ。", "きょうの 文「ついたよ！ これが 1,000かいめの レッスンだ！」「ブライトウォーターへ ようこそ！ ― スカイ！ きて くれたんだ！」「おめでとう！ 2つめの スタンプよ。"],
  // L1034 s20: "our community" missing (わたしたちの) vs s1/s6/s14; 行こう vs いこう
  [1034, "teacher.segments.20.subtitleJa", "きょうの 文「子どもは まちの ために なにが できる？」「公園の そうじに さんか しない？ ― いいね。でも 大人と いっしょに 行こう。」", "きょうの 文「子どもは わたしたちの まちの ために なにが できる？」「公園の そうじに さんか しない？ ― いいね。でも 大人と いっしょに いこう。」"],
  // L1131 s16: Q and A split over two 「」 (board "Q ― A")
  [1131, "teacher.segments.16.subtitleJa", "「その 人の どんな ところが すき？」「とても くふうじょうずで、気前が いいの。」", "「その 人の どんな ところが すき？ ― とても くふうじょうずで、気前が いいの。」"],
  // L1131 s17: today's sentence worded differently from s1/s6/s15/s20
  [1131, "teacher.segments.17.subtitleJa", "きょうの 文「おばさんを そんけい して いる。とても がまんづよい から。」", "きょうの 文「わたしは おばさんを そんけい してるの。とても がまんづよい から。」"],
  // L1192 s1/s21: "Can you keep her busy?" = 先生の あいてを して くれる？ in s6/s16 (the repeat) and quiz s19/s20; endings say ひきつけて おいて
  [1192, "teacher.segments.1.subtitleJa", "きょうの 文「先生を ひきつけて おいて くれる？", "きょうの 文「先生の あいてを して くれる？"],
  [1192, "teacher.segments.21.subtitleJa", "きょうの 文「先生を ひきつけて おいて くれる？", "きょうの 文「先生の あいてを して くれる？"],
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
