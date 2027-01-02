// ループ 334: 2 しゅうめ ランダム QA（22 レッスン）の なおし（声 0・字幕 ＋ ロールプレイ 日本語）
//  - きょうの 文・こたえを レッスンの ことばに（L598／L793／L1087／L1129）・おなじ ことばに そろえる（L234／L291／L428／L966）
//  - 話す 人の なまえ（L881／L966）
//  - ロールプレイ 日本語を レッスンの ことばに（L372／L598／L726／L874／L881／L966／L1126／L1129／L1142）
// node scripts/loop334-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  // L372 never = ぜったい 〜ない (school, s1, s8, s15, s20, RP T3) — rest of the block dropped ぜったい
  [13, 372, "わたしは ぼうしを わすれないよ。", "わたしは ぼうしを ぜったい わすれないよ。"],
  [13, 372, "ベッドで あさごはんを たべないの。", "ベッドで あさごはんを ぜったい たべないの。"],
  [13, 372, "ベッドでは たべないよ。", "ベッドでは ぜったい たべないよ。"],
  [13, 372, "ねぼうは しないよ。", "ねぼうは ぜったい しないよ。"],
  // L598 the show = ショー in the whole lesson and block
  [20, 598, "これで はっぴょうかいの じゅんび ばっちり！", "これで ショーの じゅんび ばっちり！"],
  // L726: What's that sound? = あの おとは なに？ in the whole lesson
  [25, 726, "うん！ あれは なんの おと？", "うん！ あの おとは なに？"],
  [25, 726, "ポタ、ポタ、ポタ。あれは なんの おと？", "ポタ、ポタ、ポタ。あの おとは なに？"],
  // L874: key sentences worded like the lesson
  [30, 874, "あの ビルは じぶんで エネルギーを つくります。", "あの ビルは じぶんで エネルギーを つくって いるんだ。"],
  [30, 874, "\"いえに おくられるよ。\"", "\"いえに いくんだよ。\""],
  // L881: The problem is that ～ = こまって いるのは、～ ことだ (both options of the same turn)
  [30, 881, "もんだいは、おとしよりが おもい ふくろを はこべない ことだよ。", "こまって いるのは、おとしよりが おもい にもつを はこべない ことだよ。"],
  [30, 881, "もんだいは、さかが おとしよりには きゅう すぎる ことだよ。", "こまって いるのは、さかが おとしよりには きゅう すぎる ことだよ。"],
  // L966: Because plates push against each other = プレートどうしが おしあう から
  [33, 966, "\"プレートが おしあう からです。\", \"Plates", "\"プレートどうしが おしあう からです。\", \"Plates"],
  [33, 966, "\"プレートが おしあう からです。それで", "\"プレートどうしが おしあう からです。それで"],
  // L1126: key phrases 早く 出た ほうが よくない？ / わかった、きみの いう とおりに するよ！
  [38, 1126, "left early?\", \"はやく でかけた ほうが よくない？\"", "left early?\", \"はやく でた ほうが よくない？\""],
  [38, 1126, "せっとく する。はやく でかけた ほうが よくない？", "せっとく する。はやく でた ほうが よくない？"],
  [38, 1126, "わかった、まけたわ！", "わかった、きみの いう とおりに するね！"],
  [38, 1126, "わかった、まけたよ！", "わかった、きみの いう とおりに するよ！"],
  // L1129: core sentence えんりょ しておくね (not しとくね)
  [38, 1129, "でも えんりょ しとくね。", "でも えんりょ しておくね。"],
  // L1142: key phrases worded like the lesson (やく 3ぶんの 1 / すこし へらして / おかわり しに きてね / のこりもので なにが できる？)
  [39, 1142, "うん。たべものの およそ 3ぶんの 1が", "うん。たべものの やく 3ぶんの 1が"],
  [39, 1142, "たべもの ぜんたいの およそ 3ぶんの 1が", "たべもの ぜんたいの やく 3ぶんの 1が"],
  [39, 1142, "\"たべものの およそ 3ぶんの 1が むだに なって いるけど", "\"たべものの やく 3ぶんの 1が むだに なって いるけど"],
  [39, 1142, "ううん。もっと すくなめに して もらえますか？", "ううん。すこし へらして もらえますか？"],
  [39, 1142, "ならんで いる こ。すくなめに して もらえますか？", "ならんで いる こ。すこし へらして もらえますか？"],
  [39, 1142, "いいよ。おかわりに また きてね。", "いいよ。おかわり しに きてね。"],
  [39, 1142, "のこりものは どう したら いい？", "のこりもので なにが できる？"],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */const S = (n) => `teacher.segments.${n}.subtitleJa`;
const J = S;
const C = (n) => `conversation.lines.${n}.ja`;

export const OPS = [
  // L234 You can see stars at night = よるは ほしが みられる (school, s1, s15, s19, s20, RP) — s6 / s8 / CONV said みえる
  [234, "teacher.segments.6.subtitleJa", "「よるは ほしが みえる。そらが", "「よるは ほしが みられる。そらが"],
  [234, "teacher.segments.8.subtitleJa", "たとえば「よるは ほしが みえるよ。」", "たとえば「よるは ほしが みられるよ。」"],
  [234, "conversation.lines.1.ja", "よるは ほしが みえる。", "よるは ほしが みられる。"],
  // L291 ゴミ is katakana everywhere else in the lesson
  [291, "teacher.segments.8.subtitleJa", "たとえば「ごみを ひろえるよ。」", "たとえば「ゴミを ひろえるよ。」"],
  // L428 a bird "sitting" = とまっている (school, s7, s15, CONV)
  [428, "teacher.segments.8.subtitleJa", "あいだに すわっているよ。」", "あいだに とまっているよ。」"],
  // L598 Haru's second (slow) try is the same sentence as the first
  [598, "teacher.segments.6.subtitleJa", "「みなさん、こんにちは。ショーへ ようこそ。」", "「みなさん、こんにちは。ぼくたちの ショーへ ようこそ。」"],
  // L598 s8: appended board "Speak slowly." had no Japanese
  [598, "teacher.segments.8.subtitleJa", "たとえば「おきゃくさんを みて。」", "たとえば「ゆっくり はなして。」「おきゃくさんを みて。」"],
  // L598 s17: Take a deep breath and smile = しんこきゅうして、にっこり しよう。 (school, s7, s16, CONV)
  [598, "teacher.segments.17.subtitleJa", "「ふかく いきを すって、にっこり しよう。」", "「しんこきゅうして、にっこり しよう。」"],
  // L598 s20: board "Speak slowly. Look at the audience." was half translated; last board worded like the lesson
  [598, "teacher.segments.20.subtitleJa", "きょうの 文「おきゃくさんを みて。」", "きょうの 文「ゆっくり はなして。おきゃくさんを みて。」"],
  [598, "teacher.segments.20.subtitleJa", "「しんこきゅう して、にっこり。」", "「しんこきゅうして、にっこり しよう。」"],
  // L793: answer + today's sentences worded unlike s15/s16 (ころ / もう 5年、友だちだよ / 5年 ずっと)
  [793, "teacher.segments.19.subtitleJa", "「5年 ずっと ともだちだよ。」 5年は 長さ だから", "「5ねん ともだちなの。」 5ねんは ながさ だから"],
  [793, "teacher.segments.20.subtitleJa", "「ようちえんの ころから しって いるよ。」「もう 5年、友だちだよ。」", "「ようちえんの ときから しって いるよ。」「5ねん ともだちなの。」"],
  // L1129: s1/s7 today's-sentence endings worded unlike school/s15/s16/s20
  [1129, "teacher.segments.1.subtitleJa", "たとえば「ジュースは いかが？ ― ほんの ひとくち だけ。」「いいえ、けっこうです。 ― いいよ。」", "たとえば「ジュースを のんで みる？ ― ほんの ひとくち だけ。」「いいえ、けっこうです。 ― いいのよ。気に しないで！」"],
  [1129, "teacher.segments.7.subtitleJa", "きょうの 文「いいえ、けっこうです。 ― いいよ。」", "きょうの 文「いいえ、けっこうです。 ― いいのよ。気に しないで！」"],
  // L966 s7: Birimo (playing Dr. Mori) line has no speaker name → reads as Ms. Emma, who speaks next as わたし
  [966, "teacher.segments.7.subtitleJa", "「そのとおり！ じしんは", "ビリモ「そのとおり！ じしんは"],
  // L966 s1: today's sentence せの たかい たな vs たかい たな everywhere else
  [966, "teacher.segments.1.subtitleJa", "まどや せの たかい たなから", "まどや たかい たなから"],
  // L1087 s1/s20: はが / わかる？ vs 歯が / わかるの？ in school + s15
  [1087, "teacher.segments.1.subtitleJa", "どうして わかる？ ― はが ガチガチ", "どうして わかるの？ ― 歯が ガチガチ"],
  [1087, "teacher.segments.20.subtitleJa", "どうして わかる？ ― はが ガチガチ", "どうして わかるの？ ― 歯が ガチガチ"],
  // L881 s6: キコ without ちゃん (every other speaker label in the lesson has ちゃん/くん)
  [881, "teacher.segments.6.subtitleJa", "キコ「シェルさんを", "キコちゃん「シェルさんを"],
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
