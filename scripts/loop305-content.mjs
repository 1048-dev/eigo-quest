// ループ 305: 33 かいめの ランダム QA（22 レッスン）の なおし（声 0・字幕と ロールプレイの 日本語だけ）
//  - L414／L526／L546／L550／L555／L580／L596／L597／L774／L781／L864／L926／L959／L1052／L1130: きょうの 文を レッスンの ほかと おなじに
//  - L414／L526／L546／L550／L555／L583／L594／L596／L597: こえで よむ 英語に 日本語を つける・L848 s15／L652 s6 s7: 「」の くぎり
// node scripts/loop305-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  [19, 546, "\"やさしく なげてね。\"", "\"そっと なげてね。\""],
  [19, 546, "\"よし！ やさしく… とんでる！\"", "\"よし！ そっと… とんでる！\""],
  [19, 546, "\"うん！ いい はね！\"", "\"うん！ いい つばさ！\""],

];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */
const S = (n) => `teacher.segments.${n}.subtitleJa`;
export const OPS = [
  // L597 s20: voice appends the whole 3-item speech board; subtitle splits item 1, drops the Last year line + Thank you, words differ from s14-s16 (owner loop266:311)
  [597, "teacher.segments.20.subtitleJa", "きょうの 文「わたしは キコ。」「おんがくが すき。」「らいねん、たいこを ならう つもり。」", "きょうの 文「こんにちは。キコです。おんがくが すきです。」「きょねんは およげなかったけど、いまは およげる。」「らいねんは たいこを ならう つもりです。ありがとう。」"],
  // L597 s19: voice ends with board "Last year, I couldn't swim, but now I can." — no Japanese in subtitle (s15 wording)
  [597, "teacher.segments.19.subtitleJa", "next year は みらい。すばらしい！", "next year は みらい。すばらしい！ きょうの 文「きょねんは およげなかったけど、いまは およげる。」"],
  // L596 s20: ランタンの おまつり vs ランタンまつり (s6/s14/RP); never (ぜったい) dropped; 天文台 as in s7/s15/s19 (owner loop266:310)
  [596, "teacher.segments.20.subtitleJa", "「この たびの いちばんの おもいでは ランタンの おまつり。」「てんもんだいで みた ほしは わすれない。」", "「この たびの いちばんの おもいでは ランタンまつり。」「天文台の ほしは ぜったい わすれない。」"],
  // L596 s1: goal sentence read aloud, English only
  [596, "teacher.segments.1.subtitleJa", "My best memory of this trip is the lantern festival. memory は", "My best memory of this trip is the lantern festival.（この たびの いちばんの おもいでは ランタンまつり。） memory は"],
  // L580 s20: 「ランタンを ながす くにも あるよ」 vs 「いくつかの くにでは、おまつりで ランタンを うかべます。」 (s1/s6/s14/RP; loop282 L576 うかべます) (owner loop266:297)
  [580, "teacher.segments.20.subtitleJa", "「おまつりで ランタンを ながす くにも あるよ。」", "「いくつかの くにでは、おまつりで ランタンを うかべます。」"],
  // L555 s20: words differ from s15/s16; board item "We must clean up. We have to share tools." is ONE item (owner loop266:276)
  [555, "teacher.segments.20.subtitleJa", "「かたづけを しなければ ならない。」「どうぐは みんなで つかわないと いけない。」「たすけあった ほうが いい。」", "「かたづけを しなければ いけない。どうぐは みんなで つかわなければ ならない。」「おたがいに たすけあった ほうが いい。」"],
  // L555 s1: three goal rules read aloud, English only (s15/s16 glosses)
  [555, "teacher.segments.1.subtitleJa", "We must clean up。We have to share tools。We should help each other。", "We must clean up.（かたづけを しなければ いけない。） We have to share tools.（どうぐは みんなで つかわなければ ならない。） We should help each other.（おたがいに たすけあった ほうが いい。） "],
  // L550 s19: おみせ します vs みせます (s5/s13/CONV); voice also appends board "First, cut. Next, fold. Then, glue. Finally, play!" with no Japanese (owner loop266:272)
  [550, "teacher.segments.19.subtitleJa", "きょうの 文「きょうは かざぐるまの つくりかたを おみせ します。」", "きょうの 文「きょうは かざぐるまの つくりかたを みせます。」「まず きる。つぎに おる。それから はる。さいごに あそぶ！」"],
  // L550 s1: goal sentence read aloud, English only (s14 gloss)
  [550, "teacher.segments.1.subtitleJa", "First, cut。Next, fold。Then, glue。Finally, play!", "First, cut. Next, fold. Then, glue. Finally, play!（まず きる。つぎに おる。それから はる。さいごに あそぶ！）"],
  // L546 s20: 「かどを おって」 drops したに (s15/school/tpr) (owner loop266:268)
  [546, "teacher.segments.20.subtitleJa", "「それから、かどを おって。」", "「それから、かどを したに おって。」"],
  // L546 s8: おりさげる — odd word; lesson says かどを したに おる (owner loop265:249)
  [546, "teacher.segments.8.subtitleJa", "「それから、かどを おりさげる。」", "「それから、かどを したに おる。」"],
  // L546 s17: Then = それから in this lesson (s6/s8/s15), not つぎに (owner loop264:41)
  [546, "teacher.segments.17.subtitleJa", "「つぎに、かどを したに おる。」", "「それから、かどを したに おる。」"],
  // L546 s1: goal sentences read aloud, English only (s14/s15 glosses)
  [546, "teacher.segments.1.subtitleJa", "First, fold the paper in half。Then, fold the corners down。", "First, fold the paper in half.（まず、かみを はんぶんに おって。） Then, fold the corners down.（それから、かどを したに おって。） "],
  // L526 s1: goal sentences English only; appended board "What's wrong? You look sad." glossed only as 「かなしそうだね。」 (owner loop269:357)
  [526, "teacher.segments.1.subtitleJa", "The echo sounds unhappy today。What's wrong? sounds は「〜に きこえる」。 きょうの 文「かなしそうだね。」", "The echo sounds unhappy today.（きょうは こだまが げんきが なさそうに きこえる。） What's wrong?（どうしたの？） sounds は「〜に きこえる」。 きょうの 文「どうしたの？ かなしそう だね。」"],
  // L526 s20: 「きょうの こだまは かなしそうに」 vs s14/school 「きょうは こだまが げんきが なさそうに きこえる。」 (owner loop266:254)
  [526, "teacher.segments.20.subtitleJa", "「きょうの こだまは かなしそうに きこえる。」", "「きょうは こだまが げんきが なさそうに きこえる。」"],
  // L526 s8: two example sentences read aloud, English only
  [526, "teacher.segments.8.subtitleJa", "You sound unhappy。You look sad。", "You sound unhappy.（げんきが なさそうに きこえるね。） You look sad.（かなしそう だね。） "],
  // L414 s20: today's sentences worded differently from s14/s15/school (owner loop266:190)
  [414, "teacher.segments.20.subtitleJa", "「やさいは からだに いいよ。」「ごはんで げんきが でるよ。」", "「やさいは からだに いいです。」「ごはんは げんきの もとに なります。」"],
  // L414 s1: three goal sentences read aloud, English only (s14-s16 glosses)
  [414, "teacher.segments.1.subtitleJa", "Vegetables are good for you。Rice gives you energy。それと やさしい アドバイス、Don't eat too many sweets。", "Vegetables are good for you.（やさいは からだに いいです。） Rice gives you energy.（ごはんは げんきの もとに なります。） それと やさしい アドバイス、Don't eat too many sweets.（あまい ものを たべすぎないでね。）"],
  // L427 s8: 木の よこ vs 木の となり everywhere (next to = となり in s1/s7/s16/school/RP) (owner loop265:178)
  [427, "teacher.segments.8.subtitleJa", "「きつねが 木の よこに いるよ。」", "「きつねが 木の となりに いるよ。」"],
  // L594 s1: goal sentences read aloud, English only (s14/s15 glosses)
  [594, "teacher.segments.1.subtitleJa", "The island is more exciting than the market. Echo Valley was the quietest place. いちばんは", "The island is more exciting than the market.（しまは いちばより わくわくする。） Echo Valley was the quietest place.（こだまの谷が いちばん しずかな ばしょだった。） いちばんは"],
  // L583 s1: "I had a great time." read aloud, no Japanese (s15 gloss)
  [583, "teacher.segments.1.subtitleJa", "I had a great time.「まねいてくれて", "I had a great time.（とても たのしかったです。）「まねいてくれて"],
  // L1130 s8: Riko's window line (appended to the voice) labelled 「きょうの 文」 and half translated (owner loop269:249)
  [1130, "teacher.segments.8.subtitleJa", "きょうの 文「まどの そとを 見て！」", "「まどの そとを 見て！ にじに みどりが もどったよ！」"],
  // L1130 s18: today's sentence worded differently from s1/s7/s15/s21 (owner loop264:152)
  [1130, "teacher.segments.18.subtitleJa", "きょうの 文「これが すてきな アイデアの わけを 話させて ください。」", "きょうの 文「これが すばらしい アイデアだと いう りゆうを 話させて ください。」"],
  // L781 s18 quiz: appended "Look at all the steam! Where are we?" glossed as たとえば「ゆげが いっぱい！」 (half, wrong label) (owner loop265:344)
  [781, "teacher.segments.18.subtitleJa", "たとえば「ゆげが いっぱい！」", "「みて、ゆげが いっぱい！ ここは どこ？」"],
  // L781 s17: わきみず — the rest of the lesson says いずみの みず (owner loop264:69)
  [781, "teacher.segments.17.subtitleJa", "たとえば「ここの わきみずは あたたかい。」", "きょうの 文「ここの いずみの みずは あたたかいね。」"],
  // L781 s19: polite kanji 「水に 手を 入れても いいですか？」 vs 「みずに てを いれても いい？」 everywhere else (owner loop183:199, whole value)
  [781, "teacher.segments.19.subtitleJa", "「水に 手を 入れても いいですか？」", "「みずに てを いれても いい？」"],
  // L781 s20: いずみの むら vs いずみの里 (title, s6, s15) (owner loop269:468)
  [781, "teacher.segments.20.subtitleJa", "「いずみの むらへ ようこそ！」", "「いずみの里へ ようこそ！」"],
  // L774 s19 wrap: today's sentences worded differently from s13/s14/s15 (owner loop267:166)
  [774, "teacher.segments.19.subtitleJa", "きょうの 文「おひめさまが もんを あけた。」「つぎに どう なったの？ ― あかりが きえた！」「さいごに、みんなで いっしょに おんがくを えんそう したよ。」", "きょうの 文「おひめさまは もんを あけました。」「つぎに どう なったの？ ― あかりが きえたんだ！」「さいごに、みんなで いっしょに えんそう しました。」"],
  // L926 s20 wrap: today's sentences worded differently from s14/s15/s16 (なに vs なんだった, 女の子/人, ぜったいに missing) (owner loop267:249)
  [926, "teacher.segments.20.subtitleJa", "きょうの 文「でんきを よもう。かのじょの いちばん 大きな こんなんは なに？」「かのじょの いちばん 大きな こんなんは なに？ ― 女の子は かがくしゃに なれないと、たくさんの 人に いわれた こと。」「いちばん いいたい ことは なに？ ― かのじょは ゆめを あきらめなかった。」", "きょうの 文「『でんき』を よんでね。かのじょの いちばん 大きな こんなんは なんだった？」「かのじょの いちばん 大きな こんなんは なんだった？ ― おんなのこは かがくしゃに なれないと、たくさんの ひとに いわれた。」「いちばん いいたい ことは なに？ ― かのじょは ゆめを ぜったいに あきらめなかった。」"],
  // L959 s21 wrap: today's sentences worded differently from s7/s15/s16/s17 (owner loop267:289)
  [959, "teacher.segments.21.subtitleJa", "きょうの 文「ラクダには、食べなくても ながく すごせるように こぶが ある。グラフは どれくらい あついかを しめして いる。」「ラクダは こぶに 水を ためて いるの？ ― ううん、しぼうを ためて いるよ。」「水は 大切。だから 1てきも むだに しないように しよう。」", "きょうの 文「ラクダは たべものが なくても ながく すごせるように こぶが あるんだ。グラフは どれくらい あついかを あらわして いるよ。」「ラクダは こぶに 水を ためて いるの？ ― ううん、しぼうを ためて いるんだよ。」「水は たいせつだから、1てきも むだに しないように しよう。」"],
  // L959 s20: same Q ― A as s16 but ending differs (いるよ vs いるんだよ) (owner loop267:288)
  [959, "teacher.segments.20.subtitleJa", "― ううん、しぼうを ためて いるよ。」", "― ううん、しぼうを ためて いるんだよ。」"],
  // L864 s20 wrap: today's sentences worded differently from s14/s15/s16 (owner loop267:207)
  [864, "teacher.segments.20.subtitleJa", "きょうの 文「『これは さいこうの おもちゃ！』 それって 事実？」「『3ぷん まわるよ。』 とけいで たしかめられるね。」「『みんな 大すき！』 ― うーん、それは 意見だね。」", "きょうの 文「これは さいこうの おもちゃ！ って、事実なの？」「3ぷん まわる。それは とけいで たしかめられるね。」「みんな だいすき！ ― うーん、それは 意見だね。」"],
  // L864 s17: best toy ever = さいこうの おもちゃ everywhere else, here せかいいちの (owner loop264:83)
  [864, "teacher.segments.17.subtitleJa", "たとえば「『これは せかいいちの おもちゃ！』それって 事実なの？」", "きょうの 文「これは さいこうの おもちゃ！ って、事実なの？」"],
  // L864 s8: appended Kiko/Emma lines labelled たとえば and "Smart shoppers!" missing (owner loop265:384)
  [864, "teacher.segments.8.subtitleJa", "たとえば「そうだね。」「まず 事実を さがそう。」「事実が あると きめやすいよ。」", "「さんせい。まず 事実を さがそう。」「かしこい おきゃくさんね！ 事実が あると きめやすいよ。」"],
  // L848 s15: one Q ― A board split over two 「」 (no owner)
  [848, "teacher.segments.15.subtitleJa", "「ケーキと アイスクリーム、どっちが いい？」「うーん、きめるのは むずかしいな。」", "「ケーキと アイスクリーム、どっちが いい？ ― うーん、きめるのは むずかしいな。」"],
  // L1052 s19 wrap: 「うそ！ … ついて いる！」 vs s6/conversation 「うそでしょ！ … ついてる！」 (owner loop267:381)
  [1052, "teacher.segments.19.subtitleJa", "「あの 魚を 見て！ ― うそ！ 頭に ひかる えさが ついて いる！」", "「あの 魚を 見て！ ― うそでしょ！ 頭に ひかる えさが ついてる！」"],
  // L652 s6: quoted line inside Riko's words without 『』 reads as one run-on sentence (no owner)
  [652, "teacher.segments.6.subtitleJa", "「ルル！ ルルが たすけて くれて ありがとう と いったの。」", "「ルルだよ！ ルルが『たすけて くれて ありがとう』と いったの。」"],
  // L652 s7: Haru's question reads as if Haru asks "will you be my friend?" — add 『』 (no owner)
  [652, "teacher.segments.7.subtitleJa", "ハルくん「ともだちに なって くれる？ って きいたのは だれ？」", "ハルくん「『ともだちに なって くれる？』って きいたのは だれ？」"],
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
