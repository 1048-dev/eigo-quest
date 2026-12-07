/**
 * 改善ループ 6: おうちの方が ふつうに つかう とき。
 * 画面と 本物の DB を とおした うごきは scripts/loop6-parent.ts が たしかめる。
 */
import { beforeEach, describe, expect, it, vi } from "vitest";
import { CookieJar, FakeDb } from "./helpers/fakePrisma";

const db = new FakeDb();
const jar = new CookieJar();
vi.mock("next/headers", () => ({ cookies: async () => jar }));
vi.mock("@/lib/db", () => ({ prisma: db.client(), isDbUp: async () => true, markDbDown: () => {} }));

const register = await import("@/app/api/auth/register/route");
const me = await import("@/app/api/auth/me/route");
const children = await import("@/app/api/children/route");
const child = await import("@/app/api/children/[id]/route");
const select = await import("@/app/api/children/[id]/select/route");
const verifyPin = await import("@/app/api/parent/verify-pin/route");
const settings = await import("@/app/api/parent/settings/route");
const overview = await import("@/app/api/parent/overview/route");
const report = await import("@/app/api/parent/report/route");
const forgot = await import("@/app/api/auth/password-reset/request/route");
const { resetAllLimiters } = await import("@/lib/auth/rateLimit");
const { touchPinUnlock } = await import("@/lib/auth/session");
const { canSendMail } = await import("@/lib/mail");
const { getRanking } = await import("@/lib/services/progressService");
const { publicRankingRows } = await import("@/lib/services/rankingPrivacy");

type AnyHandler = (req: Request, ctx: never) => Promise<Response>;
const raw = (handler: AnyHandler, method: string, body?: unknown, params: Record<string, string> = {}, query = "", headers: Record<string, string> = {}) =>
  handler(new Request(`http://localhost:3000/api/test${query}`, { method, headers: { "content-type": "application/json", ...headers }, body: body === undefined ? undefined : JSON.stringify(body) }), { params: Promise.resolve(params) } as never);
async function call(...a: Parameters<typeof raw>) {
  const res = await raw(...a);
  return { status: res.status, body: await res.json() };
}
const session = () => db.table("session")[0]!;
const agePin = (min: number) => { session().pinVerifiedAt = new Date(Date.now() - min * 60_000); };
async function family(email = "a@example.com") {
  await call(register.POST, "POST", { email, password: "passw0rd-x", pin: "1234" });
  const ids: string[] = [];
  for (const nickname of ["ハナ", "ソウ"]) ids.push((await call(children.POST, "POST", { nickname, schoolGrade: 2 })).body.child.id);
  return ids;
}

beforeEach(() => { db.reset(); jar.clear(); resetAllLimiters(); });

describe("子どもに わたしたら「おうちの方」は しまる", () => {
  it("子どもを えらぶと しまり、きょうだいの 記録を 消せない", async () => {
    const [a, b] = await family();
    expect((await call(me.GET, "GET")).body.pinUnlocked).toBe(true);
    await call(select.POST, "POST", undefined, { id: a! });
    expect((await call(me.GET, "GET")).body.pinUnlocked).toBe(false);
    expect((await call(child.DELETE, "DELETE", undefined, { id: b! })).body.code).toBe("PIN_REQUIRED");
    expect(db.table("user")).toHaveLength(2);
  });
  it("DELETE verify-pin で しめる・正しい 暗証番号で また ひらく。ログインして いなければ 401", async () => {
    await family();
    expect((await call(verifyPin.DELETE, "DELETE")).status).toBe(200);
    expect((await call(overview.GET, "GET")).body.code).toBe("PIN_REQUIRED");
    expect((await call(verifyPin.POST, "POST", { pin: "1234" })).status).toBe(200);
    expect((await call(me.GET, "GET")).body.pinUnlocked).toBe(true);
    jar.clear();
    expect((await call(verifyPin.DELETE, "DELETE")).status).toBe(401);
  });
});

describe("つかって いる あいだは しまらない", () => {
  it("9分めの 操作で のびる・10分 つかわなければ しまる", async () => {
    const [a] = await family();
    const set = (limit: number) => call(settings.PATCH, "PATCH", { dailyLessonLimit: { childId: a, limit } });
    agePin(9);
    expect((await set(2)).status).toBe(200);
    expect(Date.now() - (session().pinVerifiedAt as Date).getTime()).toBeLessThan(5000);
    agePin(11);
    expect((await set(3)).body.code).toBe("PIN_REQUIRED");
  });
  it("読んだ あとに しめられた 鍵は、のばす 処理で また あけない", async () => {
    await family();
    agePin(5);
    const read = { id: session().id as string, pinVerifiedAt: session().pinVerifiedAt as Date };
    session().pinVerifiedAt = null;
    await touchPinUnlock(read);
    expect(session().pinVerifiedAt).toBeNull();
  });
});

describe("学習レポート・6つの力", () => {
  it("タブで ひらいて 暗証番号が きれて いたら 保護者ページへ（API として よんだ ときは JSON の まま）", async () => {
    const [a] = await family();
    agePin(30);
    const q = `?child=${a}&month=2026-12`;
    const tab = await raw(report.GET, "GET", undefined, {}, q, { accept: "text/html,application/xhtml+xml" });
    expect([tab.status, tab.headers.get("location")]).toEqual([303, "/parent?pdf=retry"]);
    expect((await call(report.GET, "GET", undefined, {}, q, { accept: "*/*" })).body.code).toBe("PIN_REQUIRED");
  });
  it("6つの力を 見ても あそぶ 子は かわらない。ほかの 家の 子は 404", async () => {
    const [a, b] = await family();
    await call(select.POST, "POST", undefined, { id: a! });
    await call(verifyPin.POST, "POST", { pin: "1234" });
    const r = await call(overview.GET, "GET", undefined, {}, `?skills=${b}`);
    expect(r.status).toBe(200);
    expect(Object.keys(r.body.skills.scores)).toHaveLength(6);
    expect((await call(me.GET, "GET")).body.selectedChildId).toBe(a);
    jar.clear();
    await family("b@example.com");
    expect((await call(overview.GET, "GET", undefined, {}, `?skills=${b}`)).status).toBe(404);
  });
});

describe("メールを 送れない サーバー", () => {
  it("送れる 条件", () => {
    expect(canSendMail({ NODE_ENV: "production" })).toBe(false);
    expect(canSendMail({ NODE_ENV: "production", MAIL_PROVIDER: "outbox", VERCEL: "1" })).toBe(false);
    expect(canSendMail({ NODE_ENV: "production", MAIL_PROVIDER: "outbox" })).toBe(true);
    expect(canSendMail({ NODE_ENV: "production", RESEND_API_KEY: "x", MAIL_FROM: "a@example.com" })).toBe(true);
    expect(canSendMail({ NODE_ENV: "production", RESEND_API_KEY: "x" })).toBe(false);
    expect(canSendMail({ NODE_ENV: "development" })).toBe(true);
  });
  it("「お送りしました」と いわない。登録が あっても なくても おなじ 答え", async () => {
    await family();
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("MAIL_PROVIDER", "");
    vi.stubEnv("RESEND_API_KEY", "");
    vi.stubEnv("SMTP_URL", "");
    try {
      const yes = await call(forgot.POST, "POST", { email: "a@example.com" });
      const no = await call(forgot.POST, "POST", { email: "nobody@example.com" });
      expect(yes).toEqual(no);
      expect([yes.status, yes.body.code]).toEqual([501, "MAIL_UNAVAILABLE"]);
      expect(yes.body.error).not.toContain("お送りしました");
      expect(db.table("authToken")).toHaveLength(0);
    } finally { vi.unstubAllEnvs(); }
  });
});

describe("ランキングの「かぞく」と 顔", () => {
  const today = new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Tokyo" });
  const user = (id: string, parentId: string | null, extra = {}) => { db.table("user").push({ id, nickname: id, parentId, isTrial: parentId === null, streakDays: 3, lastStudyDate: today, avatarCharacter: "riko", ...extra }); };
  it("きょうだいだけ。おためしの 子に ほかの おためしは 出ない", async () => {
    user("hana", "p1"); user("sou", "p1"); user("yoso", "p2"); user("t1", null); user("t2", null);
    const ids = async (me: string) => (await getRanking(me, "friends", "streak")).map((r) => r.userId).sort();
    expect(await ids("hana")).toEqual(["hana", "sou"]);
    expect(await ids("t1")).toEqual(["t1"]);
  });
  it("えらんだ 顔を 出す（知らない 値は null）", () => {
    const out = publicRankingRows([{ rank: 1, userId: "a", nickname: "ハナ", value: 1, avatar: "riko" }, { rank: 2, userId: "b", nickname: "ソウ", value: 1, avatar: "x" }], "a", "national");
    expect(out.map((r) => r.avatar)).toEqual(["riko", null]);
  });
});
