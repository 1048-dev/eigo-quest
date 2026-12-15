/**
 * run17: 3DCG 風の 絵を 入れた 画面の スクリーンショット（スマホ 360 / 430・タブレット 820）。DB なしで next start → Playwright。
 *
 *   npx next build
 *   npx tsx scripts/run17-art-screens.ts [--port 3473]
 *
 * docs/run17/screens/<幅>-<ページ>.jpg に 保存。横に はみ出さない こと・public/art の 絵が 読みこめて いる こと
 * （こわれた 画像 0）・コンソールの エラーが ない ことも しらべる。
 */
import { spawn, spawnSync, type ChildProcess } from "node:child_process";
import { mkdirSync } from "node:fs";
import path from "node:path";
import type { Page } from "playwright";
import { chromium } from "./lib/browserLaunch";

const arg = (name: string, d: string) => {
  const i = process.argv.indexOf(`--${name}`);
  return i >= 0 ? process.argv[i + 1] : d;
};
const PORT = Number(arg("port", "3473"));
const OUT = path.join(process.cwd(), "docs", "run17", "screens");
mkdirSync(OUT, { recursive: true });
const isWin = process.platform === "win32";
const BASE = `http://localhost:${PORT}`;
const env = { ...process.env, DATABASE_URL: "postgresql://eigo:eigo@127.0.0.1:5999/eigo_quest?schema=public&connect_timeout=2", NODE_ENV: "production" as const };

const WIDTHS = [360, 430, 820];
/** git に 入れるので JPEG（PNG だと 40 MB を こえる） */
const JPG = { type: "jpeg" as const, quality: 75 };
const PAGES: { name: string; path: string; wait?: string; full?: boolean }[] = [
  { name: "welcome", path: "/welcome", full: true },
  { name: "map", path: "/map", wait: "[aria-label=ぼうけんマップ]" },
  { name: "dashboard", path: "/dashboard", full: true },
  { name: "gacha", path: "/gacha", full: true },
  { name: "arena", path: "/arena" },
  { name: "ranking", path: "/ranking" },
  { name: "lesson", path: "/lesson/1", wait: "[data-testid=virtual-classroom]" },
];

let failures = 0;
const check = (label: string, ok: boolean) => { console.log(`${ok ? "✔" : "✖"} ${label}`); if (!ok) failures++; };

function stop(s: ChildProcess) {
  if (isWin && s.pid) spawnSync("taskkill", ["/pid", String(s.pid), "/T", "/F"], { stdio: "ignore" });
  else s.kill();
}

async function waitUp(s: ChildProcess) {
  for (let i = 0; i < 90; i++) {
    if (s.exitCode != null) throw new Error("next start exited");
    try { if ((await fetch(`${BASE}/api/health`)).status < 600) return; } catch { /* まだ */ }
    await new Promise((r) => setTimeout(r, 1000));
  }
  throw new Error("server did not start");
}

/** ページの 中の public/art の 絵（<img> と SVG の <image>）を ぜんぶ 読みこんで、こわれた ものの 数を かえす */
async function artStatus(page: Page): Promise<{ total: number; broken: string[] }> {
  // tsx の __name が ブラウザに ない ため 文字列で わたす
  return (await page.evaluate(`(async () => {
    const urls = new Set();
    document.querySelectorAll("img").forEach((i) => { if (i.src.includes("/art/")) urls.add(i.src); });
    document.querySelectorAll("image").forEach((i) => { const h = i.getAttribute("href") || ""; if (h.includes("/art/")) urls.add(new URL(h, location.href).href); });
    const broken = [];
    for (const u of urls) { const r = await fetch(u); if (!r.ok || !(r.headers.get("content-type") || "").includes("image")) broken.push(u); }
    return { total: urls.size, broken };
  })()`)) as { total: number; broken: string[] };
}

async function main() {
  const server = spawn("npx", ["next", "start", "-p", String(PORT)], { env, stdio: ["ignore", "ignore", "inherit"], shell: isWin });
  const timer = setTimeout(() => { console.error("timeout"); stop(server); process.exit(1); }, 12 * 60_000);
  try {
    await waitUp(server);
    const browser = await chromium.launch();
    for (const w of WIDTHS) {
      const ctx = await browser.newContext({ viewport: { width: w, height: w < 600 ? 800 : 1100 }, deviceScaleFactor: w < 600 ? 2 : 1, locale: "ja-JP" });
      // おためしで あそぶ（とうろく なし）
      await ctx.addCookies([{ name: "eq_trial", value: "1", url: BASE }]);
      const page = await ctx.newPage();
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(String(e)));
      page.on("console", (m) => { if (m.type() === "error" && !/Failed to load resource|ERR_CONNECTION|500 \(Internal|503/.test(m.text())) errors.push(m.text()); });
      for (const p of PAGES) {
        await page.goto(`${BASE}${p.path}`, { waitUntil: "networkidle", timeout: 60_000 }).catch(() => {});
        if (p.wait) await page.waitForSelector(p.wait, { timeout: 30_000 }).catch(() => {});
        await page.waitForTimeout(800);
        const { sw, iw } = (await page.evaluate("({ sw: document.documentElement.scrollWidth, iw: window.innerWidth })")) as { sw: number; iw: number };
        check(`${w}px ${p.name}: 横に はみ出さない（${sw} <= ${iw}）`, sw <= iw);
        const art = await artStatus(page);
        check(`${w}px ${p.name}: 絵 ${art.total} まい・こわれた 絵 ${art.broken.length}`, art.broken.length === 0);
        if (art.broken.length) console.log(art.broken.slice(0, 5).join("\n"));
        if (p.name === "lesson") {
          await page.evaluate(`document.querySelector("[data-testid=virtual-classroom]")?.scrollIntoView({ block: "start" })`);
          await page.waitForTimeout(300);
          await page.screenshot({ path: path.join(OUT, `${w}-lesson-ready.jpg`), ...JPG });
          const start = page.locator("[data-testid=teacher-start]");
          if (await start.count()) {
            await start.click();
            await page.waitForTimeout(2500);
            const g = await page.locator("[data-gesture]").first().getAttribute("data-gesture").catch(() => null);
            const photo = await page.locator("[data-art=photo]").count();
            check(`${w}px 先生は 絵（data-art=photo: ${photo}・ジェスチャー ${g}）`, photo > 0);
            await page.screenshot({ path: path.join(OUT, `${w}-lesson-teacher.jpg`), ...JPG });
          }
          continue;
        }
        await page.screenshot({ path: path.join(OUT, `${w}-${p.name}.jpg`), fullPage: !!p.full, ...JPG });
      }
      check(`${w}px コンソールの エラーが ない`, errors.length === 0);
      if (errors.length) console.log(errors.slice(0, 5).join("\n"));
      await ctx.close();
    }
    await browser.close();
  } finally {
    clearTimeout(timer);
    stop(server);
  }
  console.log(failures ? `✖ ${failures} 件 NG` : "✔ ぜんぶ OK");
  process.exit(failures ? 1 : 0);
}

main().catch((e) => { console.error(e); process.exit(1); });
