/**
 * 改善ループ 26 本番の 確認: 1回 ひらいた スマホで 電波なしで ひらくと「でんぱが とどかないみたい」・もどったら ひらく
 * （READ ONLY: 合い言葉で 入る だけ。おためしも はじめない。Chromium だけ）
 *   npx tsx scripts/loop26-prod-offline.ts [--secrets <path>]
 */
import { readFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { chromium, LAUNCH_OPTS } from "./lib/browserLaunch";
import { argOf } from "./lib/checkServer";

const file = argOf("secrets") ?? path.join(os.homedir(), "Desktop", "eigo-quest-secrets.txt");
const secret = (key: string) => new RegExp(`^${key}=(.*)$`, "m").exec(readFileSync(file, "utf8"))?.[1].trim().replace(/^"(.*)"$/, "$1") ?? "";
const BASE = secret("APP_BASE_URL").replace(/\/+$/, "");
let bad = 0;
const check = (name: string, ok: boolean) => { if (!ok) bad++; console.log(`${ok ? "✔" : "✖"} ${name}`); };

async function main() {
  const browser = await chromium.launch(LAUNCH_OPTS);
  try {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: "ja-JP", serviceWorkers: "allow" });
    const page = await ctx.newPage();
    await page.goto(`${BASE}/welcome`);
    await page.getByLabel("合い言葉").fill(secret("SITE_ACCESS_PASSWORD"));
    await page.getByRole("button", { name: "入る" }).click();
    await page.getByRole("button", { name: "おためしで あそぶ" }).waitFor({ timeout: 60_000 });
    check("じゅんび できる（service worker）", await page.evaluate(() => Promise.race([navigator.serviceWorker.ready.then(() => true), new Promise<boolean>((r) => setTimeout(() => r(false), 20_000))])));
    await ctx.setOffline(true);
    const p2 = await ctx.newPage();
    const opened = await p2.goto(`${BASE}/`).then(() => true, () => false);
    check("電波なしの 画面", opened && (await p2.locator("body").innerText()).includes("でんぱが とどかないみたい"));
    await ctx.setOffline(false);
    check("もどったら 自分で ひらく", await p2.getByRole("button", { name: "おためしで あそぶ" }).waitFor({ timeout: 30_000 }).then(() => true, () => false));
    check("なにも ためない（キャッシュ 0）", (await page.evaluate(async () => (await caches.keys()).length)) === 0);
  } finally {
    await browser.close();
  }
  console.log(`CHECK-SUMMARY: loop26-prod-offline NG ${bad}`);
  process.exit(bad ? 1 : 0);
}
main().catch(() => { console.error("✖ とちゅうで とまった"); process.exit(1); });
