// ループ 219: ElevenLabs の クレジットが もどった（2026-12-25・owner-notes）→ 声が かわる なおしを あてる
//  1. ループ 211 の OPS_LATER（クレジット まちで とめて いた 257）
//  2. ループ 212〜218 の VOICE-LATER（.tmp/qa21x の notes から・VOICE_OPS）
// node scripts/loop219-content.mjs [--dry]   （2かい うごかしても おなじ）
// あてた あとは npm run tts:generate -- --reserve 20000 → npx tsx scripts/loop24-voice-audit.ts → npx tsx .tmp/miss211.ts
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { OPS_LATER } from "./loop211-content.mjs";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  // L310 T3: せんせいに ほめられて うれしかったのは キコ（s7・会話）。パートナーは リコ
  [11, 310, `"Yes! I was so happy!", "そう！ とても うれしかった！"`, `"Yes! Kiko was so happy!", "そう！ キコ、すごく うれしそう だったね！"`],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
const T = "content/library/talk.json";
export const FILE_OPS = [
  // t-dream（ループ 163 の きまり: キコ = かしゅ・リコ = せんせい）
  [T, `"starterEn": "Hi! I want to be a writer. What do you want to be?"`, `"starterEn": "Hi! I want to be a singer. What do you want to be?"`],
  [T, `"en": "I want to be a doctor."`, `"en": "I want to be a teacher."`],
  [T, `"ja": "いしゃに なりたい。"`, `"ja": "せんせいに なりたい。"`],
  [T, `"en": "Why do you want to be a doctor?"`, `"en": "Why do you want to be a teacher?"`],
  [T, `"ja": "どうして いしゃに なりたいの？"`, `"ja": "どうして せんせいに なりたいの？"`],
  [T, `"en": "Because I want to help people."`, `"en": "Because I love school."`],
  [T, `"ja": "ひとを たすけたいから。"`, `"ja": "がっこうが だいすきだから。"`],
  [T, `I want to be a writer because I love stories.`, `I want to be a singer because I love music.`],
  [T, `わたしは おはなしが すきだから さっかに なりたいの。`, `わたしは うたが すきだから かしゅに なりたいの。`],
  // t-animals（パンダは リコ。キコは およげる）
  [T, `"en": "I like pandas."`, `"en": "I like dolphins."`],
  [T, `"ja": "パンダが すき。"`, `"ja": "イルカが すき。"`],
  [T, `"en": "Pandas are cute! What can a panda do?"`, `"en": "Dolphins are cute! What can a dolphin do?"`],
  [T, `"ja": "パンダ かわいいね！ パンダは なにが できる？"`, `"ja": "イルカ かわいいね！ イルカは なにが できる？"`],
  [T, `"en": "It can climb trees."`, `"en": "It can swim fast."`],
  [T, `"ja": "きに のぼれるよ。"`, `"ja": "はやく およげるよ。"`],
  [T, `"en": "Wow! I like dolphins. They can swim fast. Do you like dolphins?"`, `"en": "Wow! I like pandas. They can climb trees. Do you like pandas?"`],
  [T, `"ja": "すごい！ わたしは イルカが すき。イルカって はやく およげるんだよ。イルカは すき？"`, `"ja": "すごい！ わたしは パンダが すき。パンダって きに のぼれるんだよ。パンダは すき？"`],
  // t-food（ハルは ラーメン。カレーは リコ）
  [T, `"en": "I like curry."`, `"en": "I like ramen."`],
  [T, `"ja": "カレーが すき。"`, `"ja": "ラーメンが すき。"`],
  [T, `"en": "Curry! It's yummy! Do you like sweets?"`, `"en": "Ramen! It's yummy! Do you like sweets?"`],
  [T, `"ja": "カレー！ おいしいよね！ あまい ものは すき？"`, `"ja": "ラーメン！ おいしいよね！ あまい ものは すき？"`],
];

/** ループ 212〜218 の VOICE-LATER: [lesson, path, from, to]  from が null なら まるごと */
const HAGUKI = "うえの まえばの うしろの はぐきに"; // ループ 216／217 と おなじ いいかた
export const VOICE_OPS = [
  // --- L・t の したの ばしょ「はの うら」→ はぐき（1年・声の 日本語） ---
  [2, "teacher.segments.9.say", "うわの はの うらに", HAGUKI],
  [2, "teacher.segments.9.subtitleJa", "はの うらに", HAGUKI],
  [21, "teacher.segments.7.say", "うえの はの うらに", HAGUKI],
  [21, "teacher.segments.7.subtitleJa", "うえの はの うらに", HAGUKI],
  [25, "teacher.segments.7.say", "うわの はの うらに", HAGUKI],
  [57, "teacher.segments.7.say", "うわの はの うらに", HAGUKI],
  [96, "teacher.segments.9.say", "うえの はの うらに", HAGUKI],
  [96, "teacher.segments.9.subtitleJa", "うえの はの うらに", HAGUKI],
  [107, "teacher.segments.9.say", "うえの はの うらに", HAGUKI],
  [107, "teacher.segments.9.subtitleJa", "l は したを うえに つける。", "l は したの さきを うえの はぐきに つける。"],
  [112, "teacher.segments.8.say", "うえの はの うらに", HAGUKI],
  [112, "teacher.segments.8.subtitleJa", "うえの はの うらに", HAGUKI],
  [127, "teacher.segments.9.say", "うえの はの うらに", HAGUKI],
  [127, "teacher.segments.9.subtitleJa", "したを うえの はの うらに", "したの さきを " + HAGUKI],
  [132, "teacher.segments.9.say", "したを うえの はの うらに", "したの さきを " + HAGUKI],
  [132, "teacher.segments.9.subtitleJa", "したを うえの はの うらに", "したの さきを " + HAGUKI],

  // --- L395 s8: 「かぞえない ものは some」だけだと かなめの 文 some eggs に あわない ---
  [395, "teacher.segments.8.say",
    "Some milk, some bread. かぞえない ものは some!",
    "Some milk, some bread. Not sure how many? Use some, too. Some eggs! かぞえない ものや、かずを いわない ときは some!"],
  [395, "teacher.segments.8.subtitleEn",
    "Some milk, some bread.",
    "Some milk, some bread. Not sure how many? Use some, too. Some eggs!"],
  [395, "teacher.segments.8.subtitleJa",
    "some milk、some bread。かぞえない ものは some！",
    "some milk、some bread。いくつか わからない ときも some。some eggs！ かぞえない ものや、かずを いわない ときは some！"],
  // --- L401 s8: この レッスンの ポイントは is／are（some では ない） ---
  [401, "teacher.segments.8.say", "かぞえない ものは there is some.", "かぞえない ものは are じゃなくて is."],
  [401, "teacher.segments.8.subtitleJa", "かぞえない ものは there is some。", "かぞえない ものは are じゃなくて is。"],

  // --- L376 s9: watch・kitchen は short a では ない（tipJa は「みじかい ぼいん」） ---
  [376, "teacher.segments.9.say", "A short a, then", "A short vowel, then"],
  [376, "teacher.segments.9.subtitleEn", "A short a, then", "A short vowel, then"],
  [376, "teacher.segments.9.subtitleJa", "みじかい a の あとに", "みじかい ぼいんの あとに"],

  // --- L771 s6: かんむりを もって きたのは コーラ（会話・黒板・teacherScript） ---
  [771, "teacher.segments.6.say", "Look! Kiko has a crystal crown.", "Kiko says, Look! Cora brought Luma's crystal crown!"],
  [771, "teacher.segments.6.subtitleEn", "Look! Kiko has a crystal crown.", "Kiko says, Look! Cora brought Luma's crystal crown!"],
  [771, "teacher.segments.6.subtitleJa",
    "みて！ キコちゃんが クリスタルの かんむりを もって いるよ。",
    "キコちゃん「みて！ コーラが ルマの クリスタルの かんむりを もって きたよ！」"],

  // --- 黒板を 先生の 声に あわせる ---
  [1182, "teacher.segments.9.slide.items", null, ["erupt", "interrupt"]],
  [1042, "teacher.segments.8.slide.items", null, [
    "How about using reusable bags, too?", // ループ 228: 先生が いう ぶん だけ（「Great! And」を 2 回 読まない）
    "That's a good idea, because they last a long time.",
  ]],
  [1026, "teacher.segments.7.slide.items", null, [
    "I see your point, but they got there first.",
    "Maybe they don't know that other children want to play.",
  ]],
  [1104, "teacher.segments.6.slide.items", null, [
    "Wow, it sounds so different!",
    "I changed 'said' to 'whispered.'",
  ]],

  // --- ききとりクイズの subtitleEn が こたえを 書いて しまう（subtitleJa は ループ 214 で ＿＿ に した） ---
  [413, "teacher.segments.18.subtitleEn", "Listen. Thirty! Is it", "Listen. ___! Is it"],
  [992, "teacher.segments.18.subtitleEn", "Check-in opens at seven fifteen. Is that", "Check-in opens at seven ___. Is that"],
  [994, "teacher.segments.17.subtitleEn", "boarding at gate twenty-three B. Which gate?", "boarding at gate ___. Which gate?"],
];

/** [lesson, path, from, to] */
export const OPS = [...OPS_LATER, ...VOICE_OPS];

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
