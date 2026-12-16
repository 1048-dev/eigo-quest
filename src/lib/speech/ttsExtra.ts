/**
 * 改善ループ 23: レッスンの そとで 読む 文の 声の 計画（scripts/tts-generate.ts と scripts/loop23-voicecover.ts だけが つかう。画面では よまない）。
 * まとめ（数の 読みかた など 授業に ない 文）・としょかん（おはなし・クイズ・チャンツ）・ちからだめし（きく・はなす）。
 * としょかんは その 本が ひらく レッスンに、ちからだめしは ステージの はじめの レッスンに 入れる（子どもが あう じゅんばんに つくる）。
 */
import { LESSONS, itemsOfLesson } from "@/lib/curriculum";
import { makeQuestion, seededRng } from "@/lib/curriculum/questions";
import { focusExampleWord, spokenPhonicsWord } from "@/lib/curriculum/phonicsButtons";
import { buildRecapScript } from "@/lib/recap/script";
import { STORY_STAGES, loadChants, loadStoryStage, loadTalkThemes } from "@/lib/library/catalog";
import { themeConversation } from "@/lib/library/talk";
import { conversationTtsLines } from "@/lib/conversation/engine";
import { loadYearlyTest } from "@/lib/yearly/catalog";
import { choiceSpeech, yearlyItemLines } from "@/lib/yearly/audio";
import { YEARLY_STAGES } from "@/lib/yearly/spec";
import { STAGES } from "@/lib/curriculum/stages";
import { itemSpeech } from "@/lib/teacher/listenFirst";
import { CURRICULUM_RULES, LIBRARY_RULES } from "@/lib/domain/config";
import { MONSTERS } from "@/lib/game/monsters";
import type { ExtraTtsLine } from "./ttsPlan";

export async function extraTtsLines(): Promise<ExtraTtsLine[]> {
  const out: ExtraTtsLine[] = [];
  const at = (n: number) => Math.max(1, n);
  for (const l of LESSONS) {
    // まとめは 文ごと（speakSentences）。授業と おなじ 文は ttsPlan が のぞく
    for (const s of buildRecapScript(l).segments) if (s.en) out.push({ text: s.en, lessonNo: l.lessonNo, kind: "recap", sentences: true });
  }
  // 改善ループ 30: フォニックスの ボタン・問題で よむ 文の うち、ことばカードに ない もの（1600 → sixteen hundred、Flight 205 → Flight two oh five.）
  for (const l of LESSONS) {
    const { focus, words } = l.phonics;
    const asked = itemsOfLesson(l).filter((i) => i.kind === "PHONICS").map((i) => makeQuestion(i, "phonics_sound", [], seededRng(1), 0).audioText ?? "");
    for (const text of new Set([...asked, ...words.map((w) => spokenPhonicsWord(w, focus, words)), ...focus.map((f) => focusExampleWord(f, words))])) {
      if (text) out.push({ text: itemSpeech(text), lessonNo: l.lessonNo, kind: "recap" });
    }
  }
  // 改善ループ 29: 「おわりの ことばは どれ？」の 選択肢の うち、ことばカードに ない もの（sun・set、back・pack）
  out.push({ text: "set", lessonNo: 116, kind: "recap" }, { text: "pack", lessonNo: 117, kind: "recap" });
  for (const st of STORY_STAGES) {
    for (const s of await loadStoryStage(st)) {
      const lines = [...s.lines.map((l) => l.en), ...s.questions.flatMap((q) => [q.q, ...q.choices])];
      for (const text of lines) out.push({ text, lessonNo: at(s.unlockLesson), kind: "library" });
    }
  }
  for (const c of await loadChants()) for (const l of c.lines) out.push({ text: l.en, lessonNo: at(c.unlockLesson), kind: "library" });
  // 改善ループ 32: フリートーク（L90 から）の あいての 文が 計画に なかった
  for (const t of await loadTalkThemes()) {
    for (const text of conversationTtsLines(themeConversation(t), t.character, 1)) out.push({ text, lessonNo: at(Math.max(t.unlockLesson, LIBRARY_RULES.freeTalkUnlockLesson)), kind: "library", sentences: true });
  }
  // 改善ループ 32: モンスターの カードの「おぼえる えいたんご」
  for (const w of new Set(MONSTERS.flatMap((m) => m.words.map((x) => x.en)))) out.push({ text: itemSpeech(w), lessonNo: 1, kind: "library" });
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
