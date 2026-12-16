/**
 * 改善ループ 33: テストに おちた 子が「まちがえた もんだいを れんしゅう」を して、もういちど ちょうせん する（画面・音は 出さない）。
 *
 *   npx next build && npx tsx scripts/loop33-practice.ts [--base <url> --db <url>]
 *
 * 1年（mini-1-5）・4年（mini-601-605）・6年（mini-1101-1105。かく 問題が ある）で:
 *  いつも 1ばんめの 選択肢 → おちる → れんしゅう（1問めは わざと まちがえる → みどりの わく・さいごに もういちど 出る）→ ぜんぶ できた → もういちど
 * 見る こと: 数が あって いる・時間切れの 棒が ない・横に はみでない・1年は 漢字なし・記録が ふえない・エラー 0。
 */
import { mkdirSync } from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { PrismaClient } from "@prisma/client";
import { chromium, LAUNCH_OPTS } from "./lib/browserLaunch";
import { ASSESSMENTS } from "@/lib/curriculum";
import type { PublicQuestion } from "@/lib/curriculum/questions";
import type { TestSubmitResponse } from "@/lib/api/contracts";
import { practiceItems, practiceView } from "@/components/test/WrongPractice";
import { FAKE_MEDIA, callLog, waitArmed } from "./lib/e2eRobot";
import { CHOICE_BUTTONS, QUESTION_CARD } from "./lib/prodRobot";
import { argOf, ensureServer } from "./lib/checkServer";

const OUT = path.resolve(argOf("out", ".tmp/loop33")!);
const TESTS = argOf("tests", "mini-1-5,mini-601-605,mini-1101-1105")!.split(",");
/** ひくい 画面（560 など）では「わかった」まで うごく ことを 見る */
const H = Number(argOf("height", "740"));
const results: boolean[] = [];
const check = (name: string, ok: boolean, detail = "") => { results.push(ok); console.log(`${ok ? "✔" : "✖"} ${name}${detail ? `: ${detail}` : ""}`); };

async function main() {
  mkdirSync(OUT, { recursive: true });
  const server = await ensureServer(3741, "loop33");
  const db = new PrismaClient({ datasources: { db: { url: server.db! } } });
  const browser = await chromium.launch(LAUNCH_OPTS);
  try {
    for (const id of TESTS) {
      const a = ASSESSMENTS.find((x) => x.id === id)!;
      console.log(`▶ ${id}`);
      await db.rateLimitBucket.deleteMany({ where: { key: { startsWith: "trial-create:" } } });
      const ctx = await browser.newContext({ viewport: { width: 360, height: H }, isMobile: true, hasTouch: true, locale: "ja-JP", timezoneId: "Asia/Tokyo" });
      await ctx.addInitScript({ content: FAKE_MEDIA });
      const page = await ctx.newPage();
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message.slice(0, 160)));
      let questions: PublicQuestion[] = [];
      let sent: TestSubmitResponse | null = null;
      page.on("response", async (r) => {
        if (r.request().method() !== "POST") return;
        if (/\/api\/tests\/.+\/start$/.test(r.url())) questions = ((await r.json().catch(() => null)) as { questions: PublicQuestion[] } | null)?.questions ?? [];
        if (/\/api\/tests\/.+\/submit$/.test(r.url())) sent = (await r.json().catch(() => null)) as TestSubmitResponse | null;
      });
      try {
        await page.goto(`${server.base}/welcome`, { waitUntil: "domcontentloaded" });
        await page.getByRole("button", { name: "おためしで あそぶ" }).click({ timeout: 60_000 });
        await page.waitForURL(/\/map$/, { timeout: 60_000, waitUntil: "commit" });
        await page.waitForLoadState("networkidle", { timeout: 30_000 }).catch(() => undefined);
        const token = (await ctx.cookies()).find((c) => c.name === "eq_trial_learner")!.value;
        const user = await db.user.findFirstOrThrow({ where: { trialTokenHash: createHash("sha256").update(token).digest("hex") } });
        const at = new Date(Date.now() - 36 * 3600_000);
        const day = at.toLocaleDateString("sv-SE", { timeZone: "Asia/Tokyo" });
        await db.lessonProgress.createMany({ data: Array.from({ length: a.rangeEnd }, (_, i) => ({ userId: user.id, lessonNo: i + 1, status: "COMPLETED" as const, completedAt: at, completedOn: day, quizScore: 1, speedListeningBest: 1 })) });
        await db.testAttempt.createMany({ data: ASSESSMENTS.filter((x) => (x.kind === "MINI" || x.kind === "BOSS") && x.rangeEnd < a.rangeEnd)
          .map((x) => ({ userId: user.id, assessmentId: x.id, source: "NORMAL" as const, score: 1, passed: true, isFirstAttempt: true, takenOn: day, createdAt: at })) });
        // よみあげの 学年（かな）を あたらしく するため、マップから
        await page.goto(`${server.base}/map`, { waitUntil: "networkidle" }).catch(() => undefined);
        await page.goto(`${server.base}/test/${id}`, { waitUntil: "domcontentloaded" });
        await page.addStyleTag({ content: "nav.fixed.bottom-0, nav.fixed.bottom-0 * { pointer-events: none !important; }" });
        const card = page.locator(QUESTION_CARD).first();
        await card.waitFor({ timeout: 45_000 });
        for (let i = 0; i < a.questionCount; i++) {
          const h = await card.elementHandle();
          if (await card.getByLabel("えいごで かいてね").isVisible().catch(() => false)) { await card.getByLabel("えいごで かいてね").fill("zzz"); await card.getByRole("button", { name: "こたえる" }).click(); }
          else { await waitArmed(card); await card.locator(CHOICE_BUTTONS).first().click({ timeout: 10_000 }); }
          await h!.waitForElementState("hidden", { timeout: 20_000 });
        }
        await page.getByRole("heading", { name: /おしい！/ }).waitFor({ timeout: 45_000 });
        const items = practiceItems(questions, sent!.feedback);
        const wrong = sent!.feedback.filter((f) => !f.correct).length;
        check(`${id} れんしゅうの 数`, items.length === wrong && wrong > 2, `まちがい ${wrong}・れんしゅう ${items.length}`);
        const btn = page.getByTestId("test-practice");
        const box = (await btn.boundingBox())!;
        check(`${id} ボタンが スクロールなしで 見える`, box.y + box.height < H - 64, `${Math.round(box.y + box.height)}px`);
        await page.screenshot({ path: path.join(OUT, `${id}-1-result.png`) });
        const before = await db.testAttempt.count({ where: { userId: user.id } });
        const mem = await db.itemResponse.count({ where: { userId: user.id } });
        await btn.click();
        let queue = items.map((_, i) => i), turn = 0, missed = false, kanji = "", wide = 0;
        while (queue.length) {
          const it = items[queue[0]], view = practiceView(it.q, turn);
          const left = ((await page.getByTestId("practice-left").textContent()) ?? "").trim();
          if (left !== `あと ${queue.length}`) throw new Error(`のこりの 数: 画面「${left}」/ ${queue.length}`);
          const miss = !missed;
          const h = await card.elementHandle();
          if (it.q.type === "spell") { await card.getByLabel("えいごで かいてね").fill(miss ? "zzz" : it.answer); await card.getByRole("button", { name: "こたえる" }).click(); }
          else { await waitArmed(card); await card.locator(CHOICE_BUTTONS).nth(view.choices!.findIndex((c) => (c.id === it.answer) !== miss)).click({ timeout: 10_000 }); }
          if (miss) {
            missed = true;
            await page.getByTestId("practice-go-on").waitFor({ timeout: 10_000 });
            if (it.q.type !== "spell") {
              const green = await card.locator("button.outline").evaluateAll((els) => els.map((e) => e.textContent ?? ""));
              check(`${id} まちがえたら 正しい こたえが みどりの わく`, green.length === 1 && green[0] === view.choices!.find((c) => c.id === it.answer)!.label, green.join(" / "));
            }
            await page.waitForTimeout(300);
            const go = (await page.getByTestId("practice-go-on").boundingBox())!;
            const right = it.q.type === "spell" ? null : await card.locator("button.outline").first().boundingBox();
            check(`${id} まちがえた あと、「わかった」と 正しい こたえが 画面の 中`, go.y >= 0 && go.y + go.height <= H && (!right || right.y >= 0), `わかった ${Math.round(go.y + go.height)}px・こたえ ${right ? Math.round(right.y) : "—"}px`);
            await page.screenshot({ path: path.join(OUT, `${id}-2-wrong.png`) });
            await page.getByTestId("practice-go-on").click();
            queue = [...queue.slice(1), queue[0]];
          } else queue = queue.slice(1);
          if (a.rangeEnd <= 400) kanji += (await page.locator("main").innerText()).replace(/[^一-龠]/g, "");
          wide = Math.max(wide, await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth));
          await h!.waitForElementState("hidden", { timeout: 20_000 });
          turn++;
        }
        await page.getByTestId("practice-done").waitFor({ timeout: 10_000 });
        await page.screenshot({ path: path.join(OUT, `${id}-3-done.png`) });
        check(`${id} ぜんぶ できるまで（まちがえた ものは もういちど）`, turn === items.length + 1, `${turn} 回`);
        check(`${id} はみでない・漢字なし（1・2年）`, wide <= 0 && kanji === "", `${wide}px ${kanji}`);
        check(`${id} 記録は ふえない`, (await db.testAttempt.count({ where: { userId: user.id } })) === before && (await db.itemResponse.count({ where: { userId: user.id } })) === mem);
        await page.getByTestId("practice-retry").click();
        await page.getByText(`1 / ${a.questionCount}`, { exact: true }).waitFor({ timeout: 45_000 });
        check(`${id} もういちど ちょうせん → 1問めから`, true);
        check(`${id} エラー`, errors.length === 0, errors.join(" / ") || "0");
      } catch (e) {
        await page.screenshot({ path: path.join(OUT, `${id}-fail.png`) }).catch(() => undefined);
        check(`${id} とちゅうで 止まった`, false, callLog(e));
      }
      await ctx.close();
    }
  } finally {
    await browser.close().catch(() => undefined);
    await db.$disconnect();
    await server.stop();
  }
  const ng = results.filter((x) => !x).length;
  console.log(`CHECK-SUMMARY: ${results.length - ng}/${results.length}`);
  process.exit(ng ? 1 : 0);
}
main().catch((e) => { console.error(e); process.exit(1); });
