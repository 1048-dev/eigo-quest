// ループ 303: 31 かいめの ランダム QA（21 レッスン）の なおし（声 0・字幕だけ）
//  - L86／L158／L184／L264／L295／L313／L773／L815／L948／L980／L995／L1018／L1154: ことばを レッスンの ほかと おなじに
//  - L142／L158／L618／L1101: こえで よむ 英語に 日本語を つける・L773 しつもんと こたえを ひとつの「」に
// node scripts/loop303-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [


];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */
const S = (n) => `teacher.segments.${n}.subtitleJa`;
export const OPS = [
  // L86: example / today's sentence worded differently from the rest of the lesson (s5, s14, school: 「こんにちは。リコです。ピンクが すき。」)
  [86, "teacher.segments.8.subtitleJa", "たとえば「わたしは リコ。」「ピンクが すき。」", "たとえば「こんにちは。リコです。ピンクが すき。」"],
  [86, "teacher.segments.20.subtitleJa", "きょうの ぶん「わたしは リコ。」「ピンクが すき。」", "きょうの ぶん「こんにちは。リコです。ピンクが すき。」"],
  // L142 s8: Emma says "I have a ruler. I don't have scissors." with no Japanese
  [142, "teacher.segments.8.subtitleJa", "don't を いれる だけ！", "don't を いれる だけ！「じょうぎを もってるよ。」「はさみは もってない。」"],
  // L158 s8: example worded differently from s14/s15 (and みっつ vs 3つ)
  [158, "teacher.segments.8.subtitleJa", "たとえば「さくらんぼは いくつ？」「さくらんぼを みっつ ください。」", "たとえば「さくらんぼ いくつ？」「さくらんぼ 3つ ください。」"],
  // L158 s20: board "Here you are." read at the end, no Japanese
  [158, "teacher.segments.20.subtitleJa", "おはなし してみてね。バイバイ！", "おはなし してみてね。バイバイ！ さいごに「はい どうぞ。」"],
  // L184 s8/s19: example worded differently from s7 and the school expression (なにいろが すき？ ― はいいろが すき。)
  [184, "teacher.segments.8.subtitleJa", "「すきな いろは なに？ ― グレーが すき。」", "「なにいろが すき？ ― はいいろが すき。」"],
  [184, "teacher.segments.19.subtitleJa", "「すきな いろは なに？ ― グレーが すき。」", "「なにいろが すき？ ― はいいろが すき。」"],
  // L264 s8/s20: example worded differently from s14-s16
  [264, "teacher.segments.8.subtitleJa", "たとえば「にちようびは なにを したの？」「こうえんで サッカーを した。」「いえで えいがを みた。」", "たとえば「にちようびは なにを した？」「こうえんで サッカーを したよ。」「いえで えいがを みたよ。」"],
  [264, "teacher.segments.20.subtitleJa", "きょうの ぶん「こうえんで サッカーを した。」「いえで えいがを みた。」", "きょうの ぶん「こうえんで サッカーを したよ。」「いえで えいがを みたよ。」"],
  // L295 s8/s20: bottle = すいとう and save energy = エネルギーを たいせつに everywhere else in the lesson
  [295, "teacher.segments.8.subtitleJa", "たとえば「じぶんの ボトルを つかおう。」", "たとえば「じぶんの すいとうを つかおう。」"],
  [295, "teacher.segments.20.subtitleJa", "きょうの ぶん「じぶんの ボトルを つかおう。」「エネルギーを せつやく できる。」", "きょうの ぶん「じぶんの すいとうを つかおう。」「エネルギーを たいせつに できる。」"],
  // L313 s8: example worded differently from s15/s16
  [313, "teacher.segments.8.subtitleJa", "たとえば「まいにち すいえいを れんしゅう する。」「まいにち はしる れんしゅうを する。」", "たとえば「まいにち すいえいの れんしゅうを してる。」「まいにち はしる れんしゅうを してる。」"],
  // L618 s13: speed challenge says the full command, subtitle had only "もうふ！"
  [618, S(13), "もうふ！", "もうふを ひっぱりあげて！"],
  // L773 s15: Q ― A board split over two 「」 (house style: one 「 ― 」)
  [773, S(15), "「てが ふるえてる。」「しんこきゅう して。", "「てが ふるえてる。 ― しんこきゅう して。"],
  // L773 s19: あなたなら vs きみなら in the rest of the lesson (owner loop267:165)
  [773, S(19), "あなたなら できるよ！", "きみなら できるよ！"],
  // L815 s20: holidays = おやすみの ひ; What's the same? = なにが おなじ？ (owner loop266:423)
  [815, S(20), "「おなじ ところは？」「みんな おいわいの 日が 大すき！」", "「なにが おなじ？」「みんな おやすみの 日が 大すき！」"],
  // L948 s21: ウマ in the rest of the lesson (loop212 already fixed the same word; owner loop267:275)
  [948, S(21), "ラクダは 馬の 2ばい", "ラクダは ウマの 2ばい"],
  // L980 s20: host lines are polite in the rest of the lesson (owner loop267:310)
  [980, S(20), "ゆれが おさまったら すぐ、ドアの ところに ならんで。", "ゆれが おさまったら すぐに、ドアの まえに ならんでね。"],
  [980, S(20), "「みんな いる？ ― うん、みんな いるよ！」", "「みんな いますか？ ― はい、みんな います！」"],
  // L995 s19: today's sentence worded differently from s1/s13/s14/s18 (owner loop267:324)
  [995, S(19), "「すみません。23B ゲートが どこか しって いますか？」「かいだんを のぼって、左に まがって ください。 ― ほんとうに ありがとう！」", "「すみません。23B ばんゲートが どこか ごぞんじですか？」「かいだんを あがって ひだりに まがってね。 ― どうも ありがとう ございます！」"],
  // L1018: market = マーケット, Next time = こんどは もう いちど (s6/s14/s16/expressions) (owners loop265:425, loop264:118, loop266:478)
  [1018, S(1), "「1日目は、いちばに いった。」", "「1日目は マーケットに いった。」"],
  [1018, S(1), "「つぎは また おしろに いきたい。」", "「こんどは もう いちど おしろに いきたいな。」"],
  [1018, S(17), "「1日目は いちばに 行った。」", "「1日目は マーケットに いった。」"],
  [1018, S(20), "「1日めは、いちばに 行った。」", "「1日目は マーケットに いった。」"],
  [1018, S(20), "「2日めは、はくぶつかんに 行った。」", "「2日目は はくぶつかんへ いった。」"],
  [1018, S(20), "「こんどは また おしろに 行きたい。」", "「こんどは もう いちど おしろに いきたいな。」"],
  // L1101: the appended board line is the whole "Pause. Lower your voice. Then, BOO!" (owners loop269:239, loop265:453, loop266:485)
  [1101, S(7), "きょうの 文「声を 小さく して。」", "きょうの 文「まを とって。こえを 小さく して。それから、ワッ！ 小さな 子犬だったんじゃ！」"],
  [1101, S(19), "きょうの 文「声を ひくく しよう。」", "きょうの 文「まを とって。こえを 小さく して。それから、ワッ！」"],
  [1101, S(20), "きょうの 文「きいて いる 人が えを 思いうかべられるように、ゆっくり 話そう。」", "きょうの 文「まを とって。こえを 小さく して。それから、ワッ！」「ゆっくり はなして。きいて いる 人が ばめんを 思いうかべられる ように。」"],
  // L1154: families = おうちの 人, pots = うえきばち like the rest of the lesson (owner loop269:262 for s14)
  [1154, S(14), "家ぞくが 手つだえるかも", "おうちの 人が 手つだえるかも"],
  [1154, S(15), "はちで ハーブを", "うえきばちで ハーブを"],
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
