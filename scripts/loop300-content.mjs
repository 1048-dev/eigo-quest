// ループ 300: 28 かいめの ランダム QA（24 レッスン）の なおし（声 0・字幕だけ）
//  - L65 Hello. I'm Haru. Nice to meet you. の やく・L51 s16／L100 s1 こえの 文の やく・L240 s18／s19 house の ou も「アウ」
//  - L100／L240／L325／L519／L551／L557／L573／L613／L806／L957／L978: ことばを レッスンの ほかと おなじに・L282 かいわ うみ → ビーチ
// node scripts/loop300-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  [10, 282, "クリスマスには うみに いくんだって！", "クリスマスには ビーチに いくんだって！"],

];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */
const S = (n) => `teacher.segments.${n}.subtitleJa`;
export const OPS = [
  [65, S(7), "たとえば「ぼくは ハル。」", "たとえば「こんにちは。ハルです。はじめまして。」"],
  [65, S(19), "きょうの ぶん「ぼくは ハル。」「はじめまして。」", "きょうの ぶん「こんにちは。ハルです。はじめまして。」"],
  [240, S(20), "「これが わたしの ヒーロー。」「かれは ゆうかんで やさしい。」「にほんには きれいな おまつりが ある。」「わたしたちの まちには おおきな こうえんが ある。」「えきの となりに あるよ。」", "「これが ぼくの ヒーロー。ゆうかんで やさしい。」「にほんには きれいな おまつりが あります。」「まちには おおきな こうえんが あります。えきの となりです。」"],
  [240, S(18), "A は oy、B は ow。", "A は oy（オイ）、B は ow（アウ）。"],
  [240, S(19), "こたえは B の ow！ house、cow。", "こたえは B の ow（アウ）！ house の ou も、cow の ow も「アウ」。"],
  [51, S(16), "こたえは「としょかん（library）」。よく できました！", "こたえは「としょかん（library）」。「としょかんへ いこう。」 としょかんでは しずかに しようね。よく できました！"],
  [100, S(8), "たとえば「ありがとうの カードだよ。」", "たとえば「ありがとうカードだよ。」"],
  [100, S(1), "「きに いった！」", "「ありがとう。きにいったよ！」"],
  [325, S(8), "「たすけて くれたから、がんばれました。」", "「せんせいが たすけてくれたので がんばれました。」"],
  // L519 s18: Kiko's board line read at the end was labelled たとえば (as if an example)
  [519, "teacher.segments.18.subtitleJa", "たとえば「ふゆの ほうが すき。」", "キコちゃん「ふゆの ほうが すき。ゆきが すごく きれいだから。」"],
  // L551 s20: today's sentences worded differently from s14/s15 (and the school expressions)
  [551, "teacher.segments.20.subtitleJa", "「ゴーグルを つけないと いけないよ。」「てぶくろも つけないと いけない？ ― うん、つけてね。」", "「ゴーグルを つけなければ ならないよ。」「てぶくろを つけなければ ならない？ ― うん、そうだよ。」"],
  // L557 s20: today's sentences worded differently from s14-s16 (コマを うごかせる vs すすめて いいよ)
  [557, "teacher.segments.20.subtitleJa", "「まず、サイコロを ふらないと いけない。」「それから、コマを うごかせる。」「カードを みては いけない。」", "「まず、サイコロを ふらなければ ならない。」「それから、コマを すすめて いいよ。」「カードを みては いけないよ。」"],
  // L573 s20: today's sentences worded differently from s14/s15 (the lesson's point is "have to" = しなきゃ いけない)
  [573, "teacher.segments.20.subtitleJa", "「いきたいけど、おかあさんの てつだいが あるの。」「ごめん、いけない。」「きょうは いそがしいんだ。」", "「いきたいけど、おかあさんの てつだいを しなきゃ いけないんだ。」「ごめん、いけないんだ。」「きょうは いそがしいの。」"],
  // L613 s20: today's sentences worded differently from s14/s15 (stiff written style)
  [613, "teacher.segments.20.subtitleJa", "「かれは いそがしいと いって いた。」", "「かれは いそがしいって いってたよ。」"],
  [613, "teacher.segments.20.subtitleJa", "「あとで かけなおすって。」", "「あとで かけなおすって いってた。」"],
  // L806 s20: today's sentences drop つもり (I'm going to = plan) and differ from s14-s16
  [806, "teacher.segments.20.subtitleJa", "「月曜日は、あるいて 学校へ 行く。」「水曜日は、やさいを もっと たべる。」「土曜日は、そとで あそぶ。」", "「げつようびは、がっこうまで あるいて いく つもりだよ。」「すいようびは、やさいを もっと たべる つもりだよ。」「どようびは、そとで あそぶ つもりだよ。」"],
  // L957 s20: "almost as big as" glossed as 同じくらい (drops "almost"); サハラ vs サハラさばく; differs from s15/s16
  [957, "teacher.segments.20.subtitleJa", "「サハラ？ ― ちがうよ、なんきょくだよ。さむい さばくなんだ。」「いちばん 大きな あつい さばくは どれ？ ― サハラ。アメリカと 同じくらい 大きいよ。」", "「サハラさばく？ ― ちがうよ、なんきょく だよ。さむい さばくなんだ。」「いちばん 大きな あつい さばくは どれ？ ― サハラさばく。アメリカと ほぼ おなじ くらい 大きいんだ。」"],
  // L978 s1 / s20: today's sentences worded differently from s14-s16 (and from each other)
  [978, "teacher.segments.1.subtitleJa", "「ゆれが おさまったら すぐに、気を つけて そとへ 出よう。」「まず、つくえの 下に もぐろう。」「それから、ゆれが おさまるまで まとう。」", "「ゆれが おさまったら すぐに、きを つけて そとへ でてね。」「まず、つくえの 下に もぐる。それから、ゆれが おさまるまで まつ。」"],
  [978, "teacher.segments.20.subtitleJa", "「ゆれが おさまったら すぐに、気を つけて 外に 出よう。」「まず、つくえの 下に もぐる。つぎに、ゆれが おさまるまで まつ。」「つまり、まず かくれて、それから まつんだね？ ― その とおり！」", "「ゆれが おさまったら すぐに、きを つけて そとへ でてね。」「まず、つくえの 下に もぐる。それから、ゆれが おさまるまで まつ。」「じゃあ、まず かくれて、それから まつ、で いい？ ― そのとおり！」"],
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
