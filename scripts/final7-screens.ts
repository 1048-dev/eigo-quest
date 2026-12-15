/**
 * FINAL 7: 保護者ページを 本物の DB（使いすて 5544）＋ next start ＋ Playwright で ひらいて 確認・スクリーンショット。
 *
 *   npx next build && npx tsx scripts/final7-screens.ts [--out docs/final/parent]
 *
 * 1. 保護者・子ども 2人（ハナ 2年: この 10日で 9 レッスン ／ ソウ 5年: まだ）を DB に 作る
 * 2. ログイン → 暗証番号 → /parent（スマホ幅 390）
 * 3. 「この1週間」・ならった 単元を ひらく・学習レポート PDF・ワークブック・解約の ながれ（理由を 送る → 確認まで。消さない）
 * 4. 横に はみ出して いないか・コンソールエラーが ないか
 */
import { mkdirSync } from "node:fs";
import path from "node:path";
import { PrismaClient } from "@prisma/client";
import type { Page } from "playwright";
import { chromium } from "./lib/browserLaunch";
import { hashSecret } from "@/lib/auth/password";
import { ensureServer, argOf } from "./lib/checkServer";

const OUT = path.resolve(argOf("out", path.join("docs", "final", "parent"))!);
mkdirSync(OUT, { recursive: true });

let failures = 0;
function check(label: string, cond: boolean, detail?: unknown) {
  console.log(`${cond ? "✔" : "✖"} ${label}${!cond && detail !== undefined ? ` — ${JSON.stringify(detail)}` : ""}`);
  if (!cond) failures++;
}

const jstDay = (offset: number) => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Tokyo", year: "numeric", month: "2-digit", day: "2-digit" })
  .format(new Date(Date.now() + offset * 86_400_000));

async function shot(page: Page, name: string, full = true) {
  await page.screenshot({ path: path.join(OUT, `${name}.png`), fullPage: full });
  console.log(`  📸 ${name}.png`);
}

async function noOverflow(page: Page, label: string) {
  const w = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  check(`${label}: 横に はみ出さない`, w <= 1, w);
}

async function main() {
  const server = await ensureServer(3700, "final7");
  const prisma = new PrismaClient({ datasources: { db: { url: server.db! } } });
  const browser = await chromium.launch();
  try {
    const email = `final7-${Date.now()}@example.com`;
    const password = "final7-pass-1234";
    const pin = "2468";
    const [passwordHash, pinHash] = await Promise.all([hashSecret(password), hashSecret(pin)]);
    const parent = await prisma.parent.create({ data: { email, passwordHash, pinHash, settings: {} } });
    const hana = await prisma.user.create({ data: { parentId: parent.id, nickname: "ハナ", schoolGrade: 2, friendCode: `F7A-${Date.now() % 10000}`, streakDays: 4, longestStreak: 6, lastStudyDate: jstDay(0) } });
    await prisma.user.create({ data: { parentId: parent.id, nickname: "ソウ", schoolGrade: 5, friendCode: `F7B-${Date.now() % 10000}` } });
    // ハナ: 10日前〜今日に 9 レッスン（先週 3・今週 6）
    const plan: [number, number][] = [[1, -10], [2, -9], [3, -8], [4, -6], [5, -4], [6, -3], [7, -1], [8, 0], [9, 0]];
    for (const [lessonNo, off] of plan) {
      await prisma.lessonProgress.create({ data: { userId: hana.id, lessonNo, status: "COMPLETED", completedAt: new Date(), completedOn: jstDay(off), quizScore: 0.9 } });
    }

    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, locale: "ja-JP" });
    const page = await ctx.newPage();
    const errors: string[] = [];
    page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
    page.on("pageerror", (e) => errors.push(String(e)));

    await page.goto(server.base + "/welcome", { waitUntil: "domcontentloaded" });
    const login = await page.evaluate(async ([e, p]) => (await fetch("/api/auth/login", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email: e, password: p }) })).status, [email, password]);
    check("ログイン", login === 200, login);

    await page.goto(server.base + "/parent", { waitUntil: "domcontentloaded" });
    await page.getByText("保護者用の暗証番号").waitFor({ timeout: 30_000 });
    await shot(page, "01-pin", false);
    const vp = await page.evaluate(async (p) => (await fetch("/api/parent/verify-pin", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ pin: p }) })).status, pin);
    check("暗証番号", vp === 200, vp);
    await page.reload({ waitUntil: "domcontentloaded" });
    await page.getByText("この1週間").first().waitFor({ timeout: 30_000 });
    await page.waitForTimeout(500);
    await shot(page, "02-parent-top", false);
    await shot(page, "03-parent-full");
    await noOverflow(page, "/parent");

    const hanaCard = page.locator("article", { hasText: "ハナ さん" });
    const text = (await hanaCard.innerText()).replace(/\s+/g, " ");
    check("ハナ: 今週 6回", /レッスン 6回/.test(text), text.slice(0, 300));
    check("ハナ: 先週より +3回", text.includes("先週より +3回"));
    check("ハナ: これから学ぶ単元", text.includes("これから学ぶ単元"));
    check("ハナ: レポート・ワークブックの リンク", text.includes("の学習レポート") && text.includes("1か月ワークブック No.1"));
    const sou = (await page.locator("article", { hasText: "ソウ さん" }).innerText()).replace(/\s+/g, " ");
    check("ソウ: まだ はじめて いない ひとこと", sou.includes("Lesson 1"), sou.slice(0, 300));

    // ならった 単元を ひらく
    await hanaCard.locator("details summary").first().click();
    await page.waitForTimeout(200);
    await hanaCard.screenshot({ path: path.join(OUT, "04-hana-card-open.png") });
    console.log("  📸 04-hana-card-open.png");
    const opened = (await hanaCard.innerText()).replace(/\s+/g, " ");
    check("ひらくと 英語の形・テストで 見られる点・表現", opened.includes("英語の形") && opened.includes("学校のテストで見られる点") && opened.includes("ならった表現"));

    // 学習レポート PDF ・ ワークブック
    const reportHref = await hanaCard.getByRole("link", { name: /の学習レポート/ }).first().getAttribute("href");
    const rep = await page.evaluate(async (u) => { const r = await fetch(u!); const b = await r.arrayBuffer(); return { status: r.status, type: r.headers.get("content-type"), head: String.fromCharCode(...new Uint8Array(b).slice(0, 4)), size: b.byteLength }; }, reportHref);
    check("学習レポート: PDF が ひらける", rep.status === 200 && rep.type === "application/pdf" && rep.head === "%PDF", rep);
    const wbHref = await hanaCard.getByRole("link", { name: /1か月ワークブック/ }).getAttribute("href");
    const wb = await page.evaluate(async (u) => { const r = await fetch(u!, { method: "HEAD" }); return { status: r.status, type: r.headers.get("content-type") }; }, wbHref);
    check("ワークブック: PDF が ある", wb.status === 200 && (wb.type ?? "").includes("pdf"), wb);

    // 解約の ながれ（消さない）
    await page.getByRole("link", { name: "解約・退会" }).click();
    await page.waitForTimeout(300);
    const cancel = page.locator("#cancel");
    await cancel.screenshot({ path: path.join(OUT, "05-cancel-intro.png") });
    console.log("  📸 05-cancel-intro.png");
    await cancel.getByRole("button", { name: "退会の手続きにすすむ" }).click();
    await cancel.getByLabel("時間がとれない").check();
    await cancel.locator("textarea").fill("FINAL 7 の 確認です");
    await cancel.screenshot({ path: path.join(OUT, "06-cancel-reason.png") });
    console.log("  📸 06-cancel-reason.png");
    await cancel.getByRole("button", { name: "次へ" }).click();
    await cancel.getByText("すべての記録が削除されることを理解しました").waitFor({ timeout: 10_000 });
    await cancel.screenshot({ path: path.join(OUT, "07-cancel-confirm.png") });
    console.log("  📸 07-cancel-confirm.png");
    const fb = await prisma.feedback.findFirst({ where: { parentId: parent.id, page: "cancel" } });
    check("退会の 理由が ご意見として のこる", !!fb && (fb.message ?? "").includes("理由: 時間がとれない"), fb?.message);
    await cancel.getByRole("button", { name: "やめる" }).click();
    check("やめる → 最初に もどる", await cancel.getByRole("button", { name: "退会の手続きにすすむ" }).isVisible());
    check("アカウントは 消えて いない", !!(await prisma.parent.findUnique({ where: { id: parent.id } })));

    // 編集: 学年の 説明
    await hanaCard.getByRole("button", { name: "編集" }).click();
    check("編集: 学年を 変えても 記録は 変わらない 説明", (await hanaCard.innerText()).includes("学年を変えても"));
    await hanaCard.getByRole("button", { name: "やめる" }).click();

    check("コンソールエラーなし", errors.length === 0, errors.slice(0, 5));
    await ctx.close();
  } finally {
    await browser.close();
    await prisma.$disconnect();
    await server.stop();
  }
  console.log(failures === 0 ? "\nFINAL7-SCREENS OK" : `\nFINAL7-SCREENS ✖ ${failures}`);
  process.exitCode = failures === 0 ? 0 : 1;
}

main().catch((e) => { console.error(e); process.exitCode = 1; });
