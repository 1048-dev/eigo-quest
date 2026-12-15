/**
 * run18 ステップ 6: 本番（Vercel）で 新しい 小物の 絵（public/art/props/）が 出て いるか たしかめる。
 * スマホ 430・タブレット 1024（＋ スマホ 360・タブレット縦 820 は マップ W1 だけ）。
 *
 *   npx tsx scripts/run18-prod-verify.ts [--secrets <path>]
 *
 * 合い言葉は API で 入れる（値は 出さない）→ おためしで あそぶ。マップは おためしの きろく（localStorage）で
 * ワールド 1・10・25・38 を 開いて 下へ スクロールしながら とる。ほかの ページも 1 まいずつ。
 * しらべる こと: 横に はみ出さない・/art/ の 絵が こわれて いない・マップで props の 絵（木・クリスタル・レリーフの かべ・宝箱・ボスの 門）が 読まれた・
 * レリーフの 彫った 文字が ある・ガチャ/パレードで 魔法陣・舞台の 絵・画面の エラー/5xx なし。
 * スクリーンショットは docs/run18/screens/prod/。
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import type { Browser, BrowserContext, Page } from "playwright";
import { chromium } from "./lib/browserLaunch";

const argOf = (name: string) => {
  const i = process.argv.indexOf(`--${name}`);
  return i >= 0 ? process.argv[i + 1] : undefined;
};
const SECRETS = argOf("secrets") ?? path.join(os.homedir(), "Desktop", "eigo-quest-secrets.txt");
const OUT = path.join(process.cwd(), "docs", "run18", "screens", "prod");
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
const LOCAL_PROGRESS_KEY = "eigo-quest:offline-progress:v1";
const JPG = { type: "jpeg" as const, quality: 70 };

type VP = { name: string; width: number; height: number; scale: number };
const VIEWPORTS: VP[] = [
  { name: "430", width: 430, height: 932, scale: 1 },
  { name: "1024", width: 1024, height: 768, scale: 1 },
];
const EXTRA_VIEWPORTS: VP[] = [
  { name: "360", width: 360, height: 800, scale: 1 },
  { name: "820", width: 820, height: 1180, scale: 1 },
];
const PAGES: { name: string; path: string; props?: string[] }[] = [
  { name: "welcome", path: "/welcome" },
  { name: "dashboard", path: "/dashboard" },
  { name: "arena", path: "/arena" },
  { name: "gacha", path: "/gacha", props: ["summon-circle"] },
  { name: "ranking", path: "/ranking" },
  { name: "recap", path: "/recap/1" },
  { name: "library", path: "/library" },
  { name: "yearly", path: "/yearly" },
  { name: "parent", path: "/parent" },
  { name: "guide", path: "/guide" },
  { name: "lesson", path: "/lesson/1" },
];
const MAP_STATES = [
  { name: "w01", cleared: 0 },
  { name: "w10", cleared: 275 },
  { name: "w25", cleared: 725 },
  { name: "w38", cleared: 1115 },
];

const results: { label: string; ok: boolean; detail?: string }[] = [];
const check = (label: string, ok: boolean, detail?: unknown) => {
  const d = detail === undefined ? undefined : mask(typeof detail === "string" ? detail : JSON.stringify(detail)).slice(0, 400);
  results.push({ label, ok, detail: ok ? undefined : d });
  console.log(`${ok ? "✔" : "✖"} ${label}${!ok && d ? `\n    ${d}` : ""}`);
};

/** ページで 読まれた /art/ の 絵・こわれた 絵・props の 名前 */
async function artStatus(page: Page) {
  return (await page.evaluate(`(async () => {
    const urls = new Set(performance.getEntriesByType("resource").map((e) => e.name).filter((n) => n.includes("/art/")));
    document.querySelectorAll("img").forEach((i) => { const s = i.currentSrc || i.src; if (s.includes("/art/")) urls.add(s); });
    document.querySelectorAll("image").forEach((i) => { const h = i.getAttribute("href") || ""; if (h.includes("/art/")) urls.add(new URL(h, location.href).href); });
    const broken = [];
    for (const u of urls) { const r = await fetch(u); if (!r.ok || !(r.headers.get("content-type") || "").includes("image")) broken.push(u + " " + r.status); }
    const badImg = [...document.querySelectorAll("img")].filter((i) => i.complete && i.src.includes("/art/") && i.naturalWidth === 0 && i.loading !== "lazy").map((i) => i.src);
    const props = [...new Set([...urls].map((u) => (/\\/art\\/props\\/([a-z0-9-]+)\\./.exec(u) || [])[1]).filter(Boolean))];
    return { total: urls.size, broken, badImg, props };
  })()`)) as { total: number; broken: string[]; badImg: string[]; props: string[] };
}

async function newCtx(browser: Browser, vp: VP, cookiesFrom?: BrowserContext) {
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: vp.scale, locale: "ja-JP", timezoneId: "Asia/Tokyo", isMobile: vp.width < 600, hasTouch: vp.width < 1100 });
  ctx.setDefaultTimeout(30_000);
  if (cookiesFrom) await ctx.addCookies(await cookiesFrom.cookies());
  return ctx;
}

function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message.slice(0, 200)}`));
  page.on("console", (m) => {
    if (m.type() !== "error") return;
    const t = m.text();
    if (/^Failed to load resource|Failed to fetch RSC payload/.test(t)) return;
    errors.push(`console: ${t.slice(0, 200)}`);
  });
  page.on("response", (res) => { if (res.status() >= 500 || (res.url().includes("/art/") && res.status() >= 400)) errors.push(`${res.status()} ${new URL(res.url()).pathname}`); });
  return errors;
}

async function noOverflow(page: Page, label: string) {
  const { sw, iw } = (await page.evaluate("({ sw: document.documentElement.scrollWidth, iw: window.innerWidth })")) as { sw: number; iw: number };
  check(`${label}: 横に はみ出さない（${sw} <= ${iw}）`, sw <= iw, { sw, iw });
}

async function setProgress(page: Page, cleared: number, tests: string[]) {
  const lessons: Record<string, string> = {};
  for (let i = 1; i <= cleared; i++) lessons[String(i)] = "2026-01-01";
  const t: Record<string, string> = {};
  for (const id of tests) t[id] = "2026-01-01";
  await page.evaluate(([k, v]) => localStorage.setItem(k, v), [LOCAL_PROGRESS_KEY, JSON.stringify({ lessons, tests: t })] as const);
}

async function openMap(page: Page) {
  await page.goto(`${BASE}/map`, { waitUntil: "networkidle", timeout: 90_000 }).catch(() => {});
  await page.waitForSelector("[aria-label=ぼうけんマップ]", { timeout: 45_000 }).catch(() => {});
  await page.waitForTimeout(1500);
}

async function mapState(page: Page, vp: VP, st: (typeof MAP_STATES)[number], maxShots: number) {
  // 本番の おためしは サーバーの きろく（W1）を かえすので、先の ワールドを 見る ときは /api/map を とめて
  // アプリ 内蔵の マップ（この ブラウザの きろく）に きりかえさせる（絵・描画は 本番の もの）
  if (st.cleared) await page.route("**/api/map", (r) => r.abort());
  let tests: string[] = [];
  for (let k = 0; k < (st.cleared ? 40 : 1); k++) {
    await setProgress(page, st.cleared, tests);
    await openMap(page);
    if (!st.cleared) break;
    const ids = (await page.evaluate(`[...document.querySelectorAll("[data-stage]")].map((e) => e.getAttribute("data-stage")).filter((l) => !/^レッスン/.test(l)).map((l) => l.split(" ")[0])`)) as string[];
    const next = [...new Set([...tests, ...ids])];
    if (next.length === tests.length) break;
    tests = next;
  }
  const label = `${vp.name}px map ${st.name}`;
  const worlds = (await page.evaluate(`[...document.querySelectorAll("[aria-label=ぼうけんマップ] text")].map((t) => t.textContent).filter((t) => /^WORLD /.test(t))`)) as string[];
  const wantWorld = Number(st.name.slice(1));
  check(`${label}: ワールドの 名前プレート（${worlds.join(" / ")}）`, worlds.some((w) => new RegExp(`^WORLD ${wantWorld}\\b`).test(w)), worlds);
  // 下へ スクロールして とる（絵の 読みこみも すすむ）
  const h = (await page.evaluate("document.documentElement.scrollHeight")) as number;
  let n = 0;
  for (let y = 0; y < h && n < maxShots; y += Math.round(vp.height * 0.9), n++) {
    await page.evaluate(`window.scrollTo(0, ${y})`);
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(OUT, `${vp.name}-map-${st.name}-${String(n + 1).padStart(2, "0")}.jpg`), ...JPG });
  }
  await noOverflow(page, label);
  const art = await artStatus(page);
  const trees = art.props.filter((p) => p.startsWith("tree-"));
  const need = ["chest-closed", "boss-gate"];
  const missing = need.filter((k) => !art.props.includes(k));
  if (!art.props.some((p) => p.startsWith("relief-wall"))) missing.push("relief-wall");
  check(`${label}: 小物の 絵 ${art.props.length} しゅるい（木 ${trees.length}）・こわれた 絵 ${art.broken.length + art.badImg.length}`, trees.length > 0 && missing.length === 0 && art.broken.length === 0 && art.badImg.length === 0, { props: art.props, missing, broken: art.broken.slice(0, 3), badImg: art.badImg.slice(0, 3) });
  const glyphs = (await page.evaluate(`[...document.querySelectorAll("[aria-label=ぼうけんマップ] text")].map((t) => t.textContent || "").filter((t) => /^[A-Za-z]{1,12}$/.test(t)).length`)) as number;
  check(`${label}: レリーフの 彫った 文字 ${glyphs}`, glyphs > 0, glyphs);
  return art.props;
}

async function main() {
  if (!/^https:\/\//.test(BASE) || !PASSWORD) throw new Error("ひみつファイルに APP_BASE_URL と SITE_ACCESS_PASSWORD が ない");
  console.log(`▶ run18 本番を たしかめる`);
  const t0 = Date.now();
  const anon = await fetch(`${BASE}/art/props/chest-closed.webp`, { redirect: "manual" });
  check(`合い言葉 なしの /art/props は 401（${anon.status}）`, anon.status === 401, anon.status);
  const health = await fetch(`${BASE}/api/health`).then((r) => r.json()).catch(() => null) as Record<string, unknown> | null;
  check(`/api/health`, !!health && (health.ok === true || health.status === "ok"), health && Object.keys(health));

  const browser = await chromium.launch();
  const allProps = new Set<string>();
  try {
    const first = await newCtx(browser, VIEWPORTS[0]);
    const r = await first.request.post(`${BASE}/api/site-gate`, { form: { password: PASSWORD, next: "/welcome" }, headers: { origin: BASE }, maxRedirects: 0 });
    check(`合い言葉（API）→ ${r.status()}`, r.status() === 303, r.status());
    const p0 = await first.newPage();
    await p0.goto(`${BASE}/welcome`, { waitUntil: "domcontentloaded" });
    await p0.getByRole("button", { name: "おためしで あそぶ" }).click({ timeout: 45_000 });
    await p0.waitForURL(/\/map$/, { timeout: 45_000 });
    await p0.getByRole("list", { name: "ぼうけんマップ" }).waitFor({ timeout: 45_000 });
    await p0.waitForLoadState("networkidle").catch(() => {});
    check("おためしで あそぶ → マップ", (await first.cookies()).some((c) => c.name === "eq_trial_learner"));
    await p0.close();

    for (const vp of [...VIEWPORTS, ...EXTRA_VIEWPORTS]) {
      const extra = EXTRA_VIEWPORTS.includes(vp);
      // マップ: ワールドごとに 新しい ページ（localStorage を まっさらに）
      for (const st of extra ? MAP_STATES.slice(0, 1) : MAP_STATES) {
        const ctx = await newCtx(browser, vp, first);
        const page = await ctx.newPage();
        const errors = watchErrors(page);
        await page.goto(`${BASE}/welcome`, { waitUntil: "domcontentloaded" }).catch(() => {});
        try {
          (await mapState(page, vp, st, st.name === "w01" ? 10 : 5)).forEach((p) => allProps.add(p));
        } catch (e) {
          check(`${vp.name}px map ${st.name}`, false, String(e));
        }
        check(`${vp.name}px map ${st.name}: 画面の エラー・5xx・絵の 4xx なし`, errors.length === 0, errors.slice(0, 5));
        await ctx.close();
      }
      if (extra) continue;
      const ctx = await newCtx(browser, vp, first);
      const page = await ctx.newPage();
      const errors = watchErrors(page);
      for (const p of PAGES) {
        await page.goto(`${BASE}${p.path}`, { waitUntil: "networkidle", timeout: 90_000 }).catch(() => {});
        await page.waitForTimeout(1500);
        // パレード（下の 舞台）まで スクロールして 読ませる
        await page.evaluate("window.scrollTo(0, document.documentElement.scrollHeight)");
        await page.waitForTimeout(800);
        await page.evaluate("window.scrollTo(0, 0)");
        await noOverflow(page, `${vp.name}px ${p.name}`);
        const art = await artStatus(page);
        art.props.forEach((x) => allProps.add(x));
        const missing = (p.props ?? []).filter((k) => !art.props.includes(k));
        check(`${vp.name}px ${p.name}: 絵 ${art.total} まい（小物 ${art.props.join(",") || "なし"}）・こわれた 絵 ${art.broken.length + art.badImg.length}`, art.broken.length === 0 && art.badImg.length === 0 && missing.length === 0, { broken: art.broken.slice(0, 3), badImg: art.badImg.slice(0, 3), missing });
        await page.screenshot({ path: path.join(OUT, `${vp.name}-${p.name}.jpg`), fullPage: true, ...JPG });
      }
      check(`${vp.name}px ページ: 画面の エラー・5xx・絵の 4xx なし`, errors.length === 0, errors.slice(0, 5));
      await ctx.close();
    }
    check(`パレードの 舞台の 絵（parade-stage）が どこかで 読まれた`, [...allProps].some((p) => /parade|stage/.test(p)), [...allProps]);
    await first.close();
  } finally {
    await browser.close();
  }
  const ng = results.filter((x) => !x.ok);
  const summary = `run18-prod-verify ${ng.length === 0 ? "OK" : "NG"} ${results.length - ng.length}/${results.length}（${Math.round((Date.now() - t0) / 1000)} 秒）`;
  writeFileSync(path.join(OUT, "result.txt"), mask([...results.map((x) => `${x.ok ? "OK" : "NG"} ${x.label}${x.detail ? ` ${x.detail}` : ""}`), "", `props: ${[...allProps].sort().join(", ")}`, summary].join("\n")) + "\n");
  console.log(`\n== ${results.length - ng.length} OK / ${ng.length} NG`);
  for (const x of ng) console.log(`  ✖ ${x.label} ${x.detail ?? ""}`);
  console.log(`CHECK-SUMMARY: ${summary}`);
  process.exitCode = ng.length === 0 ? 0 : 1;
}

main().catch((e) => {
  console.error(mask(`エラー: ${(e as Error)?.message ?? e}`));
  process.exit(1);
});
