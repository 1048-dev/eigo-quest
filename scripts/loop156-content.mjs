// loop156: QA で 見つけた ないようの なおし（クイズの 黒板で こたえが 見える のこり・まちがった カタカナの おと・ことば）
// node scripts/loop156-content.mjs [--write]   （2回 ながしても おなじ。なおせない ときは とまる）
import { readFileSync, writeFileSync } from "node:fs";

const write = process.argv.includes("--write");
const cache = new Map();
function world(no) {
  const w = String(Math.ceil(no / 30)).padStart(2, "0");
  const path = `content/curriculum/worlds/world-${w}.json`;
  if (!cache.has(path)) {
    const raw = readFileSync(path, "utf8");
    cache.set(path, { raw, j: JSON.parse(raw), changed: false });
  }
  return cache.get(path);
}
function lesson(no) {
  const f = world(no);
  const l = f.j.lessons.find((x) => x.lessonNo === no);
  if (!l) throw new Error(`L${no} が ない`);
  return { f, l };
}
let n = 0;
/** 黒板（slide.items）を かえる。expectSay は その セグメントが ただしいか の たしかめ */
function slide(no, seg, expectSay, items) {
  const { f, l } = lesson(no);
  const s = l.teacher.segments[seg];
  if (!s || s.kind !== "check" || !s.say.includes(expectSay)) throw new Error(`L${no}[${seg}] の say が ちがう: ${s?.say}`);
  if (JSON.stringify(s.slide.items) === JSON.stringify(items)) return;
  s.slide.items = items;
  f.changed = true;
  n++;
}
/** セグメントの フィールドの 文字を おきかえる */
function rep(no, seg, field, from, to) {
  const { f, l } = lesson(no);
  const s = l.teacher.segments[seg];
  if (s[field].includes(to)) return;
  if (!s[field].includes(from)) throw new Error(`L${no}[${seg}].${field} に「${from}」が ない`);
  s[field] = s[field].split(from).join(to);
  f.changed = true;
  n++;
}
function setTip(no, from, to) {
  const { f, l } = lesson(no);
  if (l.phonics.tipJa === to) return;
  if (l.phonics.tipJa !== from) throw new Error(`L${no} tipJa が ちがう: ${l.phonics.tipJa}`);
  l.phonics.tipJa = to;
  f.changed = true;
  n++;
}
/** レッスンの なかの どこでも（JSON の 文字列）おきかえる。count は いくつ かわるか */
function repDeep(no, from, to, count) {
  const { f, l } = lesson(no);
  let c = 0;
  const walk = (o) => {
    for (const k of Object.keys(o)) {
      if (typeof o[k] === "string" && o[k].includes(from)) { o[k] = o[k].split(from).join(to); c++; }
      else if (o[k] && typeof o[k] === "object") walk(o[k]);
    }
  };
  walk(l);
  if (c === 0) return;
  if (c !== count) throw new Error(`L${no}「${from}」は ${c} こ（${count} の はず）`);
  f.changed = true;
  n += c;
}

// 1. クイズの 黒板で こたえが 見える（loop155 の スクリプトが 1文字の 選択肢・～ の 1語・ことばを かえた こたえを みのがした）
slide(338, 18, "I want, blank, join", ["I want ___ join the tennis club.", "to", "a"]);
slide(234, 18, "You blank see stars", ["You ___ see stars at night.", "can", "have"]);
slide(373, 18, "What time, blank, she", ["What time ___ she get up?", "do", "does"]);
slide(377, 18, "She, blank, at the bakery", ["She ___ at the bakery.", "work", "works"]);
slide(379, 18, "Who, blank, the fish", ["Who ___ the fish?", "catch", "catches"]);
slide(457, 18, "Yesterday I, blank, a letter", ["Yesterday I ___ a letter to Birimo.", "writed", "wrote"]);
slide(455, 18, "but we, blank, scared", ["It was dark, but we ___ scared.", "wasn't", "weren't"]);
slide(466, 18, "A, The end. Or B, Once upon a time", ["The end", "Once upon a time"]); // ループ 220: One day も ただしい → The end
slide(988, 18, "A, I promise to check my flashlight", ["I promise to check my flashlight.", "I promise check my flashlight."]);
slide(435, 18, "A, Kiko and Birimo is jumping rope", ["Kiko and Birimo is jumping rope.", "Kiko and Birimo are jumping rope."]);
slide(150, 19, "What time is it? Or what day is it?", ["What time is it?", "What day is it?"]);
slide(1082, 16, "A, she ran faster than the tiger", ["She ran faster than the tiger.", "She tricked him with a smart idea."]);
slide(1099, 17, "A, the hero changes. B, a new problem starts", ["The hero changes.", "A new problem starts."]);
slide(1122, 17, "A, I'm sorry. I didn't mean to. B, I did it on purpose", ["I'm sorry. I didn't mean to.", "I did it on purpose!"]);
slide(1132, 18, "Choice A, Were you nervous?", ["Were you nervous?", "How did you feel at that moment?"]);
slide(578, 18, "A, farmers. B, the deer", ["farmers", "the deer"]);
slide(638, 18, "A, Lord Grim helped her. B, Rusty the fox", ["Lord Grim helped her.", "Rusty the fox helped her."]);

// 2. まちがった カタカナの おと（声）
rep(278, 10, "say", "ム、ア、グ、イ、ク、magic!", "ム、ア、ジュ、イ、ク、magic!"); // magic の g は /dʒ/
rep(233, 10, "say", "フル、アイ、ス、fries!", "フル、アイ、ズ、fries!"); // /fraɪz/
rep(234, 10, "say", "スク、アイ、ス、skies! フル、アイ、ス、flies!", "スク、アイ、ズ、skies! フル、アイ、ズ、flies!");
rep(168, 10, "say", "「ジーズ」", "「ズィーズ」"); // these /ðiːz/（ジ は /dʒ/）
rep(168, 10, "subtitleJa", "「ジーズ」", "「ズィーズ」");
rep(177, 10, "say", "ズ、オウ、ズ、Those!", "th は したを はで はさんで こえを だすよ。ズ、オウ、ズ、Those!");
rep(177, 10, "subtitleJa", "th-o-s-e で those！", "th-o-s-e で those！（th は したを はで はさんで）");
rep(58, 7, "say", "ヘビの「シュー」だね。", "ヘビの「スー」だね。"); // hiss は /s/
rep(58, 7, "subtitleJa", "（ヘビの シュー）", "（ヘビの スー）");
rep(173, 9, "say", "くちを まるく あけて。", "くちを たてに おおきく あけて。"); // 米語の hop は /ɑ/（くちびるを まるめない）
rep(173, 9, "subtitleJa", "くちを まるく あけて。", "くちを たてに おおきく あけて。");

// 3. おとの ヒント（見せる 文 だけ）
setTip(362,
  "こえの でる おと（y・n・m・d）の あとの s は「ズ」と にごるよ。plays（プレイズ）、runs（ランズ）、swims（スウィムズ）、reads（リーズ）。のどに てを あてると ふるえるよ。",
  "こえの でる おと（ぼいん・n・m・d）の あとの s は「ズ」と にごるよ。plays（プレイズ）、runs（ランズ）、swims（スウィムズ）、reads（リーヅ）。のどに てを あてると ふるえるよ。");
setTip(443,
  "yellow・yes・yard・yawn の はじめの y は「イェ」。ことばの はじめに ある y は この おとだよ。",
  "yellow・yes・yard・yawn の はじめの y は、したを うえに あげて つぎの おとに すべる おと（イェ・ヤ・ヨ）。ことばの はじめに ある y は この おとだよ。");
rep(443, 9, "subtitleJa", "ことばの はじめの y は「イェ」。", "ことばの はじめの y は「イェ」「ヤ」「ヨ」の ように つぎの おとに すべる おと。");
setTip(40,
  "i の なかまを ぜんぶ よもう。ちいさな ことば the（その）も よめるよ。the は「ザ」に ちかい おと。",
  "i の なかまを ぜんぶ よもう。ちいさな ことば the（その）も よめるよ。the は したを はの あいだに はさんで「ザ」に ちかい おと。");

// 4. ことば（見せる 文 だけ）
repDeep(1010, "とても うれしいわ", "とても うれしいです", 1); // Mr. Lee（おとこの ひと）の ことば
repDeep(1010, "おやくに たてて うれしいわ", "おやくに たてて うれしいです", 1);

for (const [path, f] of cache) {
  if (!f.changed) continue;
  if (write) {
    const eol = f.raw.includes("\r\n") ? "\r\n" : "\n";
    const indent = /^\{\r?\n(\s+)/.exec(f.raw)?.[1] ?? "  ";
    writeFileSync(path, JSON.stringify(f.j, null, indent).replace(/\n/g, eol) + (f.raw.endsWith("\n") ? eol : ""));
  }
  console.log((write ? "wrote " : "would change ") + path);
}
console.log(`changes: ${n}`);
