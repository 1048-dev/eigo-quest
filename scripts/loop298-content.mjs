// ループ 298: 26 かいめの ランダム QA（24 レッスン）の なおし（声 0・字幕だけ）
//  - L244 favorite = いちばん すきな（L242 と おなじ）・L1181 every weekend = まいしゅうまつ・L311 soccer player の やく
//  - L109／L130／L157／L380／L490／L706／L853／L874／L917／L1077／L1085／L1162: ことばを レッスンの ほかと おなじに
//  - 会話: L244 いちばん すきな（world-09）・L1162 せかいの あちこちから（world-39）
// node scripts/loop298-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  [9, 244, "ぼくの すきな きせつは はる。", "ぼくの いちばん すきな きせつは はる。"],
  // L1162: every corner of the world = せかいの あちこちから (6x in the lesson); whole block (2 lines)
  [39, 1162, "せかいの すみずみから きて くれて ありがとう。\"", "せかいの あちこちから きて くれて ありがとう。\""],
  [39, 1162, "わたしが「せかいの すみずみから きて くれて ありがとう」", "わたしが「せかいの あちこちから きて くれて ありがとう」"],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */
const S = (n) => `teacher.segments.${n}.subtitleJa`;
export const OPS = [
  // word differs from the rest of the same lesson (today's-sentence quotes added by loops 266/267/269)
  [109, S(1), "「だあれ？ ― おおきな くまだよ。」", "「だれ？ ― おおきな くまだよ。」"],
  [109, S(20), "「だあれ？ ― おおきな くまだよ。」", "「だれ？ ― おおきな くまだよ。」"],
  [130, S(7), "「あめだよ。トランプを しよう。」", "「あめだね。トランプを しよう。」"],
  [130, S(19), "「あめだよ。トランプを しよう。」", "「あめだね。トランプを しよう。」"],
  [157, S(20), "「おいしい！」", "「おいしそう！」"],
  [244, S(20), "「いちばん すきな どうぶつは パンダ。」", "「いちばん すきな どうぶつは パンダです。」"],
  [380, S(1), "「じかんを つくって くれて ありがとう！」", "「おじかんを ありがとうございました！」"],
  [380, S(8), "「まいばん とうだいの ランプを しらべるよ。」", "「まいばん とうだいの あかりを てんけんします。」"],
  [380, S(20), "「まいにち なにを しているの？」「おしごとは すき？」", "「まいにち なにを しますか。」「おしごとは すきですか。」"],
  // favorite = いちばん すきな everywhere else in L244 (vocab, school, s14/s15, role-play)
  [244, S(7), "「わたしの すきな きせつは はる。」", "「わたしの いちばん すきな きせつは はる。」"],
  [244, S(18), "「すきな きせつは はる。」", "「いちばん すきな きせつは はる。」"],
  [244, "conversation.lines.3.ja", "わたしの すきな きせつは はる。", "わたしの いちばん すきな きせつは はる。"],
  // missing Japanese meaning of the word being taught
  [311, S(5), "soccer player。はしって、けって、ゴール！", "soccer player。はしって、けって、ゴール！ soccer player は「サッカーせんしゅ」。"],
  // L490: quiz answer + wrap use other words than the lesson's sentences (あしたは、あさ くもりでしょう。/ きょうの てんきは いじょうです。)
  [490, S(19), "「きょうの お天気は ここまでです。」", "「きょうの てんきは いじょうです。」"],
  [490, S(20), "「あしたの あさは くもりでしょう。」「きょうの てんきは ここまで。」", "「あしたは、あさ くもりでしょう。」「きょうの てんきは いじょうです。」"],
  // L706: wrap today's sentences differ from the lesson (やまが みえるよ。/ てんぼうしゃへ いこう。) and drop "What a view!"
  [706, S(20), "「山が 見える。」「なんて きれいな みずうみ！」「てんぼうしゃに 行こう。」", "「なんて いい ながめ！ やまが みえるよ。」「なんて きれいな みずうみ！」「てんぼうしゃへ いこう。」"],
  // L853: Can I say something? = ちょっと いっても いい？ / Sure, go ahead. = もちろん、どうぞ。 everywhere else
  [853, S(8), "「ちょっと いい？ ― うん、どうぞ。」", "「ちょっと いっても いい？ ― もちろん、どうぞ。」"],
  [853, S(20), "「ひとつ いって いい？」", "「ちょっと いっても いい？」"],
  // L874: today's sentences worded differently from s15/s16 (たいようから … ビルなんだよ。/ いえに いくんだよ。)
  [874, S(19), "「あまった エネルギーは どこへ 行くの？ ― いえに 行くよ。」", "「あまった エネルギーは どこへ いくの？ ― いえに いくんだよ。」"],
  [874, S(20), "「たいようの 光で エネルギーを つくる ビルだよ。」「あまった エネルギーは どこへ 行くの？ ― いえに 行くよ。」", "「たいようから エネルギーを つくる ビルなんだよ。」「あまった エネルギーは どこへ いくの？ ― いえに いくんだよ。」"],
  // L917: Come in quietly. = しずかに はいってね (school/conv/wrap); wrap drops わたしたちが
  [917, S(7), "「だいじょうぶ。しずかに どうぞ。」", "「だいじょうぶ。しずかに はいってね。」"],
  [917, S(15), "だいじょうぶ。しずかに どうぞ。」", "だいじょうぶ。しずかに はいってね。」"],
  [917, S(20), "きょうの 文「ついた とき、", "きょうの 文「わたしたちが ついた とき、"],
  [917, S(20), "しずかに 入ってね。」", "しずかに はいってね。」"],
  // L1077: bottles = ボトル (s8/s16/school/conv) and That's a great idea! = すてきな アイデアだね！ (s1/s9/s21)
  [1077, S(1), "じぶんの 水とうを もって いける。」", "じぶんの ボトルを もって いけるよ。」"],
  [1077, S(18), "じぶんの 水とうを もって いける。」", "じぶんの ボトルを もって いけるよ。」"],
  [1077, S(21), "じぶんの 水とうを もって いける。」", "じぶんの ボトルを もって いけるよ。」"],
  [1077, S(17), "「学んだ ことを 家族に つたえよう。」「それは いい かんがえ！」", "「学んだ ことを かぞくに つたえよう。 ― すてきな アイデアだね！」"],
  // L1085: wrap today's sentences differ from s6/s7/s8/s13-15
  [1085, S(19), "「この お話の おしえは『あきらめないで』。」「ウサギの お話の おしえは？ ― ちえは 力に かつ。」", "「この お話の おしえは『あきらめないで』だよ。」「ウサギの お話の おしえは なに？ ― ちえは ちからに かつ。」"],
  [1085, S(19), "だれでも たすけが", "だれだって たすけが"],
  // L1162: Riko's "That's normal." labelled as today's sentence; Q ― A answer split over two 「」
  [1162, S(6), " きょうの 文「それは ふつうの ことだよ。」", " さいごに リコちゃん「それは ふつうの ことだよ。」"],
  [1162, S(8), "きょうの 文「はじめる じゅんびは できた？ ― うん。」「ちょっと きんちょう してる けど、だいじょうぶ。」", "きょうの 文「はじめる じゅんびは できた？ ― うん。ちょっと きんちょう してる けど、だいじょうぶ。」"],
  // L1181: every weekend = まいしゅうまつ (not まいしゅう = every week; loop 284 rule, RP already says まいしゅうまつ)
  [1181, "school.expressions.2.ja", "まいしゅう プールに いくよ。", "まいしゅうまつ プールに いくよ。"],
  [1181, S(1), "まいしゅう プールに いくよ。", "まいしゅうまつ プールに いくよ。"],
  [1181, S(18), "まいしゅう プールに いくよ。", "まいしゅうまつ プールに いくよ。"],
  [1181, S(17), "「しゅうまつは いつも プールに いくよ。」", "「まいしゅうまつ プールに いくよ。」"],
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
