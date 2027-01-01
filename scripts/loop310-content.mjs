// ループ 310: 38 かいめの ランダム QA（22 レッスン）の なおし（声 0・字幕 ＋ ロールプレイ 日本語）
//  - L405／L450／L560／L595／L608／L749／L837／L921／L922／L974／L1049／L1063 ほか: きょうの 文を レッスンの ほかと おなじに
//  - L413／L439／L453／L461／L560／L595 s1: こえで よむ 英語に 日本語を ぜんぶ つける
//  - L461: かったよ・ぜんぶ よさそう／ロールプレイ 日本語（L461／L595／L882）
// node scripts/loop310-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  // L461: lesson says おかあさん (school/s6/s16/CONV) — RP block used ママ/パパ; whole block → おかあさん/おとうさん
  [16, 461, "ママに えはがきを かったの！ とうの えが", "おかあさんに えはがきを かったの！ とうの えが"],
  [16, 461, "ママに あげるんだ。", "おかあさんに あげるんだ。"],
  [16, 461, "パパに かったの。", "おとうさんに かったの。"],
  [16, 461, "パパ、きっと よろこぶよ！", "おとうさん、きっと よろこぶよ！"],
  // L595: lesson writes ごみ (vocab/tpr/CONV) — RP block used ゴミ; whole block → ごみ
  [20, 595, "ゴミは どう する？", "ごみは どう する？"],
  [20, 595, "はまべに ゴミを おいて", "はまべに ごみを おいて"],
  [20, 595, "ゴミは もって かえらなきゃ", "ごみは もって かえらなきゃ"],
  [20, 595, "ゴミばこを つかっても", "ごみばこを つかっても"],
  // L882 RP: That's a great idea! = それは すごい アイデア！ (only line in the block)
  [30, 882, "それは いい アイデア！ えに かいて みよう。", "それは すごい アイデア！ えに かいて みよう。"],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */
const S = (n) => `teacher.segments.${n}.subtitleJa`;
const J = S;
const SUM1063 = "「この 記事は マリンスノーに ついて。小さな 食べものの つぶが 雪の ように おちて くると かいて ある。深海の 生きものが どうやって 食べものを 手に いれるかが わかる。」";
export const OPS = [
  // L405: today's sentence / たとえば tail drop "Finally, enjoy!" (the lesson's target word) and use commands/plain forms
  // unlike school/s14-16 (owners: loop265:165 s8, loop266:184 s20)
  [405, S(20), "きょうの 文「フルーツサラダを つくろう。」「まず、くだものを あらって。」「つぎに、ちいさく きって。」「それから ヨーグルトと まぜて。」", "きょうの 文「フルーツサラダを つくりましょう。」「まず、くだものを あらいます。つぎに、ちいさく きります。」「それから ヨーグルトと まぜます。さいごに、めしあがれ！」"],
  [405, S(8), "たとえば「フルーツサラダを つくろう。」「まず、くだものを あらう。」「つぎに、ちいさく きる。」「それから ヨーグルトと まぜる。」", "たとえば「フルーツサラダを つくりましょう。」「まず、くだものを あらいます。つぎに、ちいさく きります。」「それから ヨーグルトと まぜます。さいごに、めしあがれ！」"],
  // L413 s1: goal sentences read aloud with no Japanese
  [413, S(1), "Where does this cheese come from? It comes from a farm。", "Where does this cheese come from? It comes from a farm.（この チーズは どこから きたの？ ― のうじょうから きたよ。）"],
  // L431 s8: voice says いつもは I play — subtitle drops the I
  [431, S(8), "いつもは play、いまは I'm playing。", "いつもは I play、いまは I'm playing。"],
  // L439 s1: goal sentences read aloud with no Japanese
  [439, S(1), "In my picture, the cat is sleeping. In your picture, it isn't sleeping. It's eating.", "In my picture, the cat is sleeping.（わたしの えでは、ねこが ねています。） In your picture, it isn't sleeping. It's eating.（あなたの えでは、ねていない。たべているよ。）"],
  // L450 s19: today's sentence: great time worded unlike s13/school; board line "The map shows old stone ruins." dropped and split (owner loop266:210)
  [450, S(19), "きょうの 文「草原で すてきな じかんを すごしているよ！」「かぜの はねを みて。」「ひかってる。」「いこう！", "きょうの 文「草原で すばらしい じかんを すごしているよ！」「かぜの はねを みて。ひかっているわ。ちずに ふるい いしの いせきが うつっている。」「いこう！"],
  // L453 s1: goal sentence read aloud with no Japanese
  [453, S(1), "We stopped and looked at the wall。ed が", "We stopped and looked at the wall.（わたしたちは とまって かべを みました。） ed が"],
  // L461 s1: goal sentences read aloud with no Japanese
  [461, S(1), "I bought a map at the shop. そして What did you buy? と きこう。", "I bought a map at the shop.（おみせで ちずを かいました。） そして What did you buy?（なにを かったの？）と きこう。"],
  // L461 s7 + CONV: "I bought a ... keychain" lost the verb (the lesson target); "Everything looks great" ≠ ぜんぶ よく みえる (= I can see everything well)
  [461, S(7), "ぼくは ちいさな いしの キーホルダー。たった", "ぼくは ちいさな いしの キーホルダーを かったよ。たった"],
  [461, S(7), "ぜんぶ よく みえる！", "どれも すてきに みえる！"],
  [461, "conversation.lines.4.ja", "ぼくは ちいさな いしの キーホルダー。", "ぼくは ちいさな いしの キーホルダーを かったよ。"],
  [461, "conversation.lines.5.ja", "ぜんぶ よく みえる！", "どれも すてきに みえる！"],
  // L560 s1: goal sentences read aloud with no Japanese
  [560, S(1), "In our game, you have to collect stars。The first player with five stars wins。", "In our game, you have to collect stars.（わたしたちの ゲームでは、ほしを あつめなければ ならない。） The first player with five stars wins.（さいしょに ほしを 5つ あつめた ひとの かち。）"],
  // L560 s20: today's sentence worded unlike school/s14/s15 (owner loop266:279)
  [560, S(20), "「この ゲームでは、ほしを あつめないと いけない。」「さきに ほしを 5つ あつめた ひとの かち。」", "「わたしたちの ゲームでは、ほしを あつめなければ ならない。」「さいしょに ほしを 5つ あつめた ひとの かち。」"],
  // L595 s1: goal sentences read aloud with no Japanese
  [595, S(1), "You have to stay with your group. You must not touch the fireworks. 「しなきゃ」", "You have to stay with your group.（グループと いっしょに いなければ いけない。） You must not touch the fireworks.（はなびに さわっては いけない。） 「しなきゃ」"],
  // L595 s20: today's sentence worded unlike s14/s16; one board sentence split in two 「」 (owner loop266:309)
  [595, S(20), "「おまつりでは、グループと いっしょに いないと いけない。」「はなびに さわっては いけない。」「みずを のんだ ほうが いい。」「あついからね。」", "「おまつりでは、グループと いっしょに いなければ いけない。」「はなびに さわっては いけない。」「みずを のんだ ほうが いいよ。あついから。」"],
  // L608: The screen froze = がめんが とまっちゃった / breaking up = こえが とぎれとぎれだよ everywhere else (s1 s14 s15 school conv RP)
  [608, S(8), "たとえば「がめんが かたまった。」「ごめん、こえが とぎれてる。」", "たとえば「がめんが とまっちゃった。」「ごめん、こえが とぎれとぎれだよ。」"], // owner loop265:277
  [608, S(17), "たとえば「がめんが かたまったよ。」「もう いちど いって くれる？」", "たとえば「がめんが とまっちゃった。」「もう いちど いってくれる？」"], // owner loop264:53
  [608, S(20), "きょうの 文「ごめん、こえが とぎれてる。」", "きょうの 文「ごめん、こえが とぎれとぎれだよ。」"], // owner loop266:321
  // L749: Theater of Echoes = ひびきの げきじょう (school topic, conv, RP); s7 says こだまの げきじょう
  [749, S(7), "『こだまを たどって、こだまの げきじょうへ』", "『こだまを たどって、ひびきの げきじょうへ』"], // owner loop250:73
  // L749: today's sentences worded as in s1/s14/s16/expressions
  [749, S(8), "たとえば「コウモリかも しれない。 ― ちがう、きっと かぜだよ。」", "たとえば「コウモリ かもしれない。 ― ちがう、かぜに ちがいないよ。」"], // owner loop267:143
  [749, S(15), "「コウモリ かもしれない。」「ちがう、かぜに ちがいないよ。」", "「コウモリ かもしれない。 ― ちがう、かぜに ちがいないよ。」"], // original text
  [749, S(20), "きょうの 文「トンネルの おくに ひかりが あるよ。」「コウモリかも しれない。 ― ちがう、きっと かぜだよ。」", "きょうの 文「トンネルの おわりに あかりが あるよ。」「コウモリ かもしれない。 ― ちがう、かぜに ちがいないよ。」"], // owner loop267:144
  // L837: wrap today's sentences worded as s14-s16 (あそぶの？ / がっこうは なんじに はじまるの？ / にんきの たべものは なに？)
  [837, S(20), "きょうの 文「あなたの 国の 子どもは なにを して あそぶ？」「あなたの 国では 学校は 何時に はじまる？」「あなたの 国で 人気の たべものは？」", "きょうの 文「あなたの 国の 子どもは なにを して あそぶの？」「あなたの 国では がっこうは なんじに はじまるの？」「あなたの 国で にんきの たべものは なに？」"], // owner loop266:433
  // L882: That's a great idea! = それは すごい アイデア！ (s8 s17 school conv)
  [882, S(21), "「いい アイデアだね！ えに かいて みよう。」", "「それは すごい アイデア！ えに かいて みよう。」"], // owner loop267:225
  // L921: s1/s20 say なにを したの？; only s16 has かれらは
  [921, S(16), "「かれらは なにを したの？ ―", "「なにを したの？ ―"], // original text
  // L922: wrap core sentence worded as s1/s6/s14 (reason first)
  [922, S(20), "「かのじょを そんけい して いる。たくさんの 子どもを たすけたから。」", "「たくさんの こどもを たすけたから、かのじょを そんけいして いる。」"], // owner loop267:242
  // L974: emergency kit = ひじょう もちだし ぶくろ, Keep your papers = たいせつな かみは … 入れてね (s6 s8 s15 s16 conv)
  [974, S(1), "「ぼうさいセットには ふくろと はこ、どっちが いい？ ― ふくろ。かるいから。」", "「ひじょう もちだし ぶくろには、ふくろと はこの どっちが いい？ ― ふくろ。かるいから。」"], // owner loop269:181
  [974, S(21), "「だいじな かみは ぼうすいの ふくろに 入れて おこう。」「ひじょう もちだしには、ふくろと はこ、どっちが いい？", "「たいせつな かみは ぼうすいの ふくろに 入れてね。」「ひじょう もちだし ぶくろには、ふくろと はこの どっちが いい？"], // owner loop267:304
  // L1049: map line worded as s8 (したへ したへ、うみの そこまで つづいてる), さびしい as s1/s7/s14
  [1049, S(19), "「この 古い 地図を 見て！ ― うみの そこまで、ずっと 下へ つづいて いる！」", "「この ふるい ちずを 見て！ ― したへ したへ、うみの そこまで つづいてる！」"], // owner loop267:377
  [1049, S(20), "「いっぽうでは、ここを はなれるのは さみしい。", "「いっぽうでは、はなれるのは さびしい。"], // owner loop267:378
  [1049, S(20), "「この 古い 地図を 見て！ ― うみの そこまで、ずっと 下へ つづいて いる！」", "「この ふるい ちずを 見て！ ― したへ したへ、うみの そこまで つづいてる！」"], // owner loop267:378
  // L1063: 3-sentence summary worded as s7/s14/s15 (この 記事は … / つぶが … おちて くる / 手に いれるか); s16 / s8 lines likewise
  [1063, S(1), "「これは マリンスノーに ついての きじです。」「小さな たべものの かけらが ゆきのように ふって くると かいて あります。」「しんかいの いきものが どうやって たべものを えるかが わかります。」", SUM1063], // owner loop265:437
  [1063, S(19), "「これは マリンスノーに ついての きじです。」「小さな たべものの かけらが ゆきのように ふって くると かいて あります。」「しんかいの いきものが どうやって たべものを えるかが わかります。」", SUM1063], // owner loop265:438
  [1063, S(20), "「この きじは マリンスノーに ついて。食べものの 小さな つぶが ゆきの ように ふって くると 書いて ある。しんかいの 生きものが どうやって 食べものを えるかが わかる。」「なんて 書いて ある？ ― マリンスノーは ゆっくり ふって くる。」「だれが マリンスノーを 食べるの？ ― しんかいの 生きものが たくさん 食べるよ。コウモリダコも。」", SUM1063 + "「なんて かいて あるの？ ― マリンスノーは ゆっくり おちる。」「だれが マリンスノーを 食べるの？ ― 深海の 生きものが たくさん 食べるよ。コウモリダコも。」"], // owner loop267:395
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
