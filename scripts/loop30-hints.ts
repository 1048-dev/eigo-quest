/**
 * 改善ループ 30: 5・6年の「🔊 ヒント」の 問題を ほんものの 画面で 見る（音は 出さない。データで 見る）。
 *
 *   npx next build && npx tsx scripts/loop30-hints.ts [--out .tmp/loop30]
 *
 * 使いすての DB（5544）に 保護者 ＋ 子ども。360×780 で ふくしゅうクエストを ひらき、問題ごとに
 *  - 「🔊 ヒント」の 問題は、出た ときに 声を ならさない。おすと なる
 *  - 「🔊 もういちど」の 問題は、出た ときに 声が なる
 *  - つよく いう ことばの 問題（L766〜）は 選択肢が ことば 3つ・よこに はみ出さない
 */
import { mkdirSync } from "node:fs";
import path from "node:path";
import { PrismaClient } from "@prisma/client";
import { chromium } from "./lib/browserLaunch";
import { hashSecret } from "@/lib/auth/password";
import { ASSESSMENTS } from "@/lib/curriculum";
import { FAKE_MEDIA, callLog } from "./lib/e2eRobot";
import { argOf, ensureServer } from "./lib/checkServer";

const OUT = path.resolve(argOf("out", ".tmp/loop30")!);
const LESSONS = [768, 876, 901, 906, 1042, 1081, 1126, 1169];
const day = (off: number) => new Date(Date.now() + off * 86_400_000).toLocaleDateString("sv-SE", { timeZone: "Asia/Tokyo" });
/** ならそうと した 声（mp3 の URL・読み上げの 文字）を おぼえる */
const SPY = `(() => {
  window.__said = [];
  const play = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () { window.__said.push(this.src || this.currentSrc); return play.apply(this, arguments); };
  // FAKE_MEDIA が speechSynthesis を 入れかえて いる ことも ある → ものに じかに
  const S = window.speechSynthesis;
  if (S) { const sp = S.speak; S.speak = function (u) { window.__said.push("speak:" + u.text); return sp.apply(S, arguments); }; }
})();`;
let ok = 0, bad = 0, all = 0;
const mark = (good: boolean, s: string) => { if (good) ok++; else bad++; console.log(`${good ? "✔" : "✖"} ${s}`); };

async function main() {
  mkdirSync(OUT, { recursive: true });
  const server = await ensureServer(3730, "loop30");
  const db = new PrismaClient({ datasources: { db: { url: server.db! } } });
  const browser = await chromium.launch();
  try {
    const email = `loop30-${Date.now()}@example.com`, password = "loop30-pass-1234";
    const [passwordHash, pinHash] = await Promise.all([hashSecret(password), hashSecret("2468")]);
    const parent = await db.parent.create({ data: { email, passwordHash, pinHash, settings: {} } });
    for (const [i, n] of LESSONS.entries()) {
      const u = await db.user.create({ data: { parentId: parent.id, nickname: `こ${i}`, schoolGrade: n > 800 ? 6 : 4, friendCode: `L30${i}-${Date.now() % 100000}`, lastStudyDate: day(-1) } });
      await db.lessonProgress.createMany({ data: Array.from({ length: n }, (_, k) => ({ userId: u.id, lessonNo: k + 1, status: "COMPLETED" as const, completedAt: new Date(Date.now() - 86_400_000), completedOn: day(-1), quizScore: 0.9 })) });
      await db.testAttempt.createMany({ data: ASSESSMENTS.filter((a) => (a.kind === "MINI" || a.kind === "BOSS") && a.rangeEnd <= n).map((a) => ({ userId: u.id, assessmentId: a.id, source: "NORMAL" as const, score: 0.9, passed: true, isFirstAttempt: true, takenOn: day(-2) })) });
      const ctx = await browser.newContext({ viewport: { width: 360, height: 780 }, isMobile: true, hasTouch: true, locale: "ja-JP", timezoneId: "Asia/Tokyo" });
      await ctx.addInitScript({ content: FAKE_MEDIA });
      await ctx.addInitScript({ content: SPY });
      const page = await ctx.newPage();
      try {
        await page.goto(`${server.base}/welcome`, { waitUntil: "domcontentloaded" });
        const post = (url: string, body: unknown) => page.evaluate(async ([a, b]) => (await fetch(a as string, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(b) })).status, [url, body] as const);
        await post("/api/auth/login", { email, password });
        await post(`/api/children/${u.id}/select`, {});
        await page.goto(`${server.base}/test/check-${n}`, { waitUntil: "domcontentloaded" });
        const counter = page.getByText(/^\d+ \/ \d+$/).first();
        await counter.waitFor({ timeout: 45_000 });
        const total = Number(((await counter.textContent()) ?? "").split("/")[1]);
        let hints = 0;
        for (let k = 1; k <= total; k++) {
          await page.getByText(new RegExp(`^${k} / ${total}$`)).first().waitFor({ timeout: 20_000 });
          await page.waitForTimeout(700);
          const card = page.locator(".card.p-5").first();
          const prompt = ((await card.locator("p").first().textContent()) ?? "").trim();
          const voice = async () => (await page.evaluate(() => (window as unknown as { __said: string[] }).__said)).filter((x) => /\.mp3|^speak:/.test(x));
          const button = card.getByRole("button", { name: /^(ヒントを きく|もういちど きく)$/ });
          if (await button.count()) {
            const hint = ((await button.textContent()) ?? "").includes("ヒント");
            const before = await voice();
            const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
            if (hint) {
              hints++;
              if (hints <= 2) await page.screenshot({ path: path.join(OUT, `L${n}-q${k}.png`) });
              await button.click();
              await page.waitForTimeout(500);
              const after = await voice();
              mark(before.length === 0 && after.length > 0 && over <= 1, `L${n} q${k} ヒント「${prompt}」出た とき ${before.length}・おして ${after.length}・はみ出し ${over}px`);
            } else {
              mark(before.length > 0 && over <= 1, `L${n} q${k} きく「${prompt}」出た とき ${before.length}・はみ出し ${over}px`);
            }
          }
          if (/つよく いう とき/.test(prompt)) {
            const words = await card.locator(".grid button").allTextContents();
            await page.screenshot({ path: path.join(OUT, `L${n}-stress-q${k}.png`) });
            mark(words.length === 3 && words.every((w) => /^[A-Za-z']+$/.test(w.trim())), `L${n} q${k}「${prompt}」${words.join(" / ")}`);
          }
          await page.evaluate(() => { (window as unknown as { __said: string[] }).__said = []; });
          // かく 問題は てきとうに 書く・いう 問題で おわり（こたえが あって いるかは qa-play が 見る）
          const input = card.locator("input");
          const pick = card.locator(".grid button:not([aria-label$='を きく'])");
          if (await input.count()) { await input.fill("a"); await card.getByRole("button", { name: "こたえる" }).click(); }
          else if (await pick.count()) await pick.first().click();
          else break;
        }
        console.log(`  L${n}: ヒントの 問題 ${hints} こ`); all += hints;
      } catch (e) { mark(false, `L${n} ${callLog(e)}`); }
      await ctx.close();
    }
  } finally {
    await browser.close();
    await db.$disconnect();
    await server.stop();
  }
  mark(all >= 5, `ヒントの 問題 ぜんぶで ${all} こ`);
  console.log(`CHECK-SUMMARY: ${ok}/${ok + bad}`);
  process.exitCode = bad ? 1 : 0;
}
void main();
