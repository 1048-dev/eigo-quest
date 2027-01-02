// ループ 335: 2 しゅうめ ランダム QA（22 レッスン）の なおし（声 0・字幕 ＋ ロールプレイ 日本語）
//  - おすすめ の 訳（L290）・きょうの 文を レッスンの ことばに（L713／L728／L937／L938／L1015／L1039）・まとめ（L1065）・s15 の 訳（L999）
//  - ロールプレイ 日本語を レッスンの ことばに（L290／L615／L713／L728／L732／L937／L938／L999／L1065）
// node scripts/loop335-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  [10, 290, "わたしたちの ほんを よんでね！", "わたしたちの ずかんを よんでね！"],
  [10, 290, "たのしい ほんだよ！ みんな よんでね！", "たのしい ずかんだよ！ みんな よんでね！"],
  // L615: メッセージ vs でんごん everywhere else
  [21, 615, "メッセージは ひとと ひとを つなぐね！", "でんごんは ひとと ひとを つなぐね！"],
  // L713: key phrase いこう (let's go) vs いってね; line names ブルー・ライン / グリーン・ライン as in the lesson
  [24, 713, "ちかてつで はくぶつかんへ いこう。", "ちかてつで はくぶつかんへ いってね。"],
  [24, 713, "まず、ブルーラインに のって。", "まず、ブルー・ラインに のって。"],
  [24, 713, "ブルーライン だね。", "ブルー・ライン だね。"],
  [24, 713, "ブルーライン。あそこだよ！", "ブルー・ライン。あそこだよ！"],
  [24, 713, "それから、グリーンラインに のって。", "それから、グリーン・ラインに のって。"],
  [24, 713, "グリーンライン だね。", "グリーン・ライン だね。"],
  // L728: Birimo's Whoooo is ウゥゥー in the lesson; key phrase wording
  [25, 728, "ヒューー！ あれ なに？", "ウゥゥー！ あれ なに？"],
  [25, 728, "きいて！ ヒューー！", "きいて！ ウゥゥー！"],
  [25, 728, "ちがうよ！ おばけの はずが ない。おばけは ほんとは いないよ！", "ちがうよ！ おばけの はずが ないよ。おばけは ほんとうは いないもの！"],
  [25, 728, "ちがうよ。おばけは ほんとは いないよ！", "ちがうよ。おばけは ほんとうは いないもの！"],
  // L732: key phrases worded like the lesson
  [25, 732, "きのうは ここに おうかんが あったのに。いまは なくなってる。", "おうかんは きのう ここに あったのに。いまは ない。"],
  [25, 732, "うん！ きっと どうくつの どこかに あるよ。", "うん！ どうくつの どこかに ある はずだよ。"],
  // L937: key phrase みみを して いる → もって いる
  [32, 937, "いいよ！ さばくの キツネは すずしく いられる ように、おおきな みみを して いるんだよ。", "いいよ！ さばくの キツネは、すずしく いられるように おおきな みみを もって いるんだよ。"],
  [32, 937, "うん！ さばくの キツネは すずしく いられる ように、おおきな みみを して いるんだよ。", "うん！ さばくの キツネは、すずしく いられるように おおきな みみを もって いるんだよ。"],
  // L938: thick stem = ぶあつい くき, lose less water = みずを にがさない (as in the lesson)
  [32, 938, "どうして くきは こんなに ふといの？", "どうして くきは こんなに ぶあついの？"],
  [32, 938, "サボテンは ふとい くきに みずを ためて いるから です。", "サボテンは ぶあつい くきに みずを ためて いるから です。"],
  [32, 938, "サボテンは ふとい くきに みずを ためて いるんです。", "サボテンは ぶあつい くきに みずを ためて いるんです。"],
  [32, 938, "みずを へらさない ためと、どうぶつを ちかづけない ため です。", "みずを にがさない ためと、どうぶつを ちかづけない ため です。"],
  [32, 938, "だいじょうぶ？ みずを へらさない ためと", "だいじょうぶ？ みずを にがさない ためと"],
  // L999: polite counter request as in the lesson (したいのですが / いただけますか)
  [34, 999, "こんにちは。えんを りょうがえ したいです。", "こんにちは。えんを りょうがえ したいのですが。"],
  [34, 999, "えんを ドルに りょうがえ したいです。", "えんを ドルに りょうがえ したいのですが。"],
  [34, 999, "えんを りょうがえ したいです！", "えんを りょうがえ したいのですが。"],
  [34, 999, "はい。コインも もらえますか？", "はい。コインも いただけますか？"],
  [34, 999, "コインも もらえますか？ バスに", "コインも いただけますか？ バスに"],
  // L1065: Time's up = じかん ぎれ in the lesson
  [36, 1065, "\"しゅうりょう！ すばらしい まとめ だったよ。\"", "\"じかん ぎれ！ すばらしい まとめ だったよ。\""],
  [36, 1065, "しゅうりょう！ すばらしい まとめ だったよ。それ", "じかん ぎれ！ すばらしい まとめ だったよ。それ"],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */const S = (n) => `teacher.segments.${n}.subtitleJa`;
const J = S;
const C = (n) => `conversation.lines.${n}.ja`;

export const OPS = [
  [290, "teacher.segments.7.subtitleJa", "ハルくん「ぼくは アップルパイ。あまいよ。」 ビリモ「ぼくは そら。ひろくて あおいよ！」", "ハルくん「アップルパイが おすすめ。あまいよ。」 ビリモ「そらが おすすめ。ひろくて あおいよ！」"],
  [290, "conversation.lines.2.ja", "ぼくは アップルパイ。", "アップルパイが おすすめ。"],
  [290, "conversation.lines.3.ja", "ぼくは そら。", "そらが おすすめ。"],
  // L713 s8: example wording differs from s1/s14-s16/s20 (owner loop265)
  [713, S(8), "たとえば「はくぶつかんまで ちかてつに のって。」「クリスタル・スクエアで のりかえて。」「2つめの えきで おりて。」", "たとえば「ちかてつで はくぶつかんへ いってね。」「クリスタル・スクエアで のりかえてね。」「2つめの えきで おりてね。」"],
  // L728 s19: いないよ vs いないもの in s1/s14/s20 (owner loop269)
  [728, S(19), "さいごに「おばけは ほんとうは いないよ！」", "さいごに「おばけは ほんとうは いないもの！」"],
  // L937 today's sentence quotes worded unlike s14-s16 (owners loop269 / loop264 / loop267)
  [937, S(1), "きょうの 文「フェネックギツネの あしが ふさふさなのは どうして？ ― あつい すなの 上を あるける ように。」", "きょうの 文「どうして フェネックの あしには けが はえて いるの？ ― あつい すなの うえを あるけるように だよ。」"],
  [937, S(17), "きょうの 文「さばくの キツネは すずしく いられるように 大きな 耳を して いる。」", "きょうの 文「さばくの キツネは、すずしく いられるように 大きな みみを もって いるんだ。」"],
  [937, S(20), "きょうの 文「さばくの キツネは、すずしく いられるように 大きな 耳を して いる。」「どうして フェネックは 足に 毛が ふさふさ なの？ ― あつい すなの 上を あるけるように。」「ひるは あなの 中で ねて、よるに かりを するよ。」", "きょうの 文「さばくの キツネは、すずしく いられるように 大きな みみを もって いるんだ。」「どうして フェネックの あしには けが はえて いるの？ ― あつい すなの うえを あるけるように だよ。」「ひるまは あなの なかで ねて、よるに えものを さがすんだ。」"],
  // L938 s19: 水を ためる vs みずを ためて いる (s1/s14/s20) (owner loop265)
  [938, S(19), "きょうの 文「サボテンは ぶあつい くきに 水を ためる。」", "きょうの 文「サボテンは、ぶあつい くきに みずを ためて いるんだ。」"],
  // L999 s15: voice ends with board "Thank you. Let's count it together." — no Japanese for it
  [999, S(15), "「いっしょに かぞえよう。 ― 10、20、30！」", "「いっしょに かぞえよう。 ― 10、20、30！」 きょうの 文「ありがとう。いっしょに かぞえよう。」"],
  // L1015 today's sentence quotes worded unlike s6/s7/s13-s15 (one board sentence split in two 「」, まちの はくぶつかん, すばらしい) (owners loop265 / loop267)
  [1015, S(1), "きょうの 文「時計台に いった。」「それから、川で ボートに のった。」「さいごに、まちの はくぶつかんに いった。」「すばらしい 1日だった！」", "きょうの 文「とけいだいに いったよ。それから、川で ボートに のったよ。」「さいごに はくぶつかんへ いったよ。すてきな 1日だった！」"],
  [1015, S(18), "きょうの 文「さいごに、まちの はくぶつかんに いった。」「すばらしい 1日だった！」", "きょうの 文「さいごに はくぶつかんへ いったよ。すてきな 1日だった！」"],
  [1015, S(19), "きょうの 文「時計台に 行った。それから、川で ボートに のった。」「その あと なにを したの？ ― その あと、川の そばで おひるごはんを 食べた。」「さいごに、まちの はくぶつかんへ 行った。すばらしい 一日だった！」", "きょうの 文「とけいだいに いったよ。それから、川で ボートに のったよ。」「その あと なにを したの？ ― その あと、川の そばで おひるごはんを たべたよ。」「さいごに はくぶつかんへ いったよ。すてきな 1日だった！」"],
  // L1039 today's sentence quotes worded unlike s14/s16 (かはんすう / かんこうきゃく むけの 地図) (owners loop269 / loop267)
  [1039, S(1), "きょうの 文「過半数が 地図の 案に とうひょう しました。 ― つまり、はんぶんより おおいと いう こと。」", "きょうの 文「過半数が 地図の 案に とうひょう しました。― 半分より 多いって いう ことだね。」"],
  [1039, S(20), "きょうの 文「12人が その アイデアに とうひょう した。」「かはんすうが かんこうきゃく むけの 地図に とうひょう した。 ― つまり、半分より 多いと いう こと。」", "きょうの 文「12 人が その アイデアに とうひょう しました。」「過半数が 地図の 案に とうひょう しました。― 半分より 多いって いう ことだね。」"],
  // L1065 That was a great summary: s7/s16 すごく いい まとめ vs school/CONV/s20 すばらしい まとめ
  [1065, S(7), "すごく いい まとめ だったよ。", "すばらしい まとめだったね。"],
  [1065, S(16), "「じかん ぎれ！ ― すごく いい まとめ だったよ。」", "「じかん ぎれ！ ― すばらしい まとめだったね。」"],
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
