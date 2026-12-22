/**
 * FINAL 10（PLAN Work list 10）: ひくい 性能の スマホを まねた Lighthouse（モバイル・既定の 4倍 CPU 低速・4G 低速の シミュレーション）。
 *
 *   npx next build && npx tsx scripts/final10-lighthouse.ts [--offline] [--runs 1] [--out docs/final/perf]
 *
 * Lighthouse は package.json に 入れない（.tmp/lh に 入れる）:
 *   npm i --prefix .tmp/lh lighthouse@13.7.0
 * Chrome は Playwright の chromium を つかう。DB が あれば 保護者で ログインした cookie で /parent も はかる。
 * 結果: <out>/lighthouse.md（表）と .tmp/final10-lh/lh-<name>.json（くわしい 結果・git には 入れない）。
 */
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { chromium } from "./lib/browserLaunch";
import { argOf, ensureServer } from "./lib/checkServer";

const OUT = path.resolve(argOf("out", path.join("docs", "final", "perf"))!);
const JSON_DIR = path.resolve(".tmp", "final10-lh");
const RUNS = Number(argOf("runs", "1"));
const LH = path.resolve(".tmp", "lh", "node_modules", "lighthouse", "cli", "index.js");
Object.assign(process.env, { SITE_ACCESS_PASSWORD: "", BILLING_ENABLED: "" });

export const LH_PAGES: { name: string; url: string; auth?: boolean }[] = [
  { name: "welcome", url: "/welcome" },
  { name: "map", url: "/map" },
  { name: "lesson-1", url: "/lesson/1" },
  { name: "lesson-401", url: "/lesson/401" },
  { name: "test-check-1", url: "/test/check-1" },
  { name: "library", url: "/library" },
  { name: "gacha", url: "/gacha" },
  { name: "pricing", url: "/pricing" },
  { name: "login", url: "/login" },
  { name: "parent", url: "/parent", auth: true },
];

interface Row { name: string; url: string; perf: number; a11y: number; bp: number; fcp: number; lcp: number; tbt: number; cls: number; si: number; bytes: number; issues: string[] }

/**
 * 注意: 手元の Lighthouse では JS・CSS・HTML が 圧縮されない 大きさで 数えられる（next start と Lighthouse の Chrome の くみあわせ。
 * br で 圧縮する 中継を おいても かわらなかった）。本番の Vercel は br で くばる ので、転送量・FCP は 本番より わるく 出る。
 * 前後の くらべに つかう。
 */
const median = (xs: number[]) => [...xs].sort((a, b) => a - b)[Math.floor(xs.length / 2)];

async function parentCookie(base: string): Promise<string | null> {
  const browser = await chromium.launch();
  try {
    const page = await (await browser.newContext({ viewport: { width: 390, height: 844 }, locale: "ja-JP" })).newPage();
    const pw = "final10-pass-9876";
    await page.goto(base + "/register", { waitUntil: "networkidle" });
    await page.getByLabel("メールアドレス").fill(`final10-lh-${Date.now()}@example.com`);
    await page.getByLabel("パスワード", { exact: true }).fill(pw);
    await page.getByLabel("パスワード（確認）", { exact: true }).fill(pw);
    await page.getByLabel("暗証番号", { exact: true }).fill("2580");
    await page.getByLabel("暗証番号（確認）", { exact: true }).fill("2580");
    await page.locator('form button[type="submit"]').click();
    await page.waitForURL(/\/parent/);
    const form = page.getByRole("form", { name: "お子さまを追加" });
    const addButton = page.getByRole("button", { name: "＋ お子さまを追加" });
    await form.or(addButton).first().waitFor();
    if ((await form.count()) === 0) await addButton.click();
    await form.getByLabel("ニックネーム").fill("そら");
    await form.getByRole("radio", { name: "1年", exact: true }).check({ force: true }); // loop153: 学年は えらぶ まで 未選択
    await form.getByRole("button", { name: "追加する" }).click();
    await page.getByRole("heading", { name: /そら/ }).first().waitFor();
    const cookies = await page.context().cookies();
    return cookies.map((c) => `${c.name}=${c.value}`).join("; ");
  } catch (e) {
    console.warn(`  保護者の ログインに 失敗（/parent は とばす）: ${e instanceof Error ? e.message.split("\n")[0] : e}`);
    return null;
  } finally {
    await browser.close();
  }
}

async function runLighthouse(url: string, jsonPath: string, cookie: string | null): Promise<Record<string, unknown> | null> {
  const args = [LH, url, "--quiet", "--output=json", `--output-path=${jsonPath}`, "--form-factor=mobile",
    "--only-categories=performance,accessibility,best-practices", "--locale=ja",
    "--chrome-flags=--headless=new --mute-audio --no-sandbox --lang=ja-JP"];
  if (cookie) args.push(`--extra-headers=${JSON.stringify({ Cookie: cookie })}`);
  // spawnSync は だめ（この プロセスの 中継〈proxy〉が 止まって しまう）
  const stderr = await new Promise<string>((ok) => {
    const p = spawn(process.execPath, args, { env: { ...process.env, CHROME_PATH: chromium.executablePath() } });
    let err = "";
    p.stderr.on("data", (b: Buffer) => { err += b.toString("utf8"); });
    const timer = setTimeout(() => p.kill(), 240_000);
    p.on("close", () => { clearTimeout(timer); ok(err); });
  });
  if (!existsSync(jsonPath)) { console.warn(`  ✖ lighthouse: ${stderr.slice(-500)}`); return null; }
  return JSON.parse(readFileSync(jsonPath, "utf8")) as Record<string, unknown>;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function toRow(name: string, url: string, lhr: any): Row {
  const a = lhr.audits;
  const score = (c: string) => Math.round((lhr.categories[c]?.score ?? 0) * 100);
  const issues = Object.values(a as Record<string, { id: string; score: number | null; scoreDisplayMode: string; title: string; displayValue?: string }>)
    .filter((x) => x.score !== null && x.score < 0.9 && ["binary", "numeric", "metricSavings"].includes(x.scoreDisplayMode) && !/^(first-contentful-paint|largest-contentful-paint|speed-index|total-blocking-time|cumulative-layout-shift|interactive|max-potential-fid)$/.test(x.id))
    .map((x) => `${x.id}${x.displayValue ? `（${x.displayValue}）` : ""}`);
  return {
    name, url, perf: score("performance"), a11y: score("accessibility"), bp: score("best-practices"),
    // はかれなかった 値（Lighthouse の エラー）は NaN
    fcp: a["first-contentful-paint"]?.numericValue ?? NaN, lcp: a["largest-contentful-paint"]?.numericValue ?? NaN,
    tbt: a["total-blocking-time"]?.numericValue ?? NaN, cls: a["cumulative-layout-shift"]?.numericValue ?? NaN,
    si: a["speed-index"]?.numericValue ?? NaN, bytes: a["total-byte-weight"]?.numericValue ?? NaN, issues,
  };
}

async function main() {
  if (!existsSync(LH)) { console.error(`✖ Lighthouse が ない: npm i --prefix .tmp/lh lighthouse@13.7.0`); process.exit(1); }
  mkdirSync(OUT, { recursive: true });
  mkdirSync(JSON_DIR, { recursive: true });
  const server = await ensureServer(3730, "final10-lh");
  const rows: Row[] = [];
  const base = server.base;
  try {
    const cookie = server.db ? await parentCookie(base) : null;
    const only = argOf("only")?.split(",");
    for (const p of LH_PAGES.filter((x) => !only || only.includes(x.name))) {
      if (p.auth && !cookie) continue;
      const runs: Row[] = [];
      for (let i = 0; i < RUNS; i++) {
        const json = path.join(JSON_DIR, `lh-${p.name}.json`);
        rmSync(json, { force: true });
        let lhr = await runLighthouse(base + p.url, json, p.auth ? cookie : null);
        // NO_NAVSTART などの Lighthouse の 失敗は 1回 やりなおす
        if (lhr?.runtimeError) { rmSync(json, { force: true }); lhr = await runLighthouse(base + p.url, json, p.auth ? cookie : null); }
        if (lhr && !lhr.runtimeError) runs.push(toRow(p.name, p.url, lhr));
        else console.warn(`  ✖ ${p.name}: ${JSON.stringify(lhr?.runtimeError ?? "結果なし").slice(0, 200)}`);
      }
      if (!runs.length) continue;
      const pick = runs.find((r) => r.perf === median(runs.map((x) => x.perf)))!;
      rows.push(pick);
      console.log(`  ${p.name}: 性能 ${pick.perf}・a11y ${pick.a11y}・BP ${pick.bp}・FCP ${(pick.fcp / 1000).toFixed(1)}s・LCP ${(pick.lcp / 1000).toFixed(1)}s・TBT ${Math.round(pick.tbt)}ms・CLS ${pick.cls.toFixed(3)}・${Math.round(pick.bytes / 1024)} KiB`);
      if (pick.issues.length) console.log(`     ${pick.issues.join("・")}`);
    }
  } finally {
    await server.stop();
  }
  const md = [
    "# FINAL 10: Lighthouse（モバイル・低速の スマホの シミュレーション）",
    "",
    `- ${new Date().toISOString().slice(0, 16)}・Lighthouse 13.7.0・form-factor mobile（CPU 4倍 低速・低速 4G の シミュレーション）・next start（本番ビルド）・${RUNS}回の 中央値`,
    "- 手元の PC で はかった ので 絶対の 数より 前後の くらべに つかう。手元では JS・CSS・HTML が 圧縮されない 大きさで 数えられる（本番の Vercel は br で 圧縮）→ 転送・FCP は 本番より わるく 出る。",
    "",
    "| ページ | 性能 | a11y | ベストプラクティス | FCP | LCP | TBT | CLS | 転送 |",
    "|---|---|---|---|---|---|---|---|---|",
    ...rows.map((r) => `| ${r.url} | ${r.perf} | ${r.a11y} | ${r.bp} | ${(r.fcp / 1000).toFixed(1)}s | ${(r.lcp / 1000).toFixed(1)}s | ${Math.round(r.tbt)}ms | ${r.cls.toFixed(3)} | ${Math.round(r.bytes / 1024)} KiB |`),
    "",
    "## 90点 未満の 項目",
    "",
    ...rows.map((r) => `- ${r.url}: ${r.issues.join("・") || "なし"}`),
    "",
  ].join("\n");
  writeFileSync(path.join(OUT, "lighthouse.md"), md);
  console.log(`CHECK-SUMMARY: ${rows.map((r) => `${r.name} ${r.perf}/${r.a11y}`).join("・")}`);
}

main().catch((e) => { console.error(e); process.exit(1); });
