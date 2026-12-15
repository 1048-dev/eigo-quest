/**
 * run15 C: レッスン 1 の 先生の ステップ（スマホ 375px）の スクリーンショット。DB なしで next start → Playwright。
 *
 *   npx next build
 *   npx tsx scripts/run15-teacher-screens.ts [--port 3472] [--lesson 1]
 *
 * docs/run15/screens/ に
 *   1-ready（はじめる まえ・はやさの ボタン）  2-greet（あいさつを 話している）
 *   3-listen（listen-first: 大きな 絵・「いってみよう」）  4-fast（はやい を えらんだ）  5-reload（よみなおしても はやい の まま）
 * を 保存する。はやさが 端末に おぼえられる こと・横に はみ出さない こと・コンソールの エラーが ない ことも しらべる。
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
const PORT = Number(arg("port", "3472"));
const LESSON = Number(arg("lesson", "1"));
const OUT = path.join(process.cwd(), "docs", "run15", "screens");
mkdirSync(OUT, { recursive: true });
const isWin = process.platform === "win32";
const BASE = `http://localhost:${PORT}`;
const env = { ...process.env, DATABASE_URL: "postgresql://eigo:eigo@127.0.0.1:5999/eigo_quest?schema=public&connect_timeout=2", NODE_ENV: "production" as const };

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

async function shot(page: Page, name: string) {
  await page.waitForTimeout(300);
  const { sw, iw } = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }));
  check(`${name}: 横に はみ出さない（${sw} <= ${iw}）`, sw <= iw);
  await page.evaluate(() => document.querySelector("[data-testid=virtual-classroom]")?.scrollIntoView({ block: "start" }));
  await page.waitForTimeout(150);
  await page.screenshot({ path: path.join(OUT, `L${LESSON}-phone-${name}.png`) });
  // 下の コントロール（はやさの ボタン）まで 入る 全体も
  await page.locator("[data-testid=virtual-classroom]").screenshot({ path: path.join(OUT, `L${LESSON}-phone-${name}-full.png`) });
}

const checked = (page: Page) => page.locator("[data-testid=teacher-speed] [aria-checked=true]").innerText();

async function main() {
  const server = spawn("npx", ["next", "start", "-p", String(PORT)], { env, stdio: ["ignore", "ignore", "inherit"], shell: isWin });
  const timer = setTimeout(() => { console.error("timeout"); stop(server); process.exit(1); }, 6 * 60_000);
  try {
    await waitUp(server);
    const browser = await chromium.launch();
    const ctx = await browser.newContext({ viewport: { width: 375, height: 812 }, deviceScaleFactor: 2, locale: "ja-JP" });
    const page = await ctx.newPage();
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(String(e)));
    page.on("console", (m) => { if (m.type() === "error" && !/Failed to load resource|ERR_CONNECTION|500 \(Internal/.test(m.text())) errors.push(m.text()); });
    // 声の 一覧（ヘッドレスの Chromium に ある 声）を きろく
    await page.goto(`${BASE}/lesson/${LESSON}`, { waitUntil: "domcontentloaded" });
    await page.waitForSelector("[data-testid=virtual-classroom]", { timeout: 45_000 });
    // tsx の __name が ブラウザで ない ため、文字列で わたす
    await page.waitForTimeout(1500);
    const voices = (await page.evaluate("(window.speechSynthesis ? window.speechSynthesis.getVoices() : []).map(v => v.name + ' (' + v.lang + ')')")) as string[];
    console.log(`    声: ${voices.length} 個${voices.length ? `（${voices.slice(0, 4).join(", ")} …）` : ""}`);

    check("はじめは ふつう", (await checked(page)).includes("ふつう"));
    await shot(page, "1-ready");

    await page.click("[data-testid=teacher-start]");
    await page.waitForTimeout(1200);
    await shot(page, "2-greet");

    // listen-first（あたらしい ことばを 2 回 きく → まねする）の 黒板
    const listen = page.locator("[data-testid=virtual-classroom] [data-testid=speak-check]").first();
    const words = page.locator('button[aria-label$=": ことば"]').first();
    if (await words.count()) await words.click();
    const got = await listen.waitFor({ timeout: 30_000 }).then(() => true).catch(() => false);
    check("「いってみよう」（マイクで きく / いえたよ！）が 出る", got);
    await page.waitForTimeout(600);
    await shot(page, "3-listen");

    await page.click('[data-testid="teacher-speed-1.15"]');
    check("はやい を えらべる", (await checked(page)).includes("はやい"));
    const stored = await page.evaluate(() => localStorage.getItem("eq.speechRate"));
    check(`端末に おぼえる（${stored}）`, stored === "1.15");
    await shot(page, "4-fast");

    await page.reload({ waitUntil: "domcontentloaded" });
    await page.waitForSelector("[data-testid=virtual-classroom]", { timeout: 45_000 });
    await page.waitForTimeout(800);
    check("よみなおしても はやい の まま", (await checked(page)).includes("はやい"));
    await shot(page, "5-reload");
    // あとの ため ふつうに もどす
    await page.click('[data-testid="teacher-speed-1"]');

    check("コンソールの エラーが ない", errors.length === 0);
    if (errors.length) console.log(errors.slice(0, 5).join("\n"));
    await browser.close();
  } finally {
    clearTimeout(timer);
    stop(server);
  }
  console.log(failures ? `✖ ${failures} 件 NG` : "✔ ぜんぶ OK");
  process.exit(failures ? 1 : 0);
}

main().catch((e) => { console.error(e); process.exit(1); });
