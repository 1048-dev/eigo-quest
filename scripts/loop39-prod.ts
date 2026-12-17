/**
 * 改善ループ 39: 本番で、先生の じゅぎょうの とちゅうで 読みなおしても おなじ パートから つづくか。
 *
 *   npx tsx scripts/loop39-prod.ts
 *
 * おためしの 子で レッスン 1 を ひらく だけ（クリアは しない）。合い言葉は ひみつファイルから 読み、画面にも ログにも 出さない。
 */
import { mkdirSync, readFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { chromium } from "./lib/browserLaunch";
import { FAKE_MEDIA } from "./lib/e2eRobot";
import { argOf } from "./lib/checkServer";

async function main() {
  const text = readFileSync(argOf("secrets") ?? path.join(os.homedir(), "Desktop", "eigo-quest-secrets.txt"), "utf8");
  const get = (k: string) => new RegExp(`^${k}=(.*)$`, "m").exec(text)?.[1].trim().replace(/^"(.*)"$/, "$1") ?? "";
  const base = get("APP_BASE_URL").replace(/\/+$/, "");
  if (!/^https:\/\//.test(base) || !get("SITE_ACCESS_PASSWORD")) throw new Error("ひみつファイルに APP_BASE_URL と SITE_ACCESS_PASSWORD が ない");
  mkdirSync(".tmp/loop39", { recursive: true });
  let ng = 0;
  const check = (ok: boolean, what: string) => { if (!ok) ng++; console.log(`${ok ? "✔" : "✖"} ${what}`); };
  const browser = await chromium.launch({ args: ["--autoplay-policy=no-user-gesture-required"] });
  try {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: "ja-JP", timezoneId: "Asia/Tokyo" });
    ctx.setDefaultTimeout(60_000);
    await ctx.addInitScript({ content: FAKE_MEDIA });
    const page = await ctx.newPage();
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message.slice(0, 160)));
    await page.goto(`${base}/welcome`, { waitUntil: "domcontentloaded" });
    await page.getByLabel("合い言葉").fill(get("SITE_ACCESS_PASSWORD"));
    await page.getByRole("button", { name: "入る" }).click();
    await page.waitForURL(/\/welcome$/);
    await page.getByRole("button", { name: "おためしで あそぶ" }).click();
    await page.waitForURL(/\/map$/);
    await page.goto(`${base}/lesson/1`, { waitUntil: "domcontentloaded" });
    await page.getByTestId("teacher-start").click();
    const part = async () => Number(/(\d+) \/ \d+/.exec((await page.getByTestId("virtual-classroom").getByText(/^\d+ \/ \d+/).first().textContent()) ?? "")?.[1] ?? 0);
    for (let i = 0; i < 40 && (await part()) < 12; i++) { await page.getByTestId("teacher-skip").click(); await page.waitForTimeout(150); }
    await page.waitForTimeout(300);
    const before = await part();
    await page.reload({ waitUntil: "domcontentloaded" });
    await page.getByTestId("lesson-resume-go").click();
    await page.getByTestId("teacher-start").waitFor();
    await page.waitForTimeout(4000); // エマ先生の 絵が とどくまで
    const broken = await page.evaluate(() => Array.from(document.images).filter((i) => i.currentSrc && (!i.complete || i.naturalWidth === 0)).length);
    check(broken === 0, `とどいて いない 絵 ${broken}`);
    await page.screenshot({ path: ".tmp/loop39/prod-teacher-resume.png" });
    await page.getByTestId("teacher-start").click();
    await page.waitForTimeout(150);
    const after = await part();
    check(before >= 12 && after >= before && after <= before + 2, `読みなおす 前 ${before} パートめ → あと ${after} パートめ`);
    check(errors.length === 0, `ページの エラー ${errors.length} ${errors.slice(0, 3).join(" / ")}`);
  } finally {
    await browser.close();
  }
  console.log(`CHECK-SUMMARY: loop39-prod NG ${ng}`);
  process.exitCode = ng ? 1 : 0;
}
void main();
