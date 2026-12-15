/**
 * 改善ループ 16: まれに 出る React の hydration エラー（#418）を さがす。
 * check:all の E2E（W5 L125）と ループ 7 の QA（L712）で 1回ずつ。どちらも PC が 重い とき。
 * おためしの 子で ページを なんども ひらき（CPU を おそく する）、pageerror を あつめる。
 *
 *   npx next build && npx tsx scripts/loop16-hydration.ts [--rounds 12] [--cpu 6]
 */
import type { Page } from "playwright";
import { chromium } from "./lib/browserLaunch";
import { argOf, ensureServer } from "./lib/checkServer";
import { FAKE_MEDIA } from "./lib/e2eRobot";

const ROUNDS = Number(argOf("rounds", "12"));
const CPU = Number(argOf("cpu", "6"));
const PATHS = (argOf("paths") ?? "/lesson/1,/map,/lesson/125,/dashboard,/library,/stickers,/recap/1,/test/mini-1-5").split(",");

async function main() {
  Object.assign(process.env, { SITE_ACCESS_PASSWORD: "", BLOB_READ_WRITE_TOKEN: "", ANTHROPIC_API_KEY: "", E2E: "0" });
  const server = await ensureServer(3470, "loop16-hydration");
  const browser = await chromium.launch();
  const found: string[] = [];
  let loads = 0;
  try {
    for (let r = 0; r < ROUNDS; r++) {
      // 2つ 同時（PC が 重い とき の まね）
      await Promise.all([0, 1].map(async (w) => {
        const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, locale: "ja-JP" });
        await ctx.addInitScript({ content: FAKE_MEDIA });
        const page: Page = await ctx.newPage();
        const cdp = await ctx.newCDPSession(page);
        await cdp.send("Emulation.setCPUThrottlingRate", { rate: CPU + w * 2 });
        let cur = "";
        page.on("pageerror", (e) => { found.push(`${cur}: ${String(e.message).slice(0, 160)}`); });
        page.on("console", (m) => { if (m.type() === "error" && /418|419|421|423|425|hydrat/i.test(m.text())) found.push(`${cur} console: ${m.text().slice(0, 160)}`); });
        const order = r % 2 ? [...PATHS].reverse() : PATHS;
        for (const p of order) {
          cur = p;
          // 1回めは ふつうに、2回めは ページの 中で うつる（ロボットと おなじ goto）
          await page.goto(server.base + p, { waitUntil: "domcontentloaded" }).catch((e) => found.push(`${p}: goto ${String(e).slice(0, 80)}`));
          await page.waitForTimeout(2500 + (r % 3) * 1000);
          loads++;
        }
        await ctx.close();
      }));
      console.log(`round ${r + 1}/${ROUNDS}: loads ${loads}・errors ${found.length}`);
    }
  } finally {
    await browser.close();
    await server.stop();
  }
  console.log(`\nloads ${loads}・errors ${found.length}`);
  for (const f of found) console.log("  " + f);
  console.log("HYDRATION_DONE");
}

main().catch((e) => { console.error(e); console.log("HYDRATION_DONE"); process.exit(1); });
