// ループ 167: QA で 見つけた ないようの なおし（2かい うごかしても おなじ）
// node scripts/loop167-content.mjs [--dry]
// ロールプレイは scripts/roleplay/world-NN.ts を なおして から `npm run roleplay:merge -- <world>` で JSON に うつす。
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { safeReplaceAll } from "./loop162-content.mjs";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ファイル まるごとの おきかえ [file, from, to] */
export const RAW = [
  // 8. L1174: dumplings を「おだんご」と やくして いた（絵は 🥟。ワールド 14 は「ぎょうざ」）
  [W(40), "おだんご", "ぎょうざ"],
  [RP(40), "おだんご", "ぎょうざ"],
];

/**
 * ロールプレイ: えらんだ こたえの あとで あいての ことばが つじつまが あわない（あたらしい レンズ）
 * [world, lesson, from, to]  ts の L(lesson, … ) の なか だけで 1かい おきかえる
 */
export const RP_OPS = [
  // L354: エジプトの はなしは t0 で a0 を えらんだ とき だけ → t2 で じぶんから いう
  [12, 354, `"Egypt is my dream trip! Now you ask me!", "エジプトは わたしの ゆめの りょこう！ こんどは きみが きいてみて！"`,
    `"I want to go to Egypt! It's my dream trip! Now you ask me!", "わたしは エジプトに いきたいの！ ゆめの りょこう！ こんどは きみが きいてみて！"`],
  // L132: カレンダーは 1つ なのに 金ようびも 正解。つぎは「どようびの つぎは？」
  [5, 132, `["No, it isn't. It's Friday.", "ううん、ちがう。きんようびだよ。", "Oh no! It's a school day! Hurry!", "たいへん！ がっこうの ひだ！ いそげ！"]`,
    `["No, it isn't. It's Saturday.", "ううん、ちがう。どようびだよ。", "Saturday! No school! Let's play!", "どようび！ がっこう おやすみ！ あそぼう！"]`],
  // L148: t1 で「日ようびに サッカー／月ようびに ピアノ」と いった あとで「月ようびに サッカー」
  [5, 148, `["Yes, I do! I play soccer on Mondays.", "うん、すき！ げつようびに サッカーを するよ。", "Fun!", "たのしそう！"]`,
    `["Yes, I do! Mondays are fun!", "うん、すき！ げつようびは たのしい！", "Me too!", "ぼくも！"]`],
  // L316: ハルは サッカー（ループ 163 で きめた: ワールド 11 の ハルの ゆめは サッカーせんしゅ）なのに
  //       t0「バスケぶ」に「ぼくも！」・t2「サッカーぶに はいるの？」に「ううん、バスケ」→ サッカーに そろえる
  [11, 316, `"Me too! Let's play together!", "ぼくも！ いっしょに やろう！"`,
    `"Cool! Basketball is fun!", "かっこいい！ バスケットボールも たのしいよ！"`],
  [11, 316, `"No. I want to play basketball!", "ううん。ぼくは バスケットボールが したい！"`,
    `"Yes! I love soccer!", "うん！ サッカーが だいすき！"`],
  // L702: 「のりおくれない ためには？」に「さきに おやつを かう」→「そう！」（レッスンの ねらいと はんたい）
  [24, 702, `["We can buy snacks first!", "さきに おやつを かえば いいよ！", "Yes! Snacks first, then the train!", "うん！ おやつが さき、それから れっしゃ！"]`,
    `["We can check the schedule first!", "さきに じこくひょうを みれば いいよ！", "Yes! Then we won't be late.", "うん！ そう すれば おくれないね。"]`],
  // L736: 「あしが 4ほん、あるけない」に「いす」も あって いる のに「おしい」
  [25, 736, `"A chair? Good guess! But we eat on a table. It's a table! Look, the door is opening!", "いす？ おしい！ でも ごはんを たべるのは テーブルだよね。テーブルだ！ みて、とびらが あいて いく！"`,
    `"A chair? That works, too! But the door's answer is a table. Look, the door is opening!", "いす？ それも あってる！ でも とびらの こたえは テーブル。みて、とびらが あいて いく！"`],
  // L752: t1「ステージで うたうのが すき」→ t2「うたうのは すき？」→「ううん」で むじゅん
  [26, 752, `["I enjoy singing on the stage.", "ステージで うたうのが すき。", "Wow! Let's sing a song together!", "わあ！ いっしょに うたを うたおう！"]`,
    `["I enjoy acting on the stage.", "ステージで えんじるのが すき。", "Wow! You can be a star!", "わあ！ スターに なれるね！"]`],
  // L1017: たびびとが「いちばの ツアー」を えらんだ すぐ あとに「おしろ ウォークは どのくらい？」
  [34, 1017, `"Let me see. I'd choose the Market Food Tour because I love food!", "えーと。たべものが だいすき だから、いちばの たべもの ツアーに する！"`,
    `"Let me see. I'd choose the Castle Walk because I love great views!", "えーと。ながめが だいすき だから、キャッスル・ウォークに する！"`],
  // L31: 「ゲームは すき？」「ううん、ほんが すき」→ すぐ「ゲームを しよう！」
  // （ループ 178: 「わたしも！」を とった ので from も いまの 文に）
  [2, 31, `"Books are the best! But let's try a game, too!", "ほん さいこう！ でも ゲームも して みよう！"`,
    `"Books are the best! But let's try a game, too!", "ほん さいこう！ でも ゲームも して みよう！"`],
];

const sayEn = (n, i, from, to) => ["say", "subtitleEn"].map((k) => [n, `teacher.segments.${i}.${k}`, from, to]);

/** [lesson, path, from, to]  from が null なら まるごと かえる */
export const OPS = [
  // 2. 発音記号（IPA）だけの 黒板 → 先生が いう ことば（ループ 166 の L737 と おなじ）
  [738, "teacher.segments.10.slide.items", null, ["huge", "giant", "enormous", "tiny"]],
  [739, "teacher.segments.10.slide.items", null, ["large", "little", "glad", "correct"]],
  [74, "teacher.segments.8.slide.items", null, ["thick, moth", "that, than"]],
  // 3. L456: クイズの 黒板が「/æ/」だけ・Say it は I sang なのに We sang
  [456, "teacher.segments.17.slide.items", null, ["I sang ～.", "I drank ～."]],
  [456, "teacher.segments.18.slide.items", null, ["ringed", "rang"]],
  [456, "teacher.segments.18.subtitleEn", "Haru blank the old bell.", "Haru, blank, the old bell."],
  // 4. L955: クイズと Your turn の 黒板が ぶんぽうの かたち まるごと
  [955, "teacher.segments.17.slide.items", null, ["We can save water by collecting rainwater."]],
  [955, "teacher.segments.18.slide.items", null, ["turning off the faucet", "turn off the faucet"]],
  // 5. こたえの 黒板が こたえと ちがう（L395・L1009・L692）
  [395, "teacher.segments.19.slide.items", null, ["some milk"]],
  ...sayEn(1009, 18, "Stay calm and stay with your grown-up.", "Stay calm and tell your grown-up."),
  [1009, "teacher.segments.18.subtitleJa", "おとなと いっしょに いようね", "おとなに つたえようね"],
  [1009, "teacher.segments.18.slide.items", null, ["Stay calm and tell your grown-up."]],
  [692, "teacher.segments.19.slide.items", null, ["four coins", "Half of eight is four."]],
  // L692: この ワールドの おかねは コイン（「100えん」は ここ だけ）
  ...sayEn(692, 4, "The price is one hundred yen.", "The price is two coins."),
  [692, "teacher.segments.4.subtitleJa", "ねだんは 100えん。", "ねだんは 2 コイン。"],
  // 6. Your turn の 黒板が 先生の いう 文と ちがう
  [692, "teacher.segments.17.slide.items", null, ["A ticket to Okinawa, please."]],
  [1009, "teacher.segments.16.slide.items", null, ["I lost my umbrella. What should I do?"]],
  [1045, "teacher.segments.17.slide.items", null, ["Would you mind helping me carry the books?"]],
  [1019, "teacher.segments.17.slide.items", null, ["Could I have some water, please?"]],
  // 7. クイズの 黒板に A・B が ない（L388 つづり・L417 よまない もじ・L361）
  [388, "teacher.segments.17.slide.items", null, ["b r i j", "b r i d g e"]],
  [417, "teacher.segments.18.slide.items", null, ["the W", "the R"]],
  [361, "teacher.segments.18.slide.items", null, ["Birimo have a map.", "Birimo has a map."]],
  // 9. こたえの 黒板に 先生が いわない 文（L365・L361・L459・L602・L749・L1092・L1194）
  [365, "teacher.segments.19.slide.items", null, ["He has a camera."]],
  [361, "teacher.segments.19.slide.items", null, ["Birimo has a map."]],
  [459, "teacher.segments.19.slide.items", null, ["went"]],
  [602, "teacher.segments.19.slide.items", null, ["Hello, this is Haru."]],
  [749, "teacher.segments.19.slide.items", null, ["It must be the wind."]],
  ...sayEn(1092, 19, "It's A! Kind wishes", "It's A! I wish I could help animals. Kind wishes"),
  [1092, "teacher.segments.19.subtitleJa", "こたえは A！ やさしい", "こたえは A！「どうぶつを たすけられたら いいのに。」やさしい"],
  [1092, "teacher.segments.19.slide.items", null, ["I wish I could help animals."]],
  ...sayEn(1194, 19, "It's B! Kind words", "It's B! It's OK to be nervous. Take a deep breath. Kind words"),
  [1194, "teacher.segments.19.subtitleJa", "こたえは B！ やさしい", "こたえは B！「きんちょう しても だいじょうぶ。しんこきゅう して。」やさしい"],
  [1194, "teacher.segments.19.slide.items", null, ["It's OK to be nervous. Take a deep breath."]],
];

function main() {
  let changed = 0;
  const raws = new Map();
  const readRaw = (f) => {
    if (!raws.has(f)) raws.set(f, { s: readFileSync(f, "utf8"), changed: false });
    return raws.get(f);
  };
  for (const [f, from, to] of RAW) {
    const r = readRaw(f);
    const { s, n } = safeReplaceAll(r.s, from, to);
    if (!n) continue;
    r.s = s;
    r.changed = true;
    changed += n;
    console.log(`${f}: ${from.slice(0, 50)} ×${n}`);
  }
  for (const [w, n, from, to] of RP_OPS) {
    const r = readRaw(RP(w));
    const start = r.s.indexOf(`L(${n},`);
    if (start < 0) throw new Error(`L${n} が ${RP(w)} に ない`);
    let end = r.s.indexOf("\n  L(", start + 1);
    if (end < 0) end = r.s.length;
    const body = r.s.slice(start, end);
    if (body.includes(to)) continue;
    if (!body.includes(from)) throw new Error(`L${n}: "${from.slice(0, 60)}" が ない`);
    r.s = r.s.slice(0, start) + body.replace(from, to) + r.s.slice(end);
    r.changed = true;
    changed++;
    console.log(`${RP(w)} L${n}`);
  }
  if (!DRY) for (const [f, r] of raws) if (r.changed) writeFileSync(f, r.s);

  const files = new Map();
  function load(f) {
    if (!files.has(f)) {
      const raw = raws.get(f)?.changed ? raws.get(f).s : readFileSync(f, "utf8");
      files.set(f, { crlf: raw.includes("\r\n"), json: JSON.parse(raw), changed: false });
    }
    return files.get(f);
  }
  for (const [n, path, from, to] of OPS) {
    const file = load(W(Math.ceil(n / 30)));
    const lesson = file.json.lessons.find((l) => l.lessonNo === n);
    if (!lesson) throw new Error(`L${n} not found`);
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
      if (cur.includes(to)) continue;
      if (!cur.includes(from)) throw new Error(`L${n} ${path}: "${from}" が ない: ${cur}`);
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
