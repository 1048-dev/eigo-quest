/**
 * FINAL 5: あたらしい あそびかたの スマホ画面（390x844）を とる（目で みる ため）。
 *   npx tsx scripts/final5-screens.ts --offline [--out docs/final/variety]
 * DB なしの サーバー（オフラインの レッスン）で: マップの はじめての チュートリアル・なぞの カード・えを さがす・
 * エマせんせいが いったら・クイズショー／たからさがし／ボス クイズショー・シールちょう。
 */
import { mkdirSync } from "node:fs";
import path from "node:path";
import { chromium, type Page } from "playwright";
import { LAUNCH_OPTS } from "./lib/browserLaunch";
import { argOf, ensureServer } from "./lib/checkServer";

const OUT = path.resolve(argOf("out", "docs/final/variety")!);

async function stepTo(page: Page, base: string, lessonNo: number, label: RegExp) {
  await page.goto(`${base}/lesson/${lessonNo}`, { waitUntil: "networkidle" });
  await page.getByRole("list", { name: "レッスンの すすみぐあい" }).waitFor({ timeout: 45_000 });
  await page.getByTestId("teacher-start").click({ timeout: 20_000 });
  // 先生の 授業を とばす（さいごの パートまで）
  for (let i = 0; i < 120; i++) {
    try { await stepOnce(page, label); } catch { await page.waitForTimeout(300); }
    if (await page.getByText(label).first().isVisible().catch(() => false)) return;
  }
  await page.screenshot({ path: path.join(OUT, `stuck-${lessonNo}.png`) });
  throw new Error(`L${lessonNo}: ${label} まで すすめなかった`);
}

async function stepOnce(page: Page, label: RegExp) {
  for (let i = 0; i < 1; i++) {
    if (await page.getByText(label).first().isVisible().catch(() => false)) return;
    const next = page.getByTestId("teacher-next");
    if (/れんしゅう/.test((await next.textContent().catch(() => "")) ?? "")) { await next.click(); continue; }
    if (await page.getByTestId("teacher-skip").isVisible().catch(() => false)) { await page.getByTestId("teacher-skip").click(); await page.waitForTimeout(150); continue; }
    // ほかの ステップを すすめる（なぞの カードを あける・えを あてる・エマせんせいの ゲーム・マイク なしの「いえたよ！」・クイズは 1つめ）
    if (await page.getByTestId("mystery-cards").isVisible().catch(() => false) && !(await page.getByRole("button", { name: "つぎへ ▶" }).isVisible())) { await page.locator("button[class*='aspect-[3/4]']").click(); continue; }
    if (await page.locator('[data-find="target"]').isVisible().catch(() => false)) { await page.locator('[data-find="target"]').click(); await page.waitForTimeout(1500); continue; }
    const emma = page.getByTestId("emma-says");
    if (await emma.isVisible().catch(() => false)) { await page.getByTestId((await emma.getAttribute("data-tpr-who")) === "birimo" ? "tpr-freeze" : "tpr-move").click(); await page.waitForTimeout(1100); continue; }
    if (await page.getByRole("button", { name: "できた！" }).isVisible().catch(() => false)) { await page.getByRole("button", { name: "できた！" }).click(); continue; }
    const self = page.locator('[data-testid="speak-self"]:visible, [data-testid="speak-next"]:visible').first();
    if (await self.isVisible().catch(() => false)) { await self.click(); continue; }
    const nw = page.getByRole("button", { name: "つぎの ことば ▶" });
    if (await nw.isVisible().catch(() => false)) { await nw.click(); continue; }
    const tryIt = page.getByRole("button", { name: /いってみる/ });
    if (await tryIt.isVisible().catch(() => false)) { await tryIt.click(); await page.waitForTimeout(800); continue; }
    const btn = page.getByRole("button", { name: "つぎへ ▶" });
    if (await btn.isVisible().catch(() => false)) { await btn.click(); await page.waitForTimeout(200); continue; }
    await page.waitForTimeout(300);
  }
}

async function main() {
  mkdirSync(OUT, { recursive: true });
  const srv = await ensureServer(3680, "final5-screens");
  const browser = await chromium.launch(LAUNCH_OPTS);
  try {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: "ja-JP", reducedMotion: "reduce" });
    const page = await ctx.newPage();
    page.setDefaultTimeout(4000);
    const shot = async (name: string) => { await page.waitForTimeout(500); await page.screenshot({ path: path.join(OUT, `${name}.png`) }); console.log(`  ✓ ${name}`); };

    const FROM = Number(argOf("from", "1"));
    if (FROM <= 1) {
    await page.goto(`${srv.base}/map`, { waitUntil: "networkidle" });
    await page.getByTestId("first-guide").waitFor({ timeout: 30_000 });
    await page.getByTestId("first-guide").scrollIntoViewIfNeeded();
    await shot("01-map-guide");

    // L2: なぞの カード → エマせんせいが いったら → クイズショー
    await stepTo(page, srv.base, 2, /なんの ことば かな？/);
    await shot("02-mystery-card");
    await page.locator("button[class*='aspect-[3/4]']").click();
    await shot("03-mystery-open");
    await stepTo(page, srv.base, 2, /エマせんせいが いったら うごこう/);
    await shot("04-emma-says");
    // L3: えを さがす → たからさがし
    await stepTo(page, srv.base, 3, /おとを きいて えを さがそう/);
    await shot("05-find-pictures");
    await page.locator('[data-find="other"]').first().click();
    await page.locator('[data-find="other"]').first().click();
    await shot("06-find-hint");
    }
    await stepTo(page, srv.base, 3, /たからさがしクイズ/);
    await shot("07-treasure-quiz");
    // L5: ボス クイズショー
    await stepTo(page, srv.base, 5, /ボス クイズショー/);
    await shot("08-boss-show");
    // L2 クイズショー
    await stepTo(page, srv.base, 2, /🎤 クイズショー/);
    await shot("09-quiz-show");
    await page.goto(`${srv.base}/stickers`, { waitUntil: "networkidle" });
    await page.getByText(/あつめた シール/).waitFor({ timeout: 30_000 });
    await shot("10-stickers");
  } finally {
    await browser.close().catch(() => undefined);
    await srv.stop();
  }
}

main().catch((e) => { console.error("✖", e instanceof Error ? e.message : e); process.exit(1); });
