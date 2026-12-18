/**
 * 改善ループ 86: AFTER-DISK.md の 2 の 表の うち「ほんとうの DB で はじめて うごく 問いあわせ」を、確認用 DB（5544）と 手元の ビルドで。
 *
 *   npx tsx scripts/loop86-db.ts                 # 使いすての DB（5544）を 起動して next start（.next は ビルドずみ）
 *   npx tsx scripts/loop86-db.ts --base http://localhost:3000 --db <5544 の URL>
 *
 * 62: アリーナを 6わり より 下で 2回 → 6わり いじょうで 1回 → 3回めに 🪙15（score: { gte } の count）
 * 61: きょうだいの「こんしゅうの コイン」に おためしから ひきついだ コインが 入らない
 * 59: クリアずみの レッスンを もういちど → その日が「この1週間」の「復習」・「学習した日」（loadLessonDays）
 * 83: L350 まで クリアした 子の「この1週間」「これから」に 日本語の 見出し（5W1H）
 * 56: LINE 未設定の おうちの方の ページに「LINE と連携すると」が 出ない
 * おうちの方の ページ（390px・320px）と ランキングの スクリーンショットを .tmp/loop86 に（音は 出さない）
 */
import { mkdirSync } from "node:fs";
import path from "node:path";
import { PrismaClient } from "@prisma/client";
import { request } from "playwright";
import { chromium, LAUNCH_OPTS } from "./lib/browserLaunch";
import { hashSecret } from "@/lib/auth/password";
import { ALL_ITEMS, ASSESSMENTS, getAssessment } from "@/lib/curriculum";
import { buildTestQuestions } from "@/lib/curriculum/questions";
import { localDate } from "@/lib/domain/dates";
import { SELF_SPOKEN } from "@/lib/speech/pronunciation";
import { ensureServer } from "./lib/checkServer";

const OUT = path.resolve(".tmp/loop86");
const day = (off: number) => localDate(new Date(Date.now() + off * 86_400_000));

let ng = 0;
const check = (ok: boolean, what: string) => { if (!ok) ng++; console.log(`${ok ? "✔" : "✖"} ${what}`); };

async function main() {
  mkdirSync(OUT, { recursive: true });
  const server = await ensureServer(3786, "loop86");
  const db = new PrismaClient({ datasources: { db: { url: server.db! } } });
  const api = await request.newContext({ baseURL: server.base });
  try {
    const stamp = Date.now();
    const email = `loop86-${stamp}@example.com`, password = "loop86-pass-1234", pin = "2468";
    const [passwordHash, pinHash] = await Promise.all([hashSecret(password), hashSecret(pin)]);
    const parent = await db.parent.create({ data: { email, passwordHash, pinHash, settings: {} } });
    const kid = async (key: string, grade: number, cleared: number) => {
      const u = await db.user.create({ data: { parentId: parent.id, nickname: key, schoolGrade: grade, friendCode: `L86${key}-${stamp % 100000}`, coins: 300, streakDays: 3, longestStreak: 5, lastStudyDate: day(-1) } });
      // クリアは 8日 より まえ（この1週間に 入らない）→ きょうの おさらいだけが「この1週間」に 出る はず
      await db.lessonProgress.createMany({ data: Array.from({ length: cleared }, (_, n) => ({ userId: u.id, lessonNo: n + 1, status: "COMPLETED" as const, completedAt: new Date(Date.now() - 9 * 86_400_000), completedOn: day(-9), quizScore: 0.9, speedListeningBest: 0.8 })) });
      const gates = ASSESSMENTS.filter((a) => (a.kind === "MINI" || a.kind === "BOSS") && a.rangeEnd <= cleared);
      await db.testAttempt.createMany({ data: gates.map((a) => ({ userId: u.id, assessmentId: a.id, source: "NORMAL" as const, score: 0.9, passed: true, isFirstAttempt: true, takenOn: day(-9), createdAt: new Date(Date.now() - 9 * 86_400_000) })) });
      return u;
    };
    const ken = await kid("ケン", 3, 60);   // アリーナ・おさらい
    const mio = await kid("ミオ", 3, 350);  // 83 の 単元名
    const sora = await kid("ソラ", 1, 10);  // ひきついだ コイン
    // 61: ソラは おためしから 500 ひきついだ ＋ こんしゅう 20。ミオは こんしゅう 30
    await db.coinLedger.createMany({ data: [
      { userId: sora.id, amount: 500, reason: "TRIAL_CARRY_OVER", idempotencyKey: `l86-carry-${stamp}` },
      { userId: sora.id, amount: 20, reason: "LESSON_COMPLETE", idempotencyKey: `l86-s-${stamp}` },
      { userId: mio.id, amount: 30, reason: "LESSON_COMPLETE", idempotencyKey: `l86-m-${stamp}` },
    ] });

    const post = async (url: string, data: unknown) => {
      const r = await api.post(url, { data });
      const body = await r.json().catch(() => ({}));
      if (!r.ok()) console.log(`  ${r.status()} ${url} ${JSON.stringify(body).slice(0, 200)}`);
      return { status: r.status(), body };
    };
    check((await post("/api/auth/login", { email, password })).status === 200, "ログイン");

    // ---- 62 アリーナ（ケン）
    check((await post(`/api/children/${ken.id}/select`, {})).status === 200, "ケンを えらぶ");
    const arena = ASSESSMENTS.filter((a) => a.kind === "ARENA" && a.rangeEnd <= 60).at(-1)!;
    const coinsOf: number[] = [];
    for (const round of [0, 1, 2]) {
      const s = await post(`/api/tests/${arena.id}/start`, {});
      const local = buildTestQuestions(getAssessment(arena.id)!, { seed: s.body.seed, memories: new Map() });
      const same = local.length === s.body.questions.length && local.every((q, i) => q.id === s.body.questions[i].id);
      if (!same) { check(false, `${arena.id} seed から 作った 問題が サーバーと ちがう（${local.length} / ${s.body.questions?.length}）`); break; }
      const right = round === 2;
      const answers = local.map((q) => ({ questionId: q.id, responseMs: 2500, value: !right ? "x" : q.type === "speak" ? SELF_SPOKEN : q.answer }));
      const r = await post(`/api/tests/${arena.id}/submit`, { seed: s.body.seed, learnerRef: s.body.learnerRef, answers });
      const arenaCoins = (r.body.reward?.coins ?? []).filter((c: { labelJa: string }) => /アリーナ/.test(c.labelJa)).reduce((a: number, c: { amount: number }) => a + c.amount, 0);
      coinsOf.push(arenaCoins);
      console.log(`  アリーナ ${round + 1}回め: score ${r.body.score} reward ${JSON.stringify(r.body.reward)}`);
    }
    check(coinsOf.length === 3 && coinsOf[0] === 0 && coinsOf[1] === 0 && coinsOf[2] === 15, `62 アリーナ 2回 6わり 下 → 3回めに 15（${coinsOf.join("・")}）`);

    // ---- 59 クリアずみの レッスン 3 を もういちど（ケン）
    const items3 = ALL_ITEMS.filter((i) => i.lessonNo === 3).slice(0, 6);
    const lessonRes = await api.get("/api/lessons/3");
    const ref = ((await lessonRes.json().catch(() => ({}))) as { learnerRef?: string }).learnerRef;
    const done = await post("/api/lessons/3/complete", { quizScore: 1, learnerRef: ref, logs: items3.map((i) => ({ itemId: i.id, skill: i.skills[0] ?? "VOCABULARY", questionType: "choice_meaning", correct: true, responseMs: 2000 })) });
    check(done.status === 200 && done.body.ok, `59 L3 を もういちど クリア（${done.body.again ? "again" : "again なし"}）`);

    // ---- 61 ランキング（ソラ）
    await post(`/api/children/${sora.id}/select`, {});
    const rank = await (await api.get("/api/ranking?scope=friends&metric=coins")).json() as { rows: { nickname: string; value: number; me?: boolean }[] };
    console.log(`  ランキング: ${JSON.stringify(rank.rows)}`);
    const soraRow = rank.rows.find((r) => r.nickname === "ソラ");
    const mioRow = rank.rows.find((r) => r.nickname === "ミオ");
    check(soraRow?.value === 20 && mioRow?.value === 30, `61 こんしゅうの コイン: ソラ ${soraRow?.value}（20 の はず）・ミオ ${mioRow?.value}（30）`);

    // ---- おうちの方
    check((await post("/api/parent/verify-pin", { pin })).status === 200, "PIN");
    const ov = await (await api.get("/api/parent/overview")).json() as { children: { nickname: string; week: { days: { date: string; lessons: number; review: boolean }[]; studyDaysThisWeek: number; learned: { topicJa: string }[]; upcoming: { lessonNo: number; topicJa: string }[] }; weakestSkills: unknown[] }[] };
    const kenOv = ov.children.find((c) => c.nickname === "ケン")!;
    const today = kenOv.week.days.find((d) => d.date === day(0));
    check(!!today?.review && kenOv.week.studyDaysThisWeek >= 1, `59 きょうが「復習」（${JSON.stringify(today)}・学習した日 ${kenOv.week.studyDaysThisWeek}）`);
    const mioOv = ov.children.find((c) => c.nickname === "ミオ")!;
    console.log(`  ミオの これから: ${mioOv.week.upcoming.map((u) => `L${u.lessonNo} ${u.topicJa}`).join(" ／ ")}`);
    check(mioOv.week.upcoming.some((u) => /5W1H/.test(u.topicJa)), "83 L351〜 の「これから」に「5W1H」の 日本語の 見出し");
    check(mioOv.week.upcoming.every((u) => /[ぁ-んァ-ヶ一-龠]/.test(u.topicJa)), "83「これから」の 単元名 ぜんぶに 日本語");
    // 月の レポート（PDF）が できる
    const kidsMonth = day(0).slice(0, 7);
    const pdf = await api.get(`/api/parent/report?child=${mio.id}&month=${kidsMonth}`);
    const pdfBuf = await pdf.body().catch(() => Buffer.alloc(0));
    check(pdf.ok() && pdfBuf.subarray(0, 4).toString() === "%PDF", `今月の レポート PDF（${pdf.status()}・${pdfBuf.length} バイト）`);

    // ---- ブラウザ（音なし）: おうちの方 390px・320px、ランキング
    const browser = await chromium.launch(LAUNCH_OPTS);
    try {
      for (const w of [390, 320]) {
        const ctx = await browser.newContext({ viewport: { width: w, height: 844 }, isMobile: true, hasTouch: true, locale: "ja-JP", timezoneId: "Asia/Tokyo", storageState: await api.storageState() });
        const page = await ctx.newPage();
        const errors: string[] = [];
        page.on("pageerror", (e) => errors.push(e.message.slice(0, 160)));
        page.on("response", (r) => { if (r.status() >= 500) errors.push(`${r.status()} ${new URL(r.url()).pathname}`); });
        await page.goto(`${server.base}/parent`, { waitUntil: "load" });
        await page.getByText("この1週間").first().waitFor({ timeout: 45_000 });
        await page.waitForTimeout(1500);
        const text = await page.locator("body").innerText();
        check(!/LINE と連携すると/.test(text), `56 ${w}px「LINE と連携すると」が 出ない`);
        const wide = await page.evaluate(() => document.documentElement.scrollWidth);
        check(wide <= w, `${w}px おうちの方の ページが よこに はみ出さない（${wide}px）`);
        check(errors.length === 0, `${w}px エラー なし ${errors.join(" | ")}`);
        await page.screenshot({ path: path.join(OUT, `parent-${w}.png`), fullPage: true });
        await ctx.close();
      }
      // 子どもの 画面（320px）: 55 あたらしい 子の アリーナ・60 L800 を こえた 子の シールちょう・57 ステータス
      const yui = await kid("ユイ", 1, 0);
      const riku = await kid("リク", 5, 800);
      const shots: [string, string, string][] = [[yui.id, "/arena", "arena-new"], [yui.id, "/dashboard", "status-new"], [riku.id, "/stickers", "stickers-800"], [riku.id, "/dashboard", "status-800"]];
      for (const [id, url, name] of shots) {
        await post(`/api/children/${id}/select`, {});
        const ctx = await browser.newContext({ viewport: { width: 320, height: 700 }, isMobile: true, hasTouch: true, locale: "ja-JP", timezoneId: "Asia/Tokyo", storageState: await api.storageState() });
        const page = await ctx.newPage();
        const errors: string[] = [];
        page.on("pageerror", (e) => errors.push(e.message.slice(0, 160)));
        page.on("response", (r) => { if (r.status() >= 500) errors.push(`${r.status()} ${new URL(r.url()).pathname}`); });
        await page.goto(`${server.base}${url}`, { waitUntil: "load" });
        await page.waitForTimeout(5000);
        const text = await page.locator("body").innerText();
        if (name === "arena-new") check(/Lesson 30 のボス/.test(text) && /マップへ/.test(text), "55 あたらしい 子の アリーナに「Lesson 30 のボス」と「マップへ」");
        if (name === "stickers-800") {
          const w27 = await page.locator("section[aria-label='ワールド27 の シール'] h2").textContent().catch(() => null);
          check(!!w27 && /(\d+)\/\1/.test(w27), `60 L800 の 子の シールちょう ワールド27「${w27?.trim()}」`);
        }
        const wide = await page.evaluate(() => document.documentElement.scrollWidth);
        check(wide <= 320 && errors.length === 0, `${url}（${name}）320px はみ出し ${wide}px・エラー ${errors.join(" | ") || "なし"}`);
        await page.screenshot({ path: path.join(OUT, `${name}-320.png`) });
        await ctx.close();
      }
    } finally { await browser.close(); }
  } finally {
    await api.dispose();
    await db.$disconnect();
    await server.stop();
  }
  console.log(ng === 0 ? "\nぜんぶ OK" : `\nNG ${ng}`);
  process.exitCode = ng === 0 ? 0 : 1;
}

main().catch((e) => { console.error(e); process.exitCode = 1; });
