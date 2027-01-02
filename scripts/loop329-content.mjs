// ループ 329: 2 しゅうめ ランダム QA（22 レッスン）の なおし（声 0・字幕 ＋ ロールプレイ 日本語）
//  - L647 so = だから（字幕・かいわ・ロールプレイ 5 ぎょう）・きょうの 文を レッスンの ことばに（L201／L333／L601／L1021／L1044／L1083）
//  - 声に でる 英語に 日本語を（L12 s17／L102 s8・s19／L602 s8）・L851 s15 ひとつの 「」に・L571 おと・L1152 畑
//  - ロールプレイ 日本語を レッスンの ことばに（L255／L556／L778／L1021／L1044／L1085／L1197）
// node scripts/loop329-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  // L255: the key line "How about Canada? You can see beautiful mountains." is きれいな やまが みられますよ in the lesson (s7, conversation)
  [9, 255, "カナダは どうですか？ うつくしい やまが みられます。", "カナダは どうですか？ きれいな やまが みられますよ。"],
  // L556: "You should drink some water." = おみずを のんだ ほうが いいよ in the whole lesson (school, s7, s15, s20, tpr) — whole block
  [19, 556, "\"みずを のんだ ほうが いいよ。\"", "\"おみずを のんだ ほうが いいよ。\""],
  [19, 556, "\"ありがとう！ みず、すごく つめたい！\"", "\"ありがとう！ おみず、すごく つめたい！\""],
  [19, 556, "\"はい、みず。ゆっくり のんでね。\"", "\"はい、おみず。ゆっくり のんでね。\""],
  // L647 (world-22): child "so" answers glossed with から (the because form) — lesson teaches so = だから
  [22, 647, "おなかが すいたから、おやつを たべるよ！", "おなかが すいた。だから おやつを たべるよ！"],
  [22, 647, "おなかが すいたから、おおきな おにぎりを たべるよ！", "おなかが すいた。だから おおきな おにぎりを たべるよ！"],
  [22, 647, "うれしいから、うたを うたうよ！", "うれしい。だから うたを うたうよ！"],
  [22, 647, "うれしいから、おどるよ！", "うれしい。だから おどるよ！"],
  [22, 647, "うれしいから、〇〇。", "うれしい。だから 〇〇。"],
  // L778 (world-26): key phrase "It's your turn! ― OK. Dragon!" = きみの ばんだよ！ ― よし。ドラゴン！ in the lesson
  [26, 778, "\"うん。ドラゴン！\"", "\"よし。ドラゴン！\""],
  [26, 778, "\"うん。おひめさま！\"", "\"よし。おひめさま！\""],
  [26, 778, "\"うん。〇〇！\"", "\"よし。〇〇！\""],
  [26, 778, "\"あなたの ばん だよ！\"", "\"きみの ばんだよ！\""],
  [26, 778, "こんどは あなたの ばん！", "こんどは きみの ばん！"],
  // L1021 (world-35): Thank you for inviting us! = しょうたい して くれて ありがとう！, Every voice matters! = どの 声も たいせつ！ in the lesson
  [35, 1021, "\"まねいて くれて ありがとう！\"", "\"しょうたい して くれて ありがとう！\""],
  [35, 1021, "\"まねいて くれて ありがとう！ おおきくて", "\"しょうたい して くれて ありがとう！ おおきくて"],
  [35, 1021, "\"みんなの こえが たいせつ！ はなしたい", "\"どの こえも たいせつ！ はなしたい"],
  [35, 1021, "しんこきゅう してね。みんなの こえが たいせつ！", "しんこきゅう してね。どの こえも たいせつ！"],
  // L1044 (world-35): core sentence worded unlike the lesson (グラフから、わたしたちの クラスが こんげつ プラスチックを へらした)
  [35, 1044, "\"グラフを みると、こんげつは クラスで つかった プラスチックが へった ことが わかるよ。\"", "\"グラフから、わたしたちの クラスが こんげつ プラスチックを へらした ことが わかるよ。\""],
  [35, 1044, "\"グラフを みると、こんげつは クラスで つかった プラスチックが へった ことが わかるよ。やったあ！\"", "\"グラフから、わたしたちの クラスが こんげつ プラスチックを へらした ことが わかるよ。やったあ！\""],
  // L1085 (world-37): favourite-lesson answer worded unlike the lesson
  [37, 1085, "だれでも たすけが いるかも しれないから。", "だれだって たすけが ひつような ときが あるから。"],
  // L1197 (world-40): followed the map = ちずを たどって (lesson), not ちずに したがって (obeyed)
  [40, 1197, "\"みんなは ちずに したがって、ワールドから ワールドへ たびを しました。\"", "\"みんなは ちずを たどって、ワールドから ワールドへ たびを しました。\""],
  [40, 1197, "\"みんなは ちずに したがって、ワールドから ワールドへ たびを したんだ！\"", "\"みんなは ちずを たどって、ワールドから ワールドへ たびを したんだ！\""],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */const S = (n) => `teacher.segments.${n}.subtitleJa`;
const J = S;
const C = (n) => `conversation.lines.${n}.ja`;

export const OPS = [
  // L12 s17: Emma says "This is my nose." but the subtitle never translates it
  [12, "teacher.segments.17.subtitleJa", "こたえは「はな（nose）」。ばっちり！", "こたえは「はな（nose）」。「これは わたしの はなです。」 ばっちり！"],
  // L102 s8 / s19: the voice ends with the board line "I know! It's an apple!" but the subtitle quotes only half of it
  [102, "teacher.segments.8.subtitleJa", "たとえば「りんごだ！」", "たとえば「わかった！ りんごだ！」"],
  [102, "teacher.segments.19.subtitleJa", "さいごに「りんごだ！」", "さいごに「わかった！ りんごだ！」"],
  // L201 s20: today's sentence worded unlike school / s1 / s14 / s15 (かれは いしゃです。かのじょは せんせいです。)
  [201, "teacher.segments.20.subtitleJa", "きょうの ぶん「かれは おいしゃさん。」「かのじょは せんせい。」", "きょうの ぶん「かれは いしゃです。」「かのじょは せんせいです。」"],
  // L333 s20: today's sentence worded unlike school / s15 (はい、そうです。かれは せが たかいです。)
  [333, "teacher.segments.20.subtitleJa", "きょうの ぶん「うん、そうだよ。かれは せが たかいよ。」", "きょうの ぶん「はい、そうです。かれは せが たかいです。」"],
  // L571 s1: 「あの 音は なに？」 — the whole lesson writes あの おとは なに？ (school, s8, s15, s18, conversation)
  [571, "teacher.segments.1.subtitleJa", "きょうの 文「あの 音は なに？」", "きょうの 文「あの おとは なに？」"],
  // L601 s9: today's sentence worded unlike s2/s15 (とんで いくよ) and labelled たとえば
  [601, S(9), "たとえば「まいにち この とうから メッセージが とんで いくよ。」", "きょうの 文「まいにち この とうから メッセージが とんでいく。」"],
  // L602 s8: voice ends with the board line "This is Riko speaking." — no Japanese for it
  [602, S(8), "ていねいな いいかた。", "ていねいな いいかた。 でんわに でた ときは「リコです。」"],
  // L647: lesson teaches so = だから / because = から; Birimo's "so" line was glossed with から
  [647, S(6), "ビリモ「どうくつに かくれたから、なん日も", "ビリモ「どうくつに かくれた。だから なん日も"],
  [647, C(3), "どうくつに かくれたから、なん日も", "どうくつに かくれた。だから なん日も"],
  // L851 s15: question and answer of one "Q ― A" board split over two 「」
  [851, S(15), "「かみの ちょうちんに ついて どう おもう？」「きれいだと おもう。」", "「かみの ちょうちんに ついて どう おもう？ ― きれいだと おもう。」"],
  // L1021 s20: today's sentence worded unlike s1/s6/s14/school
  [1021, S(20), "「いろいろな ところから 子どもたちが 話を しに ここへ あつまる。」", "「いろいろな ところから きた 子どもたちが ここに あつまって 話しあう。」"],
  // L1044 s19: today's sentence worded unlike s15/s20/school (120 から 40 に へったよ。)
  [1044, S(19), "きょうの 文「120から 40に へった。 ― 大きな ちがいだね！」", "きょうの 文「120 から 40 に へったよ。 ― 大きな ちがいだね！」"],
  // L1083 s1: one answer split over two 「」 and worded unlike s14/s18/school
  [1083, S(1), "ほんとうは かわらないんだ。」「明るい 半分が どれだけ 見えるかが ちがうんだよ。」", "ほんとうは かわらないんだ。明るい 半分の 見える ぶぶんが かわるんだよ。」"],
  // L1083 s18: question worded unlike s1/s7/s13 (どうして 月は かたちが かわるの？)
  [1083, S(18), "「月は どうして 形が かわるの？ ―", "「どうして 月は かたちが かわるの？ ―"],
  // L1152 s18: 畑 written はたけ only here (s1/s6/s13/s17/s19 use 畑)
  [1152, S(18), "学校に はたけが あるべきだと", "学校に 畑が あるべきだと"],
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
