// ループ 327: 2 しゅうめ ランダム QA（22 レッスン）の なおし（声 0・字幕 ＋ ロールプレイ 日本語）
//  - L124 See you later を「またあとでね」に そろえる・L337 うまく つかえない・L695 どう しましたか
//  - 1つの 文を 2つの 「」に わけない（L60／L287／L329／L567／L840／L1092）・L843 s19 ボードの 文 ぜんぶ
//  - きょうの 文・まとめを レッスンの ほかと おなじに（L529／L914／L1123／L1042／L717／L840）・L39 話す 人
//  - ロールプレイ 日本語（L124／L840／L885／L949／L1123）
// node scripts/loop327-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  [5, 124, "アディオスって いうよ。アディオス！ またね！", "アディオスって いうよ。アディオス！ またあとでね！"],
  [5, 124, "\"またね。\", \"Adios! See you!\"", "\"またあとでね。\", \"Adios! See you!\""],
  [5, 124, "\"アディオス！ またね！\", \"Ha ha!", "\"アディオス！ またあとでね！\", \"Ha ha!"],
  [5, 124, "たのしんでね！ またね！", "たのしんでね！ またあとでね！"],
  [5, 124, "ありがとう！ またね！", "ありがとう！ またあとでね！"],
  [5, 124, "またね、ビリモ！", "またあとでね、ビリモ！"],
  [5, 124, "\"またね！ また きてね！\"", "\"またあとでね！ また きてね！\""],
  // L840: the stage message without わたしたちの / だよ (only line of the block with the key phrase)
  [28, 840, "ことばは ちがうけど、こころは おなじ。", "わたしたちの ことばは ちがうけど、こころは おなじだよ。"],
  // L885: bags = にもつ in the whole lesson (ふくろ only here); Let me show you how it works = どう うごくか
  [30, 885, "おとしよりが ふくろを はこぶ", "おとしよりが にもつを はこぶ"],
  [30, 885, "おもい ふくろを もって", "おもい にもつを もって"],
  [30, 885, "うごきかたを おみせします。", "どう うごくか おみせします。"],
  // L949: the land = りくち in the whole lesson (りく only in the role-play) — all 4 lines
  [32, 949, "ちきゅうの りく ぜんぶ なの", "ちきゅうの りくち ぜんぶ なの"],
  [32, 949, "りくの おおきな ぶぶん", "りくちの おおきな ぶぶん"],
  [32, 949, "\"りくの やく 30パーセントが", "\"りくちの やく 30パーセントが"],
  [32, 949, "わあ！ りくの やく 30パーセントが", "わあ！ りくちの やく 30パーセントが"],
  // L1123: What could you have done differently? = どう すれば よかったと 思う？ in the lesson — both lines
  [38, 1123, "\"ちがう やりかたで できた ことは ある？\"", "\"どう すれば よかったと おもう？\""],
  [38, 1123, "カードを みて。ちがう やりかたで できた ことは ある？", "カードを みて。どう すれば よかったと おもう？"],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */const S = (n) => `teacher.segments.${n}.subtitleJa`;
const J = S;
const C = (n) => `conversation.lines.${n}.ja`;

export const OPS = [
  // L39 s5: who says which line (Emma / Haru) — only Kiko was named
  [39, "teacher.segments.5.subtitleJa", "「この レモンを たべてみて。」「すっぱい！」「あはは！ この いちごは どう？」「うーん、あまい。おいしい！」", "エマせんせい「この レモンを たべてみて。」 ハルくん「すっぱい！」 エマせんせい「あはは！ この いちごは どう？」 ハルくん「うーん、あまい。おいしい！」 "],
  // L39 s6: appended board "It's sweet." = あまいね。 in this lesson; たとえば after "I want" read as an I want example
  [39, "teacher.segments.6.subtitleJa", " たとえば「あまい！」", " きょうの ぶん「あまいね。」"],
  // L60 s6: one board sentence split into two 「」
  [60, "teacher.segments.6.subtitleJa", "たとえば「なつが すき。」「アイスクリームが ほしい。」", "たとえば「なつが すき。アイスクリームが ほしい。」"],
  // L124: See you later. = またあとでね / Have a nice day! = いい 1にちを in this lesson
  [124, "teacher.segments.17.subtitleJa", "たとえば「またね。」「よい いちにちを！」", "たとえば「またあとでね。」「いい 1にちを！」"],
  [124, "teacher.segments.20.subtitleJa", "さいごに「スペインの さようならだよ。」", "さいごに「アディオス！ スペインの さようならだよ。」"],
  [124, "teacher.segments.7.subtitleJa", "キコちゃん「またね！ また きてね！」", "キコちゃん「またあとでね！ また きてね！」"],
  [124, "conversation.lines.4.ja", "またね！また きてね！", "またあとでね！また きてね！"],
  // L287 s8: same gloss twice; "Taste it!" never translated; one board sentence split into two 「」
  [287, "teacher.segments.8.subtitleJa", "Try it! は「たべてみて」という いみ。Try it! は「たべてみて」。 たとえば「アップルパイが おすすめ。」「あまいよ。」", "Try it! は「Taste it!（あじみして）」という いみ。Try it! は「たべてみて」。 たとえば「アップルパイが おすすめです。あまいです。」"],
  [287, "teacher.segments.20.subtitleJa", "きょうの ぶん「この ラーメンが おすすめ。」「おいしいよ。」", "きょうの ぶん「この ラーメンが おすすめです。おいしいです。」"],
  // L329 s20: one board sentence split into two 「」 (s14 wording)
  [329, "teacher.segments.20.subtitleJa", "きょうの ぶん「いちばんの おもいでは うんどうかい。」「せんせいに なりたい。」", "きょうの ぶん「いちばんの おもいでは うんどうかいです。せんせいに なりたいです。」"],
  // L337: I can't use a computer well. = うまく つかえない (school / s16 / s8 / s20), not にがて
  [337, "teacher.segments.6.subtitleJa", "ぼくは コンピューターが にがて。", "ぼくは コンピューターが うまく つかえない。"],
  [337, "conversation.lines.1.ja", "ぼくは コンピューターが にがて。", "ぼくは コンピューターが うまく つかえない。"],
  // L529 s20: cuter = もっと かわいい (school / s14)
  [529, "teacher.segments.20.subtitleJa", "きょうの 文「こっちの ほうが すき。かわいいから。」", "きょうの 文「こっちの ほうが すき。もっと かわいいから。」"],
  // L567 s20: board "It's broken. What should we do?" is ONE item → ONE 「」
  [567, "teacher.segments.20.subtitleJa", "「こわれてる。」「どう したら いい？」", "「こわれてる。どう したら いい？」"],
  // L695 s8: "How can I help you?" is どう しましたか？ everywhere else in the lesson
  [695, S(8), "「なにか おてつだい しましょうか？」", "「どう しましたか？」"],
  // L717 s20: kanji 妹/星 only here; whole lesson writes いもうと/ほし
  [717, S(20), "「これを 妹に かうよ。」「この 星の キーホルダーは どう？」", "「これを いもうとに かうよ。」「この ほしの キーホルダーは どう？」"],
  // L840: today's sentence worded unlike the rest; one board line split into two 「」
  [840, S(1), "きょうの 文「ありがとう、イリス！」「みんな、ありがとう！」", "きょうの 文「ありがとう、イリス！ みんな、ありがとう！」"],
  [840, S(17), "たとえば「ありがとう、イリス！」「みんな、ありがとう！」", "たとえば「ありがとう、イリス！ みんな、ありがとう！」"],
  [840, S(19), "きょうの 文「ことばは ちがっても、こころは おなじ。」", "きょうの 文「わたしたちの ことばは ちがうけど、こころは おなじだよ。」"],
  [840, S(20), "きょうの 文「ことばは ちがっても、こころは おなじ。」「ありがとう、イリス！」「みんな、ありがとう！」", "きょうの 文「わたしたちの ことばは ちがうけど、こころは おなじだよ。」「ありがとう、イリス！ みんな、ありがとう！」「つぎは、かんがえる とうだいへ！」"],
  // L843 s19: voice appends the whole board sentence; subtitle quoted only half
  [843, S(19), "きょうの 文「ねこは きれいずき。」", "きょうの 文「ねこは きれいずきだよ。たとえば、まいにち かおを あらうんだ。」"],
  // L914 s19/s20: today's sentence worded unlike school/s1/s14/s15/s16
  [914, S(19), "「むりだと いう 人も おおかったけど、かのじょは ぜったいに あきらめなかった。」", "「たくさんの ひとが だめと いったけど、かのじょは ぜったいに あきらめなかった。」"],
  [914, S(20), "「たくさんの 人に だめと いわれたけど、かのじょは あきらめなかった。」「さいしょの ぼうえんきょうが こわれた。 ― どう したの？」「もう いちど ちょうせん して、あたらしいのを つくったよ。」", "「たくさんの ひとが だめと いったけど、かのじょは ぜったいに あきらめなかった。」「さいしょの ぼうえんきょうが こわれた。 ― かのじょは どう したの？」「もう いちど やって、あたらしいのを つくったよ。」"],
  // L1042 s20: 水とう / アイデア / 長もち / 分かい differ from s14-s16 and the rest of the lesson
  [1042, S(20), "「じぶんの 水とうを もって くる ことを ていあん します。」「くりかえし つかえる ふくろは どう？ ― いい アイデアだね、長もち するから。」「プラスチックは 分かいされるまでに 何百年も かかる ことが ある。」", "「じぶんの ボトルを もって くる ことを ていあん します。」「くりかえし つかえる ふくろを つかうのは どう？ ― いい かんがえだね。ながく つかえるから。」「プラスチックは ぶんかい される まで なんびゃくねんも かかる ことが あります。」"],
  // L1092 s15/s16: one "Q ― A" board split over two 「」
  [1092, S(15), "「なにが できたら いいと 思う？」 「鳥みたいに とべたら いいのに。」", "「なにが できたら いいと 思う？ ― 鳥みたいに とべたら いいのに。」"],
  [1092, S(16), "「やさしい ねがいだね！」 「ありがとう。たくさんの どうぶつを たすけられるかも。」", "「やさしい ねがいだね！ ― ありがとう。たくさんの どうぶつを たすけられるかも。」"],
  // L1123: today's sentence worded unlike the rest of the lesson
  [1123, S(8), "「ほかに どう できた？ ― さきに きく ことも できたのに。」", "「どう すれば よかったと 思う？ ― さきに きけば よかった。」"],
  [1123, S(16), "きょうの 文「あなたの 話を きけば よかった。」", "きょうの 文「きみの 話を きけば よかった。」"],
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
