/**
 * 発音判定（アリーナの「はつおん」）。きくのは recognition.ts の listenForTarget、くらべるのは speechMatch.ts の matchSpeech
 * （レッスンの「いってみよう」と おなじ やさしさ）。ここは その 結果を 0〜1 の 点と ほしに する 純粋な 関数だけ。
 */
export interface PronunciationResult {
  transcript: string;
  confidence: number;
  score: number; // 0..1
  stars: 1 | 2 | 3;
  wordResults: { word: string; ok: boolean }[];
}

const words = (s: string) => s.toLowerCase().replace(/[^a-z' ]/g, " ").split(/\s+/).filter(Boolean);
const starsOf = (score: number): 1 | 2 | 3 => (score >= 0.85 ? 3 : score >= 0.6 ? 2 : 1);

/** 純粋関数: 認識結果からスコアを算出（単体テスト対象） */
export function scorePronunciation(target: string, transcript: string, confidence: number): PronunciationResult {
  const t = words(target);
  const heard = new Set(words(transcript));
  const wordResults = t.map((w) => ({ word: w, ok: heard.has(w) }));
  const match = t.length === 0 ? 0 : wordResults.filter((w) => w.ok).length / t.length;
  // 認識エンジンは子どもの声で confidence が低めに出やすいので下駄を履かせる
  const conf = Math.min(1, 0.4 + 0.6 * (confidence || 0.5));
  const score = Math.round(match * conf * 100) / 100;
  return { transcript, confidence, score, stars: starsOf(score), wordResults };
}

/** 改善ループ 3: matchSpeech の 結果 → 点。いえた（matched）なら 合格の 0.7 より 上、ちがえば 下（サーバーの 合格は 0.7 から） */
export function spokenResult(target: string, o: { matched: boolean; transcript: string; score: number }): PronunciationResult {
  const base = scorePronunciation(target, o.transcript, 1);
  const score = o.matched ? Math.min(1, Math.max(0.75, o.score)) : Math.min(0.6, o.score);
  return { ...base, score, stars: starsOf(score), wordResults: o.matched && o.score >= 0.95 ? base.wordResults.map((w) => ({ ...w, ok: true })) : base.wordResults };
}
