/**
 * 改善ループ 21: よわい 電波（3G）で マップ → レッスンの「はじめる」が 出るまで、なにを どの じゅんに よんで いるか。
 * ループ 19 で「Slow 3G で /lesson の はじめる まで 33秒」と わかったが、なにが おそいかは しらべて いなかった。
 *
 *   npx next build && npx tsx scripts/loop21-lessonload.ts [--net slow3g,fast3g] [--lesson 1] [--from map|direct]
 *
 * 1 回ごとに: あたらしい 子（ログイン）→ マップ（3秒）→ マップの リンクで レッスン（--from direct なら URL を ひらく）→ teacher-start。
 * 「リンクを おした」から「はじめる が 出た」まで の あいだに はじまった よみこみを ぜんぶ（はじめ・おわり・バイト）ならべる。
 * ネットワークは CDP（Chrome の「Slow 3G」「Fast 3G」と おなじ 数）。キャッシュは つかう（マップで よんだ ものは のこる）。
 */
import { PrismaClient } from "@prisma/client";
import { chromium } from "./lib/browserLaunch";
import { hashSecret } from "@/lib/auth/password";
import { FAKE_MEDIA, callLog } from "./lib/e2eRobot";
import { argOf, ensureServer } from "./lib/checkServer";

const NETS: Record<string, { latency: number; downloadThroughput: number; uploadThroughput: number }> = {
  slow3g: { latency: 400 * 5, downloadThroughput: ((500 * 1000) / 8) * 0.8, uploadThroughput: ((500 * 1000) / 8) * 0.8 },
  fast3g: { latency: 150 * 3.75, downloadThroughput: ((1.6 * 1000 * 1000) / 8) * 0.9, uploadThroughput: ((750 * 1000) / 8) * 0.9 },
};
const nets = (argOf("net") ?? "slow3g,fast3g").split(",").filter((n) => NETS[n]);
const LESSON = Number(argOf("lesson", "1"));
const FROM = argOf("from", "map");
const MAPWAIT = Number(argOf("mapwait", "3"));
const ALL = process.argv.includes("--all");
/** 「しゅっぱつ！」まで スクロールしてから おすまでの 秒（子どもは スクロールして すこし 見てから おす） */
const SCROLLWAIT = Number(argOf("scrollwait", "0"));
const day = (off: number) => new Date(Date.now() + off * 86_400_000).toLocaleDateString("sv-SE", { timeZone: "Asia/Tokyo" });

async function main() {
  const server = await ensureServer(3724, "loop21l");
  const db = new PrismaClient({ datasources: { db: { url: server.db! } } });
  const browser = await chromium.launch();
  let bad = 0;
  try {
    const email = `loop21l-${Date.now()}@example.com`;
    const password = "loop21l-pass-1234";
    const parent = await db.parent.create({ data: { email, passwordHash: await hashSecret(password), pinHash: await hashSecret("2468"), settings: {} } });
    for (const net of nets) {
      const child = await db.user.create({ data: { parentId: parent.id, nickname: "ハナ", schoolGrade: 1, friendCode: `VL-${Date.now() % 100000}`, coins: 0 } });
      if (LESSON > 1) {
        await db.lessonProgress.createMany({ data: Array.from({ length: LESSON - 1 }, (_, i) => ({ userId: child.id, lessonNo: i + 1, status: "COMPLETED" as const, completedAt: new Date(Date.now() - 36 * 3600_000), completedOn: day(-1), quizScore: 1, speedListeningBest: 1 })) });
      }
      const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: "ja-JP", timezoneId: "Asia/Tokyo" });
      await ctx.addInitScript({ content: FAKE_MEDIA });
      const page = await ctx.newPage();
      const cdp = await ctx.newCDPSession(page);
      await cdp.send("Network.enable");
      const reqs = new Map<string, { url: string; type: string; start: number; end?: number; bytes: number; canceled?: boolean }>();
      let lastTs = 0;
      cdp.on("Network.requestWillBeSent", (e: { requestId: string; request: { url: string }; timestamp: number; type?: string }) => {
        lastTs = Math.max(lastTs, e.timestamp);
        reqs.set(e.requestId, { url: e.request.url, type: e.type ?? "?", start: e.timestamp, bytes: 0 });
      });
      cdp.on("Network.loadingFinished", (e: { requestId: string; encodedDataLength: number; timestamp: number }) => {
        lastTs = Math.max(lastTs, e.timestamp);
        const r = reqs.get(e.requestId);
        if (r) { r.end = e.timestamp; r.bytes = e.encodedDataLength; }
      });
      cdp.on("Network.loadingFailed", (e: { requestId: string; timestamp: number; canceled?: boolean }) => {
        const r = reqs.get(e.requestId);
        if (r) { r.end = e.timestamp; r.canceled = !!e.canceled; }
      });
      try {
        await page.goto(`${server.base}/welcome`, { waitUntil: "domcontentloaded" });
        const post = (u: string, b: unknown) => page.evaluate(async ([a, x]) => (await fetch(a as string, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(x) })).status, [u, b] as const);
        await post("/api/auth/login", { email, password });
        await post(`/api/children/${child.id}/select`, {});
        await cdp.send("Network.emulateNetworkConditions", { offline: false, ...NETS[net] });
        const tMap = Date.now();
        const mapAt = lastTs;
        let mapSec = 0;
        if (FROM === "map") {
          await page.goto(`${server.base}/map`, { waitUntil: "domcontentloaded", timeout: 180_000 });
          await page.getByText(/きょうの クエスト/).first().waitFor({ timeout: 180_000 }).catch(() => undefined);
          mapSec = (Date.now() - tMap) / 1000;
          await page.waitForTimeout(MAPWAIT * 1000);
        }
        await page.evaluate("fetch('/api/health').catch(() => 0)");
        await page.waitForTimeout(300);
        if (FROM === "map" && SCROLLWAIT > 0) {
          await page.locator(`a[href="/lesson/${LESSON}"]`).first().scrollIntoViewIfNeeded().catch(() => undefined);
          await page.waitForTimeout(SCROLLWAIT * 1000);
        }
        const clickAt = lastTs;
        const tLesson = Date.now();
        const viaLink = FROM === "map" && (await page.locator(`a[href="/lesson/${LESSON}"]`).first().click({ timeout: 30_000 }).then(() => true, () => false));
        if (!viaLink) await page.goto(`${server.base}/lesson/${LESSON}`, { waitUntil: "domcontentloaded", timeout: 180_000 });
        const tTitle = await page.getByText(/レッスンを よみこみちゅう/).first().waitFor({ timeout: 180_000 }).then(() => (Date.now() - tLesson) / 1000, () => NaN);
        await page.getByTestId("teacher-start").waitFor({ timeout: 240_000 });
        const lessonSec = (Date.now() - tLesson) / 1000;
        const doneAt = clickAt + lessonSec;
        const rows = [...reqs.values()].filter((r) => r.start >= (ALL ? mapAt : clickAt - 0.05) && r.start <= doneAt);
        const kb = rows.reduce((s, r) => s + r.bytes, 0) / 1024;
        const canceled = rows.filter((r) => r.canceled).length;
        const line = `✔ ${net}（${viaLink ? "マップの リンク" : "URL"}・L${LESSON}）: マップ ${mapSec.toFixed(1)}秒・「よみこみちゅう」${tTitle.toFixed(1)}秒・はじめる ${lessonSec.toFixed(1)}秒・その あいだの よみこみ ${rows.length} こ ${Math.round(kb)} KB・とちゅうで やめた ${canceled} こ`;
        console.log(line);
        const short = (u: string) => u.replace(server.base, "").replace(/\?.*$/, "").slice(0, 90);
        for (const r of rows.sort((a, b) => a.start - b.start)) {
          console.log(`   ${(r.start - clickAt).toFixed(1).padStart(6)} → ${r.end ? (r.end - clickAt).toFixed(1).padStart(6) : "     …"}  ${String(Math.round(r.bytes / 1024)).padStart(5)} KB  ${r.type.padEnd(10)} ${short(r.url)}${r.canceled ? "  （やめた）" : ""}`);
        }
        await page.screenshot({ path: `.tmp/loop21/lessonload-${net}.png` }).catch(() => undefined);
      } catch (e) {
        bad++;
        console.log(`✖ ${net}: ${callLog(e)}`);
      }
      await ctx.close();
    }
  } finally {
    await browser.close();
    await db.$disconnect();
    await server.stop();
  }
  console.log(`CHECK-SUMMARY: loop21-lessonload ${nets.length - bad}/${nets.length}`);
  process.exit(bad ? 1 : 0);
}

main().catch((e) => { console.error(e); process.exit(1); });
