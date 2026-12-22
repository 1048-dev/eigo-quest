/**
 * 改善ループ 132（C: の あきが 1.8 GB で ビルド なし。コードと テストだけ）:
 *  1〜3. ガチャ・としょかんの ごほうび・まとめの コインは、べつの タブで きょうだいが えらばれて いれば その 子に 入れない（409）
 *  4. すぎた 月の 連続に てきとうに おした アリーナ・おちた おたからの 日を 入れない
 *  5. まえの 端末の 声の 速さは さいしょの 1人に うつして けす（きょうだい ぜんいんに もどらない）
 *  6. としょかんの かぎは「L5 を クリアで ひらく」
 *  7. ヒーロー級 の かなは「ヒーローきゅう」
 *  8. 力だめしの きいた 回数も「つづきから」に のこす
 *  9. ランキングが 50人で いっぱいの ときは「あつめると のるよ」と いわない
 */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import { FakeDb } from "./helpers/fakePrisma";

const db = new FakeDb();
vi.mock("@/lib/db", () => ({ prisma: db.client(), isDbUp: async () => true, markDbDown: () => {} }));

type L = { userId: string; kind: "child" | "trial" | "none" };
let current: L = { userId: "k2", kind: "child" };
vi.mock("@/lib/auth", async (orig) => ({
  ...(await orig<typeof import("@/lib/auth")>()),
  resolveLearner: async () => current,
  currentUserId: async () => current.userId,
}));

const { learnerRefOf } = await import("@/lib/auth/learnerRef");
const gacha = await import("@/app/api/gacha/route");
const libReward = await import("@/app/api/library/reward/route");
const recap = await import("@/app/api/recap/[lessonNo]/watched/route");
const { attemptCountsForStreak } = await import("@/lib/domain/coins");
const { buildReportForChild } = await import("@/lib/services/monthlyDeliveryService");
const { reportAsOf } = await import("@/lib/report/monthlyReport");
const { loadSpeechRate, SPEECH_RATE_KEY } = await import("@/lib/speech/voice");
const { LAST_LEARNER_KEY } = await import("@/lib/offline/lastLearner");
const { RARITY_STYLE } = await import("@/lib/game/monsters");
const { cleanPlays } = await import("@/components/yearly/YearlyView");

const src = (p: string) => readFileSync(p, "utf8");
const post = (body: unknown) => new Request("http://localhost/api/x", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
const refA = learnerRefOf({ userId: "k1", kind: "child" });

describe("1〜3. べつの タブで きょうだいが えらばれた ときの ごほうび", () => {
  beforeEach(() => {
    db.reset();
    db.table("user").push({ id: "k1", parentId: "p1", nickname: "アオイ", coins: 300, isTrial: false });
    db.table("user").push({ id: "k2", parentId: "p1", nickname: "ハル", coins: 300, isTrial: false });
    current = { userId: "k2", kind: "child" };
  });
  const coins = () => db.table("user").map((u) => u.coins);

  it("ガチャ: ひらいた 子（k1）と いまの 子（k2）が ちがう → 409・コインは だれの も へらない", async () => {
    const r = await gacha.POST(post({ useRareTicket: false, learnerRef: refA }), {} as never);
    expect(r.status).toBe(409);
    expect(await r.json()).toMatchObject({ code: "OTHER_CHILD" });
    expect(coins()).toEqual([300, 300]);
    expect(db.table("coinLedger")).toHaveLength(0);
  });
  it("ガチャ: しるしの ない 古い 画面・おなじ 子は いままでどおり", async () => {
    const r = await gacha.POST(post({ useRareTicket: false }), {} as never);
    expect(r.status).not.toBe(409);
    current = { userId: "k1", kind: "child" };
    const r2 = await gacha.POST(post({ useRareTicket: false, learnerRef: refA }), {} as never);
    expect(r2.status).not.toBe(409);
  });
  it("としょかん: ちがう 子 → 409（その 子に コインを 入れない）", async () => {
    const r = await libReward.POST(post({ kind: "chant", id: "c-01", finished: true, learnerRef: refA }), {} as never);
    expect(r.status).toBe(409);
    expect(await r.json()).toMatchObject({ code: "OTHER_CHILD" });
    expect(coins()).toEqual([300, 300]);
  });
  it("まとめ: ちがう 子 → 409", async () => {
    const r = await recap.POST(post({ learnerRef: refA }), { params: Promise.resolve({ lessonNo: "3" }) });
    expect(r.status).toBe(409);
    expect(coins()).toEqual([300, 300]);
  });
  it("画面は しるしを かえす", () => {
    expect(src("src/app/gacha/page.tsx")).toMatch(/useRareTicket, learnerRef: col\.learnerRef/);
    expect(src("src/app/api/monsters/route.ts")).toMatch(/learnerRefOf\(learner\)/);
    expect(src("src/lib/library/client.ts")).toMatch(/\{ \.\.\.body, learnerRef \}/);
    for (const v of ["ChantView", "StoryView", "TalkView"]) expect(src(`src/components/library/${v}.tsx`)).toMatch(/state\.offline, state\.learnerRef\)/);
    expect(src("src/app/recap/[lessonNo]/page.tsx")).toMatch(/learnerRef=\{learnerRef\}/);
    expect(src("src/components/recap/RecapPlayer.tsx")).toMatch(/learnerRef \? \{ learnerRef \} : \{\}/);
  });
});

describe("4. すぎた 月の 連続に 入る テストの 日", () => {
  it("きまりは touchStreak と おなじ", () => {
    expect(attemptCountsForStreak({ source: "NORMAL", passed: false })).toBe(true);
    expect(attemptCountsForStreak({ source: "ARENA", score: 0.2, passed: false })).toBe(false);
    expect(attemptCountsForStreak({ source: "ARENA", score: 0.6, passed: false })).toBe(true);
    expect(attemptCountsForStreak({ source: "TREASURE_ALERT", passed: false })).toBe(false);
    expect(attemptCountsForStreak({ source: "TREASURE_ALERT", passed: true })).toBe(true);
    expect(attemptCountsForStreak({ passed: false })).toBe(true); // 古い 形
  });
  it("11/29 は 20% の アリーナだけ → 11月の 連続は 1（30日だけ）", async () => {
    db.reset();
    const at = (d: string) => new Date(`${d}T03:00:00Z`);
    db.table("parent").push({ id: "p1", settings: {} });
    db.table("user").push({ id: "k1", parentId: "p1", nickname: "ハナ", isTrial: false, schoolGrade: 3, coins: 0, totalCoinsEarned: 0, streakDays: 3, longestStreak: 9, lastStudyDate: "2026-12-20", avatarCharacter: "haru", createdAt: at("2026-10-01") });
    for (const [n, day] of [[1, "2026-11-27"], [2, "2026-11-28"], [3, "2026-11-30"]] as const) {
      db.table("lessonProgress").push({ userId: "k1", lessonNo: n, status: "COMPLETED", completedAt: at(day), completedOn: day, quizScore: 1 });
    }
    db.table("testAttempt").push({ id: "t1", userId: "k1", assessmentId: "arena-1", passed: false, takenOn: "2026-11-29", source: "ARENA", score: 0.2, createdAt: at("2026-11-29") });
    const now = at("2026-12-22");
    const r = await buildReportForChild("k1", "2026-11", reportAsOf("2026-11", now), now);
    expect(r?.streakDays).toBe(1);
  });
});

describe("5. まえの 端末の 声の 速さ", () => {
  const g = globalThis as unknown as { window?: unknown; document?: unknown };
  afterEach(() => { delete g.window; delete g.document; });
  it("さいしょに よんだ 子に うつして けす → きょうだいは ふつう", () => {
    const store = new Map<string, string>([[LAST_LEARNER_KEY, "cAoi0001"], [SPEECH_RATE_KEY, "0.85"]]);
    g.window = { localStorage: { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, x: string) => void store.set(k, x), removeItem: (k: string) => void store.delete(k) } };
    g.document = { cookie: "eq_account=1" };
    expect(loadSpeechRate()).toBe(0.85);
    expect(store.has(SPEECH_RATE_KEY)).toBe(false);
    expect(store.get(`${SPEECH_RATE_KEY}:cAoi0001`)).toBe("0.85");
    store.set(LAST_LEARNER_KEY, "cHaru0002");
    expect(loadSpeechRate()).toBe(1);
    store.set(LAST_LEARNER_KEY, "cAoi0001");
    expect(loadSpeechRate()).toBe(0.85);
  });
});

describe("6〜9. ことば・のこす もの", () => {
  it("としょかんの かぎは クリアで ひらく", () => {
    const s = src("src/app/library/page.tsx");
    expect(s).toContain("クリアで ひらく");
    expect(s).not.toMatch(/<br \/>で ひらく/);
  });
  it("ヒーロー級 ↔ ヒーローきゅう", () => {
    expect(RARITY_STYLE.EPIC.gradeKana).toBe("ヒーローきゅう");
  });
  it("きいた 回数を のこす・こわれた 値は すてる", () => {
    expect(cleanPlays({ l1: 2, l2: 1 })).toEqual({ l1: 2, l2: 1 });
    expect(cleanPlays({ l1: -1, l2: "x", l3: 1.5, l4: 99 })).toEqual({});
    expect(cleanPlays(null)).toEqual({});
    expect(cleanPlays([1])).toEqual({});
    expect(src("src/components/yearly/YearlyView.tsx")).toMatch(/saveYearlyResume\(\{ ref, stage: test\.stage, phase, idx, answers, plays \}\)/);
  });
  it("ランキングが 50人で いっぱい → 「あつめると のるよ」で ない", () => {
    expect(src("src/app/ranking/page.tsx")).toMatch(/rows\.length >= RANKING_SHOWN \? k\("ここには 上から 50人/);
  });
});
