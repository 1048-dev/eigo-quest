/**
 * 改善ループ 40: よわい 電波で「レッスン クリア！ ▶」を なんども おした 子。
 *
 *   npx tsx scripts/loop40-doubletap.ts          # 手元の ビルド（.next）と 確認用 DB（5544）
 *   npx tsx scripts/loop40-doubletap.ts --prod   # 本番（合い言葉は ひみつファイルから。画面にも ログにも 出さない）
 *
 * レッスン 1 を さいごまで。きろくの 返事を 4秒 おくらせ、「レッスン クリア！」を 同時に 2回 ＋ 0.3秒ごとに 5回 おす。
 *  → おくるのは 1回・まって いる あいだは「きろくを おくっているよ…」・さいごに「Lesson 1 クリア！」と +0 で ない コイン。
 */
import { mkdirSync, readFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { chromium, LAUNCH_OPTS } from "./lib/browserLaunch";
import { FAKE_MEDIA, playLesson } from "./lib/e2eRobot";
import { lessonOracle } from "./lib/prodRobot";
import { argOf, ensureServer } from "./lib/checkServer";
import { getLesson } from "../src/lib/curriculum";
import { buildLessonFlow } from "../src/lib/curriculum/questions";

const OUT = path.resolve(".tmp/loop40");

/** 「レッスン クリア！ ▶」を おした しゅんかんに、おなじ ボタンを もう 1回（画面が かわる 前）・そのあと 0.3秒ごとに 5回 */
const MASH = `document.addEventListener("click", (e) => {
  const b = e.target && e.target.closest && e.target.closest("button");
  if (!b || window.__mashed || !/^レッスン クリア！/.test(b.textContent || "")) return;
  window.__mashed = 1;
  b.click();
  let n = 0;
  const t = setInterval(() => {
    const again = [...document.querySelectorAll("button")].find((x) => /^レッスン クリア！/.test(x.textContent || ""));
    if (again) { window.__mashed++; again.click(); }
    if (++n >= 5) clearInterval(t);
  }, 300);
}, true);`;

async function main() {
  mkdirSync(OUT, { recursive: true });
  const prod = process.argv.includes("--prod");
  let base = "", password = "", stop = async () => {};
  if (prod) {
    const text = readFileSync(argOf("secrets") ?? path.join(os.homedir(), "Desktop", "eigo-quest-secrets.txt"), "utf8");
    const get = (k: string) => new RegExp(`^${k}=(.*)$`, "m").exec(text)?.[1].trim().replace(/^"(.*)"$/, "$1") ?? "";
    base = get("APP_BASE_URL").replace(/\/+$/, "");
    password = get("SITE_ACCESS_PASSWORD");
    if (!/^https:\/\//.test(base) || !password) throw new Error("ひみつファイルに APP_BASE_URL と SITE_ACCESS_PASSWORD が ない");
  } else {
    const s = await ensureServer(3750, "loop40");
    base = s.base; stop = s.stop;
  }
  let ng = 0;
  const check = (ok: boolean, what: string) => { if (!ok) ng++; console.log(`${ok ? "✔" : "✖"} ${what}`); };
  const browser = await chromium.launch(LAUNCH_OPTS);
  try {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: "ja-JP", timezoneId: "Asia/Tokyo" });
    ctx.setDefaultTimeout(60_000);
    await ctx.addInitScript({ content: FAKE_MEDIA });
    await ctx.addInitScript({ content: MASH });
    const page = await ctx.newPage();
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message.slice(0, 160)));
    let sent = 0;
    await page.route("**/api/lessons/1/complete", async (r) => { sent++; await new Promise((ok) => setTimeout(ok, 4000)); await r.continue(); });
    // かいわの 返事は ずっと とどかない → まつのは さいしょの 1回だけ（8秒）・のこりは この 端末の 台本
    let asked = 0;
    await page.route("**/api/conversation", () => { asked++; });
    await page.goto(`${base}/welcome`, { waitUntil: "domcontentloaded" });
    if (prod) {
      await page.getByLabel("合い言葉").fill(password);
      await page.getByRole("button", { name: "入る" }).click();
      await page.waitForURL(/\/welcome$/);
    }
    await page.getByRole("button", { name: "おためしで あそぶ" }).click();
    await page.waitForURL(/\/map$/, { waitUntil: "commit" });
    await page.goto(`${base}/lesson/1`, { waitUntil: "domcontentloaded" });
    await page.addStyleTag({ content: "nav.fixed.bottom-0, nav.fixed.bottom-0 * { pointer-events: none !important; }" });
    const saving = page.getByTestId("lesson-saving").waitFor({ timeout: 600_000 }).then(async () => { await page.screenshot({ path: path.join(OUT, `saving${prod ? "-prod" : ""}.png`) }); return true; }).catch(() => false);
    const play = await playLesson(page, 1, buildLessonFlow(getLesson(1)!).map((s) => s.kind), lessonOracle(1));
    await page.waitForTimeout(6000); // おそい 2回めの 返事が あれば とどくまで
    const coins = ((await page.getByText(/^🪙 \+\d+/).first().textContent()) ?? "").trim();
    await page.screenshot({ path: path.join(OUT, `result${prod ? "-prod" : ""}.png`) });
    const mashed = await page.evaluate(() => (window as unknown as { __mashed?: number }).__mashed ?? 0);
    check(mashed >= 1, `ボタンを つづけて おした（はじめの ${1 + mashed} 回は ボタンが 見えて いた）`);
    check(asked === 1 && play.conversationTurns >= 2, `とどかない かいわ: ${play.conversationTurns} ターンで きいた 回数 ${asked}`);
    check(sent === 1, `おくった 回数 ${sent}`);
    check(await saving, "まって いる あいだ「きろくを おくっているよ…」");
    check(play.resultTitle === "Lesson 1 クリア！" && Number(/\+(\d+)/.exec(coins)?.[1] ?? 0) > 0, `${play.resultTitle} ${coins}`);
    check(errors.length === 0, `ページの エラー ${errors.length} ${errors.slice(0, 3).join(" / ")}`);
  } finally {
    await browser.close().catch(() => undefined);
    await stop();
  }
  console.log(`CHECK-SUMMARY: loop40-doubletap${prod ? " 本番" : ""} NG ${ng}`);
  process.exit(ng ? 1 : 0);
}
main().catch((e) => { console.error(e instanceof Error ? e.message.split("\n")[0] : "エラー"); process.exit(1); });
