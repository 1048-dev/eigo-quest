/**
 * 改善ループ 89: AFTER-DISK.md の 2 の 表の のこり（54・52・49 の 行）を 確認用 DB（5544）と 手元の ビルドで（音なし・390px）。
 *
 *   npx tsx scripts/loop89-screens.ts            # 使いすての DB（5544）を 起動して next start（.next は ビルドずみ）
 *
 * - 54 クリアずみの レッスン 5 を もういちど:「おさらい できたね」・「まとめテストへ」が 出ない・コインが ふえない
 * - 54 ごうかくずみの まとめテスト（mini-1-5）を もういちど: もう ひらいた レッスンを「ひらいた！」と いわない
 * - 52 1日 1回に して レッスンを 1つ クリア:「きょうの レッスンは ここまで」・「つぎのレッスンへ」が ない・マップが「あしたまで まってね」
 * - 49 べつの 画面で キャラクターを かえる → おうちの方の「編集」で 名前だけ 保存 → キャラクターが そのまま
 * スクリーンショットは .tmp/loop89
 */
import { mkdirSync } from "node:fs";
import path from "node:path";
import { PrismaClient } from "@prisma/client";
import { request, type APIRequestContext } from "playwright";
import { chromium, LAUNCH_OPTS } from "./lib/browserLaunch";
import { FAKE_MEDIA, playLesson } from "./lib/e2eRobot";
import { lessonOracle, playTestProd } from "./lib/prodRobot";
import { hashSecret } from "@/lib/auth/password";
import { ASSESSMENTS, getLesson } from "@/lib/curriculum";
import { buildLessonFlow } from "@/lib/curriculum/questions";
import { localDate } from "@/lib/domain/dates";
import { ensureServer } from "./lib/checkServer";

const OUT = path.resolve(".tmp/loop89");
const day = (off: number) => localDate(new Date(Date.now() + off * 86_400_000));
const NAV_OFF = "nav.fixed.bottom-0, nav.fixed.bottom-0 * { pointer-events: none !important; }";

let ng = 0;
const check = (ok: boolean, what: string) => { if (!ok) ng++; console.log(`${ok ? "✔" : "✖"} ${what}`); };

async function main() {
  mkdirSync(OUT, { recursive: true });
  const server = await ensureServer(3789, "loop89");
  const db = new PrismaClient({ datasources: { db: { url: server.db! } } });
  const apis: APIRequestContext[] = [];
  try {
    const stamp = Date.now();
    const password = "loop89-pass-1234", pin = "1357";
    const [passwordHash, pinHash] = await Promise.all([hashSecret(password), hashSecret(pin)]);
    const family = async (tag: string) => {
      const email = `loop89-${tag}-${stamp}@example.com`;
      const parent = await db.parent.create({ data: { email, passwordHash, pinHash, settings: {} } });
      const api = await request.newContext({ baseURL: server.base });
      apis.push(api);
      const r = await api.post("/api/auth/login", { data: { email, password } });
      check(r.status() === 200, `ログイン（${tag}）`);
      return { parent, api };
    };
    const kid = async (parentId: string, key: string, grade: number, cleared: number) => {
      const u = await db.user.create({ data: { parentId, nickname: key, schoolGrade: grade, friendCode: `L89${key}-${stamp % 100000}`, coins: 300, streakDays: 3, longestStreak: 5, lastStudyDate: day(-1) } });
      await db.lessonProgress.createMany({ data: Array.from({ length: cleared }, (_, n) => ({ userId: u.id, lessonNo: n + 1, status: "COMPLETED" as const, completedAt: new Date(Date.now() - 9 * 86_400_000), completedOn: day(-9), quizScore: 0.9, speedListeningBest: 0.8 })) });
      const gates = ASSESSMENTS.filter((a) => (a.kind === "MINI" || a.kind === "BOSS") && a.rangeEnd <= cleared);
      await db.testAttempt.createMany({ data: gates.map((a) => ({ userId: u.id, assessmentId: a.id, source: "NORMAL" as const, score: 0.9, passed: true, isFirstAttempt: true, takenOn: day(-9), createdAt: new Date(Date.now() - 9 * 86_400_000) })) });
      return u;
    };

    const browser = await chromium.launch(LAUNCH_OPTS);
    const open = async (api: APIRequestContext, url: string) => {
      const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: "ja-JP", timezoneId: "Asia/Tokyo", storageState: await api.storageState() });
      ctx.setDefaultTimeout(60_000);
      await ctx.addInitScript({ content: FAKE_MEDIA });
      const page = await ctx.newPage();
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message.slice(0, 160)));
      page.on("response", (r) => { if (r.status() >= 500) errors.push(`${r.status()} ${new URL(r.url()).pathname}`); });
      await page.goto(`${server.base}${url}`, { waitUntil: "domcontentloaded", timeout: 120_000 });
      await page.addStyleTag({ content: NAV_OFF }).catch(() => {});
      return { ctx, page, errors };
    };
    const lessonKinds = (n: number) => buildLessonFlow(getLesson(n)!).map((s) => s.kind);

    try {
      const { parent, api } = await family("a");
      // 54 クリアずみの レッスン 5 を もういちど（ミオ・1年・L5 まで・mini-1-5 ごうかくずみ）
      const mio = await kid(parent.id, "ミオ", 1, 5);
      // ほんとうの 子と おなじ: はじめての クリアで かいわの +5 は もう もらった・きょうは もう べんきょうした（れんぞくの コインなし）
      await db.coinLedger.createMany({ data: [1, 2, 3, 4, 5].map((n) => ({ userId: mio.id, amount: 5, reason: "CONVERSATION_FINISHED" as const, multiplier: 1, refType: "conversation", refId: `${n}`, idempotencyKey: `${mio.id}:conversation:${n}:CONVERSATION_FINISHED:0` })) });
      await db.user.update({ where: { id: mio.id }, data: { lastStudyDate: day(0) } });
      await api.post(`/api/children/${mio.id}/select`, { data: {} });
      {
        const before = (await db.user.findUnique({ where: { id: mio.id } }))!.coins;
        const { ctx, page, errors } = await open(api, "/lesson/5");
        const r = await playLesson(page, 5, lessonKinds(5), lessonOracle(5));
        await page.waitForTimeout(1500);
        const text = await page.locator("body").innerText();
        const again = await page.getByTestId("lesson-again").isVisible().catch(() => false);
        const after = (await db.user.findUnique({ where: { id: mio.id } }))!.coins;
        check(r.resultTitle === "Lesson 5 クリア！" && again, `54 L5 を もういちど:「${r.resultTitle}」・「おさらい できたね」${again ? "あり" : "なし"}`);
        check(!/まとめテストへ|ボスに いどむ/.test(text), `54 L5 を もういちど:「まとめテストへ」${/まとめテストへ/.test(text) ? "出た" : "出ない"}`);
        check(after === before, `54 L5 を もういちど: コイン ${before}→${after}（おなじ）`);
        check(errors.length === 0, `54 レッスン エラー ${errors.join(" | ") || "なし"}`);
        await page.screenshot({ path: path.join(OUT, "replay-l5.png"), fullPage: true });
        await ctx.close();
      }
      // 54 ごうかくずみの まとめテストを もういちど
      {
        const { ctx, page, errors } = await open(api, "/map");
        const t = await playTestProd(page, () => page.goto(`${server.base}/test/mini-1-5`, { waitUntil: "domcontentloaded" }));
        await page.waitForTimeout(1500);
        const text = await page.locator("body").innerText();
        check(/ごうかく/.test(t.title), `54 mini-1-5 を もういちど:「${t.title}」${t.rate}`);
        check(!/がひらいた|が ひらいた/.test(text), `54 mini-1-5 を もういちど:「ひらいた！」${/ひらいた/.test(text) ? `出た（${t.unlock || text.match(/.{0,20}ひらいた.{0,10}/)?.[0]}）` : "出ない"}`);
        check(errors.length === 0, `54 テスト エラー ${errors.join(" | ") || "なし"}`);
        await page.screenshot({ path: path.join(OUT, "retake-mini-1-5.png"), fullPage: true });
        await ctx.close();
      }

      // 52 1日 1回（ソラ・1年・L5 まで → L6 を クリア）
      const sora = await kid(parent.id, "ソラ", 1, 5);
      await db.parent.update({ where: { id: parent.id }, data: { settings: { dailyLessonLimits: { [sora.id]: 1 } } } });
      await api.post(`/api/children/${sora.id}/select`, { data: {} });
      {
        const { ctx, page, errors } = await open(api, "/lesson/6");
        const r = await playLesson(page, 6, lessonKinds(6), lessonOracle(6));
        await page.waitForTimeout(1500);
        const text = await page.locator("body").innerText();
        const dayDone = await page.getByTestId("lesson-day-done").isVisible().catch(() => false);
        check(r.resultTitle === "Lesson 6 クリア！" && dayDone, `52 1日 1回: 「${r.resultTitle}」・「きょうの レッスンは ここまで」${dayDone ? "あり" : "なし"}`);
        check(!/つぎのレッスンへ/.test(text), `52 1日 1回:「つぎのレッスンへ」${/つぎのレッスンへ/.test(text) ? "出た" : "出ない"}`);
        await page.screenshot({ path: path.join(OUT, "daylimit-result.png"), fullPage: true });
        await page.goto(`${server.base}/map`, { waitUntil: "domcontentloaded" });
        await page.getByText("きょうの クエスト").first().waitFor({ timeout: 60_000 }).catch(() => {});
        // ふくしゅうクエスト（テスト）は 1日の 回数に かぞえない → 「しゅっぱつ！」が あれば テストへ。あたらしい レッスンへ さそわない
        const quest = (await page.locator("p:text(\"きょうの クエスト\")").locator("xpath=../..").innerText().catch(() => "")).replace(/\s+/g, " ");
        const toLesson = await page.locator("a[href^=\"/lesson/\"]").evaluateAll((as) => as.filter((a) => /しゅっぱつ/.test(a.textContent ?? "")).length);
        const waitShown = await page.getByText(/あしたまで/).count();
        check(toLesson === 0 && (waitShown > 0 || /ふくしゅう/.test(quest)), `52 1日 1回: マップの きょうの クエスト「${quest.slice(0, 60)}」・あたらしい レッスンへの「しゅっぱつ！」${toLesson}・「あしたまで」${waitShown}`);
        const r7 = await api.get("/api/lessons/7");
        const t7 = await r7.text();
        check(/DAILY_LIMIT/.test(t7), `52 /api/lessons/7 → ${r7.status()}・DAILY_LIMIT ${/DAILY_LIMIT/.test(t7) ? "あり" : "なし"}`);
        check(errors.length === 0, `52 エラー ${errors.join(" | ") || "なし"}`);
        await page.screenshot({ path: path.join(OUT, "daylimit-map.png") });
        await ctx.close();
      }

      // 49 べつの 画面で キャラクターを かえる → おうちの方の「編集」で 名前だけ 保存（ひとりっ子の 家）
      {
        const fb = await family("b");
        const haru = await kid(fb.parent.id, "ハル", 3, 20);
        await db.user.update({ where: { id: haru.id }, data: { avatarCharacter: "riko" } });
        await fb.api.post(`/api/children/${haru.id}/select`, { data: {} });
        check((await fb.api.post("/api/parent/verify-pin", { data: { pin } })).status() === 200, "49 PIN");
        const { ctx, page, errors } = await open(fb.api, "/parent");
        await page.getByRole("button", { name: "編集" }).first().waitFor({ timeout: 60_000 });
        // ページを ひらいた あとで、子どもが じぶんの 端末で キャラクターを かえる
        const av = await fb.api.patch(`/api/children/${haru.id}/avatar`, { data: { avatarCharacter: "kiko" } });
        check(av.status() === 200, `49 子どもの 画面で キャラクター → kiko（${av.status()}）`);
        await page.getByRole("button", { name: "編集" }).first().click();
        const form = page.getByRole("form", { name: "ハルさんの情報を編集" });
        await form.waitFor();
        await form.getByLabel("ニックネーム").fill("ハルト");
        await form.getByRole("button", { name: "保存" }).click();
        await page.getByText("ハルト").first().waitFor({ timeout: 30_000 });
        const saved = await db.user.findUnique({ where: { id: haru.id } });
        check(saved?.nickname === "ハルト" && saved?.avatarCharacter === "kiko", `49 名前だけ 保存: 名前 ${saved?.nickname}・キャラクター ${saved?.avatarCharacter}（kiko の まま）`);
        check(errors.length === 0, `49 エラー ${errors.join(" | ") || "なし"}`);
        await page.screenshot({ path: path.join(OUT, "parent-edit-name.png"), fullPage: true });
        await ctx.close();
      }
    } finally { await browser.close(); }
  } finally {
    for (const a of apis) await a.dispose();
    await db.$disconnect();
    await server.stop();
  }
  console.log(ng === 0 ? "\nぜんぶ OK" : `\nNG ${ng}`);
  process.exitCode = ng === 0 ? 0 : 1;
}

main().catch((e) => { console.error(e); process.exitCode = 1; });
