/**
 * 改善ループ 57
 *  - おうちの方の「伸ばしたい力」と 月の レポートの「にがて」: ほんとうに まちがえた 力だけ。
 *    まえは ぜんぶ 正解した 子にも「フォニックスが にがて」と いった（問題に 出ない 項目を 0 と かぞえ、日が たつと さがる ため）
 *  - 6つの力の 数字に、低めに 出る わけを そえる
 *  - ステータス: すすんだ 数の 単位は「レッスン」（「ステージ」は 1〜5 の 大きな くぎり）
 */
import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { StatusBoard } from "@/components/game/StatusBoard";
import { itemsInRange } from "@/lib/curriculum";
import { computeMastery, SKILL_LABELS_JA, weakSkillsOf } from "@/lib/domain/mastery";
import { updateMemory } from "@/lib/domain/memory";
import { SKILLS, type MemoryState } from "@/lib/domain/types";
import { buildMonthlyReport } from "@/lib/report/monthlyReport";
import { basicReportPdf } from "@/lib/report/pdf";

const now = new Date("2026-12-31T09:00:00Z");
const items = itemsInRange(1, 30);

/** L1〜30 を 1日 1つ。4つに 1つは 1回も きかれない。answer は 項目ごとの こたえ（正解か・点） */
function month(answer: (i: (typeof items)[number]) => { ok: boolean; score?: number }) {
  const memories = new Map<string, MemoryState>();
  items.forEach((i, n) => {
    if (n % 4 === 0) return;
    const day = new Date(now.getTime() - (30 - i.lessonNo) * 86_400_000);
    const a = answer(i);
    for (const at of [day, new Date(day.getTime() + 60_000)]) memories.set(i.id, updateMemory(memories.get(i.id), i.id, a.ok, at, a.score));
  });
  return computeMastery({ introducedItems: items, totalItemCount: 9000, memories, recentResponses: [], now });
}
const report = (m: ReturnType<typeof month>) => buildMonthlyReport({
  child: { id: "c", nickname: "はる", streakDays: 30, longestStreak: 30, lastStudyDate: "2026-12-31" },
  month: "2026-12",
  completedLessons: new Map(Array.from({ length: 30 }, (_, i) => [i + 1, `2026-12-${String(i + 1).padStart(2, "0")}`])),
  attempts: [],
  mastery: m,
  // 改善ループ 129: おぼえた たんごが 0こ だと 思い出せる 割合の ことわりは 出ない（ほんとうの 子は こたえて いれば 1こ いじょう）
  words: new Map([["apple", "2026-12-01"]]),
  now,
});
/** かんたんな PDF の 文字（16進の UTF-16BE）を もどす */
const textOf = (pdf: Buffer) => [...pdf.toString("latin1").matchAll(/<([0-9a-f]+)> Tj/g)]
  .map((m) => (m[1]!.match(/.{4}/g) ?? []).map((h) => String.fromCharCode(parseInt(h, 16))).join("")).join("");

describe("にがて（おうちの方）", () => {
  it("30日 ぜんぶ 正解 → にがては なし。レポートも「伸びしろ」と いわない", () => {
    const m = month(() => ({ ok: true }));
    expect(Math.min(...SKILLS.map((s) => m.scores[s]))).toBeLessThan(60); // 数字は ひくく 出る（いままでの まま）
    expect(weakSkillsOf(m)).toEqual([]);
    const r = report(m);
    expect(r.weakSkills).toEqual([]);
    expect(r.commentJa).toContain("すばらしい");
    expect(r.commentJa).not.toContain("伸びしろ");
  });

  it("マイクを つかわず「いえたよ！」（0.6点）だけの 子も、まちがいには しない", () => {
    expect(weakSkillsOf(month(() => ({ ok: true, score: 0.6 })))).toEqual([]);
  });

  it("フォニックスを よく まちがえる 子 → フォニックスが 1ばん", () => {
    const m = month((i) => ({ ok: !i.skills.includes("PHONICS") || i.lessonNo % 2 === 0 }));
    expect(weakSkillsOf(m)[0]).toBe("PHONICS");
    expect(report(m).commentJa).toContain(SKILL_LABELS_JA.PHONICS);
  });

  it("6つの力の 数字の 下に、低めに 出る わけ", () => {
    expect(textOf(basicReportPdf(report(month(() => ({ ok: true })))))).toContain("全問正解でも低めに出ます");
  });
});

describe("ステータス", () => {
  it("すすんだ 数は「7 / 1200 レッスン」", () => {
    const html = renderToStaticMarkup(<StatusBoard playerName="はる" coins={0} streakDays={1} lessonsCleared={7} totalLessons={1200} line={{ mood: "happy", text: "やあ" }} />);
    expect(html).toContain("7 / 1200 レッスン");
    expect(html).not.toContain("1200 ステージ");
  });
});
