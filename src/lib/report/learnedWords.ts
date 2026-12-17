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
  /** 改善ループ 47: selfReported の 項目の、この子 じしんの こたえ ぜんぶ（unclearItemIds で えらんだ 項目だけで よい） */
  ownResponses?: readonly { itemId: string; correct: boolean; createdAt: Date }[];
  /** 改善ループ 59: クリアした レッスン → その日（ひきついだ 子だけ）。ひきついだ 単語は ならった レッスンの 日に かぞえる */
  lessonDays?: ReadonlyMap<number, string>;
}

/** じこしんこくが あって 正解の きろくが ない のに、記憶には 正解が ある 項目（ひきついだ 単語 かも しれない） */
export function unclearItemIds(rows: Pick<LearnedWordRows, "firstCorrect" | "selfReported" | "memories">): string[] {
  const seen = new Set(rows.firstCorrect.map((r) => r.itemId));
  return rows.memories.filter((m) => rows.selfReported.has(m.itemId) && !seen.has(m.itemId) && m.reviewCount > m.lapses).map((m) => m.itemId);
}

/** 改善ループ 59: この子が はじめて 正解した 日より まえに クリアした レッスンの 項目（おためしで もう 正解して いた かも しれない） */
export function earlierLessonItemIds(rows: Pick<LearnedWordRows, "firstCorrect" | "memories" | "lessonDays">): string[] {
  const first = new Map(rows.firstCorrect.map((r) => [r.itemId, localDate(r.at)]));
  return rows.memories.flatMap((m) => {
    const own = first.get(m.itemId);
    const lesson = rows.lessonDays?.get(getItem(m.itemId)?.lessonNo ?? 0);
    return own && lesson && lesson < own ? [m.itemId] : [];
  });
}

/**
 * 改善ループ 47: ひきついだ 単語で「いえたよ」を 1回 おすと、「おぼえた たんご」から きえて いた（数が へる）。
 * 記憶は 1回の おくりもの（おなじ createdAt）ごとに 1つ すすみ、ぜんぶ 正解の ときだけ 正解に なる。
 * 記憶の 正解が この子 じしんの こたえの ぶんより 多ければ、のこりは おためしで 正解した ぶん。
 * かえすのは 項目 → この子が さいしょに こたえた 日（ひきついだ 日は のこって いないので、うごかない 日づけを つかう）
 */
function carriedCorrect(rows: LearnedWordRows): Map<string, Date> {
  const byItem = new Map<string, Map<number, boolean>>();
  for (const r of rows.ownResponses ?? []) {
    const times = byItem.get(r.itemId) ?? new Map<number, boolean>();
    const t = r.createdAt.getTime();
    times.set(t, (times.get(t) ?? true) && r.correct);
    byItem.set(r.itemId, times);
  }
  const out = new Map<string, Date>();
  for (const m of rows.memories) {
    const times = byItem.get(m.itemId);
    if (!times) continue;
    const own = [...times.values()].filter(Boolean).length;
    if (m.reviewCount - m.lapses > own) out.set(m.itemId, new Date(Math.min(...times.keys())));
  }
  return out;
}

export function learnedWordsOf(rows: LearnedWordRows): LearnedWords {
  const out = new Map<string, string>();
  // 改善ループ 59: ひきついだ 単語は ならった レッスンの 日（おためしの 日）。まえは ひきついだ あとに また 正解すると、その日の「あたらしい たんご」に もう 1回 はいった
  const add = (itemId: string, at: Date, carriedOver = false) => {
    const item = getItem(itemId);
    if (item?.kind !== "WORD") return;
    const word = item.text.trim().toLowerCase();
    const answered = localDate(at);
    const lesson = carriedOver ? rows.lessonDays?.get(item.lessonNo) : undefined;
    const day = lesson && lesson < answered ? lesson : answered;
    const had = out.get(word);
    if (!had || day < had) out.set(word, day);
  };
  const seen = new Set<string>();
  const carried = carriedCorrect(rows);
  for (const r of rows.firstCorrect) { seen.add(r.itemId); add(r.itemId, r.at, carried.has(r.itemId)); }
  for (const m of rows.memories) {
    if (seen.has(m.itemId) || m.reviewCount <= m.lapses) continue;
    const at = rows.selfReported.has(m.itemId) ? carried.get(m.itemId) : m.lastReviewedAt;
    if (at) add(m.itemId, at, true);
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
