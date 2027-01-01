// ループ 313: 41 かいめの ランダム QA（22 レッスン）の なおし（声 0・字幕 ＋ ロールプレイ 日本語）
//  - L663 s6／s7・L923 s6・L1080 s6・L704 s7・L1148 s7: こえで よむ 人の 名前と 日本語
//  - L678／L691／L704／L809／L923／L935／L954／L987／L1012／L1038／L1043／L1148 ほか: きょうの 文を レッスンの ほかと おなじに
//  - ロールプレイ 日本語（L691／L987／L1012／L1148）
// node scripts/loop313-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  // L691: All aboard! = ごじょうしゃ ください！ everywhere (school/s1/s7/s15/tpr/CONV); RP ja said みなさん、のって ください！ (the only All aboard line in the block)
  [24, 691, "みなさん、のって ください！ れっしゃが でますよ。", "ごじょうしゃ ください！ れっしゃが でますよ。"],
  // L987: Then = それから like the lesson and Kiko's own line in the same block
  [33, 987, "きく。つぎに、やじるしに ついて いく。", "きく。それから、やじるしに ついて いく。"],
  [33, 987, "きく。つぎに、やじるしに ついて でぐちへ", "きく。それから、やじるしに ついて でぐちへ"],
  // L1012: core phrase Could we have the menu, please? = メニューを いただけますか？ (school, s1, s6, s14, CONV)
  [34, 1012, "ありがとう。メニューを もらえますか？", "ありがとう。メニューを いただけますか？"],
  [34, 1012, "みえる！ メニューを もらえますか？", "みえる！ メニューを いただけますか？"],
  // L1148: core sentence harm the sea = うみを きずつける (lesson everywhere)
  [39, 1148, "うみを いためる ことも", "うみを きずつける ことも"],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */const S = (n) => `teacher.segments.${n}.subtitleJa`;
const J = S;

export const OPS = [
  // L678 s1/s20: "Rice grows in wet fields." = いねは みずの ある たんぼで そだつよ (school/s6/s15/s19/CONV); today's sentence said おこめは / 水を はった (owner loop269:413, loop266:367)
  [678, S(1), "きょうの 文「おこめは みずの ある たんぼで そだつよ。」", "きょうの 文「いねは みずの ある たんぼで そだつよ。」"],
  [678, S(20), "きょうの 文「おこめは 水を はった たんぼで そだつ。」「りんごは 青森で そだてられて いる。」", "きょうの 文「いねは みずの ある たんぼで そだつよ。」「りんごは あおもりで そだてられて いるよ。」"],
  // L678 s8: voice ends with the board sentence "Rice is grown in many parts of Japan." — no Japanese
  [678, S(8), "どっちも ただしいよ！", "どっちも ただしいよ！ きょうの 文「おこめは にほんの いろいろな ところで そだてられて いるよ。」"],
  // L691 s1: "Let's find our seats." = じぶんたちの せきを さがそう (school/s16/RP) (owner loop269:424)
  [691, S(1), "きょうの 文「せきを さがそう。」", "きょうの 文「じぶんたちの せきを さがそう。」"],
  // L691 s20: voice appends "All aboard! The train is leaving." but the subtitle glosses only the second half (owner loop269:426)
  [691, S(20), "さいごに「れっしゃが でますよ。」", "さいごに「ごじょうしゃ ください！ れっしゃが でますよ。」"],
  // L923 s1/s20: today's sentences worded unlike school/s14/s15/CONV (はたらいたんだ vs はたらいて くれた, りょうりを vs りょうりの しかたを, ママは かんごしさん) (owner loop267:243/244)
  [923, S(1), "かぞくの ために いっしょうけんめい はたらいたんだ。」「あなたの ヒーローは だれ？ ― おばあちゃんが わたしの ヒーロー。りょうりを おしえて くれたの。」", "かぞくの ために いっしょうけんめい はたらいて くれた。」「あなたの ヒーローは だれ？ ― おばあちゃんが わたしの ヒーロー。りょうりの しかたを おしえて くれたの。」"],
  [923, S(20), "かぞくの ために いっしょうけんめい はたらいたんだ。」「あなたの ヒーローは だれ？ ― おばあちゃんが わたしの ヒーロー。りょうりを おしえて くれたの。」「ママは かんごしさん。よるに 人を たすけて いるの。」", "かぞくの ために いっしょうけんめい はたらいて くれた。」「あなたの ヒーローは だれ？ ― おばあちゃんが わたしの ヒーロー。りょうりの しかたを おしえて くれたの。」「わたしの おかあさんは かんごし。よるに ひとを たすけて いるの。」"],
  // L923 s17: today's sentence reworded (わたしの / よく はたらいた) vs school/s14 (owner loop264:97)
  [923, S(17), "きょうの 文「おじいちゃんが わたしの ヒーロー。かぞくの ために よく はたらいた。」", "きょうの 文「おじいちゃんは ぼくの ヒーロー。かぞくの ために いっしょうけんめい はたらいて くれた。」"],
  // L923 s6: the appended board line "Look! Our heroes are appearing in the frames." is Ms. Emma's line (CONV), not today's sentence (owner loop269:527)
  [923, S(6), "きょうの 文「わたしたちの ヒーローが がくぶちに あらわれて いるよ。」", "わたし「見て！ がくぶちに みんなの ヒーローが あらわれて いるわ。」"],
  // L935 s20: today's sentences worded unlike school/s14-16 (なんきょく vs なんきょく たいりく, 中国 vs ちゅうごく, endings) (owner loop267:262)
  [935, S(20), "きょうの 文「サハラさばくは 北アフリカに ある。あつくて かわいて いる。」「なんきょくは いちばん 大きな さばく。さむくて かわいて いる。」「ゴビさばくは どこに あるの？ ― アジアの、モンゴルと 中国に あるよ。」", "きょうの 文「サハラさばくは きたアフリカに あるよ。あつくて かわいて いるんだ。」「なんきょく たいりくは いちばん 大きな さばく。さむくて かわいて いるよ。」「ゴビさばくは どこに あるの？ ― アジアの、モンゴルと ちゅうごくに あるよ。」"],
  // L954 s1/s19: about = やく, a minute = 1ぷんで everywhere else (school/s13-15/CONV/RP); today's sentence said だいたい / 1分に (owner loop269:177, loop267:282)
  [954, S(1), "― 1分に やく 12リットル。」", "― 1ぷんで やく 12リットル。」"],
  [954, S(19), "きょうの 文「わたしたちは 1日に だいたい 200リットルの 水を つかう。」「シャワーは どれくらい 水を つかうの？ ― 1分で だいたい 12リットル。」「水を 30びょう 出しっぱなしに すると、だいたい 6リットル むだに なる。」", "きょうの 文「わたしたちは 1日に やく 200リットルの 水を つかう。」「シャワーは どれくらい 水を つかうの？ ― 1ぷんで やく 12リットル。」「水を 30びょう だしっぱなしに すると、やく 6リットル むだに なる。」"],
  // L998 s19: today's sentences worded unlike school/s1/s13/s15/CONV (owner loop267:328)
  [998, S(19), "きょうの 文「つぎの ひこうきへの のりつぎは どう すれば いいですか？」「1120びんは どこから 出ますか？ ― 41C ゲートから 出ます。」", "きょうの 文「つぎの びんには どうやって のりつげば いいですか？」「1120びんは どこから でるの？ ― 41C ばんゲートから でるよ。」"],
  // L1038 s1/s19/s20: "What if we make a flower garden with a small playground?" = 花だんと 小さな あそび場を いっしょに つくったら どう？ (school/s7/s15/s17/CONV) (owner loop269:208, loop267:364/365)
  [1038, S(1), "「花だんに 小さな あそびばを つけたら どう？ ― それなら こうへいだね。」", "「花だんと 小さな あそび場を いっしょに つくったら どう？ ― それなら こうへいだね。」"],
  [1038, S(19), "「小さな あそびばの ある 花だんを つくったら？ ― それなら こうへいだね。」", "「花だんと 小さな あそび場を いっしょに つくったら どう？ ― それなら こうへいだね。」"],
  [1038, S(20), "「小さな あそびばの ある 花だんを つくったら？ ― それなら こうへいだね。」", "「花だんと 小さな あそび場を いっしょに つくったら どう？ ― それなら こうへいだね。」"],
  // L1043 s20: I see your point, but = いいたい ことは わかるけど (the lesson's core phrase; school/s1/s14/s19/tpr/CONV); today's sentence said なるほど。でも; Haru = ぼくも (owner loop267:370)
  [1043, S(20), "きょうの 文「なるほど。でも 野生の どうぶつは しぜんの 中で くらす べきだと おもう。」「しぜんって どういう いみ？ ― 森や 川や 海の こと。」「わたしも そう おもう。たとえば、サルには 高い 木と かぞくが ひつよう。」", "きょうの 文「いいたい ことは わかるけど、やせいの どうぶつは しぜんの なかで くらす べきだと おもうよ。」「しぜんって どういう いみ？ ― 森や 川や 海の ことだよ。」「ぼくも そう おもう。たとえば、サルには たかい 木と かぞくが ひつようだよ。」"],
  // L1080 s6: Research Festival = 研究発表会 (title word s0/s2/CONV), not けんきゅう フェスティバル; Emma's line split over two 「」 with no speaker (owner loop265:448)
  [1080, S(6), "「けんきゅう フェスティバルへ ようこそ！」「ハルくん、さいしょは あなたよ。」", "わたし「研究発表会へ ようこそ！ ハルくん、さいしょは あなたよ。」"],
  // L1080 s20: "Every good answer begins with a good question!" = いい こたえは みんな、… (school/s1/s8/s15/CONV); wrap said いつも (owner loop267:432)
  [1080, S(20), "「いい こたえは いつも いい しつもんから はじまる！」", "「いい こたえは みんな、いい しつもんから はじまる！」"],
  // L1156 s6: voice ends with the board line "We know about the problem of food waste. What can we do about it?" (Ms. Emma, CONV) — no Japanese
  [1156, S(6), "だれでも 食べものを もらえるんだ。」", "だれでも 食べものを もらえるんだ。」 わたし「食べものの むだの 問題は わかったわね。どう したら いいかしら？」"],
  // L1156 s16: today's sentence reworded (かいけつの ほうほうの 1つは / わけあう) vs school/s13/s19 (owner loop264:156)
  [1156, S(16), "きょうの 文「かいけつの ほうほうの 1つは、あまった たべものを わけあう こと。」", "きょうの 文「1 つの かいけつさくは、あまった 食べものを わける ことです。」"],
  // L656 wrap: today's sentence worded unlike s14/school/CONV (あけるには … いるんだ)
  [656, S(20), "「この ほんを ひらくには 3つの ことばが ひつよう。」", "「この ほんを あけるには 3つの ことばが いるんだ。」"],
  // L663 s6/s7: character lines appended to the voice were labelled きょうの 文 and half-translated
  [663, S(6), " きょうの 文「つまみを ゆっくり まわして。」", " ハルくん「いいよ。つまみを ゆっくり まわしてね。なにが みえる？」"],
  [663, S(7), " きょうの 文「みせて。」", " キコちゃん「みせて。みどりの ハチの すみたいだね！」"],
  // L681 wrap: "We need to keep the cotton wet." glossed as しよう (let's), rest of lesson = ひつようが ある
  [681, S(20), "「わたを ぬらした ままに しよう。」", "「わたを ぬらした ままに して おく ひつようが ある。」"],
  // L704: staff = かかりの ひと (s0, CONV); Q ― A split; Kiko's answer without speaker; wrap wording
  [704, S(6), "わたし「えきの ひとが", "わたし「かかりの ひとが"],
  [704, S(7), "わたしが かばんを みせる。「これは あなたの かばん？」「はい、そうです！", "わたしが かばんを みせる。「これは あなたの かばん？」 キコちゃん「はい、そうです！"],
  [704, S(16), "「これは あなたの かばん？」「はい、そうです！ ありがとう！」", "「これは あなたの かばん？ ― はい、そうです！ ありがとう！」"],
  [704, S(20), "「ほしが ついた ちいさい あおい かばんです。」", "「ほしの マークが ついた ちいさな あおい かばんです。」"],
  [704, S(20), "「これ、あなたの かばん？ ― うん、そう！ ありがとう！」", "「これは あなたの かばん？ ― はい、そうです！ ありがとう！」"],
  // L809: "I'm a little tired." = すこし つかれたよ (school, s1, s6, s15, CONV); s8/s19/s20 said ちょっと つかれたの
  [809, S(8), "ちょっと つかれたの。", "すこし つかれたよ。"],
  [809, S(19), "ちょっと つかれたの。", "すこし つかれたよ。"],
  [809, S(20), "ちょっと つかれたの。", "すこし つかれたよ。"],
  // L987 s1/s20: one board sentence split into several 「」 with other wording; s20 dropped "Read the instructions." and used つぎに
  [987, S(1), "きょうの 文「まず、おちついて よく きこう。」「それから、やじるしに ついて いこう。」", "きょうの 文「まず、おちついて よく きく。それから、やじるしに ついて いく。」"],
  [987, S(20), "きょうの 文「さいしょに なにを する？」「まず、おちついて きこう。」「つぎに、やじるしに ついて いこう。」「たしかめさせて。」「つまり、まず きいて、それから かいだんを つかう、だよね？」", "きょうの 文「てじゅんを よんでね。さいしょに なにを する？」「まず、おちついて よく きく。それから、やじるしに ついて いく。」「たしかめさせて。まず きいて、それから かいだんを つかうんだよね？」"],
  // L1012 wrap: casual/other wording vs the lesson's polite key phrases
  [1012, S(20), "「なにに しますか？ ― フィッシュ・アンド・チップスを ください。」「おかんじょうを おねがい します。」", "「なにに なさいますか？ ― フィッシュ・アンド・チップスを おねがいします。」「おかんじょうを おねがい できますか？」"],
  // L1148: s1 today's sentence wording; s7 Kiko's appended line split in 3 「」 without speaker; s19 "two thirds." read with no Japanese
  [1148, S(1), "「はまべで なにを 見つけたの？ ― ペットボトルの ふたと ストローを", "「海岸で なにを 見つけたの？ ― ペットボトルの ふたや ストローを"],
  [1148, S(7), " 「そうだね。」「でも リアムの 海岸の 写真を 見て。」「ペットボトルの ふたが そこらじゅうに ある。」", " キコちゃん「そうだね。でも リアムの 海岸の 写真を 見て。ペットボトルの ふたが そこらじゅうに あるよ。」"],
  [1148, S(19), "ふたや ストローを 見つけたよ。」", "ふたや ストローを 見つけたよ。」「two thirds（3 分の 2）」"],
  // L1169 s1: today's sentence worded unlike s8/s19/school/CONV
  [1169, S(1), "ちがう 考えが あると、けいかくが もっと よく なると まなんだよ。", "ちがう アイデアが 計画を よく するって まなんだよ。"],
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
