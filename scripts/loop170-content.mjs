// ループ 170: QA で 見つけた ないようの なおし（2かい うごかしても おなじ）
// node scripts/loop170-content.mjs [--dry]
// ロールプレイは scripts/roleplay/world-NN.ts を なおして から `npm run roleplay:merge -- <world>` で JSON に うつす。
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to]  ts の L(lesson, … ) の なかで ぜんぶ おきかえる */
export const RP_OPS = [
  // 8. L596 t3: ビリモの いちばんの おもいでは バナナ（てんもんだいの ほしは ハル。セグメント 19 も そう いう）
  [20, 596, `"I'll never forget the stars at the observatory! What will you never forget?", "ぼくは てんもんだいの ほしを ぜったい わすれない！`,
    `"I'll never forget the bananas at the market! What will you never forget?", "ぼくは いちばの バナナを ぜったい わすれない！`],
  // 8. L265 t3: 「つめたくて あまかった」は アイスクリーム だけ（ホットドッグ・〇〇 の あとでは へん）
  [9, 265, `"It was cold and sweet!", "つめたくて あまかった！"`, `"It was so yummy!", "すごく おいしかった！"`],
  // 8. L762 t3／t4: 「くらやみ」は t1 で「あかりが きえた」を えらんだ とき だけ（おおきな とり・〇〇 では へん）
  [26, 762, `"A big dragon came out of the dark!", "くらやみから おおきな ドラゴンが でて きたの！"`,
    `"A big dragon came out from behind the door!", "ドアの うしろから おおきな ドラゴンが でて きたの！"`],
  [26, 762, `"I like the dark part!", "まっくらに なる ところが すき！"`, `"I like the surprise part!", "びっくりする ところが すき！"`],
];

const B = (n, i, items) => [n, `teacher.segments.${i}.slide.items`, null, items];
const sayEn = (n, i, from, to) => ["say", "subtitleEn"].map((k) => [n, `teacher.segments.${i}.${k}`, from, to]);

/** [lesson, path, from, to]  from が null なら まるごと かえる */
export const OPS = [
  // 1. ループ 169 の のこり: Your turn の 黒板が つぎの クイズの こたえ（How did you feel…）を みせて いた
  B(1132, 17, ["Why ～?"]), // ループ 233: マイクが 先生の 文を まって いた → わくに
  // 2. こたえの 黒板が こたえと くいちがう
  B(429, 19, ["Yes, it is."]),
  B(851, 19, ["What do you think, Riko?"]),
  B(760, 19, ["Are you confused? ― Yes, I am!"]),
  B(755, 19, ["Haru plays the knight."]),
  B(1086, 19, ["the problem", "Something goes wrong."]),
  B(924, 19, ["Why asks for a reason."]),
  B(1008, 18, ["Could I have a different soup instead?"]), // ループ 192: ループ 185 で 先生の 文が かわった
  B(1005, 18, ["Could you lend me a raincoat?", "The hotel lends, and you borrow."]), // ループ 174: こたえの 文も
  B(1136, 19, ["Over the moon!"]),
  B(534, 18, ["Riko's bag"]),
  B(518, 18, ["Good, better, best."]),
  B(878, 19, ["Mistakes help me learn."]),
  // 3. こたえの 黒板が キャラクターの ことば（my・here・I）で、先生は he・she・there と いう
  B(609, 19, ["On the left, there's a big bookshelf.", "On the right, there's his bed."]),
  B(610, 19, ["It's nine at night.", "It's dark there."]),
  B(617, 19, ["He was taking a bath when I called."]),
  B(619, 19, ["While she was talking on the phone, the pancake burned."]),
  B(616, 19, ["Riko was writing a letter."]),
  B(588, 19, ["He's dancing."]),
  B(592, 19, ["Yesterday, he ate five banana pancakes."]),
  B(659, 19, ["He was scared."]),
  // 4. こたえの 黒板に こたえが ない（ごほうびの 文・話の 文）
  B(341, 19, ["I get up at seven."]), // ループ 184: こたえの 文に あわせた
  B(386, 18, ["Does she work?"]),
  B(990, 19, ["Know it, prepare for it, and help each other."]), // ループ 171: 先生の いう 文に
  B(864, 19, ["It comes in five colors.", "We can count the colors, so it's a fact."]), // ループ 178
  B(1078, 20, ["Many lanternfish swim up toward the surface at night to eat.", "It's a fact, and we know where we found it."]), // ループ 175: こたえの 文も
  B(1070, 19, ["Breathe and keep going."]),
  B(935, 19, ["Cold, dry, and icy."]),
  B(940, 19, ["A camel has wide feet so that it can walk on sand.", "Wide feet don't sink."]), // ループ 178
  B(1103, 19, ["Kind words first, and be specific."]),
  // 5. クイズの 黒板: こたえが わかる／ことば 1つ（A・B を 先生の いう じゅんばんで）
  B(632, 18, ["It's an adventure story.", "It's about a brave cat."]),
  B(806, 18, ["I'm going to play outside.", "I'm going to eat more vegetables."]),
  B(513, 17, ["jump on the biggest rock", "walk on the bridge"]),
  B(1136, 18, ["over the moon", "feel blue"]),
  // 6. L450 クイズ: さいしょの 文が こたえ B を そのまま いって いた（声 あり）
  ...sayEn(450, 17, "Riko and Kiko are dancing right now. Which is right?", "Look at Riko and Kiko on the stage. Which is right?"),
  [450, "teacher.segments.17.subtitleJa", "リコちゃんと キコちゃんが いま おどっているよ。", "ステージの リコちゃんと キコちゃんを みて。"],
  // 7. 字幕: L291 の 英語が くずれて いた・L339 は 声の ための つづり（Byoo・vay）が 字幕に でて いた
  [291, "teacher.segments.19.subtitleEn", null, "It's B! Let's clean the beach. The word Let's invites your friends. You're a beach hero!"],
  [339, "teacher.segments.9.subtitleEn", null, "Count the parts! Pen, cil. Two. Fan, tas, tic. Three. Beau, ti, ful. Three. El, e, va, tor. Four!"],
  // 9. L902: used to の せつめいが「People walk.（いまも あるく）」と くいちがって いた（声 あり）
  ...sayEn(902, 8, "People walk. People used to walk.", "People walk to faraway towns? Not now. People used to walk to faraway towns."),
  [902, "teacher.segments.8.subtitleJa", "People walk。People used to walk。", "いまも とおくの まちまで あるく？ いまは しないね。People used to walk to faraway towns（むかしの 人は、とおくの まちまで あるいて いったんだ）。"],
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
