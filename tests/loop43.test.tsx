/**
 * 改善ループ 43: 電波が ない ときの ログインした 子（ちからだめし・おはなし・かなモード）と、あとで ひらいた 学習レポート。
 */
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterAll, beforeEach, describe, expect, it, vi } from "vitest";
import { FakeDb } from "./helpers/fakePrisma";
import { joinSpoken } from "@/lib/yearly/audio";
import type { MonthlyReport } from "@/lib/report/monthlyReport";

const db = new FakeDb();
vi.mock("@/lib/db", () => ({ prisma: db.client(), isDbUp: async () => true, markDbDown: () => {} }));
const S = await import("@/lib/services/monthlyDeliveryService");

const day = (n: number, month = "2026-12") => `${month}-${String(n).padStart(2, "0")}`;

describe("学習レポートの PDF を あとで ひらく", () => {
  const outbox = mkdtempSync(path.join(tmpdir(), "eq-outbox43-"));
  afterAll(() => rmSync(outbox, { recursive: true, force: true }));
  const SENT = new Date("2026-12-18T03:00:00Z");
  const clear = (lessonNo: number, on: string) => db.table("lessonProgress").push({ id: `lp${lessonNo}`, userId: "u1", lessonNo, status: "COMPLETED", completedOn: on, completedAt: new Date(`${on}T01:00:00Z`) });

  beforeEach(() => {
    db.reset();
    db.table("parent").push({ id: "p1", settings: {}, lineUserId: "U1", lineMonthlyEnabled: true });
    db.table("user").push({ id: "u1", nickname: "ハナ", friendCode: "F1", isTrial: false, parentId: "p1", coins: 0, streakDays: 18, longestStreak: 18, lastStudyDate: day(18), createdAt: new Date("2026-11-30T00:00:00Z") });
    for (let n = 1; n <= 18; n++) clear(n, day(n));
  });

  it("送った あとに すすんでも、送った ときの 数・ワークブックの 番号の まま（まえは ページと PDF が ちがった）", async () => {
    const sent = await S.deliverToParent("p1", { month: "2026-12", trigger: "MANUAL", now: SENT, dryRun: true, deps: { env: { LINE_OUTBOX_DIR: outbox }, renderReport: async () => { throw new Error("書かない"); } } });
    const token = sent.children[0]!.url.split("/d/")[1]!;
    // 10日 すすんだ（L21 から ワークブックは No.2）
    for (let n = 19; n <= 28; n++) clear(n, day(n));
    Object.assign(db.table("user")[0]!, { streakDays: 28, longestStreak: 28, lastStudyDate: day(28) });

    const view = (await S.findDeliveryByToken(token, SENT))!;
    const seen: MonthlyReport[] = [];
    await S.renderDeliveryReport(view, { renderReport: async (r) => { seen.push(r); return { bytes: new Uint8Array([1]), engine: "basic" } as never; } });
    const r = seen[0]!;
    expect(r).toMatchObject({ lessonsDone: 18, lessonsThisMonth: 18, studyDaysThisMonth: 18, streakDays: 18, longestStreak: 18, pack: 1, nextLessonNo: 19, generatedOn: day(18) });
    for (const [k, v] of Object.entries(view.summary!)) expect([k, r[k as keyof MonthlyReport]]).toEqual([k, v]);
  });
});

describe("ちからだめしの「はなす」", () => {
  it("きこえた ことばを いまの こたえに つなぐ（400字まで・サーバーと おなじ）", () => {
    expect(joinSpoken("", "I like dogs")).toBe("I like dogs");
    expect(joinSpoken(" I like dogs. ", "They are cute")).toBe("I like dogs. They are cute");
    expect(joinSpoken("a".repeat(390), "b".repeat(50))).toHaveLength(400);
  });
});

describe("電波が ない とき、ログインした 子に「はじめから」の 画面を 見せない", () => {
  // ブラウザでの 確認は scripts/loop26-signal.ts（pagesAway）。ここでは 新しい 画面を 足した ときの わすれものを さがす
  it.each([
    "src/app/yearly/page.tsx", "src/app/library/page.tsx", "src/app/library/story/[id]/page.tsx", "src/app/library/chant/[id]/page.tsx",
    "src/app/library/talk/[id]/page.tsx", "src/app/arena/page.tsx", "src/app/stickers/page.tsx",
  ])("%s", (file) => {
    expect(readFileSync(file, "utf8")).toMatch(/if \((state\.)?offline && hasAccountMark\(\)\) return <AwayCard testId="page-away"/);
  });
});
