// ループ 324: 2 しゅうめ ランダム QA（22 レッスン）の なおし（声 0・字幕 ＋ ロールプレイ 日本語）
//  - L741／L742／L1160: きょうの 文を レッスンの ほかと おなじに・L55 なにで いく？・L2 さいごに「てを ふって。」
//  - L856／L1124／L1160 s7 話す 人・声の 英語の 日本語 ぬけ・L741／L742／L856 1つの「」に
//  - ロールプレイ 日本語（L896／L1028／L1071／L1124／L1160）
// node scripts/loop324-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [

  // L896: casual English given as katakana only — child cannot see the meaning (lesson: あそびたい？ / もちろん！ ぜったい かつよ！)
  [30, 896, "\"ロボットアームの テスト おわり！ ドゥ ユー ワナ プレイ ア ロボット ゲーム？\"", "\"ロボットアームの テスト おわり！ ロボットの ゲーム、あそびたい？\""],
  [30, 896, "\"いいよ！ アイム ゴナ ウィン！\"", "\"もちろん！ ぜったい かつよ！\""],
  [30, 896, "\"ドゥ ユー ワナ プレイ？\"", "\"あそびたい？\""],
  [30, 896, "\"ドゥ ユー ワナ ビルド ア ロボット？\"", "\"ロボット、つくりたい？\""],
  // L1028: key phrases worded unlike the lesson (そばに いるからね / すぐに 先生に しらせよう)
  [35, 1028, "\"だいじょうぶ？ そばに いるよ。\", \"That", "\"だいじょうぶ？ そばに いるからね。\", \"That"],
  [35, 1028, "\"だいじょうぶ？ そばに いるよ。ひとりじゃ ないよ。\"", "\"だいじょうぶ？ そばに いるからね。ひとりじゃ ないよ。\""],
  [35, 1028, "\"すぐに せんせいに つたえよう。\"", "\"すぐに せんせいに しらせよう。\""],
  [35, 1028, "\"すぐに、いっしょに せんせいに つたえよう。\"", "\"いっしょに すぐ せんせいに しらせよう。\""],
  // L1071: key phrases worded unlike the lesson (せつめい させて / これで こたえに なってる？)
  [36, 1071, "せつめい するね。ひの", "せつめい させて。ひの"],
  [36, 1071, "せつめい するわ。", "せつめい させて。"],
  [36, 1071, "まっくら なんだ。いまので しつもんの こたえに なった？", "まっくら なんだ。これで こたえに なってる？"],
  [36, 1071, "T(\"Does that answer your question?\", \"いまので しつもんの こたえに なった？\"", "T(\"Does that answer your question?\", \"これで こたえに なってる？\""],
  // L1124: "I'm fine!" = だいじょうぶ！ everywhere else in the lesson
  [38, 1124, "\"ちょっとだけ。へいき！\"", "\"ちょっとだけ。だいじょうぶ！\""],
  // L1160: "We'll ask the community center." = きいて みる (ask if we may use a fridge), not たのむ
  [39, 1160, "\"こうみんかんに たのむよ。\"", "\"こうみんかんに きいて みるよ。\""],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */const S = (n) => `teacher.segments.${n}.subtitleJa`;
const J = S;
const C = (n) => `conversation.lines.${n}.ja`;

export const OPS = [
  // L55: How do we go? = なにで いく？ everywhere else in the lesson (school, s1, s4, s11, CONV, RP) (owner loop266:34)
  [55, S(18), "きょうの ぶん「どうやって いく？」「ついたよ！」", "きょうの ぶん「なにで いく？」「ついたよ！」"],
  // L2: the appended board item "Wave your hand." is a TPR command, not today's sentence → house label さいごに「…」 (owner loop290:30)
  [2, S(21), "きょうの ぶん「てを ふって。」", "さいごに「てを ふって。」"],
  // L741 s15: question and answer of ONE "Q ― A" board split over two 「」
  [741, S(15), "「とべる？」「うん、とべるよ。」", "「とべる？ ― うん、とべるよ。」"],
  // L741 s19: today's sentence "No, it isn't. It's smaller than a box." worded like s14 / school
  [741, S(19), "「ううん。はこより ちいさいよ。」", "「ううん、ちがうよ。はこより ちいさいよ。」"],
  // L742 s16: Q ― A split over two 「」
  [742, S(16), "「はねは あった？」「うん、あったよ。」", "「はねは あった？ ― うん、あったよ。」"],
  // L742 s20: today's sentence "No, it wasn't. It was small." worded like s15 / school
  [742, S(20), "「ううん。ちいさかったよ。」", "「ううん、ちがうよ。ちいさかったよ。」"],
  // L856 s7: Haru's board line read at the end was called きょうの 文 and pre-translated galley
  [856, S(7), " きょうの 文「ペルせんちょうが『ふねの 台どころへ おりよう』と いうよ。」", " ハルくん「ペルせんちょうが『galley に おりよう』って。galley って どういう いみ？」"],
  // L856 s15 / s16: Q ― A split over two 「」
  [856, S(15), "「ああ、『すごい』って いみなんだ！」「そうだよ。」", "「ああ、『すごい』って いみなんだ！ ― そうだよ。」"],
  [856, S(16), "「galley って どういう いみ？」「ふねの 台どころの ことだよ。」", "「galley って どういう いみ？ ― ふねの 台どころの ことだよ。」"],
  // L1124 s7: Kiko's line had no speaker and dropped "The fog is lifting!"; Emma's "Birimo, you slipped on that wet stone." had no Japanese
  [1124, S(7), "「見て！ また ハートの おかが 見えるよ！」いずみで", "キコちゃん「見て！ きりが はれて いく！ また ハートの おかが 見えるよ！」 いずみで"],
  [1124, S(7), "わたし「いたかった？」", "わたし「ビリモ、ぬれた 石で すべったわね。いたかった？」"],
  // L1160 s7: "That makes sense." (Kiko) and "Look! The Lantern of Action is shining!" (Emma) had no speakers / were split off
  [1160, S(7), "キコちゃんは にっこり。「計画も", "キコちゃんは にっこり。「なるほど。計画も"],
  [1160, S(7), " 「なるほど。」「こうどうの ランタンが ひかって いる！」", " わたし「見て！ 行動の ランタンが ひかって いる！」"],
  // L1160 s18: けいかく in kana next to 計画 in the same subtitle (rest of lesson: 計画)
  [1160, S(18), "けいかくを かえる。", "計画を かえる。"],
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
