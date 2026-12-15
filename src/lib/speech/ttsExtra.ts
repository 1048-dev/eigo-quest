/**
 * 改善ループ 23: レッスンの そとで 読む 文の 声の 計画（scripts/tts-generate.ts と scripts/loop23-voicecover.ts だけが つかう。画面では よまない）。
 * まとめ（数の 読みかた など 授業に ない 文）・としょかん（おはなし・クイズ・チャンツ）・ちからだめし（きく・はなす）。
 * としょかんは その 本が ひらく レッスンに、ちからだめしは ステージの はじめの レッスンに 入れる（子どもが あう じゅんばんに つくる）。
 */
import { LESSONS } from "@/lib/curriculum";
import { buildRecapScript } from "@/lib/recap/script";
import { STORY_STAGES, loadChants, loadStoryStage } from "@/lib/library/catalog";
import { loadYearlyTest } from "@/lib/yearly/catalog";
import { choiceSpeech, yearlyItemLines } from "@/lib/yearly/audio";
import { YEARLY_STAGES } from "@/lib/yearly/spec";
import { STAGES } from "@/lib/curriculum/stages";
import { CURRICULUM_RULES } from "@/lib/domain/config";
import { speechSentences } from "./voice";
import type { ExtraTtsLine } from "./ttsPlan";

export async function extraTtsLines(): Promise<ExtraTtsLine[]> {
  const out: ExtraTtsLine[] = [];
  const at = (n: number) => Math.max(1, n);
  for (const l of LESSONS) {
    // まとめは 文ごと（speakSentences）。授業と おなじ 文は ttsPlan が のぞく
    for (const s of buildRecapScript(l).segments) if (s.en) for (const t of speechSentences(s.en, "en")) out.push({ text: t, lessonNo: l.lessonNo, kind: "recap" });
  }
  for (const st of STORY_STAGES) {
    for (const s of await loadStoryStage(st)) {
      const lines = [...s.lines.map((l) => l.en), ...s.questions.flatMap((q) => [q.q, ...q.choices])];
      for (const text of lines) out.push({ text, lessonNo: at(s.unlockLesson), kind: "library" });
    }
  }
  for (const c of await loadChants()) for (const l of c.lines) out.push({ text: l.en, lessonNo: at(c.unlockLesson), kind: "library" });
  for (const stage of YEARLY_STAGES) {
    const t = await loadYearlyTest(stage);
    if (!t) continue;
    const world = STAGES.find((s) => s.stage === stage)?.worlds[0] ?? 1;
    const lessonNo = (world - 1) * CURRICULUM_RULES.lessonsPerWorld + 1;
    for (const item of t.listening) for (const l of yearlyItemLines(item, stage)) out.push({ text: l.en, lessonNo, kind: "yearly" });
    // ステージ1 は 読む 問題の 選択肢も 🔊 で きける
    if (stage === 1) for (const item of t.reading) for (const c of item.choices) out.push({ text: choiceSpeech(item, c), lessonNo, kind: "yearly" });
    for (const p of t.speaking.prompts) out.push({ text: p.askEn, lessonNo, kind: "yearly" });
  }
  return out;
}
