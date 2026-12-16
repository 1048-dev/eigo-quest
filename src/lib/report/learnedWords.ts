/**
 * 改善ループ 31（オーナーの 12/16 の きめごと）: おうちの方に 見せる いちばん 大きい 数「おぼえた たんご」。
 *
 *  おぼえた たんご = レッスンの 単語（WORD）の うち、クイズや テストで 1回でも 正解した もの（おなじ つづりは 1つ）。
 *   - へらない: あとで まちがえても・日が たっても・あたらしい 単語が ふえても、1回の 正解は きえない
 *   - 「いえたよ」の じこしんこく（speak_self）は かぞえない
 *   - おためしから ひきついだ 子は 1問ごとの きろくが ない ので、記憶（ItemMemory）に 正解が あれば その日づけで かぞえる
 *  いままでの「総合習得率」は いま 思い出せる 割合なので、まじめに つづけても さがる（35日で 66% → 37%）。小さい ことわりに した。
 *
 * 純粋関数（DB には さわらない。読むのは progressService の loadLearnedWords）。
 */
import { getItem } from "@/lib/curriculum";
import { localDate } from "@/lib/domain/dates";

/** 単語（小文字に そろえた つづり）→ はじめて 正解した 日 "YYYY-MM-DD" */
export type LearnedWords = ReadonlyMap<string, string>;

export interface LearnedWordRows {
  /** 項目ごとの はじめての 正解（じこしんこくを のぞく） */
  firstCorrect: readonly { itemId: string; at: Date }[];
  /** じこしんこくしか ない かも しれない 項目 */
  selfReported: ReadonlySet<string>;
  /** 記憶（1問ごとの きろくが ない、ひきついだ 項目の ため） */
  memories: readonly { itemId: string; reviewCount: number; lapses: number; lastReviewedAt: Date }[];
}

export function learnedWordsOf(rows: LearnedWordRows): LearnedWords {
  const out = new Map<string, string>();
  const add = (itemId: string, at: Date) => {
    const item = getItem(itemId);
    if (item?.kind !== "WORD") return;
    const word = item.text.trim().toLowerCase();
    const day = localDate(at);
    const had = out.get(word);
    if (!had || day < had) out.set(word, day);
  };
  const seen = new Set<string>();
  for (const r of rows.firstCorrect) { seen.add(r.itemId); add(r.itemId, r.at); }
  for (const m of rows.memories) {
    if (seen.has(m.itemId) || rows.selfReported.has(m.itemId) || m.reviewCount <= m.lapses) continue;
    add(m.itemId, m.lastReviewedAt);
  }
  return out;
}

/** from 〜 to（どちらも ふくむ "YYYY-MM-DD"）に はじめて 正解した 単語の 数 */
export function learnedBetween(words: LearnedWords, from: string, to: string): number {
  let n = 0;
  for (const d of words.values()) if (d >= from && d <= to) n++;
  return n;
}

/** 日ごとの 合計（へらない 線）。さいしょの 日の まえの 日（0 こ）から 今日まで・さいきんの days 日ぶん */
export function learnedHistory(words: LearnedWords, today: string, days = 60): { date: string; total: number }[] {
  const byDay = [...words.values()].filter((d) => d <= today).sort();
  if (byDay.length === 0) return [];
  const shift = (d: string, n: number) => new Date(Date.parse(`${d}T00:00:00Z`) + n * 86_400_000).toISOString().slice(0, 10);
  const oldest = shift(today, -(days - 1));
  const before = shift(byDay[0]!, -1);
  const out: { date: string; total: number }[] = [];
  let i = 0;
  for (let d = before > oldest ? before : oldest; d <= today; d = shift(d, 1)) {
    while (i < byDay.length && byDay[i]! <= d) i++;
    out.push({ date: d, total: i });
  }
  return out;
}
