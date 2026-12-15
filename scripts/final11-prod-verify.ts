/**
 * FINAL 11: 本番の 確認（FINAL 1〜10 で ふえた ところ）。verify:prod・run20-prod-verify の あとに 回す。
 *   - 合い言葉なしは 401・/api/health・セキュリティの ヘッダー
 *   - アイコン（/favicon.ico・/icon.png）・フォントが 自分の サイトから（fonts.googleapis.com への 通信 0）
 *   - 課金は スイッチ オフ（/pricing は「準備中」・/api/stripe/webhook は うけつけない）・/api/client-error は 204
 *   - エマ先生の 声（manifest・L1 の mp3）
 *   - おためしで 12 画面（スマホ 360）: 横に はみ出さない・こわれた 絵 0・5xx 0・ページの エラー 0
 *
 *   npx tsx scripts/final11-prod-verify.ts [--secrets <path>]
 *
 * ひみつは 画面にも ログにも 出さない。けっかは docs/final/prod/verify.md・スクリーンショット docs/final/prod/。
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { chromium } from "./lib/browserLaunch";
import { FAKE_MEDIA } from "./lib/e2eRobot";
import { argOf } from "./lib/checkServer";

const ROOT = path.resolve(__dirname, "..");
const SECRETS = argOf("secrets") ?? path.join(os.homedir(), "Desktop", "eigo-quest-secrets.txt");
const OUT = path.join(ROOT, "docs", "final", "prod");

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
const SECRET_VALUES = Object.entries(S).filter(([k, v]) => v.length >= 8 && k !== "APP_BASE_URL" && k !== "SUPABASE_REGION" && k !== "STORAGE_DRIVER").map(([, v]) => v);
const mask = (s: string) => SECRET_VALUES.reduce((t, v) => t.split(v).join("***"), s);

const results: { label: string; ok: boolean; detail?: string }[] = [];
function check(label: string, ok: boolean, detail?: unknown) {
  const d = detail === undefined ? undefined : mask(typeof detail === "string" ? detail : JSON.stringify(detail)).slice(0, 600);
  results.push({ label, ok, detail: ok ? undefined : d });
  console.log(`${ok ? "✔" : "✖"} ${label}${!ok && d ? `\n    ${d}` : ""}`);
  return ok;
}

const SCREENS = ["/map", "/lesson/1", "/test/check-1", "/library", "/gacha", "/ranking", "/recap/1","/yearly", "/stickers", "/dashboard", "/arena", "/pricing", "/guide", "/login", "/register", "/terms", "/privacy", "/tokushoho"];

async function main() {
  if (!/^https:\/\//.test(BASE) || !PASSWORD) throw new Error("ひみつファイルに APP_BASE_URL と SITE_ACCESS_PASSWORD が ない");
  mkdirSync(OUT, { recursive: true });
  console.log("▶ FINAL 11 本番の 確認");
  const t0 = Date.now();

  const anon = await fetch(`${BASE}/welcome`, { redirect: "manual" });
  check(`合い言葉 なしでは /welcome ${anon.status}`, anon.status === 401, anon.status);
  const health = (await fetch(`${BASE}/api/health`).then((r) => r.json()).catch(() => null)) as { ok?: boolean; db?: { reachable?: boolean } } | null;
  check("/api/health ok・DB つながる", health?.ok === true && health?.db?.reachable === true, health);
  const hook = await fetch(`${BASE}/api/stripe/webhook`, { method: "POST", body: "{}", headers: { "content-type": "application/json" } });
  // キーが ない ときは 503 NOT_CONFIGURED（route.ts の きまり）
  const hookJson = (await hook.json().catch(() => null)) as { code?: string } | null;
  check(`課金 オフ: /api/stripe/webhook は NOT_CONFIGURED（${hook.status}）`, hook.status === 503 && hookJson?.code === "NOT_CONFIGURED", { status: hook.status, code: hookJson?.code });

  const browser = await chromium.launch({ args: ["--autoplay-policy=no-user-gesture-required"] });
  const ctx = await browser.newContext({ viewport: { width: 360, height: 780 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: "ja-JP", timezoneId: "Asia/Tokyo" });
  ctx.setDefaultTimeout(30_000);
  ctx.setDefaultNavigationTimeout(90_000);
  await ctx.addInitScript({ content: FAKE_MEDIA });
  const page = await ctx.newPage();
  const errors: string[] = [];
  let googleFonts = 0;
  page.on("pageerror", (e) => errors.push(`pageerror ${new URL(page.url()).pathname}: ${e.message.slice(0, 200)}`));
  page.on("request", (r) => { if (/fonts\.(googleapis|gstatic)\.com/.test(r.url())) googleFonts++; });
  page.on("response", (r) => { if (r.status() >= 500) errors.push(`${r.status()} ${r.request().method()} ${new URL(r.url()).pathname}`); });
  try {
    await page.goto(`${BASE}/welcome`, { waitUntil: "domcontentloaded" });
    await page.getByLabel("合い言葉").fill(PASSWORD);
    await page.getByRole("button", { name: "入る" }).click();
    await page.waitForURL(/\/welcome$/);
    check("合い言葉で 入る", (await ctx.cookies()).some((c) => c.name === "eq_site_gate"));

    // 改善ループ 5: ログインが きれた 端末（しるしだけ ある）→ おためしを はじめずに ログインの おねがい
    await ctx.addCookies([{ name: "eq_account", value: "1", url: BASE }]);
    await page.goto(`${BASE}/map`, { waitUntil: "domcontentloaded" });
    const asked = await page.getByTestId("login-expired").waitFor().then(() => true, () => false);
    const trial = (await ctx.cookies()).some((c) => c.name === "eq_trial_learner");
    check("ログインが きれた 端末の /map は /who で ログインの おねがい・おためしは つくらない", asked && !trial && new URL(page.url()).pathname === "/who", { asked, trial, path: new URL(page.url()).pathname });
    await ctx.clearCookies({ name: "eq_account" });

    // 改善ループ 6: メールを 送れない 設定なら「お送りしました」と いわない（登録の ない・とどかない あて先で たしかめる）
    await page.goto(`${BASE}/forgot-password`, { waitUntil: "load" });
    await page.getByLabel("メールアドレス").fill("final11-verify@example.invalid");
    const [reset] = await Promise.all([
      page.waitForResponse((r) => r.url().endsWith("/api/auth/password-reset/request")),
      page.getByRole("button", { name: "再設定のメールを送る" }).click(),
    ]);
    const mailOff = reset.status() === 501;
    const said = await page.getByText(mailOff ? /メールの送信は準備中/ : /お送りしました/).first().waitFor().then(() => true, () => false);
    const formLeft = await page.getByLabel("メールアドレス").count();
    check(`パスワードを忘れた方: メールは ${mailOff ? "準備中と いう" : "送れる 設定"}（${reset.status()}）・入力の 欄は きえる`, (mailOff || reset.status() === 200) && said && formLeft === 0, { status: reset.status(), said, formLeft });
    await page.screenshot({ path: path.join(OUT, "00-forgot-password.png") });
    await page.goto(`${BASE}/who`, { waitUntil: "load" }); // つぎの「おためしで あそぶ」は この 画面から

    // ヘッダー・アイコン・声（cookie つきの リクエスト）
    const req = ctx.request;
    const w = await req.get(`${BASE}/welcome`);
    const h = w.headers();
    check("ヘッダー: X-Frame-Options DENY・nosniff・HSTS・CSP frame-ancestors", h["x-frame-options"] === "DENY" && h["x-content-type-options"] === "nosniff" && !!h["strict-transport-security"] && /frame-ancestors 'none'/.test(h["content-security-policy"] ?? ""), { xfo: h["x-frame-options"], csp: h["content-security-policy"] });
    for (const p of ["/favicon.ico", "/icon.png", "/apple-icon.png"]) {
      const r = await req.get(`${BASE}${p}`);
      check(`アイコン ${p} ${r.status()}`, r.status() === 200 && /image/.test(r.headers()["content-type"] ?? ""), r.status());
    }
    // 改善ループ 25: ホーム画面の アイコン。スマホは cookie なしで とりに くる ことが ある → 合い言葉なしで よめる・画面は とまった まま
    const mf = await fetch(`${BASE}/manifest.webmanifest`);
    const mfBody = mf.ok ? ((await mf.json()) as { start_url?: string; icons?: { src: string }[] }) : null;
    const iconSt = await Promise.all([...(mfBody?.icons ?? []).map((i) => i.src), "/apple-icon.png"].map(async (p) => (await fetch(`${BASE}${p}`)).status));
    check(`ホーム画面: manifest ${mf.status}（start_url ${mfBody?.start_url}）・アイコン ${iconSt.join("/")}（合い言葉なし）`, mfBody?.start_url === "/" && iconSt.length === 4 && iconSt.every((x) => x === 200), { mf: mf.status, iconSt });
    // 改善ループ 26: 電波なしの 1まい・ない ページ
    const sw = await req.get(`${BASE}/sw.js`);
    check(`電波なしの 1まい /sw.js ${sw.status()}`, sw.status() === 200 && /javascript/.test(sw.headers()["content-type"] ?? "") && (await sw.text()).includes("でんぱが とどかないみたい"), sw.status());
    const nf = await req.get(`${BASE}/lessons/1`);
    check(`ない ページ ${nf.status()} は 日本語`, nf.status() === 404 && (await nf.text()).includes("みつからないよ"), nf.status());
    const ce = await req.post(`${BASE}/api/client-error`, { data: { kind: "error", name: "Error", message: "[final11-verify] test", path: "/map" } });
    check(`/api/client-error ${ce.status()}`, ce.status() === 204, ce.status());
    const man = await req.get(`${BASE}/tts/manifest.json`);
    let mp3Ok = false;
    let entries = 0;
    if (man.status() === 200) {
      const j = (await man.json()) as { hashes?: string[] };
      entries = j.hashes?.length ?? 0;
      const first = j.hashes?.[0];
      if (first) {
        const a = await req.get(`${BASE}/tts/audio/${first}.mp3`);
        mp3Ok = a.status() === 200 && (await a.body()).length > 1000;
      }
    }
    check(`エマ先生の 声: manifest ${man.status()}（${entries}）・mp3 が とどく`, man.status() === 200 && mp3Ok, { status: man.status(), mp3Ok });
    // 改善ループ 13: ブラウザが よむ ちいさい 目じるし（manifest と おなじ 数・6 文字ずつ）
    const idx = await req.get(`${BASE}/tts/index.txt`);
    const idxLen = idx.status() === 200 ? (await idx.text()).trim().length : 0;
    check(`エマ先生の 声: index.txt ${idx.status()}（${idxLen / 6}）`, idx.status() === 200 && idxLen % 6 === 0 && idxLen / 6 >= entries * 0.99, { status: idx.status(), idxLen, entries });

    await page.getByRole("button", { name: "おためしで あそぶ" }).click({ timeout: 60_000 });
    await page.waitForURL(/\/map$/, { timeout: 60_000 });
    await page.getByRole("list", { name: "ぼうけんマップ" }).waitFor({ timeout: 45_000 });
    check("おためしで あそぶ → マップ", (await ctx.cookies()).some((c) => c.name === "eq_trial_learner"));

    for (const p of SCREENS) {
      const before = errors.length;
      const r = await page.goto(`${BASE}${p}`, { waitUntil: "load" }).catch((e) => { errors.push(`goto ${p}: ${String(e).slice(0, 120)}`); return null; });
      await page.waitForTimeout(3500);
      const m = await page.evaluate(() => {
        const over = document.documentElement.scrollWidth - window.innerWidth;
        const broken = Array.from(document.images).filter((i) => i.complete && i.currentSrc && i.naturalWidth === 0).map((i) => i.currentSrc.slice(-60));
        const text = document.body.innerText;
        return { over, broken, crash: /エラーが おきました|Application error|問題が発生/.test(text), len: text.length };
      });
      const name = p.replace(/\//g, "_").replace(/^_/, "") || "root";
      await page.screenshot({ path: path.join(OUT, `${String(SCREENS.indexOf(p) + 1).padStart(2, "0")}-${name}.png`) });
      check(`${p}: ${r?.status() ?? "?"}・はみ出し ${m.over}px・こわれた 絵 ${m.broken.length}・エラー ${errors.length - before}`,
        !!r && r.status() < 400 && m.over <= 1 && m.broken.length === 0 && !m.crash && m.len > 20 && errors.length === before,
        { status: r?.status(), ...m, errors: errors.slice(before) });
    }
    check(`フォントは 自分の サイトから（Google Fonts への 通信 ${googleFonts}）`, googleFonts === 0, googleFonts);
    const pricing = await (await req.get(`${BASE}/pricing`)).text();
    check("/pricing は 準備中（課金 オフ）", /準備中/.test(pricing), pricing.length);
  } catch (e) {
    check("とちゅうで 失敗", false, e instanceof Error ? e.message : String(e));
  } finally {
    await browser.close();
  }

  const ok = results.filter((r) => r.ok).length;
  const ng = results.length - ok;
  const md = [
    "# FINAL 11 本番の 確認（scripts/final11-prod-verify.ts）", "",
    `- 日時: ${new Date().toISOString()}・時間 ${Math.round((Date.now() - t0) / 1000)}秒`, `- けっか: **${ok} OK / ${ng} NG**`, "",
    "| # | 確認 | けっか |", "|---|---|---|",
    ...results.map((r, i) => `| ${i + 1} | ${r.label.replace(/\|/g, "／")} | ${r.ok ? "✅" : `❌ ${(r.detail ?? "").replace(/\|/g, "／")}`} |`), "",
  ];
  writeFileSync(path.join(OUT, "verify.md"), mask(md.join("\n")));
  console.log(`CHECK-SUMMARY: ${ok} OK / ${ng} NG`);
  process.exit(ng ? 1 : 0);
}

main().catch((e) => { console.error(mask(String(e))); process.exit(1); });
