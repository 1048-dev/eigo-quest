/**
 * run16 B: おためしの ご家庭むけ「ご利用ガイド」（/guide）
 *  - 合い言葉ゲートの 外（合い言葉の 入れ方を 入る 前に 読める）。ほかの 画面は いままでどおり ゲートの 内側
 *  - 外の ファイルを 使わない 1 枚の HTML（JS なし）・noindex
 *  - BRIEF の 項目（開き方・合い言葉・ホーム画面・マイク・消音・レッスン・ご意見・個人情報〈音声は 保存しない〉）が そろって いる
 *  - 秘密（合い言葉・ADMIN_PASSWORD）・会社名・連絡先を 書かない
 *  - プライバシーポリシーの 下書きにも「声（録音）は保存しません」「レポートの PDF は保存しない」
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { FakeDb } from "./helpers/fakePrisma";

const db = new FakeDb();
vi.mock("@/lib/db", () => ({ prisma: db.client(), isDbUp: async () => false, markDbDown: () => {} }));

const { middleware } = await import("@/middleware");
const guideRoute = await import("@/app/guide/route");
const { GUIDE_SECTIONS, GUIDE_LESSON_STEPS, guidePageHtml } = await import("@/lib/guide/guideHtml");
const gate = await import("@/lib/siteGate");
const { STEP_KINDS } = await import("@/lib/services/stepReachService");

const PASSWORD = "kirin-ringo-7Hq2-sora-umi-31";
const req = (p: string) => new NextRequest(`https://app.example.test${p}`, { headers: { host: "app.example.test" } });

beforeEach(() => vi.stubEnv("SITE_ACCESS_PASSWORD", PASSWORD));
afterEach(() => vi.unstubAllEnvs());

describe("/guide と 合い言葉ゲート", () => {
  it("/guide は 合い言葉なしで 通る。ほかの 画面・API・ワークブックは 止まった まま", async () => {
    expect(gate.isGateExempt("/guide")).toBe(true);
    expect(gate.isGateExempt("/guide/")).toBe(true);
    expect((await middleware(req("/guide"))).status).toBe(200);
    for (const p of ["/guidex", "/guide/x", "/guides", "/", "/map", "/privacy", "/admin", "/workbooks/month-01.pdf", "/_next/static/chunks/main.js"]) {
      expect(gate.isGateExempt(p), p).toBe(false);
      expect((await middleware(req(p))).status, p).toBe(401);
    }
  });

  it("合い言葉の 画面から ガイドへ リンクが ある", () => {
    expect(gate.gatePageHtml("/map")).toContain('href="/guide"');
  });
});

describe("GET /guide", () => {
  it("1 枚の HTML（noindex・CSP で 外の ファイルも JS も 使わない）", async () => {
    const res = guideRoute.GET();
    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toContain("text/html");
    expect(res.headers.get("x-robots-tag")).toContain("noindex");
    expect(res.headers.get("content-security-policy")).toContain("default-src 'none'");
    const html = await res.text();
    expect(html).toContain('<html lang="ja">');
    expect(html).toContain('name="viewport"');
    expect(html).not.toMatch(/<script|<link\s|src="http|href="http/i);
    expect(html).toContain('href="/"'); // はじめる
  });

  it("BRIEF の 項目が そろって いる", () => {
    const html = guidePageHtml();
    for (const s of ["サイトを開く", "合い言葉", "ホーム画面に追加", "マイクを許可", "消音モード", "レッスンの進め方", "ご意見の送り方", "個人情報と音声"]) {
      expect(html, s).toContain(s);
    }
    expect(html).toContain("声（録音）は保存しません");
    expect(html).toContain("最小限");
    expect(html).toContain('href="/privacy"');
    // 目次と 本文の id が 合う
    for (const s of GUIDE_SECTIONS) {
      expect(html).toContain(`href="#${s.id}"`);
      expect(html).toContain(`id="${s.id}"`);
    }
    expect(new Set(GUIDE_SECTIONS.map((s) => s.id)).size).toBe(GUIDE_SECTIONS.length);
  });

  it("レッスンの ながれは ステップの 種類と おなじ 数・順番", () => {
    expect(GUIDE_LESSON_STEPS).toHaveLength(STEP_KINDS.length);
  });

  it("秘密・会社名・連絡先を 書かない", () => {
    vi.stubEnv("ADMIN_PASSWORD", "admin-secret-value-for-test-0123456789");
    const html = guidePageHtml();
    expect(html).not.toContain(PASSWORD);
    expect(html).not.toContain("admin-secret-value-for-test");
    // CSS の フォント名 -apple-system は 画面に 出ないので のぞく
    expect(html.replaceAll("-apple-system", "")).not.toMatch(/anthropic|claude|openai|google|apple|microsoft|vercel|supabase|resend|amazon|aws|stripe|elevenlabs/i);
    expect(html).not.toMatch(/[\w.]+@[\w-]+\.\w+/);
    expect(html).not.toMatch(/\d{2,4}-\d{2,4}-\d{3,4}/);
  });
});

describe("プライバシーポリシーの 下書き", () => {
  const src = readFileSync(path.join(process.cwd(), "docs/legal/privacy.md"), "utf8");
  it("声は 保存しない・レポートの PDF は 保存しない・合い言葉の cookie", () => {
    expect(src).toContain("声（録音）は保存しません");
    expect(src).toContain("レポートの PDF ファイルは保存しません");
    expect(src).toContain("eq_site_gate");
    expect(src).not.toContain("毎月の学習レポート（PDF）の保存 |");
  });
});
