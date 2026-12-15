/**
 * 改善ループ 25: iPhone の ホーム画面の アイコン（Web アプリ）から ひらいた ときの まね（WebKit・navigator.standalone = true・
 * 音声認識は ある ように 見えて うごかない）と、ふつうの Safari の まね。レッスン 1 を さいごまで あそび、マップの おしらせを 見る。
 *
 *   npx next build && npx tsx scripts/loop25-home.ts
 *
 * silent: なにも おきずに おわる ／ refused: service-not-allowed ／ safari: ふつう（おしらせ なし）
 * ほんものの iPhone では ない（にせの 音声認識）。
 */
import { mkdirSync } from "node:fs";
import { webkit } from "./lib/browserLaunch";
import { getLesson } from "@/lib/curriculum";
import { buildLessonFlow } from "@/lib/curriculum/questions";
import { FAKE_MEDIA, callLog, playLesson } from "./lib/e2eRobot";
import { lessonOracle } from "./lib/prodRobot";
import { ensureServer } from "./lib/checkServer";

const deadMic = (mode: "silent" | "refused") => `(() => {
  Object.defineProperty(Navigator.prototype, "standalone", { configurable: true, get: () => true });
  window.__micTries = 0;
  class Dead {
    start() { window.__micTries++; ${mode === "refused" ? `setTimeout(() => { this.onerror && this.onerror({ error: "service-not-allowed" }); this.onend && this.onend(); }, 30);` : ""} }
    stop() { setTimeout(() => this.onend && this.onend(), 30); }
    abort() {}
  }
  window.SpeechRecognition = undefined;
  window.webkitSpeechRecognition = Dead;
})()`;

let bad = 0, n = 0;
const check = (name: string, ok: boolean, info: unknown = "") => { n++; if (!ok) bad++; console.log(`${ok ? "✔" : "✖"} ${name}${info === "" ? "" : `（${String(info)}）`}`); };

async function main() {
  mkdirSync(".tmp/loop25", { recursive: true });
  const server = await ensureServer(3740, "loop25h");
  const browser = await webkit.launch();
  try {
    for (const mode of ["silent", "refused", "safari"] as const) {
      const ctx = await browser.newContext({ viewport: { width: 390, height: 664 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: "ja-JP", timezoneId: "Asia/Tokyo" });
      ctx.setDefaultTimeout(30_000);
      await ctx.addInitScript({ content: FAKE_MEDIA });
      if (mode !== "safari") await ctx.addInitScript({ content: deadMic(mode) });
      const page = await ctx.newPage();
      try {
        await page.goto(`${server.base}/welcome`, { waitUntil: "load" });
        await page.getByRole("button", { name: "おためしで あそぶ" }).click();
        await page.waitForURL(/\/map/);
        const trial = (await ctx.cookies()).find((c) => c.name === "eq_trial");
        check(`${mode}: おためしの しるし eq_trial`, trial?.value === "1");
        check(`${mode}: レッスンの まえの マップに おしらせ なし`, (await page.getByTestId("home-mic-note").count()) === 0);
        await page.goto(`${server.base}/lesson/1`, { waitUntil: "load" });
        const t0 = Date.now();
        const r = await playLesson(page, 1, buildLessonFlow(getLesson(1)!).map((s) => s.kind), lessonOracle(1), { native: mode !== "safari" });
        check(`${mode}: レッスン 1 を さいごまで`, /クリア/.test(r.resultTitle), `${r.resultTitle} ${Math.round((Date.now() - t0) / 1000)}秒`);
        if (mode !== "safari") {
          const tries = Number(await page.evaluate("window.__micTries"));
          check(`${mode}: うごかない マイクを なんども ためさない`, tries >= 1 && tries <= 2, `${tries} かい`);
        }
        // アプリの 中の いどう（sessionStorage は のこる）
        await page.goto(`${server.base}/map`, { waitUntil: "load" });
        await page.waitForTimeout(2500);
        const note = page.getByTestId("home-mic-note");
        check(`${mode}: マップの おしらせ`, (await note.count()) === (mode === "safari" ? 0 : 1));
        check(`${mode}: よこに はみださない`, await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1));
        if (mode === "refused") {
          await page.screenshot({ path: ".tmp/loop25/home-map.png" });
          await note.getByRole("link").click();
          await page.waitForURL(/\/guide#home/);
          check("refused: ガイドの「ホーム画面に追加する」が 見える", await page.getByText("Webアプリとして開く").first().isVisible());
          await page.screenshot({ path: ".tmp/loop25/guide-home.png" });
        }
      } catch (e) { check(`${mode}: とちゅうで 止まった`, false, callLog(e)); await page.screenshot({ path: `.tmp/loop25/home-${mode}-ng.png` }).catch(() => undefined); }
      await ctx.close();
    }
  } finally {
    await browser.close();
    await server.stop();
  }
  console.log(`CHECK-SUMMARY: loop25-home ${n - bad}/${n}`);
  process.exit(bad ? 1 : 0);
}
main().catch((e) => { console.error(e); process.exit(1); });
