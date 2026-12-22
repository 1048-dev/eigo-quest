/**
 * 改善ループ 6: 「おうちの方」が ふつうに つかう（登録 → きょうだい → 設定 → 子どもに わたす → 忘れた）とき、こまらないか。
 * いままでの ロボットは おうちの方の ページを「ひらけるか」しか 見て いなかった。
 *
 *   npx next build && npx tsx scripts/loop6-parent.ts [--only relock,radar,...]
 *   npx tsx scripts/loop6-parent.ts --base http://localhost:3000 --db <5544 の URL>
 *
 *  relock   おうちの方の ページから 子どもの 画面に もどした あと、子どもが 暗証番号なしで 入れないか
 *  radar    きょうだいの「6つの力」を 見ただけで、あそぶ 子が かわらないか
 *  words    いちばん 大きい 数は「おぼえた たんご」（改善ループ 31）。30日 たって 思い出せる 割合が 下がっても・まちがえても へらないか
 *  limit    1日の 回数を かえたら、すぐ 上の「上限」も かわるか
 *  notice   2人めの 子を 編集・保存 → 「保存しました」が 画面の 中に 見えるか
 *  first    登録 → 子どもを 追加 → つぎに する こと（あそびはじめる ボタン）が 画面の 中に あるか
 *  broken   ようすが 読めない（500）とき「まだお子さまが登録されていません」と いわないか
 *  pdf      暗証番号の 時間が きれてから 学習レポートを ひらく → 英語まじりの JSON では なく 暗証番号の 画面か
 *  active   おうちの方の ページを つかって いる とちゅうで、10分で しめ出されないか
 *  logout   電波が ない ときの ログアウトで、できて いないのに できた ように 見せないか
 *  race     きょうだい 2人の 回数を つづけて かえる → りょうほう のこるか
 *  guide    2人めの きょうだいにも はじめての 案内が 出るか
 *  face     子どもが えらんだ 顔が マップの ステータスと ランキングに 出るか
 *  family   ランキングの「フレンド」（フレンドを ふやす 画面は ない）に きょうだいが 出るか
 *  mail     メールを 送れない サーバーで「お送りしました」と いわないか（べつの サーバーを たてる。--base の ときは とばす）
 */
import { mkdirSync } from "node:fs";
import path from "node:path";
import { PrismaClient } from "@prisma/client";
import type { Page } from "playwright";
import { chromium, LAUNCH_OPTS } from "./lib/browserLaunch";
import { getLesson, itemsOfLesson } from "@/lib/curriculum";
import { hashSecret } from "@/lib/auth/password";
import { FAKE_MEDIA, callLog } from "./lib/e2eRobot";
import { startServer, stopServer, waitForServer } from "./lib/checkKit";
import { argOf, checkServerEnv, ensureServer, freePort } from "./lib/checkServer";

const OUT = path.resolve(argOf("out", ".tmp/loop6")!);
const ONLY = argOf("only")?.split(",");
const DAY = 86_400_000;
const PIN = "2468";
const results: { name: string; ok: boolean }[] = [];
const check = (name: string, ok: boolean, detail: string) => { results.push({ name, ok }); console.log(`${ok ? "✔" : "✖"} ${name}: ${detail}`); };
const day = (off: number) => new Date(Date.now() + off * DAY).toLocaleDateString("sv-SE", { timeZone: "Asia/Tokyo" });

interface Kid { nickname: string; cleared: number; avatar?: string; coins?: number }

async function main() {
  mkdirSync(OUT, { recursive: true });
  const server = await ensureServer(3780, "loop6");
  const db = new PrismaClient({ datasources: { db: { url: server.db! } } });
  const browser = await chromium.launch(LAUNCH_OPTS);
  let seq = 0;
  const newPage = async () => {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: "ja-JP", timezoneId: "Asia/Tokyo" });
    await ctx.addInitScript({ content: FAKE_MEDIA });
    return { ctx, page: await ctx.newPage() };
  };
  const post = (page: Page, url: string, body: unknown, method = "POST") => page.evaluate(async ([u, b, m]) => (await fetch(u as string, { method: m as string, headers: { "content-type": "application/json" }, body: JSON.stringify(b) })).status, [url, body, method] as const);
  const me = (page: Page) => page.evaluate(async () => (await fetch("/api/auth/me")).json()) as Promise<{ selectedChildId: string | null; pinUnlocked: boolean; loggedIn: boolean }>;
  const open = (page: Page, url: string) => page.goto(server.base + url, { waitUntil: "domcontentloaded" });
  const shot = (page: Page, name: string, fullPage = false) => page.screenshot({ path: path.join(OUT, `${name}.png`), fullPage });
  const text = (page: Page) => page.evaluate(() => document.body.innerText);
  const parentReady = (page: Page) => page.getByRole("heading", { name: "お子さまのようす" }).waitFor({ timeout: 45_000 });
  const mapReady = (page: Page) => page.getByLabel("ステータスボード").waitFor({ timeout: 60_000 });
  /** いま 見えて いる 画面の 中に ぜんぶ 入って いるか */
  const inView = async (page: Page, loc: ReturnType<Page["locator"]>) => {
    const b = await loc.first().boundingBox({ timeout: 8000 }).catch(() => null);
    const h = page.viewportSize()!.height;
    return { ok: !!b && b.y >= 0 && b.y + b.height <= h, y: b ? Math.round(b.y) : null };
  };
  const typePin = async (page: Page) => { for (const d of PIN) await page.getByRole("button", { name: `数字 ${d}`, exact: true }).click(); };

  const family = async (kids: Kid[], unlock = true) => {
    const email = `loop6-${Date.now()}-${seq++}@example.com`;
    const password = "loop6-pass-1234";
    const [passwordHash, pinHash] = await Promise.all([hashSecret(password), hashSecret(PIN)]);
    const parent = await db.parent.create({ data: { email, passwordHash, pinHash, settings: {} } });
    const ids: string[] = [];
    for (const kid of kids) {
      const u = await db.user.create({ data: { parentId: parent.id, nickname: kid.nickname, schoolGrade: 2, avatarCharacter: kid.avatar ?? "kiko", friendCode: `L6${seq++}-${Date.now() % 1_000_000}`, streakDays: 2, longestStreak: 2, lastStudyDate: day(-1), createdAt: new Date(Date.now() - 1_000_000 + seq * 1000) } });
      ids.push(u.id);
      await db.lessonProgress.createMany({ data: Array.from({ length: kid.cleared }, (_, i) => ({ userId: u.id, lessonNo: i + 1, status: "COMPLETED" as const, completedAt: new Date(Date.now() - DAY), completedOn: day(-1), quizScore: 1, speedListeningBest: 1 })) });
      if (kid.coins) await db.coinLedger.create({ data: { userId: u.id, amount: kid.coins, reason: "LESSON_COMPLETE", idempotencyKey: `loop6-${u.id}` } });
    }
    const { ctx, page } = await newPage();
    await page.goto(`${server.base}/login`, { waitUntil: "networkidle" });
    const login = await post(page, "/api/auth/login", { email, password });
    if (login !== 200) throw new Error(`login ${login}`);
    if (ids[0]) await post(page, `/api/children/${ids[0]}/select`, {});
    if (unlock) await post(page, "/api/parent/verify-pin", { pin: PIN });
    return { ctx, page, ids, parentId: parent.id, email, password };
  };
  const card = (page: Page, name: string) => page.locator("article").filter({ has: page.getByRole("heading", { name: `${name} さん` }) });
  /** 暗証番号を 入れてから min 分 たった ことに する */
  const agePin = (parentId: string, min: number) => db.session.updateMany({ where: { parentId }, data: { pinVerifiedAt: new Date(Date.now() - min * 60_000) } });

  const run = async (name: string, fn: () => Promise<void>) => {
    if (ONLY && !ONLY.includes(name)) return;
    console.log(`▶ ${name}`);
    await fn().catch((e) => check(name, false, `とちゅうで 止まった: ${callLog(e)}`));
  };

  try {
    await run("relock", async () => {
      const f = await family([{ nickname: "ハナ", cleared: 3 }, { nickname: "ソウ", cleared: 2 }], false);
      await open(f.page, "/parent");
      await typePin(f.page);
      await parentReady(f.page);
      // 読みなおしても（PDF を ひらいて もどる など）もういちど 暗証番号は いらない
      await f.page.reload();
      const again = await parentReady(f.page).then(() => true, () => false);
      check("relock（読みなおし）", again, `おうちの方が ページを 読みなおす → ${again ? "そのまま 見られる" : "また 暗証番号"}`);
      await f.page.getByRole("link", { name: "お子さまの画面にもどる" }).click();
      await f.page.getByRole("button", { name: /ハナ/ }).first().click({ timeout: 30_000 });
      await mapReady(f.page);
      await f.page.getByRole("button", { name: /おうちの/ }).first().click();
      await f.page.waitForTimeout(3000);
      const inside = await f.page.getByRole("heading", { name: "お子さまのようす" }).count();
      const pad = await f.page.getByRole("button", { name: "数字 1", exact: true }).count();
      const del = await post(f.page, `/api/children/${f.ids[1]}`, {}, "DELETE");
      await shot(f.page, "relock");
      check("relock（子どもに わたした あと）", inside === 0 && pad > 0 && del === 403, `すぐ「おうちの方」を おす → ${inside ? "暗証番号なしで 入れた" : pad ? "暗証番号を きく" : "?"}・きょうだいを 消す API ${del}`);
      await f.ctx.close();
    });

    await run("words", async () => {
      const f = await family([{ nickname: "ハナ", cleared: 12 }]);
      const userId = f.ids[0]!;
      const at = (off: number) => new Date(Date.now() + off * DAY);
      // L1〜9 は 30日 まえ、L10〜12 は 2日 まえに 正解。L1 の 単語は きのう まちがえた
      const words = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => itemsOfLesson(getLesson(from + i)!).filter((x) => x.kind === "WORD")).flat();
      const old = words(1, 9), fresh = words(10, 12), missed = words(1, 1);
      const row = (itemId: string, correct: boolean, createdAt: Date) => ({ userId, itemId, skill: "VOCABULARY" as const, questionType: "meaning_choose", correct, createdAt });
      await db.itemResponse.createMany({ data: [...old.map((w) => row(w.id, true, at(-30))), ...fresh.map((w) => row(w.id, true, at(-2))), ...missed.map((w) => row(w.id, false, at(-1)))] });
      await db.itemMemory.createMany({ data: [...old.map((w) => ({ userId, itemId: w.id, stability: 1, difficulty: 5, reviewCount: 1, lapses: 0, accuracyEwma: 1, lastReviewedAt: at(-30) })), ...fresh.map((w) => ({ userId, itemId: w.id, stability: 1, difficulty: 5, reviewCount: 1, lapses: 0, accuracyEwma: 1, lastReviewedAt: at(-2) }))] });
      const uniq = (xs: { text: string }[]) => new Set(xs.map((x) => x.text.toLowerCase()));
      const want = uniq([...old, ...fresh]).size, gain = [...uniq(fresh)].filter((w) => !uniq(old).has(w)).length;
      await open(f.page, "/parent");
      await parentReady(f.page);
      const box = f.page.getByTestId("words-learned");
      const t = (await box.innerText()).replace(/\s+/g, " ");
      const big = await box.locator("span").first().evaluate((e) => parseFloat(getComputedStyle(e).fontSize));
      const whole = await text(f.page);
      await box.scrollIntoViewIfNeeded();
      await shot(f.page, "words");
      await card(f.page, "ハナ").getByRole("button", { name: /6つの力のレーダー/ }).click();
      const line = f.page.getByRole("img", { name: "おぼえた たんごの推移" });
      const drawn = await line.waitFor({ timeout: 20_000 }).then(() => true, () => false);
      if (drawn) await line.scrollIntoViewIfNeeded();
      await shot(f.page, "words-trend");
      check("words", t.includes(`おぼえた たんご ${want}`) && t.includes(`+${gain} こ（この1週間）`) && big >= 40 && !whole.includes("習得率") && drawn, `${t}（ほんとう ${want}・今週 ${gain}・字 ${big}px・推移の 線 ${drawn ? "あり" : "なし"}）`);
      await f.ctx.close();
    });

    // 改善ループ 33: なんども 受けて まだ 合格して いない テスト（ハナ）。2回 おちて 合格した 子（ソウ）には 出ない
    await run("stuck", async () => {
      const f = await family([{ nickname: "ハナ", cleared: 5 }, { nickname: "ソウ", cleared: 5 }]);
      const tries = (userId: string, ...passed: boolean[]) => passed.map((p, i) => ({ userId, assessmentId: "mini-1-5", source: "NORMAL" as const, score: p ? 1 : 0.5, passed: p, isFirstAttempt: i === 0, takenOn: day(0) }));
      await db.testAttempt.createMany({ data: [...tries(f.ids[0]!, false, false, false), ...tries(f.ids[1]!, false, false, true)] });
      await open(f.page, "/parent");
      await parentReady(f.page);
      const box = card(f.page, "ハナ").getByTestId("stuck-test");
      const t = (await box.innerText()).replace(/\s+/g, " ");
      const other = await card(f.page, "ソウ").getByTestId("stuck-test").count();
      await box.scrollIntoViewIfNeeded();
      await shot(f.page, "stuck");
      check("stuck", /まとめテスト（Lesson 1〜5）/.test(t) && /3回受けて/.test(t) && other === 0, `${t}・合格した 子には ${other ? "出る" : "出ない"}`);
      await f.ctx.close();
    });

    await run("radar", async () => {
      const f = await family([{ nickname: "ハナ", cleared: 3 }, { nickname: "ソウ", cleared: 8 }]);
      await open(f.page, "/parent");
      await parentReady(f.page);
      await card(f.page, "ソウ").getByRole("button", { name: /6つの力のレーダー/ }).click();
      const chart = f.page.getByRole("img", { name: /フォニックス \d+%/ }).first();
      const shown = await chart.waitFor({ timeout: 20_000 }).then(() => true, () => false);
      if (shown) await chart.scrollIntoViewIfNeeded();
      await shot(f.page, "radar");
      const m = await me(f.page);
      check("radar", shown && m.selectedChildId === f.ids[0], `ハナが あそんで いる 端末で ソウの レーダーを 見る → 図 ${shown ? "あり" : "なし"}・あそぶ 子 ${m.selectedChildId === f.ids[0] ? "ハナの まま" : "ソウに かわった"}（${new URL(f.page.url()).pathname}）`);
      await f.ctx.close();
    });

    await run("limit", async () => {
      const f = await family([{ nickname: "ハナ", cleared: 3 }]);
      await open(f.page, "/parent");
      await parentReady(f.page);
      const c = card(f.page, "ハナ");
      await c.getByLabel("1日のレッスン回数").selectOption("2");
      await c.getByText("1日 2回までにしました。").waitFor({ timeout: 15_000 });
      await f.page.waitForTimeout(1500);
      const t = await c.innerText();
      check("limit", /上限 2回/.test(t) && !/上限なし/.test(t) && /1日 2回までにしました/.test(t), `2回までに した → 「今日のレッスン」の 下は「${/上限[^\n]*/.exec(t)?.[0]}」`);
      await f.ctx.close();
    });

    await run("notice", async () => {
      const f = await family([{ nickname: "ハナ", cleared: 3 }, { nickname: "ソウ", cleared: 3 }]);
      await open(f.page, "/parent");
      await parentReady(f.page);
      const c = card(f.page, "ソウ");
      await c.getByRole("button", { name: "編集" }).click();
      await c.getByLabel("ニックネーム").fill("ソウタ");
      await c.getByRole("button", { name: "保存" }).click();
      const msg = f.page.getByText("変更を保存しました。");
      await msg.first().waitFor({ state: "attached", timeout: 15_000 });
      await f.page.waitForTimeout(1200);
      const v = await inView(f.page, msg);
      const head = await inView(f.page, f.page.getByRole("heading", { name: "ソウタ さん" }));
      await shot(f.page, "notice");
      check("notice", v.ok && head.ok, `「変更を保存しました。」の 位置 y=${v.y}・編集した 子の 名前 y=${head.y}（画面 0〜844）`);
      await f.ctx.close();
    });

    await run("first", async () => {
      const { ctx, page } = await newPage();
      await page.goto(`${server.base}/register`, { waitUntil: "networkidle" });
      await page.getByLabel("メールアドレス").fill(`loop6-first-${Date.now()}@example.com`);
      await page.getByLabel("パスワード", { exact: true }).fill("loop6-pass-1234");
      await page.getByLabel("パスワード（確認）").fill("loop6-pass-1234");
      await page.getByLabel("暗証番号", { exact: true }).fill(PIN);
      await page.getByLabel("暗証番号（確認）").fill(PIN);
      await page.getByRole("button", { name: "登録する" }).click();
      await page.getByLabel("ニックネーム").fill("ハナ", { timeout: 45_000 });
      await page.getByRole("radio", { name: "1年", exact: true }).check({ force: true }); // loop153
      await page.getByRole("button", { name: "追加する" }).click();
      await page.getByRole("heading", { name: "ハナ さん" }).waitFor({ timeout: 30_000 });
      await page.waitForTimeout(1500);
      await shot(page, "first");
      const go = page.getByTestId("start-playing");
      const v = await inView(page, go);
      const head = await inView(page, page.getByRole("heading", { name: "ハナ さん" }));
      let played = false;
      if (v.ok) { await go.click(); played = await page.waitForURL(/\/(who|map)/, { timeout: 20_000 }).then(() => true, () => false); }
      check("first", v.ok && head.ok && played, `子どもを 追加した あと 画面の 中に はじめる ボタン ${v.ok ? "あり" : "なし"}（y=${v.y}）・追加した 子 y=${head.y} → ${new URL(page.url()).pathname}`);
      await ctx.close();
    });

    await run("broken", async () => {
      const f = await family([{ nickname: "ハナ", cleared: 3 }]);
      await f.ctx.route("**/api/parent/overview", (r) => r.fulfill({ status: 500, contentType: "application/json", body: JSON.stringify({ success: false, ok: false, error: "エラーが発生しました。時間をおいてもう一度お試しください。", code: "SERVER_ERROR" }) }));
      await open(f.page, "/parent");
      await f.page.getByText("エラーが発生しました").first().waitFor({ timeout: 30_000 });
      const t = await text(f.page);
      await shot(f.page, "broken");
      const none = /まだお子さまが登録されていません/.test(t) || /0 \/ 6人/.test(t);
      const retry = await f.page.getByRole("button", { name: /もう一度読み込む/ }).count();
      check("broken", !none && retry > 0, `ようすが 読めない → ${none ? "「まだお子さまが登録されていません」と 出る" : "登録が きえた ようには 見えない"}・「もう一度読み込む」${retry ? "あり" : "なし"}`);
      await f.ctx.close();
    });

    await run("pdf", async () => {
      const f = await family([{ nickname: "ハナ", cleared: 3 }]);
      await open(f.page, "/parent");
      await parentReady(f.page);
      await agePin(f.parentId, 30);
      const [tab] = await Promise.all([f.ctx.waitForEvent("page"), card(f.page, "ハナ").getByRole("link", { name: /学習レポート/ }).first().click()]);
      await tab.waitForLoadState("domcontentloaded");
      await tab.waitForTimeout(3000);
      const t = await text(tab);
      const pad = await tab.getByRole("button", { name: "数字 1", exact: true }).count();
      await shot(tab, "pdf");
      check("pdf", pad > 0 && !/"success"/.test(t), `30分 あとに 学習レポートを おす → ${pad ? "暗証番号の 画面" : `「${t.slice(0, 80)}」`}`);
      await f.ctx.close();
    });

    await run("active", async () => {
      const f = await family([{ nickname: "ハナ", cleared: 3 }]);
      await open(f.page, "/parent");
      await parentReady(f.page);
      // 9分め に 設定を かえ、その 5分 あとに また かえる（ずっと つかって いる）
      await agePin(f.parentId, 9);
      const c = card(f.page, "ハナ");
      await c.getByLabel("1日のレッスン回数").selectOption("2");
      await c.getByText("1日 2回までにしました。").waitFor({ timeout: 15_000 });
      const s = await db.session.findFirstOrThrow({ where: { parentId: f.parentId }, orderBy: { createdAt: "desc" } });
      const ageMin = (Date.now() - s.pinVerifiedAt!.getTime()) / 60_000;
      await agePin(f.parentId, ageMin + 5);
      const st = await post(f.page, "/api/parent/settings", { dailyLessonLimit: { childId: f.ids[0], limit: 3 } }, "PATCH");
      // はなれて いた（30分）なら しまる
      await agePin(f.parentId, 30);
      const away = await post(f.page, "/api/parent/settings", { dailyLessonLimit: { childId: f.ids[0], limit: 4 } }, "PATCH");
      check("active", st === 200 && away === 403, `9分めに 操作 → 14分めの 操作 ${st}（200 なら つづけられる）・30分 はなれた あと ${away}`);
      await f.ctx.close();
    });

    await run("logout", async () => {
      const f = await family([{ nickname: "ハナ", cleared: 3 }]);
      await open(f.page, "/parent");
      await parentReady(f.page);
      await f.ctx.route("**/api/auth/logout", (r) => r.abort());
      await f.page.getByRole("button", { name: "ログアウト" }).click();
      await f.page.waitForTimeout(3500);
      const p = new URL(f.page.url()).pathname;
      const t = await text(f.page);
      const said = /ログアウトできませんでした/.test(t);
      check("logout", p === "/parent" && said, `電波なしで ログアウト → ${p}・「ログアウトできませんでした」${said ? "あり" : "なし"}（ほんとうは ログイン中 ${(await me(f.page)).loggedIn}）`);
      await f.ctx.close();
    });

    await run("race", async () => {
      let lost = 0;
      const f = await family([{ nickname: "ハナ", cleared: 1 }, { nickname: "ソウ", cleared: 1 }, { nickname: "ユイ", cleared: 1 }]);
      for (let i = 0; i < 10; i++) {
        await db.parent.update({ where: { id: f.parentId }, data: { settings: {} } });
        await f.page.evaluate(async (ids) => { await Promise.all(ids.map((childId) => fetch("/api/parent/settings", { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify({ dailyLessonLimit: { childId, limit: 2 } }) }))); }, f.ids);
        const s = (await db.parent.findUniqueOrThrow({ where: { id: f.parentId } })).settings as { dailyLessonLimits?: Record<string, number> };
        if (Object.keys(s.dailyLessonLimits ?? {}).length !== 3) lost++;
      }
      check("race", lost === 0, `きょうだい 3人の 回数を 同時に かえる × 10 → どれかが きえた ${lost}回`);
      await f.ctx.close();
    });

    await run("guide", async () => {
      const f = await family([{ nickname: "ハナ", cleared: 0 }, { nickname: "ソウ", cleared: 0 }]);
      const guide = f.page.getByTestId("first-guide");
      await open(f.page, "/map");
      await mapReady(f.page);
      const a = await guide.waitFor({ timeout: 8000 }).then(() => true, () => false);
      await guide.getByRole("button", { name: "とじる" }).click();
      await f.page.reload();
      await mapReady(f.page);
      await f.page.waitForTimeout(2000);
      const closed = (await guide.count()) === 0;
      await post(f.page, `/api/children/${f.ids[1]}/select`, {});
      await open(f.page, "/map");
      await mapReady(f.page);
      const b = await guide.waitFor({ timeout: 8000 }).then(() => true, () => false);
      check("guide", a && closed && b, `1人め ${a ? "出る" : "出ない"}・とじたら ${closed ? "もう 出ない" : "また 出る"}・2人め ${b ? "出る" : "出ない"}`);
      await f.ctx.close();
    });

    await run("face", async () => {
      const f = await family([{ nickname: "ハナ", cleared: 3, avatar: "riko", coins: 5000 }]);
      // Portrait は <svg role="img" aria-label="riko">。それぞれの いちばん はじめの 顔
      await open(f.page, "/map");
      await mapReady(f.page);
      const mapFace = await f.page.locator('section[aria-label="ステータスボード"] svg[role="img"]').first().getAttribute("aria-label");
      await f.page.getByLabel("ステータスボード").scrollIntoViewIfNeeded();
      await f.page.waitForTimeout(1500);
      await shot(f.page, "face-map");
      await open(f.page, "/ranking");
      await f.page.getByText("（じぶん）").or(f.page.getByText("（自分）")).first().waitFor({ timeout: 30_000 });
      const rankFace = await f.page.locator("ol li").filter({ hasText: /（じぶん）|（自分）/ }).locator('svg[role="img"]').first().getAttribute("aria-label");
      await shot(f.page, "face-ranking");
      check("face", mapFace === "riko" && rankFace === "riko", `リコを えらんだ 子 → マップ ${mapFace}・ランキング ${rankFace}`);
      await f.ctx.close();
    });

    await run("family", async () => {
      const f = await family([{ nickname: "ハナ", cleared: 3, coins: 40 }, { nickname: "ソウ", cleared: 3, coins: 70 }]);
      const other = await family([{ nickname: "ヨソ", cleared: 3, coins: 90 }]);
      await open(f.page, "/ranking");
      await f.page.getByRole("button", { name: /フレンド|かぞく/ }).click();
      await f.page.waitForTimeout(2500);
      const t = await f.page.locator("ol").first().innerText();
      await shot(f.page, "family");
      check("family", /ハナ/.test(t) && /ソウ/.test(t) && !/ヨソ|ヨ〇〇/.test(t), `「${t.replace(/\s+/g, " ").slice(0, 80)}」`);
      await f.ctx.close();
      await other.ctx.close();
    });

    if (!argOf("base")) await run("mail", async () => {
      const port = await freePort(3795);
      const s = startServer(port, { ...checkServerEnv(server.db, port, path.join(process.cwd(), ".tmp", "loop6-mail")), MAIL_PROVIDER: "" });
      try {
        const base = `http://localhost:${port}`;
        await waitForServer(s, base, 90);
        const { ctx, page } = await newPage();
        await page.goto(`${base}/forgot-password`, { waitUntil: "networkidle" });
        const input = page.getByLabel("メールアドレス");
        if (await input.count()) {
          await input.fill("loop6-nobody@example.com");
          await page.getByRole("button", { name: /再設定のメールを送る/ }).click();
          await page.waitForTimeout(3000);
        }
        const t = await text(page);
        await shot(page, "mail");
        check("mail", !/お送りしました/.test(t) && /準備中/.test(t) && (await page.getByRole("button", { name: /再設定のメールを送る/ }).count()) === 0, `メールを 送れない サーバー → 「${t.replace(/\s+/g, " ").slice(0, 160)}」`);
        await ctx.close();
      } finally { stopServer(s); }
    });
  } finally {
    await browser.close();
    await db.$disconnect();
    await server.stop();
  }
  const ng = results.filter((r) => !r.ok).length;
  console.log(`CHECK-SUMMARY: ${results.length - ng}/${results.length}`);
  process.exit(ng ? 1 : 0);
}

main().catch((e) => { console.error(callLog(e)); process.exit(1); });
