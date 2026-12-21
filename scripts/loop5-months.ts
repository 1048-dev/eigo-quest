/**
 * 改善ループ 5: 「何週間も・何か月も つかった 家族」で、画面の 数と きろくが 正しいか。
 * いままでの ロボットは どれも「きょう はじめた 子」か「きのうまで 毎日 やった 子」だった。
 *
 *   npx next build && npx tsx scripts/loop5-months.ts [--only break,graph,...]
 *   npx tsx scripts/loop5-months.ts --base http://localhost:3000 --db <5544 の URL>
 *
 *  break     5日 やすんだ 子: マップ・ステータス・おうちの方・ランキングの「れんぞく」が まだ つづいて いる ように 見えないか
 *  graph     90日 つづけた 子: ステータスの グラフが さいきんの 日まで あるか
 *  expired   30日 ひらかなかった 家（ログインの cookie が きえた）: きろくが なくなった ように 見えて、おためしで はじまらないか
 *  night     マップを ひらいた まま つぎの 日: きのうの ままに なって いないか
 *  bonus     れんぞく 7日めの 子: レッスン・テストの さいごに、入った ボーナスが 見えるか
 *  arenaDay  アリーナだけ やった 日: れんぞくが きれないか
 *  boss      2つめ より あとの ボス: ビリモが「1〜30の そうまとめ」と いわないか
 *  library   きょうだいの としょかん: よんだ しるし・スタンプが まざらないか
 *  resume    きょうだいが つぎの レッスンを はじめても、まえの 子の「つづきから」が のこるか
 *  trial     はじめての 端末で レッスンを じかに ひらく: おためし学習者が いくつも できないか
 *  finish    1,200 レッスン ぜんぶ おえた 子: 画面が こわれないか・つぎに する ことが あるか・おそく ないか
 */
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { PrismaClient } from "@prisma/client";
import type { Page } from "playwright";
import { chromium, LAUNCH_OPTS } from "./lib/browserLaunch";
import { hashSecret } from "@/lib/auth/password";
import { ALL_ITEMS, ASSESSMENTS, TOTAL_LESSONS, getAssessment, getLesson, itemsInRange } from "@/lib/curriculum";
import { audioKeyOf, buildLessonFlow, buildTestQuestions, type Question } from "@/lib/curriculum/questions";
import { initialMemory } from "@/lib/domain/memory";
import type { MemoryState } from "@/lib/domain/types";
import { FAKE_MEDIA, callLog, setSay, waitArmed } from "./lib/e2eRobot";
import { CHOICE_BUTTONS, QUESTION_CARD } from "./lib/prodRobot";
import { argOf, ensureServer } from "./lib/checkServer";

const OUT = path.resolve(argOf("out", ".tmp/loop5")!);
const ONLY = argOf("only")?.split(",");
const DAY = 86_400_000;
const results: { name: string; ok: boolean }[] = [];
const check = (name: string, ok: boolean, detail: string) => { results.push({ name, ok }); console.log(`${ok ? "✔" : "✖"} ${name}: ${detail}`); };
const day = (off: number) => new Date(Date.now() + off * DAY).toLocaleDateString("sv-SE", { timeZone: "Asia/Tokyo" });

interface Kid { nickname: string; cleared: number; passedTo?: number; streak?: number; last?: number; reviews?: boolean; memories?: MemoryState[] }

async function main() {
  mkdirSync(OUT, { recursive: true });
  const server = await ensureServer(3770, "loop5");
  const db = new PrismaClient({ datasources: { db: { url: server.db! } } });
  const browser = await chromium.launch(LAUNCH_OPTS);
  let seq = 0;
  const newCtx = async () => {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: "ja-JP", timezoneId: "Asia/Tokyo" });
    await ctx.addInitScript({ content: FAKE_MEDIA });
    return ctx;
  };
  const post = (page: Page, url: string, body: unknown) => page.evaluate(async ([u, b]) => (await fetch(u as string, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(b) })).status, [url, body] as const);
  const get = <T,>(page: Page, url: string) => page.evaluate(async (u) => { const t = performance.now(); const r = await fetch(u); const text = await r.text(); return { status: r.status, ms: Math.round(performance.now() - t), bytes: text.length, body: JSON.parse(text) }; }, url) as Promise<{ status: number; ms: number; bytes: number; body: T }>;

  /** 保護者 ＋ 子ども。last 日 まえに さいごに べんきょう（既定 きのう）・そこまでに cleared レッスン */
  const family = async (kids: Kid[]) => {
    const email = `loop5-${Date.now()}-${seq++}@example.com`;
    const password = "loop5-pass-1234";
    const [passwordHash, pinHash] = await Promise.all([hashSecret(password), hashSecret("2468")]);
    const parent = await db.parent.create({ data: { email, passwordHash, pinHash, settings: {} } });
    const ids: string[] = [];
    for (const kid of kids) {
      const last = kid.last ?? 1;
      const u = await db.user.create({ data: { parentId: parent.id, nickname: kid.nickname, schoolGrade: 2, avatarCharacter: "kiko", friendCode: `L5${seq++}-${Date.now() % 1_000_000}`, streakDays: kid.streak ?? 1, longestStreak: kid.streak ?? 1, lastStudyDate: day(-last) } });
      ids.push(u.id);
      const at = new Date(Date.now() - (last + 1) * DAY);
      await db.lessonProgress.createMany({ data: Array.from({ length: kid.cleared }, (_, i) => ({ userId: u.id, lessonNo: i + 1, status: "COMPLETED" as const, completedAt: at, completedOn: day(-last), quizScore: 1, speedListeningBest: 1 })) });
      await db.testAttempt.createMany({ data: ASSESSMENTS.filter((a) => (a.kind === "MINI" || a.kind === "BOSS" || (kid.reviews && a.kind === "DAILY_CHECK")) && a.rangeEnd <= (kid.passedTo ?? kid.cleared))
        .map((a) => ({ userId: u.id, assessmentId: a.id, source: "NORMAL" as const, score: 1, passed: true, isFirstAttempt: true, takenOn: day(-last), createdAt: at })) });
      for (let i = 0; i < (kid.memories?.length ?? 0); i += 2000) await db.itemMemory.createMany({ data: kid.memories!.slice(i, i + 2000).map((m) => ({ ...m, userId: u.id })) });
    }
    const ctx = await newCtx();
    const page = await ctx.newPage();
    await page.goto(`${server.base}/login`, { waitUntil: "networkidle" });
    const login = await post(page, "/api/auth/login", { email, password });
    if (login !== 200) throw new Error(`login ${login}`);
    await post(page, `/api/children/${ids[0]}/select`, {});
    return { ctx, page, ids, parentId: parent.id, email, password };
  };
  const refOf = (userId: string) => "c" + createHash("sha256").update(`lesson-resume:${userId}`).digest("base64url").slice(0, 16);
  const open = async (page: Page, url: string) => { await page.goto(server.base + url, { waitUntil: "domcontentloaded" }); };
  const mapReady = (page: Page) => page.getByLabel("ステータスボード").waitFor({ timeout: 60_000 });
  const shot = (page: Page, name: string, fullPage = false) => page.screenshot({ path: path.join(OUT, `${name}.png`), fullPage });
  const bodyText = (page: Page) => page.evaluate(() => document.body.innerText);

  /** レッスン n の さいご（かいわ）まで すすんだ ところから */
  const toLastStep = async (page: Page, userId: string, n: number) => {
    const kinds = buildLessonFlow(getLesson(n)!).map((s) => s.kind);
    await open(page, "/map");
    // 1つだけ おぼえる 形（ループ 3・4）。ループ 5 の ならべて おぼえる 形も これを 読める
    await page.evaluate((v) => localStorage.setItem("eq-lesson-resume-v1", JSON.stringify({ ...(v as object), at: Date.now() })), { ref: refOf(userId), lessonNo: n, kinds: kinds.join(), step: kinds.indexOf("conversation"), logs: [], quizScore: 1, speedBest: 1 });
    await open(page, `/lesson/${n}`);
    await page.getByTestId("lesson-resume-go").click({ timeout: 60_000 });
    await page.getByRole("button", { name: "きょうは とばす" }).waitFor({ timeout: 30_000 });
  };
  const answer = async (page: Page, q: Question) => {
    const card = page.locator(QUESTION_CARD).first();
    await card.waitFor({ timeout: 45_000 });
    const h = (await card.elementHandle())!;
    if (q.type === "speak") { await setSay(page, q.display ?? q.audioText ?? ""); await card.getByRole("button", { name: /いってみる/ }).click(); }
    else if (q.type === "spell") { await card.getByLabel("えいごで かいてね").fill(q.answer); await card.getByRole("button", { name: "こたえる" }).click(); }
    else { await waitArmed(card); await card.locator(CHOICE_BUTTONS).nth(q.choices!.findIndex((c) => c.id === q.answer)).click(); }
    await h.waitForElementState("hidden", { timeout: 30_000 });
  };
  const playTest = async (page: Page, url: string, memories?: Map<string, MemoryState>) => {
    const started = page.waitForResponse((r) => /\/api\/tests\/[^/]+\/start$/.test(new URL(r.url()).pathname), { timeout: 60_000 });
    await open(page, url);
    const body = (await (await started).json()) as { seed: number; assessment: { id: string }; questions: { audioKey: string }[] };
    const mode = new URL(server.base + url).searchParams.get("mode") as "LISTENING" | null;
    const qs = buildTestQuestions(getAssessment(body.assessment.id)!, { seed: body.seed, memories, arenaMode: mode ?? undefined });
    if (!qs.every((q, i) => audioKeyOf(q.itemId) === body.questions[i].audioKey)) throw new Error("ロボットの 問題が サーバーと ちがう");
    for (const q of qs) await answer(page, q);
    await page.getByText(/^せいかいりつ/).first().waitFor({ timeout: 45_000 });
  };
  const user = (id: string) => db.user.findUniqueOrThrow({ where: { id } });

  const run = async (name: string, fn: () => Promise<void>) => {
    if (ONLY && !ONLY.includes(name)) return;
    console.log(`▶ ${name}`);
    await fn().catch((e) => check(name, false, `とちゅうで 止まった: ${callLog(e)}`));
  };

  try {
    await run("break", async () => {
      const f = await family([{ nickname: "ハナ", cleared: 12, streak: 12, last: 5 }, { nickname: "ソウ", cleared: 3, streak: 3, last: 1 }]);
      await open(f.page, "/map");
      await mapReady(f.page);
      await shot(f.page, "break-map");
      const onMap = /12\s*(日|にち)/.test(await f.page.getByLabel("ステータスボード").innerText());
      const dash = (await get<{ user: { streakDays: number } }>(f.page, "/api/dashboard")).body.user.streakDays;
      const rank = (await get<{ rows: { isMe: boolean; value: number }[] }>(f.page, "/api/ranking?scope=national&metric=streak")).body.rows;
      await post(f.page, "/api/parent/verify-pin", { pin: "2468" });
      const kids = (await get<{ children: { nickname: string; streakDays: number; longestStreak: number }[] }>(f.page, "/api/parent/overview")).body.children;
      const [a, b] = kids;
      const me = rank.find((r) => r.isMe)?.value;
      check("break", !onMap && dash === 0 && a.streakDays === 0 && a.longestStreak === 12 && b.streakDays === 3 && !me && rank.some((r) => r.value === 3),
        `5日 やすんだ → マップ「12」${onMap ? "あり" : "なし"}・ステータス ${dash}日・おうちの方 ${a.streakDays}日（最長 ${a.longestStreak}）・ランキング ${me ?? "なし"}／きのう やった きょうだい ${b.streakDays}日`);
      await f.ctx.close();
    });

    await run("graph", async () => {
      const f = await family([{ nickname: "ハナ", cleared: 60, streak: 90 }]);
      await db.masterySnapshot.createMany({ data: Array.from({ length: 90 }, (_, i) => ({ userId: f.ids[0], date: day(i - 90), schoolTest: 50, phonics: 50, listening: 50, speaking: 50, vocabulary: 50, writing: 50, overall: 10 + i * 0.8, coverage: 5 })) });
      const h = (await get<{ history: { date: string }[] }>(f.page, "/api/dashboard")).body.history;
      await open(f.page, "/dashboard");
      await f.page.getByText("ぜんぶの ちからの きろく").or(f.page.getByText("ぜんぶの力の きろく")).first().scrollIntoViewIfNeeded({ timeout: 45_000 });
      await shot(f.page, "graph");
      check("graph", h.some((x) => x.date === day(-1)) && h.at(-1)?.date === day(0) && h.length >= 30, `グラフの 日: ${h[0]?.date}〜${h.at(-2)?.date}・${h.at(-1)?.date}（${h.length}）／きのうは ${day(-1)}`);
      await f.ctx.close();
    });

    await run("expired", async () => {
      const f = await family([{ nickname: "ハナ", cleared: 40, streak: 1, last: 35 }]);
      await open(f.page, "/map");
      await mapReady(f.page);
      const trials = await db.user.count({ where: { isTrial: true } });
      await f.ctx.clearCookies({ name: "eq_session" }); // 30日 → ブラウザが けす
      for (const url of ["/map", "/lesson/41", "/"]) {
        await open(f.page, url);
        await f.page.waitForTimeout(4000);
        const t = await bodyText(f.page);
        await shot(f.page, `expired${url.replace(/\W+/g, "-")}`);
        const asks = /ログインが きれ|ログインが ひつよう/.test(t);
        check(`expired ${url}`, asks && !/Lesson 1 (を|で)/.test(t), `ログインを おねがいする ${asks ? "あり" : "なし"}（${new URL(f.page.url()).pathname}）「${t.replace(/\s+/g, " ").slice(0, 110)}…」`);
      }
      const made = (await db.user.count({ where: { isTrial: true } })) - trials;
      check("expired（からの おためし）", made === 0, `できた おためし学習者 ${made}`);
      // ほんとうの 画面で ログインし なおす → おなじ 子の つづき（画面の キャッシュで /who に もどされない）
      await open(f.page, "/map");
      await f.page.getByTestId("login-expired").getByRole("link").click({ timeout: 20_000 });
      await f.page.locator('input[type="email"]').fill(f.email);
      await f.page.locator('input[type="password"]').fill(f.password);
      await f.page.locator('form button[type="submit"]').click();
      await f.page.getByRole("button", { name: /ハナ/ }).first().click({ timeout: 30_000 });
      const back = await mapReady(f.page).then(() => true, () => false);
      await f.page.waitForTimeout(2000);
      const bt = await bodyText(f.page);
      await shot(f.page, "expired-back");
      check("expired（ログインし なおす）", back && new URL(f.page.url()).pathname === "/map" && /41/.test(bt), `${new URL(f.page.url()).pathname}「${bt.replace(/s+/g, " ").slice(0, 110)}…」`);
      await f.ctx.close();
    });

    await run("night", async () => {
      const f = await family([{ nickname: "ハナ", cleared: 3, last: 0, streak: 1 }]);
      await f.page.clock.install();
      await open(f.page, "/map");
      await mapReady(f.page);
      const before = await f.page.getByRole("button", { name: /ふくしゅうクエスト 3（あした ひらく）/ }).count();
      // ひとばん たつ: DB の きろくは「きのう」に、端末の 時計は つぎの 日に。画面を もういちど 見る
      await db.lessonProgress.updateMany({ where: { userId: f.ids[0] }, data: { completedOn: day(-1) } });
      await f.page.clock.setSystemTime(Date.now() + DAY);
      // （関数に 名前を つけると tsx が __name を 入れて ブラウザで こわれる）
      for (const v of ["hidden", "visible"]) await f.page.evaluate((s) => { Object.defineProperty(document, "visibilityState", { value: s, configurable: true }); document.dispatchEvent(new Event("visibilitychange")); }, v);
      await f.page.waitForTimeout(5000);
      const after = await f.page.getByRole("button", { name: /ふくしゅうクエスト 3（あそべる）/ }).count();
      check("night", before === 1 && after === 1, `きのうの よる「あした ひらく」${before} → けさ「あそべる」${after}`);
      await f.ctx.close();
    });

    await run("bonus", async () => {
      const f = await family([{ nickname: "ハナ", cleared: 6, streak: 6, last: 1 }, { nickname: "ソウ", cleared: 5, passedTo: 0, streak: 6, last: 1 }]);
      await toLastStep(f.page, f.ids[0], 7);
      await f.page.getByRole("button", { name: "きょうは とばす" }).click();
      await f.page.getByRole("heading", { name: "Lesson 7 クリア！" }).waitFor({ timeout: 45_000 });
      await shot(f.page, "bonus-lesson", true);
      const a = await user(f.ids[0]);
      const ta = await bodyText(f.page);
      check("bonus（レッスン）", a.coins === 67 && /7(日|にち) ?(れんぞく|連続)/.test(ta) && /\+50/.test(ta), `DB に 入った コイン ${a.coins} ／ 画面の ＋: ${(ta.match(/\+\d+/g) ?? []).join(" ")}`);
      await post(f.page, `/api/children/${f.ids[1]}/select`, {});
      await playTest(f.page, "/test/mini-1-5");
      await shot(f.page, "bonus-test", true);
      const b = await user(f.ids[1]);
      const tb = await bodyText(f.page);
      check("bonus（テスト）", b.coins === 117 && /7(日|にち) ?(れんぞく|連続)/.test(tb) && /\+50/.test(tb), `DB に 入った コイン ${b.coins} ／ 画面の ＋: ${(tb.match(/\+\d+/g) ?? []).join(" ")}`);
      await f.ctx.close();
    });

    await run("arenaDay", async () => {
      const at = new Date(Date.now() - 5 * DAY);
      const mem = itemsInRange(1, 30).map((it, i) => initialMemory(it.id, i % 4 !== 0, at));
      const f = await family([{ nickname: "ハナ", cleared: 30, streak: 4, last: 1, memories: mem }]);
      await playTest(f.page, "/test/arena-1-30?mode=LISTENING", new Map(mem.map((m) => [m.itemId, m])));
      const u = await user(f.ids[0]);
      check("arenaDay", u.lastStudyDate === day(0) && u.streakDays === 5, `4日 れんぞくの 子が アリーナを 100% → れんぞく ${u.streakDays}日・さいごの 学習 ${u.lastStudyDate}（きょう ${day(0)}）`);
      await f.ctx.close();
    });

    await run("boss", async () => {
      const f = await family([{ nickname: "ハナ", cleared: 60, passedTo: 59, reviews: true, last: 1 }]);
      await db.testAttempt.createMany({ data: ASSESSMENTS.filter((a) => (a.kind === "MINI" || a.kind === "DAILY_CHECK") && a.rangeEnd === 60).map(({ id: assessmentId }) => ({ userId: f.ids[0], assessmentId, source: "NORMAL" as const, score: 1, passed: true, isFirstAttempt: true, takenOn: day(-1) })) });
      await open(f.page, "/map");
      await mapReady(f.page);
      // おたからの お知らせが 出ると ビリモは そちらを いう（ここでは 記憶が ないので 出ない）
      const t = (await f.page.getByLabel("ステータスボード").innerText()).replace(/\s+/g, " ");
      check("boss", /ボス/.test(t) && !/1〜30/.test(t) && /1〜60/.test(t), `ボス 1〜60 の まえの ビリモ「${t.slice(-90)}」`);
      await f.ctx.close();
    });

    await run("library", async () => {
      const f = await family([{ nickname: "ハナ", cleared: 12 }, { nickname: "ソウ", cleared: 12 }]);
      const stars = async () => { await open(f.page, "/library"); await f.page.getByLabel(/さいきん 7(日|にち)の スタンプ/).waitFor({ timeout: 45_000 }); return { stamp: await f.page.getByText("スタンプ あり").count(), read: await f.page.getByLabel(/^よんだ/).count() }; };
      await stars();
      // ハナが おはなしを 1つ よむ（画面の きろくの 関数と おなじ 形で おぼえさせるのでは なく、ほんとうに よむ）
      const s = (JSON.parse(readFileSync("content/library/stories-1.json", "utf8")) as { stories: { id: string; questions: { answer: number; choices: string[] }[] }[] }).stories[0];
      await open(f.page, `/library/story/${s.id}`);
      await f.page.getByRole("button", { name: /クイズに こたえる/ }).click({ timeout: 45_000 });
      for (const q of s.questions) {
        await f.page.getByRole("button", { name: q.choices[q.answer], exact: true }).click({ timeout: 15_000 });
        await f.page.getByRole("button", { name: /つぎへ|けっかを みる/ }).click({ timeout: 15_000 });
      }
      await f.page.getByText(/スタンプ ゲット/).waitFor({ timeout: 20_000 });
      const a = await stars();
      await post(f.page, `/api/children/${f.ids[1]}/select`, {});
      const b = await stars();
      await shot(f.page, "library-sibling", true);
      check("library", a.stamp >= 1 && a.read >= 1 && b.stamp === 0 && b.read === 0, `ハナが よんだ: スタンプ ${a.stamp}・よんだ ${a.read} → ソウの 画面: スタンプ ${b.stamp}・よんだ ${b.read}`);
      await f.ctx.close();
    });

    await run("resume", async () => {
      const f = await family([{ nickname: "ハナ", cleared: 6 }, { nickname: "ソウ", cleared: 9 }]);
      await toLastStep(f.page, f.ids[0], 7);
      // ハナは ここで やめる。ソウが Lesson 10 を はじめて 1ステップ すすむ（先生の 授業を とばす）
      await post(f.page, `/api/children/${f.ids[1]}/select`, {});
      await toLastStepKeep(f.page, 10);
      await post(f.page, `/api/children/${f.ids[0]}/select`, {});
      await open(f.page, "/lesson/7");
      const go = f.page.getByTestId("lesson-resume-go");
      const ok = await go.waitFor({ timeout: 12_000 }).then(() => true, () => false);
      check("resume", ok, `ソウが Lesson 10 を はじめた あと、ハナの Lesson 7 の「つづきから」${ok ? "あり" : "なし"}`);
      await f.ctx.close();
    });

    await run("trial", async () => {
      for (const url of ["/lesson/1", "/map"]) {
        const before = await db.user.count({ where: { isTrial: true } });
        const ctx = await newCtx();
        const page = await ctx.newPage();
        await open(page, url);
        await page.waitForTimeout(6000);
        const made = (await db.user.count({ where: { isTrial: true } })) - before;
        check(`trial ${url}`, made === 1, `はじめての 端末で じかに ひらく → できた おためし学習者 ${made}`);
        await ctx.close();
      }
    });

    await run("finish", async () => {
      const at = new Date(Date.now() - 20 * DAY);
      const f = await family([{ nickname: "ハナ", cleared: TOTAL_LESSONS, reviews: true, streak: 400, last: 1, memories: ALL_ITEMS.map((it, i) => ({ ...initialMemory(it.id, i % 5 !== 0, at), stability: 30 })) }]);
      const errors: string[] = [];
      f.page.on("pageerror", (e) => errors.push(e.message.slice(0, 120)));
      await post(f.page, "/api/parent/verify-pin", { pin: "2468" });
      const times: string[] = [];
      let slow = 0;
      for (const url of ["/api/map", "/api/dashboard", "/api/treasure-alert", "/api/ranking?scope=national&metric=streak", "/api/parent/overview"]) {
        const r = await get<unknown>(f.page, url);
        times.push(`${url.slice(5).split("?")[0]} ${r.status} ${r.ms}ms ${Math.round(r.bytes / 1024)}KB`);
        slow = Math.max(slow, r.ms);
        if (r.status !== 200) errors.push(`${url} ${r.status}`);
      }
      await db.reviewAlert.deleteMany({ where: { userId: f.ids[0] } });
      await f.ctx.route("**/api/treasure-alert*", (r) => r.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ success: true, show: false }) }));
      for (const url of ["/map", "/dashboard", "/arena", "/library", "/stickers", "/yearly", "/ranking", "/recap/1200", "/parent"]) {
        await open(f.page, url);
        await f.page.waitForTimeout(3500);
        await shot(f.page, `finish${url.replace(/\W+/g, "-")}`);
        const wide = await f.page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
        if (wide) errors.push(`${url} よこに はみ出す`);
      }
      await open(f.page, "/map");
      await mapReady(f.page);
      const next = await f.page.getByTestId("all-clear").count();
      if (next) await f.page.getByTestId("all-clear").screenshot({ path: path.join(OUT, "finish-card.png") });
      check("finish", errors.length === 0 && slow < 4000, `${times.join(" / ")}${errors.length ? ` ／ もんだい ${errors.join("・")}` : ""}`);
      check("finish（つぎに する こと）", next === 1, `ぜんぶ おえた 子の マップに「ぜんぶ クリア」と つぎの あそび ${next ? "あり" : "なし"}`);
      await f.ctx.close();
    });
  } finally {
    await browser.close();
    await db.$disconnect();
    await server.stop();
  }

  /** ほかの 子の「つづき」を けさずに、画面の ボタンで 先生の 授業の つぎへ すすむ（画面が「つづき」を おぼえる） */
  async function toLastStepKeep(page: Page, n: number) {
    await open(page, `/lesson/${n}`);
    await page.getByTestId("virtual-classroom").waitFor({ timeout: 60_000 });
    await page.getByTestId("teacher-next").click();
    await page.waitForFunction((x) => Object.keys(localStorage).some((k) => (localStorage.getItem(k) ?? "").includes(`"lessonNo":${x},`)), n, { timeout: 30_000 });
  }

  const ng = results.filter((r) => !r.ok).length;
  console.log(`CHECK-SUMMARY: ${results.length - ng}/${results.length}`);
  process.exit(ng ? 1 : 0);
}

main().catch((e) => { console.error(callLog(e)); process.exit(1); });
