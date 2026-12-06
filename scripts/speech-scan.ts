/**
 * 改善ループ 2: 先生の 授業の「声に する 文」ぜんぶ（1,200 レッスン）で、読み上げが へんに なりそうな 形を かぞえる。
 *   npx tsx scripts/speech-scan.ts [--show 12] [--only caps,ipa]
 * もう 声の ファイルが ある 文（public/tts/manifest.json）の 数も 出す（読む 文字を かえると ファイルと 合わなく なる ため）。
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import { TOTAL_LESSONS, getLesson } from "../src/lib/curriculum";
import { pickConversationPartner } from "../src/lib/conversation/engine";
import { buildTeacherTimeline } from "../src/lib/teacher/timeline";
import { segmentTtsText, ttsHash } from "../src/lib/speech/ttsKey";
import { argOf } from "./lib/checkServer";

const SHOW = Number(argOf("show", "12"));
const ONLY = argOf("only")?.split(",");
const PATTERNS: Record<string, RegExp> = {
  ipa: /[æɑɒɔəɛɜɪʊʌθðʃʒŋˈːɡ]/,
  spelled: /\b[a-z](?:[ ,]+[a-z]\b){2,}/,
  hyphenSplit: /\b[a-z]{1,4}(?:-[a-z]{1,4}){2,}\b/i,
  letterHyphen: /\b[a-z]-[a-z]\b/i,
  caps: /\b(?!OK\b|TV\b|USB\b|AI\b|ABC\b|DVD\b|PE\b|USA\b|UK\b|UN\b|CD\b|PC\b|ID\b|AM\b|PM\b)[A-Z]{2,}\b/,
  choice: /\bChoice [A-D]\b/,
  ellipsis: /\.{2,}|…/,
  stretched: /([a-z])\1{2,}/i,
  slashLeft: /\w\/\w/,
  paren: /[()]/,
  quotes: /[“”"]/,
  jaInEn: /[぀-ヿ一-鿿]/,
  symbol: /[&%$°×÷]/,
};

const manifest = new Set((JSON.parse(readFileSync(path.join("public", "tts", "manifest.json"), "utf8")) as { hashes: string[] }).hashes);
const hit: Record<string, { n: number; voiced: number; ex: string[]; tokens: Map<string, number> }> = {};
let total = 0;
let voicedTotal = 0;
for (let n = 1; n <= TOTAL_LESSONS; n++) {
  const lesson = getLesson(n);
  if (!lesson) continue;
  for (const seg of buildTeacherTimeline(lesson, { partner: pickConversationPartner(lesson) }).segments) {
    const text = segmentTtsText(seg);
    if (!text) continue;
    total++;
    const voiced = manifest.has(ttsHash(text));
    if (voiced) voicedTotal++;
    for (const [k, re] of Object.entries(PATTERNS)) {
      if (ONLY && !ONLY.includes(k)) continue;
      const m = re.exec(text);
      if (!m) continue;
      const h = (hit[k] ??= { n: 0, voiced: 0, ex: [], tokens: new Map() });
      h.n++;
      if (voiced) h.voiced++;
      h.tokens.set(m[0], (h.tokens.get(m[0]) ?? 0) + 1);
      if (h.n % 7 === 1 && h.ex.length < SHOW) h.ex.push(`L${n}: ${text.slice(Math.max(0, m.index - 50), m.index + 70)}`);
    }
  }
}
console.log(`文 ${total}・声の ファイル あり ${voicedTotal}`);
for (const [k, h] of Object.entries(hit)) {
  console.log(`\n■ ${k}: ${h.n}（声 あり ${h.voiced}）`);
  console.log("  " + [...h.tokens].sort((a, b) => b[1] - a[1]).slice(0, 40).map(([t, c]) => `${t}×${c}`).join(" | "));
  for (const e of h.ex) console.log("  " + e);
}
