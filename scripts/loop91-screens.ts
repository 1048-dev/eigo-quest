/**
 * 改善ループ 91: AFTER-DISK.md の 2 の 表の のこり（46・42・45・41 の 行）を 確認用 DB（5544）と 手元の ビルドで（音なし・390px）。
 *
 *   npx tsx scripts/loop91-screens.ts               # 使いすての DB（5544）を 起動して next start（.next は ビルドずみ）
 *   npx tsx scripts/loop91-screens.ts --only 46,42  # えらんで（45 と 41 は おなじ レッスンで つづけて する）
 *
 * - 46 おたからで まちがえる →「あとで」→ マップを ひらきなおす: もう 出ない
 * - 42 お子さまの 追加の とちゅうで 通信を きる → もういちど: 1人だけ できる
 * - 45 かいわの 🎤 の とちゅうで タブを かくす → もどす: かくれて いる あいだ 声も マイクも うごかない・もどったら 🎤 が おせる
 *      ＋ 返事を まって いる あいだに かくす → かくれて いる あいだ 声が 出ない・もどったら 1回 だけ
 * - 41 レッスンの さいごの きろくの 返事の 中身が とちゅうで とまる:「もういちど おくる」が 出る → おくると クリア（きろくは 1つ）
 * スクリーンショットは .tmp/loop91
 */
import { mkdirSync } from "node:fs";
import http from "node:http";
import type { AddressInfo } from "node:net";
import path from "node:path";
import { PrismaClient } from "@prisma/client";
import { request, type APIRequestContext, type Page } from "playwright";
import { chromium, LAUNCH_OPTS } from "./lib/browserLaunch";
import { FAKE_MEDIA, playLesson } from "./lib/e2eRobot";
import { CHOICE_BUTTONS, QUESTION_CARD, lessonOracle } from "./lib/prodRobot";
import { hashSecret } from "@/lib/auth/password";
import { ALL_ITEMS, ASSESSMENTS, getLesson } from "@/lib/curriculum";
import { buildLessonFlow } from "@/lib/curriculum/questions";
import { localDate } from "@/lib/domain/dates";
import { argOf, ensureServer } from "./lib/checkServer";

const OUT = path.resolve(".tmp/loop91");
const day = (off: number) => localDate(new Date(Date.now() + off * 86_400_000));
const NAV_OFF = "nav.fixed.bottom-0, nav.fixed.bottom-0 * { pointer-events: none !important; }";
const ONLY = argOf("only")?.split(",");
const want = (row: string) => !ONLY || ONLY.includes(row);
/** 声の 再生を きろく（音は 出さない: ブラウザは --mute-audio） */
const AUDIO_LOG = `(() => {
  window.__aud = [];
  const P = HTMLMediaElement.prototype;
  const play = P.play;
  P.play = function () {
    const rec = { src: String(this.currentSrc || this.src || "").slice(-48), t0: performance.now(), t1: 0 };
    window.__aud.push(rec);
    const end = () => { if (!rec.t1) rec.t1 = performance.now(); };
    this.addEventListener("ended", end, { once: true });
    this.addEventListener("pause", end, { once: true });
    this.addEventListener("error", end, { once: true });
    this.addEventListener("emptied", end, { once: true });
    const p = play.apply(this, arguments);
    if (p && p.catch) p.catch(end);
    return p;
  };
  const s = window.speechSynthesis;
  if (s) { const speak = s.speak.bind(s); window.__synth = []; s.speak = (u) => { window.__synth.push(performance.now()); return speak(u); }; }
})();`;
/** 画面を かくす・もどす（window.__setHidden(true/false)）。電話・画面ロックの かわり */
const HIDE = `(() => {
  let h = false;
  Object.defineProperty(Document.prototype, "visibilityState", { configurable: true, get() { return h ? "hidden" : "visible"; } });
  Object.defineProperty(Document.prototype, "hidden", { configurable: true, get() { return h; } });
  window.__setHidden = (v) => { h = v; window.__hiddenAt = performance.now(); document.dispatchEvent(new Event("visibilitychange")); };
})();`;
/** window.__slowMic の ときだけ: マイクは 6秒 きいて なにも きこえない（とちゅうで かくす ため）。はじめた 回数は __micStarts */
const SLOW_MIC = `(() => {
  const R = window.SpeechRecognition;
  if (!R) return;
  const start = R.prototype.start, stop = R.prototype.stop, abort = R.prototype.abort;
  const end = (r) => { clearTimeout(r.__slow); r.__slow = 0; setTimeout(() => { try { r.onend && r.onend(); } catch (e) {} }, 20); };
  R.prototype.start = function () {
    if (!window.__slowMic) return start.call(this);
    window.__micStarts = (window.__micStarts || 0) + 1;
    window.__micLog = (window.__micLog || []).concat([performance.now()]);
    this.__slow = setTimeout(() => end(this), 6000);
  };
  R.prototype.stop = function () { if (this.__slow) return end(this); return stop.call(this); };
  R.prototype.abort = function () { if (this.__slow) return end(this); return abort.call(this); };
})();`;

let ng = 0;
const check = (ok: boolean, what: string) => { if (!ok) ng++; console.log(`${ok ? "✔" : "✖"} ${what}`); };

async function main() {
  mkdirSync(OUT, { recursive: true });
  // 41: 返事の ヘッダーと 中身の はじめだけ おくって とまる サーバー（route.continue で ここへ）
  let stalled = 0;
  const sockets = new Set<import("node:net").Socket>();
  const stall = http.createServer((_req, res) => {
    stalled++;
    res.writeHead(200, { "content-type": "application/json; charset=utf-8" });
    res.write('{"ok":true,"data":{"success":true,"coins');
  });
  stall.on("connection", (s) => { sockets.add(s); s.on("close", () => sockets.delete(s)); });
  await new Promise<void>((ok) => stall.listen(0, "127.0.0.1", ok));
  const stallUrl = `http://127.0.0.1:${(stall.address() as AddressInfo).port}/stall`;

  const server = await ensureServer(3791, "loop91");
  const db = new PrismaClient({ datasources: { db: { url: server.db! } } });
  const apis: APIRequestContext[] = [];
  try {
    const stamp = Date.now();
    const password = "loop91-pass-1234", pin = "1357";
    const [passwordHash, pinHash] = await Promise.all([hashSecret(password), hashSecret(pin)]);
    const family = async (tag: string) => {
      const email = `loop91-${tag}-${stamp}@example.com`;
      const parent = await db.parent.create({ data: { email, passwordHash, pinHash, settings: {} } });
      const api = await request.newContext({ baseURL: server.base });
      apis.push(api);
      const r = await api.post("/api/auth/login", { data: { email, password } });
      check(r.status() === 200, `ログイン（${tag}）`);
      return { parent, api };
    };
    const kid = async (parentId: string, key: string, grade: number, cleared: number) => {
      const u = await db.user.create({ data: { parentId, nickname: key, schoolGrade: grade, friendCode: `L91${key}-${stamp % 100000}`, coins: 300, streakDays: 3, longestStreak: 5, lastStudyDate: day(-1) } });
      await db.lessonProgress.createMany({ data: Array.from({ length: cleared }, (_, n) => ({ userId: u.id, lessonNo: n + 1, status: "COMPLETED" as const, completedAt: new Date(Date.now() - 9 * 86_400_000), completedOn: day(-9), quizScore: 0.9, speedListeningBest: 0.8 })) });
      const gates = ASSESSMENTS.filter((a) => (a.kind === "MINI" || a.kind === "BOSS") && a.rangeEnd <= cleared);
      await db.testAttempt.createMany({ data: gates.map((a) => ({ userId: u.id, assessmentId: a.id, source: "NORMAL" as const, score: 0.9, passed: true, isFirstAttempt: true, takenOn: day(-9), createdAt: new Date(Date.now() - 9 * 86_400_000) })) });
      return u;
    };

    const browser = await chromium.launch(LAUNCH_OPTS);
    const open = async (api: APIRequestContext, url: string, extra: string[] = []) => {
      const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: "ja-JP", timezoneId: "Asia/Tokyo", storageState: await api.storageState() });
      ctx.setDefaultTimeout(60_000);
      await ctx.addInitScript({ content: FAKE_MEDIA });
      for (const s of extra) await ctx.addInitScript({ content: s });
      const page = await ctx.newPage();
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message.slice(0, 160)));
      page.on("response", (r) => { if (r.status() >= 500) errors.push(`${r.status()} ${new URL(r.url()).pathname}`); });
      if (url) await page.goto(`${server.base}${url}`, { waitUntil: "domcontentloaded", timeout: 120_000 });
      await page.addStyleTag({ content: NAV_OFF }).catch(() => {});
      return { ctx, page, errors };
    };
    const lessonKinds = (n: number) => buildLessonFlow(getLesson(n)!).map((s) => s.kind);

    try {
      const { parent, api } = await family("a");

      // 46 おたからで まちがえる →「あとで」→ マップを ひらきなおす
      if (want("46")) {
        const u = await kid(parent.id, "リク", 1, 10);
        await api.post(`/api/children/${u.id}/select`, { data: {} });
        const L = 3;
        const itemIds = ALL_ITEMS.filter((i) => i.lessonNo === L).map((i) => i.id).slice(0, 6);
        const alert = await db.reviewAlert.create({ data: { userId: u.id, lessonNo: L, itemIds, retrievability: 0.3, offeredOn: day(0), expiresAt: new Date(Date.now() + 3 * 3_600_000) } });
        const { ctx, page, errors } = await open(api, "/map");
        const dialog = page.getByRole("dialog").filter({ hasText: /おたから はっけん|お宝はっけん/ });
        const shown1 = await dialog.waitFor({ timeout: 60_000 }).then(() => true, () => false);
        check(shown1, `46 マップに おたからの おしらせ（Lesson ${L}）`);
        await dialog.getByRole("link", { name: "いますぐ ちょうせん！" }).click();
        await page.waitForURL(/\/test\/treasure-3/, { timeout: 60_000 });
        await page.addStyleTag({ content: NAV_OFF }).catch(() => {});
        // わざと まちがえる 子: 選択は いつも さいごの ボタン・書く／いう もんだいは でたらめ
        const title = page.getByRole("heading", { name: /ごうかく！|おしい！/ });
        for (let i = 0; i < 20; i++) {
          await page.locator(QUESTION_CARD).first().or(title).first().waitFor({ timeout: 60_000 });
          if (await title.isVisible().catch(() => false)) break;
          const card = page.locator(QUESTION_CARD).first();
          const handle = await card.elementHandle();
          if (await card.getByLabel("えいごで かいてね").isVisible().catch(() => false)) {
            await card.getByLabel("えいごで かいてね").fill("zzz");
            await card.getByRole("button", { name: "こたえる" }).click();
          } else if (await card.getByRole("button", { name: /いってみる/ }).isVisible().catch(() => false)) {
            await page.evaluate("window.__e2eSay = 'banana banana'");
            await card.getByRole("button", { name: /いってみる/ }).click();
          } else {
            await card.locator("div.grid-cols-2:not(.pointer-events-none)").first().waitFor({ timeout: 5000 }).catch(() => undefined);
            await card.locator(CHOICE_BUTTONS).last().click({ timeout: 10_000 });
          }
          await handle?.waitForElementState("hidden", { timeout: 45_000 }).catch(() => undefined);
        }
        const t = ((await title.textContent({ timeout: 45_000 })) ?? "").trim();
        check(/おしい/.test(t), `46 おたから:「${t}」（まちがえた）`);
        await page.waitForTimeout(1500);
        const st1 = (await db.reviewAlert.findUnique({ where: { id: alert.id } }))?.status;
        // マップへ → また 出る（ACCEPTED）→「あとで」
        await page.goto(`${server.base}/map`, { waitUntil: "domcontentloaded" });
        const shown2 = await dialog.waitFor({ timeout: 60_000 }).then(() => true, () => false);
        check(shown2, `46 まちがえた あと マップに もういちど 出る（DB ${st1}・まえの きまり どおり）`);
        if (shown2) {
          const del = page.waitForResponse((r) => new URL(r.url()).pathname === "/api/treasure-alert" && r.request().method() === "DELETE", { timeout: 30_000 });
          await dialog.getByRole("button", { name: "あとで" }).click();
          const dr = await del.catch(() => null);
          check(dr?.status() === 200 && !(await dialog.isVisible()), `46「あとで」→ とじる（DELETE ${dr?.status()}）`);
        }
        const st2 = (await db.reviewAlert.findUnique({ where: { id: alert.id } }))?.status;
        // ひらきなおす（2回）
        let again = 0;
        for (let i = 0; i < 2; i++) {
          const got = page.waitForResponse((r) => new URL(r.url()).pathname === "/api/treasure-alert" && r.request().method() === "GET", { timeout: 60_000 });
          await page.goto(`${server.base}/map`, { waitUntil: "domcontentloaded" });
          await got.catch(() => undefined);
          await page.waitForTimeout(2500);
          if (await dialog.isVisible().catch(() => false)) again++;
        }
        check(again === 0 && st2 === "DISMISSED", `46 マップを 2回 ひらきなおす → 出た 回数 ${again}（DB ${st2}）`);
        await page.screenshot({ path: path.join(OUT, "treasure-later-map.png") });
        check(errors.length === 0, `46 エラー ${errors.join(" | ") || "なし"}`);
        await ctx.close();
      }

      // 42 お子さまの 追加の とちゅうで 通信を きる → もういちど
      if (want("42")) {
        const fb = await family("b");
        await kid(fb.parent.id, "ミオ", 2, 5);
        check((await fb.api.post("/api/parent/verify-pin", { data: { pin } })).status() === 200, "42 PIN");
        const { ctx, page, errors } = await open(fb.api, "/parent");
        await page.getByRole("button", { name: "＋ お子さまを追加" }).click();
        const form = page.getByRole("form", { name: "お子さまを追加" });
        await form.getByLabel("ニックネーム").fill("ナナ");
        await form.getByLabel("生まれ年（西暦・任意）").fill("2018");
        await form.getByRole("radio", { name: "1年", exact: true }).check({ force: true }); // loop153
        let posts = 0;
        // 1回めは サーバーまで とどいて 子が できるが、返事が とちゅうで きれる
        await page.route("**/api/children", async (route) => {
          if (route.request().method() !== "POST") return route.continue();
          posts++;
          if (posts === 1) { await route.fetch().catch(() => undefined); return route.abort("connectionreset"); }
          return route.continue();
        });
        await form.getByRole("button", { name: "追加する" }).click();
        const err = form.getByRole("alert").first();
        const errShown = await err.waitFor({ timeout: 45_000 }).then(() => true, () => false);
        const errText = ((await err.textContent().catch(() => "")) ?? "").trim();
        const blank = await page.getByText(/利用できません/).isVisible().catch(() => false);
        const kept = await form.getByLabel("ニックネーム").inputValue().catch(() => "");
        check(errShown && !blank && kept === "ナナ", `42 返事が きれた →「${errText.slice(0, 50)}」・ページは そのまま ${!blank}・名前 ${kept || "きえた"}`);
        await page.screenshot({ path: path.join(OUT, "add-child-cut.png"), fullPage: true });
        await form.getByRole("button", { name: "追加する" }).click();
        await page.getByText(/お子さまを追加しました|追加しました|登録しました/).first().waitFor({ timeout: 45_000 }).catch(() => undefined);
        await page.waitForTimeout(1500);
        const n = await db.user.count({ where: { parentId: fb.parent.id, nickname: "ナナ" } });
        const all = await db.user.count({ where: { parentId: fb.parent.id } });
        check(posts >= 2 && n === 1 && all === 2, `42 もういちど → 「ナナ」${n}人・お子さま ぜんぶで ${all}人（おくった 回数 ${posts}）`);
        check(/通信がうまくいきませんでした/.test(errText), `42 おとなの 文（ループ 91 の なおし）:「${errText.slice(0, 30)}」`);
        const cards = await page.getByText(/^ナナ\s*さん$/).count();
        check(cards >= 1, `42 ページに「ナナ」（${cards}）`);
        await page.screenshot({ path: path.join(OUT, "add-child-retry.png"), fullPage: true });
        check(errors.length === 0, `42 エラー ${errors.join(" | ") || "なし"}`);
        await ctx.close();
      }

      // 45 ＋ 41（1年・L2）
      if (want("45") || want("41")) {
        const N = 2;
        const u = await kid(parent.id, "ハナ", 1, N - 1);
        await api.post(`/api/children/${u.id}/select`, { data: {} });
        const kinds = lessonKinds(N);
        const ic = kinds.indexOf("conversation");
        check(ic > 0, `45 L${N} の ステップ ${kinds.join("→")}`);
        const oracle = lessonOracle(N);
        const { ctx, page, errors } = await open(api, `/lesson/${N}`, [AUDIO_LOG, HIDE, SLOW_MIC]);
        await playLesson(page, N, kinds.slice(0, ic), oracle, { partial: true });
        await page.getByText(/と おはなし しよう！/).first().waitFor({ timeout: 30_000 });
        await page.getByRole("button", { name: "▶ はじめる", exact: true }).click();
        const sugg = page.locator("div:has(> p:text('こんなふうに いえるよ（タップ）')) button:not([data-hear])").first();
        const clear = page.getByRole("button", { name: "レッスン クリア！ ▶" });
        await sugg.waitFor({ timeout: 45_000 });
        await page.waitForTimeout(3000); // さいしょの ひとことが おわるまで
        const plays = async () => (await page.evaluate(`(() => ({ a: (window.__aud || []).map((x) => x.t0), s: window.__synth || [], at: window.__hiddenAt || 0, mic: window.__micStarts || 0 }))()`)) as { a: number[]; s: number[]; at: number; mic: number };

        if (want("45")) {
          // (1) 🎤 で きいて いる とちゅうで かくす
          const micBtn = page.getByRole("button", { name: /🎤 おして えいごで はなす/ });
          const micShown = await micBtn.isVisible().catch(() => false);
          check(micShown, `45 🎤 の ボタン ${micShown ? "あり" : "なし"}`);
          if (micShown) {
            await page.evaluate("window.__slowMic = true; window.__micStarts = 0");
            await micBtn.click();
            await page.getByText("🎤 きいてるよ… はなしてね").waitFor({ timeout: 5000 }).catch(() => undefined);
            await page.waitForTimeout(500);
            await page.evaluate("window.__setHidden(true)");
            await page.waitForTimeout(9000); // マイクの 6秒 ＋ お手本 ＋ もう 1回 ぶん
            const p1 = await plays();
            const during = p1.a.filter((t) => t > p1.at).length + p1.s.filter((t) => t > p1.at).length;
            check(p1.mic === 1 && during === 0, `45 🎤 の とちゅうで かくす → かくれて いる 9秒: マイクを はじめた 回数 ${p1.mic}（1 の はず）・声 ${during}`);
            await page.evaluate("window.__setHidden(false)");
            await page.waitForTimeout(2500);
            const p2 = await plays();
            const after = p2.a.filter((t) => t > p2.at).length + p2.s.filter((t) => t > p2.at).length;
            const micAgain = await micBtn.isVisible().catch(() => false);
            check(micAgain && p2.mic === 1 && after === 0, `45 もどる → 🎤 が おせる ${micAgain}・かってに きかない（${p2.mic}）・かってに しゃべらない（${after}）`);
            await page.screenshot({ path: path.join(OUT, "conversation-mic-back.png") });
            await page.evaluate("window.__slowMic = false");
          }
          // (2) ことばを タップして、返事が とどく まえに かくす
          const bubbles = () => page.locator("ul[aria-live] li p").count();
          const b0 = await bubbles();
          await sugg.click();
          await page.evaluate("window.__setHidden(true)");
          await page.waitForFunction((b) => document.querySelectorAll("ul[aria-live] li p").length > b + 1, b0, { timeout: 30_000 }).catch(() => undefined);
          await page.waitForTimeout(4000);
          const p3 = await plays();
          const hiddenPlays = p3.a.filter((t) => t > p3.at).length + p3.s.filter((t) => t > p3.at).length;
          check(hiddenPlays === 0, `45 返事が かくれて いる あいだに とどく → 声 ${hiddenPlays}`);
          await page.evaluate("window.__setHidden(false)");
          await page.waitForTimeout(5000);
          const p4 = await plays();
          const backPlays = p4.a.filter((t) => t > p4.at).length + p4.s.filter((t) => t > p4.at).length;
          check(backPlays >= 1, `45 もどったら あいての 返事を いう（再生 ${backPlays}）`);
          const aud = (await page.evaluate("window.__aud")) as { t0: number; t1: number }[];
          const sorted = [...aud].sort((x, y) => x.t0 - y.t0);
          let overlap = 0;
          for (let i = 1; i < sorted.length; i++) { const prev = sorted[i - 1]; if (!prev.t1 || prev.t1 - sorted[i].t0 > 150) overlap++; }
          check(overlap === 0, `45 声が かさならない（mp3 ${aud.length}・かさなり ${overlap}）`);
        }

        // のこりの かいわは タップで
        for (let t = 0; t < 10; t++) {
          await sugg.or(clear).first().waitFor({ timeout: 45_000 });
          if (await clear.isVisible().catch(() => false)) break;
          const n0 = await page.locator("ul[aria-live] li p").count();
          await sugg.click();
          await page.waitForFunction((b) => document.querySelectorAll("ul[aria-live] li p").length > b, n0, { timeout: 30_000 });
          await page.getByText(/が かんがえちゅう…/).waitFor({ state: "hidden", timeout: 30_000 });
        }

        // 41 さいごの きろくの 返事が とちゅうで とまる
        let completes = 0;
        if (want("41")) {
          await page.route(`**/api/lessons/${N}/complete`, async (route) => {
            completes++;
            if (completes === 1) return route.continue({ url: stallUrl });
            return route.continue();
          });
        }
        const t0 = Date.now();
        await clear.click();
        if (kinds.length > ic + 1) await playLesson(page, N, kinds.slice(ic + 1), oracle, { partial: true });
        if (want("41")) {
          const resend = page.getByRole("button", { name: "もういちど おくる" });
          const got = await resend.waitFor({ timeout: 90_000 }).then(() => true, () => false);
          const secs = Math.round((Date.now() - t0) / 1000);
          check(got && stalled >= 1, `41 返事の 中身が とまる →「もういちど おくる」${got ? `（${secs}秒）` : "が 出ない"}・とまった 返事 ${stalled}`);
          await page.screenshot({ path: path.join(OUT, "lesson-resend.png") });
          if (got) await resend.click();
        }
        // 「きろくを おくっているよ…」の あいだも h2 が ある → クリアの 見出しを まつ
        await page.locator("div.rpg-rivets h2").filter({ hasText: "クリア！" }).first().waitFor({ timeout: 60_000 }).catch(() => undefined);
        const title = ((await page.locator("div.rpg-rivets h2").first().textContent({ timeout: 60_000 })) ?? "").trim();
        check(title === `Lesson ${N} クリア！`, `41 L${N}:「${title}」（きろくを おくった 回数 ${completes}）`);
        await page.waitForTimeout(1500);
        const rows = await db.lessonProgress.findMany({ where: { userId: u.id, lessonNo: N } });
        check(rows.length === 1 && rows[0].status === "COMPLETED", `41 DB: L${N} の きろく ${rows.length} つ（${rows.map((r) => r.status).join("・")}）`);
        check(errors.length === 0, `45/41 エラー ${errors.join(" | ") || "なし"}`);
        await ctx.close();
      }
    } finally { await browser.close(); }
  } finally {
    for (const a of apis) await a.dispose();
    await db.$disconnect();
    await server.stop();
    for (const s of sockets) s.destroy();
    stall.close();
  }
  console.log(ng === 0 ? "\nぜんぶ OK" : `\nNG ${ng}`);
  process.exitCode = ng === 0 ? 0 : 1;
}

main().catch((e) => { console.error(e); process.exitCode = 1; });
