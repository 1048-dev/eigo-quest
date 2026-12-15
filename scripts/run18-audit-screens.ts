/**
 * run18: 古い SVG の 景色・小物（石の レリーフ・クリスタル・シダ・古代樹・宝箱・魔法陣 など）が どこに 出て いるか しらべる ための スクリーンショット。
 * DB なしで next start → Playwright（おためしモード）。スマホ 430・タブレット 1024。
 *
 *   npx next build
 *   npx tsx scripts/run18-audit-screens.ts [--port 3481] [--out docs/run18/screens/before] [--widths 430,1024]
 *
 * <out>/<幅>-<ページ>.jpg に 保存。マップは いくつかの ワールド（1・2・10・25・38）を localStorage の おためしの きろくで 開いて、
 * 画面 1 まいずつ 下へ スクロールして とる。あわせて ページに ある「SVG の 小物」の 数も 数えて JSON に のこす
 * （data-prop は まだ ないので、CinematicScenery の 形の 目じるし: レリーフの 文字・クリスタル・シダ などは 見た目で 確認する）。
 */
import { spawn, spawnSync, type ChildProcess } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import type { Page } from "playwright";
import { chromium } from "./lib/browserLaunch";

const arg = (name: string, d: string) => {
  const i = process.argv.indexOf(`--${name}`);
  return i >= 0 ? process.argv[i + 1] : d;
};
const PORT = Number(arg("port", "3481"));
const OUT = path.resolve(arg("out", path.join("docs", "run18", "screens", "before")));
const WIDTHS = arg("widths", "430,1024").split(",").map(Number);
mkdirSync(OUT, { recursive: true });
const isWin = process.platform === "win32";
const BASE = `http://localhost:${PORT}`;
const env = { ...process.env, DATABASE_URL: "postgresql://eigo:eigo@127.0.0.1:5999/eigo_quest?schema=public&connect_timeout=2", NODE_ENV: "production" as const };
const JPG = { type: "jpeg" as const, quality: 70 };
const LOCAL_PROGRESS_KEY = "eigo-quest:offline-progress:v1";

const PAGES: { name: string; path: string; wait?: string; full?: boolean }[] = [
  { name: "welcome", path: "/welcome", full: true },
  { name: "who", path: "/who", full: true },
  { name: "dashboard", path: "/dashboard", full: true },
  { name: "arena", path: "/arena", full: true },
  { name: "gacha", path: "/gacha", full: true },
  { name: "ranking", path: "/ranking", full: true },
  { name: "recap", path: "/recap/1", full: true },
  { name: "library", path: "/library", full: true },
  { name: "library-story", path: "/library/story/s1-01", full: true },
  { name: "library-chant", path: "/library/chant/c-01", full: true },
  { name: "library-talk", path: "/library/talk/t-food", full: true },
  { name: "yearly", path: "/yearly", full: true },
  { name: "test-check", path: "/test/check-1", full: true },
  { name: "test-boss", path: "/test/boss-1-30", full: true },
  { name: "parent", path: "/parent", full: true },
  { name: "guide", path: "/guide", full: true },
];

/** マップで 見る ワールド（さいごに クリアした レッスン → その つぎの ワールドが いまの 場所） */
const MAP_STATES: { name: string; cleared: number }[] = [
  { name: "w01", cleared: 0 },
  { name: "w10", cleared: 275 },
  { name: "w25", cleared: 725 },
  { name: "w38", cleared: 1115 },
];

const log: string[] = [];
const note = (s: string) => { console.log(s); log.push(s); };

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

/** ページの 中の SVG の 形と 絵（/art/）の 数（どの 部品が 出て いるかの 目やす） */
async function inventory(page: Page) {
  return page.evaluate(`(() => {
    const svgs = [...document.querySelectorAll("svg")].filter((s) => s.getBoundingClientRect().width > 40);
    const art = new Set();
    document.querySelectorAll("img").forEach((i) => { if (i.src.includes("/art/")) art.add(new URL(i.src).pathname); });
    document.querySelectorAll("image").forEach((i) => { const h = i.getAttribute("href") || ""; if (h.includes("/art/")) art.add(h); });
    // レリーフの 文字（Georgia の text）
    const glyphs = [...document.querySelectorAll("svg text")].filter((t) => /Georgia|serif/.test(t.getAttribute("font-family") || "")).map((t) => t.textContent).slice(0, 40);
    return { svgCount: svgs.length, svgLabels: svgs.map((s) => s.getAttribute("aria-label") || "").filter(Boolean), art: [...art], serifGlyphs: glyphs };
  })()`);
}

async function shot(page: Page, file: string, full = false) {
  await page.screenshot({ path: path.join(OUT, file), fullPage: full, ...JPG });
}

async function scrollShots(page: Page, prefix: string, max: number) {
  const h = (await page.evaluate("document.documentElement.scrollHeight")) as number;
  const vh = (await page.evaluate("window.innerHeight")) as number;
  let n = 0;
  for (let y = 0; y < h && n < max; y += Math.round(vh * 0.9), n++) {
    await page.evaluate(`window.scrollTo(0, ${y})`);
    await page.waitForTimeout(350);
    await shot(page, `${prefix}-${String(n + 1).padStart(2, "0")}.jpg`);
  }
  return n;
}

async function setProgress(page: Page, cleared: number, tests: string[]) {
  const lessons: Record<string, string> = {};
  for (let i = 1; i <= cleared; i++) lessons[String(i)] = "2026-01-01";
  const t: Record<string, string> = {};
  for (const id of tests) t[id] = "2026-01-01";
  await page.evaluate(([k, v]) => localStorage.setItem(k, v), [LOCAL_PROGRESS_KEY, JSON.stringify({ lessons, tests: t })] as const);
}

async function openMap(page: Page) {
  await page.goto(`${BASE}/map`, { waitUntil: "networkidle", timeout: 60_000 }).catch(() => {});
  await page.waitForSelector("[aria-label=ぼうけんマップ]", { timeout: 30_000 }).catch(() => {});
  await page.waitForTimeout(1500);
}

async function freshPage(w: number) {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: w, height: w < 600 ? 932 : 768 }, deviceScaleFactor: 1, locale: "ja-JP" });
  await ctx.addCookies([{ name: "eq_trial", value: "1", url: BASE }]);
  const page = await ctx.newPage();
  page.on("crash", () => note(`${w}px ✖ ページが クラッシュ（${page.url()}）`));
  return { page, close: () => browser.close().catch(() => {}) };
}

async function mapStates(w: number) {
  for (const st of MAP_STATES) {
    const { page, close } = await freshPage(w);
    try { await mapState(page, w, st); } catch (e) { note(`${w}px map ${st.name}: ${String(e).slice(0, 160)}`); } finally { await close(); }
  }
}

async function mapState(page: Page, w: number, st: (typeof MAP_STATES)[number]) {
  {
    await page.goto(`${BASE}/welcome`, { waitUntil: "domcontentloaded" }).catch(() => {});
    // テストの 合格を 何回か かさねて いまの 場所を 先へ すすめる（見えて いる テストを ぜんぶ 合格に する）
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
    const worlds = (await page.evaluate(`[...document.querySelectorAll("[aria-label=ぼうけんマップ] text")].map((t) => t.textContent).filter((t) => /^WORLD /.test(t))`)) as string[];
    note(`${w}px map ${st.name}: ${worlds.join(" / ")}`);
    // ヒーロー〜マップの いちばん 上
    await page.evaluate("window.scrollTo(0, 0)");
    await page.waitForTimeout(300);
    await shot(page, `${w}-map-${st.name}-top.jpg`);
    // いまの 場所（自動で スクロールされた ところ）
    const cur = page.locator("[aria-label=ぼうけんマップ] [role=listitem]").first();
    await cur.count();
    const n = await scrollShots(page, `${w}-map-${st.name}`, st.name === "w01" ? 14 : 6);
    note(`${w}px map ${st.name}: ${n} まい`);
    if (st.name === "w01") {
      const inv = await inventory(page);
      writeFileSync(path.join(OUT, `${w}-map-inventory.json`), JSON.stringify(inv, null, 2));
    }
  }
}

/** レッスン 1: 先生 → カード → …（とちゅうまで クリックで すすめて、ステップごとに 1 まい） */
async function lessonSteps(page: Page, w: number) {
  await page.goto(`${BASE}/lesson/1`, { waitUntil: "networkidle", timeout: 60_000 }).catch(() => {});
  await page.getByRole("list", { name: "レッスンの すすみぐあい" }).waitFor({ timeout: 45_000 }).catch(() => {});
  await page.waitForTimeout(800);
  await shot(page, `${w}-lesson-01-teacher.jpg`, true);
  const btn = (name: string | RegExp) => page.getByRole("button", { name }).first();
  const tryClick = async (name: string | RegExp, t = 3000) => btn(name).click({ timeout: t }).then(() => true).catch(() => false);
  // 先生: はじめる → スキップを くりかえす → れんしゅうへ
  if (await page.getByTestId("teacher-start").click({ timeout: 5000 }).then(() => true).catch(() => false)) {
    for (let i = 0; i < 40; i++) {
      const nx = (await page.getByTestId("teacher-next").textContent().catch(() => "")) ?? "";
      if (/れんしゅう/.test(nx)) break;
      await page.getByTestId("teacher-skip").click({ timeout: 3000 }).catch(() => {});
      await page.waitForTimeout(250);
    }
    await page.getByTestId("teacher-next").click({ timeout: 5000 }).catch(() => {});
  }
  const stepName = async () => ((await page.locator("ol[aria-label='レッスンの すすみぐあい'] li[class*='shadow']").first().textContent().catch(() => "")) ?? "").trim();
  const seen = new Set<string>();
  for (let guard = 0; guard < 60; guard++) {
    await page.waitForTimeout(500);
    const s = await stepName();
    if (!s) break;
    if (!seen.has(s)) {
      seen.add(s);
      await shot(page, `${w}-lesson-${String(seen.size + 1).padStart(2, "0")}-${encodeURIComponent(s).replace(/%/g, "")}.jpg`, true);
      note(`${w}px lesson step: ${s}`);
    }
    // ステップの 中を すすめる（カードを めくる・できた・つぎへ）
    const card = page.locator("button[class*='aspect-[3/4]']");
    if (await card.isVisible().catch(() => false)) await card.click({ timeout: 2000 }).catch(() => {});
    if (await tryClick("できた！", 1500)) continue;
    if (await tryClick(/^つぎへ ▶$/, 1500)) continue;
    if (await tryClick(/つぎの ことば/, 1000)) continue;
    // ここから 先は こたえが いる（クイズ・書きとり・はつおん）→ 画面は とったので おわり
    break;
  }
}

async function main() {
  const server = spawn("npx", ["next", "start", "-p", String(PORT)], { env, stdio: ["ignore", "ignore", "inherit"], shell: isWin });
  const timer = setTimeout(() => { console.error("timeout"); stop(server); process.exit(1); }, 30 * 60_000);
  try {
    await waitUp(server);
    for (const w of WIDTHS) {
      // 幅ごとに ブラウザを 立ちあげなおす（1 回目の あとで ブラウザが とじる ことが あった）
      const browser = await chromium.launch();
      const ctx = await browser.newContext({ viewport: { width: w, height: w < 600 ? 932 : 768 }, deviceScaleFactor: 1, locale: "ja-JP" });
      await ctx.addCookies([{ name: "eq_trial", value: "1", url: BASE }]);
      const page = await ctx.newPage();
      for (const p of PAGES) {
        await page.goto(`${BASE}${p.path}`, { waitUntil: "networkidle", timeout: 60_000 }).catch(() => {});
        if (p.wait) await page.waitForSelector(p.wait, { timeout: 30_000 }).catch(() => {});
        await page.waitForTimeout(900);
        await shot(page, `${w}-${p.name}.jpg`, !!p.full);
        const inv = (await inventory(page)) as { svgCount: number; svgLabels: string[]; art: string[]; serifGlyphs: string[] };
        note(`${w}px ${p.name} (${new URL(page.url()).pathname}): svg ${inv.svgCount} [${inv.svgLabels.join(" | ")}] art ${inv.art.length} serif ${inv.serifGlyphs.join("")}`);
      }
      await ctx.close().catch(() => {});
      await browser.close().catch(() => {});
      await mapStates(w);
      const lp = await freshPage(w);
      await lessonSteps(lp.page, w).catch((e) => note(`${w}px lesson: ${String(e).slice(0, 200)}`));
      await lp.close();
    }
  } finally {
    clearTimeout(timer);
    stop(server);
  }
  writeFileSync(path.join(OUT, "log.txt"), log.join("\n") + "\n");
  console.log("done");
}

main().catch((e) => { console.error(e); process.exit(1); });
