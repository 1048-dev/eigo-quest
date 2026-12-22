/**
 * 改善ループ 5: 何週間も・何か月も つかった 家族。
 * 画面と DB を とおした うごきは scripts/loop5-months.ts が たしかめる。
 */
import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { CookieJar, FakeDb } from "./helpers/fakePrisma";

const db = new FakeDb();
const jar = new CookieJar();
/** つぎの セッションの 読みこみで DB が いっしゅん とまる 回数 */
let blips = 0;
const real = db.client();
const prisma = new Proxy(real, {
  get(t, prop: string) {
    const d = (t as Record<string, unknown>)[prop];
    if (prop !== "session") return d;
    return { ...(d as object), findUnique: async (a: unknown) => {
      if (blips > 0) { blips--; throw Object.assign(new Error("Can't reach database server"), { code: "P1001", name: "PrismaClientKnownRequestError" }); }
      return (d as { findUnique: (x: unknown) => unknown }).findUnique(a);
    } };
  },
});
vi.mock("next/headers", () => ({ cookies: async () => jar }));
vi.mock("@/lib/db", () => ({ prisma, isDbUp: async () => true, markDbDown: () => {} }));

const register = await import("@/app/api/auth/register/route");
const logout = await import("@/app/api/auth/logout/route");
const me = await import("@/app/api/auth/me/route");
const children = await import("@/app/api/children/route");
const select = await import("@/app/api/children/[id]/select/route");
const { resolveLearner } = await import("@/lib/auth");
const { ACCOUNT_MARK_COOKIE, isChildPage } = await import("@/lib/auth/accountMark");
const { SESSION_COOKIE } = await import("@/lib/auth/cookies");
const { TRIAL_LEARNER_COOKIE } = await import("@/lib/auth/trialLearner");
const { resetAllLimiters } = await import("@/lib/auth/rateLimit");
const { middleware } = await import("@/middleware");
const { currentStreak, mergeRewards, publicReward, rewardForLesson, rewardForStreak } = await import("@/lib/domain/coins");
const { planTrialMerge } = await import("@/lib/domain/trialMerge");
const { companionLine } = await import("@/lib/game/companion");
const { shouldReload, RETURN_MS } = await import("@/components/common/useOnReturn");
const { dropResume, readResume, writeResume } = await import("@/lib/offline/resumeStore");

type AnyHandler = (req: Request, ctx: never) => Promise<Response>;
async function call(handler: AnyHandler, method: string, body?: unknown, params: Record<string, string> = {}) {
  const req = new Request("http://localhost:3000/api/test", { method, headers: { "content-type": "application/json" }, body: body === undefined ? undefined : JSON.stringify(body) });
  const res = await handler(req, { params: Promise.resolve(params) } as never);
  return { status: res.status, body: await res.json() };
}
async function loginWithChild() {
  await call(register.POST, "POST", { email: "a@example.com", password: "passw0rd-x", pin: "1234" });
  const kid = (await call(children.POST, "POST", { nickname: "ハナ", schoolGrade: 2 })).body.child.id as string;
  await call(select.POST, "POST", undefined, { id: kid });
  return kid;
}

beforeEach(() => { db.reset(); jar.clear(); blips = 0; resetAllLimiters(); });

describe("DB が いっしゅん とまった とき", () => {
  it("ログインの cookie を けさない（つぎの 読みこみで もとどおり）", async () => {
    await loginWithChild();
    blips = 1;
    expect((await call(me.GET, "GET")).body).toMatchObject({ loggedIn: false, offline: true });
    expect(jar.get(SESSION_COOKIE)).toBeDefined();
    expect((await call(me.GET, "GET")).body).toMatchObject({ loggedIn: true });
  });
  it("えらんだ 子の かわりに おためし学習者を つくらない", async () => {
    const kid = await loginWithChild();
    blips = 1;
    // 改善ループ 46: 「だれでもない」で つづけずに 投げる（withOffline が「とどかない」に する）
    await expect(resolveLearner({ create: true })).rejects.toThrow();
    expect(db.table("user").filter((u) => u.isTrial)).toHaveLength(0);
    expect(await resolveLearner({ create: true })).toEqual({ userId: kid, kind: "child" });
  });
});

describe("ログインが きれた 端末", () => {
  const page = (p: string, cookie = "") => new NextRequest(`https://example.com${p}`, { headers: cookie ? { cookie } : {} });
  it("ログインで しるしが つき、期限ぎれでは のこり、ログアウトで きえる", async () => {
    await loginWithChild();
    expect(jar.get(ACCOUNT_MARK_COOKIE)?.value).toBe("1");
    db.table("session").forEach((s) => { s.expiresAt = new Date(0); });
    expect((await call(me.GET, "GET")).body.loggedIn).toBe(false);
    expect(jar.get(SESSION_COOKIE)).toBeUndefined();
    expect(jar.get(ACCOUNT_MARK_COOKIE)?.value).toBe("1");
    await call(logout.POST, "POST");
    expect(jar.get(ACCOUNT_MARK_COOKIE)).toBeUndefined();
  });
  it("子どもの 画面 → /who。ログイン中・保護者の 画面・しるしなしは そのまま", async () => {
    for (const p of ["/map", "/lesson/41?x=1", "/test/mini-1-5", "/library/story/s1-01"]) {
      const r = await middleware(page(p, "eq_account=1"));
      expect(r.status, p).toBe(307);
      // loop133: マップ いがいは ひらこうと した 画面を ?next= で わたす（クエリは わたさない）
      const path = p.split("?")[0];
      expect(r.headers.get("location")).toBe(path === "/map" ? "https://example.com/who" : `https://example.com/who?next=${encodeURIComponent(path)}`);
    }
    for (const [p, c] of [["/map", "eq_account=1; eq_session=abc"], ["/who", "eq_account=1"], ["/login", "eq_account=1"], ["/parent", "eq_account=1"], ["/map", "eq_trial_learner=abc"]]) {
      const r = await middleware(page(p, c));
      expect(r.status, p).toBe(200);
      expect(r.headers.get("set-cookie"), p).toBeNull();
    }
    expect(["/maps", "/", "/welcome", "/api/map", "/_next/x"].some(isChildPage)).toBe(false);
  });
  it("はじめての 端末: 画面で cookie が 1つ 入り、同時に とどいた API でも おためし学習者は 1人", async () => {
    const set = (await middleware(page("/lesson/1"))).headers.get("set-cookie")!;
    const token = /eq_trial_learner=([A-Za-z0-9_-]{43});/.exec(set)?.[1];
    expect(token).toBeDefined();
    expect(set).toMatch(/HttpOnly/i);
    jar.set(TRIAL_LEARNER_COOKIE, token!);
    const ids = await Promise.all(Array.from({ length: 4 }, () => resolveLearner({ create: true })));
    expect(new Set(ids.map((x) => x.userId)).size).toBe(1);
    expect(db.table("user").filter((u) => u.isTrial)).toHaveLength(1);
    expect(jar.get(TRIAL_LEARNER_COOKIE)?.value).toBe(token);
  });
});

describe("れんぞく日数", () => {
  const u = { streakDays: 12, lastStudyDate: "2026-12-31" };
  it("きょう・きのう やった 子だけ つづいて いる（年を またいでも）", () => {
    expect(["2026-12-31", "2027-01-01", "2027-01-02", "2027-02-01"].map((d) => currentStreak(u, d))).toEqual([12, 12, 0, 0]);
    expect(currentStreak({ streakDays: 3, lastStudyDate: null }, "2027-01-01")).toBe(0);
  });
  it("おためしの ひきつぎ: とぎれた むかしの れんぞくを いまに つなげない", () => {
    const catalog = { isLesson: () => true, assessmentKind: () => undefined, isItem: () => false };
    const child = { completedLessons: new Set<number>(), passedTests: new Set<string>(), memoryItemIds: new Set<string>(), streakDays: 12, longestStreak: 12, lastStudyDate: "2026-11-01" };
    const trial = { lessons: { 1: "2026-12-06" }, tests: {}, items: {}, coins: 0, studyDates: ["2026-12-06"] };
    const plan = (last: string) => planTrialMerge({ ...child, lastStudyDate: last }, trial as never, catalog, new Date("2026-12-06T03:00:00Z"), "2026-12-06").streak;
    expect(plan("2026-11-01")).toEqual({ streakDays: 1, longestStreak: 12, lastStudyDate: "2026-12-06" });
    // loop136: 12/05 まで 12日 ＋ おためしの 12/06 → 13日（まえは 12 の まま で、その 日は もう 数えられなかった）
    expect(plan("2026-12-05").streakDays).toBe(13);
  });
  it("れんぞくボーナスも 画面に おくる 合計と 一覧に 入る", () => {
    const r = publicReward(mergeRewards(rewardForLesson({ alreadyCompleted: false }), rewardForStreak(30)));
    expect(r).toMatchObject({ total: 320, rareGachaTickets: 1 });
    expect(r.coins.map((c) => c.amount)).toEqual([10, 10, 300]);
    expect(r.coins.every((c) => c.labelKana && !/[一-龠]/.test(c.labelKana))).toBe(true);
  });
});

it("ボスの まえの ことばは その ボスの はんい", () => {
  const line = (n: number, kana: boolean) => companionLine({ playerName: "ハナ", streakDays: 1, coins: 0, lessonsCleared: n, current: { type: "BOSS", status: "AVAILABLE", lessonNo: n }, kana }).text;
  expect(line(30, true)).toContain("1〜30の");
  expect(line(600, true)).toContain("1〜600の");
  expect(line(600, false)).toContain("1〜600の");
});

it("もどって きた とき: 日が かわったか 10分 すぎたら 読みなおす", () => {
  const night = Date.parse("2026-12-07T23:58:00+09:00");
  expect(shouldReload(night, night + 60_000)).toBe(false);
  expect(shouldReload(night, night + 180_000)).toBe(true);
  expect(shouldReload(night - 3_600_000, night - 3_600_000 + RETURN_MS + 1)).toBe(true);
});

describe("「つづきから」は お子さまごと", () => {
  const mem = () => {
    const m = new Map<string, string>();
    return { m, getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k), key: (i: number) => [...m.keys()][i] ?? null, get length() { return m.size; } };
  };
  it("きょうだいが 書いても のこる・けすのは その子だけ・古い ものは 書く ときに きえる", () => {
    const s = mem();
    writeResume("k", "cA", { ref: "cA", n: 1 }, 1000, s, 5000);
    writeResume("k", "cB", { ref: "cB", n: 2 }, 1000, s, 5500);
    expect(readResume("k", "cA", s)).toContain('"n":1');
    dropResume("k", "cB", s);
    expect(readResume("k", "cB", s)).toBeNull();
    expect(readResume("k", "cA", s)).toContain('"n":1');
    writeResume("k", "cC", { ref: "cC" }, 1000, s, 6001);
    expect(readResume("k", "cA", s)).toBeNull();
  });
  it("わける まえの 形も 読め、その子が すすむ・おえると きえる（ほかの 子の ものは けさない）", () => {
    const s = mem();
    s.setItem("k", JSON.stringify({ ref: "cA", n: 1, at: 1 }));
    expect(readResume("k", "cA", s)).toContain('"n":1');
    writeResume("k", "cB", { ref: "cB" }, 1000, s, 2);
    dropResume("k", "cB", s);
    expect(s.getItem("k")).not.toBeNull();
    dropResume("k", "cA", s);
    expect(s.getItem("k")).toBeNull();
  });
});
