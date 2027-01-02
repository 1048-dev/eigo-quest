// ループ 330: 2 しゅうめ ランダム QA（22 レッスン）の なおし（声 0・字幕 ＋ ロールプレイ 日本語）
//  - きょうの 文を レッスンの ことばに（L110／L129／L478／L544／L688／L735／L1017／L1144）・話す 人の なまえ（L30／L544／L735／L854／L1017／L1040）
//  - 声に でる 英語に 日本語を（L187／L478／L525／L625／L677／L701／L1017／L1136）・L625 Then = それから
//  - ロールプレイ 日本語を レッスンの ことばに（L185／L525／L544／L625／L677／L688／L701／L735／L854／L1017／L1040／L1136／L1144／L1162）
// node scripts/loop330-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  // L185: swimming = すいえい in the whole lesson (vocab, s4, s7, conv)
  [7, 185, "およぐのが すき。きみの ばん！", "すいえいが すき。きみの ばん！"],
  [7, 185, "ありがとう！ およぐのが すき！", "ありがとう！ すいえいが すき！"],
  // L525: one of the ～est = いちばん …の 1つ in the whole lesson (school, s6, s7, s15, s16) — whole block
  [18, 525, "かりが とても じょうずな どうぶつの 1つだよ", "かりが いちばん じょうずな どうぶつの 1つだよ"],
  [18, 525, "とても かわいい どうぶつの 1つだよ", "いちばん かわいい どうぶつの 1つだよ"],
  [18, 525, "とても はやい どうぶつの 1つだよ", "いちばん はやい どうぶつの 1つだよ"],
  [18, 525, "かりが とても じょうずな どうぶつの 1つです", "かりが いちばん じょうずな どうぶつの 1つです"],
  [18, 525, "とても おとが おおきい とりの 1つなんだ", "いちばん おとが おおきい とりの 1つなんだ"],
  // L544: Yes, that's right! = うん、その とおり！ / Like this? = こんな かんじ？ (school, s7, s15, conv) — whole block
  [19, 544, "うん、あってる！ しっかり", "うん、その とおり！ しっかり"],
  [19, 544, "\"うん、あってるよ！\"", "\"うん、その とおり！\""],
  [19, 544, "\"こう？ これで あってる？\"", "\"こんな かんじ？ これで あってる？\""],
  // L625: trip = たび in the whole lesson (vocab, school, subtitles)
  [21, 625, "わたしの りょこうの ことを", "わたしの たびの ことを"],
  [21, 625, "りょこう！ もっと おしえて！", "たび！ もっと おしえて！"],
  // L677: "is made from" = つくられる in the whole lesson — whole block
  [23, 677, "かみは なにから できてる？", "かみは なにから つくられる？"],
  [23, 677, "\"かみは きから できてるよ。\"", "\"かみは きから つくられるよ。\""],
  [23, 677, "きから できてるんだ！ すごい！", "きから つくられるんだ！ すごい！"],
  [23, 677, "ガラスは なにから できてる？", "ガラスは なにから つくられる？"],
  [23, 677, "\"ガラスは すなから できてるよ。\"", "\"ガラスは すなから つくられるよ。\""],
  [23, 677, "すなから できてるんだよ。すごい！", "すなから つくられるんだよ。すごい！"],
  // L688: key answer "We need to try again." = もう いちど ためす ひつようが ある
  [23, 688, "もう いちど ためさないと。", "もう いちど ためす ひつようが あるね。"],
  // L701: "I'm lost." = まいごに なりました in the whole lesson
  [24, 701, "すみません。みちに まよいました。たすけて", "すみません。まいごに なりました。たすけて"],
  [24, 701, "すみません。みちに まよいました！", "すみません。まいごに なりました！"],
  // L735: core sentence = モグラさんの はずは ない
  [25, 735, "モグラさんの はずが ない。", "モグラさんの はずは ない。"],
  // L854: beach = うみべ in the whole lesson (subtitles, school, CONV, tpr) — whole block
  [29, 854, "すなで あそべるから、すなはまが すき。", "すなで あそべるから、うみべが すき。"],
  [29, 854, "すなはま！ すなの おしろ！", "うみべ！ すなの おしろ！"],
  [29, 854, "こうえん、すなはま、にわ。", "こうえん、うみべ、にわ。"],
  [29, 854, "こんどは すなはまに ついて", "こんどは うみべに ついて"],
  [29, 854, "\"すなはまが いい ひとは てを あげて。\"", "\"うみべが いい ひとは てを あげて。\""],
  [29, 854, "すなはまは 3にん。にわは ひとり。", "うみべは 3にん。にわは ひとり。"],
  [29, 854, "つぎは、すなはまが", "つぎは、うみべが"],
  [29, 854, "すなはまは 3にん、にわは ひとり。", "うみべは 3にん、にわは ひとり。"],
  [29, 854, "すなはまも いい アイデア", "うみべも いい アイデア"],
  // L1017: tour names are リバー・ボート・ツアー／キャッスル・ウォーク／マーケット・フード・ツアー everywhere else — whole block
  [34, 1017, "かわの ボート ツアーを えらぶよ。", "リバー・ボート・ツアーを えらぶよ。"],
  [34, 1017, "おしろが だいすき だから、おしろ ウォークを えらぶよ。", "おしろが だいすき だから、キャッスル・ウォークを えらぶよ。"],
  [34, 1017, "フィッシュスープが だいすき だから、いちばの たべもの ツアーを えらぶよ。", "さかなの スープが だいすき だから、マーケット・フード・ツアーを えらぶよ。"],
  [34, 1017, "うん。おしろ ウォークは", "うん。キャッスル・ウォークは"],
  [34, 1017, "うん！ かわの ボート ツアーは", "うん！ リバー・ボート・ツアーは"],
  [34, 1017, "だから、おしろ ウォークに する！", "だから、キャッスル・ウォークに する！"],
  [34, 1017, "だから、おしろ ウォークに する。", "だから、キャッスル・ウォークに する。"],
  [34, 1017, "まって、おしろ ウォークは", "まって、キャッスル・ウォークは"],
  // L1040: visitors = まちに くる 人, "It will help people find their way." = みんなが みちを 見つけやすく なります, Every voice matters! = どの 声も たいせつ！ — whole block
  [35, 1040, "ございます。わたしたちの ていあんは、おとずれる ひとの ための ちずを つくる ことです。みちが わかる ように なります。", "ございます。わたしたちの ていあんは、まちに くる ひとの ための ちずを つくる ことです。みんなが みちを みつけやすく なります。"],
  [35, 1040, "\"わたしたちの ていあんは、おとずれる ひとの ための ちずを つくる ことです。みちが わかる ように なります。\"", "\"わたしたちの ていあんは、まちに くる ひとの ための ちずを つくる ことです。みんなが みちを みつけやすく なります。\""],
  [35, 1040, "おとずれる ひとの ための ちず！", "まちに くる ひとの ための ちず！"],
  [35, 1040, "どうして おとずれる ひとに ちずが いると おもうの ですか？\", [", "どうして まちに くる ひとに ちずが いると おもうの ですか？\", ["],
  [35, 1040, "どうして おとずれる ひとに ちずが いると おもうの ですか？\", \"Because", "どうして まちに くる ひとに ちずが いると おもうの ですか？\", \"Because"],
  [35, 1040, "ぼくたちの ていあんは、おとずれる ひとの ための ちずを", "ぼくたちの ていあんは、まちに くる ひとの ための ちずを"],
  [35, 1040, "みんなの こえが たいせつ！", "どの こえも たいせつ！"],
  // L1136: "Yes, I'm so nervous!" = きんちょう してる; "Learning English is ..." = えいごの べんきょうは
  [38, 1136, "うん、すごく どきどき してる！", "うん、すごく きんちょう してる！"],
  [38, 1136, "えいごは もう かんたん？ まだまだ！", "えいごの べんきょうは もう かんたん？ まだまだ！"],
  // L1144: core "Every child should be able to go to school." = いけるように するべき
  [39, 1144, "どの こどもも がっこうに いける べき だよ。", "どの こどもも がっこうに いけるように するべき だよ。"],
  // L1162: key answer = うん。ちょっと きんちょう してる けど、だいじょうぶ。
  [39, 1162, "うん。ちょっと きんちょう して いるけど、じゅんびは できたよ。", "うん。ちょっと きんちょう してる けど、だいじょうぶ。"],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */const S = (n) => `teacher.segments.${n}.subtitleJa`;
const J = S;
const C = (n) => `conversation.lines.${n}.ja`;

export const OPS = [
  // L30 s4/s5: Birimo/Haru/Riko lines with no speaker names; I'm great! = すごく げんき (conv + RP)
  [30, S(4), "「みんな、こんにちは！ げんき？」「げんきだよ！」「いいね！ ハル、きみの ばん！」「こんにちは。ハルです。", "ビリモ「みんな、こんにちは！ げんき？」 ハルくん「すごく げんき！」 ビリモ「いいね！ ハル、きみの ばん！」 ハルくん「こんにちは。ハルです。"],
  [30, S(5), "「こんにちは。リコです。うさぎが すき。たかく とべるよ。」「よく できました！", "リコちゃん「こんにちは。リコです。うさぎが すき。たかく とべるよ。」 ビリモ「よく できました！"],
  // L110 s8/s20: board lines worded unlike school / s14-s16 (だあれ / くま なの / ぼくは かえる)
  [110, S(8), "「だあれ？ ― うさぎだよ。」「くま なの？ ― ちがうよ。」", "「だれ？ ― うさぎだよ。」「くま？ ― ちがうよ。」"],
  [110, S(20), "「こんにちは！ ぼくは かえる。」「だあれ？ ― うさぎだよ。」", "「こんにちは！ かえるだよ。」「だれ？ ― うさぎだよ。」"],
  // L129 s8: two board sentences split into four 「」 and worded unlike s14/s15 (あついね。およごう。)
  [129, S(8), "たとえば「あつい。」「およごう。」「さむい。」「ゆきだるまを つくろう。」", "たとえば「あついね。およごう。」「さむいね。ゆきだるまを つくろう。」"],
  // L187 s8: voice ends with My birthday is May 5th. Happy birthday! — Happy birthday! had no Japanese; wording like s15
  [187, S(8), "たとえば「わたしの たんじょうびは 5がつ いつか。」", "たとえば「たんじょうびは 5がつ いつか。」「おたんじょうび おめでとう！」"],
  // L478 s1: first goal sentence read aloud with no Japanese
  [478, S(1), "It was quiet. I was tired", "It was quiet.（このまえの 日ようび、としょかんに いきました。しずか でした）I was tired"],
  // L478 s8: 日よう日 vs 日ようび, one board sentence split over two 「」
  [478, S(8), "たとえば「この まえの 日よう日、としょかんに いきました。」「しずかでした。」", "たとえば「このまえの 日ようび、としょかんに いきました。しずか でした。」"],
  // L478 s18: この前 / 行きました unlike every other line of the lesson (このまえの / いきました)
  [478, S(18), "「この前の 日ようび、としょかんに 行きました。」", "「このまえの 日ようび、としょかんに いきました。」"],
  // L525 s17: Your-turn example read aloud with no Japanese
  [525, S(17), "It's one of the fastest animals。", "It's one of the fastest animals.（すばやく はしる。いちばん はやい どうぶつの 1つ。）"],
  // L544 s6: Ms. Emma's "Not quite" line has no speaker label (reads as Haru)
  [544, S(6), " うーん。「ちょっと ちがうわ。", " わたし「うーん。ちょっと ちがうわ。"],
  // L544 s8: appended board Yes, that's right! glossed unlike the lesson (うん、その とおり！)
  [544, S(8), "「うん、それで いいよ！」", "「うん、その とおり！」"],
  // L625 s1: voice ends with the board line "What's your town like?" — no Japanese for it
  [625, S(1), "First、Then、Also を つかって、しつもんも しよう！", "First、Then、Also を つかって、しつもんも しよう！「あなたの まちは どんな ところ？」"],
  // L625 s8: Then glossed つぎに, but the lesson sentence right after (and school ja) uses それから
  [625, S(8), "Then（つぎに）", "Then（それから）"],
  [625, C(4), "「まず・つぎに・それに」", "「まず・それから・それに」"],
  // L625 s20: wrap voice ends with "What's your town like?" — subtitle quotes only the first sentence
  [625, S(20), "きょうの 文「わたしの たびの ことを つたえたくて かいて います。」", "きょうの 文「わたしの たびの ことを つたえたくて かいています。」「あなたの まちは どんな ところ？」"],
  // L677 s8: voice ends with the board line "Paper is made from trees." — no 「」 for it
  [677, S(8), "そして リコちゃん「ふるい かみは リサイクルできるね。」", "そして リコちゃん「ふるい かみは リサイクルできるね。」 きょうの 文「かみは きから つくられるよ。」"],
  // L688 s19: today's sentence "We need to try again." = もう いちど ためす ひつようが ある (rest of lesson), not ためそう
  [688, S(19), "もう いちど ためそう。", "もう いちど ためす ひつようが ある。"],
  // L701 s8: board "Excuse me. I'm lost. Could you help me?" read at the end, subtitle gives only まいごに なっちゃった
  [701, S(8), "たとえば「まいごに なっちゃった。」", "たとえば「すみません。まいごに なりました。たすけて もらえますか？」"],
  // L735 s8: today's sentence worded はずが (rest of lesson: はずは ない)
  [735, S(8), "たとえば「ピップかも しれないけど、モグラさんの はずが ない。」", "きょうの 文「ピップかも しれないけど、モグラさんの はずは ない。」"],
  // L735 s19: appended board is Birimo's line "So it can't be Mr. Mole. He has big paws." — subtitle gave half, no speaker
  [735, S(19), "たとえば「モグラさんは おおきな てを して いる。」", "ビリモ「じゃあ モグラさんの はずは ないね。おおきな てだもん。」"],
  // L854 s7: Riko's line "We said, Let's vote." labelled きょうの 文 — name the speaker
  [854, S(7), "きょうの 文「『たすうけつで きめよう』と いったね。」", "リコちゃん「『たすうけつで きめよう』って いったの。」"],
  // L1017 s1: appended "Read the brochure. Which tour would you choose? I'd choose the River Boat Tour because I love boats." — half translated
  [1017, S(1), "きょうの 文「パンフレットを 読んで。」", "きょうの 文「パンフレットを 読んでね。どの ツアーを えらぶ？」「わたしは リバー・ボート・ツアーに するよ。ボートが 大すきだから。」"],
  // L1017 s7: Birimo's and Ms. Emma's appended lines without speaker names, one sentence split over two 「」
  [1017, S(7), "「みんなに さかなの スープ！」「たすうけつに しよう。」「さんぽの あとで おやつも 食べられるよ。」", "ビリモ「みんなに おさかなの スープを どうぞ！」 わたし「たすうけつに しましょう。おさんぽの あとで おやつも 食べられるわよ。」"],
  // L1017 s8 / s19 / s20: today's sentences worded unlike school / s15 / s16 / CONV
  [1017, S(8), "たとえば「ボートが 大すきなので、リバー・ボート・ツアーを えらびます。」", "きょうの 文「わたしは リバー・ボート・ツアーに するよ。ボートが 大すきだから。」"],
  [1017, S(19), "きょうの 文「キャッスル・ウォークは どのくらい かかる？ ― 2時間くらい。」", "きょうの 文「キャッスル・ウォークは どのくらい かかるの？ ― やく 2じかん かかるよ。」"],
  [1017, S(20), "きょうの 文「パンフレットを 読もう。どの ツアーを えらぶ？」「ボートが 大すきだから、リバー・ボート・ツアーに する。」「キャッスル・ウォークは どのくらい かかる？ ― 2時間くらい。」", "きょうの 文「パンフレットを 読んでね。どの ツアーを えらぶ？」「わたしは リバー・ボート・ツアーに するよ。ボートが 大すきだから。」「キャッスル・ウォークは どのくらい かかるの？ ― やく 2じかん かかるよ。」"],
  // L1040 s6: "Why do you think visitors need a map?" lost "visitors" (rest of lesson: まちに くる 人に)
  [1040, S(6), "「どうして 地図が いると おもうの？」", "「どうして まちに くる 人に 地図が いると おもうの？」"],
  // L1136 s7: appended Haru/Riko lines: "Wait, really?" and "like before a recital" had no Japanese
  [1136, S(7), "ハルくん「ほんものの ちょうちょが 中に いるの？」", "ハルくん「え、ほんとに？ ほんものの ちょうちょが 中に いるの？」"],
  [1136, S(7), "「ちがうよ、ハル！ ドキドキ する って いみ。」", "「ちがうよ、ハル！ ドキドキ する って いみ。発表会の まえ みたいに。」"],
  // L1144 s1: today's sentence labelled たとえば and worded かりる？／本。 (rest of lesson: かりたい？ ― 星の 本！)
  [1144, S(1), "たとえば「どんな 本を かりる？ ― 星の 本。」", "きょうの 文「どんな 本を かりたい？ ― 星の 本！」"],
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
