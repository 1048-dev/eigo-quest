/**
 * 改善ループ 27: まいにち つかう 家族・2台の 端末（スマホと タブレット）。
 * ログインの のばしかたは auth-core / auth-routes、画面と DB を とおした うごきは scripts/loop27-devices.ts が たしかめる。
 */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { FakeDb } from "./helpers/fakePrisma";

const db = new FakeDb();
vi.mock("@/lib/db", () => ({ prisma: db.client(), isDbUp: async () => true, markDbDown: () => {} }));
vi.mock("@/lib/auth", () => ({ currentUserId: async () => "c1", resolveLearner: async () => ({ userId: "c1", kind: "child" }) }));

const lessonRoute = await import("@/app/api/lessons/[lessonNo]/route");
const completeRoute = await import("@/app/api/lessons/[lessonNo]/complete/route");
const { STARTED_WINDOW_MS } = await import("@/lib/services/stepReachService");
const { localDate } = await import("@/lib/domain/dates");
const { LAST_LEARNER_KEY, forgetLearner, lastLearner, rememberLearner } = await import("@/lib/offline/lastLearner");

describe("レッスンの とちゅうで おうちの方が 回数を へらした", () => {
  const params = (n: number) => ({ params: Promise.resolve({ lessonNo: String(n) }) });
  const finish = (n: number) => completeRoute.POST(new Request(`http://x/api/lessons/${n}/complete`, { method: "POST", body: JSON.stringify({ quizScore: 1, logs: [] }) }), params(n));
  const reached = (ago: number) => db.table("lessonStepReach").push({ userId: "c1", lessonNo: 2, step: 0, kind: "teacher_video", reachedAt: new Date(Date.now() - ago) });

  beforeEach(() => {
    db.reset();
    db.table("parent").push({ id: "p1", email: "a@b.jp", settings: { dailyLessonLimits: { c1: 1 } } });
    db.table("user").push({ id: "c1", parentId: "p1", nickname: "タロウ", streakDays: 1, longestStreak: 1, lastStudyDate: localDate(new Date()), coins: 0, totalCoinsEarned: 0 });
    db.table("lessonProgress").push({ userId: "c1", lessonNo: 1, status: "COMPLETED", completedOn: localDate(new Date()) });
  });

  it("はじめて いた レッスンは きろくする・つぎの レッスンは あした（dayDone・403）", async () => {
    reached(20 * 60_000);
    const res = await finish(2);
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({ ok: true, dayDone: true });
    expect(db.table("lessonProgress").some((l) => l.lessonNo === 2 && l.status === "COMPLETED")).toBe(true);
    expect((await lessonRoute.GET(new Request("http://x/api/lessons/3"), params(3))).status).toBe(403);
  });

  it("はじめて いない・1日より まえに はじめた だけ なら いままでどおり きろくしない", async () => {
    expect((await finish(2)).status).toBe(403);
    reached(STARTED_WINDOW_MS + 60_000);
    expect((await finish(2)).status).toBe(403);
    expect(db.table("lessonProgress").some((l) => l.lessonNo === 2)).toBe(false);
  });

  it("もう クリアした レッスンは cleared（おさらい）・まだなら false", async () => {
    expect((await (await lessonRoute.GET(new Request("http://x/api/lessons/1"), params(1))).json()).cleared).toBe(true);
    db.table("parent")[0].settings = {};
    expect((await (await lessonRoute.GET(new Request("http://x/api/lessons/2"), params(2))).json()).cleared).toBe(false);
  });
});

describe("電波なしで ひらいた ときの「だれ」（lastLearner）", () => {
  const store = new Map<string, string>();
  beforeEach(() => {
    store.clear();
    vi.stubGlobal("window", { localStorage: { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v), removeItem: (k: string) => void store.delete(k) } });
    vi.stubGlobal("document", { cookie: "eq_account=1" });
  });
  afterEach(() => { vi.unstubAllGlobals(); });

  it("お子さまの しるしだけ おぼえる。おためしに かわったら けす", () => {
    rememberLearner("cAbc_123-x");
    expect(lastLearner()).toBe("cAbc_123-x");
    rememberLearner(undefined); // とどかなかった → まえの まま
    expect(lastLearner()).toBe("cAbc_123-x");
    rememberLearner("tAbc");
    expect(lastLearner()).toBeUndefined();
  });

  it("子どもを えらびなおす・ログアウトで けす。ログインした ことが ない 端末・こわれた 値では つかわない", () => {
    rememberLearner("cAbc");
    forgetLearner();
    expect(lastLearner()).toBeUndefined();
    store.set(LAST_LEARNER_KEY, "c<script>");
    expect(lastLearner()).toBeUndefined();
    store.set(LAST_LEARNER_KEY, "cAbc");
    vi.stubGlobal("document", { cookie: "" });
    expect(lastLearner()).toBeUndefined();
  });

  it("localStorage が つかえなくても エラーに ならない", () => {
    const bad = () => { throw new Error("きんし"); };
    vi.stubGlobal("window", { localStorage: { getItem: bad, setItem: bad, removeItem: bad } });
    expect(() => { rememberLearner("cAbc"); forgetLearner(); }).not.toThrow();
    expect(lastLearner()).toBeUndefined();
  });
});
