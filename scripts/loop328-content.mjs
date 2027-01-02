// ループ 328: 2 しゅうめ ランダム QA（22 レッスン）の なおし（声 0・字幕 ＋ ロールプレイ 日本語）
//  - L581 ゴール・きょうの 文を school／s16 と おなじに・クッション → ざぶとん（かいわ・ロールプレイ）
//  - 声に でる 英語に 日本語を（L229 s8／L342 s20／L56 s15／L476 s8）・L614 s20／L763 s17 ことばを レッスンと おなじに・L1168 s6 ハルくん
//  - ロールプレイ 日本語を レッスンの ことばに（L334／L607／L614／L645／L1011／L1016／L1109／L1168）
// node scripts/loop328-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  // L334: school/s6/s14 introduce a friend with こちらは; role-play used これは for the person (all 5 lines)
  [12, 334, "これは わたしの ともだちの キコ", "こちらは わたしの ともだちの キコ"],
  [12, 334, "これは わたしの ともだち。サッカーが", "こちらは わたしの ともだち。サッカーが"],
  [12, 334, "これは わたしの ともだち。はやく およげるの", "こちらは わたしの ともだち。はやく およげるの"],
  [12, 334, "これは わたしの ともだち。ほんが", "こちらは わたしの ともだち。ほんが"],
  [12, 334, "これは わたしの ともだち。はやく はしれるの", "こちらは わたしの ともだち。はやく はしれるの"],
  // L581: クッション → ざぶとん (both lines of the block)
  [20, 581, "この クッション、ふわふわ！", "この ざぶとん、ふわふわ！"],
  [20, 581, "この クッションに すわってね。", "この ざぶとんに すわってね。"],
  // L607: Now I can hear you! = これで きこえるよ！ in the whole lesson (s1/s7/s16/s20/CONV)
  [21, 607, "うん！ いま きこえるよ！", "うん！ これで きこえるよ！"],
  [21, 607, "うん！ いま みえるよ！", "うん！ これで みえるよ！"],
  // L614: Did you hear the message right? = でんごんを ただしく きけた？ (s8/s16/s20)
  [21, 614, "あはは！ でんごん、ちゃんと きこえた？", "あはは！ でんごんを ただしく きけた？"],
  [21, 614, "わたしは きこえたよ！", "わたしは ただしく きけたよ！"],
  // L645: At the end = おわりに in the whole lesson (school/s12/s13/s16/tpr)
  [22, 645, "それで、さいごは？", "それで、おわりは？"],
  [22, 645, "さいごに、ふたりは ともだちに なったの。", "おわりに、ふたりは ともだちに なったの。"],
  [22, 645, "さいごに、エンバーが ルルを", "おわりに、エンバーが ルルを"],
  // L1011: key phrases worded like the lesson (いただけますか / おして ください / もう 1まい おねがい できますか)
  [34, 1011, "はい。すみません。しゃしんを とって もらえますか？", "はい。すみません。わたしたちの しゃしんを とって いただけますか？"],
  [34, 1011, "とけいだいと いっしょに しゃしんを とって もらえますか？", "とけいだいと いっしょに わたしたちの しゃしんを とって いただけますか？"],
  [34, 1011, "わたしが りょこうしゃ。すみません。しゃしんを とって もらえますか？", "わたしが りょこうしゃ。すみません。わたしたちの しゃしんを とって いただけますか？"],
  [34, 1011, "\"この ボタンを おす だけ です。\", \"OK!", "\"この ボタンを おして ください。\", \"OK!"],
  [34, 1011, "この ボタンを おす だけ です。おおきい", "この ボタンを おして ください。おおきい"],
  [34, 1011, "\"この ボタンを おす だけ です。\"]", "\"この ボタンを おして ください。\"]"],
  [34, 1011, "ほんとうに ありがとう！ もう 1まい とって もらえますか？", "ありがとう ございます！ もう 1まい おねがい できますか？"],
  // L1016: I'm writing to ask about = おたずね したくて (school/s1/s6/s14/s20/CONV)
  [34, 1016, "フロントの みなさまへ。くうこうバスに ついて おききしたくて", "フロントの みなさまへ。くうこうバスに ついて おたずね したくて"],
  [34, 1016, "リーさまへ。くうこうバスに ついて おききしたくて", "リーさまへ。くうこうバスに ついて おたずね したくて"],
  // L1109: storyteller = 語り部（かたりべ） in the whole lesson; かたりて is another word
  [37, 1109, "もし わたしが かたりて だったら", "もし わたしが かたりべ だったら"],
  // L1168: Dear world = せかいの みなさんへ in the whole lesson (school/s1/s6/s14/s19/CONV)
  [39, 1168, "「せかいへ」で はじめよう。", "「せかいの みなさんへ」で はじめよう。"],
  [39, 1168, "「せかいへ」！ いいね。", "「せかいの みなさんへ」！ いいね。"],
  [39, 1168, "「せかいへ」を つかおう。", "「せかいの みなさんへ」を つかおう。"],
  [39, 1168, "せかいへ。わたしたち こどもは、もっと きれいで やさしい ちきゅうを", "せかいの みなさんへ。わたしたち こどもは、もっと きれいで もっと やさしい ちきゅうを"],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */const S = (n) => `teacher.segments.${n}.subtitleJa`;
const J = S;
const C = (n) => `conversation.lines.${n}.ja`;

export const OPS = [
  // L581: today's sentence / example glosses worded unlike school + s16 ("なんて すてきな いえ"), goal English with no Japanese
  [581, S(1), "Come on in. Make yourself at home. What a lovely house!", "「どうぞ はいって。」「くつろいでね。」「なんて すてきな いえ！」"],
  [581, S(8), "たとえば「すてきな おうち！」", "たとえば「どうぞ はいって。」「ありがとう。なんて すてきな いえ！」"],
  [581, S(20), "きょうの 文「くつろいでね。」「すてきな おうち！」", "きょうの 文「どうぞ はいって。」「くつろいでね。」「ありがとう。なんて すてきな いえ！」"],
  // L581: the same cushion is ざぶとん in s7 / s12 / s13 / tpr, クッション only in CONV + role-play
  [581, "conversation.lines.4.ja", "この クッションに すわって いい？", "この ざぶとんに すわって いい？"],
  // L229 s8: English question ― answer read aloud, shown untranslated
  [229, S(8), "Why is she your hero? She is kind to everyone. works", "「どうして かのじょが ヒーローなの？ ― みんなに やさしいから。」 works"],
  // L342 s20: the two answers read aloud are not glossed
  [342, S(20), "floor と next to で こたえられるよ。", "「3かいです。」「おんがくしつの となりです。」と こたえられるよ。"],
  // L56 s15: Your-turn example "I like summer. I can swim." has no Japanese
  [56, S(15), "りゆうも いってみよう。", "りゆうも いってみよう。 たとえば「なつが すき。およげるよ。」"],
  // L476 s8: example sentence read aloud with no Japanese
  [476, S(8), "I went to the ruins。", "I went to the ruins（いせきに いったよ）。"],
  // L614 s20: today's sentences worded unlike the repeat steps s14-s16 (and s1/s8) that the voice reads at the end
  [614, "teacher.segments.20.subtitleJa",
    "きょうの 文「リコちゃんが、バスは 9じに でるって。」「つぎの ひとに つたえて。」「でんごん、ちゃんと きこえた？」",
    "きょうの 文「バスは 9じに でるって リコちゃんが いってるよ。」「つぎの ひとに まわして。」「でんごんを ただしく きけた？」"],
  // L763 s17: Luckily glossed よかった ことに everywhere else in the lesson; "helped them" dropped
  [763, "teacher.segments.17.subtitleJa",
    "「よかった、やさしい いぬが たすけて くれた。」「よかった、ともだちが たすけて くれた。」",
    "「よかった ことに、やさしい いぬが ふたりを たすけた。」「よかった ことに、ともだちが わたしを たすけて くれた。」"],
  // L1168 s6: appended board line is Haru's "I like it! It's short..." but the subtitle calls it きょうの 文
  [1168, "teacher.segments.6.subtitleJa",
    " きょうの 文「気に いった！」",
    " ハルくん「いいね！」"],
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
