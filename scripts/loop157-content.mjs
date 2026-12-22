// ループ 157: QA で 見つけた ないようの なおし（JSON の パスを えらんで かえる・2かい うごかしても おなじ）
// node scripts/loop157-content.mjs [--dry]
import { readFileSync, writeFileSync } from "node:fs";

const DRY = process.argv.includes("--dry");

/** [lesson, path, from, to]  path は レッスンからの パス。from が ふくまれて いれば to に おきかえる */
export const OPS = [
  // 1. ループ 156 で 声だけ なおした おとの ヒント
  [58, "phonics.tipJa", "ヘビの「シュー」", "ヘビの「スー」"],
  [168, "phonics.tipJa", "th-e-s-e「ジーズ」", "th-e-s-e「ズィーズ」"],
  // 2. クイズの こたえの 黒板が クイズと ちがう
  [988, "teacher.segments.19.slide.items", null, ["I promise to"]],
  [457, "teacher.segments.19.slide.items", null, ["wrote"]],
  [1122, "teacher.segments.18.slide.items", null, ["I didn't mean to."]],
  // 4. クイズの 黒板で こたえが わかる
  [139, "teacher.segments.18.slide.items.0", "It's morning in Tokyo.", "It's morning in London."],
  [1118, "teacher.segments.19.slide.items", null, ["Give lots of ideas.", "Nod and let them finish."]],
  [1161, "teacher.segments.18.slide.items.0", "Whole sentences", "Whole sentences."],
  // 5. へんな 日本語の 字幕
  [452, "teacher.segments.6.subtitleJa", "ちずを しらべ したの。", "ちずを しらべたの。"],
  [452, "teacher.segments.10.subtitleJa", "ちずを しらべして、", "ちずを しらべて、"],
  [784, "teacher.segments.8.subtitleJa", "きのう ここから、いままで ずっと。", "きのうから はじまって、いままで ずっと。"],
  [287, "teacher.segments.16.subtitleJa", "「ためしてみて！」", "「たべてみて！」"],
  // 6. L1127 ロールプレイ: こたえ（Totally! ...）に あう といかけ
  [1127, "conversation.rolePlay.turns.3.partner.en", "You were right. How do you feel?", "You were right. Was it worth it?"],
  [1127, "conversation.rolePlay.turns.3.partner.ja", "きみの いう とおり だった。どんな きもち？", "きみの いう とおり だった。きて よかった？"],
  // 8. soft g を「いつも」と いわない
  [276, "phonics.tipJa", "g は「ジ」の おと。giant、page、gem、cage。go の「グ」と ちがうよ。", "g は「ジ」の おとに なる ことが おおいよ。giant、page、gem、cage。go の「グ」と ちがうよ（get・give・girl は「グ」の まま）。"],
  [278, "phonics.tipJa", "gi・gy の g も「ジ」。", "gi・gy の g も「ジ」に なる ことが おおいよ（girl・give は「グ」）。"],
  [279, "phonics.tipJa", "ge・gi の g は「ジ」。", "ge・gi の g は「ジ」に なる ことが おおいよ（get・give は「グ」）。"],
  [280, "phonics.tipJa", "（e・i・y なら「ジ」）。", "（e・i・y なら「ジ」が おおいよ）。"],
  [347, "phonics.tipJa", "g の あとに e・i・y で「ジ」。", "g の あとに e・i・y で「ジ」に なる ことが おおいよ。"],
  // 9. 「いつも」の きまりに みえる ヒント（2つに する・tch）
  [313, "phonics.tipJa", "みじかい ぼいんの ことばは、さいごの もじを 2つに して -er。", "swim・run の ように「みじかい ぼいん 1つ ＋ もじ 1つ」で おわる ことばは、さいごの もじを 2つに して -er（help → helper は そのまま）。"],
  [318, "phonics.tipJa", "big や hot みたいな みじかい ことばは もじを 2つに して -est。", "big や hot みたいに「みじかい ぼいん 1つ ＋ もじ 1つ」で おわる ことばは もじを 2つに して -est（tall → tallest は そのまま）。"],
  [376, "phonics.tipJa", "の すぐ あとの「チ」は tch と かくよ。", "の すぐ あとの「チ」は tch と かく ことが おおいよ（much・rich・which は ch）。"],
  [380, "phonics.tipJa", "みじかい ぼいんの すぐ あと なら tch（", "みじかい ぼいんの すぐ あと なら tch が おおい（"],
  [388, "phonics.tipJa", "みじかい ぼいんの すぐ あとの「チ」は tch（", "みじかい ぼいんの すぐ あとの「チ」は tch が おおい（"],
  // 10. ほかの「いつも」・ながさ
  [700, "phonics.tipJa", "have の あとは いつも 3つめの かたち！", "「～した ことが ある」の have の あとは 3つめの かたち！"],
  [696, "phonics.tipJa", "gone は「ゴーン」と よむよ。", "gone は「ゴン」と みじかく よむよ。"],
  [696, "phonics.tipJa", "have の あとは 3つめの かたち。", "「～した ことが ある」の have の あとは 3つめの かたち。"],
  [282, "phonics.tipJa", "おわりの y は「イー」。", "おわりの y は「イー」に なる ことが おおいよ。"],
  [191, "phonics.tipJa", "ee と おなじ おとだよ。", "ee と おなじ おとに なる ことが おおいよ（head は「エ」）。"],
  [194, "phonics.tipJa", "ea と ee は おなじ おと！", "ea と ee は おなじ おとに なる ことが おおいよ（head・bread は「エ」）。"],
  [203, "phonics.tipJa", "おわりの ow は「オウ」。", "この ことばの おわりの ow は「オウ」（how・now は「アウ」）。"],
  [151, "phonics.tipJa", "まえの a が なまえの「エイ」に かわるよ。", "まえの a が なまえの「エイ」に かわる ことが おおいよ（have は とくべつ）。"],
  [161, "phonics.tipJa", "o が なまえの「オウ」に なるよ。", "o が なまえの「オウ」に なる ことが おおいよ（come・some・love は とくべつ）。"],
];

const files = new Map();
function lessonOf(n) {
  const f = `content/curriculum/worlds/world-${String(Math.ceil(n / 30)).padStart(2, "0")}.json`;
  if (!files.has(f)) {
    const raw = readFileSync(f, "utf8");
    files.set(f, { raw, crlf: raw.includes("\r\n"), json: JSON.parse(raw), changed: false });
  }
  const file = files.get(f);
  const lesson = file.json.lessons.find((l) => l.n === n || l.number === n || l.lessonNo === n);
  if (!lesson) throw new Error(`L${n} not found`);
  return { file, lesson };
}

let changed = 0;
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
    if (cur.includes(to)) continue; // もう なおして ある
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
