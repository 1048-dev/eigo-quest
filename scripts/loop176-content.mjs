// ループ 176: QA で 見つけた ないようの なおし（2かい うごかしても おなじ）
// node scripts/loop176-content.mjs [--dry]
// ロールプレイは scripts/roleplay/world-NN.ts を なおして から `npm run roleplay:merge -- <world>` で JSON に うつす。
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to]  ts の L(lesson, … ) の なかで ぜんぶ おきかえる */
export const RP_OPS = [
  // 4. L157: ハルは レッスンで プリンを えらぶ のに、ロールプレイの こたえは アイス／ゼリー（えらぶ ことばで かわる）
  [6, 157, `"I want ice cream! Strawberry ice cream!", "アイスクリームが ほしい！ いちごの アイス！"`,
    `"I want pudding! Pudding is my favorite!", "プリンが ほしい！ プリン だいすき！"`],
  [6, 157, `"Hmm... I want jelly! Orange jelly!", "うーん… ゼリーが ほしい！ オレンジゼリー！"`,
    `"Hmm... I want pudding! With caramel!", "うーん… プリンが ほしい！ カラメルつき！"`],
];

/** レッスン まるごと: [lesson, from, to]  レッスンの すべての 文字列で ぜんぶ おきかえる（to に from を ふくめない） */
export const DEEP_OPS = [
  // 3. L912 TPR「やねに のぼって」→ はしごを のぼる まね（action だけが まね だった）
  [912, "Climb onto the roof quietly.", "Pretend to climb a ladder."],
  [912, "そっと やねに のぼって。", "はしごを のぼる まねを して。"],
  [912, "しずかに やねに のぼって。", "はしごを のぼる まねを して。"],
  // 3. TPR の 日本語が ほんとうに する いいかた（action は まね）
  [806, "そとで ボールを けって。", "ボールを ける まねを して。"],
  [228, "キッチンで りょうりして。", "りょうりする まねを して。"],
];

/** こたえの セグメント まるごと（say ＝ subtitleEn） */
const A = (n, i, en, ja, items) => [
  [n, `teacher.segments.${i}.say`, null, en],
  [n, `teacher.segments.${i}.subtitleEn`, null, en],
  [n, `teacher.segments.${i}.subtitleJa`, null, ja],
  ...(items ? [[n, `teacher.segments.${i}.slide.items`, null, items]] : []),
];
const B = (n, i, items) => [n, `teacher.segments.${i}.slide.items`, null, items];
const sayEn = (n, i, from, to) => ["say", "subtitleEn"].map((k) => [n, `teacher.segments.${i}.${k}`, from, to]);
const ja = (n, i, from, to) => [n, `teacher.segments.${i}.subtitleJa`, from, to];

/** [lesson, path, from, to]  from が null なら まるごと かえる */
export const OPS = [
  // 2. 6年の こたえ: 先生が「It's B!」だけで こたえの 文を いわない・黒板が こたえと ちがう（声 あり）
  ...A(1156, 18,
    "It's B, no! It's not fair. Take what you need, and leave some for others. Sharing is only fair when everyone gets some. Excellent thinking!",
    "こたえは B、ううん！ フェアじゃ ないね。ひつような ぶんだけ とって、ほかの 人の ぶんも のこす。みんなに いきわたって こそ、フェアな わけあい。すばらしい かんがえ！",
    ["no", "Take what you need, and leave some for others."]),
  ...A(1163, 19,
    "It's A! It will likely save food. Likely is careful, so people trust you. Super job!",
    "こたえは A！「たぶん 食べものを すくえそう。」 likely は いいきりすぎない から、しんよう して もらえるね。すごいよ！",
    ["It will likely save food."]),
  ...A(1149, 18,
    "It's B! It seems that more people are recycling. Ten people said no, so we don't say everyone. Careful and true. Great job!",
    "こたえは B！「リサイクル する 人が ふえて いる みたい。」 10 人は いいえ だったから、「みんな」とは いわないね。ていねいで ただしい。よく できました！"),
  ...A(1152, 18,
    "It's B! We believe that schools should have gardens. Short, clear and kind. The reasons come next time. Great job!",
    "こたえは B！「わたしたちは、学校に はたけが あるべきだと 考えます。」 みじかく、はっきり、やさしく。りゆうは つぎの かいに いうよ。すばらしい！"),
  ...A(1191, 18,
    "It's B! I couldn't have done it without you. That's a big, warm thank-you full of gratitude. Wonderful!",
    "こたえは B！「きみが いなかったら、できなかったよ。」 かんしゃの きもちが いっぱいの、大きくて あたたかい ありがとうだね。すばらしい！"),
  ...A(1196, 20,
    "It's B! No way! What did it taste like? A big reaction and a follow-up question. Now that's free talk!",
    "こたえは B！「うそでしょ！ どんな あじ だった？」 大きな リアクションと つづきの しつもん。これぞ フリートーク！",
    ["No way! What did it taste like?"]),
  ...A(1177, 19,
    "It's B, they are opposites! Careful means full of care. Careless means without care. Great job!",
    "こたえは B、はんたいの いみ！ careful は 気を つける 気持ちで いっぱい。careless は 気を つけない。すばらしい！",
    ["they are opposites", "careful", "careless"]),
  ...A(1058, 17,
    "It's A, at night! According to this book, lanternfish swim up at night to eat. During the day, they go back down. Excellent!",
    "こたえは A、よる！「この 本に よると、ハダカイワシは よる えさを たべに 上へ およいで いくんだって。」 ひるは 下へ もどるよ。すばらしい！",
    ["at night", "According to this book, lanternfish swim up at night to eat."]),
  // 5. L741 20の とびら: どうぶつを かんがえるのは 先生（こどもが しつもん する）
  ...A(741, 16,
    "Your turn! I'm thinking of an animal. Ask me a question. Can it swim? Is it bigger than a box?",
    "あなたの ばん！ わたしは どうぶつを ひとつ かんがえて いるよ。わたしに しつもんして。「およげる？」「はこより おおきい？」"),
  // 6. L634 フォニックス: violinist（-ist）は -er／-or と おなじ おとでは ない
  ...sayEn(634, 10, "They sound alike, so remember the spelling!", "E R and O R sound the same, so remember the spelling!"),
  ja(634, 10, "おとが にて いるから、つづりで おぼえよう！", "er と or は おなじ おとだから、つづりで おぼえよう！"),
  [634, "phonics.tipJa", "おとは にて いるので、つづりで おぼえよう。", "er と or は おなじ おとなので、つづりで おぼえよう。"],
  // 7. 黒板が 先生の 文と ちがう（ひょうじ だけ）
  B(634, 18, ["Thanks. I'll borrow it today.", "It's really funny."]),
  B(987, 17, ["First, I wash my face. Then, I eat breakfast."]),
  B(987, 18, ["the stairs", "the elevator"]),
  B(262, 18, ["I ate shaved ice.", "I eat shaved ice every day."]),
  B(912, 16, ["When I was five, I loved drawing pictures."]),
  // 3. L912 TPR の え: いえ → はしご
  [912, "tpr.0.emoji", "🏠", "🪜"],
  // 8. シールに なる ことばの いみが きれはし（びょうきの・あめの ほか）
  [229, "vocab.1.ja", null, "びょうき"],
  [126, "vocab.1.ja", null, "あめ"],
  [126, "vocab.2.ja", null, "くもり"],
  [598, "vocab.2.ja", null, "きんちょう して いる"],
  [641, "vocab.3.ja", null, "ねむって いる"],
  [777, "vocab.3.ja", null, "まほう"],
  // 9. シールの え: button 🔴 → 🔘・gym 🏟️（スタジアム）→ 🏀（L161 と おなじ。L73／L336 は おなじ レッスンに バスケが ある ので のこす）
  [105, "vocab.3.emoji", "🔴", "🔘"],
  [318, "vocab.2.emoji", "🏟️", "🏀"],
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
