/**
 * 改善ループ 126（オーナーの きめた こと 12/22「漢字は 子どもの 学年で」）:
 *  1. かなモードは 子どもの いまの 学年で きまる（小1・小2 = かな・小3〜6 = 漢字。レッスンの 番号では ない）
 *  2. 学年が わからない（おためし・学年未設定）ときだけ いままでどおり レッスン（L400 まで かな）
 *  3. 4月に 学年が 1つ すすむと（2年 → 3年）漢字の 文に なる
 *  4. 「だれが あそぶ？」の まえ（子を えらんで いない）は、ひとりでも かなの 子が いれば かな
 *  5. 1・2年の 子は L401 いこうの かいわでも タイプしない（ConversationStep）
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
const kanaMode = await import("@/app/api/kana-mode/route");
const { resetAllLimiters } = await import("@/lib/auth/rateLimit");
const { isKanaFor, isKanaLesson, KANA_MAX_GRADE } = await import("@/lib/kana");
const { KanaModeResponseSchema } = await import("@/lib/api/contracts");

type AnyHandler = (req: Request, ctx: never) => Promise<Response>;
async function call(handler: AnyHandler, method: string, body?: unknown, params: Record<string, string> = {}) {
  const req = new Request("http://localhost:3000/api/test", { method, headers: { "content-type": "application/json" }, body: body === undefined ? undefined : JSON.stringify(body) });
  const res = await handler(req, { params: Promise.resolve(params) } as never);
  return { status: res.status, body: JSON.parse(await res.text()) };
}

async function parent() {
  expect((await call(register.POST, "POST", { email: "k@example.com", password: "passw0rd-x", pin: "1234" })).status).toBe(201);
}
async function addChild(nickname: string, schoolGrade: number, cleared: number): Promise<string> {
  const r = await call(children.POST, "POST", { nickname, schoolGrade });
  expect(r.status).toBe(201);
  const id = r.body.child.id as string;
  for (let lessonNo = 1; lessonNo <= cleared; lessonNo++) db.table("lessonProgress").push({ userId: id, lessonNo, status: "COMPLETED", completedOn: "2026-01-01", completedAt: new Date(0) });
  return id;
}
async function pick(id: string) {
  expect((await call(select.POST, "POST", undefined, { id })).status).toBe(200);
}

beforeEach(() => { db.reset(); jar.clear(); resetAllLimiters(); });

describe("isKanaFor（学年で きめる）", () => {
  it("学年が わかる: 0〜2 は かな、3〜6 は 漢字（レッスンの 番号は みない）", () => {
    expect(KANA_MAX_GRADE).toBe(2);
    for (const lesson of [1, 300, 400, 401, 1200]) {
      expect(isKanaFor(0, lesson)).toBe(true);
      expect(isKanaFor(1, lesson)).toBe(true);
      expect(isKanaFor(2, lesson)).toBe(true);
      expect(isKanaFor(3, lesson)).toBe(false);
      expect(isKanaFor(6, lesson)).toBe(false);
    }
  });
  it("学年が わからない: いままでどおり レッスン（L400 まで かな）", () => {
    for (const lesson of [1, 400, 401, 900]) {
      expect(isKanaFor(null, lesson)).toBe(isKanaLesson(lesson));
      expect(isKanaFor(undefined, lesson)).toBe(isKanaLesson(lesson));
    }
  });
});

describe("GET /api/kana-mode", () => {
  it("5年の 子は L3 でも 漢字の 文", async () => {
    await parent();
    await pick(await addChild("たろう", 5, 2));
    expect((await call(kanaMode.GET, "GET")).body).toEqual({ success: true, currentLesson: 3, kana: false, schoolGrade: 5 });
  });

  it("3年の 子も L1 から 漢字の 文", async () => {
    await parent();
    await pick(await addChild("みお", 3, 0));
    expect((await call(kanaMode.GET, "GET")).body).toMatchObject({ currentLesson: 1, kana: false, schoolGrade: 3 });
  });

  it("1年の 子は L501 でも かな", async () => {
    await parent();
    await pick(await addChild("めい", 1, 500));
    expect((await call(kanaMode.GET, "GET")).body).toMatchObject({ currentLesson: 501, kana: true, schoolGrade: 1 });
  });

  it("4月に 2年 → 3年 に なると 漢字の 文（DB の 数字は 登録した 年度の 学年）", async () => {
    await parent();
    const id = await addChild("そら", 2, 10);
    const u = db.table("user").find((r) => r.id === id)!;
    u.createdAt = new Date(Date.now() - 400 * 86_400_000); // 去年度に 2年で 登録
    u.schoolGrade = 2;
    await pick(id);
    expect((await call(kanaMode.GET, "GET")).body).toMatchObject({ kana: false, schoolGrade: 3 });
  });

  it("子を えらぶ まえ: ひとりでも 1・2年の 子が いれば かな・みんな 3年 いじょう なら 漢字", async () => {
    await parent();
    await addChild("あに", 5, 30);
    expect((await call(kanaMode.GET, "GET")).body).toMatchObject({ currentLesson: 31, kana: false, schoolGrade: null });
    await addChild("いもうと", 2, 3);
    expect((await call(kanaMode.GET, "GET")).body).toMatchObject({ currentLesson: 4, kana: true, schoolGrade: null });
  });

  it("おためし（学年なし・だれも いない）は いままでどおり L1 の かな", async () => {
    expect((await call(kanaMode.GET, "GET")).body).toMatchObject({ currentLesson: 1, kana: true });
  });

  it("契約: 学年が ない まえの 形の こたえも よめる（schoolGrade は null）", () => {
    const old = KanaModeResponseSchema.parse({ currentLesson: 5, kana: true });
    expect(old.kana).toBe(true);
    expect(old.schoolGrade ?? null).toBeNull();
  });
});

describe("画面の きまり（ソース）", () => {
  const conv = readFileSync("src/components/lesson/ConversationStep.tsx", "utf8");
  const player = readFileSync("src/components/lesson/LessonPlayer.tsx", "utf8");
  const provider = readFileSync("src/lib/kana/KanaMode.tsx", "utf8");
  it("かいわ: 1・2年（かなモード）の 子は L401 いこうも タイプしない", () => {
    expect(conv).toMatch(/noTyping = \(lessonNo <= KANA_MAX_LESSON \|\| kanaChild\)/);
  });
  it("レッスン: 学年が わかる 子は 学年だけ（L400 までの きまりは 学年が ない ときだけ）", () => {
    expect(player).toMatch(/kanaMode\.kana \|\| \(\(kanaMode\.schoolGrade \?\? null\) === null && lesson\.lessonNo <= KANA_MAX_LESSON\)/);
  });
  it("ブラウザ: サーバーが きめた kana を つかい、おぼえる（レッスンで きめなおさない）", () => {
    expect(provider).toMatch(/kana: r\.data\.kana/);
    expect(provider).not.toMatch(/isKanaLesson\(/);
  });
});
