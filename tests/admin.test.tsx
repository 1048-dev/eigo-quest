/**
 * run16 B: 運営の ページ /admin
 *  - ADMIN_PASSWORD: 空なら 404・cookie の 署名と 期限・ちがう パスワードは だめ・送りすぎは 止める
 *  - 数字: ご家庭・お子さま・毎日 あそんだ お子さま・1日の 完了・お子さまごとの 進み・ステップごとの 止まり・発音の 成功率・ご意見
 *  - 個人を 特定できる ものを 出さない（id は 記号・メールは 読まない）
 *  - ステップの 到達の API（1人・1レッスン・1ステップに 1行）
 */
import { beforeEach, describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

const reaches: Record<string, unknown>[] = [];
let dbUp = true;
let learner = { userId: "u1", kind: "child" };
let cookieValue: string | undefined;
const lessonStepReach = {
  createMany: vi.fn(async ({ data }: { data: Record<string, unknown>[] }) => {
    let count = 0;
    for (const d of data) {
      if (reaches.some((r) => r.userId === d.userId && r.lessonNo === d.lessonNo && r.step === d.step)) continue;
      reaches.push(d);
      count++;
    }
    return { count };
  }),
  // loop151: 2回目は 時刻を いまに（行は ふやさない）
  updateMany: vi.fn(async ({ where }: { where: Record<string, unknown> }) => ({
    count: reaches.filter((r) => r.userId === where.userId && r.lessonNo === where.lessonNo && r.step === where.step).length,
  })),
};
vi.mock("@/lib/db", () => ({ isDbUp: async () => dbUp, markDbDown: () => {}, prisma: { lessonStepReach } }));
vi.mock("@/lib/auth", () => ({ NO_LEARNER_ID: "no-learner", resolveLearner: async () => learner }));
vi.mock("next/headers", () => ({ cookies: async () => ({ get: (name: string) => (name === "eq_admin" && cookieValue ? { value: cookieValue } : undefined) }) }));
vi.mock("next/navigation", () => ({ notFound: () => { throw new Error("NEXT_NOT_FOUND"); } }));

const { ADMIN_TTL_MS, adminPassword, signAdminCookie, verifyAdminCookie } = await import("@/lib/admin/auth");
const { POST: login } = await import("@/app/api/admin/login/route");
const { POST: logout } = await import("@/app/api/admin/logout/route");
const { POST: stepPost } = await import("@/app/api/lessons/[lessonNo]/step/route");
const { buildAdminStats, anonId, speakingStats, lastDays } = await import("@/lib/services/adminStatsService");
const { AdminDashboard, AdminLogin } = await import("@/components/admin/AdminDashboard");
const { default: AdminPage } = await import("@/app/admin/page");
const { resetAllLimiters } = await import("@/lib/auth/rateLimit");

const PW = "test-admin-password-0123456789abcdef";

beforeEach(() => {
  reaches.length = 0;
  dbUp = true;
  learner = { userId: "u1", kind: "child" };
  cookieValue = undefined;
  process.env.ADMIN_PASSWORD = PW;
  resetAllLimiters();
});

describe("ADMIN_PASSWORD と cookie", () => {
  it("空なら null", () => {
    expect(adminPassword({ ADMIN_PASSWORD: "  " })).toBeNull();
    expect(adminPassword({ ADMIN_PASSWORD: " x " })).toBe("x");
  });
  it("署名・期限・パスワードの 変更", async () => {
    const now = Date.now();
    const c = await signAdminCookie(PW, now);
    expect(await verifyAdminCookie(c.value, PW, now)).toBe(true);
    expect(await verifyAdminCookie(c.value, "other-password", now)).toBe(false);
    expect(await verifyAdminCookie(c.value, null, now)).toBe(false);
    expect(await verifyAdminCookie(c.value, PW, now + ADMIN_TTL_MS + 1)).toBe(false);
    expect(await verifyAdminCookie(c.value.slice(0, -1) + (c.value.endsWith("A") ? "B" : "A"), PW, now)).toBe(false);
    expect(await verifyAdminCookie("a1.1.x", PW, now)).toBe(false);
  });
});

const form = (password: string, ip = "9.9.9.9") =>
  new Request("http://x/api/admin/login", { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded", "x-forwarded-for": ip }, body: new URLSearchParams({ password }).toString() });

describe("POST /api/admin/login", () => {
  it("ADMIN_PASSWORD が なければ 404", async () => {
    delete process.env.ADMIN_PASSWORD;
    expect((await login(form(PW))).status).toBe(404);
  });
  it("ちがう → /admin?e=wrong（cookie なし）。合う → cookie を つけて /admin", async () => {
    const bad = await login(form("nope"));
    expect(bad.status).toBe(303);
    expect(bad.headers.get("location")).toBe("/admin?e=wrong");
    expect(bad.headers.get("set-cookie")).toBeNull();
    const good = await login(form(PW));
    expect(good.headers.get("location")).toBe("/admin");
    const sc = good.headers.get("set-cookie") ?? "";
    expect(sc).toMatch(/^eq_admin=a1\./);
    expect(sc.toLowerCase()).toContain("httponly");
    expect(sc.toLowerCase()).toContain("samesite=strict");
    expect(sc).not.toContain(PW);
    const value = /eq_admin=([^;]+)/.exec(sc)![1];
    expect(await verifyAdminCookie(value, PW)).toBe(true);
  });
  it("同じ IP から 5回 まちがえたら 止める（正しくても）", async () => {
    for (let i = 0; i < 5; i++) await login(form("nope", "7.7.7.7"));
    const r = await login(form(PW, "7.7.7.7"));
    expect(r.headers.get("location")).toBe("/admin?e=many");
    expect(r.headers.get("set-cookie")).toBeNull();
    expect((await login(form(PW, "8.8.8.8"))).headers.get("location")).toBe("/admin");
  });
  it("ログアウトで cookie を けす", async () => {
    const r = await logout();
    expect(r.status).toBe(303);
    expect(r.headers.get("set-cookie")).toMatch(/eq_admin=;/);
  });
});

describe("/admin の ページ", () => {
  const html = async () => renderToStaticMarkup(await AdminPage({ searchParams: Promise.resolve({}) }));
  it("ADMIN_PASSWORD が なければ 404", async () => {
    delete process.env.ADMIN_PASSWORD;
    await expect(AdminPage({ searchParams: Promise.resolve({}) })).rejects.toThrow("NEXT_NOT_FOUND");
  });
  it("cookie が ない・こわれて いる → パスワードの 画面", async () => {
    expect(await html()).toContain("パスワードを入力してください");
    cookieValue = "a1.123.bad";
    expect(await html()).toContain("/api/admin/login");
    const wrong = renderToStaticMarkup(await AdminPage({ searchParams: Promise.resolve({ e: "wrong" }) }));
    expect(wrong).toContain("パスワードが違います");
  });
  it("cookie が 正しくても DB に つながらなければ ていねいに 知らせる（数字は 出さない）", async () => {
    cookieValue = (await signAdminCookie(PW)).value;
    dbUp = false;
    const h = await html();
    expect(h).toContain("データベースに接続できません");
    expect(h).not.toContain("パスワードを入力してください");
  });
  it("ログイン画面は 合い言葉と おなじく JS なしの フォーム", () => {
    const h = renderToStaticMarkup(<AdminLogin notice="many" />);
    expect(h).toContain('method="post"');
    expect(h).toContain("入力が多すぎます");
  });
});

// ---------------------------------------------------------------------------
// 数字
// ---------------------------------------------------------------------------
const NOW = new Date("2026-12-10T03:00:00Z"); // 日本時間 12/10 12:00
const at = (iso: string) => new Date(iso);
const raw = () => ({
  families: 3,
  children: [
    { id: "kid-a", parentId: "par-1", nickname: "はるくん", schoolGrade: 2, streakDays: 3, lastStudyDate: "2026-12-10", lastActiveAt: at("2026-12-10T01:00:00Z"), createdAt: at("2026-12-01T00:00:00Z") },
    { id: "kid-b", parentId: "par-1", nickname: "りこちゃん", schoolGrade: 0, streakDays: 0, lastStudyDate: null, lastActiveAt: null, createdAt: at("2026-12-01T00:00:00Z") },
    { id: "kid-c", parentId: "par-2", nickname: "そら", schoolGrade: 4, streakDays: 1, lastStudyDate: "2026-12-09", lastActiveAt: null, createdAt: at("2026-12-01T00:00:00Z") },
  ],
  trialLearners: 2,
  completions: [
    { userId: "kid-a", lessonNo: 1, completedOn: "2026-12-09", completedAt: at("2026-12-09T01:00:00Z") },
    { userId: "kid-a", lessonNo: 2, completedOn: "2026-12-10", completedAt: at("2026-12-10T01:00:00Z") },
    { userId: "kid-c", lessonNo: 1, completedOn: "2026-12-09", completedAt: at("2026-12-09T02:00:00Z") },
    { userId: "trial-1", lessonNo: 1, completedOn: "2026-11-01", completedAt: at("2026-11-01T02:00:00Z") }, // 14日より 前
  ],
  stepReaches: [
    // kid-a: L2 を さいごまで、L3 は クイズで 止まった
    ...["teacher_video", "flashcards", "tpr", "phonics", "school_expressions", "pronunciation", "quiz", "speed_listening"].map((kind, step) => ({ userId: "kid-a", lessonNo: 2, step, kind, reachedAt: at("2026-12-10T00:30:00Z") })),
    ...["teacher_video", "flashcards", "tpr", "phonics", "school_expressions", "pronunciation", "quiz"].map((kind, step) => ({ userId: "kid-a", lessonNo: 3, step, kind, reachedAt: at("2026-12-10T02:00:00Z") })),
    // kid-b: L1 の 発音で 止まった
    ...["teacher_video", "flashcards", "tpr", "phonics", "school_expressions", "pronunciation"].map((kind, step) => ({ userId: "kid-b", lessonNo: 1, step, kind, reachedAt: at("2026-12-08T10:00:00Z") })),
    // おためし: L1 の 先生で 止まった
    { userId: "trial-1", lessonNo: 1, step: 0, kind: "teacher_video", reachedAt: at("2026-12-10T00:00:00Z") },
    { userId: "kid-b", lessonNo: 1, step: 99, kind: "bogus", reachedAt: at("2026-12-08T10:00:00Z") },
  ],
  coinEvents: [{ userId: "kid-c", createdAt: at("2026-12-10T00:00:00Z") }],
  testDays: [{ userId: "kid-b", takenOn: "2026-12-10" }],
  speaking: [
    { userId: "kid-a", questionType: "speak_check", correct: true, answer: "tries=1 mode=mic heard=hello", createdAt: at("2026-12-10T00:40:00Z") },
    { userId: "kid-a", questionType: "speak_check", correct: true, answer: "tries=3 mode=mic heard=cat", createdAt: at("2026-12-10T00:41:00Z") },
    { userId: "kid-b", questionType: "speak_check", correct: false, answer: "tries=3 mode=skip", createdAt: at("2026-12-08T10:10:00Z") },
    { userId: "kid-b", questionType: "speak_self", correct: true, answer: "tries=0 mode=self", createdAt: at("2026-12-08T10:11:00Z") },
    { userId: "kid-c", questionType: "speak_check", correct: true, answer: "tries=1 mode=mic", createdAt: at("2026-10-01T00:00:00Z") },
  ],
  feedback: [
    { id: "f2", parentId: "par-1", userId: "kid-a", page: "lesson_end", path: "/lesson/2", lessonNo: 2, rating: 4, message: "楽しそうでした", device: "phone", createdAt: at("2026-12-10T01:30:00Z") },
    { id: "f1", parentId: null, userId: null, page: "parent", path: "/parent", lessonNo: null, rating: null, message: "マイクの許可が分かりにくい", device: "tablet", createdAt: at("2026-12-09T01:30:00Z") },
    { id: "f0", parentId: "par-2", userId: null, page: "parent", path: "/parent", lessonNo: null, rating: 2, message: null, device: "pc", createdAt: at("2026-12-08T01:30:00Z") },
  ],
});

describe("buildAdminStats", () => {
  const s = buildAdminStats(raw(), NOW);

  it("全体の 数", () => {
    expect(s.today).toBe("2026-12-10");
    expect(s.totals).toMatchObject({ families: 3, familiesWithChildren: 2, children: 3, trialLearners: 2, feedbackCount: 3, lessonsCompleted14d: 3 });
    expect(s.totals.averageRating).toBe(3);
    // きょう: kid-a（ステップ・完了）・kid-b（テスト）・kid-c（コイン）
    expect(s.totals.activeChildrenToday).toBe(3);
    expect(s.totals.activeChildren7d).toBe(3);
  });

  it("日ごと（14日・古い 順。おためしは べつに 数える）", () => {
    expect(s.daily).toHaveLength(14);
    expect(s.daily[0]!.date).toBe("2026-11-27");
    const d10 = s.daily.find((d) => d.date === "2026-12-10")!;
    expect(d10).toEqual({ date: "2026-12-10", activeChildren: 3, activeTrial: 1, lessonsCompleted: 1 });
    expect(s.daily.find((d) => d.date === "2026-12-09")).toMatchObject({ activeChildren: 2, lessonsCompleted: 2 });
    expect(lastDays("2026-03-01", 3)).toEqual(["2026-02-27", "2026-02-28", "2026-03-01"]);
  });

  it("お子さまごと（いちばん先・止まって いる ところ・発音）。記号は ハッシュ", () => {
    const a = s.children.find((c) => c.nickname === "はるくん")!;
    expect(a).toMatchObject({ completedLessons: 2, furthestLesson: 2, lastActive: "2026-12-10", streakDays: 3, stoppedAt: { lessonNo: 3, kind: "quiz", labelJa: "確認クイズ" } });
    expect(a.speaking).toMatchObject({ micTotal: 2, micSuccess: 2, micFirstTry: 1, rate: 1, firstTryRate: 0.5 });
    expect(a.anonId).toBe(anonId("C", "kid-a"));
    expect(a.anonId).toMatch(/^C-[0-9a-f]{6}$/);
    expect(a.familyAnonId).toBe(anonId("F", "par-1"));
    const b = s.children.find((c) => c.nickname === "りこちゃん")!;
    expect(b.stoppedAt).toMatchObject({ lessonNo: 1, kind: "pronunciation" });
    expect(b.speaking).toMatchObject({ micTotal: 1, micSuccess: 0, selfReported: 1, rate: 0 });
    expect(s.children.find((c) => c.nickname === "そら")!.stoppedAt).toBeNull();
    expect(s.children[0]!.nickname).toBe("はるくん"); // 進んで いる 順
    expect(JSON.stringify(s)).not.toContain("kid-a");
    expect(JSON.stringify(s)).not.toContain("par-1");
  });

  it("ステップごとの 到達と 止まり（知らない 種類は すてる）", () => {
    expect(s.funnel.started).toBe(4); // kid-a L2・L3、kid-b L1、trial L1
    expect(s.funnel.completed).toBe(2); // kid-a L2 と trial L1（完了が 記録より 前でも 完了は 完了）
    const by = Object.fromEntries(s.funnel.steps.map((x) => [x.kind, x]));
    expect(by.teacher_video).toMatchObject({ reached: 4, stoppedHere: 0 });
    expect(by.pronunciation).toMatchObject({ reached: 3, stoppedHere: 1 });
    expect(by.quiz).toMatchObject({ reached: 2, stoppedHere: 1 });
    expect(by.speed_listening).toMatchObject({ reached: 1, stoppedHere: 0 });
    expect(by.conversation).toMatchObject({ reached: 0 });
    const l1 = s.lessons.find((l) => l.lessonNo === 1)!;
    expect(l1.started).toBe(2);
    expect(l1.completed).toBe(1);
    expect(l1.stopped.map((x) => `${x.kind}:${x.count}`)).toEqual(["pronunciation:1"]);
    expect(s.lessons.map((l) => l.lessonNo)).toEqual([1, 2, 3]);
  });

  it("発音の 成功率（全期間・直近14日）", () => {
    expect(s.speaking.all).toMatchObject({ micTotal: 4, micSuccess: 3, micFirstTry: 2, selfReported: 1, rate: 0.75, firstTryRate: 0.5 });
    expect(s.speaking.last14).toMatchObject({ micTotal: 3, micSuccess: 2 });
    expect(speakingStats([]).rate).toBeNull();
  });

  it("ご意見（記号・日本語の 場所と 端末）", () => {
    expect(s.feedback.map((f) => f.id)).toEqual(["f2", "f1", "f0"]);
    expect(s.feedback[0]).toMatchObject({ pageJa: "レッスンのおわり", deviceJa: "スマホ", lessonNo: 2, rating: 4, familyAnonId: anonId("F", "par-1"), childAnonId: anonId("C", "kid-a") });
    expect(s.feedback[1]).toMatchObject({ pageJa: "おうちの方のページ", deviceJa: "タブレット", familyAnonId: null, childAnonId: null });
  });

  it("画面: 数字・グラフ・表・ご意見が 出る。生の id は 出ない。ていねいな 日本語", () => {
    const h = renderToStaticMarkup(<AdminDashboard stats={s} />);
    for (const w of ["運営ページ", "ご登録のご家庭", "毎日学習したお子さま", "1日のレッスン完了数", "お子さまごとの進み具合", "どこで止まったか", "「いってみよう」", "ご意見", "表で見る", "マイクの許可が分かりにくい", "はるくん", "L3・確認クイズ", "75%", "ログアウト"]) {
      expect(h).toContain(w);
    }
    expect(h).toContain('role="img"');
    expect(h).not.toContain("kid-a");
    expect(h).not.toContain("par-1");
    expect(h).not.toContain("heard=");
    expect(h).not.toContain("<script");
  });
  it("空の DB でも 描ける", () => {
    const empty = buildAdminStats({ families: 0, children: [], trialLearners: 0, completions: [], stepReaches: [], coinEvents: [], testDays: [], speaking: [], feedback: [] }, NOW);
    expect(empty.totals.averageRating).toBeNull();
    const h = renderToStaticMarkup(<AdminDashboard stats={empty} />);
    expect(h).toContain("まだお子さまの登録はありません");
    expect(h).toContain("まだご意見はありません");
  });
});

// ---------------------------------------------------------------------------
// ステップの 到達
// ---------------------------------------------------------------------------
const step = async (lessonNo: string, body: unknown) => {
  const res = await stepPost(new Request(`http://x/api/lessons/${lessonNo}/step`, { method: "POST", body: JSON.stringify(body) }), { params: Promise.resolve({ lessonNo }) });
  return { status: res.status, body: await res.json() };
};

describe("POST /api/lessons/:n/step", () => {
  it("1人・1レッスン・1ステップに 1行", async () => {
    expect((await step("3", { step: 2, kind: "tpr" })).body).toMatchObject({ ok: true, saved: true });
    await step("3", { step: 2, kind: "tpr" });
    expect(reaches).toEqual([{ userId: "u1", lessonNo: 3, step: 2, kind: "tpr" }]);
  });
  it("形が ちがえば 400・ない レッスンは 404", async () => {
    expect((await step("3", { step: 2, kind: "dance" })).status).toBe(400);
    expect((await step("3", { step: -1, kind: "tpr" })).status).toBe(400);
    expect((await step("999999", { step: 0, kind: "tpr" })).status).toBe(404);
    expect(reaches).toHaveLength(0);
  });
  it("学習者が いない・DB が 止まって いる → 保存しない（エラーにも しない）", async () => {
    learner = { userId: "no-learner", kind: "none" };
    expect((await step("3", { step: 0, kind: "teacher_video" })).body).toMatchObject({ ok: true, saved: false });
    learner = { userId: "u1", kind: "child" };
    dbUp = false;
    expect((await step("3", { step: 0, kind: "teacher_video" })).body).toMatchObject({ ok: true, saved: false });
    expect(reaches).toHaveLength(0);
  });
});
