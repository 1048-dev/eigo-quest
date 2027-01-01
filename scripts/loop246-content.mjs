// ループ 246: QA（ランダム 30 レッスン）＋ 1,200 レッスン ぜんぶの スキャン 2 つ の なおし（声 0: 字幕だけ。say／黒板は かえない）
//  - マイクの めあてが とい＋こたえ（黒板）なのに 字幕が かたほう だけ → 字幕を 読むと「もういちど」（L1142／L1198 の かたち・32 か所）
//  - 字幕に だれの ことばか なまえ が ない・ふたりの ことばが つながる（L858／L1015／L1122 の かたち）
//  レッスン: L96・L111・L112・L113・L114・L115・L116・L117・L118・L119・L120・L205・L535・L703・L710・L788・L859・L882・L883・L884・L886・L892・L926・L931・L962・L964・L965・L983・L984・L985・L995・L1006・L1009・L1010・L1033・L1053・L1056・L1072・L1075・L1127・L1162・L1163・L1164・L1184・L1187・L1189・L1195・L1197・L1200
// node scripts/loop246-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */
export const OPS = [
  [931,"teacher.segments.16.subtitleJa","ほとんど ふらないよ。」","ほとんど ふらないよ。1ねんに 2、3かい くらいかな。」"],
  [1006,"teacher.segments.7.subtitleJa","「たいへん もうしわけ","ビリモ「たいへん もうしわけ"],
  [1006,"teacher.segments.7.subtitleJa","」「ありがとう ございます。","」 ビリモ「ありがとう ございます。"],
  [535,"teacher.segments.15.subtitleJa","キリン！ せいかい！","キリン！ ― せいかい！"],
  [1127,"teacher.segments.15.subtitleJa","あった？ もちろん！","あった？ ― もちろん！"],
  [96,"teacher.segments.15.subtitleJa",null,"「なんの かたち？ ― ハートだよ。」"],
  [114,"teacher.segments.14.subtitleJa",null,"「なんの どうぶつ？ ― へびだ！」"],
  [205,"teacher.segments.15.subtitleJa",null,"「おしごとは なんですか？ ― パンやです。」"],
  [703,"teacher.segments.16.subtitleJa",null,"「どの れっしゃに のって いたの？ ― 11:20の レインボー・フォールズいきの れっしゃ。」"],
  [710,"teacher.segments.15.subtitleJa",null,"「うみへ いく ところです。 ― たのしそう！ よい たびを！」"],
  [882,"teacher.segments.15.subtitleJa","アイデアは ある？」","アイデアは ある？ ― ロボットの うでは どう？」"],
  [883,"teacher.segments.14.subtitleJa","うごくの？」","うごくの？ ― ちいさな カメラと 4つの タイヤが ついて いるよ。」"],
  [884,"teacher.segments.15.subtitleJa","いけなかったの？」","いけなかったの？ ― ねこに ついて いっちゃった！」"],
  [886,"teacher.segments.14.subtitleJa","いい ところは なに？」","いい ところは なに？ ― たいへんな しごとを かわりに して くれるよ。」"],
  [886,"teacher.segments.15.subtitleJa",null,"「いい ところは なに？ ― たいへんな しごとを かわりに して くれるよ。」"],
  [892,"teacher.segments.16.subtitleJa",null,"「みらいの 学校は どんな ふうに なるかな？ ― じゅぎょうは そとで あるかも。」"],
  [926,"teacher.segments.15.subtitleJa",null,"「かのじょの いちばん 大きな こんなんは なんだった？ ― おんなのこは かがくしゃに なれないと、たくさんの ひとに いわれた。」"],
  [995,"teacher.segments.15.subtitleJa","よい たびを！」","よい たびを！ あいに とんで いくね！」"],
  [1033,"teacher.segments.15.subtitleJa",null,"「いえでは なんの 係？ ― わたしは せんたくものを たたむ 係です。」"],
  [1033,"teacher.segments.16.subtitleJa",null,"「子どもは まいにち いえの てつだいを するべき？ ― いちぶは さんせい。いそがしい 日は 小さな しごとで じゅうぶんだよ。」"],
  [1053,"teacher.segments.15.subtitleJa",null,"「日の ひかりは どこまで とどくの？ ― あかるい 日の ひかりが とどくのは、うえから 200 メートル までだけ。」"],
  [1053,"teacher.segments.16.subtitleJa",null,"「1,000 メートルより ふかい ところは どんな ようす？ ― まっくらで とても つめたいよ。」"],
  [1056,"teacher.segments.15.subtitleJa",null,"「なにを しらべたい？ ― ダイオウイカが どこまで 大きく なるか しらべたい。」"],
  [1056,"teacher.segments.16.subtitleJa",null,"「しんかいの いきものは ねむるの？ ― かがくしゃも まだ しらべて いる ところ！」"],
  [1072,"teacher.segments.15.subtitleJa",null,"「ドームの そとの 水は どのくらい つめたいの？ ― とても つめたいよ。2 から 4 どくらい。」"],
  [1075,"teacher.segments.16.subtitleJa",null,"「はい、キコさん。どうぞ。 ― ありがとう。目に ついて しつもんが あります。」"],
  [1162,"teacher.segments.16.subtitleJa",null,"「せかいの あちこちから きて くれて ありがとう。 ― こちらこそ、うれしいです。」"],
  [1163,"teacher.segments.14.subtitleJa","提案します。」","提案します。食べものの むだを へらすのに 役立ちます。」"],
  [1163,"teacher.segments.15.subtitleJa",null,"「どの 学校にも わけあい だなを おく ことを 提案します。食べものの むだを へらすのに 役立ちます。」"],
  [1164,"teacher.segments.14.subtitleJa","いい 点ですね。」","いい 点ですね。でも、だれかが たなの せわを する ひつようが あります。」"],
  [1184,"teacher.segments.16.subtitleJa",null,"「ええと。いい しつもんですね。わたしなら イルカを えらぶと 思います。」"],
  [1187,"teacher.segments.16.subtitleJa",null,"「大きく なったら なにを したい？ ― 大学で うみの どうぶつを べんきょう したい。」"],
  [1189,"teacher.segments.16.subtitleJa",null,"「いまも まいしゅうまつ およいでる？ ほんものの サンゴしょうは 見た？」"],
  [1195,"teacher.segments.16.subtitleJa",null,"「ほしに かえるの？ ― ううん。ぼくの いえは、友だちが いる ところ なんだ！」"],
  [1197,"teacher.segments.16.subtitleJa",null,"「物語は どう おわるの？ ― まだ おわって いないよ！」"],
  [1200,"teacher.segments.15.subtitleJa",null,"「さいしょは どこへ いく？ ― どこへ いっても、いっしょに いこう！」"],
  [111,"teacher.segments.6.subtitleJa","「へびを みて！」「ながいね。とても ながい！」","キコちゃん「へびを みて！」 ハルくん「ながいね。とても ながい！」"],
  [111,"teacher.segments.7.subtitleJa","「キリンを みて。くびが ながい！」「ぼくの しっぽを","リコちゃん「キリンを みて。くびが ながい！」 ビリモ「ぼくの しっぽを"],
  [112,"teacher.segments.6.subtitleJa","「みて！ ぞう！」「わあ！","リコちゃん「みて！ ぞう！」 ハルくん「わあ！"],
  [112,"teacher.segments.7.subtitleJa","「なまけものを みて。ちいさいね。ゆっくりだね。」「ねずみは おおきい？」「ううん！","キコちゃん「なまけものを みて。ちいさいね。ゆっくりだね。」 エマせんせい「ねずみは おおきい？」 ビリモ「ううん！"],
  [113,"teacher.segments.6.subtitleJa","「みて！ チーター！ はやい！」「かめを みて。","ハルくん「みて！ チーター！ はやい！」 キコちゃん「かめを みて。"],
  [113,"teacher.segments.7.subtitleJa","「ぞうの はなを みて。つよい！」「ぼくも はやいよ！ ビューン！」「あはは！","リコちゃん「ぞうの はなを みて。つよい！」 ビリモ「ぼくも はやいよ！ ビューン！」 エマせんせい「あはは！"],
  [114,"teacher.segments.6.subtitleJa","「なぞなぞ タイム！ ながくて みどり。」「なんの どうぶつ？ ヒントを ください。」「あるけないよ。くねくね できるよ。」「わかった！","リコちゃん「なぞなぞ タイム！ ながくて みどり。」 キコちゃん「なんの どうぶつ？ ヒントを ください。」 リコちゃん「あるけないよ。くねくね できるよ。」 キコちゃん「わかった！"],
  [114,"teacher.segments.7.subtitleJa","「ぼくの ばん！ おおきい。つよい。はいいろ。」「ぞうだ！」","ハルくん「ぼくの ばん！ おおきい。つよい。はいいろ。」 ビリモ「ぞうだ！」"],
  [115,"teacher.segments.6.subtitleJa","「どうぶつえんへ ようこそ！ ついてきて。」「これは はくちょう。","ハルくん「どうぶつえんへ ようこそ！ ついてきて。」 リコちゃん「これは はくちょう。"],
  [115,"teacher.segments.7.subtitleJa","「これは なまけもの。ゆっくり。かわいい！」「これは なあに？ くろと しろね。」「スカンクだよ！","キコちゃん「これは なまけもの。ゆっくり。かわいい！」 エマせんせい「これは なあに？ くろと しろね。」 ビリモ「スカンクだよ！"],
  [116,"teacher.segments.6.subtitleJa","「じぶんの ポスターを つくろう！」「キコです。","エマせんせい「じぶんの ポスターを つくろう！」 キコちゃん「キコです。"],
  [116,"teacher.segments.7.subtitleJa","「ぼくは ホットドッグが すき！ はやく はしれるよ。」「わたしは ゆうひが すき。あかと オレンジ。」「ポスターを","ハルくん「ぼくは ホットドッグが すき！ はやく はしれるよ。」 リコちゃん「わたしは ゆうひが すき。あかと オレンジ。」 ビリモ「ポスターを"],
  [117,"teacher.segments.6.subtitleJa","「これは わたしの たからもの。かいがら。ピンクなの。」「いいね！","リコちゃん「これは わたしの たからもの。かいがら。ピンクなの。」 ハルくん「いいね！"],
  [117,"teacher.segments.7.subtitleJa","「わたしの たからものは いし。ハートの いし！」「わあ、ハート！","キコちゃん「わたしの たからものは いし。ハートの いし！」 ビリモ「わあ、ハート！"],
  [118,"teacher.segments.6.subtitleJa","「どきどき する…」「キコなら できるよ！」","キコちゃん「どきどき する…」 ハルくん「キコなら できるよ！」"],
  [118,"teacher.segments.7.subtitleJa","「おおきな こえで いってね。わたしを みて。」「キコです。ほしが すき！」「すごい！","エマせんせい「おおきな こえで いってね。わたしを みて。」 キコちゃん「キコです。ほしが すき！」 リコちゃん「すごい！"],
  [119,"teacher.segments.6.subtitleJa","「リコです。どうぶつが すき。しつもんは ありますか？」「かえるは すき？」「うん、すき！","リコちゃん「リコです。どうぶつが すき。しつもんは ありますか？」 ハルくん「かえるは すき？」 リコちゃん「うん、すき！"],
  [120,"teacher.segments.6.subtitleJa","「だれから？」「こんにちは。キコです。ほしと かえるが すき。およげるよ。」「なぞなぞ","エマせんせい「だれから？」 キコちゃん「こんにちは。キコです。ほしと かえるが すき。およげるよ。」 ハルくん「なぞなぞ"],
  [120,"teacher.segments.7.subtitleJa","「ヒントを ください… わかった！ へびだ！」「みんなに","リコちゃん「ヒントを ください… わかった！ へびだ！」 ビリモ「みんなに"],
  [962,"teacher.segments.7.subtitleJa","」「『ちかく』だよ。","」 ビリモ「『ちかく』だよ。"],
  [962,"teacher.segments.7.subtitleJa","」「ないかく だよ。」","」 ビリモ「ないかく だよ。」"],
  [985,"teacher.segments.6.subtitleJa","」「だいじょうぶですか？」「ちょっと","」 リコちゃん「だいじょうぶですか？」 ビリモ「ちょっと"],
  [985,"teacher.segments.6.subtitleJa","」「しんぱい しないで。みちを","」 キコちゃん「しんぱい しないで。みちを"],
  [983,"teacher.segments.6.subtitleJa","」「はい、すこし。」「しんぱい しないで。","」 ビリモ「はい、すこし。」 ハルくん「しんぱい しないで。"],
  [1009,"teacher.segments.7.subtitleJa","「すみません、リーさん。","わたし「すみません、リーさん。"],
  [1009,"teacher.segments.7.subtitleJa","」「しんぱい しないで。さいごに","」 リーさん「しんぱい しないで。さいごに"],
  [1009,"teacher.segments.7.subtitleJa","」「かしこまりました。」","」 リーさん「かしこまりました。」"],
  [1010,"teacher.segments.6.subtitleJa","」「たいへん もうしわけ ありません。すぐに","」 ビリモ「たいへん もうしわけ ありません。すぐに"],
  [1010,"teacher.segments.7.subtitleJa","」「どう いたしまして。","」 リーさん「どう いたしまして。"],
  [964,"teacher.segments.7.subtitleJa","」「そう！ かざんは","」 エンバー「そう！ かざんは"],
  [859,"teacher.segments.7.subtitleJa","」「うーん、ちょっと まってね。","」 ビリモ「うーん、ちょっと まってね。"],
  [984,"teacher.segments.6.subtitleJa","」「たいへん！ みんな","」 わたしたち「たいへん！ みんな"],
  [984,"teacher.segments.6.subtitleJa","」「ええ。みんな","」 トモおばあちゃん「ええ。みんな"],
  [965,"teacher.segments.6.subtitleJa","」「『ちかく』の とても","」 リコちゃん「『ちかく』の とても"],
  [788,"teacher.segments.6.subtitleJa","」「せいかい！ ほかに","」 ファーン先生「せいかい！ ほかに"],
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
