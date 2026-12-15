/**
 * 改善ループ 22: ほんものの 声が そろった レッスン（L1〜L1098）を さいごまで あそぶ あいだに、**ブラウザの 声（機械の 声）** に
 * なる 文が ないか。mp3 が ない 文（目じるし /tts/index.txt に ない）は speechSynthesis に まわる ので、それを ぜんぶ ならべる。
 *
 *   npx next build && npx tsx scripts/loop22-robotvoice.ts [--lessons 1,35,200,612,900,1098]
 *
 * 1 レッスンごとに: あたらしい 子（ログイン・まえの レッスンは クリア）→ /lesson/N → ロボット（playLesson ＋ lessonOracle）が さいごまで。
 * speechSynthesis.speak に きた 文（ことば・lang）と、ならした mp3 の 数を かぞえる。ふつうの 電波（wifi）。
 */
import { PrismaClient } from "@prisma/client";
import { chromium } from "./lib/browserLaunch";
import { hashSecret } from "@/lib/auth/password";
import { buildLessonFlow } from "@/lib/curriculum/questions";
import { ASSESSMENTS, getLesson } from "@/lib/curriculum";
import { FAKE_MEDIA, callLog, playLesson } from "./lib/e2eRobot";
import { lessonOracle } from "./lib/prodRobot";
import { argOf, ensureServer } from "./lib/checkServer";

const LESSONS = (argOf("lessons") ?? "1,35,200,612,900,1098").split(",").map(Number).filter((n) => n >= 1 && n <= 1200);
const day = (off: number) => new Date(Date.now() + off * 86_400_000).toLocaleDateString("sv-SE", { timeZone: "Asia/Tokyo" });
const WATCH = `(() => {
  const p = HTMLMediaElement.prototype.play;
  window.__mp3 = 0;
  HTMLMediaElement.prototype.play = function () { if (String(this.src).includes('.mp3')) window.__mp3++; return p.apply(this, arguments); };
  const s = window.speechSynthesis;
  if (s) { const sp = s.speak.bind(s); window.__speak = []; s.speak = function (u) { window.__speak.push({ text: String(u.text).slice(0, 80), lang: String(u.lang || ''), at: location.pathname }); return sp(u); }; }
})()`;
const NAV_OFF = `(() => { const f = () => { const s = document.createElement("style"); s.textContent = "nav.fixed.bottom-0, nav.fixed.bottom-0 * { pointer-events: none !important; }"; (document.head || document.documentElement).appendChild(s); }; if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", f); else f(); })()`;

async function main() {
  const server = await ensureServer(3728, "loop22r");
  const db = new PrismaClient({ datasources: { db: { url: server.db! } } });
  const browser = await chromium.launch({ args: ["--autoplay-policy=no-user-gesture-required"] });
  let bad = 0;
  const all = new Map<string, { n: number; lessons: Set<number>; lang: string }>();
  try {
    const email = `loop22r-${Date.now()}@example.com`;
    const password = "loop22r-pass-1234";
    const parent = await db.parent.create({ data: { email, passwordHash: await hashSecret(password), pinHash: await hashSecret("2468"), settings: {} } });
    for (const n of LESSONS) {
      const child = await db.user.create({ data: { parentId: parent.id, nickname: "ハナ", schoolGrade: Math.min(6, Math.floor((n - 1) / 200) + 1), friendCode: `VR-${n}-${Date.now() % 100000}`, coins: 0 } });
      if (n > 1) {
        await db.lessonProgress.createMany({ data: Array.from({ length: n - 1 }, (_, i) => ({ userId: child.id, lessonNo: i + 1, status: "COMPLETED" as const, completedAt: new Date(Date.now() - 36 * 3600_000), completedOn: day(-1), quizScore: 1, speedListeningBest: 1 })) });
        const gates = ASSESSMENTS.filter((a) => (a.kind === "MINI" || a.kind === "BOSS") && a.rangeEnd <= n - 1);
        if (gates.length) await db.testAttempt.createMany({ data: gates.map((a) => ({ userId: child.id, assessmentId: a.id, source: "NORMAL" as const, score: 1, passed: true, isFirstAttempt: true, takenOn: day(-1), createdAt: new Date(Date.now() - 36 * 3600_000) })) });
      }
      const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: "ja-JP", timezoneId: "Asia/Tokyo" });
      ctx.setDefaultTimeout(30_000);
      await ctx.addInitScript({ content: FAKE_MEDIA });
      await ctx.addInitScript({ content: WATCH });
      await ctx.addInitScript({ content: NAV_OFF });
      const page = await ctx.newPage();
      try {
        await page.goto(`${server.base}/welcome`, { waitUntil: "domcontentloaded" });
        const post = (u: string, b: unknown) => page.evaluate(async ([a, x]) => (await fetch(a as string, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(x) })).status, [u, b] as const);
        await post("/api/auth/login", { email, password });
        await post(`/api/children/${child.id}/select`, {});
        // 目じるし（index.txt）を よんで から（マップを とおる 子と おなじ）
        await page.goto(`${server.base}/map`, { waitUntil: "domcontentloaded" });
        await page.waitForLoadState("networkidle", { timeout: 30_000 }).catch(() => undefined);
        await page.goto(`${server.base}/lesson/${n}`, { waitUntil: "domcontentloaded" });
        const kinds = buildLessonFlow(getLesson(n)!).map((s) => s.kind);
        const r = await playLesson(page, n, kinds, lessonOracle(n));
        await page.waitForTimeout(1500);
        const speak = (await page.evaluate("window.__speak || []")) as { text: string; lang: string; at: string }[];
        const mp3 = (await page.evaluate("window.__mp3")) as number;
        const lesson = speak.filter((s) => s.at.startsWith("/lesson"));
        for (const s of lesson) {
          const k = `${s.lang} ${s.text}`;
          const e = all.get(k) ?? { n: 0, lessons: new Set<number>(), lang: s.lang };
          e.n++; e.lessons.add(n); all.set(k, e);
        }
        const ok = r.resultTitle === `Lesson ${n} クリア！`;
        if (!ok) bad++;
        console.log(`${ok ? "✔" : "✖"} L${n}: ${r.resultTitle}・mp3 ${mp3} かい・機械の 声 ${lesson.length} かい${lesson.length ? `（${[...new Set(lesson.map((s) => s.text))].slice(0, 6).join(" / ")}）` : ""}`);
      } catch (e) {
        bad++;
        console.log(`✖ L${n}: ${callLog(e)}`);
      }
      await ctx.close();
    }
  } finally {
    await browser.close();
    await db.$disconnect();
    await server.stop();
  }
  console.log("\n機械の 声に なった 文（ぜんぶ）:");
  for (const [k, v] of [...all].sort((a, b) => b[1].n - a[1].n)) console.log(`  ${v.n}かい [L${[...v.lessons].join(",L")}] ${k}`);
  console.log(`CHECK-SUMMARY: loop22-robotvoice ${LESSONS.length - bad}/${LESSONS.length}・機械の 声の 文 ${all.size}`);
  process.exit(bad ? 1 : 0);
}

main().catch((e) => { console.error(e); process.exit(1); });
