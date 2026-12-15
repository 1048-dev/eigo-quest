/**
 * run17 P9: 本番（Vercel）で 3DCG 風の 絵が 出て いるか たしかめる（スマホ 360 / 430・タブレット 820 縦 / 1024 横）。
 *
 *   npx tsx scripts/run17-prod-art.ts [--secrets <path>]
 *
 * 合い言葉は API で 入れて（値は 出さない）、おためしで あそぶ → welcome・map・dashboard・gacha・arena・ranking・lesson/1（先生）。
 * しらべる こと: 横に はみ出さない・/art/ の 絵が 読めて いる（こわれた 絵 0）・人物/モンスター/背景/ワールド/エマ先生 の 絵が 実際に 読まれた・
 * 先生は 絵（data-art=photo）・画面の エラー なし。スクリーンショットは docs/run17/screens/prod/<幅>-<ページ>.jpg。
 */
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import type { BrowserContext, Page } from "playwright";
import { chromium } from "./lib/browserLaunch";

const argOf = (name: string) => {
  const i = process.argv.indexOf(`--${name}`);
  return i >= 0 ? process.argv[i + 1] : undefined;
};
const SECRETS = argOf("secrets") ?? path.join(os.homedir(), "Desktop", "eigo-quest-secrets.txt");
const OUT = path.join(process.cwd(), "docs", "run17", "screens", "prod");
mkdirSync(OUT, { recursive: true });

function readSecrets(file: string): Record<string, string> {
  if (!existsSync(file)) throw new Error("ひみつファイルが ない");
  const out: Record<string, string> = {};
  for (const line of readFileSync(file, "utf8").split(/\r?\n/)) {
    const m = /^([A-Z][A-Z0-9_]*)=(.*)$/.exec(line.trim());
    if (m) out[m[1]] = m[2].trim().replace(/^"(.*)"$/, "$1");
  }
  return out;
}
const S = readSecrets(SECRETS);
const BASE = (S.APP_BASE_URL ?? "").replace(/\/+$/, "");
const PASSWORD = S.SITE_ACCESS_PASSWORD ?? "";
const mask = (s: string) => (PASSWORD ? s.split(PASSWORD).join("***") : s);

const VIEWPORTS = [
  { name: "360", width: 360, height: 800, scale: 2 },
  { name: "430", width: 430, height: 932, scale: 2 },
  { name: "820", width: 820, height: 1180, scale: 1 },
  { name: "1024", width: 1024, height: 768, scale: 1 },
];
const JPG = { type: "jpeg" as const, quality: 72 };
/** need: そのページで かならず 読まれる はずの 絵の 種類 */
const PAGES: { name: string; path: string; wait?: string; full?: boolean; need: string[] }[] = [
  { name: "welcome", path: "/welcome", full: true, need: ["backgrounds", "characters"] },
  { name: "map", path: "/map", wait: "[aria-label=ぼうけんマップ]", need: ["backgrounds", "characters", "worlds"] },
  { name: "dashboard", path: "/dashboard", full: true, need: ["backgrounds", "characters"] },
  { name: "gacha", path: "/gacha", full: true, need: ["backgrounds", "monsters"] },
  { name: "arena", path: "/arena", need: ["backgrounds"] },
  { name: "ranking", path: "/ranking", need: ["backgrounds"] },
  { name: "lesson", path: "/lesson/1", wait: "[data-testid=virtual-classroom]", need: ["characters"] },
];

const results: { label: string; ok: boolean; detail?: string }[] = [];
const check = (label: string, ok: boolean, detail?: unknown) => {
  const d = detail === undefined ? undefined : mask(typeof detail === "string" ? detail : JSON.stringify(detail)).slice(0, 400);
  results.push({ label, ok, detail: ok ? undefined : d });
  console.log(`${ok ? "✔" : "✖"} ${label}${!ok && d ? `\n    ${d}` : ""}`);
};

/** 読まれた /art/ の 絵（resource timing）と、ページの 中の <img>/<image> で こわれた もの */
async function artStatus(page: Page) {
  return (await page.evaluate(`(async () => {
    const loaded = performance.getEntriesByType("resource").map((e) => e.name).filter((n) => n.includes("/art/"));
    const urls = new Set(loaded);
    document.querySelectorAll("img").forEach((i) => { if (i.currentSrc.includes("/art/") || i.src.includes("/art/")) urls.add(i.currentSrc || i.src); });
    document.querySelectorAll("image").forEach((i) => { const h = i.getAttribute("href") || ""; if (h.includes("/art/")) urls.add(new URL(h, location.href).href); });
    const broken = [];
    for (const u of urls) { const r = await fetch(u); if (!r.ok || !(r.headers.get("content-type") || "").includes("image")) broken.push(u + " " + r.status); }
    const badImg = [...document.querySelectorAll("img")].filter((i) => i.complete && i.src.includes("/art/") && i.naturalWidth === 0 && i.loading !== "lazy").map((i) => i.src);
    const kinds = {};
    for (const u of urls) { const m = /\\/art\\/([a-z]+)\\//.exec(u); if (m) kinds[m[1]] = (kinds[m[1]] || 0) + 1; }
    return { total: urls.size, broken, badImg, kinds };
  })()`)) as { total: number; broken: string[]; badImg: string[]; kinds: Record<string, number> };
}

async function newCtx(browser: import("playwright").Browser, vp: (typeof VIEWPORTS)[number], cookiesFrom?: BrowserContext) {
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: vp.scale, locale: "ja-JP", timezoneId: "Asia/Tokyo", isMobile: vp.width < 600, hasTouch: vp.width < 1100 });
  ctx.setDefaultTimeout(30_000);
  if (cookiesFrom) await ctx.addCookies(await cookiesFrom.cookies());
  return ctx;
}

async function main() {
  if (!/^https:\/\//.test(BASE) || !PASSWORD) throw new Error("ひみつファイルに APP_BASE_URL と SITE_ACCESS_PASSWORD が ない");
  console.log(`▶ 本番の 絵を たしかめる: ${BASE}`);
  const t0 = Date.now();
  // 合い言葉なしの 絵は 401（ほかの ファイルと おなじく まもられて いる）
  const anon = await fetch(`${BASE}/art/characters/emma-idle.webp`, { redirect: "manual" });
  check(`合い言葉 なしの /art/ は 401（${anon.status}）`, anon.status === 401, anon.status);

  const browser = await chromium.launch();
  try {
    // 合い言葉（API）→ おためし
    const first = await newCtx(browser, VIEWPORTS[0]);
    const r = await first.request.post(`${BASE}/api/site-gate`, { form: { password: PASSWORD, next: "/welcome" }, headers: { origin: BASE }, maxRedirects: 0 });
    check(`合い言葉（API）→ ${r.status()}`, r.status() === 303, r.status());
    const p0 = await first.newPage();
    await p0.goto(`${BASE}/welcome`, { waitUntil: "domcontentloaded" });
    await p0.getByRole("button", { name: "おためしで あそぶ" }).click({ timeout: 45_000 });
    await p0.waitForURL(/\/map$/, { timeout: 45_000 });
    // おためしの cookie は マップの さいしょの ゲーム API で つくられる
    await p0.getByRole("list", { name: "ぼうけんマップ" }).waitFor({ timeout: 45_000 });
    await p0.waitForLoadState("networkidle").catch(() => {});
    check("おためしで あそぶ → マップ", (await first.cookies()).some((c) => c.name === "eq_trial_learner"));
    await p0.close();

    for (const vp of VIEWPORTS) {
      const ctx = await newCtx(browser, vp, first);
      const page = await ctx.newPage();
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(`pageerror: ${e.message.slice(0, 200)}`));
      page.on("console", (m) => {
        if (m.type() !== "error") return;
        const t = m.text();
        if (/^Failed to load resource|Failed to fetch RSC payload/.test(t)) return;
        errors.push(`console: ${t.slice(0, 200)}`);
      });
      page.on("response", (res) => { if (res.status() >= 500 || (res.url().includes("/art/") && res.status() >= 400)) errors.push(`${res.status()} ${new URL(res.url()).pathname}`); });
      for (const p of PAGES) {
        await page.goto(`${BASE}${p.path}`, { waitUntil: "networkidle", timeout: 90_000 }).catch(() => {});
        if (p.wait) await page.waitForSelector(p.wait, { timeout: 45_000 }).catch(() => {});
        await page.waitForTimeout(1200);
        const { sw, iw } = (await page.evaluate("({ sw: document.documentElement.scrollWidth, iw: window.innerWidth })")) as { sw: number; iw: number };
        check(`${vp.name}px ${p.name}: 横に はみ出さない（${sw} <= ${iw}）`, sw <= iw, { sw, iw });
        const art = await artStatus(page);
        const missing = p.need.filter((k) => !art.kinds[k]);
        check(`${vp.name}px ${p.name}: 絵 ${art.total} まい ${JSON.stringify(art.kinds)}・こわれた 絵 ${art.broken.length + art.badImg.length}`, art.broken.length === 0 && art.badImg.length === 0 && missing.length === 0, { broken: art.broken.slice(0, 3), badImg: art.badImg.slice(0, 3), missing });
        if (p.name === "lesson") {
          await page.evaluate(`document.querySelector("[data-testid=virtual-classroom]")?.scrollIntoView({ block: "start" })`);
          await page.waitForTimeout(500);
          await page.screenshot({ path: path.join(OUT, `${vp.name}-lesson-ready.jpg`), ...JPG });
          const start = page.locator("[data-testid=teacher-start]");
          if (await start.count()) {
            await start.click();
            await page.waitForTimeout(3500);
            const photo = await page.locator("[data-art=photo]").count();
            const g = await page.locator("[data-gesture]").first().getAttribute("data-gesture").catch(() => null);
            const after = await artStatus(page);
            const emma = (await page.evaluate(`performance.getEntriesByType("resource").map((e) => e.name).filter((n) => /\\/art\\/(characters\\/emma-|backgrounds\\/bg-classroom)/.test(n)).length`)) as number;
            check(`${vp.name}px エマ先生の 教室: 絵の 先生（data-art=photo ${photo}・ジェスチャー ${g}・先生/教室の 絵 ${emma} まい・こわれた 絵 ${after.broken.length}）`, photo > 0 && emma >= 2 && after.broken.length === 0, { photo, emma, broken: after.broken.slice(0, 3) });
            await page.screenshot({ path: path.join(OUT, `${vp.name}-lesson-teacher.jpg`), ...JPG });
          } else check(`${vp.name}px 先生の「はじめる」ボタン`, false);
          continue;
        }
        await page.screenshot({ path: path.join(OUT, `${vp.name}-${p.name}.jpg`), fullPage: !!p.full, ...JPG });
      }
      check(`${vp.name}px 画面の エラー・5xx・絵の 4xx なし`, errors.length === 0, errors.slice(0, 5));
      await ctx.close();
    }
    await first.close();
  } finally {
    await browser.close();
  }
  const ng = results.filter((x) => !x.ok);
  console.log(`\n== ${results.length - ng.length} OK / ${ng.length} NG（${Math.round((Date.now() - t0) / 1000)} 秒）`);
  for (const x of ng) console.log(`  ✖ ${x.label} ${x.detail ?? ""}`);
  console.log(`CHECK-SUMMARY: run17-prod-art ${ng.length === 0 ? "OK" : "NG"} ${results.length - ng.length}/${results.length}`);
  process.exitCode = ng.length === 0 ? 0 : 1;
}

main().catch((e) => {
  console.error(mask(`エラー: ${(e as Error)?.message ?? e}`));
  process.exit(1);
});
