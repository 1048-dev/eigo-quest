/**
 * 改善ループ 4: 「電波が わるい・きょうだいが いる・とちゅうで やめる」家族で、子どもの きろくと ごほうびが なくならないか。
 *
 *   npx next build && npx tsx scripts/loop4-family.ts [--only arena,gacha,...]
 *   npx tsx scripts/loop4-family.ts --base http://localhost:3000 --db <5544 の URL>
 *
 *  coins    レッスンの さいご: サーバーには とどいたが 返事が きえた → もういちど おくると コインは +0 に 見えないか
 *  blip     レッスンの さいご: サーバーの DB が いっしゅん とまった（offline:true の 返事）→ きろくが きえないか
 *  blipTest まとめテストの さいごで おなじ こと
 *  arena    アリーナ ぜんぶ 正解 → 返事が きえて もういちど さいてん → 点が さがらないか・コインが 2回 入らないか
 *  gacha    ガチャの 返事が きえた → 手に 入って いない モンスターを 見せないか
 *  sibling  A の レッスンの とちゅうで、べつの タブで B を えらんだ → A の きろくが B に 入らないか
 *  test     まとめテストの とちゅうで 読みなおした 子: なん問めに いるか
 *  yearly   ちからだめしの とちゅうで 読みなおした 子: どこに いるか・さいごに 電波が きれたら きろくは のこるか
 *  limit    1日 1レッスンの 家: クリアの あとに「つぎのレッスンに すすめるよ」と いわないか
 *
 * レッスンは「つづきから」（localStorage）で さいごの ステップ（かいわ）から はじめる ので はやい。
 */
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { PrismaClient } from "@prisma/client";
import { chromium, type BrowserContext, type Page, type Route } from "playwright";
import { hashSecret } from "@/lib/auth/password";
import { ASSESSMENTS, getAssessment, getLesson, itemsInRange } from "@/lib/curriculum";
import { audioKeyOf, buildLessonFlow, buildTestQuestions, type Question } from "@/lib/curriculum/questions";
import { initialMemory } from "@/lib/domain/memory";
import type { MemoryState } from "@/lib/domain/types";
import type { YearlyTest } from "@/lib/yearly/types";
import { FAKE_MEDIA, callLog, setSay, waitArmed } from "./lib/e2eRobot";
import { CHOICE_BUTTONS, QUESTION_CARD } from "./lib/prodRobot";
import { argOf, ensureServer } from "./lib/checkServer";
import { LAUNCH_OPTS } from "./lib/browserLaunch";

const OUT = path.resolve(argOf("out", ".tmp/loop4")!);
const ONLY = argOf("only")?.split(",");
const results: { name: string; ok: boolean }[] = [];
const check = (name: string, ok: boolean, detail: string) => { results.push({ name, ok }); console.log(`${ok ? "✔" : "✖"} ${name}: ${detail}`); };
const day = (off: number) => new Date(Date.now() + off * 86_400_000).toLocaleDateString("sv-SE", { timeZone: "Asia/Tokyo" });

async function main() {
  mkdirSync(OUT, { recursive: true });
  const server = await ensureServer(3760, "loop4");
  const db = new PrismaClient({ datasources: { db: { url: server.db! } } });
  const browser = await chromium.launch(LAUNCH_OPTS);
  let seq = 0;

  /** 保護者 ＋ 子ども（cleared まで クリア・まとめ／ボスは passedTo まで 合格） */
  const family = async (kids: { nickname: string; cleared: number; passedTo?: number; coins?: number }[], limit?: number) => {
    const tag = `${Date.now()}-${seq++}`;
    const email = `loop4-${tag}@example.com`;
    const password = "loop4-pass-1234";
    const [passwordHash, pinHash] = await Promise.all([hashSecret(password), hashSecret("2468")]);
    const parent = await db.parent.create({ data: { email, passwordHash, pinHash, settings: {} } });
    const ids: string[] = [];
    for (const kid of kids) {
      const u = await db.user.create({ data: { parentId: parent.id, nickname: kid.nickname, schoolGrade: 1, friendCode: `L4${seq++}-${Date.now() % 1_000_000}`, coins: kid.coins ?? 0, streakDays: 3, longestStreak: 3, lastStudyDate: day(0) } });
      ids.push(u.id);
      const at = new Date(Date.now() - 36 * 3600_000);
      await db.lessonProgress.createMany({ data: Array.from({ length: kid.cleared }, (_, i) => ({ userId: u.id, lessonNo: i + 1, status: "COMPLETED" as const, completedAt: at, completedOn: day(-2), quizScore: 1, speedListeningBest: 1 })) });
      await db.testAttempt.createMany({ data: ASSESSMENTS.filter((a) => (a.kind === "MINI" || a.kind === "BOSS") && a.rangeEnd <= (kid.passedTo ?? kid.cleared))
        .map((a) => ({ userId: u.id, assessmentId: a.id, source: "NORMAL" as const, score: 1, passed: true, isFirstAttempt: true, takenOn: day(-2), createdAt: at })) });
    }
    if (limit) await db.parent.update({ where: { id: parent.id }, data: { settings: { dailyLessonLimits: Object.fromEntries(ids.map((id) => [id, limit])) } } });
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: "ja-JP", timezoneId: "Asia/Tokyo" });
    await ctx.addInitScript({ content: FAKE_MEDIA });
    const page = await ctx.newPage();
    await page.goto(`${server.base}/welcome`, { waitUntil: "domcontentloaded" });
    const login = await post(page, "/api/auth/login", { email, password });
    if (login !== 200) throw new Error(`login ${login}`);
    await post(page, `/api/children/${ids[0]}/select`, {});
    return { ctx, page, ids };
  };
  const post = (page: Page, url: string, body: unknown) => page.evaluate(async ([u, b]) => (await fetch(u as string, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(b) })).status, [url, body] as const);

  /** レッスン n を さいごの「かいわ」から（クイズは 満点で すんだ ことに）はじめて、「きょうは とばす」で おわる */
  const toLastStep = async (page: Page, userId: string, n: number) => {
    const kinds = buildLessonFlow(getLesson(n)!).map((s) => s.kind);
    const ref = "c" + createHash("sha256").update(`lesson-resume:${userId}`).digest("base64url").slice(0, 16);
    await page.goto(`${server.base}/map`, { waitUntil: "domcontentloaded" });
    await page.evaluate(([v]) => localStorage.setItem("eq-lesson-resume-v1", JSON.stringify({ ...(v as object), at: Date.now() })), [{ ref, lessonNo: n, kinds: kinds.join(), step: kinds.indexOf("conversation"), logs: [], quizScore: 1, speedBest: 1 }]);
    await page.goto(`${server.base}/lesson/${n}`, { waitUntil: "domcontentloaded" });
    await page.getByTestId("lesson-resume-go").click({ timeout: 60_000 });
    await page.getByRole("button", { name: "きょうは とばす" }).waitFor({ timeout: 30_000 });
  };
  const skipTalk = (page: Page) => page.getByRole("button", { name: "きょうは とばす" }).click();
  const heading = async (page: Page) => ((await page.locator("h2").first().textContent({ timeout: 45_000 })) ?? "").trim();
  const lessonRow = (userId: string, lessonNo: number) => db.lessonProgress.findUnique({ where: { userId_lessonNo: { userId, lessonNo } } });

  /** はじめの 1回だけ: サーバーには とどくが、返事は とどかない */
  const dropReplyOnce = async (ctx: BrowserContext, glob: string) => {
    let n = 0;
    await ctx.route(glob, async (r: Route) => { if (n++ === 0) { await r.fetch(); await r.abort("connectionreset"); } else await r.continue(); });
    return () => n;
  };
  /** はじめの 1回だけ: サーバーの DB が とまって いた ときの 返事（withOffline） */
  const dbBlipOnce = async (ctx: BrowserContext, glob: string, body: object) => {
    let n = 0;
    await ctx.route(glob, async (r: Route) => { if (n++ === 0) await r.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ ...body, success: true, offline: true }) }); else await r.continue(); });
  };

  const answer = async (page: Page, q: Question) => {
    const card = page.locator(QUESTION_CARD).first();
    await card.waitFor({ timeout: 45_000 });
    const h = (await card.elementHandle())!;
    if (q.type === "speak") { await setSay(page, q.display ?? q.audioText ?? ""); await card.getByRole("button", { name: /いってみる/ }).click(); }
    else if (q.type === "spell") { await card.getByLabel("えいごで かいてね").fill(q.answer); await card.getByRole("button", { name: "こたえる" }).click(); }
    else { await waitArmed(card); await card.locator(CHOICE_BUTTONS).nth(q.choices!.findIndex((c) => c.id === q.answer)).click(); }
    await h.waitForElementState("hidden", { timeout: 30_000 });
  };
  const openTest = async (page: Page, url: string, memories?: Map<string, MemoryState>) => {
    const started = page.waitForResponse((r) => /\/api\/tests\/[^/]+\/start$/.test(new URL(r.url()).pathname), { timeout: 60_000 });
    await page.goto(server.base + url, { waitUntil: "domcontentloaded" });
    const body = (await (await started).json()) as { seed: number; assessment: { id: string }; questions: { audioKey: string }[] };
    const a = getAssessment(body.assessment.id)!;
    const mode = new URL(server.base + url).searchParams.get("mode") as "LISTENING" | null;
    const qs = buildTestQuestions(a, { seed: body.seed, memories, arenaMode: mode ?? undefined });
    if (!qs.every((q, i) => audioKeyOf(q.itemId) === body.questions[i].audioKey)) throw new Error("ロボットの 問題が サーバーと ちがう");
    return qs;
  };
  const counter = async (page: Page) => ((await page.getByText(/^\d+ \/ \d+$/).first().textContent({ timeout: 45_000 })) ?? "").trim();

  /** スクロールしなくても 見える（下の メニュー 72px より 上） */
  const inView = (page: Page, sel: string) => page.evaluate((s) => { const r = document.querySelector(s)?.getBoundingClientRect(); return !!r && r.height > 0 && r.top >= 0 && r.bottom <= window.innerHeight - 72; }, sel);

  const run = async (name: string, fn: () => Promise<void>) => {
    if (ONLY && !ONLY.includes(name)) return;
    console.log(`▶ ${name}`);
    await fn().catch((e) => check(name, false, `とちゅうで 止まった: ${callLog(e)}`));
  };

  try {
    await run("coins", async () => {
      const f = await family([{ nickname: "ハナ", cleared: 6 }]);
      await toLastStep(f.page, f.ids[0], 7);
      await dropReplyOnce(f.ctx, "**/api/lessons/7/complete");
      await skipTalk(f.page);
      await f.page.getByRole("button", { name: "もういちど おくる" }).click({ timeout: 45_000 });
      await f.page.getByRole("heading", { name: "Lesson 7 クリア！" }).waitFor({ timeout: 45_000 });
      const shown = ((await f.page.getByText(/^🪙 \+\d+$/).first().textContent()) ?? "").trim();
      const u = await db.user.findUniqueOrThrow({ where: { id: f.ids[0] } });
      const logs = await db.coinLedger.count({ where: { userId: f.ids[0], reason: "LESSON_COMPLETE" } });
      check("coins", shown === "🪙 +10" && u.coins === 10 && logs === 1, `画面「${shown}」/ DB の コイン ${u.coins}（レッスンの ごほうび ${logs}回）`);
      await f.ctx.close();
    });

    await run("blip", async () => {
      const f = await family([{ nickname: "ハナ", cleared: 6 }]);
      await toLastStep(f.page, f.ids[0], 7);
      await dbBlipOnce(f.ctx, "**/api/lessons/7/complete", { ok: true, reasonJa: "", reward: { total: 10, rareGachaTickets: 0, coins: [] } });
      await skipTalk(f.page);
      const h = await heading(f.page);
      const again = f.page.getByRole("button", { name: "もういちど おくる" });
      if (await again.isVisible().catch(() => false)) { await again.click(); await f.page.getByRole("heading", { name: "Lesson 7 クリア！" }).waitFor({ timeout: 45_000 }); }
      await f.page.waitForTimeout(500);
      const row = await lessonRow(f.ids[0], 7);
      check("blip", row?.status === "COMPLETED", `画面「${h}」→ DB ${row?.status ?? "なし"}`);
      await f.ctx.close();
    });

    await run("blipTest", async () => {
      const f = await family([{ nickname: "ハナ", cleared: 5, passedTo: 0 }]);
      const qs = await openTest(f.page, "/test/mini-1-5");
      await dbBlipOnce(f.ctx, "**/api/tests/mini-1-5/submit", { ok: true, reasonJa: "", score: 1, passed: true, passRate: 0.8, feedback: [], reward: { total: 60, rareGachaTickets: 0, coins: [] }, unlocksLesson: 6 });
      for (const q of qs) await answer(f.page, q);
      const h = await heading(f.page);
      const again = f.page.getByRole("button", { name: "もういちど さいてん" });
      if (await again.isVisible().catch(() => false)) { await again.click(); await f.page.getByRole("heading", { name: "ごうかく！" }).waitFor({ timeout: 45_000 }); }
      await f.page.waitForTimeout(500);
      const n = await db.testAttempt.count({ where: { userId: f.ids[0], assessmentId: "mini-1-5", passed: true } });
      check("blipTest", n === 1, `画面「${h}」→ DB の 合格 ${n}`);
      await f.ctx.close();
    });

    await run("arena", async () => {
      const f = await family([{ nickname: "ハナ", cleared: 30 }]);
      const at = new Date(Date.now() - 5 * 86_400_000);
      const items = itemsInRange(1, 30);
      const mem = new Map(items.map((it, i) => [it.id, initialMemory(it.id, i % 4 !== 0, new Date(at.getTime() + (i % 7) * 3600_000))]));
      await db.itemMemory.createMany({ data: [...mem.values()].map((m) => ({ ...m, userId: f.ids[0] })) });
      const qs = await openTest(f.page, "/test/arena-1-30?mode=LISTENING", mem);
      await dropReplyOnce(f.ctx, "**/api/tests/arena-1-30/submit");
      for (const q of qs) await answer(f.page, q);
      await f.page.getByRole("button", { name: "もういちど さいてん" }).click({ timeout: 45_000 });
      await f.page.getByText(/^せいかいりつ/).first().waitFor({ timeout: 45_000 });
      const rate = ((await f.page.getByText(/^せいかいりつ/).first().textContent()) ?? "").trim();
      const n = await db.testAttempt.findMany({ where: { userId: f.ids[0], source: "ARENA" }, select: { score: true, coinsAwarded: true } });
      check("arena", /せいかいりつ 100%/.test(rate) && n.length === 1, `ぜんぶ 正解 → ${rate} / DB ${JSON.stringify(n)}`);
      await f.ctx.close();
    });

    await run("gacha", async () => {
      const f = await family([{ nickname: "ハナ", cleared: 6, coins: 250 }]);
      await f.page.goto(`${server.base}/gacha`, { waitUntil: "networkidle" });
      let sent = 0;
      // ばあい 1: 電波が ない（サーバーに とどかない）
      await f.ctx.route("**/api/gacha", async (r) => { sent++; await r.abort("internetdisconnected"); });
      const roll = f.page.getByRole("button", { name: /🪙100/ });
      await roll.click();
      await f.page.waitForTimeout(1800);
      await f.page.screenshot({ path: path.join(OUT, "gacha-lost.png") });
      const fake = await f.page.locator(".summon-in").count();
      check("gacha（案内が 見える）", await inView(f.page, "[data-testid=gacha-message] *"), "おした ボタンの ちかくに 電波の 案内");
      const own1 = await db.userMonster.count({ where: { userId: f.ids[0] } });
      // ばあい 2: サーバーには とどいたが 返事が きえた
      await f.ctx.unroute("**/api/gacha");
      await dropReplyOnce(f.ctx, "**/api/gacha");
      await roll.click();
      await f.page.waitForTimeout(2500);
      const own2 = await db.userMonster.findMany({ where: { userId: f.ids[0] } });
      const coins = (await db.user.findUniqueOrThrow({ where: { id: f.ids[0] } })).coins;
      const screen = ((await f.page.getByText(/ずかん \d+ \/ \d+/).first().textContent()) ?? "").trim();
      await f.page.screenshot({ path: path.join(OUT, "gacha-reply-lost.png") });
      check("gacha", sent === 1 && fake === 0 && own1 === 0 && own2.length === 1 && coins === 150 && / 1 \/ /.test(screen), `電波なし: 画面の モンスター ${fake}・DB ${own1} / 返事が きえた: 画面「${screen}」・DB ${own2.length}ひき・コイン ${coins}`);
      await f.ctx.close();
    });

    await run("sibling", async () => {
      const f = await family([{ nickname: "ハナ", cleared: 6 }, { nickname: "ソウ", cleared: 20 }]);
      await toLastStep(f.page, f.ids[0], 7);
      const tab2 = await f.ctx.newPage();
      await tab2.goto(`${server.base}/who`, { waitUntil: "domcontentloaded" });
      await tab2.getByRole("button", { name: /ソウ/ }).click({ timeout: 45_000 });
      await tab2.waitForURL(/\/map$/, { timeout: 45_000 });
      await f.page.bringToFront();
      await skipTalk(f.page);
      await f.page.waitForTimeout(2500);
      await f.page.screenshot({ path: path.join(OUT, "sibling.png") });
      const h = await heading(f.page);
      const bLogs = await db.lessonProgress.findFirst({ where: { userId: f.ids[1], lessonNo: 7 } });
      // 案内の とおりに ハナを えらびなおす → つづきから → クリア
      const who = f.page.getByRole("link", { name: /だれが あそぶ/ });
      if (await who.first().isVisible().catch(() => false) && !/クリア/.test(h)) {
        await f.page.getByTestId("other-child-who").click();
        await f.page.getByRole("button", { name: /ハナ/ }).click({ timeout: 45_000 });
        await f.page.waitForURL(/\/map$/, { timeout: 45_000 });
        await f.page.goto(`${server.base}/lesson/7`, { waitUntil: "domcontentloaded" });
        await f.page.getByTestId("lesson-resume-go").click({ timeout: 45_000 });
        await skipTalk(f.page);
        await f.page.getByRole("heading", { name: "Lesson 7 クリア！" }).waitFor({ timeout: 45_000 });
      }
      const a = await lessonRow(f.ids[0], 7);
      check("sibling", a?.status === "COMPLETED" && bLogs?.completedOn === day(-2), `画面「${h}」→ ハナの Lesson 7: ${a?.status ?? "なし"}`);
      await f.ctx.close();
    });

    await run("test", async () => {
      const f = await family([{ nickname: "ハナ", cleared: 5, passedTo: 0 }]);
      const qs = await openTest(f.page, "/test/mini-1-5");
      for (const q of qs.slice(0, 9)) await answer(f.page, q);
      const before = await counter(f.page);
      await f.page.reload({ waitUntil: "domcontentloaded" });
      const go = f.page.getByTestId("test-resume-go");
      await go.or(f.page.getByText(/^\d+ \/ \d+$/)).first().waitFor({ timeout: 45_000 });
      await f.page.screenshot({ path: path.join(OUT, "test-resume.png") });
      if (await go.isVisible().catch(() => false)) await go.click();
      const after = await counter(f.page);
      check("test", before === after, `読みなおす 前「${before}」→ あと「${after}」`);
      if (before === after) {
        for (const q of qs.slice(9)) await answer(f.page, q);
        await f.page.getByRole("heading", { name: "ごうかく！" }).waitFor({ timeout: 45_000 });
        const at = await db.testAttempt.findFirst({ where: { userId: f.ids[0], assessmentId: "mini-1-5" } });
        check("test（さいごまで）", at?.score === 1 && at.passed, `DB の 点 ${at?.score}`);
        await f.page.reload({ waitUntil: "domcontentloaded" });
        const again = await counter(f.page);
        check("test（おわった あと）", again.startsWith("1 /"), `もういちど ひらくと ${again}`);
      }
      await f.ctx.close();
    });

    await run("yearly", async () => {
      const f = await family([{ nickname: "ハナ", cleared: 20 }]);
      const t = JSON.parse(readFileSync(path.resolve(__dirname, "../content/yearly/stage-1.json"), "utf8")) as YearlyTest;
      const p = f.page;
      await p.goto(`${server.base}/yearly`, { waitUntil: "domcontentloaded" });
      await p.getByRole("button", { name: "はじめる ▶" }).click({ timeout: 45_000 });
      const pick = async (i: number) => { await p.getByRole("radio").nth(i).click(); await p.getByRole("button", { name: /^(つぎへ|つぎは)/ }).click(); };
      for (const item of t.listening) await pick(item.answer);
      for (const item of t.reading.slice(0, 4)) await pick(item.answer);
      const where = async () => ((await p.locator(".sticky span").first().textContent({ timeout: 5000 }).catch(() => "はじめの 画面")) ?? "").trim();
      const before = await where();
      p.on("dialog", (d) => void d.accept());
      await p.reload({ waitUntil: "domcontentloaded" });
      const go = p.getByTestId("yearly-resume-go");
      await go.or(p.getByRole("button", { name: "はじめる ▶" })).first().waitFor({ timeout: 45_000 });
      await p.screenshot({ path: path.join(OUT, "yearly-resume.png") });
      check("yearly（つづきからが 見える）", await inView(p, "[data-testid=yearly-resume-go]"), "ひらいた ときの 画面の 中");
      if (await go.isVisible().catch(() => false)) await go.click();
      const after = await where();
      check("yearly", before === after, `読みなおす 前「${before}」→ あと「${after}」`);
      let from = 4;
      if (before !== after) { await p.getByRole("button", { name: "はじめる ▶" }).click(); for (const item of t.listening) await pick(item.answer); from = 0; }
      for (const item of t.reading.slice(from)) await pick(item.answer);
      for (let i = 0; i < t.speaking.prompts.length; i++) await p.getByRole("button", { name: /^(つぎへ|つぎは)/ }).click();
      let down = true;
      await f.ctx.route("**/api/yearly/submit", async (r) => { if (down) await r.abort("internetdisconnected"); else await r.continue(); });
      await p.getByRole("button", { name: /^おわり/ }).click();
      await p.waitForTimeout(2500);
      await p.screenshot({ path: path.join(OUT, "yearly-lost.png") });
      check("yearly（おくれないが 見える）", await inView(p, "[data-testid=yearly-save-failed] h2"), "おした あとの 画面の 中");
      down = false;
      const again = p.getByRole("button", { name: "もういちど おくる" });
      const offered = await again.isVisible().catch(() => false);
      if (offered) { await again.click(); await p.getByText("よく がんばったね！").waitFor({ timeout: 45_000 }); }
      const n = await db.yearlyTestResult.findMany({ where: { userId: f.ids[0] } });
      check("yearly（電波が きれた）", n.length === 1 && n[0].listening === 100 && n[0].reading === 100, `「もういちど おくる」${offered ? "あり" : "なし"} → DB の けっか ${n.length}（きく ${n[0]?.listening ?? "-"}・よむ ${n[0]?.reading ?? "-"}）`);
      await f.ctx.close();
    });

    await run("limit", async () => {
      const f = await family([{ nickname: "ハナ", cleared: 6 }], 1);
      await toLastStep(f.page, f.ids[0], 7);
      await skipTalk(f.page);
      await f.page.getByRole("heading", { name: "Lesson 7 クリア！" }).waitFor({ timeout: 45_000 });
      await f.page.screenshot({ path: path.join(OUT, "limit.png"), fullPage: true });
      const next = await f.page.getByRole("link", { name: "つぎのレッスンへ" }).count();
      const say = await f.page.getByText("このまま つぎのレッスンに すすめるよ").count();
      check("limit", next === 0 && say === 0, `1日 1レッスンの 家で 1つ クリア → 「つぎのレッスンへ」${next}・「すすめるよ」${say}`);
      await f.ctx.close();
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

main().catch((e) => { console.error(e); process.exit(1); });
