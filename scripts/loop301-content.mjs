// ループ 301: 29 かいめの ランダム QA（24 レッスン）の なおし（声 0・字幕と かいわ ja だけ）
//  - L134 ごめんね／いいよ・L390 ビリモの ことば・L875 こえの 文の やく・L928 まず／つぎに かこう
//  - L1067 1つめ／2つめ（タイトル・かいわと おなじ）・L213／L298／L386／L483／L489／L611／L718／L924／L1025／L1045／L1188: ことばを レッスンの ほかと おなじに
// node scripts/loop301-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [

  // L489: roof = やね in vocab and every segment; the role-play partner ja says おくじょう (both lines in the block)
  [17, 489, "ぼうえんきょうを おくじょうに はこばなきゃ。", "ぼうえんきょうを やねに はこばなきゃ。"],
  [17, 489, "おくじょうに ついた！", "やねに ついた！"],
  // L1067 T3: まず/つぎに → 1つめに/2つめに (both options; kana, RP style)
  [36, 1067, "\"まず、しんかいは くらい。つぎに、つめたい。さいごに、すいあつが つよい。\"", "\"1つめに、しんかいは くらい。2つめに、つめたい。さいごに、すいあつが つよい。\""],
  [36, 1067, "\"うん！ まず、しんかいは くらい。つぎに、つめたい。さいごに、すいあつが つよい。\"", "\"うん！ 1つめに、しんかいは くらい。2つめに、つめたい。さいごに、すいあつが つよい。\""],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */
const S = (n) => `teacher.segments.${n}.subtitleJa`;
export const OPS = [
  // L134 wrap: the voice reads "Sorry. I have swimming on Saturday. OK. Let's play on Sunday!" but the subtitle dropped ごめんね / いいよ (s14/s15 have them). loop266 set this.
  [134, "teacher.segments.19.subtitleJa", "きょうの ぶん「どようびは すいえいが あるの。」「にちようびに あそぼう！」", "きょうの ぶん「ごめんね。どようびは すいえいが あるの。」「いいよ。にちようびに あそぼう！」"],
  // L213 wrap: "Where is the bookstore?" is 「ほんやは どこですか？」 everywhere else in the lesson (s6, s14, conversation). loop266 set this.
  [213, "teacher.segments.20.subtitleJa", "「ほんやさんは どこ？」", "「ほんやは どこですか？」"],
  // L298 wrap: "Please help the earth." is 「ちきゅうを たすけてください。」 everywhere else (school, s6, s15, conversation). loop266 set this.
  [298, "teacher.segments.20.subtitleJa", "「ちきゅうを まもって ください。」", "「ちきゅうを たすけてください。」"],
  // L386 s8: fish market = さかないちば in the rest of the lesson (school, s15); one board answer sentence was split over two 「」. loop265 set this.
  [386, "teacher.segments.8.subtitleJa", "「ううん、はたらいて いないよ。」「さかなの いちばで はたらいているよ。」", "「ううん、はたらいて いないよ。さかないちばで はたらいているよ。」"],
  // L390 wrap: the appended board line is Birimo's line (conversation), not today's sentence; "Everyone, look!" had no gloss. loop266 set this.
  [390, "teacher.segments.18.subtitleJa", "きょうの ぶん「ちずに あたらしい ばしょが でてるよ。」「たべものが いっぱいの にぎやかな いちば！」", "ビリモ「みんな、みて！ ちずに あたらしい ばしょが でてきた。たべものが いっぱいの にぎやかな いちばだ！」"],
  // L483 s19: wrap today's sentences differ from s14/s15/school (visit = あいに いく, for my brother = おにいちゃんの ぶん)  owner: loop266:226
  [483, "teacher.segments.19.subtitleJa", "「おばあちゃんの いえに いく よていだよ。」「これは おにいちゃんに。」", "「おばあちゃんに あいに いく よていです。」「これは おにいちゃんの ぶんです。」"],
  // L489 s1: example differs from s15/school (carry = はこぶ)  owner: loop267:102
  [489, "teacher.segments.1.subtitleJa", "たとえば「この はこ、おもいな。 ― わたしが もつよ。」", "たとえば「この はこ おもいね。 ― ぼくが はこぶよ。」"],
  // L489 s20: I'll carry it. = ぼくが はこぶよ (s15/school)  owner: loop266:229
  [489, "teacher.segments.20.subtitleJa", "「はこんで あげる。」", "「ぼくが はこぶよ。」"],
  // L611 s20: wrap wording differs from s15/s16/s19/school (うけたまわり, Sure. missing)  owner: loop266:323
  [611, "teacher.segments.20.subtitleJa", "「でんごんを うけたまわりましょうか？」「つたえて おくね。」", "「でんごんを うけましょうか？」「わかりました。つたえておきます。」"],
  // L718 s1: It was amazing. = すごかった (s8/s15/school)  owner: loop269:447
  [718, "teacher.segments.1.subtitleJa", "たとえば「すごく よかったよ。」", "たとえば「すごかった。」"],
  // L718 s20: wrap wording differs from s15/s16/school  owner: loop266:390
  [718, "teacher.segments.20.subtitleJa", "「カナダに 1かい 行った ことが あるよ。」「すごく よかった。」「いつか どの 国に 行きたい？」", "「カナダに 1かい いった ことが あるよ。すごかった。」「いつか どの くにに いって みたい？」"],
  // L875 s19: Emma's spoken answer lines shown in English only
  [875, "teacher.segments.19.subtitleJa", "こたえは A！ Please follow me. それから Here we are!", "こたえは A！ Please follow me.「ついて きて ください。」 それから Here we are!「さあ、つきました！」"],
  // L924 s1/s20: love = すきだった (s7/s14/school), never gave up = ぜったいに あきらめなかった (s8/s15/school)  owner: loop267:245/246
  [924, "teacher.segments.1.subtitleJa", "「はじめて すいせいを 見たのは いつ ですか？ どうして 星が 大すき だったの ですか？」", "「はじめて すいせいを 見たのは いつですか？ どうして ほしが すきだったのですか？」"],
  [924, "teacher.segments.20.subtitleJa", "「はじめて すいせいを 見たのは いつ ですか？ どうして 星が 大すき だったの ですか？」", "「はじめて すいせいを 見たのは いつですか？ どうして ほしが すきだったのですか？」"],
  [924, "teacher.segments.20.subtitleJa", "たくさんの 人に だめと いわれたけど、あきらめなかった。", "たくさんの ひとに だめと いわれたけど、ぜったいに あきらめなかった。"],
  // L928 s1: "First, write who your hero is. Then, give two reasons." glossed as 「それから、りゆうを 2つ いおう。」 (write → say, First half missing)  owner: loop265:405
  [928, "teacher.segments.1.subtitleJa", "「それから、りゆうを 2つ いおう。」", "「まず、ヒーローが だれかを かこう。つぎに、りゆうを 2つ かこう。」"],
  // L1025 s20: wrap wording differs from s6/s14-s16/school/conv  owner: loop267:353
  [1025, "teacher.segments.20.subtitleJa", "「いっぽうでは、せいふくは 時間の せつやくに なる。もう いっぽうでは、せいとが ふくを えらべない。」「いっぽうでは、休み時間が 長いと リラックス できる。もう いっぽうでは、学校が おわるのが おそく なる。」「それ、どういう いみ？ ― まいあさ ふくを えらばなくて いいって こと。」", "「いっぽうでは、せいふくは 時間の せつやくに なる。でも そのいっぽうで、生徒は ふくを えらべない。」「いっぽうでは、ながい 休み時間で リラックス できる。でも そのいっぽうで、学校が おわるのが おそく なる。」「それって どういう いみ？ ― まいあさ ふくを えらばなくて いいって いう いみだよ。」"],
  // L1045 s1/s20: polite-request lesson; wrap made "Could you ...?" casual (くれる？) and wording differs from s14-s16/school  owner: loop269:212, loop267:373
  [1045, "teacher.segments.1.subtitleJa", "「いすに 1まいずつ なふだを おいて もらえますか？ ― いいですよ。」", "「それぞれの いすに なふだを おいて もらえますか？ ― いいですよ、まかせて。」"],
  [1045, "teacher.segments.20.subtitleJa", "「いすを ならべるのを てつだって いただけますか？」「それぞれの いすに 名ふだを おいて くれる？ ― いいよ、まかせて。」「いすの 上に 立たないで もらえますか？ ― あっ、ごめんなさい！ そうだね。」", "「いすを ならべるのを てつだって もらえませんか？」「それぞれの いすに なふだを おいて もらえますか？ ― いいですよ、まかせて。」「いすの 上に たたないで もらえるかな？ ― あ、ごめん！ そうだね。」"],
  // L1067: title / school / conv / tpr cards say 1つめ・2つめ; subtitles say まず・つぎに (same family as loop 295 L1030). Also しんかい/水あつ/水の 力 → 深海/水圧 (readings.json has 深海は・水圧が)
  [1067, "teacher.segments.1.subtitleJa", "「まず、しんかいは くらい。つぎに、つめたい。さいごに、水あつが つよい。」", "「1つめに、深海は くらい。2つめに、つめたい。さいごに、水圧が つよい。」"], // loop267:403
  [1067, "teacher.segments.7.subtitleJa", "「まず、深海は くらい。つぎに、つめたい。さいごに、水圧が つよい。」", "「1つめに、深海は くらい。2つめに、つめたい。さいごに、水圧が つよい。」"],
  [1067, "teacher.segments.11.subtitleJa", "ゆびを 1本。まず！ 2本。つぎに！ 3本。さいごに！", "ゆびを 1本。1つめ！ 2本。2つめ！ 3本。さいごに！"],
  [1067, "teacher.segments.13.subtitleJa", "つぎに！ まず！ さいごに！ まず！", "2つめ！ 1つめ！ さいごに！ 1つめ！"],
  [1067, "teacher.segments.14.subtitleJa", "「まず、深海は くらい。」", "「1つめに、深海は くらい。」"],
  [1067, "teacher.segments.15.subtitleJa", "「つぎに、つめたい。", "「2つめに、つめたい。"],
  [1067, "teacher.segments.17.subtitleJa", "「まず、おきる。つぎに、あさごはんを 食べる。", "「1つめに、おきる。2つめに、あさごはんを 食べる。"],
  [1067, "teacher.segments.19.subtitleJa", "「まず、しんかいは くらい。」「つぎに、つめたい。」「さいごに、水の 力が つよい。」", "「1つめに、深海は くらい。2つめに、つめたい。さいごに、水圧が つよい。」"], // loop265:443
  [1067, "teacher.segments.20.subtitleJa", "「まず、しんかいは くらい。つぎに、つめたい。さいごに、水あつが つよい。」", "「1つめに、深海は くらい。2つめに、つめたい。さいごに、水圧が つよい。」"], // loop267:404
  // L1188 s1: first quote repeats a sentence the say already speaks (and words it differently from the subtitle just before)  owner: loop267:617
  [1188, "teacher.segments.1.subtitleJa", " きょうの 文「英語を つかって、せかいじゅうで ともだちを つくりたいな。」「英語を どんなふうに", " きょうの 文「英語を どんなふうに"],
  // L1188 s17: question and answer split over two 「」 (loop 299 shape)
  [1188, "teacher.segments.17.subtitleJa", "「どんな しごとが したい？」「ほんやくかに なりたい。」", "「どんな しごとを したい？ ― ほんやくかに なりたいな。」"],
  // L1188 s18: えいご in kana vs 英語 in s15 and the rest of the lesson  owner: loop264:167
  [1188, "teacher.segments.18.subtitleJa", "「えいごを つかって せかいじゅうに 友だちを つくりたい。」", "「英語を つかって、せかいじゅうに 友だちを つくりたい。」"],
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
