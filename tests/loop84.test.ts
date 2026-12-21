/**
 * 改善ループ 84: 月の レポート PDF が 1ページに 入らない とき、いちばん 大事な「おうちの方へ」の ことばと
 * ワークブックの 案内を だまって 省いて いた（ながい「忘れかけの ことば」＋ 6つの 予定で L334〜 など）。
 * いまは リストを 小さく・短く して 入れる。ほんとうの フォント（Noto Sans JP）の 幅で しらべる。
 */
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { PDFDocument } from "pdf-lib";
import fontkit from "@pdf-lib/fontkit";
import { layoutReport, layoutReportFitted, REPORT_FONT_FILE, type Canvas } from "@/lib/report/pdf";
import { buildMonthlyReport } from "@/lib/report/monthlyReport";
import { ALL_ITEMS, getLesson } from "@/lib/curriculum";
import { shortTopicJa } from "@/lib/report/weeklyDigest";

async function measure() {
  const doc = await PDFDocument.create();
  doc.registerFontkit(fontkit as never);
  const font = await doc.embedFont(readFileSync(REPORT_FONT_FILE), { subset: true });
  return (s: string, z: number) => font.widthOfTextAtSize(s, z);
}

function reportFrom(start: number, weakestItemIds: string[]) {
  const done = new Map<number, string>();
  for (let n = 1; n < start; n++) done.set(n, n >= start - 30 ? "2026-11-10" : "2026-10-10");
  const mastery = { scores: { SCHOOL_TEST: 30, PHONICS: 20, LISTENING: 50, SPEAKING: 10, VOCABULARY: 50, WRITING: 50 } as never, overall: 37, coverage: 5, weakestItemIds };
  const child = { id: "c", nickname: "あいうえおかきくけこさし", streakDays: 120, longestStreak: 365, lastStudyDate: "2026-11-30" };
  return buildMonthlyReport({ child, month: "2026-11", completedLessons: done, attempts: [], mastery, words: new Map(), now: new Date("2026-12-01T01:00:00Z") });
}

describe("月の レポート PDF が 1ページに 入る", () => {
  it("ながい 忘れかけの ことばでも「おうちの方へ」と ワークブックの 案内が のこる・右に はみ出さない", async () => {
    const width = await measure();
    // 6つの ことばが いちばん 幅を とる ように、これまでの ことばから ながい ものを えらぶ
    const items = ALL_ITEMS.filter((i) => i.kind !== "PHONICS").map((i) => ({ i, w: width(`${i.text}（${i.ja}）`, 9.5) })).sort((a, b) => b.w - a.w);
    for (const start of [334, 370, 590, 884, 920, 1066]) {
      const weak = items.filter((x) => x.i.lessonNo < start).slice(0, 6).map((x) => x.i.id);
      const recent = ALL_ITEMS.filter((i) => i.lessonNo < start && i.lessonNo >= start - 10 && i.kind !== "PHONICS").slice(-6).map((i) => i.id);
      for (const ids of [weak, recent]) {
        const r = reportFrom(start, ids);
        const drawn: { x: number; s: string; size: number }[] = [];
        const c: Canvas = { text: (x, _y, s, size) => drawn.push({ x, s, size }), rect: () => {}, width };
        const fitted = layoutReportFitted(c, r);
        expect(fitted.dropped, `L${start}`).toBe(false);
        const all = drawn.map((d) => d.s).join("");
        expect(all, `L${start}`).toContain(r.commentJa.slice(0, 8));
        expect(all, `L${start}`).toContain("1日1枚");
        expect(all).toContain(`Lesson ${r.nextTopics[0]!.lessonNo}〜`);
        for (const d of drawn) expect(d.x + width(d.s, d.size), d.s).toBeLessThanOrEqual(595.28 - 42 + 0.5);
      }
    }
  }, 60_000);

  it("ふつうの 月は まえと おなじ レイアウト（段 0）・まえの やりかたでは 省いて いた", async () => {
    const width = await measure();
    const dry: Canvas = { text: () => {}, rect: () => {}, width };
    expect(layoutReportFitted(dry, reportFrom(40, [])).level).toBe(0);
    const recent = ALL_ITEMS.filter((i) => i.lessonNo < 334 && i.lessonNo >= 324 && i.kind !== "PHONICS").slice(-6).map((i) => i.id);
    const now = reportFrom(334, recent);
    // 改善ループ 122: 予定の 見出しが みじかく なって、L334 は ふつうの 大きさで 入る ように なった
    expect(layoutReport(dry, now, 0).dropped).toBe(false);
    // 入らない ときに 小さく する しくみは、まえの 長い 見出しで たしかめる
    const r334 = { ...now, nextTopics: now.nextTopics.map((x) => ({ ...x, topicJa: shortTopicJa(getLesson(x.lessonNo)!.school.topic) })) };
    expect(layoutReport(dry, r334, 0).dropped).toBe(true);
    expect(layoutReportFitted(dry, r334)).toMatchObject({ dropped: false });
  }, 60_000);
});
