/**
 * 改善ループ 152:
 *  1. sittingDay: レッスン → ミニテスト（きのう）→ 1時間 いないの ボステストも きのう（テストの こたえは attemptId つき）
 *  2. fillStreakGap: あいだの 日の 7日 ボーナスも
 *  3. countedDay: 2日 まえの 台帳（26時間 しんじる retry）
 *  4. としょかんの フリートークでも かなモードの 子は タイプさせない
 *  5. 名前を なおす だけ なら 学年を おくらない
 *  6. 学年の えらびかたの 1行（4月に 自動で 上がる）
 *  7. 暗証番号を かえたら ほかの 端末は もう いちど
 *  8. としょかんの 0もん せいかい → ⭐ なし・おすすめに のこる
 *  9. レッスンの おわりの シールの やくも gradeJa
 * 10. ニックネームの 文字数は 見える 文字
 */
import { beforeEach, describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import { FakeDb } from "./helpers/fakePrisma";

const db = new FakeDb();
vi.mock("@/lib/db", () => ({ prisma: db.client(), isDbUp: async () => true, markDbDown: () => {} }));

const { fillStreakGap, countedDay, sittingDay } = await import("@/lib/services/progressService");
const { changeParentPin, resetParentPin } = await import("@/lib/services/parentService");
const { rewardForStreak } = await import("@/lib/domain/coins");
const { gradeChangeToSend, gradeHintJa } = await import("@/components/parent/ChildCard");
const { readStoryIds } = await import("@/lib/library/localLibrary");
const { nicknameLength, ChildCreateRequestSchema } = await import("@/lib/api/contracts");

const src = (p: string) => readFileSync(p, "utf8").replace(/\r\n/g, "\n");
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const client = db.client() as any;

beforeEach(() => db.reset());

describe("1. sittingDay: テストの つづき", () => {
  it("23:20〜0:05 の レッスン（12/31）→ 0:10 の ミニテスト（12/31）→ 1:00 の ボスも 12/31", async () => {
    // さいごの レッスンの こたえは 0:05（ボスの 1:10 から 1時間 より まえ）
    db.table("itemResponse").push({ id: "r1", userId: "u1", attemptId: null, createdAt: new Date("2026-12-31T15:05:00Z") });
    db.table("user").push({ id: "u1", lastStudyDate: "2026-12-31" });
    db.table("testAttempt").push({ id: "t1", userId: "u1", assessmentId: "mini-1-5", takenOn: "2026-12-31", createdAt: new Date("2026-12-31T15:10:00Z") });
    expect(await sittingDay("u1", new Date("2026-12-31T16:08:00Z"))).toBe("2026-12-31"); // 1:08
  });
  it("まえの テストが きょうで かぞえて あれば きょう・1時間 より まえなら きょう", async () => {
    db.table("testAttempt").push({ id: "t1", userId: "u1", assessmentId: "mini-1-5", takenOn: "2027-01-01", createdAt: new Date("2026-12-31T15:10:00Z") });
    expect(await sittingDay("u1", new Date("2026-12-31T16:00:00Z"))).toBe("2027-01-01");
    db.reset();
    db.table("testAttempt").push({ id: "t1", userId: "u1", assessmentId: "mini-1-5", takenOn: "2026-12-31", createdAt: new Date("2026-12-31T15:10:00Z") });
    expect(await sittingDay("u1", new Date("2026-12-31T16:20:00Z"))).toBe("2027-01-01");
  });
  it("きのうの 夜の テスト（0時 まえ）の 1時間 いないは ふつうに きょう", async () => {
    db.table("testAttempt").push({ id: "t1", userId: "u1", assessmentId: "mini-1-5", takenOn: "2026-12-31", createdAt: new Date("2026-12-31T14:50:00Z") });
    expect(await sittingDay("u1", new Date("2026-12-31T15:20:00Z"))).toBe("2027-01-01");
  });
});

describe("2. fillStreakGap: あいだの 日の ボーナス", () => {
  const streakRow = (refId: string) => db.table("coinLedger").push({ id: `s-${refId}`, userId: "u1", amount: 5, reason: "STREAK_BONUS", refType: "streak", refId, createdAt: new Date(`${refId}T03:00:00Z`) });
  it("12/26〜12/30 ＋ おくれた 12/31 ＋ 1/1・1/2 → 8日・1/1 の 7日 ボーナスも", async () => {
    for (const d of ["2026-12-26", "2026-12-27", "2026-12-28", "2026-12-29", "2026-12-30", "2027-01-01", "2027-01-02"]) streakRow(d);
    const u = { id: "u1", streakDays: 2, longestStreak: 5, lastStudyDate: "2027-01-02" };
    db.table("user").push({ ...u });
    const r = await fillStreakGap(client, "u1", "2026-12-31", u);
    expect(db.table("user")[0]!.streakDays).toBe(8);
    const weekBonus = rewardForStreak(7).coins.slice(1).reduce((s, c) => s + c.amount, 0);
    expect(weekBonus).toBeGreaterThan(0);
    expect(r.total).toBe(rewardForStreak(6).total + weekBonus);
  });
  it("まえに もう もらった かず（u.streakDays いか）の ボーナスは 2回 ださない", async () => {
    for (const d of ["2026-12-30", "2027-01-01"]) streakRow(d);
    const u = { id: "u1", streakDays: 1, longestStreak: 7, lastStudyDate: "2027-01-01" };
    db.table("user").push({ ...u });
    const r = await fillStreakGap(client, "u1", "2026-12-31", u);
    expect(db.table("user")[0]!.streakDays).toBe(3);
    expect(r).toEqual(rewardForStreak(2));
  });
});

describe("3. countedDay: 2日 まえの 台帳", () => {
  it("12/31 の おさらいを 1/2 0:30 に おくりなおし → 12/31", () => {
    const at = new Date("2027-01-01T15:30:00Z");
    expect(countedDay(at, [{ refId: "2026-12-31", createdAt: new Date("2027-01-01T15:30:01Z") }])).toBe("2026-12-31");
    // 60秒 より はなれた 2日 まえの 行は つかわない
    expect(countedDay(at, [{ refId: "2026-12-31", createdAt: new Date("2027-01-01T10:00:00Z") }])).toBe("2027-01-02");
  });
});

describe("4. としょかんの フリートーク", () => {
  it("かなモードなら endpoint が あっても タイプさせない", () => {
    expect(src("src/components/lesson/ConversationStep.tsx")).toContain("const noTyping = kanaMode.kana || (!variant.endpoint && (kanaMode.schoolGrade ?? null) === null && lessonNo <= KANA_MAX_LESSON);");
  });
});

describe("5〜6. 学年", () => {
  it("かえて いない 学年は おくらない", () => {
    expect(gradeChangeToSend(6, 6, false)).toBeUndefined();
    expect(gradeChangeToSend(6, 6, true)).toBe(6);
    expect(gradeChangeToSend(3, 4, false)).toBe(4);
  });
  it("4月に 上がる こと・3月の ちゅうい", () => {
    expect(gradeHintJa(new Date("2027-01-10T03:00:00Z"))).toBe("いまの学年を選んでください（毎年4月に自動で1つ上がります）。");
    expect(gradeHintJa(new Date("2027-03-25T03:00:00Z"))).toContain("3月中は、4月からの新しい学年ではなく");
    expect(gradeHintJa(new Date("2027-03-31T15:30:00Z"))).not.toContain("3月中"); // 4/1 0:30 JST
  });
});

describe("7. 暗証番号の 変更", () => {
  const sessions = () => {
    db.table("parent").push({ id: "p1", pinHash: "x" });
    db.table("session").push({ id: "s-me", parentId: "p1", pinVerifiedAt: new Date() }, { id: "s-tab", parentId: "p1", pinVerifiedAt: new Date() }, { id: "s-other", parentId: "p2", pinVerifiedAt: new Date() });
  };
  it("changeParentPin: この 端末 いがいは 入力ずみを けす", async () => {
    sessions();
    await changeParentPin("p1", "1234", "s-me");
    const s = db.table("session");
    expect(s.find((r) => r.id === "s-me")!.pinVerifiedAt).not.toBeNull();
    expect(s.find((r) => r.id === "s-tab")!.pinVerifiedAt).toBeNull();
    expect(s.find((r) => r.id === "s-other")!.pinVerifiedAt).not.toBeNull();
  });
  it("resetParentPin も おなじ", async () => {
    sessions();
    await resetParentPin("p1", "s-me", "5678");
    const s = db.table("session");
    expect(s.find((r) => r.id === "s-me")!.pinVerifiedAt).not.toBeNull();
    expect(s.find((r) => r.id === "s-tab")!.pinVerifiedAt).toBeNull();
  });
  it("ルートは この 端末の id を わたす", () => {
    expect(src("src/app/api/parent/settings/route.ts")).toContain("changeParentPin(ctx.parent.id, changePin.newPin, ctx.session.id)");
  });
});

describe("8. としょかんの ⭐", () => {
  it("0〜1もん は よめた に しない（おすすめに のこる）・⭐ なし", () => {
    const ids = readStoryIds({ stories: { a: { best: 0, date: "2026-12-22" }, b: { best: 1, date: "2026-12-22" }, c: { best: 2, date: "2026-12-22" } }, chants: {}, talks: {}, stamps: [] } as never);
    expect([...ids]).toEqual(["c"]);
    expect(src("src/app/library/page.tsx")).toContain('(best > 0 ? "⭐".repeat(best) : "📖")');
  });
});

describe("9. シールの やく", () => {
  it("gradeJa を とおす", () => {
    expect(src("src/components/lesson/LessonPlayer.tsx")).toContain('{gradeJa(contentJaForChild(sticker.ja, kanaMode.kana) ?? "")}');
  });
});

describe("10. ニックネームの 文字数", () => {
  it("絵文字は 1文字", () => {
    expect(nicknameLength("ゆいちゃん🌸🌸🌸🌸")).toBe(9);
    expect(nicknameLength("❤️")).toBe(1);
    const ok = ChildCreateRequestSchema.safeParse({ nickname: "🌸".repeat(12), schoolGrade: 2 });
    expect(ok.success).toBe(true);
    const ng = ChildCreateRequestSchema.safeParse({ nickname: "あ".repeat(13), schoolGrade: 2 });
    expect(ng.success).toBe(false);
  });
});
