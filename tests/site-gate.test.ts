/**
 * run13 Phase 3: 試験公開の 合い言葉ゲート（src/middleware.ts・src/lib/siteGate.ts・/api/site-gate）
 *  - SITE_ACCESS_PASSWORD が 空なら 何も かわらない
 *  - 入って いれば 画面は 合い言葉の ページ（401）、API は 401 の JSON。health・LINE webhook・cron は 通す
 *  - 合い言葉が 合えば 署名つきの httpOnly cookie（30日）→ それで 通れる。にせの cookie・期限切れ・合い言葉の 変更後は 通れない
 *  - 同じ IP から 15分に 10回まで・合い言葉は 答えにも ログにも 出ない
 */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { FakeDb } from "./helpers/fakePrisma";

const db = new FakeDb();
vi.mock("@/lib/db", () => ({ prisma: db.client(), isDbUp: async () => false, markDbDown: () => {} }));

const { middleware, config } = await import("@/middleware");
const gateRoute = await import("@/app/api/site-gate/route");
const gate = await import("@/lib/siteGate");
const { resetAllLimiters } = await import("@/lib/auth/rateLimit");

const BASE = "https://app.example.test";
const PASSWORD = "kirin-ringo-7Hq2-sora-umi-31";

function req(path: string, init: { method?: string; cookie?: string; headers?: Record<string, string>; body?: string } = {}) {
  const headers: Record<string, string> = { host: "app.example.test", ...(init.headers ?? {}) };
  if (init.cookie) headers.cookie = init.cookie;
  return new NextRequest(`${BASE}${path}`, { method: init.method ?? "GET", headers, body: init.body });
}

function postGate(fields: Record<string, string>, ip = "203.0.113.5") {
  return new Request(`${BASE}/api/site-gate`, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded", "x-forwarded-for": ip, origin: BASE, host: "app.example.test" },
    body: new URLSearchParams(fields).toString(),
  });
}

async function login(ip?: string): Promise<string> {
  const res = await gateRoute.POST(postGate({ password: PASSWORD, next: "/map" }, ip));
  expect(res.status).toBe(303);
  const setCookie = res.headers.get("set-cookie") ?? "";
  const m = /eq_site_gate=([^;]+)/.exec(setCookie);
  expect(m).not.toBeNull();
  return `${gate.GATE_COOKIE}=${m![1]}`;
}

beforeEach(() => {
  resetAllLimiters();
  vi.stubEnv("SITE_ACCESS_PASSWORD", PASSWORD);
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.useRealTimers();
});

describe("SITE_ACCESS_PASSWORD が 空", () => {
  it("画面も API も そのまま 通る（ふだんの 動き）。/api/site-gate は 404", async () => {
    vi.stubEnv("SITE_ACCESS_PASSWORD", "");
    for (const p of ["/", "/map", "/_next/static/chunks/main.js", "/api/dashboard"]) {
      const res = await middleware(req(p));
      expect(res.status, p).toBe(200);
      expect(res.headers.get("x-middleware-next")).toBe("1");
    }
    expect((await gateRoute.POST(postGate({ password: "x" }))).status).toBe(404);
  });

  it("空白だけでも ゲートなし", async () => {
    vi.stubEnv("SITE_ACCESS_PASSWORD", "   ");
    expect(gate.siteAccessPassword()).toBeNull();
    expect((await middleware(req("/"))).headers.get("x-middleware-next")).toBe("1");
  });

  it("CSRF の Origin 確認は いままで どおり", async () => {
    vi.stubEnv("SITE_ACCESS_PASSWORD", "");
    const res = await middleware(req("/api/dashboard", { method: "POST", headers: { origin: "https://evil.example" } }));
    expect(res.status).toBe(403);
    expect((await res.json()).code).toBe("BAD_ORIGIN");
  });
});

describe("ゲートあり", () => {
  it("middleware は すべての パスで 動く", () => {
    expect(config.matcher).toBe("/:path*");
  });

  it("画面は 合い言葉の ページ（401・キャッシュしない・検索に 出さない）。もどり先を フォームに 入れる", async () => {
    const res = await middleware(req("/lesson/12?step=2"));
    expect(res.status).toBe(401);
    expect(res.headers.get("content-type")).toContain("text/html");
    expect(res.headers.get("cache-control")).toBe("no-store");
    expect(res.headers.get("x-robots-tag")).toContain("noindex");
    const html = await res.text();
    expect(html).toContain("試験公開中です。合い言葉を入力してください");
    expect(html).toContain('action="/api/site-gate"');
    expect(html).toContain('value="/lesson/12?step=2"');
    expect(html).not.toContain(PASSWORD);
  });

  it("合い言葉の ページは Referrer-Policy: same-origin（no-referrer だと フォームの POST が Origin: null に なり 403 だった）", async () => {
    const res = await middleware(req("/welcome"));
    expect(res.headers.get("referrer-policy")).toBe("same-origin");
    // ブラウザが 同じ サイトの フォームから 送る ときの Origin なら middleware は 通す（cookie が なくても /api/site-gate は 止めない）
    const post = await middleware(req("/api/site-gate", { method: "POST", headers: { origin: BASE, "sec-fetch-site": "same-origin" } }));
    expect(post.headers.get("x-middleware-next")).toBe("1");
    const wrong = await gateRoute.POST(postGate({ password: "wrong", next: "/map" }, "203.0.113.77"));
    expect(wrong.status).toBe(401);
    expect(wrong.headers.get("referrer-policy")).toBe("same-origin");
  });

  it("JS などの ファイルも 守る", async () => {
    expect((await middleware(req("/_next/static/chunks/app.js"))).status).toBe(401);
  });

  it("API は 401 の JSON（SITE_LOCKED）", async () => {
    const res = await middleware(req("/api/dashboard"));
    expect(res.status).toBe(401);
    const body = await res.json();
    expect(body.code).toBe("SITE_LOCKED");
    expect(JSON.stringify(body)).not.toContain(PASSWORD);
  });

  it("/api/health・LINE の webhook・cron・合い言葉の API は 止めない", async () => {
    for (const p of ["/api/health", "/api/line/webhook", "/api/cron/line-monthly", "/api/cron/trial-cleanup", "/api/site-gate"]) {
      const method = p === "/api/line/webhook" || p === "/api/site-gate" ? "POST" : "GET";
      const res = await middleware(req(p, { method }));
      expect(res.headers.get("x-middleware-next"), p).toBe("1");
    }
    // にた 名前は 止める
    for (const p of ["/api/healthz", "/api/line/webhook2", "/api/cronjob", "/api/site-gate-x"]) {
      expect((await middleware(req(p))).status, p).toBe(401);
    }
  });

  it("合い言葉が 合えば cookie（httpOnly・30日）→ その cookie で 画面も API も 通れる", async () => {
    const res = await gateRoute.POST(postGate({ password: PASSWORD, next: "/map" }));
    expect(res.status).toBe(303);
    expect(res.headers.get("location")).toBe("/map");
    const setCookie = res.headers.get("set-cookie") ?? "";
    expect(setCookie).toMatch(/HttpOnly/i);
    expect(setCookie).toMatch(/SameSite=lax/i);
    expect(setCookie).toMatch(/Path=\//);
    const exp = /Expires=([^;]+)/i.exec(setCookie)![1]!;
    const days = (new Date(exp).getTime() - Date.now()) / 86_400_000;
    expect(days).toBeGreaterThan(29.9);
    expect(days).toBeLessThanOrEqual(30);
    expect(setCookie).not.toContain(PASSWORD);

    const cookie = await login();
    for (const p of ["/", "/map", "/api/dashboard"]) {
      expect((await middleware(req(p, { cookie }))).headers.get("x-middleware-next"), p).toBe("1");
    }
  });

  it("前後の 空白は 気にしない・JSON でも よい", async () => {
    expect((await gateRoute.POST(postGate({ password: `  ${PASSWORD} ` }))).status).toBe(303);
    const res = await gateRoute.POST(new Request(`${BASE}/api/site-gate`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-forwarded-for": "203.0.113.9" },
      body: JSON.stringify({ password: PASSWORD, next: "/who" }),
    }));
    expect(res.status).toBe(303);
    expect(res.headers.get("location")).toBe("/who");
  });

  it("ちがう 合い言葉は 401 の 合い言葉ページ（cookie なし）", async () => {
    for (const p of ["wrong", "", PASSWORD.slice(0, -1), `${PASSWORD}x`, PASSWORD.toUpperCase()]) {
      resetAllLimiters();
      const res = await gateRoute.POST(postGate({ password: p, next: "/map" }));
      expect(res.status, p).toBe(401);
      expect(res.headers.get("set-cookie")).toBeNull();
      const html = await res.text();
      expect(html).toContain("合い言葉が ちがいます");
      expect(html).not.toContain(PASSWORD);
    }
    const noField = await gateRoute.POST(postGate({ next: "/" }));
    expect(noField.status).toBe(401);
  });

  it("もどり先は 同じ サイトの パスだけ", async () => {
    for (const bad of ["https://evil.example/", "//evil.example", "/\\evil.example", "javascript:alert(1)", "/api/site-gate"]) {
      resetAllLimiters();
      const res = await gateRoute.POST(postGate({ password: PASSWORD, next: bad }));
      expect(res.headers.get("location"), bad).toBe("/");
    }
    expect(gate.safeNextPath("/lesson/3?x=1")).toBe("/lesson/3?x=1");
  });

  it("同じ IP から 15分に 10回まで（11回目は 429。合っていても）。ほかの IP は 入れる", async () => {
    for (let i = 0; i < 10; i++) expect((await gateRoute.POST(postGate({ password: "nope" }, "198.51.100.1"))).status).toBe(401);
    const blocked = await gateRoute.POST(postGate({ password: PASSWORD }, "198.51.100.1"));
    expect(blocked.status).toBe(429);
    expect(Number(blocked.headers.get("retry-after"))).toBeGreaterThan(0);
    expect(await blocked.text()).toContain("入力が 多すぎます");
    expect((await gateRoute.POST(postGate({ password: PASSWORD }, "198.51.100.2"))).status).toBe(303);
  });

  it("合い言葉は ログに 出ない", async () => {
    const spies = (["log", "info", "warn", "error", "debug"] as const).map((k) => vi.spyOn(console, k).mockImplementation(() => {}));
    try {
      await gateRoute.POST(postGate({ password: PASSWORD }));
      await gateRoute.POST(postGate({ password: "wrong-guess" }));
      await middleware(req("/map"));
      for (const s of spies) for (const call of s.mock.calls) expect(JSON.stringify(call)).not.toContain(PASSWORD);
    } finally {
      for (const s of spies) s.mockRestore();
    }
  });

  it("にせの cookie・こわれた cookie・期限切れ・合い言葉を かえた あとの cookie は 通れない", async () => {
    const cookie = await login();
    const value = cookie.split("=")[1]!;
    const [v, exp, sig] = value.split(".");
    const tampered = [
      `${v}.${Number(exp) + 1000}.${sig}`, // 期限を のばした
      `${v}.${exp}.${sig!.slice(0, -1)}${sig!.endsWith("A") ? "B" : "A"}`, // 署名を かえた
      "v1.9999999999999.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
      "ok",
      "",
    ];
    for (const t of tampered) expect((await middleware(req("/map", { cookie: `${gate.GATE_COOKIE}=${t}` }))).status, t).toBe(401);

    expect(await gate.verifyGateCookie(value, PASSWORD, Number(exp) + 1)).toBe(false);
    expect(await gate.verifyGateCookie(value, PASSWORD)).toBe(true);
    vi.stubEnv("SITE_ACCESS_PASSWORD", "another-password-2026-xyz");
    expect((await middleware(req("/map", { cookie }))).status).toBe(401);
  });

  it("期限が 遠すぎる 署名（30日より 先）は 受けとらない", async () => {
    const far = await gate.signGateCookie(PASSWORD, Date.now() + 90 * 86_400_000);
    expect(await gate.verifyGateCookie(far.value, PASSWORD)).toBe(false);
  });

  it("比べ方: 長さが ちがっても・型が ちがっても false", async () => {
    expect(await gate.passwordMatches(PASSWORD, PASSWORD)).toBe(true);
    expect(await gate.passwordMatches("a", PASSWORD)).toBe(false);
    expect(await gate.passwordMatches(123, PASSWORD)).toBe(false);
    expect(await gate.passwordMatches(null, PASSWORD)).toBe(false);
    expect(await gate.passwordMatches("x".repeat(5000), PASSWORD)).toBe(false);
  });

  it("フォームの もどり先は HTML で エスケープする", () => {
    const html = gate.gatePageHtml('/a"><script>x</script>');
    expect(html).not.toContain("<script>x");
    expect(html).toContain("&quot;&gt;&lt;script&gt;");
  });

  it("本番では Secure", async () => {
    vi.stubEnv("NODE_ENV", "production");
    const res = await gateRoute.POST(postGate({ password: PASSWORD }));
    expect(res.headers.get("set-cookie")).toMatch(/Secure/i);
  });
});
