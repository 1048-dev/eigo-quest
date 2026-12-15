/**
 * 改善ループ 23: 家族が LINE の トークの リンクから ひらいた とき（Android の LINE の 中の ブラウザ ＝ 読み上げも 音声認識も ない）と、
 * ふつうの ブラウザで、レッスンの そと（まとめ・としょかん・ちからだめし）の 声が どう なるか。
 *
 *   npx next build && npx tsx scripts/loop23-inapp.ts
 *
 * line:   入口の おしらせ（/welcome・/map）と リンク・まとめ L1 で mp3 が なる・おはなしの ハイライトが すすむ・ちからだめしの「おとが でない」
 * normal: おしらせが 出ない・まとめ L1 を さいごまで（機械の 声に なる 文が ないか）
 */
import { PrismaClient } from "@prisma/client";
import type { BrowserContext } from "playwright";
import { chromium } from "./lib/browserLaunch";
import { hashSecret } from "@/lib/auth/password";
import { ASSESSMENTS } from "@/lib/curriculum";
import { LIBRARY_INDEX } from "@/lib/library/catalog";
import { ensureServer } from "./lib/checkServer";
import { callLog } from "./lib/e2eRobot";

const DONE = 30;
const LINE_UA = "Mozilla/5.0 (Linux; Android 14; Pixel 7 Build/UQ1A; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/131.0.0.0 Mobile Safari/537.36 Line/14.21.0/IAB";
const day = (off: number) => new Date(Date.now() + off * 86_400_000).toLocaleDateString("sv-SE", { timeZone: "Asia/Tokyo" });
const WATCH = `(() => {
  const p = HTMLMediaElement.prototype.play;
  window.__mp3 = 0; window.__speak = [];
  HTMLMediaElement.prototype.play = function () { if (String(this.src).includes('.mp3')) window.__mp3++; return p.apply(this, arguments); };
  const s = window.speechSynthesis;
  if (s) { const sp = s.speak.bind(s); s.speak = function (u) { window.__speak.push(String(u.text).slice(0, 80)); return sp(u); }; }
})()`;
/** Android の WebView と おなじ: 読み上げも 音声認識も ない */
const NO_VOICE = `(() => { for (const k of ["speechSynthesis", "SpeechSynthesisUtterance", "SpeechRecognition", "webkitSpeechRecognition"]) { try { delete window[k]; } catch {} try { delete Window.prototype[k]; } catch {} if (k in window) Object.defineProperty(window, k, { value: undefined, configurable: true }); } })()`;

let bad = 0, n = 0;
const check = (name: string, ok: boolean, info: unknown = "") => { n++; if (!ok) bad++; console.log(`${ok ? "✔" : "✖"} ${name}${info === "" ? "" : `（${String(info)}）`}`); };

async function main() {
  const server = await ensureServer(3730, "loop23i");
  const db = new PrismaClient({ datasources: { db: { url: server.db! } } });
  const browser = await chromium.launch({ args: ["--autoplay-policy=no-user-gesture-required"] });
  try {
    const email = `loop23-${Date.now()}@example.com`;
    const password = "loop23-pass-1234";
    const parent = await db.parent.create({ data: { email, passwordHash: await hashSecret(password), pinHash: await hashSecret("2468"), settings: {} } });
    const child = await db.user.create({ data: { parentId: parent.id, nickname: "ハナ", schoolGrade: 1, friendCode: `IA-${Date.now() % 1000000}`, coins: 0 } });
    const at = new Date(Date.now() - 36 * 3600_000);
    await db.lessonProgress.createMany({ data: Array.from({ length: DONE }, (_, i) => ({ userId: child.id, lessonNo: i + 1, status: "COMPLETED" as const, completedAt: at, completedOn: day(-1), quizScore: 1, speedListeningBest: 1 })) });
    await db.testAttempt.createMany({ data: ASSESSMENTS.filter((a) => (a.kind === "MINI" || a.kind === "BOSS") && a.rangeEnd <= DONE).map((a) => ({ userId: child.id, assessmentId: a.id, source: "NORMAL" as const, score: 1, passed: true, isFirstAttempt: true, takenOn: day(-1), createdAt: at })) });

    const open = async (line: boolean): Promise<BrowserContext> => {
      const ctx = await browser.newContext({ viewport: { width: 360, height: 740 }, isMobile: true, hasTouch: true, locale: "ja-JP", timezoneId: "Asia/Tokyo", ...(line ? { userAgent: LINE_UA } : {}) });
      ctx.setDefaultTimeout(30_000);
      if (line) await ctx.addInitScript({ content: NO_VOICE });
      await ctx.addInitScript({ content: WATCH });
      return ctx;
    };
    const login = async (ctx: BrowserContext) => {
      const page = await ctx.newPage();
      await page.goto(`${server.base}/welcome`, { waitUntil: "domcontentloaded" });
      const note = await page.getByTestId("in-app-note").waitFor({ timeout: 8000 }).then(() => true, () => false);
      const href = note ? await page.getByTestId("in-app-note").locator("a").getAttribute("href") : null;
      const post = (u: string, b: unknown) => page.evaluate(async ([a, x]) => (await fetch(a as string, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(x) })).status, [u, b] as const);
      await post("/api/auth/login", { email, password });
      await post(`/api/children/${child.id}/select`, {});
      return { page, note, href };
    };

    for (const line of [true, false]) {
      const tag = line ? "LINE" : "ふつう";
      const ctx = await open(line);
      try {
        const { page, note, href } = await login(ctx);
        check(`${tag} /welcome の おしらせ`, note === line, href ?? "なし");
        await page.goto(`${server.base}/map`, { waitUntil: "domcontentloaded" });
        await page.getByText(/Lesson/).first().waitFor();
        await page.waitForTimeout(2500);
        check(`${tag} /map の おしらせ`, (await page.getByTestId("in-app-note").isVisible().catch(() => false)) === line);
        check(`${tag} /map よこに はみださない`, await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1));
        if (line) await page.screenshot({ path: ".tmp/loop23/line-map.png" });

        await page.goto(`${server.base}/recap/1`, { waitUntil: "domcontentloaded" });
        if (line) await page.waitForTimeout(30_000);
        else await page.getByText("さいごまで みたね！").waitFor({ timeout: 360_000 });
        const r = (await page.evaluate("({ mp3: window.__mp3, speak: window.__speak })")) as { mp3: number; speak: string[] };
        check(`${tag} まとめ L1: エマ先生の mp3 が なる`, r.mp3 >= 3, `${r.mp3} かい`);
        check(`${tag} まとめ L1: 機械の 声 0`, r.speak.length === 0, r.speak.slice(0, 5).join(" / "));

        const story = LIBRARY_INDEX.stories.find((s) => s.unlockLesson <= DONE)!;
        await page.goto(`${server.base}/library/story/${story.id}`, { waitUntil: "domcontentloaded" });
        await page.getByRole("button", { name: "▶ よみきかせ" }).click();
        const moved = await page.waitForFunction(() => document.querySelectorAll("ol li").length > 1 && !!document.querySelector("ol li:nth-child(2) .bg-\\[\\#fff4c2\\]"), null, { timeout: 30_000 }).then(() => true, () => false);
        check(`${tag} おはなし: 2 行めへ すすむ`, moved, story.id);

        if (line) {
          await page.goto(`${server.base}/yearly`, { waitUntil: "domcontentloaded" });
          const go = page.getByRole("button", { name: /はじめる|スタート/ }).first();
          if (await go.waitFor({ timeout: 15_000 }).then(() => true, () => false)) {
            await go.click();
            check("LINE ちからだめし: 「おとが でない」の おしらせ", await page.getByTestId("yearly-no-sound").waitFor({ timeout: 15_000 }).then(() => true, () => false));
            await page.screenshot({ path: ".tmp/loop23/line-yearly.png" });
          } else check("LINE ちからだめし: はじめられる", false, (await page.locator("main").innerText()).slice(0, 120));
        }
      } catch (e) { check(`${tag}: とちゅうで 止まった`, false, callLog(e)); }
      await ctx.close();
    }
  } finally {
    await browser.close();
    await db.$disconnect();
    await server.stop();
  }
  console.log(`CHECK-SUMMARY: loop23-inapp ${n - bad}/${n}`);
  process.exit(bad ? 1 : 0);
}
main().catch((e) => { console.error(e); process.exit(1); });
