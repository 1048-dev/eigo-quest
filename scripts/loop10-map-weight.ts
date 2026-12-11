/**
 * 改善ループ 10: スマホで /map を ひらいた とき、なにを どれだけ よむか（いまの .next を つかう・確認用 DB 5544）。
 *
 *   npx tsx scripts/loop10-map-weight.ts [--base http://localhost:3000 --db <url>]
 *
 * おためしで あそぶ → /map。とどいた もの（JS・JSON・絵・フォント）の 大きさ・数と、LCP・長い しごと（4倍 おそい CPU）を 出す。
 */
import { chromium } from "playwright";
import { ensureServer } from "./lib/checkServer";
import { LAUNCH_OPTS } from "./lib/browserLaunch";

async function main() {
  Object.assign(process.env, { SITE_ACCESS_PASSWORD: "", BLOB_READ_WRITE_TOKEN: "", ANTHROPIC_API_KEY: "", E2E: "0" });
  const server = await ensureServer(3470, "loop10-map");
  const browser = await chromium.launch(LAUNCH_OPTS);
  try {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: "ja-JP" });
    const page = await ctx.newPage();
    await page.goto(`${server.base}/welcome`, { waitUntil: "domcontentloaded" });
    await page.getByRole("button", { name: "おためしで あそぶ" }).click({ timeout: 60_000 });
    await page.waitForURL(/\/map$/, { timeout: 60_000 });
    await page.waitForLoadState("networkidle").catch(() => undefined);
    // 2回め（ふつうの 日）: cookie が ある 子が /map を ひらく
    const cdp = await ctx.newCDPSession(page);
    await cdp.send("Network.enable");
    await cdp.send("Network.setCacheDisabled", { cacheDisabled: true });
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
    const got: { url: string; type: string; bytes: number }[] = [];
    const types = new Map<string, string>();
    cdp.on("Network.responseReceived", (e) => types.set(e.requestId, `${e.type}|${e.response.url}`));
    cdp.on("Network.loadingFinished", (e) => { const t = types.get(e.requestId); if (t) { const [type, url] = t.split("|"); got.push({ url, type, bytes: e.encodedDataLength }); } });
    await page.addInitScript(() => {
      (window as unknown as { __lcp: number; __long: number }).__lcp = 0;
      (window as unknown as { __long: number }).__long = 0;
      new PerformanceObserver((l) => { for (const e of l.getEntries()) (window as unknown as { __lcp: number }).__lcp = e.startTime; }).observe({ type: "largest-contentful-paint", buffered: true });
      new PerformanceObserver((l) => { for (const e of l.getEntries()) (window as unknown as { __long: number }).__long += Math.max(0, e.duration - 50); }).observe({ type: "longtask", buffered: true });
    });
    const t0 = Date.now();
    await page.goto(`${server.base}/map`, { waitUntil: "domcontentloaded" });
    await page.getByText("きょうの クエスト").first().waitFor({ timeout: 90_000 });
    const questMs = Date.now() - t0;
    const imgsAtQuest = got.filter((g) => g.type === "Image").length;
    const mapTop = await page.evaluate(() => Math.round(document.querySelector('[aria-label="ぼうけんマップ"]')?.getBoundingClientRect().top ?? -1));
    console.log(`「きょうの クエスト」が 出た とき: 絵 ${imgsAtQuest} まい・マップの 上の はし ${mapTop}px（画面の 高さ 844）`);
    await page.waitForLoadState("networkidle").catch(() => undefined);
    await page.waitForTimeout(1500);
    const perf = await page.evaluate(() => ({ lcp: (window as unknown as { __lcp: number }).__lcp, tbt: (window as unknown as { __long: number }).__long }));
    const by = new Map<string, { n: number; bytes: number }>();
    for (const g of got) { const b = by.get(g.type) ?? { n: 0, bytes: 0 }; b.n++; b.bytes += g.bytes; by.set(g.type, b); }
    const kb = (b: number) => `${Math.round(b / 1024)} KB`;
    console.log(`/map（CPU 4倍 おそい・キャッシュ なし・圧縮 なしの 手元）: 「きょうの クエスト」まで ${questMs} ms・LCP ${Math.round(perf.lcp)} ms・長い しごと（50ms を こえた ぶん）${Math.round(perf.tbt)} ms`);
    console.log(`ぜんぶ ${got.length} こ・${kb(got.reduce((s, g) => s + g.bytes, 0))}`);
    for (const [t, b] of [...by].sort((a, c) => c[1].bytes - a[1].bytes)) console.log(`  ${t}: ${b.n} こ・${kb(b.bytes)}`);
    console.log("大きい もの:");
    console.log("Fetch:");
    for (const g of got.filter((x) => x.type === "Fetch")) console.log(`  ${kb(g.bytes).padStart(7)} ${new URL(g.url).pathname}${new URL(g.url).search.slice(0, 30)}`);
    console.log("Image（ぜんぶ）:");
    for (const g of got.filter((x) => x.type === "Image").sort((a, c) => c.bytes - a.bytes)) console.log(`  ${kb(g.bytes).padStart(7)} ${new URL(g.url).pathname}`);
    for (const g of [...got].sort((a, c) => c.bytes - a.bytes).slice(0, 15)) console.log(`  ${kb(g.bytes).padStart(7)} ${g.type} ${new URL(g.url).pathname}`);
  } finally {
    await browser.close();
    await server.stop();
  }
}
main().catch((e) => { console.error(e); process.exit(1); });
