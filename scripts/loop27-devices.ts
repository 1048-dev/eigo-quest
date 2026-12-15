/**
 * 改善ループ 27: おうちの方の スマホと 子どもの タブレット（2台）・まいにち ひらく 家族。
 *
 *   npx next build && npx tsx scripts/loop27-devices.ts [--only lostcookie,limit,...]
 *   npx tsx scripts/loop27-devices.ts --base http://localhost:3000 --db <5544 の URL>
 *
 *  lostcookie  1日 1回の ログインの 入れかえの 返事が 電波で とどかなかった: つぎに ひらいた とき ログインが きれないか
 *  daily       まいにち ひらく 家: 30日を こえても ログインが きれないか
 *  limit       レッスンの とちゅうで おうちの方が 回数を へらした: さいごまで やった レッスンが のこるか（つぎは ひらかない）
 *  stale       おうちの方の ページを ひらいた まま つぎの 日: きのうの「今日」の まま（暗証番号なしで 見える まま）では ないか
 *  typing      ご意見を 書いて いる とちゅうで 席を はずす: 書いた 文が きえないか
 *  replay      タブレットで クリアした レッスンを スマホの 古い マップから ひらく: 「もう クリアしたよ」が わかるか
 *  sibling     電波なしで レッスンを はじめ、とちゅうで きょうだいに かわった: きょうだいの きろくに 入らないか・もどると つづきが あるか
 */
import { createHash } from "node:crypto";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { PrismaClient } from "@prisma/client";
import type { Page } from "playwright";
import { chromium, LAUNCH_OPTS } from "./lib/browserLaunch";
import { hashSecret } from "@/lib/auth/password";
import { ASSESSMENTS, getLesson } from "@/lib/curriculum";
import { buildLessonFlow } from "@/lib/curriculum/questions";
import { FAKE_MEDIA, callLog } from "./lib/e2eRobot";
import { argOf, ensureServer } from "./lib/checkServer";

const OUT = path.resolve(argOf("out", ".tmp/loop27/devices")!);
const ONLY = argOf("only")?.split(",");
const DAY = 86_400_000;
const PIN = "2468";
const results: { name: string; ok: boolean }[] = [];
const check = (name: string, ok: boolean, detail: string) => { results.push({ name, ok }); console.log(`${ok ? "✔" : "✖"} ${name}: ${detail}`); };
const day = (off: number) => new Date(Date.now() + off * DAY).toLocaleDateString("sv-SE", { timeZone: "Asia/Tokyo" });

async function main() {
  mkdirSync(OUT, { recursive: true });
  const server = await ensureServer(3790, "loop27");
  const db = new PrismaClient({ datasources: { db: { url: server.db! } } });
  const browser = await chromium.launch(LAUNCH_OPTS);
  let seq = 0;
  const post = (page: Page, url: string, body: unknown, method = "POST") => page.evaluate(async ([u, b, m]) => (await fetch(u as string, { method: m as string, headers: { "content-type": "application/json" }, body: JSON.stringify(b) })).status, [url, body, method] as const);
  const open = (page: Page, url: string) => page.goto(server.base + url, { waitUntil: "domcontentloaded" });
  const text = (page: Page) => page.evaluate(() => document.body.innerText);
  const shot = (page: Page, name: string) => page.screenshot({ path: path.join(OUT, `${name}.png`) });
  const mapReady = (page: Page) => page.getByLabel("ステータスボード").waitFor({ timeout: 60_000 });
  const parentReady = (page: Page) => page.getByRole("heading", { name: "お子さまのようす" }).waitFor({ timeout: 45_000 });
  const refOf = (userId: string) => "c" + createHash("sha256").update(`lesson-resume:${userId}`).digest("base64url").slice(0, 16);
  /** 画面を はなれて もどる（関数に 名前を つけると tsx の しかけが 入る ので つけない） */
  const leaveAndReturn = async (page: Page) => {
    for (const v of ["hidden", "visible"]) await page.evaluate((s) => { Object.defineProperty(document, "visibilityState", { value: s, configurable: true }); document.dispatchEvent(new Event("visibilitychange")); }, v);
  };

  const device = async (email: string, password: string, childId?: string) => {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: "ja-JP", timezoneId: "Asia/Tokyo" });
    await ctx.addInitScript({ content: FAKE_MEDIA });
    const page = await ctx.newPage();
    await page.goto(`${server.base}/login`, { waitUntil: "networkidle" });
    const s = await post(page, "/api/auth/login", { email, password });
    if (s !== 200) throw new Error(`login ${s}`);
    if (childId) await post(page, `/api/children/${childId}/select`, {});
    return { ctx, page };
  };
  const family = async (cleared: number, today = 0) => {
    const email = `loop27-${Date.now()}-${seq++}@example.com`;
    const password = "loop27-pass-1234";
    const [passwordHash, pinHash] = await Promise.all([hashSecret(password), hashSecret(PIN)]);
    const parent = await db.parent.create({ data: { email, passwordHash, pinHash, settings: {} } });
    const u = await db.user.create({ data: { parentId: parent.id, nickname: "ハナ", schoolGrade: 2, avatarCharacter: "kiko", friendCode: `L27${seq++}-${Date.now() % 1_000_000}`, streakDays: 2, longestStreak: 2, lastStudyDate: day(today ? 0 : -1), createdAt: new Date(Date.now() - 20 * DAY) } });
    await db.lessonProgress.createMany({ data: Array.from({ length: cleared }, (_, i) => ({ userId: u.id, lessonNo: i + 1, status: "COMPLETED" as const, completedAt: new Date(Date.now() - DAY), completedOn: day(i >= cleared - today ? 0 : -1), quizScore: 1, speedListeningBest: 1 })) });
    await db.testAttempt.createMany({ data: ASSESSMENTS.filter((a) => a.kind !== "ARENA" && a.rangeEnd <= cleared).map((a) => ({ userId: u.id, assessmentId: a.id, source: "NORMAL" as const, score: 1, passed: true, isFirstAttempt: true, takenOn: day(-1), createdAt: new Date(Date.now() - DAY) })) });
    return { parentId: parent.id, childId: u.id, email, password };
  };
  /** レッスン n の さいご（かいわ）まで すすんだ ところから */
  const toLastStep = async (page: Page, userId: string, n: number) => {
    const kinds = buildLessonFlow(getLesson(n)!).map((s) => s.kind);
    await open(page, "/map");
    await page.evaluate((v) => localStorage.setItem("eq-lesson-resume-v1", JSON.stringify({ ...(v as object), at: Date.now() })), { ref: refOf(userId), lessonNo: n, kinds: kinds.join(), step: kinds.indexOf("conversation"), logs: [], quizScore: 1, speedBest: 1 });
    await open(page, `/lesson/${n}`);
    await page.getByTestId("lesson-resume-go").click({ timeout: 60_000 });
    await page.getByRole("button", { name: "きょうは とばす" }).waitFor({ timeout: 30_000 });
  };
  const run = async (name: string, fn: () => Promise<void>) => {
    if (ONLY && !ONLY.includes(name)) return;
    console.log(`▶ ${name}`);
    await fn().catch((e) => check(name, false, `とちゅうで 止まった: ${callLog(e)}`));
  };

  try {
    await run("lostcookie", async () => {
      const f = await family(6);
      const d = await device(f.email, f.password, f.childId);
      await db.session.updateMany({ where: { parentId: f.parentId }, data: { createdAt: new Date(Date.now() - 25 * 3600_000), expiresAt: new Date(Date.now() + 29 * DAY) } });
      // サーバーには とどいたが、返事が とどかない（ひらいて すぐ 画面を ロックした・電波が きれた）
      let lost = 0;
      await d.ctx.route("**/api/auth/me", async (r) => {
        const before = (await d.ctx.cookies()).filter((c) => c.name === "eq_session");
        await r.fetch().catch(() => null);
        await d.ctx.addCookies(before);
        lost++;
        await r.abort();
      });
      await open(d.page, "/map");
      await d.page.waitForTimeout(5000);
      await d.ctx.unroute("**/api/auth/me");
      await d.page.goto("about:blank");
      // 1分より あとに もういちど ひらく
      await d.page.waitForTimeout(65_000);
      await open(d.page, "/map");
      const ok = await mapReady(d.page).then(() => true, () => false);
      await d.page.waitForTimeout(3000);
      const me = await d.page.evaluate(async () => (await fetch("/api/auth/me")).json()) as { loggedIn: boolean };
      await shot(d.page, "lostcookie");
      check("lostcookie", ok && me.loggedIn && new URL(d.page.url()).pathname === "/map", `返事が とどかなかった ${lost} 回 → つぎに ひらく: ログイン ${me.loggedIn ? "の まま" : "が きれた"}（${new URL(d.page.url()).pathname}）`);
      await d.ctx.close();
    });

    await run("daily", async () => {
      const f = await family(6);
      const d = await device(f.email, f.password, f.childId);
      // 45日、まいにち ひらく: DB の 時刻を 1日ずつ ふるく する（＝ 1日 たつ）
      let out = 0;
      for (let i = 1; i <= 45 && !out; i++) {
        await db.$executeRaw`UPDATE "Session" SET "createdAt" = "createdAt" - interval '1 day', "expiresAt" = "expiresAt" - interval '1 day' WHERE "parentId" = ${f.parentId}`;
        const me = await d.page.evaluate(async () => (await fetch("/api/auth/me")).json()) as { loggedIn: boolean };
        if (!me.loggedIn) out = i;
      }
      const cookie = (await d.ctx.cookies()).find((c) => c.name === "eq_session");
      const left = cookie ? (cookie.expires * 1000 - Date.now()) / DAY : 0;
      const rows = await db.session.count({ where: { parentId: f.parentId } });
      check("daily", out === 0 && left > 28 && rows <= 2, `45日 まいにち → ${out ? `${out}日めに きれた` : "ログインの まま"}・cookie の のこり ${left.toFixed(1)}日・DB の ログイン ${rows}`);
      await d.ctx.close();
    });

    await run("limit", async () => {
      const f = await family(6, 1); // きょう 1つ クリアずみ
      const tab = await device(f.email, f.password, f.childId);
      const phone = await device(f.email, f.password);
      await toLastStep(tab.page, f.childId, 7);
      await post(phone.page, "/api/parent/verify-pin", { pin: PIN });
      const set = await post(phone.page, "/api/parent/settings", { dailyLessonLimit: { childId: f.childId, limit: 1 } }, "PATCH");
      await tab.page.getByRole("button", { name: "きょうは とばす" }).click();
      const ok = await tab.page.getByRole("heading", { name: "Lesson 7 クリア！" }).waitFor({ timeout: 20_000 }).then(() => true, () => false);
      await shot(tab.page, "limit");
      const row = await db.lessonProgress.findUnique({ where: { userId_lessonNo: { userId: f.childId, lessonNo: 7 } } });
      const nextBtn = await tab.page.getByRole("link", { name: "つぎのレッスンへ" }).count();
      const next = await tab.page.evaluate(async () => (await fetch("/api/lessons/8")).status);
      check("limit", set === 200 && ok && row?.status === "COMPLETED" && nextBtn === 0 && next === 403, `とちゅうで 1日 1回に（${set}）→ ${ok ? "クリア！" : "クリアに ならない"}・きろく ${row?.status ?? "なし"}・つぎの レッスン ${next}`);
      await tab.ctx.close();
      await phone.ctx.close();
    });

    await run("stale", async () => {
      const f = await family(6);
      const d = await device(f.email, f.password, f.childId);
      await post(d.page, "/api/parent/verify-pin", { pin: PIN });
      await d.page.clock.install();
      await open(d.page, "/parent");
      await parentReady(d.page);
      const before = await d.page.getByText("6 / 1200").count() || /6/.test(await text(d.page));
      await db.session.updateMany({ where: { parentId: f.parentId }, data: { pinVerifiedAt: new Date(Date.now() - DAY) } });
      await d.page.clock.setSystemTime(Date.now() + DAY);
      await leaveAndReturn(d.page);
      await d.page.waitForTimeout(5000);
      const kids = await d.page.getByRole("heading", { name: "お子さまのようす" }).count();
      const pad = await d.page.getByRole("button", { name: "数字 1", exact: true }).count();
      await shot(d.page, "stale");
      check("stale", !!before && kids === 0 && pad > 0, `つぎの 日に もどる → ${pad ? "暗証番号を きく（入れると あたらしい ようす）" : kids ? "きのうの ようすが そのまま" : "?"}`);
      await d.ctx.close();
    });

    await run("typing", async () => {
      const f = await family(6);
      const d = await device(f.email, f.password, f.childId);
      await post(d.page, "/api/parent/verify-pin", { pin: PIN });
      await d.page.clock.install();
      await open(d.page, "/parent");
      await parentReady(d.page);
      const box = d.page.locator("#feedback-title").locator("xpath=..");
      if (!(await box.locator("textarea").count())) await box.getByRole("button").first().click();
      await d.page.locator("textarea").first().fill("レッスン 5 の 声が 小さい");
      await d.page.clock.setSystemTime(Date.now() + 20 * 60_000);
      await leaveAndReturn(d.page);
      await d.page.waitForTimeout(4000);
      const v = await d.page.locator("textarea").first().inputValue({ timeout: 2000 }).catch(() => "(きえた)");
      check("typing", v === "レッスン 5 の 声が 小さい", `書いて いる とちゅうで 20分 はなれる → 「${v}」`);
      await d.ctx.close();
    });

    await run("replay", async () => {
      const f = await family(6);
      const phone = await device(f.email, f.password, f.childId);
      await open(phone.page, "/map");
      await mapReady(phone.page);
      await db.lessonProgress.create({ data: { userId: f.childId, lessonNo: 7, status: "COMPLETED", completedAt: new Date(), completedOn: day(0), quizScore: 1, speedListeningBest: 1 } });
      await phone.page.getByRole("link", { name: "しゅっぱつ！" }).click();
      await phone.page.getByTestId("virtual-classroom").waitFor({ timeout: 60_000 });
      const said = await phone.page.getByTestId("lesson-cleared").count();
      await shot(phone.page, "replay");
      check("replay", said === 1, `タブレットで クリアした Lesson 7 を スマホの 古い マップから → 「もう クリアしたよ」${said ? "あり" : "なし"}`);
      await phone.ctx.close();
    });

    await run("sibling", async () => {
      const f = await family(6);
      const b = await db.user.create({ data: { parentId: f.parentId, nickname: "ソウ", schoolGrade: 1, avatarCharacter: "haru", friendCode: `L27${seq++}-${Date.now() % 1_000_000}`, createdAt: new Date(Date.now() - 20 * DAY) } });
      await db.lessonProgress.createMany({ data: Array.from({ length: 6 }, (_, i) => ({ userId: b.id, lessonNo: i + 1, status: "COMPLETED" as const, completedAt: new Date(Date.now() - DAY), completedOn: day(-1), quizScore: 1, speedListeningBest: 1 })) });
      await db.testAttempt.createMany({ data: ASSESSMENTS.filter((a) => a.kind !== "ARENA" && a.rangeEnd <= 6).map((a) => ({ userId: b.id, assessmentId: a.id, source: "NORMAL" as const, score: 1, passed: true, isFirstAttempt: true, takenOn: day(-1), createdAt: new Date(Date.now() - DAY) })) });
      const d = await device(f.email, f.password, f.childId);
      // マップが 出てから（マップが とどいた ときに「だれ」を おぼえる）
      await open(d.page, "/map");
      await mapReady(d.page);
      const known = await d.page.evaluate(() => JSON.stringify(localStorage)).then((s) => s.includes(refOf(f.childId)));
      if (!known) throw new Error("マップの あとに だれか おぼえて いない");
      await d.ctx.route("**/api/lessons/**", (r) => r.abort());
      await toLastStep(d.page, f.childId, 7);
      const offline = await d.page.getByText("いまは つながりにくいよ").count();
      // ほかの タブで きょうだいを えらんだ（電波も もどった）
      await post(d.page, `/api/children/${b.id}/select`, {});
      await d.ctx.unroute("**/api/lessons/**");
      await d.page.getByRole("button", { name: "きょうは とばす" }).click();
      await d.page.waitForTimeout(6000);
      await shot(d.page, "sibling");
      const wrong = await db.lessonProgress.count({ where: { userId: b.id, lessonNo: 7 } });
      // もとの 子に もどる → つづきから → きろくが 入る
      await post(d.page, `/api/children/${f.childId}/select`, {});
      await open(d.page, "/lesson/7");
      await d.page.getByTestId("lesson-resume-go").click({ timeout: 60_000 });
      await d.page.getByRole("button", { name: "きょうは とばす" }).click({ timeout: 30_000 });
      const ok = await d.page.getByRole("heading", { name: "Lesson 7 クリア！" }).waitFor({ timeout: 20_000 }).then(() => true, () => false);
      const right = await db.lessonProgress.count({ where: { userId: f.childId, lessonNo: 7, status: "COMPLETED" } });
      check("sibling", offline > 0 && wrong === 0 && ok && right === 1, `電波なしで はじめた（しらせ ${offline}）→ きょうだいの きろくに 入った ${wrong}・もどって つづきから ${ok && right ? "クリア" : "できない"}`);
      await d.ctx.close();
    });
  } finally {
    await browser.close();
    await db.$disconnect();
    await server.stop();
  }
  const ng = results.filter((r) => !r.ok).length;
  console.log(`CHECK-SUMMARY: ${results.length - ng}/${results.length}`);
  process.exit(ng ? 1 : 0);
}
main().catch((e) => { console.error(callLog(e)); process.exit(1); });
