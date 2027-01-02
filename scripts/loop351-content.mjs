// ループ 351: 2 しゅうめ の のこり ＋ 3 しゅうめ ランダム QA（22 レッスン）の なおし（声 0・字幕 ＋ ロールプレイ 日本語）
//  - 声が よむ 英語の 日本語（L543 s1／L431 s1／s17・L43 s15）・はなす ひとの なまえ（L141 s7・L43 s5・L720 s18）
//  - ことばを レッスンと おなじに（L543 ハンドル・L254 わくわくするね・L125 またあとでね・L431 s20 ていねい・L720 さいこうの たび・L767 はなすのが はやすぎる・L809・L745 s8）
//  - ロールプレイ 日本語（L125／L720／L767／L809）
// node scripts/loop351-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  // L125 role-play: See you later = またあとでね like school/s15 (whole block: both See you later lines)
  [5, 125, "[\"See you later.\", \"またね。\"", "[\"See you later.\", \"またあとでね。\""],
  [5, 125, "\"See you later! Have a nice day!\", \"またね！ いい 1にちを！\"", "\"See you later! Have a nice day!\", \"またあとでね！ いい 1にちを！\""],
  // L720: core sentence I've had the best trip ever! = いままでで さいこうの たび (goal/s13/school/CONV)
  [24, 720, "\"いままでで いちばん いい たび だった！\"", "\"いままでで さいこうの たび だった！\""],
  [24, 720, "\"いままでで いちばん いい たび！ ぼくも！\"", "\"いままでで さいこうの たび！ ぼくも！\""],
  // L809: core sentence ja = ここに きて 2しゅうかん。とても げんきだよ！ (s1/s6/s14/s20/CONV/school); RP said げんきに なった (became well)
  [27, 809, "\"ここに 2しゅうかん いて、すごく げんきに なったよ！\"", "\"ここに きて 2しゅうかん。とても げんきだよ！\""],
  // L767: You're speaking too fast. = はなすのが はやすぎるよ (s15/school/recap)
  [26, 767, "\"はやすぎるよ。もっと ゆっくり はなして。\"", "\"はなすのが はやすぎるよ。もっと ゆっくり はなして。\""],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */const S = (n) => `teacher.segments.${n}.subtitleJa`;
const J = S;
const C = (n) => `conversation.lines.${n}.ja`;

export const OPS = [
  // L543 s1: goal sentences read aloud in English with no Japanese (and a Japanese 。 after English)
  [543, S(1), "How do you use it? Push this button. Then, turn it。", "How do you use it?（どうやって つかうの？） Push this button. Then, turn it.（この ボタンを おして。それから まわして。）"],
  // L543 s20: ONE board sentence "Push this button. Then, turn it." split over two 「」, worded unlike s15/school (loop266 line 266 owns it)
  [543, S(20), "きょうの 文「この ボタンを おして。」「それから、まわして。」", "きょうの 文「この ボタンを おして。それから まわして。」"],
  // L543: handle = ハンドル in the tpr card, CONV and role-play; subtitles said とって for the same lines
  [543, S(0), "ボタンと とっての ついた", "ボタンと ハンドルの ついた"],
  [543, S(6), "ボタンと とってが ある。", "ボタンと ハンドルが ある。"],
  [543, S(11), "それから とってを まわして。", "それから ハンドルを まわして。"],
  [543, S(13), "それから とってを まわして！", "それから ハンドルを まわして！"],
  // L254 s8: It's exciting! = わくわくするね！ (s16); the ending said わくわく するよ！ (loop269 line 319 owns it)
  [254, S(8), "たとえば「わくわく するよ！」", "たとえば「わくわくするね！」"],
  // L141 s7: two character lines with no speaker names (Kiko asks, Haru answers)
  [141, S(7), "「ありがとう！ けしゴム もってる？」「ううん、もってない。ごめんね。」", "キコちゃん「ありがとう！ けしゴム もってる？」 ハルくん「ううん、もってない。ごめんね。」 "],
  // L125: See you later = またあとでね (school, s15), CONV said またね
  [125, C(5), "またね！いい 1にちを！", "またあとでね！いい 1にちを！"],
  // L43 s5: four Haru/Kiko lines, only the last has a speaker name -> "どこ？" reads as Haru talking to himself
  [43, S(5), "「テントウムシ みつけた！」「どこ？」「はっぱの うえ。すごく ちいさい！」キコちゃん「", "ハルくん「テントウムシ みつけた！」 キコちゃん「どこ？」 ハルくん「はっぱの うえ。すごく ちいさい！」 キコちゃん「"],
  // L43 s15: spoken example "I see a spider." had no Japanese
  [43, S(15), "で みつけた ものを いって みよう。", "で みつけた ものを いって みよう。 たとえば「クモが みえるよ。」"],
  // L431 s1: the two goal sentences read aloud with no Japanese (and Japanese 。 after English)
  [431, S(1), "I play soccer every day。", "I play soccer every day.（わたしは まいにち サッカーを します。）"],
  [431, S(1), "I'm playing soccer now。", "I'm playing soccer now.（わたしは いま サッカーを しています。）"],
  // L431 s17: the two spoken Your-turn examples had no Japanese
  [431, S(17), "たとえば I read every day。I'm watching Ms. Emma now！", "たとえば I read every day.（まいにち 本を よむよ。） I'm watching Ms. Emma now!（いま エマ先生を 見ているよ！）"],
  // L431 s20: today's sentences casual, unlike school/s14/s15 (わたしは まいにち サッカーを します。／わたしは いま サッカーを しています。) — owner loop266 line 202
  [431, S(20), "きょうの 文「まいにち サッカーを するよ。」「いま サッカーを しているよ。」", "きょうの 文「わたしは まいにち サッカーを します。」「わたしは いま サッカーを しています。」"],
  // L720 s18: the appended board is Birimo's own line, not an example (たとえば) — owner loop265 line 326
  [720, S(18), "たとえば「はじめて だったんだ！」", "ビリモ「はじめて だったんだ！」"],
  // L720 s19: today's sentence drops "ever" (いままでで) used in goal/s8/s13/school — owner loop266 line 391
  [720, S(19), "きょうの 文「さいこうの たびだった！」", "きょうの 文「いままでで さいこうの たびだったよ！」"],
  // L720 CONV: Riko's line says うらから, the same line in s7 and the role-play says うしろから
  [720, C(5), "スター・ステーションの うらから", "スター・ステーションの うしろから"],
  // L745 s8: Ms. Emma's appended line "Clear and easy to follow." glossed unlike the CONV (わかりやすくて すっきり。) — owner loop269 line 458
  [745, S(8), "さいごに「はっきりして いて、わかりやすいね。」", "さいごに「わかりやすくて すっきり。」"],
  // L767 s6: "And I'm speaking too fast." glossed ぼくは はやすぎる (drops speaking); CONV/s15/school: はなすのが はやすぎる
  [767, S(6), "「それに ぼくは はやすぎる。", "「それに ぼくは はなすのが はやすぎる。"],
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
