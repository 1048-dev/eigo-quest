// ループ 345: 2 しゅうめ ランダム QA（22 レッスン）の なおし（声 0・字幕 ＋ ロールプレイ 日本語）
//  - 字幕を レッスンの ことばに（L202／L203／L293／L318／L470）・声が よむ 英語の 日本語（L350／L494）・さいごの 黒板（L40）
//  - ロールプレイ 日本語を レッスンの ことばに（L40／L183／L293／L310／L400／L545）
// node scripts/loop345-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  // L183 (grade 1): I don't like = すきじゃない (school, s1, s8 "don't を いれると すきじゃない", s15, CONV Riko) — whole block
  [7, 183, "わたしは クモが にがて。きみの ばん！", "わたしは クモが すきじゃない。きみの ばん！"],
  [7, 183, "\"ヘビが にがて。\"", "\"ヘビは すきじゃない。\""],
  [7, 183, "\"むしが にがて。\"", "\"むしは すきじゃない。\""],
  [7, 183, "\"〇〇 が にがて。\"", "\"〇〇 は すきじゃない。\""],
  [7, 183, "\"ううん。にんじんは にがて。\"", "\"ううん。にんじんは すきじゃない。\""],
  // L293: reuse = もう いちど つかう (teacher/school); cans and bottles = かんや びん (school core line, s7, s15, CONV)
  [10, 293, "へらす、くりかえし つかう、リサイクル！ ぼくたちに", "へらす、もう いちど つかう、リサイクル！ ぼくたちに"],
  [10, 293, "\"かんと ボトルを リサイクルしよう。\"", "\"かんや びんを リサイクルしよう。\""],
  [10, 293, "へらす、くりかえし つかう、リサイクル！ ぼくたちなら", "へらす、もう いちど つかう、リサイクル！ ぼくたちなら"],
  // L310: There were many families = かぞくが たくさん いたよ (school, s1, s6, s15, CONV) — both lines of the block
  [11, 310, "かぞくが たくさん きてたよ。\", \"Yes! My grandma was", "かぞくが たくさん いたよ。\", \"Yes! My grandma was"],
  [11, 310, "あったよ。かぞくが たくさん きてたよ。", "あったよ。かぞくが たくさん いたよ。"],
  // L400: Can I have ～? = ～を もらえますか？ and two peaches = もも ふたつ (school core line, s6, s15, CONV) — whole block
  [14, 400, "\"もも 2こ ください。\"", "\"ももを ふたつ もらえますか？\""],
  [14, 400, "はい、どうぞ！ もも 2こ！", "はい、どうぞ！ もも ふたつ！"],
  [14, 400, "\"クッキーを ください。\"", "\"クッキーを もらえますか？\""],
  [14, 400, "\"さくらんぼを ください。\"", "\"さくらんぼを もらえますか？\""],
  // L40: the lesson says クッキーを ふたつ ください everywhere (school, s4, s12, CONV); role-play writes 2つ
  [2, 40, "クッキーを 2つ ください。", "クッキーを ふたつ ください。"],
  [2, 40, "クッキー 2つ！ はい！", "クッキー ふたつ！ はい！"],
  // L545: the lesson's key phrase It's used for ～ing = 「～ ために つかう」 (school, s6, s7, s14, s16, CONV); role-play uses ～のに つかう — whole block
  [19, 545, "かんを あけるのに つかうよ。", "かんを あける ために つかうよ。"],
  [19, 545, "かみを きるのに つかうよ。", "かみを きる ために つかうよ。"],
  [19, 545, "せんを ひくのに つかうよ。", "せんを ひく ために つかうよ。"],
  [19, 545, "\"きるのに つかうの？", "\"きる ために つかうの？"],
  [19, 545, "かくのに つかうよ。", "かく ために つかうよ。"],
  [19, 545, "かくのに つかうの？", "かく ために つかうの？"],
  [19, 545, "りょうりするのに つかうよ。", "りょうりする ために つかうよ。"],
  [19, 545, "あらうのに つかうよ。", "あらう ために つかうよ。"],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */const S = (n) => `teacher.segments.${n}.subtitleJa`;
const J = S;
const C = (n) => `conversation.lines.${n}.ja`;

export const OPS = [
  // L203 s20: today's sentence worded はたらく, the rest of the lesson (school, s1, s14, s15, s19, CONV) says はたらいている (owner: loop266)
  [203, S(20), "「かのじょは びょういんで はたらく。」「かれは しょうぼうしょで はたらく。」", "「かのじょは びょういんで はたらいている。」「かれは しょうぼうしょで はたらいている。」"],
  // L318 s8: example ending worded が…おおきい ぶ; school/s1/s6/s14/CONV say サッカーぶは いちばん おおきな ぶ (owner: loop265)
  [318, S(8), "たとえば「サッカーぶが いちばん おおきい ぶ。」", "たとえば「サッカーぶは いちばん おおきな ぶ。」"],
  // L293 CONV: reuse = もう いちど つかう in every teacher subtitle + school; CONV said くりかえし つかう
  [293, C(0), "へらす・くりかえし つかう・リサイクル！", "へらす・もう いちど つかう・リサイクル！"],
  // L350 s19: voice reads "I saw many stars at camp. It was beautiful." but the subtitle never translates it
  [350, "teacher.segments.19.subtitleJa", "こたえは A！ できごと", "こたえは A！「キャンプで ほしを たくさん みた。きれいだった。」 できごと"],
  // L202 s20: today's sentence worded unlike school / s14 / s15 of the same lesson
  [202, "teacher.segments.20.subtitleJa", "きょうの ぶん「かのじょは パンやさん。」「パンを じょうずに つくれる。」", "きょうの ぶん「かのじょは パンやさんです。」「かのじょは パンを つくるのが じょうず。」"],
  // L494 s10: Emma reads "Don't worry. We'll see more tonight!" with no Japanese
  [494, "teacher.segments.10.subtitleJa", "Don't worry. We'll see more tonight！", "Don't worry. We'll see more tonight!（しんぱい しないで。こんや もっと みられるよ。）"],
  // L494 s17: Your-turn example "It's a secret! I won't tell you." with no Japanese
  [494, "teacher.segments.17.subtitleJa", "It's a secret! I won't tell you.", "It's a secret! I won't tell you.（ひみつ！ おしえないよ。）"],
  // L40 s17: wrap voice ends with the board lines "Hello! What do you want? Here you are." — subtitle does not quote them
  [40, "teacher.segments.17.subtitleJa", "おはなし してみてね。バイバイ！", "おはなし してみてね。バイバイ！ さいごに「いらっしゃい！ なにが ほしい？」「はい、どうぞ。」"],
  // L470 s19: appended board "Finally, they became best friends. The end!" — subtitle drops おしまい！
  [470, "teacher.segments.19.subtitleJa", "たとえば「さいごに、ふたりは なかよしに なりました。」", "たとえば「さいごに、ふたりは なかよしに なりました。おしまい！」"],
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
