/**
 * 改善ループ 272: 「」の 中の「」を『』に する（「Say mmm!」は「「んー！」って いって。」→「…」は「『んー！』って いって。」）。
 * 生成クイズの 問い・解説で「」が かさなって よみにくかった（ループ 271 で 47 問）。
 * かっこの かずが あわない 文は そのまま かえす。1 かいめの 中は『』、その 中は また「」（3 だん め）。
 * サーバー がわ（questions.ts・passage.ts）だけで つかう → /lesson の はじめの JS（230 kB）は ふえない。
 */
export function nestQuotesJa(text: string): string {
  if (!/「[^」]*「/.test(text)) return text;
  let depth = 0;
  let out = "";
  for (const c of text) {
    if (c === "「") out += depth++ % 2 ? "『" : "「";
    else if (c === "」") {
      if (depth === 0) return text;
      out += --depth % 2 ? "』" : "」";
    } else out += c;
  }
  return depth === 0 ? out : text;
}

/** 問い・解説（と 画面の 文字）だけ。こたえ・選択肢・声の 文は かえない（さいてんと 声の ファイルは そのまま） */
export function nestQuotesQ<T extends { promptJa: string; explanationJa: string; display?: string }>(q: T): T {
  const p = nestQuotesJa(q.promptJa);
  const e = nestQuotesJa(q.explanationJa);
  const d = q.display === undefined ? undefined : nestQuotesJa(q.display);
  if (p === q.promptJa && e === q.explanationJa && d === q.display) return q;
  return { ...q, promptJa: p, explanationJa: e, ...(d === undefined ? {} : { display: d }) };
}
