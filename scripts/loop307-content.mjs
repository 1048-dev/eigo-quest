// ループ 307: 35 かいめの ランダム QA（22 レッスン）の なおし（声 0・字幕と ロールプレイ 日本語だけ）
//  - L430／L548／L563／L564／L590／L958／L1019／L1029／L1061／L1147 ほか: きょうの 文を レッスンの ほかと おなじに
//  - L430 s17／L513／L548／L1029: こえで よむ 英語に 日本語を つける・L868: 「」の くぎりと 1つめ／2つめ
//  - ロールプレイ 日本語: L488（ワールド 17）・L868（ワールド 29）→ roleplay-merge 17 と 29
// node scripts/loop307-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  // L488: roof = やね in every segment (loop301 did the same for L489); both おくじょう lines in the block
  [17, 488, "こんや おくじょうは さむいかな？", "こんや やねの うえは さむいかな？"],
  [17, 488, "でも おくじょうは くらいよね。", "でも やねの うえは くらいよね。"],
  [29, 868, "\"まず、じぶんの いけんを かいて。それから、りゆうを 2つ かいてね。\", \"Opinion", "\"まず、じぶんの いけんを かいて。つぎに、りゆうを 2つ かいてね。\", \"Opinion"],
  [29, 868, "かんたんだよ！ まず、じぶんの いけんを かいて。それから、", "かんたんだよ！ まず、じぶんの いけんを かいて。つぎに、"],
  [29, 868, "まず、たのしい。つぎに、あたらしい ことばを おぼえる。", "1つめ、たのしい。2つめ、あたらしい ことばを おぼえる。"],
  [29, 868, "まず、たのしい。つぎに、けんこうに いい。", "1つめ、たのしい。2つめ、けんこうに いい。"],
  [29, 868, "まず、あまい。つぎに、あまい！", "1つめ、あまい。2つめ、あまい！"],
  [29, 868, "よし！ つぎに、みんなを えがおに する！", "よし！ 2つめ、みんなを えがおに する！"],
  [29, 868, "いけん、それから りゆう 2つ。", "いけん、つぎに りゆう 2つ。"],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */
const S = (n) => `teacher.segments.${n}.subtitleJa`;
const J = S;
export const OPS = [
  // L430 s17: subtitle drops the instructions (start with / say what the animals are doing / finish with)
  [430, S(17), "This is my animal watching report. The … are … ing. Thank you for listening.", "This is my animal watching report. で はじめて、どうぶつたちが なにを しているか いってね。さいごは Thank you for listening. で おわろう。"],
  // L430 s20: today's sentences worded differently from the rest of the lesson (owner loop266:201)
  [430, S(20), "きょうの 文「どうぶつ かんさつの ほうこくです。」「うしが ねているよ。」「こひつじが はねているよ。」「きいてくれて ありがとう。」", "きょうの 文「これが わたしの どうぶつ ウォッチング ほうこくです。」「うしたちは ねています。こひつじたちは はねています。」「きいて くれて ありがとう。」"],
  // L479: riddle door = なぞなぞの とびら everywhere else (owner loop267:99/100)
  [479, S(1), "「なぞの とびらは", "「なぞなぞの とびらは"],
  [479, S(18), "「なぞの とびらは", "「なぞなぞの とびらは"],
  // L513: rock = いし in s6/s15/s17/s18; wrap also voices "Be careful!" (owners loop265:233, loop266:242)
  [513, S(1), "いちばん 大きい いわだよ。", "いちばん おおきい いしだよ。"],
  [513, S(19), "「これは たにで いちばん ながい 川。」「いちばん 大きい いわ」", "「これは たにで いちばん ながい 川です。」「いちばん おおきい いし」「きを つけて！」"],
  // L538 s18: beautiful = うつくしい in the rest of the lesson (owner loop265:245)
  [538, S(18), "いちばん きれいな ばしょです。", "いちばん うつくしい ばしょです。"],
  // L548: ネジ / てを はなして / ついに、うごいた like the rest of the lesson; wrap voices 3 sentences (owners loop265:251/252, loop266:270)
  [548, S(8), "「それから、ねじを まいて…」「さいごに、手を はなして！」", "「それから、ネジを まいて…」「さいごに、てを はなして！」"],
  [548, S(19), "たとえば「さいごに、うごいた！」", "たとえば「ついに、うごいた！」"],
  [548, S(20), "きょうの 文「それから、ねじを まいて。」「さいごに、うごいた！」", "きょうの 文「まず、はぐるまを いれて。」「それから、ネジを まいて。」「ついに、うごいた！」"],
  // L563 s20: by ～ing = 〜する ことで (lesson hook) (owner loop266:282)
  [563, S(20), "「この ボタンを おすと うごかせる。」「この レバーを ひくと とめられる。」", "「この ボタンを おす ことで うごかせるよ。」「この レバーを ひく ことで とめられるよ。」"],
  // L564 s20: reuse = もう いちど つかう (owner loop266:283)
  [564, S(20), "「この はこは また つかえるね。」", "「この はこは もう いちど つかえるよ。」"],
  // L590 s20: food stand = やたい, going to = よてい (owner loop266:306)
  [590, S(20), "「たべものの おみせと ダンス ショーが あるよ。」「4じに はじまるよ。」", "「やたいと ダンスショーが あるよ。」「4じに はじまる よていだよ。」"],
  // L590 conversation: lantern walk = ランタン ウォーク in s7 and the role-play (no owner)
  [590, "conversation.lines.3.ja", "ランタンの さんぽが", "ランタン ウォークが"],
  // L868: today's sentence split into 6 pieces, First/Second = まず/つぎに, Then = それから, べきだ; rest of lesson uses 1つめ/2つめ (owner loop265:386)
  [868, S(1), "きょうの 文「毎日 本を よむ べきだと 思う。」「まず、たのしい。」「つぎに、あたらしい ことばを まなべる。」「だから いっしょに よもう！」「まず、意見を かこう。」「それから、りゆうを 2つ いおう。」", "きょうの 文「まいにち 本を よむ ほうが いいと おもう。1つめ、たのしい。2つめ、あたらしい ことばを まなべる。だから、いっしょに よもう！」「まず、じぶんの 意見を かこう。つぎに、りゆうを 2つ かこう。」"],
  // L868 s20: wording differs from s6/s14/CONV (owner loop267:210)
  [868, S(20), "「毎日 本を よんだ ほうが いいと 思う。", "「まいにち 本を よむ ほうが いいと おもう。"],
  [868, S(20), "「まず、意見を かこう。つぎに", "「まず、じぶんの 意見を かこう。つぎに"],
  [868, S(20), "「どう やって おわれば いい？ ―", "「さいごは どう おわらせたら いい？ ―"],
  // L958 s20: same sentence is すてきな アイデア everywhere else (owner loop185:102)
  [958, S(20), "「木を うえるのは いい かんがえだと おもう。」", "「木を うえるのは すてきな アイデアだと おもう。」"],
  // L958 s21: グリーン・バレー used nowhere else (みどりの たに), しめす vs あらわす (owner loop267:287)
  [958, S(21), "きょうの 文「この グラフは 村の 木の 数を しめして いる。100本から 900本に ふえた。」「グラフは なにを しめして いるの？ ― グリーン・バレーの 木の 数を しめして いるよ。」「木の おかげで、風が よわく なった。その けっか、もっと たくさんの 鳥が すむように なった。」", "きょうの 文「この グラフは むらの 木の かずを あらわして います。100ぽんから 900ぽんに ふえました。」「グラフは なにを あらわして いるの？ ― みどりの たにの 木の かずだよ。」「木の おかげで かぜが よわく なった。その けっか、もっと たくさんの とりが すむように なったんだ。」"],
  // L1019 s20: review lesson's polite sentences worded differently from s1/s6/s7/s14-16 (owner loop267:350)
  [1019, S(20), "「てつだって いただけませんか？ チェックイン カウンターが どこか しって いますか？」「いいですよ。おみやげやさんの となりです。」「まどがわの せきを おねがい できますか？ ― かしこまりました。」", "「てつだって いただけますか？ チェックイン カウンターが どこか ごぞんじですか？」「もちろん いいですよ。おみやげやさんの となりです。」「まどがわの せきに して いただけますか？ ― かしこまりました。」"],
  // L1029 s1: voice "Sure! Thank you for asking." — うん！ missing (owner loop269:552)
  [1029, S(1), "きょうの 文「さそって くれて ありがとう。」", "きょうの 文「うん！ さそって くれて ありがとう。」"],
  // L1029 s20: いっしょに やる？ vs やらない？ everywhere; "Sure! Thank you for asking." voiced but not translated (owner loop266:483)
  [1029, S(20), "きょうの 文「いっしょに やる？」「しずかに したい ときは それで いいよ。」「また こんどね！」", "きょうの 文「いっしょに やらない？」「うん！ さそって くれて ありがとう。」「しずかに したい ときは それで いいよ。また こんどね！」"],
  // L1061 s1: In short = つまり in the whole lesson; まとめると/えさを とる differ (owner loop265:436)
  [1061, S(1), "きょうの 文「まとめると、チョウチンアンコウは ひかりを つかって えさを とる。」「それは ながすぎるよ。」「1 文で いえる？」", "きょうの 文「つまり、チョウチンアンコウは 光を つかって えさを つかまえるんだ。」「それは ながすぎるよ。1 文で いえる？」"],
  // L1061 s20: lure = ひかる さお (not えさ: the lure only LOOKS like food); かんたんに いうと vs つまり (owner loop267:392)
  [1061, S(20), "きょうの 文「かんたんに いうと、チョウチンアンコウは ひかりを つかって えさを つかまえる。」「いちばん 大切な ところは？ ― ひかる えさを つかう こと。」「それは 長すぎるよ。1つの 文で いえる？」", "きょうの 文「つまり、チョウチンアンコウは 光を つかって えさを つかまえるんだ。」「いちばん 大切な ところは どこ？ ― ひかる さおを つかう ところだよ。」「それは ながすぎるよ。1 文で いえる？」"],
  // L1147 s8: Haru's line (CONV) labelled きょうの 文, and only half translated (owner loop269:258)
  [1147, S(8), " きょうの 文「あ、なるほど。」", " さいごに ハルくん「あ、わかった。日づけが ちかいと 買わない 人も いるんだね。」"],
  // L1147 s1 / s16: today's sentences worded differently from s15/s8/s19 (owners loop269:257, loop270:54)
  [1147, S(1), "まだ 食べられる 食べものを すてるの？ ― ぴかぴかの りんごしか ほしがらない お客さんも いるから。」", "まだ 食べられる ものを すてるの？ ― ぴかぴかの りんごしか ほしがらない お客さんも いるからだよ。」"],
  [1147, S(16), "たとえば「はこの 中には なにが 入って いる？ ― へんな かたちの にんじんと じゃがいもと トマト。」", "たとえば「はこの 中には なにが 入って いるの？ ― おもしろい かたちの にんじんと じゃがいもと トマトだよ。」"],
  // L819 s17: appended voice = s15 sentence (ぼくの まちには おおきな かわと … あるよ) (owner loop264:73)
  [819, S(17), "たとえば「わたしの まちには おおきな 川と ゆうめいな おまつりが ある。」", "たとえば「ぼくの まちには おおきな かわと ゆうめいな おまつりが あるよ。」"],
  // L767 s8: Can you hear me? = きこえる？ in this lesson (s0, s1, s7, s16, s17, CONV) (owner loop269:466)
  [767, S(8), "きょうの 文「きこえますか？」", "きょうの 文「きこえる？」"],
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
