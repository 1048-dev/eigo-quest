// ループ 295: 23 かいめの ランダム QA（24 レッスン）の なおし（声 0・字幕だけ）
//  - L89 s18／L267 s20／L644 s8・s17・s20／L766 s8: 声で よむ 文の やくを たす
//  - L183／L214／L248／L268／L343／L377／L534／L686／L753／L766／L833／L911／L936／L949／L1030／L1065／L1136: ことばを レッスンの ほかと おなじに
// node scripts/loop295-content.mjs [--dry]   （2かい うごかしても おなじ）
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
  // L89 s18 wrap: voice appends "Bonjour! How are you? How many flags? Twelve flags! Thank you. See you!" — subtitle quoted only halves and missed the 3rd (loop266 L89)
  [89, "teacher.segments.18.subtitleJa", "きょうの ぶん「げんき？」「はたは いくつ？」", "きょうの ぶん「ボンジュール！ げんき？」「はたは いくつ？ 12まい！」「ありがとう。またね！」"],
  // L267 s20 wrap: voice appends "Haru went to Okinawa. Riko did!" — 「リコです！」 missing; おきなわへ いったよ like s16 (loop266 L267)
  [267, "teacher.segments.20.subtitleJa", "きょうの ぶん「ハルは おきなわに いった。」", "きょうの ぶん「ハルは おきなわへ いったよ。」「リコです！」"],
  // L183 s8: くも in hiragana; クモ everywhere else (vocab, expressions, s1, s3, s7, s12, s15) (loop265 L63)
  [183, "teacher.segments.8.subtitleJa", "「くもは すきじゃない。」", "「クモは すきじゃない。」"],
  // L214 s20: ほんやさん; teacher text says ほんや everywhere (expressions, s6, s7, s8, s15, s18, s19) (loop266 L87)
  [214, "teacher.segments.20.subtitleJa", "「ぎんこうと ほんやさんの あいだ。」", "「ぎんこうと ほんやの あいだ。」"],
  // L248 s20: おひる / としょしつ; lesson says きゅうしょく / としょかん (expressions, s1, s6, s7, s14, s15) (loop266 L115)
  [248, "teacher.segments.20.subtitleJa", "「いつも ともだちと おひるを たべる。」「ときどき としょしつで ほんを よむ。」", "「いつも ともだちと きゅうしょくを たべる。」「ときどき としょかんで ほんを よむ。」"],
  // L268 s20: 「ともだちを みよう。」 vs s15 / expressions 「ともだちを みて はなそう。」 (loop266 L123)
  [268, "teacher.segments.20.subtitleJa", "「ともだちを みよう。」", "「ともだちを みて はなそう。」"],
  // L343 s20: 「じゅぎょうが 6つ」 vs 「6じかん じゅぎょう」 everywhere else (expressions, s1, s6, s14, s18) (loop266 L154)
  [343, "teacher.segments.20.subtitleJa", "「1にちに じゅぎょうが 6つ あるよ。」", "「1にちに 6じかん じゅぎょうが あるよ。」"],
  // L377 s20: casual 「…いるの？ ― …いるよ。」 vs polite in s1/s8/s15/expressions (loop267 L96)
  [377, "teacher.segments.20.subtitleJa", "「かれは どこで はたらいて いるの？ ― ゆうびんきょくで はたらいて いるよ。」", "「かれは どこで はたらいて いますか。 ― ゆうびんきょくで はたらいて います。」"],
  // L534 s19: today's sentences use わたし / リコちゃん; the lesson (school, s14, conv: Haru's line) says ぼくの かばんは リコの かばんより おもい
  [534, "teacher.segments.19.subtitleJa", "「わたしの かばんは リコちゃんの かばんより おもい。」「リコちゃんの かばんの ほうが カラフルだけど、わたしの かばんの ほうが おおきい。」", "「ぼくの かばんは リコの かばんより おもい。」「リコの かばんの ほうが カラフルだけど、ぼくの かばんの ほうが おおきい。」"],
  // L644 s8 / s20: the voice appends "And then?" with no Japanese
  [644, "teacher.segments.8.subtitleJa", "くわしく ききたい？ Can you tell me more?", "くわしく ききたい？ Can you tell me more? きょうの 文「それで？」"],
  [644, "teacher.segments.20.subtitleJa", "このあと ビリモと おはなし してね！ バイバイ！", "このあと ビリモと おはなし してね！ バイバイ！ きょうの 文「それで？」"],
  // L644 s17: voice appends all three questions; tail lacks 「それで？」 and drops くわしく (s1, s15, conv)
  [644, "teacher.segments.17.subtitleJa", "「それから どう なったの？」「もっと おしえて くれる？」", "「それから どう なったの？」「もっと くわしく おしえて くれる？」「それで？」"],
  // L686 s20: 音楽 / ものさし / いる differ from おんがく / じょうぎ / ひつようです everywhere else
  [686, "teacher.segments.20.subtitleJa", "「しつもんは『しょくぶつは 音楽が すき？』です。」「しょくぶつ 2つと スピーカーと ものさしが いる。」", "「わたしたちの しつもんは『しょくぶつは おんがくが すき？』です。」「しょくぶつ 2つと スピーカーと じょうぎが ひつようです。」"],
  // L753 s8: ドラゴンに なりたい vs ドラゴンの やくを やりたい (school, s1, s14, s17)
  [753, "teacher.segments.8.subtitleJa", "「げきで ドラゴンに なりたい。」", "「げきで ドラゴンの やくを やりたい。」"],
  // L753 s20: どの やくが いい？ / わたしも！ vs どの やくが やりたい？ (s1, s15) / ぼくも！ (school, s16)
  [753, "teacher.segments.20.subtitleJa", "「どの やくが いい？ ― おひめさまの やくが やりたい。」「わたしも！ オーディションを しよう。」", "「どの やくが やりたい？ ― おひめさまの やくが やりたい。」「ぼくも！ オーディションを しよう。」"],
  // L766 s1 / s20: いってね / とっても うれしいよ vs いって / とても うれしいんだよ (school, s14, s16, s19)
  [766, "teacher.segments.1.subtitleJa", "「きもちを こめて いってね。」「ここで おひめさまは どんな きもち？ ― とっても うれしいよ。」", "「きもちを こめて いって。」「ここで おひめさまは どんな きもち？ ― とても うれしいんだよ。」"],
  [766, "teacher.segments.20.subtitleJa", "「きもちを こめて いってね。」「この セリフを いって みて。『じゆうだ！』」「ここで おひめさまは どんな きもち？ ― とっても うれしいよ。」", "「きもちを こめて いって。」「この セリフを いって みて。『じゆうだ！』」「ここで おひめさまは どんな きもち？ ― とても うれしいんだよ。」"],
  // L766 s8: the voice appends "Say it with feeling." with no Japanese
  [766, "teacher.segments.8.subtitleJa", "にっこり！", "にっこり！ 「きもちを こめて いって。」"],
  // L833 s1 / s20: today's sentences worded differently from school/s7/s14-16/conv
  [833, "teacher.segments.1.subtitleJa", "「ともだちの アマラが スワヒリごを おしえて くれた。」「ジャンボは こんにちはの いみ！」", "「ともだちの アマラが スワヒリ語を おしえて くれたよ。ジャンボは こんにちはって いみ！」"],
  [833, "teacher.segments.20.subtitleJa", "「友だちは ちがって いても、おたがいに まなべる。」「やさしさは いちばんの ことば。」", "「ともだちは ちがって いても、おたがいから まなべるんだ。」「やさしさは いちばんの ことばだよ。」"],
  // L911 s19: polite 生まれました / 村 / 山 / 人 vs うまれたよ / むら / やま / ひと everywhere else
  [911, "teacher.segments.19.subtitleJa", "「かのじょは 小さな 村で 生まれました。」「かのじょは どこで 生まれたの？ ― 山の ちかくで 生まれたよ。」「でんきは、ある 人の 一生の おはなし。」", "「かのじょは 小さな むらで うまれたよ。」「かのじょは どこで うまれたの？ ― やまの ちかくで うまれたよ。」「でんきは ある ひとの 一生の おはなしだよ。」"],
  // L936 s20: 水なしで 何日も / どれくらい / 1回で differ from the lesson wording (school, s7, s14-16, conv)
  [936, "teacher.segments.20.subtitleJa", "「ラクダは 水なしで 何日も すごせる。」「こぶに ためて いるのは しぼうで、水じゃ ない。」「ラクダは どれくらい 水を のめるの？ ― 1回で 100リットルくらい！」", "「ラクダは みずを のまずに なんにちも すごせるんだ。」「こぶに ためて いるのは、みずじゃ なくて しぼうなんだよ。」「ラクダは どのくらい みずを のめるの？ ― いちどに やく 100リットル！」"],
  // L949 s21: りく / だいたい / しめして vs りくち / やく / あらわして (school, s1, s6-9, s15-17, conv)
  [949, "teacher.segments.21.subtitleJa", "「りくの だいたい 30パーセントが さばく。」「ちきゅうの ひょうめんの だいたい 70パーセントが 水。」「きいろい ところは なにを しめして いるの？ ― さばくを しめして いるよ。」", "「りくちの やく 30パーセントは さばくだよ。」「ちきゅうの ひょうめんの やく 70パーセントは みずだよ。」「きいろの ところは なにを あらわして いるの？ ― さばくを あらわして いるよ。」"],
  // L1030 s1 / s19 / s20: まず / つぎに vs 1つめ / 2つめ (school, s6, s13, s15, s19 text, conv); s17: いっしょに あそぼうと さそおう vs あそびに さそおう
  [1030, "teacher.segments.1.subtitleJa", "「まず、みんなに あいさつ しよう。」「つぎに、じゅんばんを まもろう。」「さいごに、みんなを あそびに さそおう。」", "「1つめ、みんなに あいさつ しよう。2つめ、じゅんばんを まもろう。さいごに、あそびに さそおう。」"],
  [1030, "teacher.segments.19.subtitleJa", "「まず、みんなに あいさつ しよう。」「つぎに、じゅんばんを まもろう。」「さいごに、みんなを あそびに さそおう。」", "「1つめ、みんなに あいさつ しよう。2つめ、じゅんばんを まもろう。さいごに、あそびに さそおう。」"],
  [1030, "teacher.segments.20.subtitleJa", "「まず、みんなに あいさつ しよう。」「つぎに、じゅんばんを まもろう。」「さいごに、あそびに さそおう。」", "「1つめ、みんなに あいさつ しよう。2つめ、じゅんばんを まもろう。さいごに、あそびに さそおう。」"],
  [1030, "teacher.segments.17.subtitleJa", "さいごに、いっしょに あそぼうと さそおう。", "さいごに、あそびに さそおう。"],
  // L1065 s20: Time's up! = じかん ぎれ！ (school, s7, s16, conv), not 時間です！
  [1065, "teacher.segments.20.subtitleJa", "「時間です！ ― すばらしい まとめだったね。」", "「じかん ぎれ！ ― すばらしい まとめだったね。」"],
  // L1136 s8: かなしい きもちって いみ vs かなしい 気持ちに なる って いみ (school, s1, s15, s20)
  [1136, "teacher.segments.8.subtitleJa", "かなしい きもちって いみだよ。", "かなしい 気持ちに なる って いみだよ。"],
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
