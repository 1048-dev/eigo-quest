/**
 * FINAL 2: ちがう ブラウザ（WebKit ＝ iPhone の Safari と おなじ エンジン・Firefox）で アプリが うごくかを たしかめる。
 *
 *   npx tsx scripts/cross-browser-check.ts                          # next build（すんで いること）→ 確認用 DB（5544）→ next start
 *   npx tsx scripts/cross-browser-check.ts --engines webkit,firefox # えらんだ エンジンだけ（既定 chromium,webkit,firefox）
 *   npx tsx scripts/cross-browser-check.ts --base http://localhost:3100 --db <URL>
 *   オプション: --out <file.md>（既定 docs/final/cross-browser.md）/ --screens <dir>（既定 docs/final/cross-browser）/ --timeout <秒>（既定 2400）
 *
 * エンジンごとに:
 *  - WebKit は iPhone 13 の エミュレーション（devices["iPhone 13"]）、Firefox と chromium は 390x844 の スマホの 大きさ
 *  - その ブラウザに ある もの（speechSynthesis・声の 数・SpeechRecognition・AudioContext・mp3）を しらべる
 *  - レッスン 1（にせものの 声・マイク）／レッスン 1（その ブラウザの ほんものの 声・マイク。マイクが なければ「いえたよ！」）
 *    ／まとめテスト mini-1-5（ほんもの）／まとめ /recap/1（▶ で すすむか）／マップ／ガチャ（召喚）／保護者の ページ（とうろく → 子ども追加）
 *  - どの 画面も: ページの エラー・console.error・500・横に はみでる（scrollWidth > 画面の はば）を しらべ、スクリーンショットを のこす
 * さいごに「CHECK-SUMMARY: …」の 1行。ひみつの 値は 出さない。
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { PrismaClient } from "@prisma/client";
import { devices, type Browser, type BrowserContext, type BrowserContextOptions, type Page } from "playwright";
import { chromium, firefox, webkit, LAUNCH_OPTS } from "./lib/browserLaunch";
import { FAKE_MEDIA, callLog, playLesson } from "./lib/e2eRobot";
import { lessonOracle, playTestProd } from "./lib/prodRobot";
import { clearRateLimits, installDeadline, timeoutArg } from "./lib/checkKit";
import { assertSafeDbUrl } from "./lib/checkDb";
import { argOf, ensureServer } from "./lib/checkServer";
import { ASSESSMENTS, getLesson } from "../src/lib/curriculum";
import { buildLessonFlow } from "../src/lib/curriculum/questions";

const ROOT = path.resolve(__dirname, "..");
const OUT = path.resolve(argOf("out", "docs/final/cross-browser.md")!);
const SHOTS = path.resolve(argOf("screens", "docs/final/cross-browser")!);
const TIMEOUT_SEC = timeoutArg(2400);
const ENGINES = (argOf("engines", "chromium,webkit,firefox") ?? "").split(",").map((s) => s.trim()).filter(Boolean) as EngineName[];
type EngineName = "chromium" | "webkit" | "firefox";
/** --only lesson1-native,map: えらんだ 場面だけ（レポートの その エンジンの ぶんは この 場面だけに なる） */
const ONLY = argOf("only", "") ? argOf("only", "")!.split(",").map((s) => s.trim()) : null;

/** ロボットの ときだけ: 下の メニューを おせなく する（qa-play と おなじ） */
const NAV_OFF = `(() => {
  const add = () => { if (document.getElementById("qa-nav-off")) return; const s = document.createElement("style"); s.id = "qa-nav-off";
    s.textContent = "nav.fixed.bottom-0, nav.fixed.bottom-0 * { pointer-events: none !important; }"; (document.head || document.documentElement).appendChild(s); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", add); else add();
})();`;

interface Scenario { engine: EngineName; name: string; ok: boolean; detail: string; problems: string[]; notes: string[]; shot?: string; sec: number }
const results: Scenario[] = [];
const features: Record<string, Record<string, unknown>> = {};
/** WebKit の「access control checks」（ページを うつる ときに やめた 読みこみ）の 数 */
const abortedNav = { n: 0 };
/** とちゅうで おちて たてなおした ブラウザ */
const relaunched: string[] = [];

function contextOptions(engine: EngineName): BrowserContextOptions {
  const base: BrowserContextOptions = { locale: "ja-JP", timezoneId: "Asia/Tokyo" };
  if (engine === "webkit") return { ...devices["iPhone 13"], ...base };
  if (engine === "firefox") return { ...base, viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true };
  return { ...base, viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true };
}

async function launch(engine: EngineName): Promise<Browser> {
  if (engine === "webkit") return webkit.launch();
  if (engine === "firefox") return firefox.launch({ firefoxUserPrefs: { "media.autoplay.default": 0 } });
  return chromium.launch(LAUNCH_OPTS);
}

interface Tab { ctx: BrowserContext; page: Page; errors: string[]; userId: string }
const sha = (s: string) => createHash("sha256").update(s).digest("hex");

async function openTab(browser: Browser, engine: EngineName, opts: { fake: boolean }): Promise<Omit<Tab, "userId">> {
  const ctx = await browser.newContext(contextOptions(engine));
  ctx.setDefaultTimeout(30_000);
  ctx.setDefaultNavigationTimeout(90_000);
  if (opts.fake) await ctx.addInitScript({ content: FAKE_MEDIA });
  await ctx.addInitScript({ content: NAV_OFF });
  const page = await ctx.newPage();
  const errors: string[] = [];
  const aborted = abortedNav;
  page.on("pageerror", (e) => {
    // WebKit は ページを うつる ときに とちゅうで やめた 読みこみ（fetch・RSC）を「… due to access control checks.」と 出す。
    // アプリの fetch は ぜんぶ catch して いる（src/lib/api/client.ts）ので ブラウザの おしらせ として かぞえない
    if (/due to access control checks\.?$/.test(e.message) && !/Unhandled Promise Rejection/.test(e.message)) { aborted.n++; return; }
    errors.push(`pageerror: ${e.message.slice(0, 200)}`);
  });
  page.on("console", (m) => {
    if (m.type() !== "error") return;
    const t = m.text();
    if (/^Failed to load resource|Failed to fetch RSC payload/.test(t)) return;
    errors.push(`console.error: ${t.slice(0, 200)}`);
  });
  page.on("crash", () => errors.push("ページが おちた（ブラウザの タブの crash）"));
  page.on("response", (r) => { if (r.status() >= 500) errors.push(`${r.status()} ${r.request().method()} ${new URL(r.url()).pathname}`); });
  return { ctx, page, errors };
}

async function trial(browser: Browser, engine: EngineName, base: string, db: PrismaClient, opts: { fake: boolean }): Promise<Tab> {
  const t = await openTab(browser, engine, opts);
  await db.rateLimitBucket.deleteMany({ where: { key: { startsWith: "trial-create:" } } }); // FINAL 8: おためしは 同じ IP で 1時間 30人まで
  await t.page.goto(`${base}/welcome`, { waitUntil: "domcontentloaded" });
  await t.page.getByRole("button", { name: "おためしで あそぶ" }).click({ timeout: 60_000 });
  await t.page.waitForURL(/\/map$/, { timeout: 60_000, waitUntil: "commit" });
  await t.page.waitForLoadState("networkidle", { timeout: 30_000 }).catch(() => undefined);
  let userId = "";
  for (let i = 0; i < 40 && !userId; i++) {
    const c = (await t.ctx.cookies()).find((x) => x.name === "eq_trial_learner");
    if (c) userId = (await db.user.findFirst({ where: { trialTokenHash: sha(c.value) }, select: { id: true } }))?.id ?? "";
    if (!userId) await t.page.waitForTimeout(250);
  }
  if (!userId) throw new Error("おためし学習者が DB に できない");
  return { ...t, userId };
}

async function seedProgress(db: PrismaClient, userId: string, lessonsBefore: number) {
  const at = new Date(Date.now() - 36 * 3600_000);
  const day = at.toLocaleDateString("sv-SE", { timeZone: "Asia/Tokyo" });
  if (lessonsBefore > 0) {
    await db.lessonProgress.createMany({
      data: Array.from({ length: lessonsBefore }, (_, i) => ({ userId, lessonNo: i + 1, status: "COMPLETED" as const, completedAt: at, completedOn: day, quizScore: 1, speedListeningBest: 1 })),
      skipDuplicates: true,
    });
  }
  const gates = ASSESSMENTS.filter((a) => (a.kind === "MINI" || a.kind === "BOSS") && a.rangeEnd <= lessonsBefore);
  if (gates.length) await db.testAttempt.createMany({ data: gates.map((a) => ({ userId, assessmentId: a.id, source: "NORMAL" as const, score: 1, passed: true, isFirstAttempt: true, takenOn: day, createdAt: at })) });
}

/** 横に はみでて いるか（ページ全体 と はみでた 要素 3 つまで） */
async function overflow(page: Page): Promise<string | null> {
  return page.evaluate(() => {
    const w = window.innerWidth;
    const sw = document.documentElement.scrollWidth;
    if (sw <= w + 1) return null;
    const bad: string[] = [];
    for (const el of Array.from(document.querySelectorAll("body *"))) {
      const r = el.getBoundingClientRect();
      if (r.width > 0 && r.right > w + 1 && getComputedStyle(el).position !== "fixed") {
        const cls = (el.getAttribute("class") ?? "").split(/\s+/).slice(0, 3).join(".");
        bad.push(`${el.tagName.toLowerCase()}${cls ? "." + cls : ""}（右 ${Math.round(r.right)}px）`);
        if (bad.length >= 3) break;
      }
    }
    return `横に はみでる: ページ ${sw}px > 画面 ${w}px ${bad.join("・")}`;
  });
}

/**
 * iPhone の Safari は 文字が 16px より 小さい 入力欄を タップすると 画面を かってに ズームする（もどらない）。
 * 見えて いる input・textarea・select の 文字の 大きさを しらべる
 */
async function smallInputs(page: Page): Promise<string[]> {
  return page.evaluate(() => Array.from(document.querySelectorAll("input, textarea, select"))
    .filter((el) => {
      const t = (el as HTMLInputElement).type;
      if (["hidden", "checkbox", "radio", "range", "submit", "button", "color", "file"].includes(t)) return false;
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0 && parseFloat(getComputedStyle(el).fontSize) < 16;
    })
    .map((el) => `${el.getAttribute("aria-label") || (el as HTMLInputElement).name || el.id || el.tagName.toLowerCase()}（${getComputedStyle(el).fontSize}）`));
}

async function shot(page: Page, engine: EngineName, name: string): Promise<string> {
  mkdirSync(SHOTS, { recursive: true });
  const file = path.join(SHOTS, `${engine}-${name}.png`);
  await page.screenshot({ path: file, timeout: 20_000 }).catch(() => undefined);
  return path.relative(ROOT, file).replace(/\\/g, "/");
}

async function scenario(engine: EngineName, name: string, fn: (s: Scenario) => Promise<Tab | null>) {
  const t0 = Date.now();
  const s: Scenario = { engine, name, ok: false, detail: "", problems: [], notes: [], sec: 0 };
  let tab: Tab | null = null;
  console.log(`  … ${engine} ${name}`);
  try {
    tab = await fn(s);
    if (tab) {
      const of = await overflow(tab.page).catch(() => null);
      if (of) s.problems.push(of);
      s.shot = await shot(tab.page, engine, name);
    }
  } catch (e) {
    s.problems.push(`とちゅうで 止まった: ${callLog(e)}`);
    const t = (e as { tab?: Tab }).tab;
    if (t) tab = t;
  }
  if (tab) {
    if (!s.shot) s.shot = await shot(tab.page, engine, name);
    s.problems.push(...[...new Set(tab.errors)].slice(0, 4));
    await tab.ctx.close().catch(() => undefined);
  }
  s.ok = s.problems.length === 0;
  s.sec = Math.round((Date.now() - t0) / 1000);
  results.push(s);
  console.log(`  ${s.ok ? "✓" : "✖"} ${engine} ${name}（${s.sec}秒）${s.detail ? ` ${s.detail}` : ""}${s.problems.length ? `\n      ${s.problems.join("\n      ")}` : ""}`);
}

/** エラーを なげる まえに tab を くっつける（scenario が スクリーンショットと エラーを のこせる ように） */
async function withTab<T>(tab: Tab, fn: () => Promise<T>): Promise<T> {
  try { return await fn(); } catch (e) { throw Object.assign(e instanceof Error ? e : new Error(String(e)), { tab }); }
}

async function probe(page: Page): Promise<Record<string, unknown>> {
  return page.evaluate(async () => {
    const w = window as unknown as Record<string, unknown>;
    const synth = "speechSynthesis" in window ? window.speechSynthesis : null;
    let voices = synth ? synth.getVoices().length : 0;
    if (synth && voices === 0) { await new Promise((r) => setTimeout(r, 1200)); voices = synth.getVoices().length; }
    const a = document.createElement("audio");
    return {
      userAgent: navigator.userAgent.slice(0, 140),
      speechSynthesis: !!synth,
      voices,
      SpeechRecognition: !!(w.SpeechRecognition || w.webkitSpeechRecognition),
      AudioContext: !!(w.AudioContext || w.webkitAudioContext),
      mp3: a.canPlayType("audio/mpeg") || "no",
      mediaDevices: !!navigator.mediaDevices?.getUserMedia,
      touch: navigator.maxTouchPoints,
      viewport: `${window.innerWidth}x${window.innerHeight}@${window.devicePixelRatio}`,
    };
  });
}

async function runEngine(engine: EngineName, base: string, db: PrismaClient) {
  let browser: Browser;
  try {
    browser = await launch(engine);
  } catch (e) {
    results.push({ engine, name: "ブラウザを ひらく", ok: false, detail: "", problems: [`ひらけない: ${callLog(e)}`], notes: [], sec: 0 });
    return;
  }
  try {
    // その ブラウザに ある もの
    {
      const t = await openTab(browser, engine, { fake: false });
      await t.page.goto(`${base}/welcome`, { waitUntil: "domcontentloaded" });
      features[engine] = await probe(t.page).catch((e) => ({ error: String(e) }));
      console.log(`  ${engine}: ${JSON.stringify(features[engine])}`);
      await t.ctx.close();
    }
    const kinds1 = buildLessonFlow(getLesson(1)!).map((s) => s.kind);
    // PC の メモリが たりない ときに ブラウザが おちる ことが ある → つぎの 場面の まえに たてなおす（その ことは 表に のこす）
    const run = async (name: string, fn: (s: Scenario) => Promise<Tab | null>) => {
      if (ONLY && !ONLY.includes(name)) return;
      if (!browser.isConnected()) {
        console.log(`  ⚠ ${engine} が おちて いたので たてなおす`);
        relaunched.push(`${engine}（${name} の まえ）`);
        browser = await launch(engine);
      }
      await scenario(engine, name, fn);
    };

    await run("lesson1-robot", async (s) => {
      const tab = await trial(browser, engine, base, db, { fake: true });
      return withTab(tab, async () => {
        await tab.page.goto(`${base}/lesson/1`, { waitUntil: "domcontentloaded" });
        const r = await playLesson(tab.page, 1, kinds1, lessonOracle(1));
        if (r.resultTitle !== "Lesson 1 クリア！") s.problems.push(`クリア画面が「${r.resultTitle}」`);
        wrongAnswers(s, r.quizFlashes);
        if (r.conversationTurns < 1) s.problems.push("かいわが 0 ターン");
        s.detail = [`⭕${r.quizFlashes.ok}${r.quizFlashes.late ? ` ⏱${r.quizFlashes.late}` : ""}`, ...r.steps.map((x) => `${x.kind}:${x.detail}`)].join(" / ");
        s.notes.push(...r.notes);
        return tab;
      });
    });

    await run("lesson1-native", async (s) => {
      const tab = await trial(browser, engine, base, db, { fake: false });
      return withTab(tab, async () => {
        await tab.page.goto(`${base}/lesson/1`, { waitUntil: "domcontentloaded" });
        // 先生の 授業: スキップ しないで、ほんものの 声で 1 つめの パートが おわるか（声が とまって すすまない ことが ないか）
        await tab.page.getByTestId("teacher-start").click({ timeout: 45_000 });
        const t0 = Date.now();
        const moved = await tab.page.waitForFunction(() => {
          const el = [...document.querySelectorAll('[data-testid="virtual-classroom"] p')].find((p) => /^\d+ \/ \d+　/.test(p.textContent ?? ""));
          const nx = document.querySelector('[data-testid="teacher-next"]')?.textContent ?? "";
          return /れんしゅう/.test(nx) || (!!el && !el.textContent!.startsWith("1 /"));
        }, undefined, { timeout: 60_000 }).then(() => true).catch(() => false);
        s.notes.push(moved ? `先生の 1 つめの パートが じぶんで おわった（${Math.round((Date.now() - t0) / 1000)}秒）` : "先生の 1 つめの パートが 60 秒 すすまない");
        if (!moved) s.problems.push("先生の 授業が ほんものの 声で すすまない（60 秒）");
        // あとは ふつうに（先生の 授業は もう はじまって いるので teacher-start は おさない）
        const kinds = kinds1[0] === "teacher_video" ? kinds1.slice(1) : kinds1;
        if (kinds1[0] === "teacher_video") await finishTeacher(tab.page);
        const r = await playLesson(tab.page, 1, kinds, lessonOracle(1), { native: true });
        if (r.resultTitle !== "Lesson 1 クリア！") s.problems.push(`クリア画面が「${r.resultTitle}」`);
        wrongAnswers(s, r.quizFlashes);
        if (r.conversationTurns < 1) s.problems.push("かいわが 0 ターン");
        s.detail = [`⭕${r.quizFlashes.ok}${r.quizFlashes.late ? ` ⏱${r.quizFlashes.late}` : ""}`, ...r.steps.map((x) => `${x.kind}:${x.detail}`)].join(" / ");
        s.notes.push(...r.notes);
        return tab;
      });
    });

    await run("test-mini-1-5", async (s) => {
      const tab = await trial(browser, engine, base, db, { fake: false });
      return withTab(tab, async () => {
        await seedProgress(db, tab.userId, 5);
        await db.testAttempt.deleteMany({ where: { userId: tab.userId, assessmentId: "mini-1-5" } });
        const r = await playTestProd(tab.page, () => tab.page.goto(`${base}/test/mini-1-5`, { waitUntil: "domcontentloaded" }));
        if (r.title !== "ごうかく！") s.problems.push(`合格に ならない（${r.rate}）`);
        if (r.offline) s.problems.push("サーバーで なく オフラインの 出題");
        s.detail = `${r.title} ${r.rate}・${Object.entries(r.types).map(([k, v]) => `${k} ${v}`).join("・")}${r.unlock ? `・${r.unlock}` : ""}`;
        return tab;
      });
    });

    await run("recap-1", async (s) => {
      const tab = await trial(browser, engine, base, db, { fake: false });
      return withTab(tab, async () => {
        await seedProgress(db, tab.userId, 30);
        await tab.page.goto(`${base}/recap/1`, { waitUntil: "domcontentloaded" });
        const bar = tab.page.getByRole("progressbar", { name: "さいせいの すすみぐあい" });
        await bar.waitFor({ timeout: 45_000 });
        // じどうで はじまる（0.7 秒あと）。はじまって いなければ ▶ を おす（はじまる ときと かさなって「とめる」を おさない ように まつ）
        await tab.page.waitForTimeout(2500);
        const play = tab.page.getByRole("button", { name: "さいせい" });
        if (await play.isVisible().catch(() => false)) {
          s.notes.push("じどうで はじまらず ▶ を おした");
          await play.click();
          // 改善ループ 1: PC が 重いと、おす しゅんかんに じどうで はじまり、おなじ ボタンの「とめる」を おして しまう → とまって いたら 1回だけ もういちど
          // （そのあと 12 秒で すすむ ことは いままでどおり たしかめる）
          await tab.page.waitForTimeout(1500);
          if (await play.isVisible().catch(() => false)) { s.notes.push("はじまる ときと かさなって とまった → もういちど ▶"); await play.click(); }
        }
        const v0 = Number((await bar.getAttribute("aria-valuenow")) ?? 0);
        await tab.page.waitForTimeout(12_000);
        const v1 = Number((await bar.getAttribute("aria-valuenow")) ?? 0);
        s.detail = `さいせい ${v0}% → 12 秒で ${v1}%`;
        if (v1 <= v0) s.problems.push(`▶ で すすまない（${v0}% → ${v1}%）`);
        return tab;
      });
    });

    await run("map", async (s) => {
      const tab = await trial(browser, engine, base, db, { fake: false });
      return withTab(tab, async () => {
        await seedProgress(db, tab.userId, 12);
        await tab.page.goto(`${base}/map`, { waitUntil: "domcontentloaded" });
        await tab.page.waitForLoadState("networkidle", { timeout: 30_000 }).catch(() => undefined);
        const map = tab.page.getByRole("list", { name: "ぼうけんマップ" });
        await map.waitFor({ timeout: 45_000 });
        const labels = await map.getByRole("listitem").evaluateAll((els) => els.map((e) => e.getAttribute("data-stage") ?? ""));
        const cleared = labels.filter((l) => /^レッスン\d+ CLEARED/.test(l)).length;
        s.detail = `ステージ ${labels.length}・クリアずみ レッスン ${cleared}`;
        if (labels.length < 5) s.problems.push(`マップの ステージが すくない（${labels.length}）`);
        if (cleared < 12) s.problems.push(`クリアずみ レッスンが 12 より すくない（${cleared}）`);
        // つぎの レッスン（L13・ひらいて いる）を タップ → レッスンの 画面へ
        const l13 = labels.find((l) => /^レッスン13 /.test(l)) ?? "";
        s.detail += `・${l13 || "レッスン13 なし"}`;
        if (/AVAILABLE/.test(l13)) {
          const node = map.locator(`[data-stage="${l13}"]`);
          await node.scrollIntoViewIfNeeded();
          await tab.page.screenshot({ path: path.join(SHOTS, `${engine}-map-l13.png`) }).catch(() => undefined);
          // SVG の ステージは うごく かざり（ビリモ）が かさなる ことが ある → 10 秒 おせなければ その 場所を タップ
          await node.click({ timeout: 10_000 }).catch(async () => { s.notes.push("ステージを force で タップ"); await node.click({ force: true }); });
          const went = await tab.page.waitForURL(/\/lesson\/13$/, { timeout: 20_000 }).then(() => true).catch(() => false);
          s.detail += went ? " → タップで /lesson/13" : "";
          if (!went) s.problems.push("L13 を タップしても レッスンに いかない");
        } else s.problems.push(`L13 が ひらいて いない（${l13}）`);
        return tab;
      });
    });

    await run("gacha", async (s) => {
      const tab = await trial(browser, engine, base, db, { fake: false });
      return withTab(tab, async () => {
        await seedProgress(db, tab.userId, 5);
        await db.user.update({ where: { id: tab.userId }, data: { coins: 2000 } });
        await tab.page.goto(`${base}/gacha`, { waitUntil: "domcontentloaded" });
        const roll = tab.page.locator("button.btn-coin").first();
        await roll.waitFor({ timeout: 45_000 });
        await tab.page.waitForFunction(() => !(document.querySelector("button.btn-coin") as HTMLButtonElement | null)?.disabled, undefined, { timeout: 30_000 });
        const before = (await db.user.findUniqueOrThrow({ where: { id: tab.userId }, select: { coins: true } })).coins;
        await roll.click();
        await tab.page.waitForTimeout(5000);
        const after = (await db.user.findUniqueOrThrow({ where: { id: tab.userId }, select: { coins: true } })).coins;
        s.detail = `コイン ${before} → ${after}`;
        if (after >= before) s.problems.push("召喚しても コインが へらない（召喚できて いない）");
        return tab;
      });
    });

    await run("parent", async (s) => {
      const t = await openTab(browser, engine, { fake: false });
      const tab: Tab = { ...t, userId: "" };
      return withTab(tab, async () => {
        const email = `xb-${engine}-${Date.now()}@example.com`;
        const pw = "xb-pass-9876";
        const small: string[] = [];
        for (const u of ["/login", "/register"]) {
          await tab.page.goto(`${base}${u}`, { waitUntil: "networkidle" });
          small.push(...(await smallInputs(tab.page)).map((x) => `${u} ${x}`));
        }
        await tab.page.getByLabel("メールアドレス").fill(email);
        await tab.page.getByLabel("パスワード", { exact: true }).fill(pw);
        await tab.page.getByLabel("パスワード（確認）", { exact: true }).fill(pw);
        await tab.page.getByLabel("暗証番号", { exact: true }).fill("2580");
        await tab.page.getByLabel("暗証番号（確認）", { exact: true }).fill("2580");
        // とうろくの API の こたえ（おそい・エラーの ときに わけを のこす）
        const t0 = Date.now();
        const reg = tab.page.waitForResponse((r) => /\/api\/auth\/register/.test(r.url()) && r.request().method() === "POST", { timeout: 60_000 })
          .then((r) => `${r.status()}（${Math.round((Date.now() - t0) / 1000)}秒）`).catch(() => "こたえ なし");
        await tab.page.locator('form button[type="submit"]').click();
        const went = await tab.page.waitForURL(/\/parent/, { timeout: 60_000, waitUntil: "commit" }).then(() => true).catch(() => false);
        s.notes.push(`とうろく API ${await reg}`);
        if (!went) {
          const alert = ((await tab.page.locator('[role="alert"], .text-\\[var\\(--ng\\)\\]').allTextContents().catch(() => [])) ?? []).join(" / ").slice(0, 200);
          await tab.page.screenshot({ path: path.join(SHOTS, `${engine}-parent-fail-full.png`), fullPage: true }).catch(() => undefined);
          throw new Error(`とうろく → /parent に いかない（${alert || "メッセージ なし"}）`);
        }
        const form = tab.page.getByRole("form", { name: "お子さまを追加" });
        const add = tab.page.getByRole("button", { name: "＋ お子さまを追加" });
        await form.or(add).first().waitFor();
        if ((await form.count()) === 0) await add.click();
        await form.getByLabel("ニックネーム").fill("そら");
        await form.getByRole("radio", { name: "1年", exact: true }).check({ force: true }); // loop153: 学年は えらぶ まで 未選択
        await form.getByRole("button", { name: "追加する" }).click();
        await tab.page.getByRole("heading", { name: /そら/ }).first().waitFor();
        await tab.page.waitForLoadState("networkidle", { timeout: 20_000 }).catch(() => undefined);
        small.push(...(await smallInputs(tab.page)).map((x) => `/parent ${x}`));
        s.detail = "とうろく → 子ども追加 OK";
        if (small.length) s.problems.push(`文字が 16px より 小さい 入力欄（iPhone で ズームする）: ${small.slice(0, 6).join("・")}${small.length > 6 ? ` ほか ${small.length - 6}` : ""}`);
        return tab;
      });
    });
  } finally {
    await browser.close().catch(() => undefined);
  }
}

/**
 * 「正しく こたえたのに ❌」。反射クイズ（4 秒）で ロボットが 3.5 秒 いじょう かかって おした ものは、PC が 重くて
 * アプリの 時間切れと かさなった（ロボットが おそい）と みて 問題に しない（メモの ほうに のこす）
 */
function wrongAnswers(s: Scenario, f: { ng: number; wrong: string[] }) {
  if (!f.ng) return;
  const slow = (w: string) => Number(/（(\d+)ms）/.exec(w)?.[1] ?? 0) >= 3500;
  const real = f.wrong.filter((w) => !w.startsWith("ロボットが おそかった") && !slow(w));
  const late = f.wrong.filter((w) => !w.startsWith("ロボットが おそかった") && slow(w));
  if (late.length) s.notes.push(`3.5 秒 いじょう かかって ❌（PC が 重い・ロボットが おそい）${late.length}: ${late.slice(0, 2).join(" / ")}`);
  if (real.length) s.problems.push(`正しく こたえたのに ❌ ${real.length}: ${real.slice(0, 2).join(" / ")}`);
}

/** 先生の 授業の のこりを スキップで おえて「れんしゅう」へ（playLesson の teacher_video と おなじ） */
async function finishTeacher(page: Page) {
  const next = page.getByTestId("teacher-next");
  for (let i = 0; i < 80; i++) {
    if (/れんしゅう/.test((await next.textContent()) ?? "")) break;
    await page.getByTestId("teacher-skip").click();
    await page.waitForTimeout(150);
  }
  if (!/れんしゅう/.test((await next.textContent()) ?? "")) throw new Error("先生の 授業が おわらない");
  await next.click();
}

const cell = (s: string) => s.replace(/\|/g, "／").replace(/\r?\n/g, " ");

const STATE_DIR = path.join(ROOT, ".tmp", "cross-browser");
interface EngineState { at: string; features: Record<string, unknown>; results: Scenario[]; aborted: number; relaunched: string[] }
function loadStates(): Record<string, EngineState> {
  const out: Record<string, EngineState> = {};
  for (const e of ["chromium", "webkit", "firefox"]) {
    try { out[e] = JSON.parse(readFileSync(path.join(STATE_DIR, `${e}.json`), "utf8")) as EngineState; } catch { /* まだ ない */ }
  }
  return out;
}

function render(base: string, states: Record<string, EngineState>): string {
  const all = Object.values(states).flatMap((s) => s.results);
  const aborted = Object.values(states).reduce((n, s) => n + s.aborted, 0);
  const re = Object.values(states).flatMap((s) => s.relaunched);
  const lines = [
    "# ちがう ブラウザでの 確認（FINAL 2）",
    "",
    `- 日時: ${Object.entries(states).map(([e, s]) => `${e} ${s.at}`).join("・")}・サーバー: ${base}・\`npx tsx scripts/cross-browser-check.ts --engines <chromium,webkit,firefox>\``,
    `- けっか: ${all.length} 場面・✅ ${all.filter((r) => r.ok).length}・❌ ${all.filter((r) => !r.ok).length}`,
    "- WebKit は iPhone 13 の エミュレーション（iOS Safari と おなじ エンジン）、Firefox・chromium は 390x844。",
    "- robot ＝ にせものの 声・マイク（FAKE_MEDIA）、native ＝ その ブラウザの ほんものの 声・マイク（ヘッドレスなので 音は 出ない・マイクは きこえない）。",
    "",
    "## ブラウザに ある もの",
    "",
    "| エンジン | speechSynthesis | 声 | SpeechRecognition | AudioContext | mp3 | 画面 |",
    "|---|---|---|---|---|---|---|",
    ...Object.entries(states).map(([e, { features: f }]) => `| ${e} | ${f.speechSynthesis ? "あり" : "なし"} | ${f.voices ?? "?"} | ${f.SpeechRecognition ? "あり" : "なし"} | ${f.AudioContext ? "あり" : "なし"} | ${f.mp3 ?? "?"} | ${f.viewport ?? ""} |`),
    "",
    "- Windows の Playwright WebKit には speechSynthesis・AudioContext・マイクが ない（ほんものの iPhone の Safari には speechSynthesis と webkitSpeechRecognition が ある）。",
    "  なので WebKit の native は「声も マイクも ない 端末」の 確認に なる（エマ先生の 声は mp3 の <audio>）。",
    `- とちゅうで おちて たてなおした ブラウザ: ${re.length ? re.join("・") : "なし"}`,
    `- WebKit が ページを うつる ときに 出す「… due to access control checks.」（とちゅうで やめた 読みこみ）は エラーに かぞえない: ${aborted} 回`,
    "",
    "## けっか",
    "",
    "| エンジン | 場面 | けっか | 秒 | くわしく | 問題 |",
    "|---|---|---|---|---|---|",
    ...all.map((r) => `| ${r.engine} | ${r.name} | ${r.ok ? "✅" : "❌"} | ${r.sec} | ${cell([r.detail, ...r.notes].filter(Boolean).join(" / "))}${r.shot ? ` [📷](${path.relative(path.dirname(OUT), path.join(ROOT, r.shot)).replace(/\\/g, "/")})` : ""} | ${cell(r.problems.join(" / "))} |`),
    "",
  ];
  return lines.join("\n");
}

async function main() {
  let stopRef: (() => Promise<void>) | null = null;
  installDeadline(TIMEOUT_SEC, () => { void stopRef?.(); });
  // WebKit は http の localhost に Secure の cookie を おくらない → この 確認の サーバーだけ Secure を はずす（src/lib/cookieSecure.ts）
  process.env.EQ_INSECURE_COOKIES = "1";
  const srv = await ensureServer(3640, "cross-browser");
  stopRef = srv.stop;
  let code = 1;
  let db: PrismaClient | null = null;
  try {
    if (!srv.db) throw new Error("DB が ない（--db を わたすか、--base なしで うごかす）");
    assertSafeDbUrl(srv.db);
    db = new PrismaClient({ datasources: { db: { url: srv.db } } });
    await clearRateLimits(db);
    console.log(`cross-browser: ${srv.base}・${ENGINES.join(",")}`);
    mkdirSync(STATE_DIR, { recursive: true });
    for (const e of ENGINES) {
      console.log(`━━ ${e} ━━`);
      await clearRateLimits(db);
      const from = results.length;
      const ab0 = abortedNav.n;
      const re0 = relaunched.length;
      await runEngine(e, srv.base, db);
      // エンジンごとに のこす（PC が 重いので エンジンを 1 つずつ うごかしても レポートは 3 つ まとめて 書く）
      let mine = results.slice(from);
      // --only の ときは まえの けっかの おなじ 場面だけ いれかえる
      if (ONLY) {
        const prev = loadStates()[e]?.results ?? [];
        mine = [...prev.map((p) => mine.find((m) => m.name === p.name) ?? p), ...mine.filter((m) => !prev.some((p) => p.name === m.name))];
      }
      const st: EngineState = { at: new Date().toISOString(), features: features[e] ?? {}, results: mine, aborted: abortedNav.n - ab0, relaunched: relaunched.slice(re0) };
      writeFileSync(path.join(STATE_DIR, `${e}.json`), JSON.stringify(st, null, 2));
    }
    mkdirSync(path.dirname(OUT), { recursive: true });
    writeFileSync(OUT, render(srv.base, loadStates()));
    const bad = results.filter((r) => !r.ok);
    console.log(`→ ${path.relative(ROOT, OUT)}`);
    console.log(`CHECK-SUMMARY: ${results.length} scenarios・fail ${bad.length}（${ENGINES.join(",")}）`);
    code = bad.length ? 1 : 0;
  } finally {
    await db?.$disconnect().catch(() => undefined);
    await srv.stop();
  }
  process.exit(code);
}

if (process.argv[1] && /cross-browser-check\.ts$/.test(process.argv[1])) {
  main().catch((e) => {
    console.error("✖", e instanceof Error ? e.message : e);
    process.exit(1);
  });
}
