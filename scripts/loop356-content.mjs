// ループ 356: 3 しゅうめ ランダム QA（22 レッスン）の なおし（声 0・字幕 ＋ ロールプレイ 日本語）
//  - きょうの 文の 日本語を レッスンと おなじに（L1064 s14/16/17・L1095 s14・L1188 s21・L1198 s20・L954 s18）
//  - しつもんと こたえの 「」（L1095 s15・L1107 s7・L1188 s16/17）・英語だけの 字幕に 日本語（L226 s8・L466 s1/s17）
//  - ぬけた ことば（L483 s6 よてい）・ことばを そろえる（L1188 とびら・L1038 あそび場）
//  - ロールプレイ 日本語（L1009 どう すれば／いただけますか・L1095 あったら・L1156 いたんだら／わける）
// node scripts/loop356-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  // L1009 key phrases: どう すれば いいですか？ / 空港に でんわして いただけますか？ (school, s1, s7, s14, s15, s19, CONV)
  [34, 1009, "\"すみません、リーさん。パスポートを なくしました。どう したら いいですか？\"", "\"すみません、リーさん。パスポートを なくしました。どう すれば いいですか？\""],
  [34, 1009, "\"パスポートを なくしました。どう したら いいですか？\"", "\"パスポートを なくしました。どう すれば いいですか？\""],
  [34, 1009, "\"くうこうに でんわして もらえますか？\"", "\"くうこうに でんわして いただけますか？\""],
  [34, 1009, "\"てにもつ サービスの まどぐちに でんわして もらえますか？\"", "\"てにもつ サービスの まどぐちに でんわして いただけますか？\""],
  // L1095 key phrase "If I had three wishes" = ねがいが 3つ あったら (school, s1, s6, s14, s17, s20, CONV); かなうなら = "if they came true"
  [37, 1095, "もし ねがいが 3つ かなうと したら、なにを ねがう？", "もし ねがいが 3つ あったら、なにを ねがう？"],
  [37, 1095, "\"もし ねがいが 3つ かなうなら、そらとぶ じてんしゃと", "\"もし ねがいが 3つ あったら、そらとぶ じてんしゃと"],
  [37, 1095, "\"もし ねがいが 3つ かなうなら、こいぬと", "\"もし ねがいが 3つ あったら、こいぬと"],
  [37, 1095, "\"もし ねがいが 3つ かなうなら、〇〇 を ねがうよ。\"", "\"もし ねがいが 3つ あったら、〇〇 を ねがうよ。\""],
  // L1156 key phrases: What can we do about it? = どう したら いい？ / What if the food goes bad? = 食べものが いたんだら どう するの？ / share = わける
  [39, 1156, "\"うん。わたしたちに なにが できる？\"", "\"うん。どう したら いい？\""],
  [39, 1156, "\"それで、たべものの むだに ついて なにが できる？\"", "\"それで、たべものの むだは どう したら いい？\""],
  [39, 1156, "\"1つの かいけつさくは、あまった たべものを わけあう こと だよ。\"", "\"1つの かいけつさくは、あまった たべものを わける こと だよ。\""],
  [39, 1156, "でも しんぱいして いる ひとも いるよ。たべものが わるく なったら どう する？", "でも しんぱいして いる ひとも いるよ。たべものが いたんだら どう するの？"],
  [39, 1156, "\"うん。たべものが わるく なったら どう するの？\"", "\"うん。たべものが いたんだら どう するの？\""],

];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */const S = (n) => `teacher.segments.${n}.subtitleJa`;
const J = S;
const C = (n) => `conversation.lines.${n}.ja`;

export const OPS = [
  // today's sentence worded unlike s1/s17/s19/s20 of the SAME lesson
  [1095, S(14), "空とぶ 自転車と、へやの としょかんと、みんなに はれの 日を おねがい するよ。", "空とぶ じてんしゃと、じぶんの へやの としょかんと、みんなの ための はれの 日を おねがい するよ。"],
  // Q ― A board split over two 「」 (s19/s20 have it in ONE 「」)
  [1095, S(15), "「どの ねがいが ほかの 人を たすける？」 「はれの 日。みんな 外で あそべるから。」", "「どの ねがいが ほかの 人を たすける？ ― はれの 日。みんな そとで あそべるから。」"],
  [1107, S(7), "オオカミを しんじる？ うん、だって 子ヒツジが おれいを いったから。", "「オオカミを しんじる？ ― うん、だって 子ヒツジが おれいを いったから。」"],
  // L1064 today's sentences: s1/s20/school say メモを とろう： and glow（ひかる）だと おもう
  [1064, S(14), "「メモ：ひかる、食べもの、くらい。」", "「メモを とろう：ひかる、食べもの、くらい。」"],
  [1064, S(17), "きょうの 文「メモ：ひかる、たべもの、くらい。」", "きょうの 文「メモを とろう：ひかる、食べもの、くらい。」"],
  [1064, S(16), "― ひかる、だと おもう。", " ― glow（ひかる）だと おもう。"],
  // English read aloud with no Japanese
  [466, S(1), "Once upon a time, a king lived here. Once upon a time は", "Once upon a time, a king lived here.（むかしむかし、ここに 王さまが すんでいました。） Once upon a time は"],
  [466, S(17), "Once upon a time, a cat lived in a castle. だれが", "Once upon a time, a cat lived in a castle.（むかしむかし、おしろに ネコが すんでいました。） だれが"],
  [226, S(8), "He is very kind. ほんとうの", "He is very kind.（とても やさしいから。） ほんとうの"],
  // L1188 s21: today's sentence #1 worded unlike s1 / s7 / s15 / s18 (せかいじゅうに 友だちを つくりたい)
  [1188, S(21), "「英語を つかって、せかいじゅうで ともだちを つくりたいな。」", "「英語を つかって、せかいじゅうに 友だちを つくりたい。」"],
  // L1188 s21: "English can open so many doors" = とびら in s8 and CONV; ドア only here
  [1188, S(21), "たくさんの ドアを", "たくさんの とびらを"],
  // L1188 s16 / s17: Q ― A worded unlike the same sentences in s1 and s21
  [1188, S(16), "「英語を どう つかいたい？ ― 英語を つかって、ほかの 国の 本を 読みたい。」", "「英語を どんなふうに つかいたい？ ― 英語で ほかの 国の 本を 読みたいな。」"],
  [1188, S(17), "「どんな しごとが したい？ ― ほんやくかに なりたい。」", "「どんな しごとを したい？ ― ほんやくかに なりたいな。」"],
  // L1198 s20: today's sentence #1 worded unlike s1 / s6 / s14 / s19 (つなぐと しんじて います)
  [1198, S(20), "「ことばを まなぶと 人と 人が つながると 思います。」", "「ことばを まなぶ ことは 人と 人を つなぐと しんじて います。」"],
  // L954 s18: today's sentence worded unlike s15 / s17 / s19 (じゃぐちの・出し)
  [954, S(18), "「じゃぐちの 水を 30びょう 出しっぱなしに すると、やく 6リットル むだに なる。」", "「水を 30びょう だしっぱなしに すると、やく 6リットル むだに なる。」"],
  // L1038 s19: あそびば in kana only here; the same subtitle and the whole lesson write あそび場
  [1038, S(19), "花だんと 小さな あそびば。", "花だんと 小さな あそび場。"],
  // L483 s6: I'm going to visit my grandma = あいに いく よてい (school, s14, s19, CONV); s6 dropped よてい
  [483, S(6), "らいげつ おばあちゃんに あいに いくの。", "らいげつ おばあちゃんに あいに いく よていなの。"],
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
