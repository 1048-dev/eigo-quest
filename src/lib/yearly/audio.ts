/**
 * 改善ループ 23: ちからだめしで 読む 文（画面 ChoiceQuestion と 声の 計画 ttsExtra が おなじ ものを つかう）。
 */
import type { ChoiceItem } from "./types";

export interface YearlyLine {
  en: string;
  /** ブラウザの 声の 高さ（会話の A / B を かえる） */
  pitch: number;
  /** 読む まえ・あとの 間（ミリ秒） */
  before: number;
  after: number;
}

const NUM = ["1", "2", "3", "4"];

/** 聞く 問題の ▶ で 読む 文（会話 → しつもん → ステージ1〜2 の「つづきを えらぶ」は 選択肢も） */
export function yearlyItemLines(item: ChoiceItem, stage: number): YearlyLine[] {
  const out: YearlyLine[] = (item.audio ?? []).map((l) => ({ en: l.en, pitch: l.speaker === "B" ? 1.35 : l.speaker === "A" ? 0.9 : 1, before: 0, after: 350 }));
  if ((item.format === "dialog" || item.format === "passage") && item.prompt) out.push({ en: `Question. ${item.prompt}`, pitch: 1, before: 400, after: 0 });
  if (item.skill === "listening" && item.format === "response" && stage <= 2) {
    item.choices.forEach((c, i) => out.push({ en: `${NUM[i]}. ${c}`, pitch: 1, before: 300, after: 0 }));
  }
  return out;
}

/**
 * エマ先生の 声（mp3）で 読むか。1つでも mp3 が ない 文が あれば ぜんぶ ブラウザの 声（とちゅうで 声が かわらない）。
 * A / B の 会話は 声の 高さで ふたりを わけるので ブラウザの 声。ブラウザの 声が ない ときは 会話も エマ先生の 声。
 */
export function canUseRecorded(lines: readonly YearlyLine[], has: (en: string) => boolean, browserVoice: boolean): boolean {
  if (lines.length === 0 || !lines.every((l) => has(l.en))) return false;
  return !browserVoice || new Set(lines.map((l) => l.pitch)).size === 1;
}

/**
 * run19 P1: ステージ1 の 選択肢の 🔊 で 読む 英語。あなうめ（「I like ( ). They are sweet.」）は その 選択肢を 入れた 文を、
 * 会話（「A: How are you? B: ( )」）は A: B: を とって 読む。ほかは 選択肢 そのまま
 */
export function choiceSpeech(item: Pick<ChoiceItem, "prompt" | "skill">, choice: string): string {
  if (item.skill !== "reading" || !item.prompt || !/\(\s*\)/.test(item.prompt)) return choice;
  return item.prompt.replace(/\(\s*\)/, choice).replace(/\b[AB]:\s*/g, "").replace(/\s+/g, " ").trim();
}

/** はなす 問題: きこえた ことばを いまの こたえに つなぐ（長さは サーバーと おなじ 400字まで） */
export const joinSpoken = (before: string, text: string) => [before.trim(), text.trim()].filter(Boolean).join(" ").slice(0, 400);
