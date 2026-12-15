/**
 * FINAL 8: 課金（テストモード）を 本物の DB（使いすて 5544）＋ next start ＋ Playwright で 確認・スクリーンショット。
 * Stripe には つながない（ダミーの テストキー。申し込み画面の ボタンは おさない）。
 *
 *   npx next build && npx tsx scripts/final8-billing-screens.ts [--out docs/final/billing]
 *
 * 1. あたらしい マイグレーション（20261207090000_billing）が 本物の Postgres に 入る
 * 2. /pricing（価格は 準備中・無料体験 14日・特商法の 項目）
 * 3. 保護者 A（登録したて）: ご利用プラン ＝ 無料体験中 ＋「月額プランに申し込む」
 * 4. 保護者 B（30日前に 登録・申し込みなし）: 子どもを えらぶと 402・マップに「きかんが おわったよ」
 * 5. 保護者 C（active・解約の 予約）: 「解約の手続きずみ」と「お支払いの管理・解約」
 * 6. webhook: 署名なし → 400、正しい 署名の 関係ない イベント → 200
 * 7. 保護者 A の 退会（サブスクなし）→ 200
 */
import { createHmac } from "node:crypto";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { PrismaClient } from "@prisma/client";
import type { BrowserContext, Page } from "playwright";
import { chromium } from "./lib/browserLaunch";
import { hashSecret } from "@/lib/auth/password";
import { ensureServer, argOf } from "./lib/checkServer";

const OUT = path.resolve(argOf("out", path.join("docs", "final", "billing"))!);
mkdirSync(OUT, { recursive: true });

// ダミー（形だけ 正しい。Stripe には 送らない）
const WHSEC = "whsec_localCheckOnlyNotReal";
Object.assign(process.env, {
  BILLING_ENABLED: "1",
  STRIPE_SECRET_KEY: "sk_test_localCheckOnlyNotReal",
  STRIPE_WEBHOOK_SECRET: WHSEC,
  STRIPE_PRICE_ID: "price_localCheckOnly",
  BILLING_TRIAL_DAYS: "14",
  BILLING_PRICE_JPY: "",
  BILLING_STARTS_AT: "",
  SITE_ACCESS_PASSWORD: "",
});

let failures = 0;
function check(label: string, cond: boolean, detail?: unknown) {
  console.log(`${cond ? "✔" : "✖"} ${label}${!cond && detail !== undefined ? ` — ${JSON.stringify(detail)}` : ""}`);
  if (!cond) failures++;
}

async function shot(page: Page, name: string, full = true) {
  await page.screenshot({ path: path.join(OUT, `${name}.png`), fullPage: full });
  console.log(`  📸 ${name}.png`);
}

async function noOverflow(page: Page, label: string) {
  const w = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  check(`${label}: 横に はみ出さない`, w <= 1, w);
}

async function post(page: Page, url: string, body: unknown = {}, method = "POST") {
  return page.evaluate(async ([u, b, m]) => {
    const r = await fetch(u as string, { method: m as string, headers: { "content-type": "application/json" }, body: JSON.stringify(b) });
    return { status: r.status, body: await r.json().catch(() => ({})) };
  }, [url, body, method] as const);
}

async function main() {
  const server = await ensureServer(3710, "final8");
  const prisma = new PrismaClient({ datasources: { db: { url: server.db! } } });
  const browser = await chromium.launch();
  const errors: string[] = [];
  const newPage = async (): Promise<{ ctx: BrowserContext; page: Page }> => {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, locale: "ja-JP" });
    const page = await ctx.newPage();
    page.on("console", (m) => { if (m.type() === "error" && !/status of 40[12]/.test(m.text())) errors.push(m.text()); });
    page.on("pageerror", (e) => errors.push(String(e)));
    return { ctx, page };
  };
  try {
    // 1. マイグレーション
    const cols = await prisma.$queryRaw<{ column_name: string }[]>`SELECT column_name FROM information_schema.columns WHERE table_name = 'Parent' AND column_name LIKE 'stripe%'`;
    check("マイグレーション: Parent に stripe の 列", cols.length === 2, cols);
    const ev = await prisma.$queryRaw<{ n: bigint }[]>`SELECT count(*)::bigint AS n FROM "StripeEvent"`;
    check("マイグレーション: StripeEvent", ev.length === 1);

    const stamp = Date.now();
    const password = "final8-pass-1234";
    const pin = "1357";
    const [passwordHash, pinHash] = await Promise.all([hashSecret(password), hashSecret(pin)]);
    const DAY = 86_400_000;
    const a = await prisma.parent.create({ data: { email: `final8-a-${stamp}@example.com`, passwordHash, pinHash, settings: {} } });
    const b = await prisma.parent.create({ data: { email: `final8-b-${stamp}@example.com`, passwordHash, pinHash, settings: {}, createdAt: new Date(Date.now() - 30 * DAY) } });
    const c = await prisma.parent.create({
      data: {
        email: `final8-c-${stamp}@example.com`, passwordHash, pinHash, settings: {}, createdAt: new Date(Date.now() - 40 * DAY),
        stripeCustomerId: `cus_final8${stamp}`, stripeSubscriptionId: `sub_final8${stamp}`, subscriptionStatus: "ACTIVE", planId: "price_localCheckOnly",
        currentPeriodEnd: new Date(Date.now() + 20 * DAY), cancelAtPeriodEnd: true,
      },
    });
    await prisma.user.create({ data: { parentId: a.id, nickname: "ミオ", schoolGrade: 3, friendCode: `F8A-${stamp % 10000}` } });
    const bKid = await prisma.user.create({ data: { parentId: b.id, nickname: "レン", schoolGrade: 1, friendCode: `F8B-${stamp % 10000}` } });
    await prisma.user.create({ data: { parentId: c.id, nickname: "ユイ", schoolGrade: 4, friendCode: `F8C-${stamp % 10000}` } });

    const login = async (page: Page, email: string) => {
      await page.goto(server.base + "/welcome", { waitUntil: "domcontentloaded" });
      const r = await post(page, "/api/auth/login", { email, password });
      check(`ログイン ${email.split("-")[1]}`, r.status === 200, r.status);
      const v = await post(page, "/api/parent/verify-pin", { pin });
      check(`暗証番号 ${email.split("-")[1]}`, v.status === 200, v.status);
    };
    const openPlan = async (page: Page) => {
      await page.goto(server.base + "/parent#cancel", { waitUntil: "domcontentloaded" });
      await page.getByText("ご利用プラン").first().waitFor({ timeout: 30_000 });
      await page.locator("[data-testid=plan-label]").waitFor({ timeout: 30_000 });
      await page.locator("#cancel").scrollIntoViewIfNeeded();
      await page.waitForTimeout(300);
    };

    // 2. 料金ページ
    {
      const { ctx, page } = await newPage();
      await page.goto(server.base + "/pricing", { waitUntil: "domcontentloaded" });
      await page.getByText("料金プラン").first().waitFor({ timeout: 30_000 });
      const text = await page.locator("body").innerText();
      check("/pricing: 価格は 準備中", text.includes("【価格は準備中】"));
      check("/pricing: 無料体験 14日", text.includes("14日間は無料"));
      for (const l of ["支払い方法", "支払い時期", "契約期間", "解約", "返金"]) check(`/pricing: ${l}`, text.includes(l));
      check("/pricing: 試験公開の おしらせは 出ない（課金 有効）", !text.includes("試験公開中のため"));
      await noOverflow(page, "/pricing");
      await shot(page, "01-pricing");
      await ctx.close();
    }

    // 3. 保護者 A（無料体験中）
    {
      const { ctx, page } = await newPage();
      await login(page, a.email!);
      const s = await page.evaluate(async () => (await fetch("/api/billing/status")).json());
      check("A: 状態 = trial・申し込める", s.billing?.kind === "trial" && s.billing?.canCheckout === true && s.billing?.daysLeft === 14, s.billing);
      await openPlan(page);
      const label = await page.locator("[data-testid=plan-label]").innerText();
      check("A: 無料体験中（あと14日）", label.includes("無料体験中") && label.includes("あと14日"), label);
      check("A: 申し込みボタン", await page.getByRole("button", { name: /月額プランに申し込む/ }).isVisible());
      check("A: テストモードの しるし", await page.getByText("テストモード（実際の請求はありません）").isVisible());
      await noOverflow(page, "A /parent");
      await shot(page, "02-parent-trial", false);
      // 7. 退会（サブスクなし → Stripe を よばずに 消える）
      const del = await post(page, "/api/parent/account", { password }, "DELETE");
      check("A: 退会できる（サブスクなし）", del.status === 200, del);
      await ctx.close();
    }

    // 4. 保護者 B（無料体験が おわった）
    {
      const { ctx, page } = await newPage();
      await login(page, b.email!);
      const sel = await post(page, `/api/children/${bKid.id}/select`);
      check("B: 子どもを えらぶと 402 PLAN_REQUIRED", sel.status === 402 && sel.body.code === "PLAN_REQUIRED", sel);
      await openPlan(page);
      const label = await page.locator("[data-testid=plan-label]").innerText();
      check("B: 無料体験期間が終わりました", label.includes("無料体験期間が終わりました"), label);
      await shot(page, "03-parent-ended", false);
      // すでに えらばれていた 子（期限の 前に えらんだ）→ マップに おしらせ・クエストは 出ない
      await prisma.session.updateMany({ where: { parentId: b.id }, data: { selectedChildId: bKid.id } });
      await page.goto(server.base + "/map", { waitUntil: "domcontentloaded" });
      await page.getByText("むりょうの きかんが おわったよ").waitFor({ timeout: 30_000 });
      check("B: マップに おしらせ", true);
      check("B: しゅっぱつ ボタンは 出ない", (await page.getByRole("link", { name: "しゅっぱつ！" }).count()) === 0);
      await noOverflow(page, "B /map");
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(300);
      await shot(page, "04-map-locked", false);
      await ctx.close();
    }

    // 5. 保護者 C（active・解約の 予約）
    {
      const { ctx, page } = await newPage();
      await login(page, c.email!);
      await openPlan(page);
      const label = await page.locator("[data-testid=plan-label]").innerText();
      check("C: 解約の手続きずみ", label.includes("解約の手続きずみ"), label);
      check("C: お支払いの管理・解約 ボタン", await page.getByRole("button", { name: /お支払いの管理・解約/ }).isVisible());
      check("C: 申し込みボタンは 出ない", (await page.getByRole("button", { name: /月額プランに申し込む/ }).count()) === 0);
      check("C: やめる前に に 月額プランだけ やめる 案内", await page.getByText("月額プランだけをやめる").isVisible());
      await shot(page, "05-parent-active-canceling", false);
      await ctx.close();
    }

    // 6. webhook（Origin なしの サーバー間 リクエスト）
    {
      const raw = JSON.stringify({ id: `evt_final8_${stamp}`, type: "customer.created", data: { object: { id: "cus_x" } } });
      const bad = await fetch(server.base + "/api/stripe/webhook", { method: "POST", headers: { "content-type": "application/json" }, body: raw });
      check("webhook: 署名なし → 400", bad.status === 400, bad.status);
      const t = Math.floor(Date.now() / 1000);
      const sig = `t=${t},v1=${createHmac("sha256", WHSEC).update(`${t}.${raw}`).digest("hex")}`;
      const ok = await fetch(server.base + "/api/stripe/webhook", { method: "POST", headers: { "content-type": "application/json", "stripe-signature": sig }, body: raw });
      const okBody = await ok.json();
      check("webhook: 正しい 署名 → 200（関係ない イベントは ignored）", ok.status === 200 && okBody.ignored === true, { status: ok.status, okBody });
    }

    check("コンソールエラー 0", errors.length === 0, errors.slice(0, 5));
  } finally {
    await browser.close();
    await prisma.$disconnect();
    await server.stop();
  }
  console.log(failures === 0 ? "\nFINAL 8 billing screens: OK" : `\nFINAL 8 billing screens: ${failures} failures`);
  process.exitCode = failures === 0 ? 0 : 1;
}

main().catch((e) => { console.error(e); process.exitCode = 1; });
