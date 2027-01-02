// ループ 175: QA で 見つけた ないようの なおし（2かい うごかしても おなじ）
// node scripts/loop175-content.mjs [--dry]
// ロールプレイは scripts/roleplay/world-NN.ts を なおして から `npm run roleplay:merge -- <world>` で JSON に うつす。
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { OPS as OPS174 } from "./loop174-content.mjs";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to]  ts の L(lesson, … ) の なかで ぜんぶ おきかえる */
export const RP_OPS = [
  // 1. ロールプレイが レッスンと くいちがう
  // L552: かいわで はしって いるのは ビリモ（あいても ビリモ）→ ハルに
  [19, 552, `T("Oops! Riko is running in the workshop! What do we tell her?", "あっ！ リコが こうぼうで はしってる！ なんて いおう？"`,
    `T("Oops! Haru is running in the workshop! What do we tell him?", "あっ！ ハルが こうぼうで はしってる！ なんて いおう？"`],
  [19, 552, `"Good! She stopped running."`, `"Good! He stopped running."`],
  [19, 552, `"Good! She's walking now."`, `"Good! He's walking now."`],
  // L191: キコの すきな きょうかが こたえで かわる（さんすうと えいご ↔ ずこう）
  [7, 191, `"I like art! I like drawing!", "ずこうが すき！ えを かくのが すき！"`, `"I like math and English! Two subjects!", "さんすうと えいごが すき！ ふたつ！"`],
  // L115: しろと くろの どうぶつは スカンク（かいわ・クイズ）なのに パンダで「そう！」
  [4, 115, `["This is a panda!", "これは パンダ！", "Yes! A panda! So cute!", "そう！ パンダ！ かわいい！"]`,
    `["It's a panda!", "パンダ！", "No, no! It's a skunk! Don't touch!", "ちがう ちがう！ スカンクだよ！ さわらないで！"]`],
  // L426: こうまは ひなたで すわって いる（ねて いるのは ひつじ）
  [15, 426, `["It's sleeping!", "ねてる！", "Yes! It's taking a nap!", "うん！ おひるね してる！"]`,
    `["It's sitting in the sun!", "ひなたで すわってる！", "Yes! It looks so warm!", "うん！ あったかそう！"]`],
  // 6. foot spring は えいごに ない → foot bath（あしゆ）
  [27, 793, "foot spring", "foot bath"],
  [27, 798, "foot spring", "foot bath"],
];

/** レッスン まるごと: [lesson, from, to]  レッスンの すべての 文字列で ぜんぶ おきかえる（to に from を ふくめない） */
export const DEEP_OPS = [
  // 6. foot spring → foot bath（L793 ことば・せんせい・かいわ／L798）
  [793, "Foot spring", "Foot bath"],
  [793, "foot spring", "foot bath"],
  [798, "foot spring", "foot bath"],
  // 6. Show me float. は えいごに ならない → Show me how you float.
  [666, "Show me float", "Show me how you float"],
  [666, "Show me sink", "Show me how you sink"],
  [666, "show me sink", "show me how you sink"],
  // 5. TPR: ほんとうに れっしゃに とびのる・火に ちかづく（ループ 174 は action だけ）
  [691, "Jump on the train!", "Step onto the train!"],
  [691, "れっしゃに とびのって！", "れっしゃに のって！"],
  [1101, "Lean in close to the fire!", "Lean in close and listen!"],
  [1101, "lean in close to the fire!", "lean in close and listen!"],
  [1101, "だんろの 火に ぐっと ちかづいて！", "ぐっと まえに のりだして きいて！"],
  // 10. L1179 Blow the card down like a tiny light! → gently
  [1179, "Blow the card down like a tiny light!", "Blow the card gently, like a tiny light!"],
  [1179, "ふうっと 下へ とばして", "ふうっと とばして"],
];

const B = (n, i, items) => [n, `teacher.segments.${i}.slide.items`, null, items];
const sayEn = (n, i, from, to) => ["say", "subtitleEn"].map((k) => [n, `teacher.segments.${i}.${k}`, from, to]);
const ja = (n, i, from, to) => [n, `teacher.segments.${i}.subtitleJa`, from, to];

/** [lesson, path, from, to]  from が null なら まるごと かえる */
export const OPS = [
  // 2. L1157 先生の こたえの 文が こわれて いる
  ...sayEn(1157, 18, "If everyone turned, we would save.", "If everyone turned off the lights, we would save energy."),
  ja(1157, 18, "こたえは A！ もし みんなが ～ したら、～ できる。", "こたえは A！「もし みんなが 電気を けしたら、エネルギーを せつやく できる。」 "),
  // 3. 6年の こたえ: 先生が こたえの 文を いう ＋ 黒板を こたえに（声 あり）
  ...sayEn(1053, 19, "It's B! Sorry, Birimo", "It's B! The reason why it's dark is that sunlight can't reach this deep. Sorry, Birimo"),
  ja(1053, 19, "こたえは B！ ごめんね", "こたえは B！ くらい りゆうは、日の ひかりが こんなに ふかくまで とどかない から。ごめんね"),
  ...sayEn(1043, 19, "It's B! We can disagree", "It's B! I see your point, but I think differently. We can disagree"),
  ja(1043, 19, "こたえは B！ いけんが", "こたえは B！「いいたい ことは わかるけど、わたしは こう おもう。」 いけんが"),
  B(1043, 19, ["I see your point, but I think differently."]),
  // ループ 183: クイズの 文を レッスンの 文「children grow beans.」に あわせた
  ...sayEn(1153, 18, "It's B! A real example", "It's B! At Tiago's school, children grow beans. A real example"),
  ja(1153, 18, "こたえは B！ ほんとうの", "こたえは B！「ティアゴの 学校では 子どもが 豆を そだてて いる。」 ほんとうの"),
  B(1153, 18, ["At Tiago's school, children grow beans."]),
  ...sayEn(1074, 19, "It's B! A promise", "It's B! Look it up and tell your friend. A promise"),
  ja(1074, 19, "こたえは B！ やくそくは", "こたえは B！ しらべて、友だちに おしえる。やくそくは"),
  B(1074, 19, ["look it up and tell your friend"]),
  ...sayEn(1078, 20, "It's B! It's a fact", "It's B! Many lanternfish swim up toward the surface at night to eat. It's a fact"),
  ja(1078, 20, "こたえは B！ じじつ", "こたえは B！「おおくの ハダカイワシは よる、食べものを 食べに 海の 上の ほうへ およぐ。」 じじつ"),
  B(1078, 20, ["Many lanternfish swim up toward the surface at night to eat.", "It's a fact, and we know where we found it."]),
  ...sayEn(1100, 18, "It's A! Ask, Who", "It's A, ask a friendly question! Ask, Who"),
  ja(1100, 18, "こたえは A！「主人公を", "こたえは A、やさしい しつもんを する！「主人公を"),
  B(1100, 18, ["ask a friendly question", "Who helps the hero?"]),
  ...sayEn(1132, 19, "It's B! An open question", "It's B! How did you feel at that moment? An open question"),
  ja(1132, 19, "こたえは B！ ひらいた", "こたえは B！「その とき、どんな 気持ちだった？」 ひらいた"),
  B(1132, 19, ["How did you feel at that moment?"]),
  // 4. こたえの 黒板（ひょうじ だけ）
  B(1173, 19, ["five", "Could I have a big stack, please?"]),
  B(1099, 18, ["the hero changes"]),
  B(1143, 19, ["right next to the market"]),
  // 5. L1101 TPR の え: 火 → みみ（Lean in close and listen!）
  [1101, "tpr.1.emoji", "🔥", "👂"],
  // 9. Your turn の 黒板が 先生の れいと ちがう・字幕の 英語が 声と ちがう・L1183 の 日本語
  B(959, 18, ["I turn off the faucet."]),
  B(1141, 16, ["～, because ～!"]) /* ループ 236 */,
  [621, "teacher.segments.8.subtitleEn", "write Please write back soon!", "write, Please write back soon!"],
  [737, "teacher.segments.17.subtitleEn", "Say it your way, Hmm,", "Say it your way. Hmm,"],
  ja(1183, 20, "こたえは B！ 「そう 思います。じてんしゃは 空気を きれいに たもつから。」いけんと", "こたえは B！「そう 思います。じてんしゃは 空気を きれいに たもつから。」 いけんと"),
  // 9. ループ 174 が 「。」の あとに いれた よぶんな くうはく
  ...OPS174
    .filter(([, path, from, to]) => path.endsWith("subtitleJa") && from?.startsWith("こたえは ") && /^こたえは [AB]！ .*。$/.test(to ?? ""))
    .map(([n, path, , to]) => [n, path, `${to} `, to]),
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
  for (const [n, from, to] of DEEP_OPS) {
    if (to.includes(from)) throw new Error(`L${n}: to に from が ある`);
    const { file, lesson } = lessonOf(n);
    let hits = 0;
    const walk = (o) => {
      for (const k of Object.keys(o)) {
        const v = o[k];
        if (typeof v === "string" && v.includes(from)) { o[k] = v.split(from).join(to); hits++; }
        else if (v && typeof v === "object") walk(v);
      }
    };
    walk(lesson);
    if (!hits) {
      if (JSON.stringify(lesson).includes(to)) continue;
      throw new Error(`L${n}: "${from}" が ない`);
    }
    file.changed = true;
    changed += hits;
    console.log(`L${n} ${from} ×${hits}`);
  }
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
