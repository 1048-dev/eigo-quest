import { useCallback, useRef } from "react";

/** QuestionView（テスト）と おなじ 2どおしの まど */
export const DOUBLE_TAP_MS = 350;

/**
 * 改善ループ 130: 「つぎへ」「できた！」を すばやく 2かい おすと、おなじ 場所に 出た つぎの ボタンも おされて
 * カード・めいれいが 1つ とばされた（声も ながれない）。さいごに おしてから DOUBLE_TAP_MS は つぎの タップを むしする。
 */
export function useTapGuard(now: () => number = Date.now): (fn: () => void) => void {
  const last = useRef(-Infinity);
  return useCallback((fn: () => void) => {
    const t = now();
    if (t - last.current < DOUBLE_TAP_MS) return;
    last.current = t;
    fn();
  }, [now]);
}
