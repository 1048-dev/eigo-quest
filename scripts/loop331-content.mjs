// ループ 331: 2 しゅうめ ランダム QA（22 レッスン）の なおし（声 0・字幕 ＋ ロールプレイ 日本語）
//  - L173 Then／Next の 日本語が 入れかわり → それから／つぎに に そろえる
//  - きょうの 文を レッスンの ことばに（L569／L1158／L1189／L1195／L821）・話す 人の なまえ（L772／L861／L1189）
//  - 声に でる 英語に 日本語を（L490）・レッスンの ことばに そろえる（L78／L246／L317／L362／L861）
//  - ロールプレイ 日本語を レッスンの ことばに（L68／L362／L569／L772／L1158）
// node scripts/loop331-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  // L569: thank-you note = メモ in the whole lesson (vocab, tpr, s7, s12, s13); role-play says てがみ — fix both lines of the block
  [19, 569, "おれいの てがみを かいた ほうが いいね。", "おれいの メモを かいた ほうが いいね。"],
  [19, 569, "おれいの てがみを かこう！", "おれいの メモを かこう！"],
  // L362: All aboard! = みんな のって！ in s7, s16, s20, CONV
  [13, 362, "\"みなさん、のってください！\"", "\"みんな のって！\""],
  // L68: school expression No, I'm not. I'm hungry. = ううん。おなかが すいてるの。
  [3, 68, "\"ううん。おなかが すいた。\"", "\"ううん。おなかが すいてるの。\""],
  // L772: key phrases worded unlike the lesson (It's hard to ～ = ～するのは むずかしい; start from the top = はじめから やろう)
  [26, 772, "\"この ドレスだと あるきにくい。\"", "\"この ドレスで あるくのは むずかしい。\""],
  [26, 772, "\"うん、さいしょから はじめよう！\"", "\"うん、はじめから やろう！\""],
  // L1158: core sentence へんか vs lesson ちがい
  [39, 1158, "\"うん、ときどき。でも ちいさな こうどうが おおきな へんかに なるよ。\"", "\"うん、ときどき。でも ちいさな こうどうでも おおきな ちがいを うみだせるよ。\""],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */const S = (n) => `teacher.segments.${n}.subtitleJa`;
const J = S;
const C = (n) => `conversation.lines.${n}.ja`;

export const OPS = [
  // L173: Then = それから, Next = つぎに in the whole lesson (school, s1, s8 itself, s14-16); the example endings swapped them
  [173, "teacher.segments.8.subtitleJa", "「まず、たまごを まぜる。」「つぎに、やく。」「それから、はちみつを かける。」", "「まず、たまごを まぜて。」「それから、やいて。」「つぎに、はちみつを かけて。」"],
  [173, "teacher.segments.20.subtitleJa", "「まず、たまごを まぜる。」「つぎに、やく。」「それから、はちみつを かける。」", "「まず、たまごを まぜて。」「それから、やいて。」「つぎに、はちみつを かけて。」"],
  // L490 s1: the appended board line is two sentences, subtitle translated only the first; English goal sentences had no Japanese
  [490, "teacher.segments.1.subtitleJa", "Tomorrow, it will be cloudy in the morning。It won't rain。", "「あしたは、あさ くもりでしょう。」「あめは ふらないでしょう。」 "],
  [490, "teacher.segments.1.subtitleJa", "きょうの 文「ごごは はれるでしょう。」", "きょうの 文「ごごは はれるでしょう。あめは ふらないでしょう。」"],
  // L490 s8: spoken key line with no Japanese
  [490, "teacher.segments.8.subtitleJa", "That's all for today's weather。", "That's all for today's weather.（きょうの てんきは いじょうです）"],
  // L569 s20: today's sentences worded unlike s14-s16 / school; one 「」 per board item
  [569, "teacher.segments.20.subtitleJa", "「まず、かたづけを しないと いけない。」「つぎに、ありがとうと いった ほうが いい。」「どうぐは もとに もどさなければ ならない。」「ひとりで はこばなくて いいよ。」「てつだうよ。」", "「まず、かたづけを しなきゃ。つぎに、おれいを いった ほうが いい。」「どうぐを もとに もどさなければ いけない。」「ひとりで はこばなくて いいよ。てつだうよ。」"],
  // L78 s18: today's sentence worded unlike s13 / school
  [78, "teacher.segments.18.subtitleJa", "「あかと きいろで オレンジに なるよ。」", "「あかと きいろで オレンジいろに なる。」"],
  // L246 s20: 6じはん vs 6じ30ぷん everywhere else (s1, s6, s8, s15, school, RP)
  [246, "teacher.segments.20.subtitleJa", "「6じはんに おきるよ。」", "「6じ30ぷんに おきるよ。」"],
  // L317: Riko's "study English hard" glossed as がんばりたい (drops べんきょう) in s6 + CONV; lesson key phrase is いっしょうけんめい べんきょうしたい
  [317, "teacher.segments.6.subtitleJa", "「ちゅうがっこうでは えいごを がんばりたい。」", "「ちゅうがっこうでは えいごを いっしょうけんめい べんきょうしたい。」"],
  [317, "conversation.lines.0.ja", "ちゅうがっこうでは えいごを がんばりたい。", "ちゅうがっこうでは えいごを いっしょうけんめい べんきょうしたい。"],
  // L362 s8: example glosses worded unlike s14/s15/school
  [362, "teacher.segments.8.subtitleJa", "「ふねは 7じに でる。」「せんちょうが わたしたちに てを ふる。」「キコは ふねへ はしる。」", "「ふねは 7じに しゅっぱつします。」「せんちょうさんが わたしたちに てを ふります。」「キコは ふねに はしって いきます。」"],
  // 1. L1189 s21 wrap: today's sentences worded unlike school/CONV (10年ご, まだ まなぶのが すき, 毎しゅうまつ) and 2 board items split over 5 「」
  [1189, S(21), "きょうの 文「10年ごの わたしへ、まだ まなぶのが すきだと いいな。」「いまも 毎しゅうまつ およいでる？」「ほんものの サンゴしょうを 見た？」「たいへんだった ことを おぼえてる？」「つづけて きたんだから、いまも つづけてね！」",
    "きょうの 文「10 年後の わたしへ。いまも まなぶ ことが 大すきで いて くれると いいな。」「いまも まいしゅうまつ およいで いる？ ほんものの サンゴしょうは 見た？」「むずかしかった ことを おぼえてる？ あの とき つづけたんだから、いまも つづけてね！」"],
  // 2. L1189 s1 goal: 2 board items split over 4 「」, worded unlike school
  [1189, S(1), "きょうの 文「いまも まいしゅうまつ およいで いる？」「ほんものの サンゴしょうを 見た？」「たいへんだった ときの こと、おぼえてる？」「あなたは つづけた。だから いまも つづけてね！」",
    "きょうの 文「いまも まいしゅうまつ およいで いる？ ほんものの サンゴしょうは 見た？」「むずかしかった ことを おぼえてる？ あの とき つづけたんだから、いまも つづけてね！」"],
  // 3. L1189 s18: one board item split over two 「」
  [1189, S(18), "きょうの 文「いまも まいしゅうまつ およいで いる？」「ほんものの サンゴしょうを 見た？」",
    "きょうの 文「いまも まいしゅうまつ およいで いる？ ほんものの サンゴしょうは 見た？」"],
  // 4. L1189 s8: voice re-reads Birimo's + Riko's board lines at the end; subtitle ends with a nameless 「ぼくの、できた！」 and drops いい アイデア
  [1189, S(8), "つづけてね。」 「ぼくの、できた！」",
    "つづけてね。」 さいごに ビリモ「ぼくの、できた！ みらいの ぼくへ。まだ パンケーキ ある？ ビリモより。」 リコちゃん「いい アイデア。むずかしい ときは、いきを すって つづけてね、って かこう。」"],
  // 5. L1158 s1 / s7: core sentence worded unlike school/s13/s19/CONV (小さな 行動でも 大きな ちがいを 生み出せるよ)
  [1158, S(1), "「小さな 行動が 大きな ちがいを うむ。」", "「小さな 行動でも 大きな ちがいを 生み出せるよ。」"],
  [1158, S(7), "ハルくん「小さな 行動が 大きな ちがいを うむんだよ。」", "ハルくん「小さな 行動でも 大きな ちがいを 生み出せるよ。」"],
  // 6. L1195 s16 repeat: today's sentence worded unlike school/s1/s20 (ほしに, ぼくの いえは…ところ なんだ)
  [1195, S(16), "「ほしに かえるの？ ― ううん。ぼくの いえは、友だちが いる ところ なんだ！」", "「星に かえるの？ ― ううん。ともだちが いる ところが ぼくの いえだよ！」"],
  // 7. L821 s18 / s19: today's sentence reordered + 大すき vs school/s7/s15/CONV
  [821, S(18), "きょうの 文「ゆきが 大すきだから、ふゆが いちばんだと おもう。」", "きょうの 文「わたしは ふゆが いちばんだと おもう。ゆきが だいすきだから。」"],
  [821, S(19), "「ゆきが だいすきだから、ふゆが いちばんだと おもう。」", "「わたしは ふゆが いちばんだと おもう。ゆきが だいすきだから。」"],
  // 8. L861 s7: Riko's line (appended at the end) labelled きょうの 文, and its first half missing
  [861, S(7), "きょうの 文「あまくて からだに いいから", "さいごに リコちゃん「それは 意見だよ！ あまくて からだに いいから"],
  // 9. L861 s6: Birimo's line (read at the END of the voice) has no speaker name and sits before Kiko/Haru
  [861, S(6), "「とうだい しんぶんの ために、事実と 意見を わけよう！」キコちゃん「ネコは よく ねる、は 事実だよ。」 ハルくん「それで、ネコは いちばん かわいい どうぶつ、は 意見だね。」",
    "キコちゃん「ネコは よく ねる、は 事実だよ。」 ハルくん「それで、ネコは いちばん かわいい どうぶつ、は 意見だね。」 さいごに ビリモ「ぼくが ピップの やく！ とうだい しんぶんの ために、事実と 意見を わけよう！」"],
  // 10. L861 s19 wrap: ねこ vs ネコ in the rest of the lesson
  [861, S(19), "きょうの 文「『ねこは よく ねる』は 事実。」「『ねこは いちばん かわいい どうぶつ』は 意見。」", "きょうの 文「『ネコは よく ねる』は 事実。」「『ネコは いちばん かわいい どうぶつ』は 意見。」"],
  // 11. L772 s18: whole Birimo line is read again at the end; subtitle shows only a nameless half
  [772, S(18), "さいごに「ドアに ぶつかった！」", "さいごに ビリモ「この はねで あるくのは むずかしいよ。おっと！ ドアに ぶつかった！」"],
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
