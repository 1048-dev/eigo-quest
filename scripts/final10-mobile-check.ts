/**
 * FINAL 10（PLAN Work list 10）: 小さい 画面・大きい 文字・色の コントラスト・よわい 電波 の 確認（Playwright / chromium）。
 *
 *   npx next build && npx tsx scripts/final10-mobile-check.ts [--offline] [--out docs/final/perf] [--shots]
 *
 * モード:
 *   narrow   320×568（いちばん 小さい スマホ。WCAG 1.4.10 リフロー）
 *   text150  390×844・ブラウザの 文字の 大きさ 150%（Page.setFontSizes 24px。rem で 大きく なる）
 *   text200  390×844・文字 200%（32px。WCAG 1.4.4）
 * しらべる こと（ページごと）:
 *   - 横に はみ出さない（scrollWidth）。はみ出した 要素を 5つまで
 *   - ボタン・見出しの 文字が 切れて いない（overflow hidden で scrollWidth > clientWidth。truncate の クラスは わざと なので のぞく）
 *   - text200 で axe の color-contrast（WCAG AA）。violations は 失敗、incomplete（絵の 上の 文字など 機械で わからない）は 数だけ
 *   - よわい 電波（3G: 400 kbps・往復 400ms・CPU 4倍 低速）で /lesson/1 と /map が 90 秒 以内に つかえる・エラー画面が 出ない
 * 結果: <out>/mobile-check.md。--shots で text200・narrow の スクリーンショットを <out>/shots/ に。
 */
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import AxeBuilder from "@axe-core/playwright";
import type { Browser, BrowserContext, Page } from "playwright";
import { chromium } from "./lib/browserLaunch";
import { installDeadline, timeoutArg } from "./lib/checkKit";
import { argOf, ensureServer } from "./lib/checkServer";

const OUT = path.resolve(argOf("out", path.join("docs", "final", "perf"))!);
const SHOTS = process.argv.includes("--shots");
Object.assign(process.env, { SITE_ACCESS_PASSWORD: "", BILLING_ENABLED: "" });

export const MOBILE_PAGES: { name: string; url: string; ready?: RegExp }[] = [
  { name: "welcome", url: "/welcome" },
  { name: "login", url: "/login" },
  { name: "register", url: "/register" },
  { name: "map", url: "/map" },
  { name: "lesson-1", url: "/lesson/1" },
  { name: "lesson-401", url: "/lesson/401" },
  { name: "lesson-1001", url: "/lesson/1001" },
  { name: "test-check-1", url: "/test/check-1" },
  { name: "recap-1", url: "/recap/1" },
  { name: "dashboard", url: "/dashboard" },
  { name: "gacha", url: "/gacha" },
  { name: "stickers", url: "/stickers" },
  { name: "library", url: "/library" },
  { name: "story", url: "/library/story/s1-01" },
  { name: "yearly", url: "/yearly" },
  { name: "ranking", url: "/ranking" },
  { name: "pricing", url: "/pricing" },
  { name: "privacy", url: "/privacy" },
];

const MODES = [
  { name: "narrow", viewport: { width: 320, height: 568 }, font: 16 },
  { name: "text150", viewport: { width: 390, height: 844 }, font: 24 },
  { name: "text200", viewport: { width: 390, height: 844 }, font: 32 },
] as const;

const LOADING = /よみこみちゅう|じゅんびちゅう|読み込み中/;

interface Finding { mode: string; page: string; overflow: string[]; clipped: string[]; contrast: string[]; incomplete: number; error?: string }

async function settle(page: Page) {
  await page.waitForLoadState("networkidle", { timeout: 20_000 }).catch(() => undefined);
  await page.waitForFunction((src) => !new RegExp(src).test(document.body?.innerText ?? ""), LOADING.source, { timeout: 20_000 }).catch(() => undefined);
  await page.waitForTimeout(800);
}

/** 横に はみ出した 要素・切れた 文字（ブラウザの 中で しらべる） */
function inspectLayout(): { overflow: string[]; clipped: string[] } {
  const vw = document.documentElement.clientWidth;
  const label = (el: Element) => {
    const t = (el.textContent ?? "").trim().replace(/\s+/g, " ").slice(0, 30);
    const cls = typeof (el as HTMLElement).className === "string" ? (el as HTMLElement).className.split(" ").slice(0, 3).join(".") : "";
    return `${el.tagName.toLowerCase()}${cls ? "." + cls : ""}「${t}」`;
  };
  const clippedByAncestor = (el: Element) => {
    for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
      const s = getComputedStyle(p);
      if (/(hidden|auto|scroll|clip)/.test(s.overflowX) || s.position === "fixed") return true;
    }
    return false;
  };
  const overflow: string[] = [];
  if (document.documentElement.scrollWidth > vw + 1) {
    for (const el of Array.from(document.body.querySelectorAll("*"))) {
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.right <= vw + 1 || el.closest("[aria-hidden=true]")) continue;
      if (clippedByAncestor(el)) continue;
      overflow.push(`${label(el)} 右はし ${Math.round(r.right)}px`);
      if (overflow.length >= 5) break;
    }
    if (!overflow.length) overflow.push(`ページの 横幅 ${document.documentElement.scrollWidth}px（画面 ${vw}px）`);
  }
  const clipped: string[] = [];
  for (const el of Array.from(document.querySelectorAll("button, a, h1, h2, h3, label, .btn"))) {
    const h = el as HTMLElement;
    if (!h.offsetParent || h.closest("[aria-hidden=true]") || /\btruncate\b|line-clamp/.test(h.className ?? "")) continue;
    // 記号 1つだけの ボタン（↺・🔊）は 字の かたちで 数px こえる だけ（見た目は 切れない）
    if (Array.from((h.textContent ?? "").trim()).length <= 2) continue;
    const s = getComputedStyle(h);
    if (!/(hidden|clip)/.test(s.overflowX + s.overflowY)) continue;
    // たては 絵文字の 高さで 数px こえる だけの ことが 多い → 6px より 大きい ときだけ
    if (h.scrollWidth > h.clientWidth + 2 || h.scrollHeight > h.clientHeight + 6) {
      if ((h.textContent ?? "").trim()) clipped.push(`${label(h)} 横${h.scrollWidth}/${h.clientWidth} 縦${h.scrollHeight}/${h.clientHeight}`);
    }
    if (clipped.length >= 5) break;
  }
  return { overflow, clipped };
}

async function newCtx(browser: Browser, viewport: { width: number; height: number }, font: number): Promise<{ ctx: BrowserContext; page: Page }> {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: 2, locale: "ja-JP", reducedMotion: "reduce", hasTouch: true, isMobile: true });
  ctx.setDefaultTimeout(30_000);
  // tsx（esbuild）が 関数に 入れる __name を ブラウザの 中でも つかえる ように
  await ctx.addInitScript("window.__name = (f) => f;");
  const page = await ctx.newPage();
  if (font !== 16) {
    const cdp = await ctx.newCDPSession(page);
    await cdp.send("Page.enable");
    await cdp.send("Page.setFontSizes", { fontSizes: { standard: font, fixed: Math.round(font * 0.8125) } });
  }
  return { ctx, page };
}

async function checkPage(page: Page, base: string, mode: string, p: { name: string; url: string }): Promise<Finding> {
  const f: Finding = { mode, page: p.url, overflow: [], clipped: [], contrast: [], incomplete: 0 };
  try {
    await page.goto(base + p.url, { waitUntil: "domcontentloaded", timeout: 60_000 });
    await settle(page);
    Object.assign(f, await page.evaluate(inspectLayout));
    if (mode === "text200") {
      const r = await new AxeBuilder({ page }).withRules(["color-contrast"]).analyze();
      f.contrast = r.violations.flatMap((v) => v.nodes.slice(0, 5).map((n) => `${n.target.join(" ")}（${n.any[0]?.message?.slice(0, 80) ?? ""}）`));
      f.incomplete = r.incomplete.reduce((a, v) => a + v.nodes.length, 0);
    }
    if (SHOTS && mode !== "text150") {
      mkdirSync(path.join(OUT, "shots"), { recursive: true });
      await page.screenshot({ path: path.join(OUT, "shots", `${mode}-${p.name}.png`), fullPage: false });
    }
  } catch (e) {
    f.error = e instanceof Error ? e.message.split("\n")[0] : String(e);
  }
  return f;
}

/** よわい 電波: 3G ＋ CPU 4倍 低速で ひらいて、つかえる ように なるまでの 秒 */
async function slowNetwork(browser: Browser, base: string): Promise<{ url: string; sec: number; ok: boolean; note: string }[]> {
  const out: { url: string; sec: number; ok: boolean; note: string }[] = [];
  const targets: { url: string; ready: (p: Page) => Promise<unknown> }[] = [
    { url: "/lesson/1", ready: (p) => p.getByRole("list", { name: "レッスンの すすみぐあい" }).waitFor({ timeout: 90_000 }) },
    { url: "/map", ready: (p) => p.getByRole("list", { name: "ぼうけんマップ" }).waitFor({ timeout: 90_000 }) },
    { url: "/test/check-1", ready: (p) => p.getByText(/^\d+ \/ \d+$/).first().waitFor({ timeout: 90_000 }) },
  ];
  for (const t of targets) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: "ja-JP" });
    const page = await ctx.newPage();
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(String(e).slice(0, 120)));
    const cdp = await ctx.newCDPSession(page);
    await cdp.send("Network.enable");
    await cdp.send("Network.emulateNetworkConditions", { offline: false, latency: 400, downloadThroughput: 400_000 / 8, uploadThroughput: 400_000 / 8 });
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
    const t0 = Date.now();
    let ok = true;
    let note = "";
    try {
      await page.goto(base + t.url, { waitUntil: "commit", timeout: 90_000 });
      await t.ready(page);
    } catch (e) {
      ok = false;
      note = e instanceof Error ? e.message.split("\n")[0].slice(0, 120) : String(e);
    }
    const sec = (Date.now() - t0) / 1000;
    const bad = await page.getByText(/エラーが おきました|Application error|問題が発生しました/).count().catch(() => 0);
    if (bad) { ok = false; note += " エラー画面"; }
    if (errors.length) { ok = false; note += ` ${errors.join(" / ")}`; }
    out.push({ url: t.url, sec, ok, note: note.trim() });
    console.log(`  ${ok ? "✔" : "✖"} 3G ${t.url}: ${sec.toFixed(1)} 秒 ${note}`);
    await ctx.close();
  }
  return out;
}

async function main() {
  // ぜんたいの 時間制限（こえたら サーバーを とめて おわる）。--timeout <秒>
  installDeadline(timeoutArg(1500));
  mkdirSync(OUT, { recursive: true });
  const server = await ensureServer(3770, "final10-mobile");
  const browser = await chromium.launch();
  const findings: Finding[] = [];
  let slow: Awaited<ReturnType<typeof slowNetwork>> = [];
  try {
    for (const m of MODES) {
      const { ctx, page } = await newCtx(browser, m.viewport, m.font);
      for (const p of MOBILE_PAGES) {
        const f = await checkPage(page, server.base, m.name, p);
        findings.push(f);
        const bad = f.overflow.length + f.clipped.length + f.contrast.length + (f.error ? 1 : 0);
        console.log(`  ${bad ? "✖" : "✔"} ${m.name} ${p.url}${bad ? ` — ${[...f.overflow, ...f.clipped, ...f.contrast, f.error ?? ""].filter(Boolean).join(" / ").slice(0, 300)}` : ""}${f.incomplete ? `（コントラスト 機械で 判定できない ${f.incomplete}）` : ""}`);
      }
      await ctx.close();
    }
    slow = await slowNetwork(browser, server.base);
  } finally {
    await browser.close();
    await server.stop();
  }
  const bad = findings.filter((f) => f.overflow.length || f.clipped.length || f.contrast.length || f.error);
  const md = [
    "# FINAL 10: 小さい 画面・大きい 文字・コントラスト・よわい 電波",
    "",
    `- ${new Date().toISOString().slice(0, 16)}・next start（本番ビルド）・${MOBILE_PAGES.length} ページ × ${MODES.length} モード（narrow 320×568／text150・text200 は 390×844 で ブラウザの 文字 150%・200%）`,
    `- 問題: ${bad.length} 件`,
    "",
    ...(bad.length ? ["| モード | ページ | はみ出し | 切れた 文字 | コントラスト | エラー |", "|---|---|---|---|---|---|",
      ...bad.map((f) => `| ${f.mode} | ${f.page} | ${f.overflow.join("<br>")} | ${f.clipped.join("<br>")} | ${f.contrast.join("<br>")} | ${f.error ?? ""} |`)] : ["問題なし。"]),
    "",
    "## コントラスト（文字 200%・axe color-contrast・WCAG AA）",
    "",
    ...findings.filter((f) => f.mode === "text200").map((f) => `- ${f.page}: 違反 ${f.contrast.length}・機械で 判定できない（絵の 上の 文字 など）${f.incomplete}`),
    "",
    "## よわい 電波（3G 400 kbps・往復 400ms・CPU 4倍 低速）",
    "",
    ...slow.map((s) => `- ${s.ok ? "OK" : "NG"} ${s.url}: つかえる まで ${s.sec.toFixed(1)} 秒${s.note ? `（${s.note}）` : ""}`),
    "",
  ].join("\n");
  writeFileSync(path.join(OUT, "mobile-check.md"), md);
  console.log(`CHECK-SUMMARY: 問題 ${bad.length}・3G ${slow.map((s) => `${s.url} ${s.sec.toFixed(0)}s`).join("・")}`);
  process.exit(bad.length || slow.some((s) => !s.ok) ? 1 : 0);
}

main().catch((e) => { console.error(e); process.exit(1); });
