/**
 * 改善ループ 87: 320px の 画面を 確認用 DB（5544）と 手元の ビルドで（音なし）。
 *
 *   npx tsx scripts/loop87-screens.ts            # 使いすての DB（5544）を 起動して next start（.next は ビルドずみ）
 *
 * - あたらしい 子の アリーナ:「アンブラ・ドラゴン」が 1行（2行に わかれない）
 * - おうちの方の「ご利用プラン・解約・退会」: LINE と 連携して いない 家に「LINE の配信」が 出ない
 * - 60: 3年 いじょうの 子の アリーナ「ひっき」: 書く もんだいの 入力欄が 320px の 中・つぎへ すすめる ボタンが ある
 * スクリーンショットは .tmp/loop87
 */
import { mkdirSync } from "node:fs";
import path from "node:path";
import { PrismaClient } from "@prisma/client";
import { request } from "playwright";
import { chromium, LAUNCH_OPTS } from "./lib/browserLaunch";
import { hashSecret } from "@/lib/auth/password";
import { ASSESSMENTS } from "@/lib/curriculum";
import { localDate } from "@/lib/domain/dates";
import { ensureServer } from "./lib/checkServer";

const OUT = path.resolve(".tmp/loop87");
const day = (off: number) => localDate(new Date(Date.now() + off * 86_400_000));

let ng = 0;
const check = (ok: boolean, what: string) => { if (!ok) ng++; console.log(`${ok ? "✔" : "✖"} ${what}`); };

async function main() {
  mkdirSync(OUT, { recursive: true });
  const server = await ensureServer(3787, "loop87");
  const db = new PrismaClient({ datasources: { db: { url: server.db! } } });
  const api = await request.newContext({ baseURL: server.base });
  try {
    const stamp = Date.now();
    const email = `loop87-${stamp}@example.com`, password = "loop87-pass-1234", pin = "1357";
    const [passwordHash, pinHash] = await Promise.all([hashSecret(password), hashSecret(pin)]);
    const parent = await db.parent.create({ data: { email, passwordHash, pinHash, settings: {} } });
    const kid = async (key: string, grade: number, cleared: number) => {
      const u = await db.user.create({ data: { parentId: parent.id, nickname: key, schoolGrade: grade, friendCode: `L87${key}-${stamp % 100000}`, coins: 300, streakDays: 3, longestStreak: 5, lastStudyDate: day(-1) } });
      await db.lessonProgress.createMany({ data: Array.from({ length: cleared }, (_, n) => ({ userId: u.id, lessonNo: n + 1, status: "COMPLETED" as const, completedAt: new Date(Date.now() - 9 * 86_400_000), completedOn: day(-9), quizScore: 0.9, speedListeningBest: 0.8 })) });
      const gates = ASSESSMENTS.filter((a) => (a.kind === "MINI" || a.kind === "BOSS") && a.rangeEnd <= cleared);
      await db.testAttempt.createMany({ data: gates.map((a) => ({ userId: u.id, assessmentId: a.id, source: "NORMAL" as const, score: 0.9, passed: true, isFirstAttempt: true, takenOn: day(-9), createdAt: new Date(Date.now() - 9 * 86_400_000) })) });
      return u;
    };
    const yui = await kid("ユイ", 1, 0);
    const taku = await kid("タク", 4, 480);
    const post = async (url: string, data: unknown) => {
      const r = await api.post(url, { data });
      return { status: r.status(), body: await r.json().catch(() => ({})) };
    };
    check((await post("/api/auth/login", { email, password })).status === 200, "ログイン");

    const browser = await chromium.launch(LAUNCH_OPTS);
    const open = async (url: string) => {
      const ctx = await browser.newContext({ viewport: { width: 320, height: 640 }, isMobile: true, hasTouch: true, locale: "ja-JP", timezoneId: "Asia/Tokyo", storageState: await api.storageState() });
      const page = await ctx.newPage();
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message.slice(0, 160)));
      page.on("response", (r) => { if (r.status() >= 500) errors.push(`${r.status()} ${new URL(r.url()).pathname}`); });
      await page.goto(`${server.base}${url}`, { waitUntil: "load" });
      return { ctx, page, errors };
    };
    try {
      // あたらしい 子の アリーナ
      await post(`/api/children/${yui.id}/select`, {});
      {
        const { ctx, page, errors } = await open("/arena");
        const name = page.getByText("「アンブラ・ドラゴン」", { exact: true });
        await name.waitFor({ timeout: 45_000 });
        const lines = await name.evaluate((el) => el.getClientRects().length);
        check(lines === 1, `アリーナ「アンブラ・ドラゴン」が 1行（${lines}）`);
        const wide = await page.evaluate(() => document.documentElement.scrollWidth);
        check(wide <= 320 && errors.length === 0, `/arena 320px はみ出し ${wide}px・エラー ${errors.join(" | ") || "なし"}`);
        await page.screenshot({ path: path.join(OUT, "arena-new-320.png") });
        await ctx.close();
      }
      // 60 ひっき（4年・L480 まで）
      await post(`/api/children/${taku.id}/select`, {});
      {
        const arena = ASSESSMENTS.filter((a) => a.kind === "ARENA" && a.rangeEnd <= 480).at(-1)!;
        const { ctx, page, errors } = await open(`/test/${encodeURIComponent(arena.id)}?mode=WRITING`);
        const input = page.locator("form input[lang='en'], textarea").first();
        const start = page.getByRole("button", { name: /はじめる|スタート/ }).first();
        await Promise.race([input.waitFor({ timeout: 45_000 }), start.waitFor({ timeout: 45_000 })]).catch(() => {});
        if (await start.isVisible().catch(() => false)) await start.click();
        // 書く もんだいは 半分 いじょう（じゅんばんは まぜる）→ えらぶ もんだいは 1つめを おして すすむ
        const counter = page.getByText(/^\d+ \/ \d+$/).first();
        for (let i = 0; i < 12 && !(await input.isVisible().catch(() => false)); i++) {
          const before = await counter.textContent().catch(() => "");
          const choice = page.locator("[data-testid='choice-with-audio'] > button").first();
          if (!(await choice.isVisible().catch(() => false))) { await page.waitForTimeout(1000); continue; }
          await choice.click();
          for (let t = 0; t < 30; t++) {
            if (await input.isVisible().catch(() => false)) break;
            if ((await counter.textContent().catch(() => "")) !== before) break;
            const next = page.getByRole("button", { name: /わかった|つぎへ/ }).first();
            if (await next.isVisible().catch(() => false)) await next.click().catch(() => {});
            await page.waitForTimeout(500);
          }
        }
        const ok = await input.waitFor({ timeout: 30_000 }).then(() => true, () => false);
        if (ok) {
          await input.focus();
          const box = await input.boundingBox();
          check(!!box && box.x >= 0 && box.x + box.width <= 320, `ひっき ${arena.id}: 入力欄が 320px の 中（${box ? `${Math.round(box.x)}〜${Math.round(box.x + box.width)}` : "なし"}）`);
        } else check(false, `ひっき ${arena.id}: 書く もんだいの 入力欄が 出ない`);
        const wide = await page.evaluate(() => document.documentElement.scrollWidth);
        check(wide <= 320 && errors.length === 0, `ひっき 320px はみ出し ${wide}px・エラー ${errors.join(" | ") || "なし"}`);
        await page.screenshot({ path: path.join(OUT, "arena-writing-320.png") });
        await ctx.close();
      }
      // おうちの方の 解約（LINE なし）
      check((await post("/api/parent/verify-pin", { pin })).status === 200, "PIN");
      {
        const { ctx, page, errors } = await open("/parent#cancel");
        await page.getByText("やめる前に").first().waitFor({ timeout: 45_000 });
        const text = await page.locator("#cancel").innerText();
        check(!/LINE の配信/.test(text), "解約の「やめる前に」に LINE の 行が ない（LINE 未連携）");
        const wide = await page.evaluate(() => document.documentElement.scrollWidth);
        check(wide <= 320 && errors.length === 0, `/parent 320px はみ出し ${wide}px・エラー ${errors.join(" | ") || "なし"}`);
        await page.locator("#cancel").screenshot({ path: path.join(OUT, "parent-cancel-320.png") });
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
