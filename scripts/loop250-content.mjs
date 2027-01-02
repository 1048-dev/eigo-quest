// ループ 250: QA（1,200 レッスン スキャン「声で よむ 黒板の 文が 字幕に ない」＋ ランダム 16）の なおし（声 0・字幕 だけ）
//  - おはなしの 区切りで ビリモ・リコ・ハル・キコの ことばが 黒板から 声に つづくのに 字幕に ない 55 レッスン（L221〜L749 ＋ L976・L1094・L1164）
// node scripts/loop250-content.mjs [--dry]   （2かい うごかしても おなじ）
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
  [221,"teacher.segments.6.subtitleJa","ふたりが にほんを しょうかい！","ふたりが にほんを しょうかい！「めいっこの リリーが にほんの ことを しりたいんだって。」"],
  [251,"teacher.segments.6.subtitleJa","ハルくん「リコは どこへ いきたい？」","ハルくん「この おおきな ちずを みて！ リコは どこへ いきたい？」"],
  [271,"teacher.segments.6.subtitleJa","リコちゃん「ウミガメは クラゲを たべるの。」","リコちゃん「ウミガメは クラゲを たべるの。ほんで よんだの。」"],
  [311,"teacher.segments.6.subtitleJa","わたしが リコちゃんに","きょうは ゆめの インタビューの ひ。わたしが リコちゃんに"],
  [336,"teacher.segments.6.subtitleJa","わたしは ハルくんに ボールを なげる。","ぶかつ たいけん ウィークだよ！ わたしは ハルくんに ボールを なげる。"],
  [340,"teacher.segments.6.subtitleJa","わたし「どの ぶかつに","わたし「たいけん ウィークは おしまい。どの ぶかつに"],
  [415,"teacher.segments.7.subtitleJa","キコちゃん「さかな、さかな、さかな！」","キコちゃん「わたしの おべんとうは さかな、さかな、さかな！ それに ごはんが すこし。」"],
  [415,"teacher.segments.7.subtitleJa","そして ゆうしょうは… みんな！","あはは！ みんな よく がんばったね。そして ゆうしょうは… みんな！"],
  [427,"teacher.segments.7.subtitleJa","きつねが 木の となりに いる。」","きつねが 木の となりに いる。うさぎを みてるよ。」"],
  [452,"teacher.segments.6.subtitleJa","ハルくん「きのうは なに したの？」","ハルくん「おはよう、リコ！ きのうは なに したの？」"],
  [488,"teacher.segments.6.subtitleJa","ハルくん「15ど だよ。」","ハルくん「おんどを しらべよう。15ど だよ。」"],
  [495,"teacher.segments.6.subtitleJa","わたし「だい1もん。","わたし「うちゅう クイズナイトへ ようこそ！ だい1もん。"],
  [497,"teacher.segments.6.subtitleJa","わたし「なにに なっているかしら？」","わたし「目を とじて。いまから 20ねん ご。なにに なっているかしら？」"],
  [508,"teacher.segments.6.subtitleJa","きいてね。わたし「さいしょに","きいてね。わたし「みらいの じぶんへ メモを かきましょう。さいしょに"],
  [510,"teacher.segments.7.subtitleJa","あ、こえが かえってきた！」","あ、こえが かえってきた！」「あれが つぎの いきさき？」"],
  [561,"teacher.segments.7.subtitleJa","ハルくん「ぼくも つくりたい！」","ハルくん「はつめいって すごい！ ぼくも つくりたい！」"],
  [569,"teacher.segments.6.subtitleJa","わたし「まず なにを する？」","わたし「きょうが ここで さいごの 日。まず なにを する？」"],
  [578,"teacher.segments.6.subtitleJa","ハルくん「かごが いっぱい！」","ハルくん「かごが いっぱい！ かぼちゃ、おこめ、さつまいも！」"],
  [579,"teacher.segments.6.subtitleJa","この しゃしんは なに？」","この しゃしんは なに？ まっしろで きらきら。」"],
  [581,"teacher.segments.6.subtitleJa","きいてね。「どうぞ はいって、みんな！」","きいてね。「ここが おばさんの いえよ。どうぞ はいって、みんな！」"],
  [583,"teacher.segments.6.subtitleJa","きいてね。やどに もどる じかん。","きいてね。くらく なって きた。やどに もどる じかん。"],
  [589,"teacher.segments.6.subtitleJa","キコちゃん「さいごに おどるのは どう？」","キコちゃん「さいごに おどるのは どう？ おきゃくさんも いっしょに おどって もらおう。」"],
  [592,"teacher.segments.6.subtitleJa","ハルくん「ぼくは いま ばちを つくってる。」","ハルくん「ぼくは いま ばちを つくってる。きのうは いちばで さかなを はこんだよ。」"],
  [596,"teacher.segments.7.subtitleJa","えがおに なる。ひみつの","えがおに なる。ふるい いせきの しゃしんだよ。ひみつの"],
  [611,"teacher.segments.6.subtitleJa","キコちゃん「リコちゃんは いますか？」","キコちゃん「もしもし ハルくん、キコです。リコちゃんは いますか？」"],
  [613,"teacher.segments.7.subtitleJa","キコちゃん「いそがしいって","キコちゃん「きいて みたの。いそがしいって"],
  [621,"teacher.segments.7.subtitleJa","リコちゃん「けんめいを わすれないで！」","リコちゃん「けんめいを わすれないで！ Snow at the Tower（とうの ゆき）は どう？」"],
  [623,"teacher.segments.6.subtitleJa","リコちゃん「さいごは どう しよう？」","リコちゃん「エマ先生への メールが かけたよ。さいごは どう しよう？」"],
  [625,"teacher.segments.6.subtitleJa","きたよ！ やまの","きたよ！ みてみて！」 リコちゃん「なんて かいて あったの？」 ハルくん「やまの"],
  [629,"teacher.segments.6.subtitleJa","キコちゃん「すこし おまちください。","キコちゃん「すこし おまちください。よんで きますね。"],
  [630,"teacher.segments.7.subtitleJa","ビリモ「バナナを たべてたよ！」","ビリモ「バナナを たべてたよ！ この とうが だいすき。みんな、ありがとう！」"],
  [647,"teacher.segments.7.subtitleJa","こわかったから にげたんだね。」","こわかったから にげたんだね。かなしいね。」"],
  [659,"teacher.segments.7.subtitleJa","リコちゃん「おわりに、","リコちゃん「そして ここが えほんの へや。おわりに、"],
  [662,"teacher.segments.7.subtitleJa","ビリモ「おっと。ごめん！」","ビリモ「おっと。ごめん！ ルールを もう いちど よまなきゃ。」"],
  [670,"teacher.segments.7.subtitleJa","ビリモの にんじんは しずんだ。","ビリモの チームは にんじんが うくと よそう したけど、しずんだ。"],
  [671,"teacher.segments.6.subtitleJa","わたし「なにが おきてる？」","わたし「なべの こおりを みて。なにが おきてる？」"],
  [677,"teacher.segments.7.subtitleJa","ハルくん「ガラスも すなから つくられるんだよ。」","ハルくん「ガラスも すなから つくられるんだよ。すなって すごく かわるね！」"],
  [677,"teacher.segments.7.subtitleJa","すごく うるさい！」","すごく うるさい！ なにを してるの？」"],
  [678,"teacher.segments.7.subtitleJa","そだてられて いるわ。」","そだてられて いるわ。あなたの いえの ちかくでは、どんな たべものが そだてられて いる？」"],
  [689,"teacher.segments.8.subtitleJa","It's made of wood.","It's made of wood. リコちゃん「それに ざいりょうこで ほこりだらけの はこを みつけたね。きで できて いる！」"],
  [691,"teacher.segments.6.subtitleJa","くもの上を はしるのよ！」","くもの上を はしるのよ！ みんな、ぎんの きっぷを みせてね。」"],
  [703,"teacher.segments.7.subtitleJa","わたし「キコ、どの","わたし「かかりの ひとが れっしゃに れんらく してくれるわ。キコ、どの"],
  [704,"teacher.segments.6.subtitleJa","わたし「キコ、あなたの","わたし「かかりの ひとが あおい かばんを 2つ みつけたわ。キコ、あなたの"],
  [712,"teacher.segments.7.subtitleJa","わたし「キコは 2だんベッドの うえよ。」","わたし「キコは 2だんベッドの うえよ。リコは キコの した。でんきは 9じに きえるわ。」"],
  [713,"teacher.segments.6.subtitleJa","リコちゃん「はくぶつかんへは","リコちゃん「おはよう！ いまは クリスタル・シティに いるよ。はくぶつかんへは"],
  [713,"teacher.segments.6.subtitleJa","キコちゃん「ちかてつで いくんだよ。」","キコちゃん「ちかてつで いくんだよ。ちずは これ。」"],
  [717,"teacher.segments.7.subtitleJa","くもクッキーを かう。」","くもクッキーを かう。ふたりとも あまい ものが だいすきなんだ。」"],
  [717,"teacher.segments.7.subtitleJa","わたし「これを つつんで","わたし「ここは ただで つつんで くれるのよ。これを つつんで"],
  [719,"teacher.segments.6.subtitleJa","わたし「くもの上の","わたし「ここが しゅうてん。くもの上の"],
  [719,"teacher.segments.6.subtitleJa","かばんを わすれたよね！」","かばんを わすれたよね！ あんなに しんぱい した ことは ないよ。」"],
  [719,"teacher.segments.7.subtitleJa","リコちゃん「おおきな はてなマーク","リコちゃん「ちずを みて。おおきな はてなマーク"],
  [720,"teacher.segments.7.subtitleJa","リコちゃん「みちは なぞときの","リコちゃん「みちは スター・ステーションの うしろから はじまって、なぞときの"],
  [740,"teacher.segments.7.subtitleJa","キコちゃん「そう、せいかい！」","キコちゃん「そう、せいかい！ ハルくんに 1ポイント！」"],
  [746,"teacher.segments.7.subtitleJa","キコちゃん「それに ネコは ねむって いた。」","キコちゃん「それに ネコは ねむって いた。ネコの はずも ないね。」"],
  [749,"teacher.segments.7.subtitleJa","しょうたいじょうを くれたよ！」","しょうたいじょうを くれたよ！『こだまを たどって、ひびきの げきじょうへ』って かいて あるよ。」"],
  [976,"teacher.segments.11.subtitleJa","あなたの ばん！","あなたの ばん！「ふせて、まもって、つかまって。」「水と 食べものと かいちゅうでんとうが いる。」「ラジオと でんちと ふえを もって いこう。」"],
  [1094,"teacher.segments.9.subtitleJa","海が 目の まえに あった！」","海が 目の まえに あった！」 「その子は それまで 海を 見た ことが なかった。そして いま、海が 目の まえに あった。」"],
  [1164,"teacher.segments.15.subtitleJa","ひつようが あります。」","ひつようが あります。」「それは いい 点ですね。」"],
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
