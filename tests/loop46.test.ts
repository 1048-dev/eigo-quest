/**
 * 改善ループ 46:
 *  1. 200もじを こえる こたえが 1つ あると、レッスン・テストの きろくが ぜんぶ ことわられた
 *  2. DB が いっしゅん とまると、ログインした 子に Lesson 1 からの マップを「せいこう」として かえした
 *  3. おたからの おしらせが「あとで」で とまらない（いちど ちょうせんした あと）
 */
import { beforeEach, describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import { CookieJar, FakeDb } from "./helpers/fakePrisma";

const db = new FakeDb();
const jar = new CookieJar();
vi.mock("next/headers", () => ({ cookies: async () => jar }));
vi.mock("@/lib/db", () => ({ prisma: db.client(), isDbUp: async () => true, markDbDown: () => {} }));

const register = await import("@/app/api/auth/register/route");
const children = await import("@/app/api/children/route");
const select = await import("@/app/api/children/[id]/select/route");
const map = await import("@/app/api/map/route");
const kanaMode = await import("@/app/api/kana-mode/route");
const complete = await import("@/app/api/lessons/[lessonNo]/complete/route");
const testStart = await import("@/app/api/tests/[assessmentId]/start/route");
const testSubmit = await import("@/app/api/tests/[assessmentId]/submit/route");
const { resolveLearner, NO_LEARNER_ID } = await import("@/lib/auth");
const { resetAllLimiters } = await import("@/lib/auth/rateLimit");
const { dismissTreasureAlert, getOrCreateTreasureAlert } = await import("@/lib/services/progressService");
const { ANSWER_MAX, clipAnswer } = await import("@/lib/domain/clipAnswer");
const { canResend } = await import("@/lib/api/client");
const { ALL_ITEMS } = await import("@/lib/curriculum");
const { localDate } = await import("@/lib/domain/dates");

type AnyHandler = (req: Request, ctx: never) => Promise<Response>;
async function call(handler: AnyHandler, method: string, body?: unknown, params: Record<string, string> = {}) {
  const req = new Request("http://localhost:3000/api/test", { method, headers: { "content-type": "application/json" }, body: body === undefined ? undefined : JSON.stringify(body) });
  const res = await handler(req, { params: Promise.resolve(params) } as never);
  return { status: res.status, body: JSON.parse(await res.text()) };
}

/** 保護者が 登録して、レッスン 3 まで クリアした 子を えらんだ ところ */
async function loggedInChild(): Promise<string> {
  expect((await call(register.POST, "POST", { email: "a@example.com", password: "passw0rd-x", pin: "1234" })).status).toBe(201);
  const id = (await call(children.POST, "POST", { nickname: "たろう", schoolGrade: 5 })).body.child.id as string;
  expect((await call(select.POST, "POST", undefined, { id })).status).toBe(200);
  for (const lessonNo of [1, 2, 3]) db.table("lessonProgress").push({ userId: id, lessonNo, status: "COMPLETED", completedOn: "2026-01-01", completedAt: new Date(0) });
  return id;
}

/** つぎの 1回だけ ログインの 読みこみが しっぱいする（そのあとは ふつう） */
function blipOnce() {
  const orig = db.table.bind(db);
  let left = 1;
  db.table = (name: string) => {
    if (name === "session" && left-- > 0) throw Object.assign(new Error("Server has closed the connection."), { name: "PrismaClientKnownRequestError", code: "P1017" });
    return orig(name);
  };
  return () => { db.table = orig; };
}

beforeEach(() => { db.reset(); jar.clear(); resetAllLimiters(); });

describe("ながい こたえ", () => {
  it("clipAnswer: 200もじまで・絵文字を はんぶんに しない・DB に 入らない もじを のぞく", () => {
    expect(clipAnswer("cat")).toBe("cat");
    expect(clipAnswer("a".repeat(5000))).toHaveLength(ANSWER_MAX);
    expect([...clipAnswer("😀".repeat(300))]).toHaveLength(ANSWER_MAX);
    expect(clipAnswer("a\u0000b\ud83d")).toBe("ab");
  });

  it("レッスン: 201もじ いじょうの こたえが あっても クリアに なる", async () => {
    const id = await loggedInChild();
    const r = await call(complete.POST, "POST", {
      quizScore: 1, logs: [{ itemId: ALL_ITEMS[0].id, skill: "WRITING", questionType: "spell", correct: false, answer: "a".repeat(900) }],
    }, { lessonNo: "4" });
    expect(r.status).toBe(200);
    expect(r.body).toMatchObject({ ok: true });
    expect(db.table("lessonProgress").some((l) => l.userId === id && l.lessonNo === 4 && l.status === "COMPLETED")).toBe(true);
    expect((db.table("itemResponse")[0].answer as string).length).toBe(ANSWER_MAX);
  });

  it("テスト: ながい こたえは その 問題だけ まちがい。のこりは さいてん する", async () => {
    await loggedInChild();
    const s = await call(testStart.POST, "POST", {}, { assessmentId: "check-3" });
    expect(s.status).toBe(200);
    const qs = s.body.questions as { id: string }[];
    const r = await call(testSubmit.POST, "POST", {
      seed: s.body.seed, learnerRef: s.body.learnerRef, answers: qs.map((q) => ({ questionId: q.id, value: "a".repeat(900), responseMs: 10 })),
    }, { assessmentId: "check-3" });
    expect(r.status).toBe(200);
    expect(r.body).toMatchObject({ ok: true, passed: false });
    expect(r.body.feedback).toHaveLength(qs.length);
  });

  it("入力らんは 200もじまで", () => {
    for (const f of ["src/components/lesson/LessonSteps.tsx", "src/components/test/QuestionView.tsx"]) expect(readFileSync(f, "utf8")).toContain("<input value={text} maxLength={ANSWER_MAX}");
  });
});

describe("DB が いっしゅん とまった とき（ログインした 子）", () => {
  it("マップ: Lesson 1 からの マップを せいこうとして かえさない（offline）。つぎは ちゃんと 出る", async () => {
    await loggedInChild();
    const undo = blipOnce();
    try {
      expect((await call(map.GET, "GET")).body.offline).toBe(true);
      const ok = (await call(map.GET, "GET")).body;
      expect(ok.offline).toBeUndefined();
      expect(ok.current.lessonNo).toBeGreaterThan(0);
      expect(ok.user.nickname).toBe("たろう");
    } finally { undo(); }
  });

  it("かなモード: L1 と いわない（5・6年の 画面が かなに ならない）", async () => {
    await loggedInChild();
    const undo = blipOnce();
    try {
      expect((await call(kanaMode.GET, "GET")).body.offline).toBe(true);
      // 改善ループ 126: かなは 学年で きめる（5年の 子は L4 でも 漢字の 文）
      expect((await call(kanaMode.GET, "GET")).body).toEqual({ success: true, currentLesson: 4, kana: false, schoolGrade: 5 });
    } finally { undo(); }
  });

  it("レッスンの きろく:「まだ ひらいて いない」に ならず、もういちど おくれる", async () => {
    await loggedInChild();
    const undo = blipOnce();
    try {
      const r = await call(complete.POST, "POST", { quizScore: 1, logs: [] }, { lessonNo: "4" });
      expect(r.body.offline).toBe(true);
      expect(db.table("user").filter((u) => u.isTrial)).toHaveLength(0);
      const again = await call(complete.POST, "POST", { quizScore: 1, logs: [], retry: true }, { lessonNo: "4" });
      expect(again.body).toMatchObject({ ok: true });
      expect(again.body.offline).toBeUndefined();
    } finally { undo(); }
  });

  it("create: false（描画・ご意見）は いままでどおり「だれでもない」", async () => {
    await loggedInChild();
    const undo = blipOnce();
    try { expect(await resolveLearner({ create: false })).toEqual({ userId: NO_LEARNER_ID, kind: "none" }); } finally { undo(); }
  });
});

describe("もういちど おくれる 返事", () => {
  it("電波・5xx・こみあい・時間ぎれ は おくりなおす。ゲームの 理由（403・409）は ちがう", () => {
    for (const status of [0, 500, 503, 408, 429]) expect(canResend({ ok: false, status })).toBe(true);
    for (const status of [400, 403, 409]) expect(canResend({ ok: false, status })).toBe(false);
    expect(canResend({ ok: true, status: 200 })).toBe(false);
  });
});

describe("おたからの おしらせ", () => {
  const put = (status: string, userId = "c1") => db.table("reviewAlert").push({ id: "al1", userId, lessonNo: 2, itemIds: [], status, offeredOn: localDate(new Date()), createdAt: new Date(), expiresAt: new Date(Date.now() + 3_600_000) });

  it.each(["OFFERED", "ACCEPTED"])("%s → 「あとで」で きょうは もう 出ない", async (status) => {
    put(status);
    expect((await getOrCreateTreasureAlert("c1")).show).toBe(true);
    await dismissTreasureAlert("c1", "al1");
    expect((await getOrCreateTreasureAlert("c1")).show).toBe(false);
  });

  it("クリアずみは そのまま・ほかの 子の ものは さわらない", async () => {
    put("CLEARED");
    await dismissTreasureAlert("c1", "al1");
    expect(db.table("reviewAlert")[0].status).toBe("CLEARED");
    db.reset();
    put("ACCEPTED", "c2");
    await dismissTreasureAlert("c1", "al1");
    expect(db.table("reviewAlert")[0].status).toBe("ACCEPTED");
  });
});
