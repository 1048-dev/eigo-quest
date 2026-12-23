// ループ 164: QA で 見つけた ないようの なおし（2かい うごかしても おなじ）
// node scripts/loop164-content.mjs [--dry]
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { safeReplaceAll } from "./loop162-content.mjs";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;
const LIB = (n) => `content/library/stories-${n}.json`;

/** ロールプレイの 1行: ts（"en", "ja" が となり）と JSON（en・ja べつべつ）の 両方を かえる */
const rpLine = (w, en0, ja0, en1, ja1) => [
  [RP(w), `${en0}", "${ja0}`, `${en1}", "${ja1}`],
  [W(w), `"${en0}"`, `"${en1}"`],
  [W(w), `"${ja0}"`, `"${ja1}"`],
];

/** ファイル まるごとの おきかえ [file, from, to] */
export const RAW = [
  // 1. 図書館 s1-16: ループ 163 で 6がつ に した のに クイズの こたえが まだ「in July」
  [LIB(1), '"choices": ["in June", "in July", "in August"], "answer": 1', '"choices": ["in June", "in July", "in August"], "answer": 0'],
  // 2. L414: たまごが たべられない リコ（L408）
  ...rpLine(14, "Yes! Eggs are good for lots of people.", "うん！ たまごは みんなの からだに いいよね。", "Yes, for many people! But I can't eat eggs.", "うん、おおくの ひとにはね！ でも わたしは たまごが たべられないの。"),
  // 2. L351: キコの こたえに めあての My favorite food is ～ を もどす
  ...rpLine(12, "I love fish! And strawberries, too!", "さかなが だいすき！ いちごも！", "My favorite food is fish! I like strawberries, too!", "いちばん すきな たべものは さかな！ いちごも すき！"),
  // 3. L27: ビリモは およげない（L196・L700）
  ...rpLine(1, "Yes, I can! Splash, splash!", "うん、できる！ バシャ バシャ！", "No, I can't! But I can fly!", "ううん、およげない！ でも とべるよ！"),
  // 5. L178: 1ポイント ＋ 1ポイント ＝ 2（「3ポイント」は あわない）
  ...rpLine(6, "Look at the points! We have three!", "ポイントを みて！ 3ポイントだよ！", "Look at the points! We have two!", "ポイントを みて！ 2ポイントだよ！"),
  // 9. L301: めあての ことばは えんそく
  ...[RP(11), W(11)].map((f) => [f, "ぼくも！ りょこう、すごく たのしかったね！", "ぼくも！ えんそく、すごく たのしかったね！"]),
  // 8. L54: バスに のったのは L52（L53 は しんごう）
  [W(2), "まえの レッスンで のった バスだね。", "このまえ のった バスだね。"],
  // 8. L1196: ワールド14 に いちごの スープは ない
  [W(40), "Hmm, good question. Strawberry soup from the Bustling Market! Have you ever tried it?", "Hmm, good question. Strawberry soup! Have you ever tried it?"],
  [W(40), "うーん、いい 質問。にぎわい市場の いちごの スープ！", "うーん、いい 質問。いちごの スープ！"],
  // 8. L1191: だれも ものがたりの 迷宮で まいごに なって いない（けんかと なかなおりは ワールド 38）
  [W(40), "Riko remembers getting lost in the Labyrinth of Tales, and Birimo kept everyone laughing.", "Riko remembers the foggy day when she and Haru argued and then made up, and Birimo kept everyone laughing."],
  // 8. L1198: プリヤと あったのは ワールド 35（ちえの 議事堂）
  [W(40), "At the World Round Table, I met Priya, who lives far away.", "At the Hall of Wisdom, I met Priya, who lives far away."],
  // 8. L1021: レオ（ハルの ペンパル L625）と アマラ（にじの かけはし L812〜）は まえからの ともだち
  [W(35), "Then we meet three new friends. Leo is from a mountain town and loves soccer. Amara is from a seaside village and loves animals. Priya is from a big city and loves books.", "Then we meet two old friends and one new friend! Leo, Haru's pen pal, is from a mountain town and loves soccer. Amara, our friend from the Rainbow Bridge, is from a seaside village and loves animals. And Priya is from a big city and loves books."],
  // 7. つぎの ワールドの 日本語の 名前を マップ（src/lib/game/worlds.ts）と おなじに
  [W(13), "ワールド14、にぎやかな いちば", "ワールド14、にぎわいの いちば"],
  [W(13), "ビリモの ちずに つぎの てがかり。にぎやかな いちばへ しゅっぱつ！", "ビリモの ちずに つぎの てがかり。にぎわいの いちばへ しゅっぱつ！"],
  [W(18), "ワールド19、ガジェット こうぼう", "ワールド19、からくり こうぼう"],
  [W(19), "ワールド20、おまつりの しま", "ワールド20、まつりの しま"],
  [W(20), "ワールド20 は おまつりの しま", "ワールド20 は まつりの しま"],
  [W(20), "こんにちは！ おまつりの しまの ふりかえり", "こんにちは！ まつりの しまの ふりかえり"],
  [W(32), "ひの島", "ほのおの かざんとう"],
  ...[W(35), RP(35)].map((f) => [f, "ディープシー・シティ", "しんかいの みやこ"]),
  [W(36), "ものがたりの 迷宮", "おとぎの 迷宮"],
  [W(38), "ワールド・ラウンドテーブル", "せかいの えんたく"],
];

/** [lesson, path, from, to]  from が null なら まるごと かえる */
export const OPS = [
  // 2. L415: たまごが たべられない リコ（L408）が「ごはん、たまご、ブロッコリー」→ ハルと いれかえ
  [415, "conversation.lines.1.speaker", "Riko", "Haru"],
  [415, "conversation.lines.1.ja", "わたしの おべんとうには、", "ぼくの おべんとうには、"],
  [415, "conversation.lines.2.speaker", "Haru", "Riko"],
  [415, "conversation.lines.2.ja", "ぼくの おべんとうは", "わたしの おべんとうは"],
  ...["say", "subtitleEn"].map((k) => [415, `teacher.segments.6.${k}`, "Riko says, My lunch box", "Haru says, My lunch box"]),
  [415, "teacher.segments.6.subtitleJa", "リコちゃん「わたしの おべんとうには、", "ハルくん「ぼくの おべんとうには、"],
  ...["say", "subtitleEn"].map((k) => [415, `teacher.segments.7.${k}`, "Haru says, The tomatoes", "Riko says, The tomatoes"]),
  [415, "teacher.segments.7.subtitleJa", "ハルくん「トマトは", "リコちゃん「トマトは"],
  // 3. L27: クイズの B が「Your turn.」（こたえに ならない）・黒板に B が ない
  [27, "teacher.segments.16.say", "Yes, I can. それとも Your turn.", "Yes, I can. それとも No, I can't."],
  [27, "teacher.segments.16.subtitleEn", null, "Yes, I can. / No, I can't."],
  [27, "teacher.segments.16.subtitleJa", "「うん、できる」と「きみの ばん」の", "「うん、できる」と「ううん、できない」の"],
  [27, "teacher.segments.16.slide.items", null, ["Yes, I can.", "No, I can't."]],
  // 4. 1・2年の クイズ／こたえの 黒板
  [178, "teacher.segments.18.slide.items", null, ["A small g?", "A small y?"]],
  [91, "teacher.segments.18.slide.items", null, ["B", "D"]],
  [91, "teacher.segments.19.slide.items", null, ["It's B."]],
  //    L337（アクセント）は そのまま: 黒板に 大文字の しるしは つかわない きまり（run19 P7）。ためしに かえて もどした
  [337, "teacher.segments.18.slide.items", null, ["ba-na-na"]],
  [337, "teacher.segments.19.slide.items", null, ["banana"]],
  // 6. こたえの 黒板に ちがう 文（L415・L446・L897・L1088・L844・L1134・L1156）
  [415, "teacher.segments.19.slide.items", null, ["The judge picks the winner."]],
  [446, "teacher.segments.19.slide.items", null, ["Yes, I am!"]],
  [897, "teacher.segments.18.slide.items", null, ["An opinion."]],
  ...["say", "subtitleEn"].map((k) => [1088, `teacher.segments.19.${k}`, "It's B! As cold as ice.", "It's B! The wind was as cold as ice."]),
  [1088, "teacher.segments.19.slide.items", null, ["The wind was as cold as ice."]],
  ...["say", "subtitleEn"].map((k) => [844, `teacher.segments.19.${k}`, "It's A! Another means one more.", "It's A! Another reason is that... Another means one more."]),
  [844, "teacher.segments.19.slide.items", null, ["Another reason is that..."]],
  ...["say", "subtitleEn"].map((k) => [1134, `teacher.segments.19.${k}`, "It's A! The big title", "It's A! A quote is the exact words someone said. The big title"]),
  [1134, "teacher.segments.19.subtitleJa", "こたえは A！ 大きな", "こたえは A！ quote は だれかが いった ことば そのまま。大きな"],
  [1134, "teacher.segments.19.slide.items", null, ["A quote is the exact words someone said."]],
  [1156, "teacher.segments.18.slide.items", null, ["no", "Take what you need, and leave some for others."]], // ループ 176 で "no" を たした
  // 10. ループ 163 の 黒板の「Birimo.」の 「.」
  [591, "teacher.segments.18.slide.items.1", null, "Birimo"],
  [620, "teacher.segments.18.slide.items.0", null, "Birimo"],
  // 8. L681: たねの カップは この レッスンで はじめて 出る
  ...["say", "subtitleEn"].map((k) => [681, `teacher.segments.0.${k}`, null, "Good morning, scientists! Dr. Moss has three seed cups for us. Let's start an experiment!"]),
  [681, "teacher.segments.0.subtitleJa", null, "おはよう、かがくしゃの みんな！ モスはかせが たねの カップを 3つ くれたよ。じっけんを はじめよう！"],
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
      if (cur === to || (!cur.includes(from) && cur.includes(to))) continue;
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
