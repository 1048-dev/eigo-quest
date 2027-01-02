// ループ 336: 2 しゅうめ ランダム QA（22 レッスン）の なおし（声 0・字幕 ＋ ロールプレイ 日本語）
//  - 訳の ぬけ・はんぶん（L130／L554／L85／L373／L902）・はなす 人の なまえ（L82／L85／L870）・1 つの 文を 2 つの 「」に わけない（L190／L680／L870／L1077／L1181）
//  - きょうの 文・ポイントを レッスンの ことばに（L252／L388／L609／L789／L826／L936）・おなじ ことばは おなじ 書きかた（L680／L826／L870）
//  - ロールプレイ 日本語を レッスンの ことばに（L82／L85／L388／L789／L826／L862／L870／L902／L936／L1077／L1181）
// node scripts/loop336-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  // What food / sport do you like? = なんの ～が すき？ like the lesson (loop 291 did the same for L81) — whole blocks
  [3, 82, "おいしい きゅうしょく！ どんな たべものが すき？", "おいしい きゅうしょく！ なんの たべものが すき？"],
  [3, 82, "リコは どんな たべものが すき？", "リコは なんの たべものが すき？"],
  [3, 85, "アンケートの じかん！ どんな スポーツが すき？", "アンケートの じかん！ なんの スポーツが すき？"],
  [3, 85, "つぎの しつもん！ どんな たべものが すき？", "つぎの しつもん！ なんの たべものが すき？"],
  [3, 85, "ハルは どんな たべものが すき？", "ハルは なんの たべものが すき？"],
  // L388: mom = おかあさん everywhere else in the lesson (s6, CONV)
  [13, 388, "わたしは ママに かくの。", "わたしは おかあさんに かくの。"],
  // L789 key phrases worded unlike the lesson
  [27, 789, "\"どのくらい がめんを みてるの？\"", "\"がめんを みる じかんは どのくらい？\""],
  [27, 789, "\"きみは？ どのくらい がめんを みる？\"", "\"きみは？ がめんを みる じかんは どのくらい？\""],
  [27, 789, "\"1じかん たったら、きゅうけいして そとに でるよ。\"", "\"1じかん たったら、きゅうけいして そとに いくよ。\""],
  // L826 It's nice to finally see you! = やっと かおを みて はなせて うれしいよ！
  [28, 826, "\"やあ、レオ！ やっと あえたね！\"", "\"やあ、レオ！ やっと かおを みて はなせて うれしいよ！\""],
  [28, 826, "\"うん！ やっと あえたね！\"", "\"うん！ やっと かおを みて はなせて うれしいよ！\""],
  // L862 I respect your opinion = だいじに する (lesson 大じに する)
  [29, 862, "\"あなたの いけんを たいせつに するよ。わたしは あおが すき。\"", "\"あなたの いけんを だいじに するよ。わたしは あおが すき。\""],
  [29, 862, "\"あなたの いけんも たいせつに するよ。あかも いいね。\"", "\"あなたの いけんも だいじに するよ。あかも いいね。\""],
  // L870 Sharing ideas makes the light brighter! = かんがえを わけあうと、ひかりが もっと あかるく なる！ (whole block)
  [29, 870, "\"かんがえを わかちあうと ひかりが あかるく なる！\"", "\"かんがえを わけあうと、ひかりが もっと あかるく なる！\""],
  [29, 870, "\"どういたしまして！ これからも かんがえを わかちあってね！\"", "\"どういたしまして！ これからも かんがえを わけあってね！\""],
  [29, 870, "\"わたしたちも さびしいよ！ これからも かんがえを わかちあってね！\"", "\"わたしたちも さびしいよ！ これからも かんがえを わけあってね！\""],
  [29, 870, "\"かんがえを わかちあうと ひかりが あかるく なる。わすれないでね！\"", "\"かんがえを わけあうと、ひかりが もっと あかるく なる。わすれないでね！\""],
  // L902 It took many days to get there. / People used to walk to faraway towns.
  [31, 902, "\"そこへ いくのに なんにちも かかったんだね。\"", "\"そこに つくまで なんにちも かかったんだね。\""],
  [31, 902, "\"そこへ いくのに なんにちも かかったと おもう。\"", "\"そこに つくまで なんにちも かかったと おもう。\""],
  [31, 902, "\"むかしの ひとは とおくの まちまで あるいて いたんだよ。\"", "\"むかしの ひとは、とおくの まちまで あるいて いったんだよ。\""],
  [31, 902, "\"むかしの ひとは とおくの まちまで あるいて いたんだよ。ゆっくり だったの！\"", "\"むかしの ひとは、とおくの まちまで あるいて いったんだよ。ゆっくり だったの！\""],
  // L936 Camels can go many days without water. / Their humps store fat, not water.
  [32, 936, "\"まだ だいじょうぶ！ ラクダは みずが なくても なんにちも すごせるんだ。\"", "\"まだ だいじょうぶ！ ラクダは みずを のまずに なんにちも すごせるんだ。\""],
  [32, 936, "\"ラクダは みずが なくても なんにちも すごせるから だよ。\"", "\"ラクダは みずを のまずに なんにちも すごせるから だよ。\""],
  [32, 936, "\"ラクダは みずが なくても なんにちも すごせるから だよ。すごいよね！\"", "\"ラクダは みずを のまずに なんにちも すごせるから だよ。すごいよね！\""],
  [32, 936, "\"ラクダの ほんを よんだよ！ こぶには みずじゃ なくて、しぼうが はいって いるんだ。\"", "\"ラクダの ほんを よんだよ！ こぶに ためて いるのは、みずじゃ なくて しぼうなんだ。\""],
  [32, 936, "\"しってる！ こぶには みずじゃ なくて、しぼうが はいって いるんだよね。\"", "\"しってる！ こぶに ためて いるのは、みずじゃ なくて しぼうなんだよね。\""],
  // L1077 bring our own bottles = じぶんの ボトルを (lesson), plastic bag = プラスチックの ふくろ (lesson s6)
  [36, 1077, "かいこうの そこに ビニールぶくろが あるの！", "かいこうの そこに プラスチックの ふくろが あるの！"],
  [36, 1077, "\"プラスチックを へらして、じぶんの すいとうを もって いけるよ。\"", "\"プラスチックを へらして、じぶんの ボトルを もって いけるよ。\""],
  [36, 1077, "\"じぶんの すいとうを もって いけるよ。たとえば、", "\"じぶんの ボトルを もって いけるよ。たとえば、"],
  // L1181 free time = ひまな とき, I like swimming = およぐのが すき (lesson)
  [40, 1181, "T(\"What do you like doing in your free time?\", \"じゆうな じかんには なにを するのが すき ですか？\"", "T(\"What do you like doing in your free time?\", \"ひまな ときは なにを するのが すき ですか？\""],
  [40, 1181, "[\"What do you like doing in your free time?\", \"じゆうな じかんには なにを するのが すき ですか？\"", "[\"What do you like doing in your free time?\", \"ひまな ときは なにを するのが すき ですか？\""],
  [40, 1181, "\"すいえいが すき です。まいしゅうまつ プールに いきます。\"", "\"およぐのが すき です。まいしゅうまつ プールに いきます。\""],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */const S = (n) => `teacher.segments.${n}.subtitleJa`;
const J = S;
const C = (n) => `conversation.lines.${n}.ja`;

export const OPS = [
  // L130 s17: appended board lines glossed as a broken 「いまは はれ。」「あめ。」
  [130, S(17), "さいごに「いまは はれ。」「あめ。」", "さいごに「いまは はれ。そとで おにごっこ しよう！」「あめだね。なかで トランプを しよう。」"],
  // L554 s8: example list drops Sure. Here you are. and half of the Sorry line
  [554, S(8), "「ごめんね、いま つかっているの。」", "「いいよ。はい、どうぞ。」「ごめんね、いま つかってるの。わたしの あとで つかって いいよ。」"],
  // L554 s1: goal sentences read aloud with no Japanese
  [554, S(1), "May I use this hammer? Sure. Here you are。", "「この かなづちを つかっても いいですか？ ― いいよ。はい、どうぞ。」"],
  // L554 s19: quiz answer read aloud with no Japanese
  [554, S(19), "You can use it after me。やさしくて", "You can use it after me.（ごめんね、いま つかってるの。わたしの あとで つかって いいよ。） やさしくて"],
  // L82 s7 / L85 s6 s7: speaker names missing (the step before names them)
  [82, S(7), "「わたしも！ リコは？」「おすしが すき。」", "キコちゃん「わたしも！ リコは？」 リコちゃん「おすしが すき。」"],
  [85, S(6), "「なんの たべものが すき？」「ピザが すき。", "リコちゃん「なんの たべものが すき？」 ハルくん「ピザが すき。"],
  [85, S(7), "「ありがとう！ キコは なんの たべものが すき？」「おすしが すき。", "リコちゃん「ありがとう！ キコは なんの たべものが すき？」 キコちゃん「おすしが すき。"],
  // L85 s20: voice ends with both questions + today's sentence; subtitle quotes only the last
  [85, S(20), "きょうの ぶん「サッカーと ピザが すき。」", "きょうの ぶん「なんの スポーツが すき？」「なんの たべものが すき？」「サッカーと ピザが すき。」"],
  // L373 s20: voice ends with She gets up at four in the morning. — no Japanese
  [373, S(20), "おはなし してね。またね！", "おはなし してね。またね！ きょうの ぶん「かのじょは あさ 4じに おきます。」"],
  // L190 s8: Q ― A board split over two 「」
  [190, S(8), "「たんじょうびは いつ？」「たんじょうびは 6がつ ふつか。」", "「たんじょうびは いつ？ ― たんじょうびは 6がつ ふつか。」"],
  // L252 s8 / s20: today's sentences worded unlike s14/s16/school (エジプトへ, ピザを)
  [252, S(8), "「どうして エジプトに いきたいの？」", "「どうして エジプトへ いきたいの？」"],
  [252, S(8), "「イタリアで ピザが たべたい。」", "「イタリアで ピザを たべたい。」"],
  [252, S(20), "「イタリアで ピザが たべたい。」", "「イタリアで ピザを たべたい。」"],
  // L388 s8: examples worded unlike s13/s14/school
  [388, S(8), "「この まちには おおきな とうだいが あるよ。」「ここの ひとたちは とても はやく おきるよ。」", "「この まちには おおきな とうだいが あります。」「ここの ひとたちは とても はやおきです。」"],
  // L609 today's sentence worded unlike the rest of the lesson; s8/s20 endings miss "On the left, there's ～."
  [609, "teacher.segments.1.subtitleJa", "きょうの 文「これは おきにいりの ポスター。」", "きょうの 文「これが おきにいりの ポスターだよ。」"],
  [609, "teacher.segments.8.subtitleJa", "たとえば「わたしの へやを あんない するね。」「これが わたしの おきにいり。」", "たとえば「へやを みせるね。」「ひだりに ～が あるよ。」「これが おきにいりの ～だよ。」"],
  [609, "teacher.segments.20.subtitleJa", "きょうの 文「これが わたしの おきにいり。」", "きょうの 文「ひだりに ～が あるよ。」「これが おきにいりの ～だよ。」"],
  // L680 one board sentence split over two 「」; 金ぞく vs きんぞく
  [680, "teacher.segments.1.subtitleJa", "「プラスチックで できて いる？」「ううん、ちがうよ。」", "「プラスチックで できて いる？ ― ううん、ちがうよ。」"],
  [680, "teacher.segments.16.subtitleJa", "「プラスチックで できて いる？」「ううん、ちがうよ。」", "「プラスチックで できて いる？ ― ううん、ちがうよ。」"],
  [680, "teacher.segments.20.subtitleJa", "きょうの 文「ガラスと 金ぞくで できて いるよ。」「プラスチックで できて いる？」「ううん、ちがうよ。」", "きょうの 文「ガラスと きんぞくで できて いるよ。」「プラスチックで できて いる？ ― ううん、ちがうよ。」"],
  // L789 Here's-the-point examples worded unlike the lesson sentences
  [789, "teacher.segments.8.subtitleJa", "たとえば「1にち 1じかん ゲームを する。」「1じかん たったら きゅうけいして そとに でる。」", "たとえば「1にち 1じかん テレビゲームを するよ。」「1じかん たったら、きゅうけいして そとに いくよ。」"],
  // L826 point examples + ごめんね vs ごめん
  [826, "teacher.segments.8.subtitleJa", "たとえば「やっと あえて うれしい！」「きこえる？」「もう いちど いって もらえますか？」", "たとえば「やっと かおを みて はなせて うれしいよ！」「きこえる？」「もう いちど いって くれる？」"],
  [826, "teacher.segments.19.subtitleJa", "「ごめんね、もう いちど いって くれる？」", "「ごめん、もう いちど いって くれる？」"],
  [826, "teacher.segments.20.subtitleJa", "「ごめんね、もう いちど いって くれる？」", "「ごめん、もう いちど いって くれる？」"],
  // L870 one sentence split over two 「」; Riko's line called きょうの 文; ペルせんちょう vs ペル船長; Emma's line in 3 pieces
  [870, "teacher.segments.1.subtitleJa", "きょうの 文「ありがとう、ペル船長！」「ありがとう、アンカー！」", "きょうの 文「ありがとう、ペル船長！ ありがとう、アンカー！」"],
  [870, "teacher.segments.6.subtitleJa", "ペル船長への プレゼント。」", "ペル船長への プレゼント。みんなは どう おもう？」"],
  [870, "teacher.segments.6.subtitleJa", " きょうの 文「どう おもう？」", ""],
  [870, "teacher.segments.8.subtitleJa", "「ひかりの すじを 見て！」「とおくに かがやく まちが ある。」「みらい都市だ！」", "わたし「それに ひかりの すじを 見て！ とおくに かがやく まちが あるわ。みらい都市よ！」"],
  [870, "teacher.segments.20.subtitleJa", "「ありがとう、ペルせんちょう！ ありがとう、アンカー！」", "「ありがとう、ペル船長！ ありがとう、アンカー！」"],
  // L902 wrap: today's sentence worded unlike the lesson, second board sentence + words not glossed
  [902, "teacher.segments.20.subtitleJa", "きょうの 文「むかしの 人は とおくの まちまで あるいて 行った。」", "きょうの 文「むかしの 人は、とおくの まちまで あるいて いったんだ。」「そこに つくまで なんにちも かかったんだ。」 exploration、preparation。"],
  // L936 goal: today's sentence worded unlike the lesson
  [936, "teacher.segments.1.subtitleJa", "きょうの 文「こぶに ためて いるのは、みずじゃ なくて しぼう。」", "きょうの 文「こぶに ためて いるのは、みずじゃ なくて しぼうなんだよ。」"],
  // L1077 Q ― A split over two 「」
  [1077, "teacher.segments.16.subtitleJa", "「子どもに なにが できる？」「プラスチックを", "「子どもに なにが できる？ ― プラスチックを"],
  // L1181 two-speaker Q ― A split over two 「」; s17 ending quoted only the last sentence of the board
  [1181, "teacher.segments.16.subtitleJa", "「どうぞ すわって ください。」「ありがとう ございます。」", "「どうぞ すわって ください。 ― ありがとう ございます。」"],
  [1181, "teacher.segments.17.subtitleJa", "「ひまな ときは なにを するのが すき？」「およぐのが すき。」 きょうの 文「まいしゅうまつ プールに いくよ。」", "「ひまな ときは なにを するのが すき？ ― およぐのが すき。」 きょうの 文「ひまな ときは なにを するのが すき？ ― およぐのが すき。まいしゅうまつ プールに いくよ。」"],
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
