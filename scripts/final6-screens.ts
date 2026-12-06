/**
 * FINAL 6: 絵の のこりの チェック用に ぜんぶの 画面を スマホ（390 幅）で とる（目で みる ため）。
 *   npx next build && npx tsx scripts/final6-screens.ts --offline [--out .final-art/screens]
 * こわれた 画像（naturalWidth 0）と public/art の 404 も かぞえる。サーバーは さいごに かならず とめる。
 */
import { mkdirSync } from "node:fs";
import path from "node:path";
import { chromium } from "playwright";
import { LAUNCH_OPTS } from "./lib/browserLaunch";
import { argOf, ensureServer } from "./lib/checkServer";

const OUT = path.resolve(argOf("out", ".final-art/screens")!);
const PAGES = ["/welcome", "/login", "/register", "/map", "/dashboard", "/gacha", "/arena", "/ranking", "/library", "/stickers", "/who", "/guide", "/yearly", "/recap", "/parent", "/lesson/1", "/lesson/5"];

async function main() {
  mkdirSync(OUT, { recursive: true });
  const srv = await ensureServer(3690, "final6-screens");
  const browser = await chromium.launch(LAUNCH_OPTS);
  let broken = 0;
  try {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: "ja-JP", reducedMotion: "reduce" });
    const page = await ctx.newPage();
    page.setDefaultTimeout(8000);
    const missing: string[] = [];
    page.on("response", (r) => { if (r.status() >= 400 && /\/art\//.test(r.url())) missing.push(`${r.status()} ${r.url()}`); });
    for (const p of PAGES) {
      try {
        await page.goto(`${srv.base}${p}`, { waitUntil: "networkidle", timeout: 45_000 });
        await page.waitForTimeout(1200);
        // 画像を ぜんぶ よみこませる（下の ほうの lazy も）
        await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); } window.scrollTo(0, 0); });
        await page.waitForTimeout(600);
        const bad = await page.evaluate(() => [...document.images].filter((i) => i.complete && i.naturalWidth === 0 && i.src).map((i) => i.src));
        broken += bad.length;
        const name = p.replace(/^\//, "").replace(/\//g, "-") || "root";
        // 上から 1,400px（目で 見られる 大きさ）
        const h = await page.evaluate(() => document.body.scrollHeight);
        await page.screenshot({ path: path.join(OUT, `${name}.jpg`), type: "jpeg", quality: 75, fullPage: true, clip: { x: 0, y: 0, width: 390, height: Math.min(h, 1400) } });
        console.log(`  ✓ ${p} → ${page.url().replace(srv.base, "")}${bad.length ? `・こわれた 画像 ${bad.length}: ${bad.join(" ")}` : ""}`);
      } catch (e) {
        console.log(`  ✖ ${p}: ${(e as Error).message.split("\n")[0]}`);
      }
    }
    if (missing.length) console.log(`art の 404: ${[...new Set(missing)].join("\n")}`);
    console.log(`こわれた 画像 ${broken}・art の 404 ${new Set(missing).size}`);
  } finally {
    await browser.close();
    await srv.stop();
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
