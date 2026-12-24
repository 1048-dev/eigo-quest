// ループ 213: QA で 見つけた ないようの なおし（声が かわらない 日本語 だけ・2かい うごかしても おなじ）
// node scripts/loop213-content.mjs [--dry]  → npm run roleplay:merge -- 22
// つくりかた: node .tmp/build213.mjs（.tmp/qa213a・qa213b・qa213c の 案から）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to]（L656 かぎが かかってる） */
export const RP_OPS = [
  [22,656,"かぎが あいた！ でも もう 1つ かぎが ある。","かぎが あいた！ でも もう 1つ かぎが かかってる。"],
];

/** レッスン いがいの JSON: [file, from（1か所だけ）, to]（titles.json を レッスンと そろえる） */
export const FILE_OPS = [
  ["content/curriculum/titles.json","\"titleJa\": \"ちょっとだけ さんせい\"","\"titleJa\": \"いちぶだけ さんせい\""],
  ["content/curriculum/titles.json","ワールド29 グランドフィナーレ","ワールド29 グランドレビュー"],
];

/** レッスン まるごと: [lesson, from, to] */
export const DEEP_OPS = [];

/** 会話（conversation.lines）に 1ぎょう いれる: [lesson, index, line] */
export const LINE_INSERTS = [];

/** ていどの ことば: L849 だいめい いちぶだけ さんせい・Maybe someday = いつか きっと → かもね（L696〜718）・L787 たいてい */
export const OPS_DEGREE = [
  [849,"titleJa","ちょっとだけ さんせい","いちぶだけ さんせい"],
  [849,"vocab.0.ja","一ぶ・すこしだけ","一ぶ（ぜんぶ では ない）"],
  [696,"teacher.segments.8.subtitleJa","いつか きっと！","いつか できるかもね！"],
  [700,"teacher.segments.7.subtitleJa","いつか きっと！","いつか およげるかもね！"],
  [710,"teacher.segments.8.subtitleJa","いつか きっと！","いつか できるかもね！"],
  [718,"teacher.segments.4.subtitleJa","いつか きっと！","もしかしたら いつか！"],
  [787,"teacher.segments.20.subtitleJa","いつも なんじに ねるか","たいてい なんじに ねるか"],
];

/** ランダム 25 レッスン（L620／L616／L629 ほんを よんでいた・L620 s8 はなす 人・L656 かぎが かかってる） */
export const OPS_RANDOM = [
  [620,"teacher.segments.1.subtitleJa","ビリモは よんでいた","ビリモは ほんを よんでいた"],
  [620,"teacher.segments.6.subtitleJa","ビリモは よんでいた","ビリモは ほんを よんでいた"],
  [620,"teacher.segments.14.subtitleJa","ビリモは よんでいた","ビリモは ほんを よんでいた"],
  [620,"teacher.segments.19.subtitleJa","ビリモは よんでいた","ビリモは ほんを よんでいた"],
  [620,"conversation.lines.1.ja","ビリモは よんでいた","ビリモは ほんを よんでいた"],
  [620,"teacher.segments.8.subtitleJa","だいじょうぶだよ、ピップ。なぞは とけた！ みんなと とりたちの ために、あたらしい パイを やこう。","わたしたち「だいじょうぶだよ、ピップ。なぞは とけた！ みんなと とりたちの ために、あたらしい パイを やこう。」"],
  [656,"teacher.segments.6.subtitleJa","でも もう 1つ かぎが ある。","でも もう 1つ かぎが かかってる。"],
  [656,"conversation.lines.0.ja","でも もう 1つ かぎが ある。","でも もう 1つ かぎが かかってる。"],
  [616,"teacher.segments.19.subtitleJa","ビリモは よんでいた","ビリモは まんがを よんでいた"],
  [629,"teacher.segments.8.subtitleJa","わたしは よんでいた","わたしは ほんを よんでいた"],
];

/** あたらしい みかた: 保護者ページの「ならったこと」見出し（school.topic の 1文め）を ならう ことに・L870 グランドレビュー */
export const OPS_PARENT = [
  [450,"school.topic","草原の ステージで じっきょう ショー","いまの ようすを じっきょう（まとめ）。草原の ステージで じっきょう ショー"],
  [676,"school.topic","けんきゅうじょの ざいりょうこで","ものの ざいりょうを いう（うけみ）。けんきゅうじょの ざいりょうこで"],
  [678,"school.topic","けんきゅうじょの たんぼで","どこで そだてられるか いう。けんきゅうじょの たんぼで"],
  [689,"school.topic","けんきゅうじょの さよなら けんがく","ワールド23 の ふりかえり。けんきゅうじょの さよなら けんがく"],
  [717,"school.topic","スター・ステーションの おみやげやさんで","だれに なにを かうか いう。スター・ステーションの おみやげやさんで"],
  [732,"school.topic","どうくつの たからの おうかんが きえた。まえと いまを くらべて はなす","まえと いまを くらべて はなす。どうくつの たからの おうかんが きえた"],
  [761,"school.topic","ふるい だいほんの おわりが ない。じぶんたちで げきを つくる ことに きめる","きめた ことを いう（げきづくり）。ふるい だいほんの おわりが ない。じぶんたちで げきを つくる ことに きめる"],
  [782,"school.topic","ながい たびで つかれた キコ。ぐあいを きいて あげる","ぐあいを たずねる・こたえる。ながい たびで つかれた キコ。ぐあいを きいて あげる"],
  [788,"school.topic","ファーン先生の けんこう きょうしつ","けんこうに よい しゅうかんを せつめい。ファーン先生の けんこう きょうしつ"],
  [810,"school.topic","むらの ひろばで けんこう まつり。さいごに にじを おいかけて つぎの せかいへ","ワールド27 の まとめ。むらの ひろばで けんこう まつり。さいごに にじを おいかけて つぎの せかいへ"],
  [828,"school.topic","はしの 上の なぞとき。ステージ3 の ものがたりと すいりを ふりかえる","ものがたりと すいりの ふりかえり。はしの 上の なぞとき。ステージ3 の ものがたりと すいりを ふりかえる"],
  [839,"school.topic","はしの さよなら さんぽ。ビリモが とおくに あたらしい とうだいの ひかりを 見つける","ワールド28 の ふりかえり。はしの さよなら さんぽ。ビリモが とおくに あたらしい とうだいの ひかりを 見つける"],
  [912,"school.topic","えほんの 2ページめ。10さいの ステラが めがねの レンズで ぼうえんきょうを つくる","こどもの ころの できごとを いう。えほんの 2ページめ。10さいの ステラが めがねの レンズで ぼうえんきょうを つくる"],
  [913,"school.topic","えほんの 3ページめ。としょかんの ほんで べんきょうした ステラが 1920ねんに てんもんがくしゃに なる","おとなに なってからの ことを いう。えほんの 3ページめ。としょかんの ほんで べんきょうした ステラが 1920ねんに てんもんがくしゃに なる"],
  [914,"school.topic","えほんの 4ページめ。ぼうえんきょうが こわれても、ステラは もういちど つくりなおす","あきらめなかった ことを いう。えほんの 4ページめ。ぼうえんきょうが こわれても、ステラは もういちど つくりなおす"],
  [944,"school.topic","フェンの くにあて クイズ。ヒントを きいて、せかいの どこの くにかを あてる","くにの ばしょを いう・あてる。フェンの くにあて クイズ。ヒントを きいて、せかいの どこの くにかを あてる"],
  [950,"school.topic","かんそくじょで グラフの はっぴょうかい。4つめの たいようの クリスタルが はまる","グラフの はっぴょう（まとめ）。かんそくじょで グラフの はっぴょうかい。4つめの たいようの クリスタルが はまる"],
  [1009,"school.topic","エマ先生の パスポートが 見つからない。おちついて みんなで フロントへ。手荷物サービスの まどぐちに わすれて いたと 空港から でんわ（大人と いっしょに）","なくした ときに たすけを もとめる。エマ先生の パスポートが 見つからない。おちついて みんなで フロントへ。手荷物サービスの まどぐちに わすれて いたと 空港から でんわ（大人と いっしょに）"],
  [1022,"school.topic","こども議会の さいしょの 話題。せいふくは ひつよう？ レオと プリヤの 両方の 意見を きく","テーマを 言って 意見を つたえあう。こども議会の さいしょの 話題。せいふくは ひつよう？ レオと プリヤの 両方の 意見を きく"],
  [1023,"school.topic","アマラの しつもん。休み時間を ながく する？ 理由と れいを つけて 意見を いう","意見・理由・れいを ならべて 言う。アマラの しつもん。休み時間を ながく する？ 理由と れいを つけて 意見を いう"],
  [1054,"school.topic","ヴェイル博士と 水圧の ふしぎを 学ぶ。深海の 生きものの やわらかい 体・空気の ふくろが ない 体・大きな 目","深海の 生きものの 体を せつめい。ヴェイル博士と 水圧の ふしぎを 学ぶ。深海の 生きものの やわらかい 体・空気の ふくろが ない 体・大きな 目"],
  [1070,"school.topic","大ドームで 4 人の リハーサル。ゆっくり・区切って・きく 人を 見て・えがおで。ちえの ランプに しんじゅ 4つめ","発表の コツを つたえあう。大ドームで 4 人の リハーサル。ゆっくり・区切って・きく 人を 見て・えがおで。ちえの ランプに しんじゅ 4つめ"],
  [1105,"school.topic","迷宮の 語りの 夜（まとめ）。金の ページ 5まいめ","お話を 声に 出して 語る（まとめ）。迷宮の 語りの 夜（まとめ）。金の ページ 5まいめ"],
  [1109,"school.topic","おとぎの迷宮の さよなら。ワールド37 の ふりかえり。出口の まどの むこうに みどりの 高原","ワールド37 の ふりかえり。おとぎの迷宮の さよなら。出口の まどの むこうに みどりの 高原"],
  [1122,"school.topic","きりの 中で ハルが リコに あやまる。リコも あやまる（I didn't mean to ～.）","ていねいに あやまる。きりの 中で ハルが リコに あやまる。リコも あやまる（I didn't mean to ～.）"],
  [1124,"school.topic","ハルと リコが なかなおり。きりが はれて ハートの丘の いずみに つく","なかなおりを よびかける。ハルと リコが なかなおり。きりが はれて ハートの丘の いずみに つく"],
  [1130,"school.topic","村の 集会所で ひとりずつ スピーチ。ブラムさんが ベンチに オーケー、にじに みどりが もどる","せっとくの スピーチ（まとめ）。村の 集会所で ひとりずつ スピーチ。ブラムさんが ベンチに オーケー、にじに みどりが もどる"],
  [1135,"school.topic","村の ホールで インタビュー番組。司会は リコ、ゲストは ローワンおばあさん。にじに 青が もどる（まとめ）","インタビュー番組の 司会（まとめ）。村の ホールで インタビュー番組。司会は リコ、ゲストは ローワンおばあさん。にじに 青が もどる（まとめ）"],
  [1139,"school.topic","高原の さよならの さんぽ。ワールド38 の ふりかえり。さみしい ビリモに よりそい、空が すっかり はれわたる","ワールド38 の ふりかえり。高原の さよならの さんぽ。さみしい ビリモに よりそい、空が すっかり はれわたる"],
  [1140,"school.topic","ハートの丘で こころの フェスティバル。むらさきが もどって 6 色の にじが かんせいし、丘の 上の 雲の むこうに 大きな 円卓","ワールド38 の まとめ。ハートの丘で こころの フェスティバル。むらさきが もどって 6 色の にじが かんせいし、丘の 上の 雲の むこうに 大きな 円卓"],
  [1141,"school.topic","雲の 階段を のぼって 円卓の 会議場へ。地球儀の オービットと 6 人の 子どもたち、まだ くらい 6 つの ランタン","円卓の 会議場の ようすを せつめい。雲の 階段を のぼって 円卓の 会議場へ。地球儀の オービットと 6 人の 子どもたち、まだ くらい 6 つの ランタン"],
  [1146,"school.topic","ティアゴの おじさんの にんじん畑。かたちの おもしろい にんじんは 売りにくい（農家の 立場で 考える）","農家の 立場で 考える。ティアゴの おじさんの にんじん畑。かたちの おもしろい にんじんは 売りにくい（農家の 立場で 考える）"],
  [1147,"school.topic","サムの おばさんの 食料品店。お客さんの えらびかたや 日づけの ラベルで 食べものが すてられる。ふぞろい やさいの はこで 売る くふう","お店の 立場で りゆうを せつめい。サムの おばさんの 食料品店。お客さんの えらびかたや 日づけの ラベルで 食べものが すてられる。ふぞろい やさいの はこで 売る くふう"],
  [1149,"school.topic","会議場の アンケート。いいきりすぎずに けっかを つたえる（It seems that ～. / This might mean ～.）","アンケートの けっかを つたえる。会議場の アンケート。いいきりすぎずに けっかを つたえる（It seems that ～. / This might mean ～.）"],
  [1152,"school.topic","オービットが テーマを はっぴょう。ハルと リコの さんせいチームが 主張を いう（We believe that ～.）","チームの 主張を いう。オービットが テーマを はっぴょう。ハルと リコの さんせいチームが 主張を いう（We believe that ～.）"],
  [1156,"school.topic","サムの 町の わけあい れいぞうこ。あまった 食べものを わける（One solution is ～.）","問題の 解決策を 出す。サムの 町の わけあい れいぞうこ。あまった 食べものを わける（One solution is ～.）"],
  [1161,"school.topic","こども国際会議まで あと 1 週間。どの チームも 発表は 2 分。メモカードと ストップウォッチで れんしゅう","発表の じゅんびの しかたを 話す。こども国際会議まで あと 1 週間。どの チームも 発表は 2 分。メモカードと ストップウォッチで れんしゅう"],
  [1162,"school.topic","いよいよ こども国際会議。キコが 開会の スピーチ（Welcome, everyone.）","会議を はじめる あいさつ。いよいよ こども国際会議。キコが 開会の スピーチ（Welcome, everyone.）"],
  [1163,"school.topic","ハルと リコが チームの 提案を 発表。どの 学校にも わけあい だなを（We propose that ～.）","提案と りゆうを つたえる。ハルと リコが チームの 提案を 発表。どの 学校にも わけあい だなを（We propose that ～.）"],
  [1164,"school.topic","アミナ・ティアゴ・ナディアが しつもん。いい 点を みとめてから しんぱいを つたえる（That's a great point. However, ～.）","よい 点を みとめて しんぱいを 言う。アミナ・ティアゴ・ナディアが しつもん。いい 点を みとめてから しんぱいを つたえる（That's a great point. However, ～.）"],
  [1166,"school.topic","ナディアの 町の 新聞の 2 つの 記事。夜の 街灯を けす？ つけておく？ 両方を 読みくらべる","2 つの 記事を 読みくらべる。ナディアの 町の 新聞の 2 つの 記事。夜の 街灯を けす？ つけておく？ 両方を 読みくらべる"],
  [1169,"school.topic","会議場の さよならの さんぽ。6 人の 子に ありがとう。ワールド39 を ふりかえる","ワールド39 の ふりかえり。会議場の さよならの さんぽ。6 人の 子に ありがとう。ワールド39 を ふりかえる"],
  [1170,"school.topic","こども国際会議の 閉会式。6 つめの ランタン（希望の ランタン）が ともり、円卓から 光が 雲の 上の 星へ","ワールド39 の まとめ。こども国際会議の 閉会式。6 つめの ランタン（希望の ランタン）が ともり、円卓から 光が 雲の 上の 星へ"],
  [1182,"school.topic","エマ先生が 公園の 絵カードを 見せる。犬の さんぽ、木の 下で 読書、たこあげ、アイスクリーム屋さん。いま している ことと There is / are で 説明する","絵を 見て せつめいする（面接）。エマ先生が 公園の 絵カードを 見せる。犬の さんぽ、木の 下で 読書、たこあげ、アイスクリーム屋さん。いま している ことと There is / are で 説明する"],
  [1190,"school.topic","星の 上で みらいの ゆめフェア。4 人が ブースで ゆめを 発表。ゆめは かわっても いい。4 つめの 光（ゆめの 光）が ともる","しょうらいの ゆめと りゆうの 発表。星の 上で みらいの ゆめフェア。4 人が ブースで ゆめを 発表。ゆめは かわっても いい。4 つめの 光（ゆめの 光）が ともる"],
  [870,"titleJa","ワールド29 グランドフィナーレ","ワールド29 グランドレビュー"],
];

/** [lesson, path, from, to]  from が null なら まるごと かえる */
export const OPS = [...OPS_DEGREE, ...OPS_RANDOM, ...OPS_PARENT];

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
    JSON.parse(r.s);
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
  for (const [n, from, to] of DEEP_OPS) {
    if (to.includes(from)) throw new Error(`L${n}: to に from が ある`);
    const { file, lesson } = lessonOf(n);
    let hits = 0;
    const walk = (o) => {
      for (const k of Object.keys(o)) {
        const v = o[k];
        if (typeof v === "string" && v.includes(from)) { o[k] = v.split(from).join(to); hits++; }
        else if (v && typeof v === "object") walk(v);
      }
    };
    walk(lesson);
    if (!hits) {
      if (JSON.stringify(lesson).includes(to)) continue;
      throw new Error(`L${n}: "${from}" が ない`);
    }
    file.changed = true;
    changed += hits;
    console.log(`L${n} ${from} ×${hits}`);
  }
  for (const [n, index, line] of LINE_INSERTS) {
    const { file, lesson } = lessonOf(n);
    const lines = lesson.conversation?.lines;
    if (!lines) throw new Error(`L${n}: conversation.lines が ない`);
    if (lines.some((l) => l.en === line.en)) continue;
    lines.splice(index, 0, { ...line });
    file.changed = true;
    changed++;
    console.log(`L${n} conversation.lines +${index}`);
  }
  for (const [n, path, from, to] of OPS) {
    const { file, lesson } = lessonOf(n);
    const keys = path.split(".");
    let parent = lesson;
    for (const k of keys.slice(0, -1)) parent = parent?.[k];
    const last = keys.at(-1);
    const cur = parent?.[last];
    if (cur === undefined) throw new Error(`L${n} ${path}: not found`);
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
