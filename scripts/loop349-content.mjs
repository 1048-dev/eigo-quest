// ループ 349: 2 しゅうめ ランダム QA（22 レッスン）の なおし（声 0・字幕 ＋ ロールプレイ 日本語）
//  - まとめの 文を レッスンに そろえる（L308／L222／L225／L230）・L263 We = わたしたちは・L215 よい たびを／みぎがわ・声が よむ 英語の 日本語（L416／L472／L518／L575／L365）
//  - ロールプレイ 日本語 たずねられる（L222）・わたしたちは（L263）・なぞなぞたいかい（L416）・ジューシー（L518）・よてい（L506）・とまって／すすんで（L53）・おとうさん／おかあさん（L370）・たのしめる（L289）
// node scripts/loop349-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  // L222 visit = たずねる (vocab word, s6/s15/CONV)
  [8, 222, "ふるい おてらに いけるよ。", "ふるい おてらを たずねられるよ。"],
  // L263 We enjoyed = わたしたちは (the I -> We point of the lesson, s16)
  [9, 263, "\"バーベキューを たのしんだよ。\"", "\"わたしたちは バーベキューを たのしんだよ。\""],
  // L416 contest name = なぞなぞたいかい (s0, CONV); rabbit in hiragana like s18
  [14, 416, "なぞなぞ コンテストへ ようこそ！", "なぞなぞたいかいへ ようこそ！"],
  [14, 416, "ウサギが だいすき。", "うさぎが だいすき。"],
  // L518 juicy = ジューシー (s6, CONV) - both lines of the block
  [18, 518, "オレンジの ほうが すき。みずみずしいもん！", "オレンジの ほうが すき。ジューシーだもん！"],
  [18, 518, "みずみずしい オレンジ、おいしいよね！", "ジューシーな オレンジ、おいしいよね！"],
  // L53 (grade 1): lesson words are とまって／すすんで (school, s6, s12, s13, CONV); role-play said とまれ／すすめ — whole block
  [2, 53, `["Stop!", "とまれ！",`, `["Stop!", "とまって！",`],
  [2, 53, `"とまれ！ あかだよ。"`, `"とまって！ あかだよ。"`],
  [2, 53, `"すすめ！ みどりだよ。"`, `"すすんで！ みどりだよ。"`],
  [2, 53, `"うん！ すすめ！"`, `"うん！ すすんで！"`],
  // L289: It's fun for children = こどもが たのしめるから (school/s6/s16/s19/s20/CONV)
  [10, 289, `"こどもに とって たのしいから。"`, `"こどもが たのしめるから。"`],
  // L370: dad / mom = おとうさん / おかあさん (vocab, school, every step, CONV); role-play said パパ／ママ — whole block
  [13, 370, `"これは わたしの パパ。"`, `"これは わたしの おとうさん。"`],
  [13, 370, `"これは わたしの ママ。"`, `"これは わたしの おかあさん。"`],
  [13, 370, `"パパの ことを おしえて！`, `"おとうさんの ことを おしえて！`],
  [13, 370, `"すてきな パパ！"`, `"すてきな おとうさん！"`],
  [13, 370, `"こんどは ママの ことを おしえて！ ママの にがてな ものは？"`, `"こんどは おかあさんの ことを おしえて！ おかあさんの にがてな ものは？"`],
  [13, 370, `"パパは まいにち りょうりを する？"`, `"おとうさんは まいにち りょうりを する？"`],
  [13, 370, `ママも つくるよ。"`, `おかあさんも つくるよ。"`],
  // L506 (grade 3, lesson = going to = よてい): role-play dropped よてい — whole block
  [17, 506, `"ビンゴを しよう！ ぼくから きくね。こんや なにを たべるの？"`, `"ビンゴを しよう！ ぼくから きくね。こんや なにを たべる よてい？"`],
  [17, 506, `"カレーライスを たべるよ。"`, `"カレーライスを たべる よていだよ。"`],
  [17, 506, `"ピザを たべるよ。"`, `"ピザを たべる よていだよ。"`],
  [17, 506, `"〇〇 を たべるよ。"`, `"〇〇 を たべる よていだよ。"`],
  [17, 506, `"ばんごはんの あと なにを するの？"`, `"ばんごはんの あと なにを する よてい？"`],
  [17, 506, `"ほしを みるよ！"`, `"ほしを みる よてい！"`],
  [17, 506, `"あしたは なにを するの？"`, `"あしたは なにを する よてい？"`],
  [17, 506, `"ハイキングに いくよ！"`, `"ハイキングに いく よていだよ！"`],
  [17, 506, `"ううん、みない。ほんを よむよ。"`, `"ううん、みない。ほんを よむ よていだよ。"`],
  [17, 506, `"ううん、ねない！ つきを みるんだ！"`, `"ううん、ねない！ つきを みる よていだよ！"`],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */const S = (n) => `teacher.segments.${n}.subtitleJa`;
const J = S;
const C = (n) => `conversation.lines.${n}.ja`;

export const OPS = [
  // L222 today's sentence polite like the repeat lines s14/s16 (same boards)
  [222, S(20), "きょうの ぶん「ふじさんが みられるよ。」「にほんでは ラーメンが たべられるよ。」", "きょうの ぶん「ふじさんが みられますよ。」「にほんでは ラーメンが たべられますよ。」"],
  // L225 today's sentence: plain "ある。" -> "あるよ。" like s6/s8/CONV/role-play
  [225, S(20), "「にほんには たなばたが ある。」", "「にほんには たなばたが あるよ。」"],
  // L263 point examples worded like s15/s16 (We = わたしたちは)
  [263, S(8), "たとえば「はなびを たのしんだ。」「みんなで バーベキューを たのしんだ。」", "たとえば「はなびを たのしんだよ。」「わたしたちは バーベキューを たのしんだよ。」"],
  // L308 today's sentence worded like s16 (same board) / school / s6 / s19
  [308, S(20), "きょうの ぶん「せんせいが『よく できたね！』って いった。」", "きょうの ぶん「せんせいが『よく できました！』と いったよ。」"],
  // goal lines: English read aloud with no Japanese
  [416, S(1), "It's red and round. You eat it in summer. What is it?", "It's red and round. You eat it in summer. What is it?（あかくて まるい。なつに たべます。なんでしょう？）"],
  [472, S(1), "Who did you go with? How long did you stay? そして こたえよう。I went with my family.", "Who did you go with?（だれと いったの？） How long did you stay?（どのくらい いたの？） そして こたえよう。I went with my family.（かぞくと いったよ。）"],
  [518, S(1), "I like apples better than oranges。I like peaches the best。", "I like apples better than oranges.（オレンジより りんごが すき。） I like peaches the best.（ももが いちばん すき。） "],
  // L575 answer line read aloud with no Japanese
  [575, S(19), "こたえは A！ It starts at five o'clock.", "こたえは A！ It starts at five o'clock.（5じに はじまります。）"],
  // L215: Have a nice trip = よい たびを (s7/s16/school/CONV/RP); s19 said いい たびを and dropped どういたしまして of the board line read at the end
  [215, S(19), "さいごに「いい たびを！」", "さいごに「どういたしまして。よい たびを！」"],
  // L215: It's on your right = みぎがわ (s1/s6/school/CONV/RP); s20 also cut the board line "You're welcome. Have a nice trip!" to どういたしまして only
  [215, S(20), "「みぎに あるよ。」「どういたしまして。」", "「みぎがわに あるよ。」「どういたしまして。よい たびを！」"],
  [215, S(8), "まっすぐ いって。みぎに あるよ。", "まっすぐ いって。みぎがわに あるよ。"],
  // L230: She is a doctor = かのじょは いしゃ (school/s8/s15); s20 today's sentence said おいしゃさん
  [230, S(20), "「かのじょは おいしゃさん。」", "「かのじょは いしゃ。」"],
  // L365 s8: English line the voice reads with no Japanese
  [365, S(8), "The town has a lighthouse！", "The town has a lighthouse!（まちには とうだいが あるよ）"],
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
