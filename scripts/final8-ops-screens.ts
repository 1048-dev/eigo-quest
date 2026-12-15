/**
 * FINAL 8（その2）: 運営の 道具・エラーの きろく・ランキング・ヘッダー を 本物の DB（使いすて 5544）＋ next start ＋ Playwright で 確認。
 *
 *   npx next build && npx tsx scripts/final8-ops-screens.ts [--out docs/final/ops]
 *
 * 1. マイグレーション（20261208090000_error_event）が 本物の Postgres に 入る
 * 2. /admin: パスワード ちがい → 入れない、正しい → つながりの状態・エラー・ご家庭を さがす
 * 3. ご家庭を さがす（メール）→ ふせた メール・お子さま → 無料体験を 7日 のばす（DB）
 * 4. テストメール（手元の outbox）
 * 5. ブラウザの エラー → /api/client-error → ErrorEvent（パスは /lesson/[n]・メールは ふせる）→ /admin の 一覧
 * 6. 全国ランキング: ほかの 子は 1文字め だけ・内部の id を 出さない
 * 7. ヘッダー（HSTS・COOP・Permissions-Policy）・コンソールエラー 0・横に はみ出さない
 */
import { mkdirSync, readdirSync } from "node:fs";
import path from "node:path";
import { PrismaClient } from "@prisma/client";
import type { Page } from "playwright";
import { chromium } from "./lib/browserLaunch";
import { hashSecret } from "@/lib/auth/password";
import { ensureServer, argOf } from "./lib/checkServer";

const OUT = path.resolve(argOf("out", path.join("docs", "final", "ops"))!);
mkdirSync(OUT, { recursive: true });
const ADMIN_PW = "final8-ops-admin-password-local-only";
Object.assign(process.env, { ADMIN_PASSWORD: ADMIN_PW, SITE_ACCESS_PASSWORD: "", BILLING_ENABLED: "" });

let failures = 0;
function check(label: string, cond: boolean, detail?: unknown) {
  console.log(`${cond ? "✔" : "✖"} ${label}${!cond && detail !== undefined ? ` — ${JSON.stringify(detail)}` : ""}`);
  if (!cond) failures++;
}
async function shot(page: Page, name: string) {
  await page.screenshot({ path: path.join(OUT, `${name}.png`), fullPage: true });
  console.log(`  📸 ${name}.png`);
}

async function main() {
  const server = await ensureServer(3720, "final8-ops");
  const prisma = new PrismaClient({ datasources: { db: { url: server.db! } } });
  const browser = await chromium.launch();
  const errors: string[] = [];
  try {
    const t = await prisma.$queryRaw<{ t: string | null }[]>`SELECT to_regclass('public."ErrorEvent"')::text AS t`;
    check("マイグレーション: ErrorEvent の 表", !!t[0]?.t, t);

    const stamp = Date.now();
    const email = `final8-ops-${stamp}@example.com`;
    const parent = await prisma.parent.create({ data: { email, passwordHash: await hashSecret("final8-pass-1234"), pinHash: await hashSecret("2468"), settings: {}, createdAt: new Date(Date.now() - 20 * 86_400_000) } });
    await prisma.user.create({ data: { parentId: parent.id, nickname: "ミオ", schoolGrade: 2, friendCode: `F8O-${stamp % 10000}`, streakDays: 9 } });
    await prisma.user.create({ data: { nickname: "ソラ", schoolGrade: 4, friendCode: `F8P-${stamp % 10000}`, streakDays: 7 } });

    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, locale: "ja-JP" });
    const page = await ctx.newPage();
    page.on("console", (m) => { if (m.type() === "error" && !/status of 40[1-4]/.test(m.text())) errors.push(m.text()); });
    page.on("pageerror", (e) => errors.push(String(e)));

    // 7. ヘッダー
    const res = await page.goto(server.base + "/welcome", { waitUntil: "domcontentloaded" });
    const h = res!.headers();
    check("ヘッダー: HSTS", h["strict-transport-security"] === "max-age=63072000", h["strict-transport-security"]);
    check("ヘッダー: COOP", h["cross-origin-opener-policy"] === "same-origin", h["cross-origin-opener-policy"]);
    check("ヘッダー: Permissions-Policy", h["permissions-policy"] === "microphone=(self), camera=(), geolocation=(), payment=()", h["permissions-policy"]);

    // 6. 全国ランキング（この ブラウザは おためしの 子）
    const rank = await page.evaluate(async () => (await (await fetch("/api/ranking?scope=national&metric=streak")).json()) as { rows: { nickname: string; userId: string; isMe: boolean }[] });
    const names = rank.rows.map((r) => r.nickname);
    check("ランキング: ほかの 子は 1文字め だけ", names.includes("ミ〇〇") && names.includes("ソ〇〇") && !names.includes("ミオ"), names);
    check("ランキング: 内部の id を 出さない", rank.rows.every((r) => /^(me|row-\d+)$/.test(r.userId)), rank.rows.map((r) => r.userId));

    // 5. ブラウザの エラー
    const ce = await page.evaluate(async () => (await fetch("/api/client-error", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ kind: "error", name: "TypeError", message: "x of undefined for taro@example.com", path: "/lesson/12?a=1" }) })).status);
    check("/api/client-error → 204", ce === 204, ce);
    let row = null;
    for (let i = 0; i < 20 && !row; i++) {
      row = await prisma.errorEvent.findFirst({ where: { source: "client" } });
      if (!row) await page.waitForTimeout(250);
    }
    check("ErrorEvent: パスは /lesson/[n]・メールは ふせる", !!row && row.scope === "client:error:/lesson/[n]" && !String(row.message).includes("taro@example.com"), row);

    // 2. /admin
    await page.goto(server.base + "/admin", { waitUntil: "domcontentloaded" });
    await page.fill("#eq-admin-password", "wrong-password");
    await page.click("button[type=submit]");
    await page.waitForURL(/e=wrong/);
    check("/admin: ちがう パスワードでは 入れない", await page.getByText("パスワードが違います").isVisible());
    await page.fill("#eq-admin-password", ADMIN_PW);
    await page.click("button[type=submit]");
    await page.getByText("つながりの状態").waitFor({ timeout: 30_000 });
    check("/admin: つながりの状態", await page.getByText("月額課金").first().isVisible());
    check("/admin: エラーの 一覧に ブラウザの エラー", await page.getByText("client:error:/lesson/[n]").isVisible());
    await shot(page, "01-admin-top");

    // 3. ご家庭を さがす → のばす
    await page.fill("input[name=q]", email.toUpperCase());
    await page.getByRole("button", { name: "さがす" }).click();
    await page.waitForURL(/family=/);
    const masked = `fi***@example.com`;
    check("ご家庭: ふせた メール", await page.getByText(masked).isVisible());
    check("ご家庭: URL に メールが ない", !page.url().includes("example.com"), page.url());
    check("ご家庭: お子さま", await page.locator("#family").getByText("ミオ").isVisible());
    await page.fill("input[name=days]", "7");
    await page.getByRole("button", { name: "のばす" }).click();
    await page.waitForURL(/t=extended/);
    const p2 = await prisma.parent.findUnique({ where: { id: parent.id } });
    const expected = Date.now() + 7 * 86_400_000;
    check("無料体験を 7日 のばした（DB）", !!p2?.trialEndsAt && Math.abs(p2.trialEndsAt.getTime() - expected) < 10 * 60_000, p2?.trialEndsAt);
    check("のばした お知らせ", await page.getByText("無料体験をのばしました").isVisible());
    await page.locator("#family").scrollIntoViewIfNeeded();
    await shot(page, "02-admin-family");

    // 4. テストメール（手元の outbox）
    await page.fill("input[name=to]", "owner@example.com");
    await page.getByRole("button", { name: "送る" }).click();
    await page.waitForURL(/t=mail-ok/);
    const outbox = path.join(process.cwd(), ".tmp", "final8-ops", "mail-outbox");
    let files: string[] = [];
    try { files = readdirSync(outbox).filter((f) => f.endsWith(".json")); } catch { files = []; }
    check("テストメール: 送った（outbox）", files.length >= 1, files.length);

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    check("/admin: 横に はみ出さない", overflow <= 1, overflow);

    // パスワードなしで 道具の API は 404
    const ctx2 = await browser.newContext();
    const p3 = await ctx2.newPage();
    await p3.goto(server.base + "/welcome", { waitUntil: "domcontentloaded" });
    const noAuth = await p3.evaluate(async () => (await fetch("/api/admin/tools", { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body: "action=lookup&q=a%40example.com" })).status);
    check("運営の cookie が ないと 道具は 404", noAuth === 404, noAuth);
    await ctx2.close();

    // マップ（ErrorReporter が 入った レイアウト）
    await page.goto(server.base + "/map", { waitUntil: "networkidle" });
    check("コンソールエラー 0", errors.length === 0, errors.slice(0, 5));
    await ctx.close();
  } finally {
    await browser.close();
    await prisma.$disconnect();
    await server.stop();
  }
  console.log(failures ? `✖ ${failures} 件` : "✔ ぜんぶ OK");
  process.exit(failures ? 1 : 0);
}

main().catch((e) => {
  console.error(String((e as Error)?.stack ?? e).replace(/postgres(ql)?:\/\/\S+/g, "<db-url>"));
  process.exit(1);
});
