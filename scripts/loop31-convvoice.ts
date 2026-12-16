/**
 * 改善ループ 31: かいわの あいての 声（エマ先生の mp3）が、よわい 電波でも すぐ 出るか・機械の 声に ならないか。音は 出さない（データで 見る）。
 *
 *   npx next build && npx tsx scripts/loop31-convvoice.ts [--net wifi,fast3g,slow3g] [--lessons 1,300] [--turns 3] [--think 6] [--trace]
 *
 * 子ども（ログイン）→「つづきから」で かいわの ステップへ → はじめる → 候補を --turns 回 タップ（--think 秒 かんがえてから）。
 * ふきだしが ふえてから 音（mp3 の playing）まで の 時間と、speechSynthesis（機械の 声）に まわった 文を かぞえる。
 */
import { createHash } from "node:crypto";
import { PrismaClient } from "@prisma/client";
import { chromium } from "./lib/browserLaunch";
import { hashSecret } from "@/lib/auth/password";
import { buildLessonFlow } from "@/lib/curriculum/questions";
import { gateTestAfterLesson, getLesson } from "@/lib/curriculum";
import { FAKE_MEDIA, callLog } from "./lib/e2eRobot";
import { argOf, ensureServer } from "./lib/checkServer";

const NETS: Record<string, { latency: number; downloadThroughput: number; uploadThroughput: number }> = {
  slow3g: { latency: 400 * 5, downloadThroughput: ((500 * 1000) / 8) * 0.8, uploadThroughput: ((500 * 1000) / 8) * 0.8 },
  fast3g: { latency: 150 * 3.75, downloadThroughput: ((1.6 * 1000 * 1000) / 8) * 0.9, uploadThroughput: ((750 * 1000) / 8) * 0.9 },
  wifi: { latency: 20, downloadThroughput: (20 * 1000 * 1000) / 8, uploadThroughput: (10 * 1000 * 1000) / 8 },
};
const nets = (argOf("net") ?? "wifi,fast3g,slow3g").split(",").filter((n) => NETS[n]);
const LESSONS = (argOf("lessons") ?? "1,300").split(",").map(Number);
const TURNS = Number(argOf("turns", "3"));
const THINK = Number(argOf("think", "6")) * 1000;
const day = (off: number) => new Date(Date.now() + off * 86_400_000).toLocaleDateString("sv-SE", { timeZone: "Asia/Tokyo" });
/** ふきだし（あいて）の 数が かわった 時刻・mp3 の playing・機械の 声 */
const WATCH = `(() => {
  const p = HTMLMediaElement.prototype.play;
  window.__plays = []; window.__bubbles = []; window.__speak = []; window.__srcs = [];
  HTMLMediaElement.prototype.play = function () {
    const el = this;
    if (!el.__eq) { el.__eq = 1; el.addEventListener('playing', () => { if (String(el.src).includes('.mp3')) { window.__plays.push(performance.now()); window.__srcs.push(Math.round(performance.now()) + ' ' + String(el.src).slice(0, 5) + ' ' + String(el.src).slice(-12)); } }); }
    return p.apply(this, arguments);
  };
  const s = window.speechSynthesis;
  if (s) { const sp = s.speak.bind(s); s.speak = function (u) { window.__speak.push(String(u.text).slice(0, 60)); return sp(u); }; }
  let n = 0;
  setInterval(() => { const c = document.querySelectorAll('ul[aria-live] button[aria-label*="もういちど きく"]').length; if (c > n) window.__bubbles.push(performance.now()); n = c; }, 16);
})()`;

async function main() {
  const server = await ensureServer(3731, "loop31c");
  const db = new PrismaClient({ datasources: { db: { url: server.db! } } });
  const browser = await chromium.launch({ args: ["--autoplay-policy=no-user-gesture-required"] });
  let ok = 0, total = 0;
  try {
    const email = `loop31c-${Date.now()}@example.com`;
    const password = "loop31c-pass-1234";
    const parent = await db.parent.create({ data: { email, passwordHash: await hashSecret(password), pinHash: await hashSecret("2468"), settings: {} } });
    for (const net of nets) for (const n of LESSONS) {
      total++;
      const child = await db.user.create({ data: { parentId: parent.id, nickname: "ハナ", schoolGrade: 1, friendCode: `VC-${n}-${Date.now() % 1000000}`, coins: 0 } });
      if (n > 1) await db.lessonProgress.createMany({ data: Array.from({ length: n - 1 }, (_, i) => ({ userId: child.id, lessonNo: i + 1, status: "COMPLETED" as const, completedAt: new Date(Date.now() - 36 * 3600_000), completedOn: day(-1), quizScore: 1, speedListeningBest: 1 })) });
      // まとめテスト・ボスを クリアして いないと、その レッスンは 🔒 の まま（つづきからも 出ない）
      const gates = Array.from({ length: n - 1 }, (_, i) => gateTestAfterLesson(i + 1)).filter((a) => a !== undefined);
      if (gates.length) await db.testAttempt.createMany({ data: gates.map((a) => ({ userId: child.id, assessmentId: a.id, source: "NORMAL" as const, score: 1, passed: true, isFirstAttempt: true, coinsAwarded: 0, takenOn: day(-1) })) });
      const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: "ja-JP", timezoneId: "Asia/Tokyo" });
      await ctx.addInitScript({ content: FAKE_MEDIA });
      await ctx.addInitScript({ content: WATCH });
      const page = await ctx.newPage();
      try {
        await page.goto(`${server.base}/welcome`, { waitUntil: "domcontentloaded" });
        const post = (u: string, b: unknown) => page.evaluate(async ([a, x]) => (await fetch(a as string, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(x) })).status, [u, b] as const);
        await post("/api/auth/login", { email, password });
        await post(`/api/children/${child.id}/select`, {});
        const kinds = buildLessonFlow(getLesson(n)!).map((s) => s.kind);
        const ref = "c" + createHash("sha256").update(`lesson-resume:${child.id}`).digest("base64url").slice(0, 16);
        await page.evaluate((v) => localStorage.setItem("eq-lesson-resume-v1", JSON.stringify({ ...(v as object), at: Date.now() })), { ref, lessonNo: n, kinds: kinds.join(), step: kinds.indexOf("conversation"), logs: [], quizScore: 1, speedBest: 1 });
        const cdp = await ctx.newCDPSession(page);
        await cdp.send("Network.enable");
        await cdp.send("Network.emulateNetworkConditions", { offline: false, ...NETS[net]! });
        await page.goto(`${server.base}/lesson/${n}`, { waitUntil: "domcontentloaded", timeout: 180_000 });
        await page.getByTestId("lesson-resume-go").click({ timeout: 180_000 });
        const start = page.getByRole("button", { name: "▶ はじめる" });
        await start.waitFor({ timeout: 60_000 });
        await page.waitForTimeout(THINK);
        await start.click();
        for (let i = 0; i < TURNS; i++) {
          await page.waitForTimeout(THINK);
          const option = page.locator("button[data-hear]").first().locator("xpath=preceding-sibling::button");
          if (!(await option.isVisible().catch(() => false))) break;
          await option.click();
        }
        await page.waitForTimeout(THINK);
        const { bubbles, plays, speak } = (await page.evaluate("({ bubbles: window.__bubbles, plays: window.__plays, speak: window.__speak })")) as { bubbles: number[]; plays: number[]; speak: string[] };
        const waits = bubbles.map((b, i) => { const p = plays.find((x) => x >= b - 100 && x < (bubbles[i + 1] ?? Infinity)); return p === undefined ? null : Math.max(0, Math.round(p - b)); });
        const good = bubbles.length >= 2 && waits.every((w) => w !== null) && speak.length === 0;
        if (good) ok++;
        console.log(`${good ? "✔" : "✖"} ${net} L${n}: あいての セリフ ${bubbles.length}・出てから 音まで ${waits.map((w) => (w === null ? "なし" : `${w}ms`)).join(" / ")}・機械の 声 ${speak.length}${speak.length ? `（${speak.slice(0, 4).join(" / ")}）` : ""}`);
      } catch (e) {
        console.log(`✖ ${net} L${n}: ${callLog(e)}`);
      }
      if (process.argv.includes("--trace")) console.log(await page.evaluate("JSON.stringify({ bubbles: window.__bubbles.map(Math.round), plays: window.__srcs, net: performance.getEntriesByType('resource').filter((e) => /mp3|api.conversation|index.bin/.test(e.name)).map((e) => [e.name.slice(-12), Math.round(e.startTime), Math.round(e.responseEnd)].join(' ')) }, null, 1)").catch(() => ""));
      await ctx.close();
    }
  } finally {
    await browser.close();
    await db.$disconnect();
    await server.stop();
  }
  console.log(`CHECK-SUMMARY: loop31-convvoice ${ok}/${total}`);
  process.exit(ok === total ? 0 : 1);
}
main().catch((e) => { console.error(e); process.exit(1); });
