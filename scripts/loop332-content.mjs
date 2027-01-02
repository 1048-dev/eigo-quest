// ループ 332: 2 しゅうめ ランダム QA（22 レッスン）の なおし（声 0・字幕 ＋ ロールプレイ 日本語）
//  - きょうの 文を レッスンの ことばに（L175／L186／L285／L355／L497／L565／L693／L825／L1024）
//  - 話す 人の なまえ（L420／L753）・ひとつの 文を ひとつの 「」に（L175／L186／L565／L753）
//  - 声に でる 英語に 日本語を（L285／L355／L437／L497／L565／L693）・L97 ふたつ → 2つ
//  - ロールプレイ 日本語を レッスンの ことばに（L690／L740／L753／L825／L1010）
// node scripts/loop332-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [

  // L690: quoted question worded unlike s6/CONV; station "roof" = おくじょう in s8, CONV and L691
  [23, 690, "「どうして ねむる たねは まだ ねむってるの？」", "「ねむる たねは どうして まだ ねて いるの？」"],
  [23, 690, "えきは やねの うえ だって！", "えきは けんきゅうじょの おくじょう だって！"],
  // L740: core sentence かおは あるけど and "tiny hint" = ちいさな ヒント like the whole lesson (all lines of the block)
  [25, 740, "かおが あるけど、めは ない。\", ", "かおは あるけど、めは ない。\", "],
  [25, 740, "かおが あるけど、めは ない。なーんだ", "かおは あるけど、めは ない。なーんだ"],
  [25, 740, "ちょっとだけ ヒント。あさ", "ちいさな ヒントだよ。あさ"],
  [25, 740, "ちょっとだけ ヒント。まいにち", "ちいさな ヒントだよ。まいにち"],
  // L753: Which role do you want? = どの やくが やりたい？ in the whole lesson (all lines of the block)
  [26, 753, "きみは どの やくが いい？", "きみは どの やくが やりたい？"],
  [26, 753, "\"どの やくが いい？\"", "\"どの やくが やりたい？\""],
  [26, 753, "やくしゃさん！ どの やくが いい？", "やくしゃさん！ どの やくが やりたい？"],
  [26, 753, "きしの やくが いい！ とても", "きしの やくが やりたい！ とても"],
  [26, 753, "こんにちは！ きしの やくが いい！", "こんにちは！ きしの やくが やりたい！"],
  // L825: the food = たべもの in the whole lesson
  [28, 825, "1つめ、ごはんが おいしい。", "1つめ、たべものが おいしい。"],
  [28, 825, "ごはんが おいしいの！", "たべものが おいしいの！"],
  [28, 825, "おいしい ごはん！ そうだね！", "おいしい たべもの！ そうだね！"],
  // L1010: That's very kind of you = とても ごしんせつに in the whole lesson
  [34, 1010, "たすけて くれて ありがとう。とても しんせつ ですね。", "たすけて くれて ありがとう ございます。とても ごしんせつに。"],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */const S = (n) => `teacher.segments.${n}.subtitleJa`;
const J = S;
const C = (n) => `conversation.lines.${n}.ja`;

export const OPS = [
  // L97 s7: "2つ" everywhere else in the lesson (s1, s14, s20, school, CONV)
  [97, S(7), "たとえば「あかい ハートを ふたつ ください。」", "たとえば「あかい ハートを 2つ ください。」"],
  // L175 s8 / s20: one board sentence split over several 「」 -> one 「」 per board item, worded like s14/s15
  [175, S(8), "たとえば「むかし むかし…」「わたしは ちいさな ねこ。」「まず、こうえんに いく。」「それから、おにごっこを する。」",
    "たとえば「むかし むかし、わたしは ちいさな ねこ。」「まず、こうえんに いく。それから、おにごっこを する。」"],
  [175, S(20), "きょうの ぶん「むかし むかし…」「わたしは ちいさな ねこ。」「まず、こうえんに いく。」「それから、おにごっこを する。」「おしまい。",
    "きょうの ぶん「むかし むかし、わたしは ちいさな ねこ。」「まず、こうえんに いく。それから、おにごっこを する。」「おしまい。"],
  // L186 s1: question and answer in ONE 「」 (board "What month is it? ― It's ～.")
  [186, S(1), "「なんがつ？」「4がつ。」", "「なんがつ？ ― 4がつ。」"],
  // L186 s8: today's sentences worded like s15 / school (4がつです。 / なんがつ？ ― 4がつ。)
  [186, S(8), "たとえば「4がつだよ。」「なんがつ？ ― 4がつだよ。」", "たとえば「4がつです。」「なんがつ？ ― 4がつ。」"],
  // L285 s8: English read aloud with no Japanese
  [285, S(8), "In Japan, children clean the classroom. かたちは", "In Japan, children clean the classroom.（にほんでは、こどもが きょうしつを そうじします。） かたちは"],
  // L285 s19: today's sentences worded like s14/s15/school
  [285, S(19), "きょうの ぶん「フィンランドでは 7さいで がっこうが はじまる。」「にほんでは こどもが きょうしつを そうじ する。」「オーストラリアでは がっこうで ぼうしを かぶる。」",
    "きょうの ぶん「フィンランドでは、こどもは 7さいで がっこうに はいります。」「にほんでは、こどもが きょうしつを そうじします。」「オーストラリアでは、がっこうで ぼうしを かぶります。」"],
  // L355 s1: "さいごに「…」" right after "さいごは ありがとう で しめくくろう" contradicts it; it is the board sentence
  [355, S(1), "さいごに「だれに インタビュー したの？」", "きょうの ぶん「だれに インタビューしましたか。」"],
  // L355 s8: spoken examples without Japanese + today's sentences worded like s15/s16/school
  [355, S(8), "She likes music. He eats bread. そして", "She likes music.（かのじょは おんがくが すき。） He eats bread.（かれは パンを たべる。） そして"],
  [355, S(8), "たとえば「かのじょは おんがくが すき。たのしい きもちに なるから。」「インタビュー ありがとう。」",
    "たとえば「かのじょは おんがくが すきです。たのしい きもちに なるからです。」「インタビューを ありがとうございました。」"],
  // L355 s20: worded like s14/s15
  [355, S(20), "きょうの ぶん「だれに インタビュー したの？」「かのじょは おんがくが すき。たのしい きもちに なるから。」",
    "きょうの ぶん「だれに インタビューしましたか。」「かのじょは おんがくが すきです。たのしい きもちに なるからです。」"],
  // L420 s19: Emma's and Haru's lines were labelled 「きょうの 文」, half of Emma's line missing, shop sentence worded unlike the rest
  [420, S(19), "きょうの 文「ようこそ、わたしたちの おみせへ！」「もう かぜを かんじるよ。」「いこう！ さようなら、にぎわいのいちば！」",
    "きょうの 文「わたしたちの おみせへ ようこそ！」 わたし「ひろい みどりの そうげんが かいてあるわ。もう かぜを かんじる。」 ハルくん「いこう！ さようなら、にぎわいのいちば！」"],
  // L437 s17: Your-turn example sentences without Japanese
  [437, S(17), "たとえば On the left, there's a window！ On the right, there's a door！",
    "たとえば On the left, there's a window！（ひだりには まどが ある！） On the right, there's a door！（みぎには ドアが ある！）"],
  // L437 s19: answer sentence read aloud without Japanese
  [437, S(19), "On the right, they're eating lunch。あたったかな？", "On the right, they're eating lunch.（みぎでは、みんなが おひるを たべています。） あたったかな？"],
  // L497 s1: goal sentences without Japanese
  [497, S(1), "What will you be in twenty years? と きこう。こたえは I'll be a doctor か",
    "What will you be in twenty years?（20ねんごは なにに なっているかな？） と きこう。こたえは I'll be a doctor（おいしゃさんに なっているよ） か"],
  // L497 s20: "さいごに" label + wording unlike s14/school
  [497, S(20), "さいごに「20ねんごは なにに なってる？」", "きょうの 文「20ねんごは なにに なっているかな？」"],
  // L565 s1: goal sentences without Japanese
  [565, S(1), "This is my invention。It's used for watering plants。used for",
    "This is my invention. It's used for watering plants.（これは わたしの はつめいです。しょくぶつに みずを やる ために つかいます。） used for"],
  // L565 s8 / s20: worded like s14-s16 / school / CONV (one board item = one 「」)
  [565, S(8), "たとえば「これが わたしの はつめいです。」", "たとえば「これは わたしの はつめいです。」"],
  [565, S(20), "きょうの 文「これが わたしの はつめい。」「しょくぶつに みずを やるのに つかう。」「この ひもを ひっぱって つかう。」",
    "きょうの 文「これは わたしの はつめいです。しょくぶつに みずを やる ために つかいます。」「この ひもを ひいて つかいます。」"],
  // L693 s20: wrap today's sentences worded unlike the rest of the lesson; Australia read at the end with no gloss
  [693, "teacher.segments.20.subtitleJa", "きょうの 文「かたみち？ おうふく？」「スター・ステーションまで かたみちきっぷを 5まい ください。」", "きょうの 文「かたみちですか、おうふくですか？」「スター・ステーションまで かたみちを 5まい ください。」「Australia（オーストラリア）」"],
  // L753 s8: Kiko's board line glossed as たとえば (it is her line, not an example)
  [753, "teacher.segments.8.subtitleJa", "たとえば「ちいさいけど、かしこいの。」「げきで ドラゴンの やくを やりたい。」", "キコちゃん「わたしは ことりの やくを やって みたい。ちいさいけど、かしこいの。」 きょうの 文「げきで ドラゴンの やくを やりたい。」"],
  // L753 s15: Q ― A board split over two 「」
  [753, "teacher.segments.15.subtitleJa", "「どの やくが やりたい？」「おひめさまの", "「どの やくが やりたい？ ― おひめさまの"],
  // L825: That's a good point / Do you agree? / core sentence worded unlike the rest of the lesson
  [825, "teacher.segments.1.subtitleJa", "「いい いけんだね！」", "「それは いい ポイントだね！」"],
  [825, "teacher.segments.8.subtitleJa", "きょうの 文「さんせい？」", "きょうの 文「さんせいですか？」"],
  [825, "teacher.segments.20.subtitleJa", "「ピクニックが いちばんだと 思う。1つめ、ごはんが おいしい。2つめ、外で あそべる。」", "「ピクニックが いちばんだと おもう。1つめ、たべものが おいしい。2つめ、そとで あそべる。」"],
  // L1024: today's sentences worded unlike s14-s16 of the same lesson
  [1024, "teacher.segments.1.subtitleJa", "「ながい やすみじかんが ほしい 生徒は なん人？ ―", "「休み時間を ながく したい 生徒は 何人？ ―"],
  [1024, "teacher.segments.20.subtitleJa", "「ほとんどの せいとが じぶんで せきを えらびたいと おもって いる。」「休み時間を 長く したい せいとは 何人？ ― 20人中 12人。」「もっと しゅくだいが ほしい せいとは ほんの 少し。」", "「ほとんどの 生徒が じぶんの せきを えらびたいと 思って いる。」「休み時間を ながく したい 生徒は 何人？ ― 二十人ちゅう 十二人。」「しゅくだいを ふやして ほしい 生徒は ほんの すこしだけ。」"],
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
