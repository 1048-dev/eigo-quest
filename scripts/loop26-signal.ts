/**
 * 改善ループ 26: 「はじめる ときに 電波が わるい」「あそんで いる あいだに アプリが あたらしく なった」家族で、とまらないか・きろくが のこるか。
 *
 *   npx next build && npx tsx scripts/loop26-signal.ts [--only lessonSaved,deploy,...]
 *   npx tsx scripts/loop26-signal.ts --base http://localhost:3460 --db <5544 の URL>
 *
 *  lessonSaved  レッスンを ひらく ときだけ 電波なし → さいごは つながる → きろくが 入り、「のこらないよ」と いわない
 *  lessonRetry  さいごも 電波なし → ログインした 子は「もういちど おくる」→ つながったら きろくが 入る
 *  mapAway・whoAway・pagesAway  ログインした 子の マップ・だれが あそぶ？・ほかの 画面が とどかない → きろくが きえた ように 見せない
 *  testBlip     テストを ひらく ときに 1回 きれた → やりなおして サーバーの 問題で はじまる
 *  testAsk      ずっと 電波なし → ログインした 子には だまって「きろくの のこらない」テストを はじめない
 *  testSaved    サーバーの DB が いっしゅん とまって いた テスト → さいごは つながる →「のこらないよ」と いわない
 *  classroom    せんせいの じゅぎょうの スクリプトが 1回 とどかない → 自分で やりなおす
 *  deploy       あたらしい デプロイで 古い スクリプトが 404 → 画面を 読みなおして つづく（マップ → クエスト・レッスンの 中）
 *  data         としょかんの おはなし・うた・ちからだめしの データが とどかない →「よみこみちゅう」の ままに しない・ボタンで もどる
 *  notFound     ない ページ → 日本語・マップへ もどれる
 *  homeOffline  ホーム画面の アイコンから 電波なしで ひらいた → ブラウザの エラー画面に しない・もどったら ひらく
 */
import { mkdirSync } from "node:fs";
import path from "node:path";
import { PrismaClient } from "@prisma/client";
import type { BrowserContext, Page } from "playwright";
import { chromium, LAUNCH_OPTS } from "./lib/browserLaunch";
import { hashSecret } from "@/lib/auth/password";
import { ASSESSMENTS, getLesson } from "@/lib/curriculum";
import { buildLessonFlow } from "@/lib/curriculum/questions";
import { FAKE_MEDIA, callLog, waitArmed } from "./lib/e2eRobot";
import { CHOICE_BUTTONS, QUESTION_CARD } from "./lib/prodRobot";
import { argOf, ensureServer } from "./lib/checkServer";

const OUT = path.resolve(argOf("out", ".tmp/loop26/signal")!);
const ONLY = argOf("only")?.split(",");
const results: { name: string; ok: boolean }[] = [];
const check = (name: string, ok: boolean, detail: unknown = "") => { results.push({ name, ok }); console.log(`${ok ? "✔" : "✖"} ${name}${detail === "" ? "" : `: ${String(detail)}`}`); };
const day = (off: number) => new Date(Date.now() + off * 86_400_000).toLocaleDateString("sv-SE", { timeZone: "Asia/Tokyo" });
const NOT_SAVED = "のこらないよ";

async function main() {
  mkdirSync(OUT, { recursive: true });
  const server = await ensureServer(3765, "loop26");
  const db = new PrismaClient({ datasources: { db: { url: server.db! } } });
  const browser = await chromium.launch(LAUNCH_OPTS);
  let seq = 0;

  const post = (page: Page, url: string, body: unknown) => page.evaluate(async ([u, b]) => (await fetch(u as string, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(b) })).status, [url, body] as const);
  const phone = (sw: "block" | "allow" = "block") => browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: "ja-JP", timezoneId: "Asia/Tokyo", serviceWorkers: sw });

  /** ログインした 1年の 子（cleared まで クリア・まとめ／ボスは passedTo まで 合格） */
  const child = async (cleared: number, passedTo = cleared) => {
    const email = `loop26-${Date.now()}-${seq++}@example.com`;
    const password = "loop26-pass-1234";
    const [passwordHash, pinHash] = await Promise.all([hashSecret(password), hashSecret("2468")]);
    const parent = await db.parent.create({ data: { email, passwordHash, pinHash, settings: {} } });
    const u = await db.user.create({ data: { parentId: parent.id, nickname: "ハナ", schoolGrade: 1, friendCode: `L26${seq++}-${Date.now() % 1_000_000}`, streakDays: 3, longestStreak: 3, lastStudyDate: day(0) } });
    const at = new Date(Date.now() - 36 * 3600_000);
    await db.lessonProgress.createMany({ data: Array.from({ length: cleared }, (_, i) => ({ userId: u.id, lessonNo: i + 1, status: "COMPLETED" as const, completedAt: at, completedOn: day(-2), quizScore: 1, speedListeningBest: 1 })) });
    await db.testAttempt.createMany({ data: ASSESSMENTS.filter((a) => (a.kind === "MINI" || a.kind === "BOSS") && a.rangeEnd <= passedTo)
      .map((a) => ({ userId: u.id, assessmentId: a.id, source: "NORMAL" as const, score: 1, passed: true, isFirstAttempt: true, takenOn: day(-2), createdAt: at })) });
    const ctx = await phone();
    ctx.setDefaultTimeout(30_000);
    await ctx.addInitScript({ content: FAKE_MEDIA });
    const page = await ctx.newPage();
    await page.goto(`${server.base}/welcome`, { waitUntil: "load" });
    const login = await post(page, "/api/auth/login", { email, password });
    if (login !== 200) throw new Error(`login ${login}`);
    await post(page, `/api/children/${u.id}/select`, {});
    return { ctx, page, id: u.id };
  };

  /** 電波の スイッチ: off の あいだ glob の リクエストは とどかない */
  const signal = async (ctx: BrowserContext, glob: string | RegExp) => {
    const s = { off: true, cut: 0, limit: Infinity };
    await ctx.route(glob, async (r) => { if (s.off && s.cut < s.limit) { s.cut++; await r.abort("internetdisconnected"); } else await r.continue(); });
    return s;
  };

  /** レッスン n を「電波なし」で ひらき、さいごの「かいわ」まで すすんで いた ことに する */
  const offlineLesson = async (page: Page, n: number) => {
    const kinds = buildLessonFlow(getLesson(n)!).map((s) => s.kind);
    await page.goto(`${server.base}/map`, { waitUntil: "load" });
    const v = { ref: "local", lessonNo: n, kinds: kinds.join(), step: kinds.indexOf("conversation"), logs: [], quizScore: 1, speedBest: 1 };
    await page.evaluate(([x]) => localStorage.setItem("eq-lesson-resume-v1", JSON.stringify({ ...(x as object), at: Date.now() })), [v]);
    await page.goto(`${server.base}/lesson/${n}`, { waitUntil: "load" });
    await page.getByTestId("lesson-resume-go").click({ timeout: 60_000 });
    await page.getByRole("button", { name: "きょうは とばす" }).waitFor();
  };
  const clearedInDb = async (id: string, n: number) => (await db.lessonProgress.findUnique({ where: { userId_lessonNo: { userId: id, lessonNo: n } } }))?.status === "COMPLETED";
  const bodyText = (page: Page) => page.evaluate(() => document.body.innerText);

  const run = async (name: string, fn: () => Promise<void>) => {
    if (ONLY && !ONLY.includes(name)) return;
    console.log(`▶ ${name}`);
    await fn().catch((e) => check(name, false, `とちゅうで 止まった: ${callLog(e)}`));
  };

  try {
    await run("lessonSaved", async () => {
      const c = await child(6);
      const s = await signal(c.ctx, "**/api/lessons/7");
      await offlineLesson(c.page, 7);
      s.off = false;
      await c.page.getByRole("button", { name: "きょうは とばす" }).click();
      await c.page.getByRole("heading", { name: "Lesson 7 クリア！" }).waitFor({ timeout: 45_000 });
      const text = await bodyText(c.page);
      check("lessonSaved: きろくが 入る", await clearedInDb(c.id, 7));
      check("lessonSaved: 「のこらないよ」と いわない", !text.includes(NOT_SAVED));
      await c.page.screenshot({ path: path.join(OUT, "lesson-saved.png") });
      await c.ctx.close();
    });

    await run("lessonRetry", async () => {
      const c = await child(6);
      const s = await signal(c.ctx, "**/api/lessons/7**");
      const s2 = await signal(c.ctx, "**/api/lessons/7/complete");
      await offlineLesson(c.page, 7);
      await c.page.getByRole("button", { name: "きょうは とばす" }).click();
      const retry = c.page.getByRole("button", { name: "もういちど おくる" });
      const asked = await retry.waitFor({ timeout: 45_000 }).then(() => true, () => false);
      check("lessonRetry: 「もういちど おくる」が 出る", asked, asked ? "" : (await bodyText(c.page)).slice(0, 80).replace(/\n/g, " "));
      s.off = false; s2.off = false;
      if (asked) { await retry.click(); await c.page.getByRole("heading", { name: "Lesson 7 クリア！" }).waitFor({ timeout: 45_000 }); }
      check("lessonRetry: つながったら きろくが 入る", await clearedInDb(c.id, 7));
      if (asked) check("lessonRetry: 「のこらないよ」と いわない", !(await bodyText(c.page)).includes(NOT_SAVED));
      await c.ctx.close();
    });

    await run("mapAway", async () => {
      const c = await child(6);
      const s = await signal(c.ctx, "**/api/map");
      await c.page.goto(`${server.base}/map`, { waitUntil: "load" });
      await Promise.race([c.page.getByTestId("map-away").waitFor({ timeout: 45_000 }), c.page.getByText("きょうの クエスト").waitFor({ timeout: 45_000 })]);
      const text = await bodyText(c.page);
      check("mapAway: Lesson 1 から の マップを 見せない", !/Lesson 1 を/.test(text) && /きろくは ちゃんと のこって/.test(text), (text.match(/Lesson \d+ を [^\n]*/) ?? [""])[0]);
      await c.page.screenshot({ path: path.join(OUT, "map-away.png") });
      s.off = false;
      const b = c.page.getByTestId("map-away").getByRole("button", { name: "もういちど" });
      if (await b.count()) await b.click(); else await c.page.reload();
      await c.page.getByText(/Lesson (7|6) (を|の)/).first().waitFor();
      check("mapAway: もどったら いつもの マップ", true);
      await c.ctx.close();
    });

    await run("whoAway", async () => {
      const c = await child(6);
      const s = await signal(c.ctx, "**/api/auth/me");
      await c.page.goto(`${server.base}/who`, { waitUntil: "load" });
      await c.page.getByText("つながらない").first().waitFor({ timeout: 45_000 });
      const again = c.page.getByRole("button", { name: "もういちど" });
      const has = (await again.count()) === 1;
      const trial = c.page.getByRole("button", { name: /おためしで あそぶ/ });
      const primary = (await trial.count()) ? /btn-primary/.test((await trial.first().getAttribute("class")) ?? "") : false;
      check("whoAway: 「もういちど」が あり、おためしを 大きく すすめない", has && !primary, `もういちど ${has}・おためしが 大きい ${primary}`);
      await c.page.screenshot({ path: path.join(OUT, "who-away.png") });
      s.off = false;
      if (has) { await again.click(); await c.page.getByText("だれが あそぶ？").waitFor(); check("whoAway: もどったら えらべる", (await c.page.getByText("ハナ").count()) > 0); }
      await c.ctx.close();
    });

    await run("pagesAway", async () => {
      const c = await child(120);
      const s = await signal(c.ctx, /\/api\/(map|dashboard|library|monsters|yearly)(\?|$)/);
      for (const p of ["/dashboard", "/arena", "/stickers", "/library", "/gacha", "/yearly", "/library/story/s1-01", "/library/chant/c-01", "/library/talk/t-animals"]) {
        await c.page.goto(server.base + p, { waitUntil: "load" });
        const away = await c.page.getByTestId("page-away").waitFor({ timeout: 8_000 }).then(() => true, () => false);
        const text = (await bodyText(c.page)).replace(/\s+/g, " ");
        check(`pagesAway: ${p} — 0こ・🔒 を 見せない`, away && s.cut > 0, away ? "" : text.slice(30, 260));
      }
      s.off = false;
      await c.page.goto(`${server.base}/dashboard`, { waitUntil: "load" });
      await c.page.getByText("ぼうけんの ステータス").first().waitFor();
      check("pagesAway: もどったら いつもの 画面", (await c.page.getByTestId("page-away").count()) === 0);
      await c.ctx.close();
    });

    await run("testBlip", async () => {
      const c = await child(5, 0);
      const s = await signal(c.ctx, "**/api/tests/mini-1-5/start");
      s.limit = 1;
      const started = c.page.waitForResponse((r) => r.url().endsWith("/start"), { timeout: 25_000 }).then((r) => r.ok(), () => false);
      await c.page.goto(`${server.base}/test/mini-1-5`, { waitUntil: "load" });
      await c.page.locator(QUESTION_CARD).first().waitFor({ timeout: 45_000 });
      check("testBlip: サーバーの 問題で はじまる", await started && !(await bodyText(c.page)).includes("つながりにくい"), `きれた ${s.cut} 回`);
      await c.ctx.close();
    });

    await run("testAsk", async () => {
      const c = await child(5, 0);
      const s = await signal(c.ctx, "**/api/tests/mini-1-5/start");
      await c.page.goto(`${server.base}/test/mini-1-5`, { waitUntil: "load" });
      const ask = c.page.getByTestId("test-start-failed");
      const first = await Promise.race([ask.waitFor({ timeout: 45_000 }).then(() => "きく"), c.page.locator(QUESTION_CARD).first().waitFor({ timeout: 45_000 }).then(() => "だまって はじまった")]).catch(() => "どちらも 出ない");
      check("testAsk: さきに きく", first === "きく", first);
      if (first === "きく") {
        await c.page.screenshot({ path: path.join(OUT, "test-ask.png") });
        s.off = false;
        await ask.getByRole("button", { name: "もういちど つなぐ" }).click();
        await c.page.locator(QUESTION_CARD).first().waitFor();
        check("testAsk: つながったら サーバーの 問題", !(await bodyText(c.page)).includes("つながりにくい"));
        s.off = true;
        await c.page.goto(`${server.base}/test/mini-1-5`, { waitUntil: "load" });
        await ask.getByRole("button", { name: /れんしゅう/ }).click();
        await c.page.locator(QUESTION_CARD).first().waitFor();
        check("testAsk: れんしゅうだけも できる", (await bodyText(c.page)).includes("つながりにくい"));
      }
      await c.ctx.close();
    });

    await run("testSaved", async () => {
      const c = await child(5, 0);
      // サーバーの DB が いっしゅん とまって いた ときの 出題（offline: true）。問題は サーバーの きまり（seed）と おなじ
      await c.ctx.route("**/api/tests/mini-1-5/start", async (r) => { const res = await r.fetch(); const b = await res.json(); delete b.learnerRef; await r.fulfill({ response: res, json: { ...b, offline: true } }); });
      await c.page.goto(`${server.base}/test/mini-1-5`, { waitUntil: "load" });
      // ログインした 子には さきに きく ように なった → れんしゅうを えらぶ
      await c.page.getByRole("button", { name: /れんしゅう/ }).click();
      const started = Date.now();
      for (let i = 0; i < 15; i++) {
        const card = c.page.locator(QUESTION_CARD).first();
        await card.waitFor();
        const h = (await card.elementHandle())!;
        const say = card.getByRole("button", { name: /いってみる/ });
        if (await say.count()) await say.click();
        else { await waitArmed(card); await card.locator(CHOICE_BUTTONS).first().click(); }
        await h.waitForElementState("hidden", { timeout: 60_000 });
      }
      await c.page.getByRole("heading", { name: /ごうかく|おしい/ }).waitFor({ timeout: 45_000 });
      const row = await db.testAttempt.findFirst({ where: { userId: c.id, assessmentId: "mini-1-5" } });
      check("testSaved: きろくが 入る", !!row, `${Math.round((Date.now() - started) / 1000)}秒`);
      check("testSaved: 「のこらないよ」と いわない", !(await bodyText(c.page)).includes(NOT_SAVED));
      await c.ctx.close();
    });

    const START = "teacher-start";
    const ERR = "うまく ひらけなかったよ";
    /** せんせいの「はじめる」が 出るか、エラーの 画面か */
    const classroomOrError = (page: Page, ms: number) => Promise.race([
      page.getByTestId(START).waitFor({ timeout: ms }).then(() => "じゅぎょう"),
      page.getByText(ERR).first().waitFor({ timeout: ms }).then(() => "エラーの 画面"),
    ]).catch(() => "どちらも 出ない");

    /** HTML に 書いて いない（あとから 読む）スクリプトだけ */
    const lateScripts = async (ctx: BrowserContext, how: "cut" | "gone", opts: { times?: number } = {}) => {
      const known = new Set<string>();
      const s = { hits: 0, docs: 0, on: true };
      await ctx.route((u) => u.pathname.startsWith("/_next/static/chunks/"), async (r) => {
        const p = new URL(r.request().url()).pathname;
        // "gone": あたらしい デプロイ。画面（HTML）を もういちど とった あとは あたらしい スクリプトの なまえに なる
        if (!s.on || known.has(p) || (how === "cut" && s.hits >= (opts.times ?? 1)) || (how === "gone" && s.docs > 0)) return r.continue();
        s.hits++;
        return how === "cut" ? r.abort("connectionreset") : r.fulfill({ status: 404, contentType: "text/html", body: "Not Found" });
      });
      return { s, known };
    };
    const scriptsOf = (html: string) => [...html.matchAll(/\/_next\/static\/chunks\/[^"'\\\s]+?\.js/g)].map((m) => decodeURI(m[0]));

    await run("classroom", async () => {
      const c = await child(6);
      const html = await (await c.ctx.request.get(`${server.base}/lesson/7`)).text();
      const l = await lateScripts(c.ctx, "cut", { times: 1 });
      for (const p of scriptsOf(html)) { l.known.add(p); l.known.add(encodeURI(p)); }
      await c.page.goto(`${server.base}/lesson/7`, { waitUntil: "load" });
      let got = await classroomOrError(c.page, 40_000);
      check("classroom: 1回 とどかなくても じゅぎょうが 出る", got === "じゅぎょう" && l.s.hits > 0, `${got}（とどかなかった ${l.s.hits}）`);
      if (got === "エラーの 画面") {
        await c.page.getByRole("button", { name: "もう いちど" }).click();
        await c.page.waitForTimeout(1000);
        got = await classroomOrError(c.page, 15_000);
        check("classroom: 「もう いちど」で なおる", got === "じゅぎょう", got);
      }
      await c.ctx.close();
    });

    await run("deploy", async () => {
      // レッスンの 中
      const c = await child(6);
      const html = await (await c.ctx.request.get(`${server.base}/lesson/7`)).text();
      const l = await lateScripts(c.ctx, "gone");
      for (const p of scriptsOf(html)) { l.known.add(p); l.known.add(encodeURI(p)); }
      let opened = false;
      c.page.on("request", (r) => { if (r.isNavigationRequest() && r.frame() === c.page.mainFrame()) { if (opened) l.s.docs++; opened = true; } });
      await c.page.goto(`${server.base}/lesson/7`, { waitUntil: "load" });
      const got = await classroomOrError(c.page, 45_000);
      check("deploy: レッスンの 中（古い スクリプトが 404）→ じゅぎょうが 出る", got === "じゅぎょう" && l.s.hits > 0, `${got}（404 ${l.s.hits}・読みなおし ${l.s.docs}）`);
      if (got === "エラーの 画面") {
        await c.page.getByRole("button", { name: "もう いちど" }).click();
        await c.page.waitForTimeout(1000);
        check("deploy: 「もう いちど」で なおる", (await classroomOrError(c.page, 15_000)) === "じゅぎょう");
      }
      await c.ctx.close();

      // マップ → レッスン
      const m = await child(6);
      const l2 = await lateScripts(m.ctx, "gone");
      l2.s.on = false;
      await m.page.goto(`${server.base}/map`, { waitUntil: "load" });
      const go = m.page.getByRole("link", { name: "しゅっぱつ！" });
      await go.waitFor();
      // もう 読んだ スクリプトは そのまま・のこりは 404（さきよみした レッスンの スクリプトは けす）
      let nav = 0;
      m.page.on("request", (r) => { if (r.isNavigationRequest() && r.frame() === m.page.mainFrame()) { nav++; l2.s.docs++; } });
      for (const p of await m.page.evaluate(() => [...document.scripts].map((x) => x.src).filter(Boolean).map((x) => new URL(x).pathname))) l2.known.add(p);
      l2.s.on = true;
      await m.page.evaluate(() => caches?.keys?.().then((k) => k.forEach((x) => caches.delete(x))).catch(() => undefined));
      await go.click();
      // この 子の きょうの クエストは ふくしゅうクエスト（/test/check-2）
      const got2 = await m.page.locator(QUESTION_CARD).first().waitFor({ timeout: 45_000 }).then(() => "クエスト", () => "出ない");
      check("deploy: マップ → しゅっぱつ → クエストが 出る", got2 === "クエスト" && l2.s.hits > 0, `${got2}（404 ${l2.s.hits}・読みなおし ${nav}）`);
      await m.ctx.close();

      // ずっと とどかない → 読みなおしを くりかえさない・エラーの 画面で とまる
      const x = await child(6);
      const l3 = await lateScripts(x.ctx, "cut", { times: 10_000 });
      for (const p of scriptsOf(html)) { l3.known.add(p); l3.known.add(encodeURI(p)); }
      let docs = 0;
      x.page.on("request", (r) => { if (r.isNavigationRequest() && r.frame() === x.page.mainFrame()) docs++; });
      await x.page.goto(`${server.base}/lesson/7`, { waitUntil: "load" });
      await x.page.waitForTimeout(25_000);
      check("deploy: ずっと だめでも 読みなおしを くりかえさない", docs <= 2 && (await bodyText(x.page)).includes(ERR), `画面を とった ${docs} 回`);
      l3.s.on = false;
      const again = x.page.getByRole("button", { name: "もう いちど" });
      if (await again.count()) { await again.click(); await x.page.waitForTimeout(1500); }
      check("deploy: もどったら「もう いちど」で なおる", (await classroomOrError(x.page, 30_000)) === "じゅぎょう");
      await x.ctx.close();
    });

    await run("data", async () => {
      const c = await child(120);
      for (const [name, url, ready] of [["おはなし", "/library/story/", /▶|よむ|きく/], ["うた", "/library/chant/", /▶|きく/], ["ちからだめし", "/yearly", /はじめる|ちからだめし/]] as const) {
        let target: string = url;
        if (url !== "/yearly") {
          await c.page.goto(`${server.base}/library`, { waitUntil: "load" });
          if (name === "うた") await c.page.getByRole("tab", { name: /うた/ }).click();
          target = (await c.page.locator(`a[href^="${url}"]`).first().getAttribute("href"))!;
        }
        const html = await (await c.ctx.request.get(`${server.base}${target}`)).text();
        const l = await lateScripts(c.ctx, "cut", { times: 10_000 });
        for (const p of scriptsOf(html)) { l.known.add(p); l.known.add(encodeURI(p)); }
        await c.page.goto(`${server.base}${target}`, { waitUntil: "load" });
        await c.page.waitForTimeout(14_000);
        const text = await bodyText(c.page);
        const stuck = /よみこみちゅう|じゅんびちゅう/.test(text);
        const button = c.page.getByTestId("load-failed").getByRole("button", { name: "もういちど" });
        check(`data: ${name} — とどかない とき「よみこみちゅう」の ままに しない`, l.s.hits > 0 && !stuck && (await button.count()) === 1, `とどかなかった ${l.s.hits}・${text.slice(0, 60).replace(/\n/g, " ")}`);
        l.s.on = false;
        if (await button.count()) {
          await button.click();
          await c.page.waitForTimeout(5000);
          const t2 = await bodyText(c.page);
          check(`data: ${name} — もどったら ひらく`, ready.test(t2) && !(await button.count()) && !/よみこみちゅう|じゅんびちゅう/.test(t2));
        }
        await c.ctx.unrouteAll({ behavior: "ignoreErrors" });
      }
      await c.ctx.close();
    });

    await run("notFound", async () => {
      const ctx = await phone();
      const page = await ctx.newPage();
      const r = await page.goto(`${server.base}/lessons/1`, { waitUntil: "load" });
      const text = await bodyText(page);
      check("notFound: 404・日本語", r?.status() === 404 && !/could not be found/i.test(text) && text.includes("みつからない"), text.slice(0, 80).replace(/\n/g, " "));
      check("notFound: もどる ボタン", (await page.getByRole("main").getByRole("link", { name: "はじめの がめんへ" }).count()) === 1);
      await page.screenshot({ path: path.join(OUT, "not-found.png") });
      await ctx.close();
    });

    await run("homeOffline", async () => {
      const ctx = await phone("allow");
      const page = await ctx.newPage();
      await page.goto(`${server.base}/welcome`, { waitUntil: "load" });
      const ready = await page.evaluate(async () => Promise.race([navigator.serviceWorker.ready.then(() => true), new Promise<boolean>((r) => setTimeout(() => r(false), 10_000))]));
      check("homeOffline: 1回 ひらいたら じゅんび できる", ready);
      await ctx.setOffline(true);
      const p2 = await ctx.newPage();
      const err = await p2.goto(`${server.base}/`, { waitUntil: "load" }).then(() => "", (e: Error) => e.message.split("\n")[0]);
      const text = err ? "" : await bodyText(p2);
      check("homeOffline: 電波なしの 画面", text.includes("でんぱ"), err || text.slice(0, 80).replace(/\n/g, " "));
      if (!err) {
        await p2.screenshot({ path: path.join(OUT, "home-offline.png") });
        await ctx.setOffline(false);
        await p2.waitForURL(/\/welcome$/, { timeout: 15_000 }).catch(() => undefined);
        check("homeOffline: もどったら 自分で ひらく", /\/welcome$/.test(p2.url()), p2.url());
      }
      const cached = await page.evaluate(async () => (await caches.keys()).length);
      check("homeOffline: きろくや 画面を ためない（キャッシュ 0）", cached === 0, cached);
      await ctx.close();
    });
  } finally {
    await browser.close();
    await db.$disconnect();
    await server.stop();
  }
  const bad = results.filter((r) => !r.ok);
  console.log(`\nCHECK-SUMMARY: loop26-signal ${results.length - bad.length}/${results.length}${bad.length ? `・NG ${bad.map((b) => b.name).join(" / ")}` : ""}`);
  process.exit(bad.length ? 1 : 0);
}

main().catch((e) => { console.error(e); process.exit(1); });
