// ループ 338: 2 しゅうめ ランダム QA（22 レッスン）の なおし（声 0・字幕 ＋ ロールプレイ 日本語）
//  - めあて・英語に 日本語を（L149／L482／L588／L993）・はなす 人の なまえ（L838／L879／L910／L1193）・1 つの 文を 1 つの 「」に（L177／L743）
//  - きょうの 文・ポイントを レッスンの ことばに（L149／L177／L482／L588／L792／L838／L866／L910／L956／L1193）・訳の まちがい（L216／L217／L482）
//  - ロールプレイ 日本語を レッスンの ことばに（L341／L482／L1100）
// node scripts/loop338-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  // L341: six thirty = 6じはん while school/s1/s6/s15/CONV teach 6じ30ぷん (fix all "thirty" lines of the block)
  [12, 341, "\"6じはんに おきるよ。\"", "\"6じ30ぷんに おきるよ。\""],
  [12, 341, "6じはんに おきるよ！", "6じ30ぷんに おきるよ！"],
  [12, 341, "7じはんに がっこうへ いくよ。", "7じ30ぷんに がっこうへ いくよ。"],
  // L482: What are you going to do this weekend? / I'm going to ～. without よてい (school/s6/s14/s15/CONV: こんしゅうまつ、なにを する よてい？ / ～ よていだよ)
  [17, 482, "いいね！ しゅうまつは なにを するの？", "いいね！ こんしゅうまつは なにを する よてい？"],
  [17, 482, "\"しゅうまつは なにを するの？\"", "\"こんしゅうまつは なにを する よてい？\""],
  [17, 482, "\"サッカーを するよ。\"", "\"サッカーを する よていだよ。\""],
  [17, 482, "\"ほんを よむよ。\"", "\"ほんを よむ よていだよ。\""],
  [17, 482, "\"〇〇 を するよ。\"", "\"〇〇 を する よていだよ。\""],
  [17, 482, "わたしも かくよ！", "わたしも かく よていだよ！"],
  [17, 482, "あしたの あさは なにを するの？", "あしたの あさは なにを する よてい？"],
  [17, 482, "\"はやく おきるよ。\"", "\"はやく おきる よていだよ。\""],
  [17, 482, "\"ひのでを みるよ。きみは？\"", "\"ひのでを みる よていだよ。きみは？\""],
  // L1100: key phrase "Let's share our story ideas!" = 見せあおう in the whole lesson; role-play said みんなで はなそう (both lines)
  [37, 1100, "\"おはなしの アイデアを みんなで はなそう！\"", "\"ものがたりの アイデアを みせあおう！\""],
  [37, 1100, "それから おはなしの アイデアを みんなで はなそう！", "それから ものがたりの アイデアを みせあおう！"],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */const S = (n) => `teacher.segments.${n}.subtitleJa`;
const J = S;
const C = (n) => `conversation.lines.${n}.ja`;

export const OPS = [
  // L177 s8: board "First, I study math. Then, I eat lunch." split over two 「」, Then = つぎに (s14/s6/school/CONV: それから), としょしつに vs へ
  [177, "teacher.segments.8.subtitleJa", "「ひるごはんの あと、としょしつに いく。」「まず、さんすうを べんきょう する。」「つぎに、ひるごはんを たべる。」", "「ひるごはんの あと としょしつへ いく。」「まず、さんすうを べんきょうする。それから、ひるごはん。」"],
  // L177 s20: today's sentences worded unlike s14/s15 (つぎに きゅうしょく, おひるの あとは … に)
  [177, "teacher.segments.20.subtitleJa", "「まず、さんすうを べんきょう する。」「つぎに、きゅうしょくを たべる。」「おひるの あとは としょしつに いく。」", "「まず、さんすうを べんきょうする。それから、ひるごはん。」「ひるごはんの あと としょしつへ いく。」"],
  // L482 s19: today's sentence worded unlike school/s14 (こんしゅうまつ、なにを する よてい？)
  [482, "teacher.segments.19.subtitleJa", "「こんどの しゅうまつ、なにを するの？」", "「こんしゅうまつ、なにを する よてい？」"],
  // L482 s18: answer gloss uses つもりです (lesson: よてい), 本 vs ほん in s6
  [482, "teacher.segments.18.subtitleJa", "「本を よむ つもりです。」", "「ほんを よむ よていだよ。」"],
  // L482 s1: goal English with no Japanese (and a Japanese 。 after English)
  [482, "teacher.segments.1.subtitleJa", "What are you going to do this weekend? I'm going to clean my room。ききかえす ときは How about you?", "What are you going to do this weekend?（こんしゅうまつ、なにを する よてい？） I'm going to clean my room.（へやを そうじする よていだよ。） ききかえす ときは How about you?（あなたは？）"],
  // L149 s20: spoken "It's eight o'clock. Let's go!" has no Japanese; today's sentence differs from s14/s8 (もってるよ vs もってる)
  [149, "teacher.segments.20.subtitleJa", "じゅんび できたね。nd・lk", "じゅんび できたね。「8じだ。いこう！」 nd・lk"],
  [149, "teacher.segments.20.subtitleJa", "「えんぴつと じょうぎを もってるよ。」", "「えんぴつと じょうぎを もってる。」"],
  // L149 s1: goal English with no Japanese
  [149, "teacher.segments.1.subtitleJa", "きょうの ゴール：ようび", "きょうの ゴール：「げつようびだよ。しゅくだい もった？」「えんぴつと じょうぎを もってる。」 ようび"],
  // L588 s20: today's sentences written unlike s14/s15 (spacing, missing よ)
  [588, "teacher.segments.20.subtitleJa", "「まいにち れんしゅう して いるよ。」「ハルくんは たいこを たたいて いて、リコちゃんは うたって いる。」", "「まいにち れんしゅう しているよ。」「ハルくんは たいこを たたいていて、リコちゃんは うたっているよ。」"],
  // L588 s1: goal English with no Japanese
  [588, "teacher.segments.1.subtitleJa", "We're practicing every day. Haru is playing the drum, and Riko is singing.「いま している」", "We're practicing every day.（まいにち れんしゅう しているよ。） Haru is playing the drum, and Riko is singing.（ハルくんは たいこを たたいていて、リコちゃんは うたっているよ。）「いま している」"],
  // L217 s8: board "What would you like to drink? ― I'd like orange juice." glossed with ください (school/s16: ― オレンジジュース。)
  [217, "teacher.segments.8.subtitleJa", "「のみものは なにに しますか？ ― オレンジジュースを ください。」", "「のみものは なにに しますか？ ― オレンジジュース。」"],
  // L216 s8: What would you like? glossed なにに しますか (school/s15/s6/CONV: なにに なさいますか)
  [216, "teacher.segments.8.subtitleJa", "What would you like?（なにに しますか？）", "What would you like?（なにに なさいますか？）"],
  // L743 s16: question and answer of one "Q ― A" board split over two 「」
  [743, S(16), "「ほんとうに？」「うん。わたしたちは", "「ほんとうに？ ― うん。わたしたちは"],
  // L792: "What's something you've done for a long time?" worded one way (s1/s6/s16/s17/s20)
  [792, S(8), "さいごに「ながく つづけて いる ことは なに？」", "さいごに「ながい あいだ して いる ことは なに？」"],
  [792, S(20), "さいごに「7さいから からてを して いるよ。」", "さいごに「7さいの ときから からてを して いるよ。」"],
  // L838 s7: Haru's board line "Write about meals, too." had no speaker (read as Ms. Emma)
  [838, S(7), "「ごはんの ことも かこう。」 ハルくん「日本の", "ハルくん「ごはんの ことも かこう。日本の"],
  // L838 s1/s20: today's sentences worded unlike s14-s16 (四つ/夏/人, ある/いう, "It means" split off)
  [838, S(1), "「わたしの まちでは なつに おおきな おまつりが ある。」「日本の ひとは ごはんの まえに いただきますと いう。」", "「わたしの まちでは、なつに 大きな おまつりが あります。」「日本の ひとは ごはんの まえに いただきますと いいます。たべものに ありがとうと いう いみです。」"],
  [838, S(20), "「日本には 四つの きせつが ある。」「わたしの まちでは、夏に 大きな おまつりが ある。」「日本の 人は ごはんの まえに いただきますと いう。」「たべものに ありがとう と いう いみ。」", "「日本には 4つの きせつが あります。」「わたしの まちでは、なつに 大きな おまつりが あります。」「日本の ひとは ごはんの まえに いただきますと いいます。たべものに ありがとうと いう いみです。」"],
  // L866 s1/s20: today's sentence worded unlike school/s6/s15/s19
  [866, S(1), "たとえば「れんしゅうで じょうずに なるから、あった ほうが いいと おもう。」", "たとえば「あった ほうが いいと おもう。れんしゅうすると じょうずに なるから。」"],
  [866, S(20), "「れんしゅうで 上手に なるから、あった ほうが いいと 思う。」「いいたい ことは わかるけど、やすむ 時間も ひつようだよ。」", "「あった ほうが いいと おもう。れんしゅうすると じょうずに なるから。」「いいたい ことは わかるけど、やすむ じかんも ひつようだよ。」"],
  // L879 s7: Birimo's "That's right!" glossed as きょうの 文
  [879, S(7), "きょうの 文「せいかい！」", "ビリモ「せいかい！」"],
  // L910 s18: Haru's guide line glossed as きょうの 文 (and only half of it)
  [910, S(18), "きょうの 文「こちらへ どうぞ。」", "ハルくん「それから この おしろは 1600ねんに たてられました。こちらへ どうぞ。」"],
  // L910 s21: today's sentence worded unlike school/s1/s6/s15
  [910, S(21), "「これは 5000年ほど まえ、りょうりに つかわれて いた。」", "「これは やく 5000ねん まえに りょうりに つかわれて いたんです。」"],
  // L956 s1/s19/s20: today's sentences worded unlike s14-s16 (よもう/よんでね, 思った/おもった, 鳥/とり)
  [956, S(1), "みどりの しょくぶつと 鳥を 見たから。」", "みどりの しょくぶつと とりを 見たからだよ。」"],
  [956, S(19), "こたえは B！ みどりの しょくぶつと 鳥を 見たから。", "こたえは B！ みどりの しょくぶつと とりを 見たから。"],
  [956, S(19), "さいごに「どうして リナは 水が あると 思ったの？ ― みどりの しょくぶつと 鳥を 見たから。」", "さいごに「どうして リナは 水が あると おもったの？ ― みどりの しょくぶつと とりを 見たからだよ。」"],
  [956, S(20), "きょうの 文「水を 見つけた 女の子の おはなしを よもう。」「どうして リナは 水が あると 思ったの？ ― みどりの しょくぶつと 鳥を 見たから。」「この おはなしから わかる ことは？ ― よく 見れば、こたえは 見つかる。」", "きょうの 文「水を みつけた 女の子の おはなしを よんでね。」「どうして リナは 水が あると おもったの？ ― みどりの しょくぶつと とりを 見たからだよ。」「この おはなしから わかる ことは なに？ ― よく 見れば、こたえが 見つかる。」"],
  // L993 s1: board "Seat 14A" read at the end with no Japanese
  [993, S(1), "ざせきの ばんごうも よもう！", "ざせきの ばんごうも よもう！ たとえば「14A の せき」。"],
  // L1193 s8: Birimo's and Haru's board lines without speaker names; "Mistakes help us learn." worded unlike school/s1/s20
  [1193, S(8), "「まちがいから まなべる。ぼくは つづけたんだ。」", "「まちがいは まなびに なる。ぼくは つづけたんだ。」"],
  [1193, S(8), "「いい スタートだね！」「わたしたち みんなに いえる ことだね。」「たくさん まちがえたけど、つづけたよ。」", "ビリモ「いい スタートだね！ ぼくたち みんなに いえる ことだね。」 ハルくん「たくさん まちがえたけど、つづけたよ。」"],
  [1193, S(16), "「まちがいから まなべる。」", "「まちがいは まなびに なる。」"],
  // L1193 s20: today's first line worded unlike s1/s7/s14
  [1193, S(20), "「6 年前、わたしは 英語を まったく 知らなかった。」", "「6 年 まえ、わたしは 英語を ぜんぜん しらなかった。」"],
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
