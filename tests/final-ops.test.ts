/**
 * FINAL 8（その2）: セキュリティの 見なおし・エラーの きろく・運営の 道具・バックアップの 部品。
 */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { CookieJar, FakeDb } from "./helpers/fakePrisma";

const db = new FakeDb();
const jar = new CookieJar();
let dbUp = true;
vi.mock("next/headers", () => ({ cookies: async () => jar, headers: async () => new Headers() }));
vi.mock("@/lib/db", () => ({ prisma: db.client(), isDbUp: async () => dbUp, markDbDown: () => {} }));

const E = await import("@/lib/ops/errorLog");
const CE = await import("@/lib/ops/clientError");
const R = await import("@/lib/services/rankingPrivacy");
const AI = await import("@/lib/conversation/aiBudget");
const M = await import("@/lib/mail");
const I = await import("@/lib/admin/integrations");
const T = await import("@/lib/admin/tools");
const B = await import("../scripts/lib/dbBackup");
const clientErrorRoute = await import("@/app/api/client-error/route");
const { resetAllLimiters, clientIp } = await import("@/lib/auth/rateLimit");

beforeEach(() => {
  resetAllLimiters();
  dbUp = true;
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe("エラーの きろく（個人情報を 入れない）", () => {
  it("メール・トークン・クエリ・長い 数字を ふせぐ", () => {
    const s = E.scrubMessage("user taro@example.com failed at /reset-password?token=abcDEF123 with key sk_test_51Habcdefgh and id 0123456789 tok " + "a".repeat(40));
    expect(s).not.toContain("taro@example.com");
    expect(s).not.toContain("abcDEF123");
    expect(s).not.toContain("sk_test_51Habcdefgh");
    expect(s).not.toContain("0123456789");
    expect(s).not.toContain("a".repeat(40));
    expect(s).toContain("<email>");
  });
  it("Prisma の エラーは 文を のこさない（引数に こどもの こたえが 入る ことが ある）", () => {
    const err = Object.assign(new Error("Invalid `prisma.itemResponse.create()` answer: \"my name is Taro\""), { name: "PrismaClientValidationError" });
    const info = E.describeError("server", "api:test", err);
    expect(info.message).toBeNull();
    expect(info.name).toBe("PrismaClientValidationError");
  });
  it("同じ エラーは 同じ fingerprint・場所が ちがえば ちがう", () => {
    const a = E.describeError("server", "api:a", new TypeError("x is undefined"));
    const b = E.describeError("server", "api:a", new TypeError("x is undefined"));
    const c = E.describeError("server", "api:b", new TypeError("x is undefined"));
    expect(a.fingerprint).toBe(b.fingerprint);
    expect(a.fingerprint).not.toBe(c.fingerprint);
  });
  it("logError は DB の 表が ない（古い DB・テスト）ときも 何も おこさない", async () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    E.logError("server", "api:test", new Error("boom"));
    await E.flushErrorLog();
    const line = JSON.parse(String(spy.mock.calls[0]![0]));
    expect(line).toMatchObject({ level: "error", source: "server", scope: "api:test", name: "Error", message: "boom" });
  });
  it("webhook は https だけ", () => {
    expect(E.webhookUrl({ ERROR_WEBHOOK_URL: "http://example.com/x" })).toBeNull();
    expect(E.webhookUrl({ ERROR_WEBHOOK_URL: "https://hooks.slack.com/services/x" })).toContain("https://");
  });
});

describe("ブラウザの エラーの 知らせ", () => {
  it("パスの 数字・トークンを まとめ、クエリを のこさない", () => {
    expect(CE.normalizeClientPath("/lesson/12?x=1")).toBe("/lesson/[n]");
    expect(CE.normalizeClientPath("/d/AbCdEfGhIjKlMnOpQrStUvWx123/report")).toBe("/d/[token]/report");
    expect(CE.normalizeClientPath("https://evil")).toBe("/");
  });
  it("拡張機能・ネットワークの ゆれは 数えない", () => {
    expect(CE.isNoiseError("ResizeObserver loop limit exceeded")).toBe(true);
    expect(CE.isNoiseError("Failed to fetch", "TypeError")).toBe(true);
    expect(CE.isNoiseError("Cannot read properties of undefined", "TypeError")).toBe(false);
  });
  it("/api/client-error は いつも 204・へんな 本文でも 落ちない", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    dbUp = false;
    const post = (body: string) => clientErrorRoute.POST(new Request("http://localhost/api/client-error", { method: "POST", body, headers: { "content-type": "application/json" } }));
    expect((await post(JSON.stringify({ kind: "error", name: "TypeError", message: "x", path: "/map" }))).status).toBe(204);
    expect((await post("not json")).status).toBe(204);
    expect((await post("x".repeat(10_000))).status).toBe(204);
  });
});

describe("全国ランキング（こどもの 名前を かくす）", () => {
  const rows = [
    { rank: 1, userId: "u1", nickname: "はると", value: 50 },
    { rank: 2, userId: "me", nickname: "さくら", value: 40 },
  ];
  it("全国では ほかの 子は 1文字め だけ・userId を 出さない", () => {
    const out = R.publicRankingRows(rows, "me", "national");
    expect(out[0]).toEqual({ rank: 1, userId: "row-1", isMe: false, nickname: "は〇〇", value: 50, avatar: null });
    expect(out[1]).toMatchObject({ isMe: true, nickname: "さくら", userId: "me" });
    expect(JSON.stringify(out)).not.toContain("u1");
  });
  it("フレンドでは そのまま（フレンドコードで つないだ 子）", () => {
    expect(R.publicRankingRows(rows, "me", "friends")[0]!.nickname).toBe("はると");
  });
});

describe("AI の 回数の 上限", () => {
  it("キーが なければ よばない", async () => {
    vi.stubEnv("ANTHROPIC_API_KEY", "");
    expect(await AI.aiAllowed(null)).toBe(false);
  });
  it("キーが あれば よぶ・同じ IP から 10分に 120回を こえたら よばない", async () => {
    vi.stubEnv("ANTHROPIC_API_KEY", "test-key");
    dbUp = false; // メモリで 数える
    const req = new Request("http://localhost/api/conversation", { headers: { "x-forwarded-for": "203.0.113.9" } });
    let allowed = 0;
    for (let i = 0; i < 125; i++) if (await AI.aiAllowed(req)) allowed++;
    expect(allowed).toBe(120);
  });
  it("Vercel の 上では x-forwarded-for を 書きかえても IP は かわらない", () => {
    vi.stubEnv("VERCEL", "1");
    const req = new Request("http://localhost/", { headers: { "x-forwarded-for": "1.2.3.4", "x-real-ip": "198.51.100.7" } });
    expect(clientIp(req)).toBe("198.51.100.7");
  });
});

describe("本番で メールを ファイルに 書かない", () => {
  const mail = { to: "a@example.com", subject: "s", text: "t", html: "<p>t</p>" };
  it("送り方が ない 本番 → MailError（トークンを ディスクに のこさない）", async () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
    await expect(M.sendMail(mail, { env: { NODE_ENV: "production" } })).rejects.toBeInstanceOf(M.MailError);
  });
  it("Vercel の 上では MAIL_PROVIDER=outbox でも 書かない", async () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
    await expect(M.sendMail(mail, { env: { NODE_ENV: "production", MAIL_PROVIDER: "outbox", VERCEL: "1" } })).rejects.toBeInstanceOf(M.MailError);
  });
});

describe("つながりの 状態（/admin・launch:check）", () => {
  it("値を 出さない・本番で メールが ない → 要確認", () => {
    const rows = I.integrationStatus({ NODE_ENV: "production", APP_BASE_URL: "https://eigo.example.com", CRON_SECRET: "x".repeat(32), SITE_ACCESS_PASSWORD: "secret-gate-pw" });
    expect(rows.find((r) => r.key === "mail")!.level).toBe("warn");
    expect(rows.find((r) => r.key === "cron")!.level).toBe("ok");
    expect(JSON.stringify(rows)).not.toContain("secret-gate-pw");
    expect(JSON.stringify(rows)).not.toContain("x".repeat(32));
  });
  it("独自ドメインと LINE の コールバック・差出人が ちがう → 要確認", () => {
    const rows = I.integrationStatus({
      APP_BASE_URL: "https://eigo.example.com",
      RESEND_API_KEY: "re_x", MAIL_FROM: "英語クエスト <no-reply@other.com>",
      LINE_LOGIN_CHANNEL_ID: "1", LINE_LOGIN_CHANNEL_SECRET: "s", LINE_LOGIN_CALLBACK_URL: "https://eigo-quest-iota.vercel.app/api/auth/line/callback",
    });
    expect(rows.find((r) => r.key === "mail")!.level).toBe("warn");
    expect(rows.find((r) => r.key === "line-login")!.level).toBe("warn");
    expect(I.mailFromDomain("英語クエスト <no-reply@mail.example.com>")).toBe("mail.example.com");
  });
});

describe("運営の 道具", () => {
  beforeEach(() => db.reset?.());
  it("メールアドレスは ふせて 見せる", () => {
    expect(T.maskEmail("taro.yamada@example.com")).toBe("ta***@example.com");
    expect(T.maskEmail(null)).toBeNull();
  });
  it("無料体験を のばす: 今日 か いまの おわりの おそいほう ＋ N日・申し込みずみは しない", async () => {
    const parents = db.table("parent");
    const now = new Date("2026-12-06T00:00:00Z");
    parents.push({ id: "cparentaaaaaaaaaaaaaaaaaaa1", email: "a@example.com", createdAt: new Date("2026-11-01T00:00:00Z"), trialEndsAt: null, stripeSubscriptionId: null, stripeCustomerId: null, subscriptionStatus: "TRIALING", currentPeriodEnd: null, cancelAtPeriodEnd: false, planId: null });
    parents.push({ id: "cparentbbbbbbbbbbbbbbbbbbb2", email: "b@example.com", createdAt: now, trialEndsAt: null, stripeSubscriptionId: "sub_1", stripeCustomerId: "cus_1", subscriptionStatus: "ACTIVE", currentPeriodEnd: null, cancelAtPeriodEnd: false, planId: null });
    const r = await T.extendTrial("cparentaaaaaaaaaaaaaaaaaaa1", 7, now);
    expect(r.ok && r.trialEndsAt.toISOString()).toBe("2026-12-13T00:00:00.000Z"); // 11/1 ＋ 14日 は すぎて いる → 今日 ＋ 7日
    expect((await T.extendTrial("cparentbbbbbbbbbbbbbbbbbbb2", 7, now)).ok).toBe(false);
    expect((await T.extendTrial("cparentaaaaaaaaaaaaaaaaaaa1", 0, now)).ok).toBe(false);
    expect(await T.findParentId("A@example.com")).toBe("cparentaaaaaaaaaaaaaaaaaaa1");
    expect(await T.findParentId("nobody@example.com")).toBeNull();
  });
});

describe("独自ドメインへ うつす（CANONICAL_HOST）", () => {
  it("古い ドメインの 画面だけ うつす・API／POST／localhost は うつさない", async () => {
    const { canonicalRedirect } = await import("@/lib/canonicalHost");
    expect(canonicalRedirect("eigo-quest-iota.vercel.app", "/map", "GET", "eigo.example.com")).toBe("https://eigo.example.com");
    expect(canonicalRedirect("eigo.example.com", "/map", "GET", "eigo.example.com")).toBeNull();
    expect(canonicalRedirect("eigo-quest-iota.vercel.app", "/api/stripe/webhook", "POST", "eigo.example.com")).toBeNull();
    expect(canonicalRedirect("eigo-quest-iota.vercel.app", "/api/map", "GET", "eigo.example.com")).toBeNull();
    expect(canonicalRedirect("localhost:3000", "/map", "GET", "eigo.example.com")).toBeNull();
    expect(canonicalRedirect("eigo-quest-iota.vercel.app", "/map", "GET", "")).toBeNull();
  });
});

describe("バックアップの 部品", () => {
  it("暗号化して もどせる・ちがう 合い言葉は エラー", () => {
    const data = Buffer.from("hello バックアップ");
    const enc = B.encryptBuffer(data, "pass-1");
    expect(enc.includes(data)).toBe(false);
    expect(B.decryptBuffer(enc, "pass-1").toString()).toBe("hello バックアップ");
    expect(() => B.decryptBuffer(enc, "pass-2")).toThrow();
  });
  it("DateTime を Date に もどす・関連は のぞく", () => {
    const row = B.reviveRow({ id: "x", createdAt: "2026-12-06T00:00:00.000Z", settings: { a: 1 }, children: [] }, [
      { name: "id", type: "String", kind: "scalar", isList: false },
      { name: "createdAt", type: "DateTime", kind: "scalar", isList: false },
      { name: "settings", type: "Json", kind: "scalar", isList: false },
      { name: "children", type: "User", kind: "object", isList: true },
    ]);
    expect(row.createdAt).toBeInstanceOf(Date);
    expect(row.settings).toEqual({ a: 1 });
    expect("children" in row).toBe(false);
  });
  it("もどす 先は 手元の DB だけ（本番・5432 は こばむ）", () => {
    expect(() => B.assertLocalRestoreTarget("postgresql://u:p@aws-0-ap-northeast-1.pooler.supabase.com:5432/postgres")).toThrow();
    expect(() => B.assertLocalRestoreTarget("postgresql://u:p@127.0.0.1:5432/x")).toThrow();
    expect(() => B.assertLocalRestoreTarget("postgresql://u:p@127.0.0.1:5544/x")).not.toThrow();
    expect(() => B.assertBackupSource("postgresql://u:p@localhost/x")).toThrow();
    expect(B.describeDbUrl("postgresql://user:secretpw@host.example.com:6543/postgres")).toBe("host.example.com:6543/postgres");
  });
});
