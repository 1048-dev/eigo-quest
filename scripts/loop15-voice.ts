/**
 * 改善ループ 15: エマ先生の ほんものの 声（public/tts の mp3）が 子どもに とどくか（ほんとうの 時間で。にせの 時計は つかわない）。
 *
 *   npx next build && npx tsx scripts/loop15-voice.ts [--slow 1]
 *
 *  1. teacher: マップを ひらいて 4秒 → レッスン 1 の「はじめる」から 1つめの mp3 が ながれるまでの 時間（ブラウザの 声に ならない こと）
 *  2. teacher-cold: マップを とおらず レッスン 1 を じかに ひらいて すぐ「はじめる」（目じるしを まだ よんで いない とき）
 *  3. recap: L1 を クリアした 子の きょうの まとめ（/recap/1）を さいごまで（「さいごまで みたね！」・mp3 の 数）
 *  --slow 1: /tts/index.txt を 2.5秒 おそく する（よわい 電波の まね）
 */
import { PrismaClient } from "@prisma/client";
import type { Page } from "playwright";
import { chromium } from "./lib/browserLaunch";
import { hashSecret } from "@/lib/auth/password";
import { FAKE_MEDIA, callLog } from "./lib/e2eRobot";
import { argOf, ensureServer } from "./lib/checkServer";

const SLOW = argOf("slow", "1") === "1";
const results: { name: string; ok: boolean }[] = [];
const check = (name: string, ok: boolean, detail: string) => { results.push({ name, ok }); console.log(`${ok ? "✔" : "✖"} ${name}: ${detail}`); };
const day = (off: number) => new Date(Date.now() + off * 86_400_000).toLocaleDateString("sv-SE", { timeZone: "Asia/Tokyo" });
const PLAYS = "(() => { const p = HTMLMediaElement.prototype.play; window.__plays = []; HTMLMediaElement.prototype.play = function () { window.__plays.push({ src: String(this.src), t: performance.now() }); return p.apply(this, arguments); }; const s = window.speechSynthesis; if (s) { const sp = s.speak.bind(s); window.__speak = []; s.speak = function (u) { window.__speak.push({ text: String(u.text).slice(0, 40), t: performance.now() }); return sp(u); }; } })()";

async function main() {
  const server = await ensureServer(3723, "loop15v");
  const db = new PrismaClient({ datasources: { db: { url: server.db! } } });
  const browser = await chromium.launch({ args: ["--autoplay-policy=no-user-gesture-required"] });
  try {
    const email = `loop15v-${Date.now()}@example.com`;
    const password = "loop15v-pass-1234";
    const parent = await db.parent.create({ data: { email, passwordHash: await hashSecret(password), pinHash: await hashSecret("2468"), settings: {} } });
    const fresh = await db.user.create({ data: { parentId: parent.id, nickname: "ハナ", schoolGrade: 1, friendCode: `VA-${Date.now() % 100000}`, coins: 0 } });
    const done1 = await db.user.create({ data: { parentId: parent.id, nickname: "ソウ", schoolGrade: 1, friendCode: `VB-${Date.now() % 100000}`, coins: 20, streakDays: 1, lastStudyDate: day(0) } });
    await db.lessonProgress.create({ data: { userId: done1.id, lessonNo: 1, status: "COMPLETED", completedAt: new Date(), completedOn: day(0), quizScore: 1, speedListeningBest: 1 } });

    const tab = async (childId: string) => {
      const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: "ja-JP", timezoneId: "Asia/Tokyo" });
      await ctx.addInitScript({ content: FAKE_MEDIA });
      await ctx.addInitScript({ content: PLAYS });
      if (SLOW) await ctx.route(/\/tts\/index\.txt/, async (route) => { await new Promise((ok) => setTimeout(ok, 2500)); await route.continue(); });
      const page = await ctx.newPage();
      await page.goto(`${server.base}/welcome`, { waitUntil: "domcontentloaded" });
      const post = (u: string, b: unknown) => page.evaluate(async ([a, x]) => (await fetch(a as string, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(x) })).status, [u, b] as const);
      await post("/api/auth/login", { email, password });
      await post(`/api/children/${childId}/select`, {});
      return { ctx, page };
    };
    const firstAudio = async (page: Page) => {
      const t0 = (await page.evaluate("performance.now()")) as number;
      await page.getByTestId("teacher-start").click();
      await page.waitForFunction("window.__plays.some((p) => p.src.includes('.mp3'))", undefined, { timeout: 30_000 }).catch(() => undefined);
      const plays = (await page.evaluate("window.__plays")) as { src: string; t: number }[];
      const speak = (await page.evaluate("window.__speak || []")) as { text: string; t: number }[];
      const mp3 = plays.find((p) => p.src.includes(".mp3"));
      const before = speak.filter((s) => !mp3 || s.t < mp3.t);
      return { ms: mp3 ? Math.round(mp3.t - t0) : null, robot: before.map((s) => s.text) };
    };

    for (const mode of ["teacher", "teacher-cold"] as const) {
      const { ctx, page } = await tab(fresh.id);
      try {
        if (mode === "teacher") { await page.goto(`${server.base}/map`, { waitUntil: "load" }); await page.waitForTimeout(4000); await page.getByRole("link", { name: /きょうの クエスト|Lesson 1|はじめる/ }).first().click({ timeout: 30_000 }).catch(() => page.goto(`${server.base}/lesson/1`)); }
        else await page.goto(`${server.base}/lesson/1`, { waitUntil: "domcontentloaded" });
        await page.getByTestId("teacher-start").waitFor({ timeout: 60_000 });
        if (mode === "teacher") await page.waitForTimeout(800);
        const r = await firstAudio(page);
        check(mode, r.ms !== null && r.robot.length === 0, `1つめの mp3 まで ${r.ms ?? "なし"} ms・その 前の ブラウザの 声 ${r.robot.length ? r.robot.join(" / ") : "なし"}`);
      } catch (e) { check(mode, false, callLog(e)); }
      await ctx.close();
    }

    {
      const { ctx, page } = await tab(done1.id);
      try {
        const t0 = Date.now();
        await page.goto(`${server.base}/recap/1`, { waitUntil: "domcontentloaded" });
        const ok = await page.getByRole("heading", { name: "さいごまで みたね！" }).waitFor({ timeout: 360_000 }).then(() => true).catch(() => false);
        const plays = (await page.evaluate("window.__plays")) as { src: string }[];
        const n = plays.filter((p) => p.src.includes(".mp3")).length;
        if (!ok) await page.screenshot({ path: ".tmp/loop15-voice-recap.png" });
        check("recap", ok && n > 0, `${ok ? "さいごまで みたね！" : "とどかない"}・${Math.round((Date.now() - t0) / 1000)} 秒・mp3 ${n} かい`);
      } catch (e) { check("recap", false, callLog(e)); }
      await ctx.close();
    }
  } finally {
    await browser.close();
    await db.$disconnect();
    await server.stop();
  }
  const ok = results.filter((r) => r.ok).length;
  console.log(`CHECK-SUMMARY: loop15-voice ${ok}/${results.length}`);
  process.exit(ok === results.length ? 0 : 1);
}

main().catch((e) => { console.error(e); process.exit(1); });
