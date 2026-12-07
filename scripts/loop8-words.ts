/**
 * 改善ループ 8: 「子どもが ほんとうに いう・書く ことば」を 1,200 レッスン ぜんぶで くらべる（計算だけ。ブラウザ・DB なし）。
 *
 *   npx tsx scripts/loop8-words.ts [--show 8]
 *
 *  A 認識の 書きかた  正しく いった 文を 音声認識が よく 書く 形（7:00・3rd・$5・2 + 3・TV・couldn't → could not）に しても「いえた」か
 *  B とちゅう         1語ずつ とどく とちゅうの 結果で、さいごの ことばを いう 前に「いえた」に なる 文が いくつ あるか
 *  C かいわの 候補    候補の 文を 1語ずつ いった とき、べつの 候補に されないか
 *  D 書く             学校でも ○ の 書きかた（I am / I'm・コンマ なし・! と .・. の あとの スペース なし）が ○ か
 *  E ちがう ことば    ぜんぜん ちがう 文を「いえた」に しないか（ゆるく しすぎて いないか）
 *
 * A の 書きかたは わたしたちが まねた もの（ほんものの 認識の きろくでは ない）。
 */
import { TOTAL_LESSONS, getLesson, itemsOfLesson } from "@/lib/curriculum";
import { NAME_SLOT, rolePlayFromData } from "@/lib/conversation/roleplay";
import { pickHeard } from "@/lib/conversation/heard";
import { matchOne } from "@/lib/speech/speechMatch";
import { gradeLocally } from "@/lib/grading/localGrader";
import { argOf } from "./lib/checkServer";

const SHOW = Number(argOf("show", "8"));
const say: string[] = [];
const seen = new Set<string>();
for (let n = 1; n <= TOTAL_LESSONS; n++) {
  const l = getLesson(n);
  if (!l) continue;
  for (const it of itemsOfLesson(l)) if (/[a-z]/i.test(it.text) && !/[～~〇―—/]/.test(it.text) && !seen.has(it.text)) { seen.add(it.text); say.push(it.text); }
}
const report = (name: string, bad: string[], total: number) => {
  console.log(`\n${bad.length === 0 ? "✔" : "✖"} ${name}: ${bad.length} / ${total}`);
  const step = Math.max(1, Math.floor(bad.length / SHOW));
  for (const b of bad.filter((_, i) => i % step === 0).slice(0, SHOW)) console.log(`   ${b}`);
};

// A ------------------------------------------------------------------------
const ONES = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const TENS = ["twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
const ORD = ["first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth", "tenth", "eleventh", "twelfth", "thirteenth", "fourteenth", "fifteenth", "sixteenth", "seventeenth", "eighteenth", "nineteenth", "twentieth"];
const suffix = (n: number) => (n % 100 >= 11 && n % 100 <= 13 ? "th" : ["th", "st", "nd", "rd"][n % 10] ?? "th");
function digits(s: string): string {
  let t = s.replace(new RegExp(`\\b(${TENS.join("|")})(?:[- ](${ONES.slice(1, 10).join("|")}))?\\b`, "gi"), (_m, a: string, b?: string) => String((TENS.indexOf(a.toLowerCase()) + 2) * 10 + (b ? ONES.indexOf(b.toLowerCase()) : 0)));
  t = t.replace(new RegExp(`\\b(${ONES.join("|")})\\b`, "gi"), (m) => String(ONES.indexOf(m.toLowerCase())));
  t = t.replace(/\b(\d{1,2}) hundred\b/gi, (_m, a) => `${a}00`).replace(/\b(\d{1,3}) thousand\b/gi, (_m, a) => `${a},000`);
  return t;
}
const FORMS: [string, (s: string) => string][] = [
  ["数字", digits],
  ["時刻", (s) => digits(s).replace(/\b(\d{1,2}) o['’]clock/gi, "$1:00").replace(/\b(\d{1,2}) (\d\d)\b/g, "$1:$2")],
  ["じゅんばんの 数", (s) => s.replace(new RegExp(`\\b(${ORD.join("|")})\\b`, "gi"), (m) => { const n = ORD.indexOf(m.toLowerCase()) + 1; return `${n}${suffix(n)}`; })],
  ["お金・%", (s) => digits(s).replace(/([\d,]+) dollars?\b/gi, "$$$1").replace(/([\d,]+) percent\b/gi, "$1%").replace(/([\d,]+) yen\b/gi, "¥$1")],
  ["計算", (s) => digits(s).replace(/ plus /gi, " + ").replace(/ minus /gi, " - ").replace(/ equals /gi, " = ").replace(/ times (?=\d)/gi, " * ")],
  ["ちぢめた 形", (s) => s.replace(/n['’]t\b/g, " not").replace(/\bca not\b/g, "cannot").replace(/\bwo not\b/g, "will not").replace(/['’]ll\b/g, " will").replace(/['’]re\b/g, " are").replace(/['’]ve\b/g, " have").replace(/\bI['’]m\b/g, "I am")],
  ["りゃくした 形", (s) => s.replace(/\bMr\./g, "mister").replace(/\bDr\./g, "doctor").replace(/\bP\.E\./g, "PE").replace(/\bT-shirt/g, "tshirt").replace(/-/g, " ").replace(/\bTV\b/g, "T.V.").replace(/\ba\.m\./g, "AM").replace(/\bp\.m\./g, "PM")],
];
for (const [name, f] of FORMS) {
  const changed = say.map((t) => [t, f(t)] as const).filter(([a, b]) => a !== b);
  report(`A ${name}`, changed.filter(([a, b]) => !matchOne(a, b).ok).map(([a, b]) => `${a} ← “${b}”`), changed.length);
}

// B ------------------------------------------------------------------------
const sentences = say.filter((t) => t.split(/\s+/).length >= 3);
const early = sentences.flatMap((t) => {
  const w = t.split(/\s+/);
  for (let k = 1; k < w.length; k++) if (matchOne(t, w.slice(0, k).join(" ")).ok) return [`${t} → “${w.slice(0, k).join(" ")}” で おわり（のこり ${w.length - k}語）`];
  return [];
});
report("B まえの きき方: さいごまで いう 前に おわる 文", early, sentences.length);
report("B いまの きき方: さいごの ことばの 前に すぐ おわる 文（complete）", sentences.flatMap((t) => {
  const w = t.split(/\s+/);
  for (let k = 1; k < w.length; k++) if (matchOne(t, w.slice(0, k).join(" ")).complete) return [`${t} → “${w.slice(0, k).join(" ")}”`];
  return [];
}), sentences.length);
report("B いまの きき方: ぜんぶ いっても「いえた」に ならない", say.filter((t) => !matchOne(t, t).complete), say.length);

// C ------------------------------------------------------------------------
/** ConversationStep の まえの きき方: とちゅうの 結果ごとに ok の 候補が あれば その しゅんかんに おくる */
let turns = 0;
const wrong: string[] = [];
const cut: string[] = [];
const wrongNow: string[] = [];
const ownBefore: string[] = [];
const ownNow: string[] = [];
let owns = 0;
for (let n = 1; n <= TOTAL_LESSONS; n++) {
  const conv = getLesson(n)?.conversation;
  const rp = conv ? rolePlayFromData(conv) : null;
  for (const st of rp?.steps ?? []) for (const opt of st.child) {
    turns++;
    const spoken = opt.replace(NAME_SLOT, "Ken").split(/\s+/);
    // いまの きき方（いい おわってから・heard.ts）
    const p = pickHeard(st.child, [spoken.join(" ").toLowerCase().replace(/[.,!?]/g, "")]);
    const want = opt.includes(NAME_SLOT) ? spoken.join(" ").toLowerCase().replace(/[.,!?]/g, "") : opt;
    if (!p.ok || p.heard !== want) wrongNow.push(`L${n} いった: ${opt} → 「${p.heard}」（${p.ok}）`);
    // 自分の こたえ: 4語 いじょうの 文の さいごの ことばだけ ちがう（I want to go to Australia. → … pineapple）
    if (!opt.includes(NAME_SLOT) && /^[A-Z][^.!?]*[a-z]{4,}[.!]$/.test(opt) && spoken.length >= 4 && !/(Haru|Riko|Kiko|Birimo|Emma|too|much|please|here|there|today|well|very)[.!]$/.test(opt)) {
      owns++;
      const own = [...spoken.slice(0, -1), "pineapple"].join(" ");
      const old = st.child.map((sug) => ({ sug, m: matchOne(sug.replace(NAME_SLOT, "").replace(/\s+([.!?,])/g, "$1"), own) })).filter((x) => x.m.ok).sort((a, b) => b.m.score - a.m.score)[0];
      if (old && !old.sug.includes(NAME_SLOT)) ownBefore.push(`L${n} いった: ${own} → 「${old.sug}」`);
      const now = pickHeard(st.child, [own]);
      if (now.heard !== own) ownNow.push(`L${n} いった: ${own} → 「${now.heard}」`);
    }
    for (let k = 1; k <= spoken.length; k++) {
      const heard = spoken.slice(0, k).join(" ");
      let best = { score: 0, sug: "" };
      for (const sug of st.child) {
        const m = matchOne(sug.replace(NAME_SLOT, "").replace(/\s+([.!?,])/g, "$1"), heard);
        if (m.ok && (!best.sug || m.score > best.score)) best = { score: m.score, sug };
      }
      if (!best.sug) continue;
      if (best.sug !== opt) wrong.push(`L${n} いった: ${opt} → “${heard}” で「${best.sug}」`);
      else if (opt.includes(NAME_SLOT) && !heard.includes("Ken")) cut.push(`L${n} ${opt} → “${heard}” で おわり（じぶんの こたえを いう 前）`);
      break;
    }
  }
}
report("C べつの 候補に される（まえの きき方）", wrong, turns);
report("C 〇〇 を いう 前に おわる（まえの きき方）", cut, turns);
report("C いった 候補に ならない（いまの きき方）", wrongNow, turns);
report("C 自分の こたえが 候補の 文に かわる（まえの きき方・いい おわった とき）", ownBefore, owns);
report("C 自分の こたえが 候補の 文に かわる（いまの きき方）", ownNow, owns);

// D ------------------------------------------------------------------------
const write = say.filter((t) => t.includes(" "));
const WRITE: [string, (s: string) => string][] = [
  ["ちぢめない（I'm → I am）", (s) => s.replace(/\b(I)['’]m\b/g, "$1 am").replace(/\b(It|That|What|Where|Who|He|She|it|that|he|she)['’]s (?=(?:a|an|the|my|your|not|in|on|at|your)\b)/g, "$1 is ").replace(/\b(do|does|did|is|are|was|were|have|has|could|should|would|must)n['’]t\b/gi, "$1 not").replace(/\b(You|We|They|you|we|they)['’]re\b/g, "$1 are").replace(/['’]ll\b/g, " will")],
  ["ちぢめる（I am → I'm）", (s) => s.replace(/\bI am (?=[a-z])/g, "I'm ").replace(/\b(do|does|did|is|are|was|were) not\b/g, "$1n't").replace(/\b(It|That|He|She) is (?=[a-z])/g, "$1's ")],
  ["コンマ なし", (s) => s.replace(/,/g, "")],
  ["! の かわりに .", (s) => s.replace(/!/g, ".")],
  [". の あとに スペース なし", (s) => s.replace(/([.!?]) (?=[A-Z])/g, "$1")],
  ["しるしの 前に スペース", (s) => s.replace(/([.!?])$/, " $1")],
];
for (const [name, f] of WRITE) {
  const changed = write.map((t) => [t, f(t)] as const).filter(([a, b]) => a !== b);
  report(`D ${name}（テスト）`, changed.filter(([a, b]) => gradeLocally(a, b, "school").verdict !== "PASS").map(([a, b]) => `${a} ← ${b} : ${gradeLocally(a, b, "school").feedbackJa}`), changed.length);
}

// E ------------------------------------------------------------------------
const other = say.map((t, i) => [t, say[(i + 997) % say.length]] as const);
report("E ちがう 文・ことばを「いえた」に する", other.filter(([a, b]) => matchOne(a, b).ok).map(([a, b]) => `${a} ← “${b}”`), other.length);
const SLIPS: [string, (s: string) => string][] = [["おわりの . なし", (s) => s.replace(/\.$/, "")], ["はじめが 小文字", (s) => s[0].toLowerCase() + s.slice(1)], ["つづりを 1もじ ぬく", (s) => s.replace(/([a-z]{2})[a-z]([a-z]{2})/, "$1$2")]];
for (const [name, f] of SLIPS) {
  const changed = write.filter((t) => !/^I\b/.test(t)).map((t) => [t, f(t)] as const).filter(([a, b]) => a !== b);
  report(`E テストで ${name} を ○ に する`, changed.filter(([a, b]) => gradeLocally(a, b, "school").verdict === "PASS").map(([a, b]) => `${a} ← ${b}`), changed.length);
}
