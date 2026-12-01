/**
 * run16 B: 保護者の「ご意見」
 *  - API: 保存できたら saved:true・おなじ clientId は 1件・DB が 止まっていたら saved:false・形が ちがえば 400・送りすぎは 429・ほかの サイトは 403
 *  - 自動で そえる もの: 画面・パス（クエリは けす）・レッスン番号・端末の 種類・保護者と 学習者の id（名前・UA・IP は 保存しない）
 *  - 画面: おうちの方のページ と レッスンの おわりに ボタンが ある
 */
import { beforeEach, describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

const rows: Record<string, unknown>[] = [];
let dbUp = true;
let failCreate: unknown = null;
let parent: { parent: { id: string } } | null = { parent: { id: "p1" } };
let learner = { userId: "u1", kind: "child" };
const feedback = {
  findUnique: vi.fn(async ({ where }: { where: { clientId: string } }) => rows.find((r) => r.clientId === where.clientId) ?? null),
  create: vi.fn(async ({ data }: { data: Record<string, unknown> }) => {
    if (failCreate) throw failCreate;
    const row = { id: `id${rows.length + 1}`, createdAt: new Date(), ...data };
    rows.push(row);
    return row;
  }),
};
vi.mock("@/lib/db", () => ({ isDbUp: async () => dbUp, markDbDown: () => {}, prisma: { feedback } }));
vi.mock("@/lib/auth", () => ({
  NO_LEARNER_ID: "no-learner",
  currentParent: async () => parent,
  resolveLearner: async () => learner,
}));

const { POST } = await import("@/app/api/feedback/route");
const { saveFeedback, cleanMessage, cleanPath } = await import("@/lib/services/feedbackService");
const { deviceFromUserAgent, detectDevice } = await import("@/lib/feedback/device");
const { resetAllLimiters } = await import("@/lib/auth/rateLimit");
const { FeedbackButton } = await import("@/components/common/FeedbackButton");

const IPHONE = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1";
const valid = (over: Record<string, unknown> = {}) => ({
  clientId: "feedback-0001", page: "lesson_end", path: "/lesson/12?x=1#y", lessonNo: 12, rating: 4, message: "子どもが楽しそうでした。", ...over,
});
const call = async (body: unknown, headers: Record<string, string> = {}) => {
  const res = await POST(new Request("http://x/api/feedback", { method: "POST", headers: { "x-forwarded-for": "1.1.1.1", "user-agent": IPHONE, ...headers }, body: JSON.stringify(body) }), undefined);
  return { status: res.status, body: await res.json() };
};

beforeEach(() => {
  rows.length = 0;
  dbUp = true;
  failCreate = null;
  parent = { parent: { id: "p1" } };
  learner = { userId: "u1", kind: "child" };
  resetAllLimiters();
});

describe("POST /api/feedback", () => {
  it("保存できたら saved:true（場所・端末・保護者と 学習者の id を そえる。UA そのものは のこさない）", async () => {
    const r = await call(valid());
    expect(r.status).toBe(200);
    expect(r.body).toMatchObject({ ok: true, saved: true });
    expect(r.body.messageJa).toContain("ありがとうございます");
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({ clientId: "feedback-0001", parentId: "p1", userId: "u1", page: "lesson_end", path: "/lesson/12", lessonNo: 12, rating: 4, message: "子どもが楽しそうでした。", device: "phone" });
    expect(JSON.stringify(rows[0])).not.toContain("Mozilla");
    expect(Object.keys(rows[0])).not.toContain("ip");
  });

  it("ログインなし（おためし）でも 送れる。学習者が いなければ null", async () => {
    parent = null;
    learner = { userId: "no-learner", kind: "none" };
    const r = await call(valid({ rating: undefined }));
    expect(r.body).toMatchObject({ ok: true, saved: true });
    expect(rows[0]).toMatchObject({ parentId: null, userId: null, rating: null });
  });

  it("評価だけ・文だけ でも よい。どちらも ない ときは 400", async () => {
    expect((await call(valid({ clientId: "feedback-r", message: undefined }))).status).toBe(200);
    expect((await call(valid({ clientId: "feedback-m", rating: undefined }))).status).toBe(200);
    const r = await call(valid({ clientId: "feedback-n", rating: undefined, message: "   " }));
    expect(r.status).toBe(400);
    expect(r.body.error).toContain("入力してください");
    expect(rows).toHaveLength(2);
  });

  it("端末の 種類は ブラウザが 送った ものを 使い、なければ User-Agent から 見わける", async () => {
    await call(valid({ clientId: "feedback-t", device: "tablet" }));
    await call(valid({ clientId: "feedback-u", device: undefined }), { "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)" });
    expect(rows.map((r) => r.device)).toEqual(["tablet", "pc"]);
  });

  it("おなじ clientId を もう一度 送っても 1件だけ", async () => {
    await call(valid());
    expect((await call(valid())).body).toMatchObject({ ok: true, saved: true });
    expect(rows).toHaveLength(1);
  });

  it("DB が 止まっていたら saved:false と ていねいな 文", async () => {
    dbUp = false;
    const r = await call(valid());
    expect(r.body).toMatchObject({ ok: true, saved: false });
    expect(r.body.messageJa).toContain("もう一度お試しください");
    expect(rows).toHaveLength(0);
  });

  it("保存の とちゅうで DB エラー → saved:false", async () => {
    failCreate = Object.assign(new Error("Can't reach database server"), { code: "P1001" });
    expect((await call(valid())).body).toMatchObject({ ok: true, saved: false });
  });

  it("形が ちがえば 400（ページ名・評価の はんい・長すぎる 文・clientId）", async () => {
    for (const bad of [valid({ page: "admin" }), valid({ rating: 0 }), valid({ rating: 6 }), valid({ rating: 3.5 }), valid({ message: "あ".repeat(1001) }), valid({ clientId: "x" }), valid({ lessonNo: 1201 })]) {
      expect((await call(bad)).status).toBe(400);
    }
    expect(rows).toHaveLength(0);
  });

  it("ほかの サイトからは 403", async () => {
    const r = await call(valid(), { origin: "https://evil.example" });
    expect(r.status).toBe(403);
    expect(rows).toHaveLength(0);
  });

  it("送りすぎは 429（10分に 10件まで）", async () => {
    for (let i = 0; i < 10; i++) expect((await call(valid({ clientId: `feedback-${1000 + i}` }))).status).toBe(200);
    const r = await call(valid({ clientId: "feedback-9999" }));
    expect(r.status).toBe(429);
    expect(r.body.code).toBe("RATE_LIMITED");
  });
});

describe("feedbackService / device", () => {
  it("同時の 2件目（P2002）は エラーに しない", async () => {
    failCreate = Object.assign(new Error("Unique constraint"), { code: "P2002" });
    expect(await saveFeedback(valid() as never, { parentId: null, userId: null, userAgent: null })).toEqual({ created: false });
  });

  it("文: 改行は のこし、制御文字・3行 以上の 空行を けす", () => {
    expect(cleanMessage("  よい\r\n\r\n\r\n\r\nです\u0007  ")).toBe("よい\n\nです");
    expect(cleanMessage("   ")).toBeUndefined();
  });

  it("パス: クエリ・# を けし、ダウンロードの トークンは かくす。へんな 文字は のこさない", () => {
    expect(cleanPath("/parent?pin=1234#x")).toBe("/parent");
    expect(cleanPath("/d/abcdefTOKEN/report")).toBe("/d/…/report");
    expect(cleanPath("javascript:alert(1)")).toBeNull();
    expect(cleanPath(undefined)).toBeNull();
  });

  it("端末の 種類", () => {
    expect(deviceFromUserAgent(IPHONE)).toBe("phone");
    expect(deviceFromUserAgent("Mozilla/5.0 (Linux; Android 14; Pixel 8) Mobile Safari")).toBe("phone");
    expect(deviceFromUserAgent("Mozilla/5.0 (Linux; Android 13; SM-X200) Safari")).toBe("tablet");
    expect(deviceFromUserAgent("Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X)")).toBe("tablet");
    expect(deviceFromUserAgent("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)")).toBe("pc");
    expect(deviceFromUserAgent(null)).toBe("unknown");
    // iPadOS は Mac と 名のる → タッチの 点で タブレット
    expect(detectDevice({ userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)", maxTouchPoints: 5 })).toBe("tablet");
    expect(detectDevice({ userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)", maxTouchPoints: 0 })).toBe("pc");
  });
});

describe("FeedbackButton", () => {
  it("レッスンの おわり: さいしょは「おうちの方へ」の 小さな ボタンだけ", () => {
    const html = renderToStaticMarkup(<FeedbackButton page="lesson_end" lessonNo={3} />);
    expect(html).toContain("おうちの方へ");
    expect(html).toContain('data-testid="feedback-open"');
    expect(html).not.toContain("feedback-form");
  });

  it("ひらいた まど: 5だんかいの 評価・自由記述・個人情報を 書かない おねがい・そえる ものの 説明", () => {
    const html = renderToStaticMarkup(<FeedbackButton page="lesson_end" lessonNo={3} initialPhase="open" />);
    expect(html).toContain("feedback-form");
    for (let n = 1; n <= 5; n++) expect(html).toContain(`feedback-rating-${n}`);
    expect(html).toContain('maxLength="1000"');
    expect(html).toContain("個人情報は書かないでください");
    expect(html).toContain("レッスン 3");
    expect(html).toContain("端末の種類");
  });

  it("おうちの方のページと レッスンの おわりの 画面に おいてある", async () => {
    const { readFileSync } = await import("node:fs");
    expect(readFileSync("src/app/parent/page.tsx", "utf8")).toMatch(/<FeedbackButton page="parent"/);
    expect(readFileSync("src/components/lesson/LessonPlayer.tsx", "utf8")).toMatch(/<FeedbackButton page="lesson_end" lessonNo=\{lesson\.lessonNo\}/);
  });
});
