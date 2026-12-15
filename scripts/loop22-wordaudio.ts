/**
 * 改善ループ 22: よわい 電波（3G）で、ことばの 音（カード・TPR・はつおん）が 出てから 鳴るまでの 時間。
 * ループ 20 で「つぎの ことば」は さきに とる ように したが、ステップの **さいしょの ことば** は ステップが 出てから とりに いく。
 * 先生の じゅぎょうの あとの 1まいめの カードが 3G で どれだけ だまるかを はかる（ループ 20・21 の「つぎの ループの 候補」）。
 *
 *   npx next build && npx tsx scripts/loop22-wordaudio.ts [--net fast3g,slow3g] [--lesson 1] [--cards 4] [--teach 30]
 *
 * 1 回ごとに: あたらしい 子（ログイン）→ よわい 電波 → /lesson/N → 先生の じゅぎょうを --teach 秒 きいて のこりを とばす → カードを --cards まい
 *   （1まい 3.5秒 きいてから タップ → つぎへ）。カードの「（i/n）」が 出た 時刻から 音（mp3 の playing）まで を はかる。
 *   ブラウザの 声（機械の 声）が 出たら ✖。ネットワークは CDP（Chrome の Slow 3G / Fast 3G と おなじ 数）。
 */
import { PrismaClient } from "@prisma/client";
import { chromium } from "./lib/browserLaunch";
import { hashSecret } from "@/lib/auth/password";
import { FAKE_MEDIA, callLog } from "./lib/e2eRobot";
import { argOf, ensureServer } from "./lib/checkServer";

const NETS: Record<string, { latency: number; downloadThroughput: number; uploadThroughput: number }> = {
  slow3g: { latency: 400 * 5, downloadThroughput: ((500 * 1000) / 8) * 0.8, uploadThroughput: ((500 * 1000) / 8) * 0.8 },
  fast3g: { latency: 150 * 3.75, downloadThroughput: ((1.6 * 1000 * 1000) / 8) * 0.9, uploadThroughput: ((750 * 1000) / 8) * 0.9 },
  wifi: { latency: 20, downloadThroughput: (20 * 1000 * 1000) / 8, uploadThroughput: (10 * 1000 * 1000) / 8 },
};
const nets = (argOf("net") ?? "fast3g,slow3g").split(",").filter((n) => NETS[n]);
const LESSON = Number(argOf("lesson", "1"));
const CARDS = Number(argOf("cards", "4"));
const TEACH = Number(argOf("teach", "30"));
const day = (off: number) => new Date(Date.now() + off * 86_400_000).toLocaleDateString("sv-SE", { timeZone: "Asia/Tokyo" });
/** play() と ほんとうに 音が 出た（playing）・ブラウザの 声・カードの「（i/n）」が かわった 時刻 */
const WATCH = `(() => {
  const p = HTMLMediaElement.prototype.play;
  window.__plays = []; window.__cards = [];
  HTMLMediaElement.prototype.play = function () {
    const el = this;
    if (!el.__eq) { el.__eq = 1; el.addEventListener('playing', () => window.__plays.push({ src: String(el.src), t: performance.now() })); }
    return p.apply(this, arguments);
  };
  const s = window.speechSynthesis;
  if (s) { const sp = s.speak.bind(s); window.__speak = []; s.speak = function (u) { window.__speak.push({ text: String(u.text).slice(0, 40), t: performance.now() }); return sp(u); }; }
  let last = '';
  setInterval(() => {
    const el = [...document.querySelectorAll('p')].find((x) => /カード.*（\\d+\\/\\d+）/.test(x.textContent || ''));
    const now = el ? el.textContent : '';
    if (now && now !== last) { last = now; window.__cards.push({ label: now, t: performance.now() }); }
  }, 30);
})()`;

async function main() {
  const server = await ensureServer(3726, "loop22w");
  const db = new PrismaClient({ datasources: { db: { url: server.db! } } });
  const browser = await chromium.launch({ args: ["--autoplay-policy=no-user-gesture-required"] });
  let bad = 0;
  try {
    const email = `loop22w-${Date.now()}@example.com`;
    const password = "loop22w-pass-1234";
    const parent = await db.parent.create({ data: { email, passwordHash: await hashSecret(password), pinHash: await hashSecret("2468"), settings: {} } });
    for (const net of nets) {
      const child = await db.user.create({ data: { parentId: parent.id, nickname: "ハナ", schoolGrade: 1, friendCode: `VW-${Date.now() % 100000}`, coins: 0 } });
      if (LESSON > 1) {
        await db.lessonProgress.createMany({ data: Array.from({ length: LESSON - 1 }, (_, i) => ({ userId: child.id, lessonNo: i + 1, status: "COMPLETED" as const, completedAt: new Date(Date.now() - 36 * 3600_000), completedOn: day(-1), quizScore: 1, speedListeningBest: 1 })) });
      }
      const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: "ja-JP", timezoneId: "Asia/Tokyo" });
      await ctx.addInitScript({ content: FAKE_MEDIA });
      await ctx.addInitScript({ content: WATCH });
      const page = await ctx.newPage();
      const cdp = await ctx.newCDPSession(page);
      await cdp.send("Network.enable");
      try {
        await page.goto(`${server.base}/welcome`, { waitUntil: "domcontentloaded" });
        const post = (u: string, b: unknown) => page.evaluate(async ([a, x]) => (await fetch(a as string, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(x) })).status, [u, b] as const);
        await post("/api/auth/login", { email, password });
        await post(`/api/children/${child.id}/select`, {});
        await cdp.send("Network.emulateNetworkConditions", { offline: false, ...NETS[net] });
        await page.goto(`${server.base}/lesson/${LESSON}`, { waitUntil: "domcontentloaded", timeout: 180_000 });
        const restart = page.getByTestId("lesson-resume-restart");
        const start = page.getByTestId("teacher-start");
        await start.or(restart).first().waitFor({ timeout: 180_000 });
        if (await restart.isVisible().catch(() => false)) await restart.click();
        await start.click();
        // 先生の じゅぎょうを --teach 秒 きいてから（ほんとうの 子は 数分 きく）、のこりを とばす
        await page.waitForTimeout(TEACH * 1000);
        const next = page.getByTestId("teacher-next");
        for (let i = 0; i < 60; i++) {
          if (/れんしゅう/.test((await next.textContent().catch(() => "")) ?? "")) break;
          await page.getByTestId("teacher-skip").click({ timeout: 30_000 });
          await page.waitForTimeout(250);
        }
        await page.waitForTimeout(2000); // 子どもが「れんしゅう」ボタンを 見て おすまで
        await next.click();
        const label = page.getByText(/カード.*（\d+\/\d+）/).first();
        await label.waitFor({ timeout: 60_000 });
        const total = Number(/\/(\d+)）/.exec((await label.textContent()) ?? "")?.[1] ?? 0);
        const n = Math.min(CARDS, total);
        for (let i = 0; i < n; i++) {
          await page.getByText(new RegExp(`カード.*（${i + 1}/${total}）`)).first().waitFor({ timeout: 60_000 });
          await page.waitForTimeout(3500);
          if (i + 1 < n) {
            await page.locator("button[class*='aspect-[3/4]']").click();
            await page.waitForTimeout(1500);
            await page.getByRole("button", { name: "つぎへ ▶" }).click();
          }
        }
        await page.waitForTimeout(1500);
        const cards = (await page.evaluate("window.__cards")) as { label: string; t: number }[];
        const plays = ((await page.evaluate("window.__plays")) as { src: string; t: number }[]).filter((p) => p.src.includes(".mp3"));
        const speak = (await page.evaluate("window.__speak || []")) as { text: string; t: number }[];
        const rows: string[] = [];
        let robot = 0;
        for (let i = 0; i < n; i++) {
          const c = cards.find((x) => x.label.includes(`（${i + 1}/${total}）`));
          if (!c) { rows.push(`${i + 1}: ?`); continue; }
          const end = cards.find((x) => x.t > c.t)?.t ?? Infinity;
          const snd = plays.find((p) => p.t >= c.t && p.t < end);
          const sp = speak.filter((s) => s.t >= c.t && s.t < end && (!snd || s.t < snd.t));
          robot += sp.length;
          rows.push(`${i + 1}まいめ ${snd ? `${Math.round(snd.t - c.t)} ms` : "mp3 なし"}${sp.length ? `（機械の 声「${sp[0].text}」）` : ""}`);
        }
        // どの カードも 出て いる あいだに mp3 が 鳴り、機械の 声が ない こと
        const ok = robot === 0 && rows.length === n && rows.every((r) => / ms/.test(r));
        if (!ok) bad++;
        const line = `${ok ? "✔" : "✖"} ${net}: L${LESSON} カードが 出て から 音まで（250ms の 間を ふくむ）: ${rows.join(" / ")}`;
        console.log(line);
        await page.screenshot({ path: `.tmp/loop22/wordaudio-${net}.png` }).catch(() => undefined);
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
  console.log(`CHECK-SUMMARY: loop22-wordaudio ${nets.length - bad}/${nets.length}`);
  process.exit(bad ? 1 : 0);
}

main().catch((e) => { console.error(e); process.exit(1); });
