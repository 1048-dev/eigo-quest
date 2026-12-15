/**
 * 改善ループ 23: レッスンの そとで 読む 文（まとめ・としょかん・シールちょう・テスト・ちからだめし）の うち、
 * エマ先生の mp3 が ある もの・ない もの（ブラウザの 機械の 声に なる もの）を かぞえる。つくらない・かぞえるだけ。
 *
 *   npx tsx scripts/loop23-voicecover.ts
 */
import { readFileSync } from "node:fs";
import { LESSONS } from "@/lib/curriculum";
import { buildRecapScript } from "@/lib/recap/script";
import { LIBRARY_INDEX, STORY_STAGES, loadChants, loadStoryStage } from "@/lib/library/catalog";
import { loadYearlyTest } from "@/lib/yearly/catalog";
import { parseTtsIndex, ttsIndexId } from "@/lib/speech/ttsConfig";
import { speakTtsText, ttsHash } from "@/lib/speech/ttsKey";
import { speechSentences } from "@/lib/speech/voice";
import { yearlyItemLines } from "@/lib/yearly/audio";

const index = parseTtsIndex(readFileSync("public/tts/index.txt", "utf8"));
const has = (t: string) => index.has(ttsIndexId(ttsHash(speakTtsText(t, "en"))));

function report(name: string, texts: string[]) {
  const all = [...new Set(texts.filter((t) => /[A-Za-z0-9]/.test(t)))];
  const none = all.filter((t) => !has(t));
  const bySentence = none.filter((t) => { const p = speechSentences(t, "en"); return p.length > 1 && p.every(has); });
  const need = new Map<string, string>();
  for (const t of none) for (const p of speechSentences(t, "en")) if (!has(p)) need.set(ttsHash(speakTtsText(p, "en")), p);
  const chars = [...need.values()].reduce((a, t) => a + [...speakTtsText(t, "en")].length, 0);
  console.log(`${name}: ${all.length} 文・mp3 ある ${all.length - none.length}・文ごとなら ある ${bySentence.length}・ない ${none.length - bySentence.length}（つくるなら ${need.size} 文・${chars} 文字）`);
  if (none.length) console.log(`    れい: ${none.slice(0, 5).join(" / ")}`);
}

async function main() {
  const upto = (n: number) => LESSONS.filter((l) => l.lessonNo <= n);
  report("まとめ L1〜L30", upto(30).flatMap((l) => buildRecapScript(l).segments.flatMap((s) => (s.en ? [s.en] : []))));
  report("まとめ L1〜L1098", upto(1098).flatMap((l) => buildRecapScript(l).segments.flatMap((s) => (s.en ? [s.en] : []))));
  for (const st of STORY_STAGES) {
    const stories = await loadStoryStage(st);
    report(`おはなし ステージ ${st} の 文`, stories.flatMap((s) => s.lines.map((l) => l.en)));
    report(`おはなし ステージ ${st} の クイズ`, stories.flatMap((s) => s.questions.flatMap((q) => [q.q, ...q.choices])));
    if (st === 1) {
      const early = stories.filter((s) => s.unlockLesson <= 30);
      report(`  うち L30 までに ひらく ${early.length} さつ（文 ＋ クイズ）`, early.flatMap((s) => [...s.lines.map((l) => l.en), ...s.questions.flatMap((q) => [q.q, ...q.choices])]));
    }
  }
  const chants = await loadChants();
  report(`チャンツ ${LIBRARY_INDEX.chants.length}`, chants.flatMap((c) => c.lines.map((l) => l.en)));
  for (let st = 1; st <= 5; st++) {
    const t = await loadYearlyTest(st);
    if (!t) continue;
    report(`ちからだめし ステージ ${st}`, [
      ...t.listening.flatMap((i) => yearlyItemLines(i, st).map((l) => l.en)),
      ...t.speaking.prompts.map((p) => p.askEn),
    ]);
  }
}
main().catch((e) => { console.error(e); process.exit(1); });
