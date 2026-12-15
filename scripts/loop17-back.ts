/**
 * 改善ループ 17: スマホの「もどる」（iPhone の 左はしから スワイプ・Android の もどるボタン）を おした 子・おうちの方。
 * いままでの ロボットは 画面の ボタンだけ おして いた。ブラウザの 履歴で もどる / すすむ は ためして いなかった。
 *
 *   npx next build && npx tsx scripts/loop17-back.ts [--only parent,lesson,test,clear]
 *   npx tsx scripts/loop17-back.ts --base http://localhost:3000 --db <5544 の URL>
 *
 *  parent  おうちの方が 暗証番号で 入る →「お子さまの画面にもどる」→ 子どもを えらぶ → 子どもが「もどる」を 2回
 *          → おうちの方の ページの 中身（きょうだい・設定）が 見えないか・設定を かえられないか
 *  lesson  レッスンの とちゅう（クイズ）で「もどる」→ どこに 出るか →「すすむ」/ もういちど ひらく → おなじ ステップから か
 *  test    まとめテストの 4問めで「もどる」→ もういちど ひらく → 4問めから か（1問めに もどって いないか）
 *  clear   レッスン クリアの 画面で「もどる」→「すすむ」: コインが 2回 入らないか・エラーが ないか
 */
import { mkdirSync } from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { PrismaClient } from "@prisma/client";
import type { Page } from "playwright";
import { chromium, LAUNCH_OPTS } from "./lib/browserLaunch";
import { hashSecret } from "@/lib/auth/password";
import { getLesson } from "@/lib/curriculum";
import { buildLessonFlow } from "@/lib/curriculum/questions";
import { FAKE_MEDIA, callLog, playLesson, waitArmed } from "./lib/e2eRobot";
import { CHOICE_BUTTONS, QUESTION_CARD, lessonOracle } from "./lib/prodRobot";
import { argOf, ensureServer } from "./lib/checkServer";

const OUT = path.resolve(argOf("out", ".tmp/loop17")!);
const ONLY = argOf("only", "parent,lesson,test,clear")!.split(",");
const LESSON = Number(argOf("lesson", "131"));
const PIN = "2468";
const DAY = 86_400_000;
const results: { name: string; ok: boolean; detail: string }[] = [];
const check = (name: string, ok: boolean, detail: string) => { results.push({ name, ok, detail }); console.log(`${ok ? "✔" : "✖"} ${name}: ${detail}`); };
const dayOf = (off: number) => new Date(Date.now() + off * DAY).toLocaleDateString("sv-SE", { timeZone: "Asia/Tokyo" });

async function main() {
  mkdirSync(OUT, { recursive: true });
  const server = await ensureServer(3790, "loop17");
  const db = new PrismaClient({ datasources: { db: { url: server.db! } } });
  const browser = await chromium.launch(LAUNCH_OPTS);
  let seq = 0;
  const newPage = async () => {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: "ja-JP", timezoneId: "Asia/Tokyo" });
    await ctx.addInitScript({ content: FAKE_MEDIA });
    const page = await ctx.newPage();
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message.slice(0, 160)));
    return { ctx, page, errors };
  };
  const shot = (page: Page, name: string) => page.screenshot({ path: path.join(OUT, `${name}.png`) }).catch(() => undefined);
  const post = (page: Page, url: string, body: unknown, method = "POST") => page.evaluate(async ([u, b, m]) => (await fetch(u as string, { method: m as string, headers: { "content-type": "application/json" }, body: JSON.stringify(b) })).status, [url, body, method] as const);
  const where = (page: Page) => new URL(page.url()).pathname;
  const run = async (name: string, fn: () => Promise<void>) => {
    if (!ONLY.includes(name)) return;
    console.log(`▶ ${name}`);
    await fn().catch((e) => check(name, false, `とちゅうで 止まった: ${callLog(e)}`));
  };

  /** おためしの 子（cleared まで クリア・まとめ/ボスも ごうかく） */
  const trialChild = async (cleared: number) => {
    await db.rateLimitBucket.deleteMany({ where: { key: { startsWith: "trial-create:" } } });
    const c = await newPage();
    await c.page.goto(`${server.base}/welcome`, { waitUntil: "domcontentloaded" });
    await c.page.getByRole("button", { name: "おためしで あそぶ" }).click({ timeout: 60_000 });
    await c.page.waitForURL(/\/map$/, { timeout: 60_000, waitUntil: "commit" });
    await c.page.waitForLoadState("networkidle", { timeout: 30_000 }).catch(() => undefined);
    const token = (await c.ctx.cookies()).find((k) => k.name === "eq_trial_learner")!.value;
    const user = await db.user.findFirstOrThrow({ where: { trialTokenHash: createHash("sha256").update(token).digest("hex") } });
    const at = new Date(Date.now() - 36 * 3600_000);
    const day = at.toLocaleDateString("sv-SE", { timeZone: "Asia/Tokyo" });
    await db.lessonProgress.createMany({ data: Array.from({ length: cleared }, (_, i) => ({ userId: user.id, lessonNo: i + 1, status: "COMPLETED" as const, completedAt: at, completedOn: day, quizScore: 1, speedListeningBest: 1 })) });
    const { ASSESSMENTS } = await import("@/lib/curriculum");
    await db.testAttempt.createMany({ data: ASSESSMENTS.filter((a) => (a.kind === "MINI" || a.kind === "BOSS") && a.rangeEnd <= cleared)
      .map((a) => ({ userId: user.id, assessmentId: a.id, source: "NORMAL" as const, score: 1, passed: true, isFirstAttempt: true, takenOn: day, createdAt: at })) });
    // マップを 読みなおして（履歴: /welcome → /map）
    await c.page.reload({ waitUntil: "domcontentloaded" });
    await c.page.addStyleTag({ content: "nav.fixed.bottom-0, nav.fixed.bottom-0 * { pointer-events: none !important; }" });
    return { ...c, userId: user.id };
  };
  const flow = buildLessonFlow(getLesson(LESSON)!);
  const kinds = flow.map((s) => s.kind);
  const stepNow = (page: Page) => page.locator('ol[aria-label="レッスンの すすみぐあい"] li[aria-current="step"]').textContent({ timeout: 5000 }).catch(() => "");
  /** マップの つぎに レッスンを ひらく（履歴: /map → /lesson/N） */
  const openLessonFromMap = async (page: Page) => {
    await page.goto(`${server.base}/lesson/${LESSON}`, { waitUntil: "domcontentloaded" });
    await page.addStyleTag({ content: "nav.fixed.bottom-0, nav.fixed.bottom-0 * { pointer-events: none !important; }" });
  };

  try {
    await run("parent", async () => {
      const email = `loop17-${Date.now()}-${seq++}@example.com`;
      const password = "loop17-pass-1234";
      const [passwordHash, pinHash] = await Promise.all([hashSecret(password), hashSecret(PIN)]);
      const parent = await db.parent.create({ data: { email, passwordHash, pinHash, settings: {} } });
      const ids: string[] = [];
      for (const [i, nickname] of ["ハナ", "ソウ"].entries()) {
        const u = await db.user.create({ data: { parentId: parent.id, nickname, schoolGrade: 2, avatarCharacter: "kiko", friendCode: `L17${seq++}-${Date.now() % 1_000_000}`, streakDays: 1, longestStreak: 1, lastStudyDate: dayOf(-1), createdAt: new Date(Date.now() - 1_000_000 + i * 1000) } });
        ids.push(u.id);
      }
      const f = await newPage();
      await f.page.goto(`${server.base}/login`, { waitUntil: "networkidle" });
      if ((await post(f.page, "/api/auth/login", { email, password })) !== 200) throw new Error("login");
      await post(f.page, `/api/children/${ids[0]}/select`, {});
      await f.page.goto(`${server.base}/map`, { waitUntil: "domcontentloaded" });
      await f.page.getByLabel("ステータスボード").waitFor({ timeout: 60_000 });
      // おうちの方が 「おうちの方」→ 暗証番号 → ようす
      await f.page.getByRole("button", { name: /おうちの/ }).first().click();
      for (const d of PIN) await f.page.getByRole("button", { name: `数字 ${d}`, exact: true }).click({ timeout: 30_000 });
      await f.page.getByRole("heading", { name: "お子さまのようす" }).waitFor({ timeout: 45_000 });
      // 子どもに わたす
      await f.page.getByRole("link", { name: "お子さまの画面にもどる" }).click();
      await f.page.getByRole("button", { name: /ハナ/ }).first().click({ timeout: 30_000 });
      await f.page.getByLabel("ステータスボード").waitFor({ timeout: 60_000 });
      const trail: string[] = [where(f.page)];
      let leaked = false;
      let leakAt = "";
      for (let i = 0; i < 3; i++) {
        await f.page.goBack({ waitUntil: "commit", timeout: 15_000 }).catch(() => undefined);
        await f.page.waitForTimeout(2500);
        trail.push(where(f.page));
        const visible = await f.page.getByRole("heading", { name: "お子さまのようす" }).isVisible().catch(() => false);
        const sibling = await f.page.getByRole("heading", { name: "ソウ さん" }).isVisible().catch(() => false);
        if (visible || sibling) { leaked = true; leakAt = where(f.page); await shot(f.page, "parent-back-leak"); break; }
      }
      if (!leaked) await shot(f.page, "parent-back");
      const del = await post(f.page, `/api/children/${ids[1]}`, {}, "DELETE");
      const still = await db.user.count({ where: { id: ids[1] } });
      check("parent（もどる）", !leaked && del === 403 && still === 1,
        `${trail.join(" → ")}・${leaked ? `おうちの方の 中身が 見えた（${leakAt}）` : "中身は 見えない"}・きょうだいを 消す API ${del}・DB ${still ? "のこる" : "きえた"}${f.errors.length ? `・エラー ${f.errors[0]}` : ""}`);
      await f.ctx.close();
    });

    await run("lesson", async () => {
      const c = await trialChild(LESSON - 1);
      await openLessonFromMap(c.page);
      await playLesson(c.page, LESSON, kinds.slice(0, kinds.indexOf("quiz")), lessonOracle(LESSON), { partial: true });
      await c.page.locator(QUESTION_CARD).first().waitFor({ timeout: 20_000 });
      const before = (await stepNow(c.page))?.trim();
      await c.page.goBack({ waitUntil: "commit", timeout: 15_000 }).catch(() => undefined);
      await c.page.waitForTimeout(2500);
      const backAt = where(c.page);
      await shot(c.page, "lesson-back");
      // すすむ（まちがえて もどった 子が すぐ もどす）
      await c.page.goForward({ waitUntil: "commit", timeout: 15_000 }).catch(() => undefined);
      await c.page.locator('ol[aria-label="レッスンの すすみぐあい"]').or(c.page.getByTestId("lesson-resume")).first().waitFor({ timeout: 45_000 }).catch(() => undefined);
      await c.page.waitForTimeout(800);
      const ask = c.page.getByTestId("lesson-resume-go");
      const asked = await ask.isVisible().catch(() => false);
      if (asked) await ask.click();
      await c.page.waitForTimeout(600);
      const after = (await stepNow(c.page))?.trim();
      await shot(c.page, "lesson-forward");
      check("lesson（もどる → すすむ）", before === after && c.errors.length === 0, `クイズで もどる → ${backAt} → すすむ → ${asked ? "「つづきから」→ " : ""}「${after}」（前「${before}」）${c.errors.length ? `・エラー ${c.errors[0]}` : ""}`);
      await c.ctx.close();
    });

    await run("test", async () => {
      const c = await trialChild(5);
      await c.page.goto(`${server.base}/test/mini-1-5`, { waitUntil: "domcontentloaded" });
      await c.page.addStyleTag({ content: "nav.fixed.bottom-0, nav.fixed.bottom-0 * { pointer-events: none !important; }" });
      const counter = c.page.getByText(/^\d+ \/ \d+$/).first();
      await counter.waitFor({ timeout: 45_000 });
      for (let i = 0; i < 3; i++) {
        const card = c.page.locator(QUESTION_CARD).first();
        const h = await card.elementHandle();
        await waitArmed(card);
        await card.locator(CHOICE_BUTTONS).first().click();
        await h!.waitForElementState("hidden", { timeout: 20_000 });
      }
      await c.page.waitForTimeout(600);
      const before = ((await counter.textContent()) ?? "").trim();
      await c.page.goBack({ waitUntil: "commit", timeout: 15_000 }).catch(() => undefined);
      await c.page.waitForTimeout(2500);
      const backAt = where(c.page);
      await c.page.goForward({ waitUntil: "commit", timeout: 15_000 }).catch(() => undefined);
      // 「おかえり！ … 3もんまで こたえているよ」→「つづきから ▶」
      const go = c.page.getByRole("button", { name: /つづきから/ });
      const asked = await go.waitFor({ timeout: 20_000 }).then(() => true, () => false);
      if (asked) await go.click();
      const c2 = c.page.getByText(/^\d+ \/ \d+$/).first();
      await c2.waitFor({ timeout: 45_000 }).catch(() => undefined);
      await c.page.waitForTimeout(800);
      const after = ((await c2.textContent().catch(() => "")) ?? "").trim();
      await shot(c.page, "test-forward");
      check("test（もどる → すすむ）", before === after && c.errors.length === 0, `4問めで もどる → ${backAt} → すすむ → ${asked ? "「おかえり！」→ つづきから → " : ""}「${after}」（前「${before}」）${c.errors.length ? `・エラー ${c.errors[0]}` : ""}`);
      await c.ctx.close();
    });

    await run("clear", async () => {
      const c = await trialChild(LESSON - 1);
      await openLessonFromMap(c.page);
      await playLesson(c.page, LESSON, kinds, lessonOracle(LESSON), {});
      await c.page.waitForTimeout(1500);
      const coins = async () => (await db.coinLedger.aggregate({ where: { userId: c.userId }, _sum: { amount: true } }))._sum.amount ?? 0;
      const coins1 = await coins();
      await c.page.goBack({ waitUntil: "commit", timeout: 15_000 }).catch(() => undefined);
      await c.page.waitForTimeout(2500);
      const backAt = where(c.page);
      await c.page.goForward({ waitUntil: "commit", timeout: 15_000 }).catch(() => undefined);
      await c.page.waitForTimeout(4000);
      const fwdAt = where(c.page);
      const body = (await c.page.evaluate(() => document.body.innerText).catch(() => "")).replace(/\s+/g, " ").slice(0, 120);
      await shot(c.page, "clear-forward");
      const coins2 = await coins();
      const rows = await db.lessonProgress.count({ where: { userId: c.userId, lessonNo: LESSON, status: "COMPLETED" } });
      check("clear（もどる → すすむ）", coins1 === coins2 && rows === 1 && c.errors.length === 0, `クリア → もどる ${backAt} → すすむ ${fwdAt}「${body}」・コイン ${coins1} → ${coins2}${c.errors.length ? `・エラー ${c.errors[0]}` : ""}`);
      await c.ctx.close();
    });
  } finally {
    await browser.close().catch(() => undefined);
    await server.stop();
    await Promise.race([db.$disconnect(), new Promise((ok) => setTimeout(ok, 5000))]);
  }
  const ng = results.filter((r) => !r.ok).length;
  console.log(`CHECK-SUMMARY: loop17-back ${ng ? `NG ${ng}` : "OK"} ${results.length - ng}/${results.length}`);
  process.exit(ng ? 1 : 0);
}

main().catch((e) => { console.error(e); process.exit(1); });
