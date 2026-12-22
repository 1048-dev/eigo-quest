/**
 * run15 B: 「いってみよう」の ながれ（純粋な 状態機械。ブラウザに 依存しない）。
 *
 *   ready → listening →（いえた）praise → done
 *                     →（ちがう / きこえない）retry →（エマ先生が もういちど お手本）listening …
 *                     → 3 回 だめ → gaveUp（「つぎへ」ボタン。おすまで まつ）
 *   マイクが ない・ゆるされない → manual（「いえたよ！」ボタン。おすまで まつ）
 *
 * きまり: 時間の イベントは ない。done に なるのは「いえた（ほめた あと）」「いえたよ！」「つぎへ」だけ。
 * つまり だまって いても、ぜったいに かってに つぎへ すすまない（tests/speak-check.test.ts）。
 */
import type { AnswerLog } from "@/lib/services/progressService";

export const MAX_SPEAK_TRIES = 3;

/** いえた ときの ほめことば（run15 D: 前もって 音声も つくる） */
export const PRAISE_EN = ["Great job!", "Good job!", "Nice!", "Wonderful!", "Perfect!"] as const;

export type SpeakPhase = "ready" | "listening" | "praise" | "retry" | "gaveUp" | "manual" | "done";

export interface SpeakState {
  phase: SpeakPhase;
  /** マイクで ためした 回数 */
  tries: number;
  /** done の とき: true = いえた（マイク / いえたよ！）、false = 3 回 だめで「つぎへ」 */
  success: boolean | null;
  mode: "mic" | "self" | "skip" | null;
  /** さいごに きこえた 文 */
  heard: string;
  /** loop145: いちどでも なにか きこえた か（heard は さいごの 1回 だけ なので、ちがう ことば → だまる 2回 でも のこす） */
  heardAny?: boolean;
  /** いちばん よかった 近さ（0〜1） */
  score: number;
  /** manual に なった わけ */
  micIssue: "denied" | "unavailable" | null;
}

export type SpeakEvent =
  | { type: "listen" }
  | { type: "heard"; matched: boolean; transcript: string; score: number }
  | { type: "silence" }
  | { type: "denied" }
  | { type: "unavailable" }
  | { type: "praised" }
  | { type: "selfDone" }
  | { type: "next" };

export const initialSpeakState = (micAvailable = true): SpeakState => ({
  phase: micAvailable ? "ready" : "manual", tries: 0, success: null, mode: null, heard: "", score: 0, micIssue: micAvailable ? null : "unavailable",
});

const failed = (s: SpeakState, heard: string, score: number): SpeakState => {
  const tries = s.tries + 1;
  return { ...s, tries, heard, heardAny: !!s.heardAny || !!heard.trim(), score: Math.max(s.score, score), phase: tries >= MAX_SPEAK_TRIES ? "gaveUp" : "retry" };
};

export function speakReducer(s: SpeakState, e: SpeakEvent): SpeakState {
  if (s.phase === "done") return s;
  switch (e.type) {
    case "listen":
      // retry（お手本の あと）・gaveUp（「もういちど」）・ready・manual（「マイクを もういちど」）から きく
      return s.phase === "ready" || s.phase === "retry" || s.phase === "gaveUp" || s.phase === "manual" ? { ...s, phase: "listening" } : s;
    case "heard":
      if (s.phase !== "listening") return s;
      if (e.matched) return { ...s, tries: s.tries + 1, heard: e.transcript, score: Math.max(s.score, e.score), phase: "praise", success: true, mode: "mic" };
      return failed(s, e.transcript, e.score);
    case "silence":
      return s.phase === "listening" ? failed(s, "", 0) : s;
    case "denied":
    case "unavailable":
      return s.phase === "praise" ? s : { ...s, phase: "manual", micIssue: e.type };
    case "praised":
      return s.phase === "praise" ? { ...s, phase: "done" } : s;
    case "selfDone":
      return s.phase === "manual" ? { ...s, phase: "done", success: true, mode: "self" } : s;
    case "next":
      // 「つぎへ」は 3 回 ためした あと だけ
      return s.phase === "gaveUp" ? { ...s, phase: "done", success: false, mode: "skip" } : s;
    default:
      return s;
  }
}

/** 習熟度の きろく用の 点（1 回目で いえた 1.0 → 2 回目 0.75 → 3 回目 0.5。いえたよ！ 0.6。だめ 0） */
export function speakScore(s: Pick<SpeakState, "success" | "mode" | "tries">): number {
  if (!s.success) return 0;
  if (s.mode === "self") return 0.6;
  return Math.max(0.5, 1 - 0.25 * Math.max(0, s.tries - 1));
}

/**
 * おわった 結果 → 解答ログ（ためした 回数・きこえた 文は answer に のこす）。
 * loop144: 3回 なにも きこえずに「つぎへ」（マイクが ひろわない・iPhone の no-speech）は null（まちがいに しない。
 * 子は なにも まちがえて いない のに ことばが「わすれた」に もどり、保護者の「はなす 力」が 下がって いた）
 */
export function speakLog(itemId: string, s: SpeakState): AnswerLog | null {
  // loop145: ちがう ことばが 1回でも きこえて いたら（さいごが だまって いても）まちがいの ログ
  if (s.mode === "skip" && !s.heard && !s.heardAny && s.score === 0) return null;
  return {
    itemId,
    skill: "SPEAKING",
    questionType: s.mode === "self" ? "speak_self" : "speak_check",
    correct: !!s.success,
    score: speakScore(s),
    answer: `tries=${s.tries}${s.mode ? ` mode=${s.mode}` : ""}${s.heard ? ` heard=${s.heard}` : ""}`.slice(0, 200),
  };
}
