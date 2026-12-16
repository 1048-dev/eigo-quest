/**
 * 改善ループ 29: 1・2年の 問題の 選択肢の 🔊 を ほんものの 画面で おし、なにが なるかを 見る（音は 出さない。データで 見る）。
 *
 *   npx next build && npx tsx scripts/loop29-choices.ts [--out .tmp/loop29]
 *
 * 使いすての DB（5544）に 保護者 ＋ 子ども。360×780 で ふくしゅうクエストを ひらき、問題ごとに
 *  - 「🔊で」と 書いて あれば 選択肢に 🔊 が ある
 *  - 🔊 を おすと、つづり・しるし（a_e・ズ（z））では なく おてほんの ことばの 声（mp3。なければ ブラウザの 読み上げの 文字）
 *  - よこに はみ出さない
 */
import { mkdirSync } from "node:fs";
import path from "node:path";
import { PrismaClient } from "@prisma/client";
import { chromium } from "./lib/browserLaunch";
import { hashSecret } from "@/lib/auth/password";
import { ASSESSMENTS } from "@/lib/curriculum";
import { choiceAudio } from "@/lib/curriculum/questions";
import { itemTtsText, ttsHash } from "@/lib/speech/ttsKey";
import { FAKE_MEDIA, callLog } from "./lib/e2eRobot";
import { argOf, ensureServer } from "./lib/checkServer";

const OUT = path.resolve(argOf("out", ".tmp/loop29")!);
const LESSONS = [116, 141, 151, 271, 301, 322, 336, 361, 643];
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
let ok = 0, bad = 0;
const mark = (good: boolean, s: string) => { if (good) ok++; else bad++; console.log(`${good ? "✔" : "✖"} ${s}`); };

async function main() {
  mkdirSync(OUT, { recursive: true });
  const server = await ensureServer(3729, "loop29");
  const db = new PrismaClient({ datasources: { db: { url: server.db! } } });
  const browser = await chromium.launch();
  try {
    const email = `loop29-${Date.now()}@example.com`, password = "loop29-pass-1234";
    const [passwordHash, pinHash] = await Promise.all([hashSecret(password), hashSecret("2468")]);
    const parent = await db.parent.create({ data: { email, passwordHash, pinHash, settings: {} } });
    for (const [i, n] of LESSONS.entries()) {
      const u = await db.user.create({ data: { parentId: parent.id, nickname: `こ${i}`, schoolGrade: n > 400 ? 4 : n > 200 ? 2 : 1, friendCode: `L29${i}-${Date.now() % 100000}`, lastStudyDate: day(-1) } });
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
        let seen = 0;
        for (let k = 1; k <= total; k++) {
          await page.getByText(new RegExp(`^${k} / ${total}$`)).first().waitFor({ timeout: 20_000 });
          await page.waitForTimeout(700);
          const card = page.locator(".card.p-5").first();
          const prompt = ((await card.locator("p").first().textContent()) ?? "").trim();
          const withAudio = card.getByTestId("choice-with-audio");
          const count = await withAudio.count();
          if (/🔊で|まとまり/.test(prompt)) {
            seen++;
            const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
            await page.screenshot({ path: path.join(OUT, `L${n}-q${k}.png`) });
            mark(over <= 1 && (/🔊で/.test(prompt) ? count >= 2 : count === 0), `L${n} q${k}「${prompt}」🔊 ${count} こ・はみ出し ${over}px`);
            for (let c = 0; c < count; c++) {
              const btn = withAudio.nth(c).locator("button", { hasText: "🔊" });
              const label = ((await btn.getAttribute("aria-label")) ?? "").replace(/ を きく$/, "");
              await page.evaluate(() => { (window as unknown as { __said: string[] }).__said = []; });
              await btn.click();
              await page.waitForTimeout(500);
              const said = (await page.evaluate(() => (window as unknown as { __said: string[] }).__said)).join(" ");
              // 問題の ことばは わからないので、おてほんの 2つの どちらか
              const first = choiceAudio(label, ""), wants = [...new Set([first, choiceAudio(label, first), ...(/^u[_…]e$/.test(label) ? ["flute", "tube"] : [])])];
              const hit = wants.find((w) => said.includes(ttsHash(itemTtsText(w))) || said.includes(`speak:${w}`));
              mark(!!hit, `  「${label}」→ ${hit ? `${hit}${said.includes("speak:") ? "（ブラウザの 声）" : "（エマ先生の 声）"}` : `？ ${said.slice(0, 160)}`}`);
            }
          }
          await card.locator(".grid button:not([aria-label$='を きく'])").first().click();
        }
        if (!seen) console.log(`  L${n}: こんかいの 種では あたらしい 形の 問題が 出なかった`);
      } catch (e) { mark(false, `L${n} ${callLog(e)}`); }
      await ctx.close();
    }
  } finally {
    await browser.close();
    await db.$disconnect();
    await server.stop();
  }
  console.log(`CHECK-SUMMARY: ${ok}/${ok + bad}`);
  process.exitCode = bad ? 1 : 0;
}
void main();
