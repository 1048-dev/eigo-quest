// ループ 270: QA の なおし（声 0・字幕 subtitleJa 39）
//  - ループ 264 の「Your turn」スキャン（.tmp/qa264/yt.mts）は 黒板に「Q ― A」が ある 区切りを はじめから とばして いた
//    → .tmp/qa270/yt.mts（その はんたい）で 41 区切り → 声の さいごに よむ 黒板の「Q ― A」が 字幕に ない 39 区切りを なおす
//    （のこす: L822 s16「I think.」・L957 s17「Is it? ― No, it's.」は「～」の わくが こわれた 黒板〈src が いる〉）
//  - 訳は おなじ レッスンの repeat／goal の 字幕と おなじ ことば
// node scripts/loop270-content.mjs [--dry]   （2かい うごかしても おなじ）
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
  [353,"teacher.segments.8.subtitleJa","use で こたえてね。","use で こたえてね。 きょうの ぶん「どうやって がっこうへ いきますか。 ― あるいて いきます。」"],
  [712,"teacher.segments.17.subtitleJa","に おやすみを いおう！","に おやすみを いおう！ きょうの 文「どの ベッドが わたしの？ ― あなたは 2だんベッドの うえよ。」"],
  [721,"teacher.segments.17.subtitleJa","よ！」と こたえてみて。","よ！」と こたえてみて。 きょうの 文「ここは どこ？ ― なぞときの どうくつの なかだよ。」"],
  [778,"teacher.segments.1.subtitleJa","「きみの ばんだよ！」","「きみの ばんだよ！ ― よし。ドラゴン！」"],
  [778,"teacher.segments.16.subtitleJa","ことばを 1つ いって！","ことばを 1つ いって！ きょうの 文「きみの ばんだよ！ ― よし。ドラゴン！」"],
  [807,"teacher.segments.17.subtitleJa","い。ほんとう？ うそ？」","い。ほんとう？ うそ？」 きょうの 文「ほんとう？ うそ？ ― ほんとう！」"],
  [823,"teacher.segments.17.subtitleJa"," かんがえを いってね。"," かんがえを いってね。 きょうの 文「さんせい？ ― うん、さんせい。」「どうかな。」"],
  [857,"teacher.segments.1.subtitleJa","と ちがうよ。つまり…」","と ちがうよ。つまり…」 きょうの 文「うん、その とおり。 ― わかった！」「ちょっと ちがうよ。おひるまえに おわらせよう って いう いみ。」"],
  [901,"teacher.segments.18.subtitleJa","かいろうの ばんにん！」","かいろうの ばんにん！」 きょうの 文「あなたは だれ？ ― わしは オールド・トック、かいろうの ばんにんじゃ。」"],
  [979,"teacher.segments.17.subtitleJa","ょうぶ」と こたえてね。","ょうぶ」と こたえてね。 きょうの 文「おべんとうばこを とりに もどって いい？ ― いまは だめ。あとで だいじょうぶ。」"],
  [985,"teacher.segments.17.subtitleJa"," つめて ちょうだい。」"," つめて ちょうだい。」 きょうの 文「なにを てつだえる？ ― くつしたと てぶくろと あたたかい ぼうしを つめて ちょうだい。」"],
  [989,"teacher.segments.17.subtitleJa","とを つづけて いおう。","とを つづけて いおう。 たとえば「島で なにを まなんだ？ ― 火山が おんせんを つくる ことを まなんだよ。」"],
  [1001,"teacher.segments.8.subtitleJa"," ひとばん ねる こと！"," ひとばん ねる こと！ きょうの 文「なんぱく されますか？ ― 4はくです。」「へやの かぎです。」"],
  [1012,"teacher.segments.17.subtitleJa"," してね。さあ、どうぞ！"," してね。さあ、どうぞ！ たとえば「なにに なさいますか？ ― フィッシュ・アンド・チップスを おねがいします。」"],
  [1033,"teacher.segments.17.subtitleJa","係です。」 おしえてね！","係です。」 おしえてね！ たとえば「いえでは なんの 係？ ― わたしは せんたくものを たたむ 係です。」"],
  [1038,"teacher.segments.17.subtitleJa","けいかくを 見つけてね！","けいかくを 見つけてね！ たとえば「花だんと 小さな あそび場を いっしょに つくったら どう？ ― それなら こうへいだね。」"],
  [1056,"teacher.segments.1.subtitleJa","らべたい？」と きこう。","らべたい？」と きこう。 たとえば「わたしの けんきゅうの といは、しんかいの 魚は どうやって えさを 見つけるの？ です。」「なにを しらべたい？ ― ダイオウイカが どのくらい 大きく なるか しらべたい。」"],
  [1070,"teacher.segments.17.subtitleJa","にっこり して みて。」","にっこり して みて。」 たとえば「わたしの 発表、どうだった？ ― はっきり はなせて いたよ。でも もう すこし 大きな 声で はなして みて。」"],
  [1077,"teacher.segments.18.subtitleJa","んがえを つけたしてね。","んがえを つけたしてね。 たとえば「子どもに なにが できる？ ― プラスチックを へらして、じぶんの ボトルを もって いけるよ。」"],
  [1079,"teacher.segments.17.subtitleJa","で りゆうを つけよう。","で りゆうを つけよう。 たとえば「いちばん すきな 場所は どこだった？ ― サンゴ図書館。オズウィンさんが たすけて くれたから。」"],
  [1081,"teacher.segments.15.subtitleJa","ろの あんないがかり！」","ろの あんないがかり！」 きょうの 文「きみは だれ？ ― ぼくは ニブ。この めいろの あんないがかりだよ。」"],
  [1084,"teacher.segments.15.subtitleJa","ラゴンが 出て くる！」","ラゴンが 出て くる！」 たとえば「これらの お話の きょうつうてんは なに？ ― どれも まほうの どうぐが 出て くる。」"],
  [1085,"teacher.segments.16.subtitleJa","とき、力に なるから。」","とき、力に なるから。」 たとえば「どの おしえが いちばん すき？ ― しらない 人にも やさしく。だれだって たすけが ひつような ときが あるから。」"],
  [1109,"teacher.segments.17.subtitleJa","の りゆうを いってね。","の りゆうを いってね。 たとえば「どの 部屋が いちばん すきだった？ ― りゅうの 部屋。サフランが なぞなぞを 出して くれたから。」"],
  [1116,"teacher.segments.18.subtitleJa","それは たいへんだね。」","それは たいへんだね。」 たとえば「どう したの？ ― フルートが ピーッて なっちゃうの。」「それは たいへんだね。」"],
  [1117,"teacher.segments.1.subtitleJa","ことで こまったんだ。」","ことで こまったんだ。」 たとえば「はじめての ピアノの 発表会で、手が ふるえて いたんだ。」「どう したの？ ― ゆっくり れんしゅう して、つづけたんだ。」"],
  [1117,"teacher.segments.21.subtitleJa","なし してね！ またね！","なし してね！ またね！ きょうの 文「その 気持ち、わかるよ。わたしも おなじ ことで こまったんだ。」「はじめての ピアノの 発表会で、手が ふるえて いたんだ。」「どう したの？ ― ゆっくり れんしゅう して、つづけたんだ。」"],
  [1124,"teacher.segments.1.subtitleJa","する ことを きめよう。","する ことを きめよう。 きょうの 文「なかなおり しよう。友だち？」「地図を いっしょに 見るのは どう？ ― いいね！」「いたかった？ ― ちょっとだけ。だいじょうぶ！」"],
  [1124,"teacher.segments.8.subtitleJa","いい はじめかた だよ。","いい はじめかた だよ。 たとえば「地図を いっしょに 見るのは どう？ ― いいね！」"],
  [1124,"teacher.segments.17.subtitleJa","デアで いって みよう。","デアで いって みよう。 たとえば「地図を いっしょに 見るのは どう？ ― いいね！」"],
  [1124,"teacher.segments.20.subtitleJa","し してね！ バイバイ！","し してね！ バイバイ！ きょうの 文「なかなおり しよう。友だち？」「地図を いっしょに 見るのは どう？ ― いいね！」「いたかった？ ― ちょっとだけ。だいじょうぶ！」"],
  [1139,"teacher.segments.16.subtitleJa"," で りゆうも たそう。"," で りゆうも たそう。 たとえば「いちばん すきな 場面は？ ― かんげい会。もう いちど フルートを ふいたから。」"],
  [1147,"teacher.segments.16.subtitleJa"," アイデアで いってね。"," アイデアで いってね。 たとえば「はこの 中には なにが 入って いるの？ ― おもしろい かたちの にんじんと じゃがいもと トマトだよ。」"],
  [1155,"teacher.segments.16.subtitleJa","、はじめて ください！」","、はじめて ください！」 さいごに「さんせいチーム、はじめて ください。 ― わたしたちは、学校に 畑が あるべきだと 考えます。」"],
  [1162,"teacher.segments.17.subtitleJa"," けど、だいじょうぶ。」"," けど、だいじょうぶ。」 さいごに「うん。ちょっと きんちょう してる けど、だいじょうぶ。」"],
  [1173,"teacher.segments.17.subtitleJa","とを 1 つ おしえて！","とを 1 つ おしえて！ たとえば「いまは なにが できる？ ― 英語の 本を まるごと 1 さつ 読めるよ。」"],
  [1181,"teacher.segments.18.subtitleJa","に、りゆうも つけてね。","に、りゆうも つけてね。 たとえば「ひまな ときは なにを するのが すき？ ― およぐのが すき。まいしゅうまつ プールに いくよ。」"],
  [1182,"teacher.segments.21.subtitleJa","し してね！ バイバイ！","し してね！ バイバイ！ きょうの 文「絵を 見て ください。男の子は なにを して いますか？」「女の子は なにを して いますか？ ― 木の 下で 本を 読んで います。」「たこを あげて いる 子は なん人？ ― 2 人 います。たこを あげて います。」"],
  [1196,"teacher.segments.18.subtitleJa","。たべた こと ある？」","。たべた こと ある？」 さいごに「パンケーキ いがいで すきな 食べものは？ ― いちごの スープ！ 食べた こと ある？」"],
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
