/**
 * run19 P7〜P9: スマホの スクリーンショット（DB なしの next start → Playwright・おためしモード・390×844）。
 *
 *   npx next build
 *   npx tsx scripts/run19-screens.ts [--port 3491] [--out docs/run19/screens]
 *
 * - lesson-1: 見出し（ステージ・レベル。学校の ラベル なし）・先生の 黒板・カード・下の メニューが ない こと
 * - lesson-480: フォニックスの ステップ（ことばボタンが はみ出さない）・いちばん 下の「つぎへ ▶」
 * - lesson-1200: 見出し・5・6年の カード・「きいて よもう」（文章・しつもん）
 * - recap-1: まとめ動画の はじめの 画面
 * 画面ごとに 下の メニュー（nav）が 見えて いるか・はみ出した ボタンが あるか を log.txt に のこす。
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
const PORT = Number(arg("port", "3491"));
const OUT = path.resolve(arg("out", path.join("docs", "run19", "screens")));
mkdirSync(OUT, { recursive: true });
const isWin = process.platform === "win32";
const BASE = `http://localhost:${PORT}`;
// DB なし（つながらない ポート）。レッスンは 内蔵の 教材で うごく
const env = { ...process.env, DATABASE_URL: "postgresql://eigo:eigo@127.0.0.1:5999/eigo_quest?schema=public&connect_timeout=2", NODE_ENV: "production" as const };

const log: string[] = [];
const note = (s: string) => { console.log(s); log.push(s); };

function stop(s: ChildProcess) {
  if (isWin && s.pid) spawnSync("taskkill", ["/pid", String(s.pid), "/T", "/F"], { stdio: "ignore", timeout: 15_000 });
  else s.kill();
}

async function waitUp(s: ChildProcess) {
  for (let i = 0; i < 120; i++) {
    if (s.exitCode != null) throw new Error("next start exited");
    try { if ((await fetch(`${BASE}/api/health`)).status < 600) return; } catch { /* まだ */ }
    await new Promise((r) => setTimeout(r, 1000));
  }
  throw new Error("server did not start");
}

/** 下の メニューが 見えるか・はみ出した ボタン（中みが ボタンより ひろい）の 数 */
async function layoutNote(page: Page, name: string) {
  const r = (await page.evaluate(`(() => {
    const nav = document.querySelector("nav.fixed");
    const over = [...document.querySelectorAll("main button")].filter((b) => b.scrollWidth > b.clientWidth + 1).map((b) => (b.textContent || "").trim().slice(0, 24));
    const labels = [...document.querySelectorAll("header p, header h1")].map((e) => e.textContent).join(" / ");
    return { nav: !!nav, over, labels };
  })()`)) as { nav: boolean; over: string[]; labels: string };
  note(`${name}: 下の メニュー ${r.nav ? "あり" : "なし"}・はみ出し ${r.over.length}${r.over.length ? `（${r.over.join(" | ")}）` : ""}・見出し「${r.labels}」`);
}

async function shot(page: Page, name: string, full = true) {
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(OUT, `${name}.png`), fullPage: full });
  await layoutNote(page, name);
}

const stepName = async (page: Page) => ((await page.locator("ol[aria-label='レッスンの すすみぐあい'] li[class*='shadow']").first().textContent().catch(() => "")) ?? "").trim();
const tryClick = (page: Page, name: string | RegExp, t = 1500) => page.getByRole("button", { name }).first().click({ timeout: t }).then(() => true).catch(() => false);

async function openLesson(page: Page, n: number) {
  await page.goto(`${BASE}/lesson/${n}`, { waitUntil: "networkidle", timeout: 90_000 }).catch(() => {});
  await page.getByRole("list", { name: "レッスンの すすみぐあい" }).waitFor({ timeout: 60_000 });
  await page.waitForTimeout(800);
}

/** 先生の 授業を とばして れんしゅうへ。board: 黒板が 出た ところで 1まい */
async function skipTeacher(page: Page, board?: string) {
  if (!(await page.getByTestId("teacher-start").click({ timeout: 8000 }).then(() => true).catch(() => false))) return;
  for (let i = 0; i < 60; i++) {
    if (board && i === 8) await shot(page, board, false);
    const nx = (await page.getByTestId("teacher-next").textContent().catch(() => "")) ?? "";
    if (/れんしゅう/.test(nx)) break;
    await page.getByTestId("teacher-skip").click({ timeout: 3000 }).catch(() => {});
    await page.waitForTimeout(200);
  }
  await page.getByTestId("teacher-next").click({ timeout: 5000 }).catch(() => {});
}

/** stop の ステップ（STEP_LABEL）に つくまで すすめる。カード・TPR・フォニックス・がっこう（かく）を とおる */
async function advanceTo(page: Page, stop: string) {
  for (let guard = 0; guard < 120; guard++) {
    await page.waitForTimeout(300);
    const s = await stepName(page);
    if (s === stop) return true;
    const card = page.locator("button[class*='aspect-[3/4]']");
    if (await card.isVisible().catch(() => false)) await card.click({ timeout: 2000 }).catch(() => {});
    if (await tryClick(page, "できた！", 800)) continue;
    // 5・6年の「かく」: なにか 書いて さいてん → つぎ（オフラインの ルール採点）
    const input = page.locator("main input[type=text], main textarea").first();
    if (await input.isVisible().catch(() => false)) {
      await input.fill("I like it.").catch(() => {});
      if (await tryClick(page, "さいてん", 1500)) { await page.waitForTimeout(600); await tryClick(page, /^つぎ$/, 2000); continue; }
    }
    if (await tryClick(page, /^つぎへ ▶$/, 800)) continue;
    if (await tryClick(page, /^つぎ$/, 800)) continue;
    if (await tryClick(page, "これ！", 800)) continue;
  }
  note(`「${stop}」に つかなかった（いま「${await stepName(page)}」）`);
  return false;
}

async function main() {
  const server = spawn("npx", ["next", "start", "-p", String(PORT)], { env, stdio: ["ignore", "ignore", "inherit"], shell: isWin });
  const timer = setTimeout(() => { console.error("timeout"); stop(server); process.exit(1); }, 20 * 60_000);
  const browser = await chromium.launch();
  try {
    await waitUp(server);
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, locale: "ja-JP", isMobile: true, hasTouch: true });
    await ctx.addCookies([{ name: "eq_trial", value: "1", url: BASE }]);
    const page = await ctx.newPage();

    // レッスン 1
    await openLesson(page, 1);
    await shot(page, "lesson-1-start", false);
    await skipTeacher(page, "lesson-1-teacher-board");
    await advanceTo(page, "カード");
    await shot(page, "lesson-1-cards", false);

    // レッスン 480: フォニックス
    await openLesson(page, 480);
    await skipTeacher(page);
    if (await advanceTo(page, "フォニックス")) {
      await shot(page, "lesson-480-phonics");
      await page.evaluate("window.scrollTo(0, document.documentElement.scrollHeight)");
      await shot(page, "lesson-480-phonics-bottom", false);
    }

    // レッスン 1200
    await openLesson(page, 1200);
    await shot(page, "lesson-1200-start", false);
    await skipTeacher(page, "lesson-1200-teacher-board");
    await advanceTo(page, "カード");
    await shot(page, "lesson-1200-cards", false);
    if (await advanceTo(page, "よもう")) {
      await shot(page, "lesson-1200-passage");
      await tryClick(page, "しつもんへ ▶", 3000);
      await shot(page, "lesson-1200-passage-question", false);
    }

    // まとめ 1
    await page.goto(`${BASE}/recap/1`, { waitUntil: "networkidle", timeout: 90_000 }).catch(() => {});
    await page.waitForTimeout(2500);
    await shot(page, "recap-1", false);
    await shot(page, "recap-1-full");
  } finally {
    clearTimeout(timer);
    await browser.close().catch(() => {});
    stop(server);
  }
  writeFileSync(path.join(OUT, "log.txt"), log.join("\n") + "\n");
  console.log("done");
}

main().catch((e) => { console.error(e); process.exit(1); });
