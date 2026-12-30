// ループ 171: QA で 見つけた ないようの なおし（2かい うごかしても おなじ）
// node scripts/loop171-content.mjs [--dry]
// ロールプレイは scripts/roleplay/world-NN.ts を なおして から `npm run roleplay:merge -- <world>` で JSON に うつす。
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to]  ts の L(lesson, … ) の なかで ぜんぶ おきかえる */
export const RP_OPS = [
  // 9. L753 t3: 「どう おもう？」に「Me too!」は こたえに ならない。「Me too! Let's have an audition.」は レッスンの 目標 なので
  //    フートさんの しつもんを「きみは どう？」に する（はい／いいえ の しつもんに すると t3 の もう 1つの こたえが あわない）
  [26, 753, `I want to choose fairly. What do you think?", "やくを もどそう！ ぼくは また フートさん。たいへん！ ドラゴンを やりたい こが たくさん いる！ こうへいに えらびたいな。どう おもう？"`,
    `I want to choose fairly. How about you?", "やくを もどそう！ ぼくは また フートさん。たいへん！ ドラゴンを やりたい こが たくさん いる！ こうへいに えらびたいな。きみは どう？"`],
  // 10. L596 さいご: この レッスンの ビリモの おもいでは バナナ（パンケーキ では ない）
  [20, 596, `"I was! I had five pancakes!", "たのしかったよ！ パンケーキを 5まい たべたんだ！"`,
    `"I was! I ate so many bananas!", "たのしかったよ！ バナナを いっぱい たべたんだ！"`],
];

const B = (n, i, items) => [n, `teacher.segments.${i}.slide.items`, null, items];
const sayEn = (n, i, from, to) => ["say", "subtitleEn"].map((k) => [n, `teacher.segments.${i}.${k}`, from, to]);
const ja = (n, i, from, to) => [n, `teacher.segments.${i}.subtitleJa`, from, to];

/** [lesson, path, from, to]  from が null なら まるごと かえる */
export const OPS = [
  // 1. クイズの 黒板が こたえを みせる（こたえ だけ 文・もう 1つは ～）→ A・B を 先生の いう じゅんばんで
  B(582, 18, ["No, thank you. I'm full.", "Give me cake!"]),
  B(567, 18, ["We should find a new spring.", "We have to find a new spring."]),
  B(573, 18, ["That's OK. Maybe next time!", "I'd love to, but I'm full."]),
  B(159, 18, ["Cookies and cream?", "Cookies or cream?"]),
  B(159, 19, ["I want cookies and cream."]),
  B(345, 18, ["Get up, then go to school.", "Go to school, then get up."]),
  // L345 の こたえ: 先生が こたえの 文を いう（声 あり）
  ...sayEn(345, 19, "It's A! You can't", "It's A! Get up, then go to school. You can't"),
  ja(345, 19, "こたえは A！ ねたまま", "こたえは A！ おきてから がっこうへ いく。ねたまま"),
  B(345, 19, ["Get up, then go to school."]),
  // 2. こたえの 黒板が キャラクターの ことば（my・I）で、先生は his・he・she と いう
  B(483, 18, ["It's for his brother.", "He loves the moon."]),
  B(424, 19, ["No, I'm not.", "He's just smelling it."]),
  B(795, 19, ["For three days.", "But she loves it!"]),
  // 3. こたえの 黒板が 先生の いう こたえと ちがう
  B(312, 19, ["Because I like buses."]),
  B(990, 19, ["Know it, prepare for it, and help each other."]),
  B(283, 19, ["sky"]),
  B(762, 19, ["What happened next?"]),
  B(946, 19, ["4,000", "four thousand"]),
  B(1176, 19, ["three times", "Rewrite means write again."]),
  B(405, 19, ["Finally, enjoy!"]),
  B(335, 19, ["Two people, so we say they are."]),
  B(1060, 19, ["First at the start, finally at the end."]),
  // 4. こたえの 黒板が ごほうびの 文 だけ → 先生が こたえの 文を いって、黒板にも（声 あり）
  ...sayEn(1055, 18, "It's A! Good researchers", "It's A! Where did you find that? Good researchers"),
  ja(1055, 18, "こたえは A！ いい", "こたえは A！「それ、どこで 見つけたの？」 いい"),
  B(1055, 18, ["Where did you find that?", "Our first pearl!"]),
  ...sayEn(1040, 19, "It's B! Kind and clear.", "It's B! I see your point, but not everyone has a phone. Kind and clear."),
  ja(1040, 19, "こたえは B！ やさしくて", "こたえは B！「言いたい ことは わかりますが、みんなが スマホを もって いる わけでは ありません。」 やさしくて"),
  B(1040, 19, ["I see your point, but not everyone has a phone.", "Kind and clear."]),
  ...sayEn(1115, 19, "It's A! A mix", "It's A! Cloudy with some sunshine. A mix"),
  ja(1115, 19, "こたえは A！ いろんな", "こたえは A！ くもり ときどき はれ。いろんな"),
  B(1115, 19, ["Cloudy with some sunshine.", "A mix of feelings, like a mix of weather."]),
  ...sayEn(1120, 19, "It's B! And look!", "It's B! Let them finish. And look!"),
  ja(1120, 19, "こたえは B！ そして", "こたえは B！ さいごまで きこう。そして"),
  B(1120, 19, ["Let them finish.", "We learned to listen with our hearts."]),
  ...sayEn(1150, 18, "It's A! And look!", "It's A! Moreover adds another strong point. And look!"),
  ja(1150, 18, "こたえは A！ それに", "こたえは A！ moreover は つよい りゆうを もう 1つ たす ことば。それに"),
  B(1150, 18, ["Moreover adds another strong point.", "The Lantern of Many Views lit up!"]),
  ...sayEn(1178, 19, "It's B! Little by little", "It's B! Her friends practiced with her every day. Little by little"),
  ja(1178, 19, "こたえは B！ すこしずつ", "こたえは B！ 友だちが まいにち いっしょに れんしゅう したんだ。すこしずつ"),
  B(1178, 19, ["Her friends practiced with her every day.", "Little by little, her voice got stronger."]),
  // 5. Your turn の 黒板が 先生の れいぶんと ちがう
  B(1136, 17, ["I have butterflies in my stomach before a test, or a show."]),
  B(806, 17, ["On ～, I'm going to ～."]), /* ループ 241 */
  B(762, 17, ["Suddenly, it started to rain.", "Suddenly, a cat jumped in."]),
  B(1192, 18, ["Thank you for always believing in me."]),
  // 6. くりかえしの 黒板が 2つの 文を いっしょに みせる（先生は 1つ ずつ）
  B(1019, 14, ["Would you mind helping us?"]),
  B(1019, 15, ["Do you know where the check-in counter is?"]),
  B(1103, 14, ["I loved the part where the dragon sneezed."]),
  B(1103, 15, ["Maybe you could tell us more about the castle."]),
  B(1192, 16, ["Can you keep her busy?"]),
  B(1192, 17, ["Leave it to me!"]),
  // 7. L420 めあて: 黒板は レッスンの 文型（grammar）と おなじ で ないと とおらない → 先生が「あじ」も いう（声 あり）
  //    （L126 の snowy／windy も 文型 なので のこす）
  ...sayEn(420, 1, "Present your own shop in four sentences. Say welcome. Say what to try. Say how you make it. And",
    "Present your own shop. Say welcome. Say what to try. Say how you make it. Say how it tastes. And"),
  ja(420, 1, "じぶんの おみせを 4文で はっぴょう しよう。ようこそ。おすすめ。つくりかた。そして", "じぶんの おみせを はっぴょう しよう。ようこそ。おすすめ。つくりかた。あじ。そして"),
  // （L698 あいさつの 黒板は レッスンの 文 しか とおらない ので のこす）
];

function main() {
  let changed = 0;
  const raws = new Map();
  const readRaw = (f) => {
    if (!raws.has(f)) raws.set(f, { s: readFileSync(f, "utf8"), changed: false });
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
  if (!DRY) for (const [f, r] of raws) if (r.changed) writeFileSync(f, r.s);

  const files = new Map();
  function load(f) {
    if (!files.has(f)) {
      const raw = readFileSync(f, "utf8");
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
      if (!cur.includes(from)) {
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
