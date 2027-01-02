// ループ 326: 2 しゅうめ ランダム QA（22 レッスン）の なおし（声 0・字幕 ＋ ロールプレイ 日本語）
//  - L441 We're ～ing を「いま している」に・L369 Yes, she does!・L335／L119／L445 きょうの 文・「」
//  - L988 s6／L1113 s6 話す 人と じゅんばん・L931／L661／L994／L996／L1113 まとめを レッスンの ほかと おなじに
//  - ロールプレイ 日本語（L109／L119／L268／L301／L335／L715／L996／L1007／L1113）
// node scripts/loop326-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  // L109: Come with me! = いっしょに おいで！ in the lesson (school, s6, s8, s14, CONV); RP says いっしょに きて！ (all 3 lines)
  [4, 109, "\"いっしょに きて！\"", "\"いっしょに おいで！\""],
  [4, 109, "ふくろうさん、いっしょに きて！", "ふくろうさん、いっしょに おいで！"],
  [4, 109, "ねずみだよ。いっしょに きて！", "ねずみだよ。いっしょに おいで！"],
  // L119: Any questions? = しつもんは ありますか？ in the lesson
  [4, 119, "しつもんは ある？", "しつもんは ありますか？"],
  // L268: Good job! = よく できました／よく できたね in the lesson (s16, s19, CONV "キコ、よく できたね！")
  [9, 268, "ビリモ、じょうず！", "ビリモ、よく できたね！"],
  // L301: What's your best memory? = いちばんの おもいでは なに？ in the lesson (s1, s6, s14, CONV)
  [11, 301, "きみの いちばんの おもいでは？", "きみの いちばんの おもいでは なに？"],
  [11, 301, "\"いちばんの おもいでは？\"", "\"いちばんの おもいでは なに？\""],
  // L335: "This is my friend." = これは (used for things) → こちらは for a person
  [12, 335, "これは わたしの ともだち。とても やさしいよ。", "こちらは わたしの ともだち。とても やさしいよ。"],
  [12, 335, "これは わたしの ともだち。うたが とても じょうずなの。", "こちらは わたしの ともだち。うたが とても じょうずなの。"],
  // L715: Then = つぎに and the market = マーケット everywhere in the lesson (school, s1, s6, s15-16, s20, CONV); RP used それから / いちば
  [24, 715, "\"それから なにを する？\"", "\"つぎに なにを する？\""],
  [24, 715, "\"それから、こおりの きゅうでんに いきます。\"", "\"つぎに、こおりの きゅうでんに いきます。\""],
  [24, 715, "\"それから、クリスタル・ミュージアムに いきます。\"", "\"つぎに、クリスタル・ミュージアムに いきます。\""],
  [24, 715, "\"さいごに、いちばで おひるごはんを たべます。\"", "\"さいごに、マーケットで おひるを たべます。\""],
  [24, 715, "\"いちばで おひるごはん！ おいしそう！\"", "\"マーケットで おひるごはん！ おいしそう！\""],
  // L996: "Are you warm enough?" glossed as さむく ないですか？ so the answers ううん、ちょっと さむいです / あんまり あたたかく ないです read backwards
  [34, 996, "\"だいじょうぶ ですか？ さむく ないですか？\"", "\"だいじょうぶ ですか？ じゅうぶん あたたかい ですか？\""],
  // L1007: key phrases worded unlike the lesson (こわれて います / しらべて いただけますか / すぐに 人を いかせます); いるようです adds "seems"
  [34, 1007, "\"もしもし、512ごうしつ です。ざんねん ですが、エアコンが こわれて いるようです。\"", "\"もしもし、512ごうしつ です。ざんねん ですが、エアコンが こわれて います。\""],
  [34, 1007, "\"もしもし。ざんねん ですが、エアコンが こわれて いるようです。\"", "\"もしもし。ざんねん ですが、エアコンが こわれて います。\""],
  [34, 1007, "\"はい、とても あつい です。みに きて もらえますか？\"", "\"はい、とても あつい です。しらべて いただけますか？\""],
  [34, 1007, "\"はい。みに きて もらえますか？\"", "\"はい。しらべて いただけますか？\""],
  [34, 1007, "\"もうしわけ ありません。すぐに だれかを むかわせます！\"", "\"もうしわけ ありません。すぐに ひとを いかせます！\""],
  [34, 1007, "right away.\", \"もうしわけ ありません。すぐに だれかを むかわせます。\"", "right away.\", \"もうしわけ ありません。すぐに ひとを いかせます。\""],
  [34, 1007, "\"たいへん！ もうしわけ ありません。すぐに だれかを むかわせます。\"", "\"たいへん！ もうしわけ ありません。すぐに ひとを いかせます。\""],
  // L1113: today's key sentence lost だけ (a little annoyed ... just)
  [38, 1113, "\"ちょっと イライラ してる。おこっては いないよ。\"", "\"ちょっと イライラ してる だけ。おこっては ないよ。\""],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */const S = (n) => `teacher.segments.${n}.subtitleJa`;
const J = S;
const C = (n) => `conversation.lines.${n}.ja`;

export const OPS = [
  // L119 s15: question and answer of one "Q ― A" board split over two 「」
  [119, S(15), "「なにいろが すき？」「みどりが すき。」", "「なにいろが すき？ ― みどりが すき。」"],
  // L119 s19: wrap voice reads Do you like frogs? What color do you like? (+ board Any questions?) with no Japanese
  [119, S(19), "しつもん してみてね。バイバイ！", "しつもん してみてね。バイバイ！ きょうの ぶん「かえるは すき？」「なにいろが すき？」「しつもんは ありますか？」"],
  // L335 s8/s20: today's sentences split / casual, unlike s14-s16 + school (polite, one 「」 per board item)
  [335, S(8), "「こんにちは、わたしは リコ。」「ほんが すき。」「あなたは わたしの なかよし。」「かれは やさしくて、かのじょは おもしろい。」", "「こんにちは、わたしは リコです。ほんが すきです。」「あなたは わたしの なかよしです。」「かれは やさしくて、かのじょは おもしろいです。」"],
  [335, S(20), "「こんにちは、わたしは リコ。」「ほんが すき。」「あなたは わたしの なかよし。」「かれは やさしくて、かのじょは おもしろい。」", "「こんにちは、わたしは リコです。ほんが すきです。」「あなたは わたしの なかよしです。」「かれは やさしくて、かのじょは おもしろいです。」"],
  // L369 s8: today's sentences worded unlike s15/s16 + school
  [369, S(8), "「うん、すきだよ。ねこを 12ひき かって いるよ！」「かれは ミルクを のむ？ ― ううん、のまないよ。」", "「はい、すきです。ねこを 12ひき かっています！」「かれは ミルクを のみますか。 ― いいえ、のみません。」"],
  // L369 s7 + conversation line 5: "Yes, she does!" glossed as すきみたい (hedged) — the lesson's answer is a clear yes
  [369, S(7), "ビリモ「すきみたい！", "ビリモ「うん、すきだよ！"],
  [369, C(5), "すきみたい！", "うん、すきだよ！"],
  // L441 s6 + conversation 1/2: "We're staying inside." / "We're playing cards." glossed as let's (～ましょう／しよう), but the lesson teaches we're ～ing = いま している
  [441, S(6), "わたし「だいじょうぶ。なかに いましょう。", "わたし「だいじょうぶ。わたしたちは なかに いるわ。"],
  [441, S(6), "ハルくん「いいね！ トランプを しよう。", "ハルくん「いいね！ トランプを しているよ。"],
  [441, C(1), "だいじょうぶ。なかに いましょう。", "だいじょうぶ。わたしたちは なかに いるわ。"],
  [441, C(2), "いいね！トランプを しよう。", "いいね！トランプを しているよ。"],
  // L441 s8: today's sentence worded unlike s15 + school
  [441, S(8), "「わたしたちは テントで トランプを しているよ。」", "「わたしたちは テントの なかで トランプを しています。」"],
  // L445 s19: answer gloss drops わたしは and differs from the rest of the lesson (RP, s14)
  [445, S(19), "「きょう、にっきを かいて います。」", "「きょう、わたしは にっきを かいています。」"],
  // L661 s8: the question is worded unlike every other step (s1/s6/s16/CONV: かがくしゃは ここで なにを するの？). owner: loop265 line 294
  [661, S(8), "さいごに「ここで かがくしゃは なにを するの？」", "さいごに「かがくしゃは ここで なにを するの？」"],
  // L661 s20: today's sentence worded unlike s15 / school / CONV. owner: loop266 line 353
  [661, S(20), "きょうの 文「なかは あたたかくて、みどりで いっぱい。」", "きょうの 文「なかは あたたかくて みどりで いっぱいだね。」"],
  // L931 s8/s20: Q ― A worded unlike s16 / school (どのくらい あめ … 1ねん), s20 answer unlike s15 (さばくに いるんだよ). owner: loop267 lines 255-256
  [931, S(8), "たとえば「ここでは どれくらい 雨が ふるの？ ― ほとんど ふらないよ。1年に 2、3かい くらいかな。」", "たとえば「ここでは どのくらい あめが ふるの？ ― ほとんど ふらないよ。1ねんに 2、3かい くらいかな。」"],
  [931, S(20), "きょうの 文「ここは どこ？ ― たいようの さばくだよ。」「ここでは どれくらい 雨が ふるの？ ― ほとんど ふらないよ。1年に 2、3かい くらいかな。」", "きょうの 文「ここは どこ？ ― たいようの さばくに いるんだよ。」「ここでは どのくらい あめが ふるの？ ― ほとんど ふらないよ。1ねんに 2、3かい くらいかな。」"],
  // L931 s19: today's sentence worded unlike s14 / school. owner: loop269 line 528
  [931, S(19), "きょうの 文「ここは ほとんど あめが ふらない。」", "きょうの 文「ここでは、あめが ほとんど ふらないんだ。」"],
  // L988 s6: no speaker names (Emma asks, Haru answers twice), and the board line read at the END of the voice sat at the start. owner: loop251 line 97
  [988, S(6), "「やくそくを はっぴょう しあおう。ハル、あなたの ぼうさいの やくそくは なに？」「まいつき ひじょう もちだし ぶくろを チェックする ことを やくそくします。」「なにを チェックするの？」「水と たべものと かいちゅうでんとうを チェックするよ。」", "わたし「ハル、あなたの ぼうさいの やくそくは なに？」 ハルくん「まいつき ひじょう もちだし ぶくろを チェックする ことを やくそくします。」 わたし「なにを チェックするの？」 ハルくん「水と たべものと かいちゅうでんとうを チェックするよ。」 さいごに「やくそくを はっぴょう しあおう。ハル、あなたの ぼうさいの やくそくは なに？」"],
  // L988 s19: check = チェック everywhere else in the lesson (たしかめる only here)
  [988, S(19), "「かいちゅうでんとうを たしかめると やくそくします。」", "「かいちゅうでんとうを チェックする ことを やくそくします。」"],
  // L988 s20: safety promise = ぼうさいの やくそく (s1/s6/s15/title), wording unlike s14-s16. owner: loop267 line 318
  [988, S(20), "きょうの 文「毎月 ひじょう もちだし ぶくろを チェック する ことを やくそく します。」「あなたの あんぜんの やくそくは？ ― リュックに ふえを 入れて おく ことを やくそく します。」「水と 食べものと かいちゅうでんとうを チェック します。」", "きょうの 文「まいつき ひじょう もちだし ぶくろを チェックする ことを やくそくします。」「あなたの ぼうさいの やくそくは なに？ ― リュックに ふえを 入れて おく ことを やくそくするよ。」「水と たべものと かいちゅうでんとうを チェックするよ。」"],
  // L994 s19: today's sentence worded unlike s1/s13/s14 (ごとうじょう いただいて います / でる). owner: loop267 line 323
  [994, S(19), "きょうの 文「205びんは ただいま 23B ゲートで とうじょう ちゅうです。」「わたしたちの ひこうきは なんじに 出るの？ ― 10じ45ふんに 出るよ。」", "きょうの 文「205びんは ただいま 23B ばんゲートで ごとうじょう いただいて います。」「わたしたちの ひこうきは なんじに でるの？ ― 10じ45ふんに でるよ。」"],
  // L996 s19: answer worded unlike s7/s15/school (かんだり). owner: loop267 line 325
  [996, S(19), "あくびを したり、ものを かんだり して みて。」", "あくびを したり、かんだり して みて。」"],
  // L1113 s6: Birimo's "Hey! Biscuit, come back!" is voiced at the END (board appended), subtitle had it second. owner: loop251 line 141
  [1113, S(6), "ビスケットが くつしたを もって にげて いくよ。ビリモ「おーい！ ビスケット、もどって きて！ それ ぼくの くつした！」ビスケットに とっては あそびなの！ くつしたは びしょびしょで もどって きた。ビリモ「ちょっと イライラ してる だけ。おこっては ないよ。」", "ビスケットが くつしたを もって にげて いくよ。ビスケットに とっては あそびなの！ くつしたは びしょびしょで もどって きた。ビリモ「ちょっと イライラ してる だけ。おこっては ないよ。」 さいごに ビリモ「おーい！ ビスケット、もどって きて！ それ ぼくの くつした！」"],
  // L1113 s18: today's sentence worded unlike s17 / s1 / s21. owner: loop264 line 141
  [1113, S(18), "きょうの 文「おこった ときは、ふかく いきを すうよ。」", "きょうの 文「おこった ときは、ふかく 息を すうんだ。」"],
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
