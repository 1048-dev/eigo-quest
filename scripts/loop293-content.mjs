// ループ 293: 21 かいめの ランダム QA（24 レッスン）の なおし（声 0・字幕と ロールプレイ ja だけ）
//  - L75 s6: 声で よむ 文の やくを たす ／ L281 s8: 「みんな」は こえ（not everyone）と むじゅん → なおす
//  - L665 s7／L832 s6: エマせんせいの ことばを「きょうの 文」と かかない
//  - L172／L218／L220／L281／L554／L665／L724／L810／L832／L862／L1048／L1175: ことばを レッスンの ほかと おなじに（L310 は ロールプレイ）
// node scripts/loop293-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  // L310: the teacher's quote is「いい はしりだったね！」everywhere in the lesson; RP ja says「よく はしったね！」
  [11, 310, "せんせいは「よく はしったね！」って いったよ。", "せんせいは「いい はしりだったね！」って いったよ。"],

];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */
const S = (n) => `teacher.segments.${n}.subtitleJa`;
export const OPS = [
  // L281 s8: "not everyone, but many people" then the example says みんな (everyone) — contradiction (set by loop265)
  [281, "teacher.segments.8.subtitleJa", "「メキシコでは、みんな タコスを たべる。」", "「メキシコでは、タコスを たべます。」"],
  // L281 s19 wrap: today's sentences worded like the rest of the lesson (たべます; set by loop266)
  [281, "teacher.segments.19.subtitleJa", "「イタリアでは パスタを たべる。」「メキシコでは タコスを たべる。」", "「イタリアでは、パスタを たべます。」「メキシコでは、タコスを たべます。」"],
  // L172 s8/s20: Then = それから everywhere else in the lesson; these say つぎに (set by loop265/266)
  [172, "teacher.segments.8.subtitleJa", "「つぎに、ひるねを する。」", "「それから、ひるねを する。」"],
  [172, "teacher.segments.20.subtitleJa", "「つぎに、おひるねを する。」", "「それから、ひるねを する。」"],
  // L220 s20: today's sentences differ from the lesson (おねがいします / いくらですか / ごゆっくり どうぞ; set by loop267)
  [220, "teacher.segments.20.subtitleJa", "「カレーライスを ください。」「いくら？ ― 700えんです。」「はい、どうぞ。」「めしあがれ！」", "「カレーライスを おねがいします。」「いくらですか？ ― 700えんです。」「はい、どうぞ。」「ごゆっくり どうぞ！」"],
  // L218 s20: 「ピザは 800えん。」 vs 「ピザは 800えんです。」 everywhere else (set by loop266)
  [218, "teacher.segments.20.subtitleJa", "「ピザは 800えん。」", "「ピザは 800えんです。」"],
  // L75 s6: voice says かった ひとは Twenty points! I win! — no gloss in the subtitle
  [75, "teacher.segments.6.subtitleJa", "がんばったね！」さいごは", "がんばったね！」 かった ひとは「20てん！ かった！」 さいごは"],
  // L554 s20: wrap quotes a casual, changed version of the lesson sentences (drops the polite いいですか and "Sure. Here you are.")
  [554, "teacher.segments.20.subtitleJa", "きょうの 文「この かなづち、つかって いい？」「ごめん、いま つかってるの。」「わたしの あとで つかえるよ。」", "きょうの 文「この かなづちを つかっても いいですか？」「いいよ。はい、どうぞ。」「ごめんね、いま つかってるの。わたしの あとで つかって いいよ。」"],
  // L665 s7: Ms. Emma's line labeled as "today's sentence"
  [665, "teacher.segments.7.subtitleJa", "ふふ。ひづけを わすれないでね、ビリモ！ きょうの 文「よく できたね、ビリモ。」", "わたし「ふふ。よく できたね、ビリモ。ひづけを わすれないでね！」"],
  // L665 s8/s20: ruler = じょうぎ everywhere else in the lesson
  [665, "teacher.segments.8.subtitleJa", "「けんびきょうと ものさしを つかった。」", "「けんびきょうと じょうぎを つかった。」"],
  [665, "teacher.segments.20.subtitleJa", "「けんびきょうと ものさしを つかった。」", "「けんびきょうと じょうぎを つかった。」"],
  // L724 s20: Now = つぎは everywhere else
  [724, "teacher.segments.20.subtitleJa", "「こんどは、テーブルの したに かぎを かいて。」", "「つぎは、テーブルの したに かぎを かいて。」"],
  // L810 s20: motto / rainbow line worded differently from the whole lesson
  [810, "teacher.segments.20.subtitleJa", "さいごに「げんきな からだ、しあわせな 心！」「カピーおばあちゃん、いろいろ ありがとう！」「にじに ついて いこう！」", "さいごに「げんきな からだ、えがおの こころ！」「いろいろ ありがとう、カピーおばあちゃん！」「にじを おいかけよう！」"],
  // L832 s6: Ms. Emma's "Let's think." labeled as today's sentence
  [832, "teacher.segments.6.subtitleJa", "きょうの 文「かんがえて みよう。」", "わたし「かんがえて みよう。いま なにが できる？」"],
  // L832 s20: wording differs from the lesson and drops "Now I can!"
  [832, "teacher.segments.20.subtitleJa", "きょうの 文「いまは えいごで 電話が できる。」「まえは メールが 書けなかった。」", "きょうの 文「いまは 英語で でんわが できるよ。」「まえは メールが かけなかった。いまは かける！」"],
  // L862 s20: today's sentences differ from s14-s16
  [862, "teacher.segments.20.subtitleJa", "きょうの 文「これは わたしの 意見だけど、みどりが いちばん いい 色だと 思う。」「あなたの 意見を 大じに するよ。わたしは 青が すき。」「それって 事実？ ― ううん、わたしの 意見だよ。」", "きょうの 文「これは わたしの 意見だけど、みどりが いちばん いい いろだと おもう。」「あなたの 意見を 大じに するよ。ぼくは あおが すき。」「それって 事実？ ― ううん、ぼくの 意見だよ。」"],
  // L1048 s1/s19/s20: school garden = はたけ (not 花だん), points = いけん, That's true = たしかに, vacation = やすみ
  [1048, "teacher.segments.1.subtitleJa", "「まとめると、どちらの チームも いい 点を いった。」", "「まとめると、どちらの チームも いい いけんを だしました。」"],
  [1048, "teacher.segments.19.subtitleJa", "「まとめると、どちらの チームも いい 点を いった。」", "「まとめると、どちらの チームも いい いけんを だしました。」"],
  [1048, "teacher.segments.20.subtitleJa", "きょうの 文「まず、学校の 花だんは しぜんの ことを おしえて くれると いいたいです。」「つぎに、学校の 花だんの 花は ハチの やくに たつ。 ― そうだね。でも 夏休みの あいだ、だれが 水を やるの？」「まとめると、どちらの チームも いい いけんを 出した。」", "きょうの 文「まず、がっこうの はたけは しぜんに ついて おしえて くれると いいたいです。」「つぎに、がっこうの はたけの はなは ハチの やくに たちます。 ― たしかに。でも やすみの あいだ だれが みずを やるの？」「まとめると、どちらの チームも いい いけんを だしました。」"],
  // L1175 s17: today's sentence worded differently (あいさつ vs こんにちはを いえる)
  [1175, "teacher.segments.17.subtitleJa", "きょうの 文「1 年目、わたしたちは あいさつが できるように なった。3 年目には、お話が できるように なった。」", "きょうの 文「1 年目は、こんにちはを いえるように なった。3 年目には、お話が できるように なったよ。」"],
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
