/**
 * 改善ループ 88: AFTER-DISK.md の 2 の 表の のこり（55 の 行）を 確認用 DB（5544）と 手元の ビルドで（音なし・390px）。
 *
 *   npx tsx scripts/loop88-screens.ts            # 使いすての DB（5544）を 起動して next start（.next は ビルドずみ）
 *
 * - 55 ガチャで ダブる: もう ぜんぶ もって いる 子が しょうかん → ★1・★2 なら「また会えたビリ」（「新しいなかま」と いわない）
 * - 55 3G で シールちょう:「ひらいているよ…」→ シール。「0まい」と 出ない
 * - 55 電波なしで シールちょう: きろくが きえた ように 見せない（「0まい」と 出ない）
 * - 55 チャンツの まねっこを とめて すぐ もういちど:「きみの ばん」の あんないが きえない・まえの「さいごまで できたね」が 出ない
 * スクリーンショットは .tmp/loop88
 */
import { mkdirSync } from "node:fs";
import path from "node:path";
import { PrismaClient } from "@prisma/client";
import { request } from "playwright";
import { chromium, LAUNCH_OPTS } from "./lib/browserLaunch";
import { hashSecret } from "@/lib/auth/password";
import { ASSESSMENTS } from "@/lib/curriculum";
import { localDate } from "@/lib/domain/dates";
import { MONSTERS } from "@/lib/game/monsters";
import { ensureServer } from "./lib/checkServer";

const OUT = path.resolve(".tmp/loop88");
const day = (off: number) => localDate(new Date(Date.now() + off * 86_400_000));

let ng = 0;
const check = (ok: boolean, what: string) => { if (!ok) ng++; console.log(`${ok ? "✔" : "✖"} ${what}`); };

async function main() {
  mkdirSync(OUT, { recursive: true });
  const server = await ensureServer(3788, "loop88");
  const db = new PrismaClient({ datasources: { db: { url: server.db! } } });
  const api = await request.newContext({ baseURL: server.base });
  try {
    const stamp = Date.now();
    const email = `loop88-${stamp}@example.com`, password = "loop88-pass-1234", pin = "1357";
    const [passwordHash, pinHash] = await Promise.all([hashSecret(password), hashSecret(pin)]);
    const parent = await db.parent.create({ data: { email, passwordHash, pinHash, settings: {} } });
    const kid = async (key: string, grade: number, cleared: number, coins: number) => {
      const u = await db.user.create({ data: { parentId: parent.id, nickname: key, schoolGrade: grade, friendCode: `L88${key}-${stamp % 100000}`, coins, streakDays: 3, longestStreak: 5, lastStudyDate: day(-1) } });
      await db.lessonProgress.createMany({ data: Array.from({ length: cleared }, (_, n) => ({ userId: u.id, lessonNo: n + 1, status: "COMPLETED" as const, completedAt: new Date(Date.now() - 9 * 86_400_000), completedOn: day(-9), quizScore: 0.9, speedListeningBest: 0.8 })) });
      const gates = ASSESSMENTS.filter((a) => (a.kind === "MINI" || a.kind === "BOSS") && a.rangeEnd <= cleared);
      await db.testAttempt.createMany({ data: gates.map((a) => ({ userId: u.id, assessmentId: a.id, source: "NORMAL" as const, score: 0.9, passed: true, isFirstAttempt: true, takenOn: day(-9), createdAt: new Date(Date.now() - 9 * 86_400_000) })) });
      return u;
    };
    const yui = await kid("ユイ", 1, 40, 2000);
    const taku = await kid("タク", 4, 480, 2000);
    // ユイ・タクは モンスターを ぜんぶ もって いる（つぎの しょうかんは かならず ダブる）
    const have = await db.monster.findMany({ select: { id: true } });
    const ids = new Set(have.map((m) => m.id));
    check(MONSTERS.every((m) => ids.has(m.id)), `DB の モンスター ${ids.size}（アプリ ${MONSTERS.length}）`);
    for (const u of [yui, taku]) await db.userMonster.createMany({ data: [...ids].map((monsterId) => ({ userId: u.id, monsterId, count: 1 })) });

    const post = async (url: string, data: unknown) => {
      const r = await api.post(url, { data });
      return { status: r.status(), body: await r.json().catch(() => ({})) };
    };
    check((await post("/api/auth/login", { email, password })).status === 200, "ログイン");

    const browser = await chromium.launch(LAUNCH_OPTS);
    const open = async (url: string, opts: { slow3g?: boolean } = {}) => {
      const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: "ja-JP", timezoneId: "Asia/Tokyo", storageState: await api.storageState() });
      const page = await ctx.newPage();
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message.slice(0, 160)));
      page.on("response", (r) => { if (r.status() >= 500) errors.push(`${r.status()} ${new URL(r.url()).pathname}`); });
      if (opts.slow3g) {
        const cdp = await ctx.newCDPSession(page);
        await cdp.send("Network.enable");
        await cdp.send("Network.emulateNetworkConditions", { offline: false, latency: 400, downloadThroughput: (400 * 1024) / 8, uploadThroughput: (400 * 1024) / 8 });
      }
      await page.goto(`${server.base}${url}`, { waitUntil: "commit", timeout: 120_000 });
      return { ctx, page, errors };
    };
    try {
      // 55 ガチャで ダブる（1年＝かな・4年＝漢字）
      for (const [u, kanaKid] of [[yui, true], [taku, false]] as const) {
        await post(`/api/children/${u.id}/select`, {});
        const { ctx, page, errors } = await open("/gacha");
        const btn = page.getByRole("button", { name: /🪙100 で/ });
        await btn.waitFor({ timeout: 60_000 });
        await page.waitForFunction(() => ![...document.querySelectorAll("button")].find((b) => /🪙100 で/.test(b.textContent ?? ""))?.hasAttribute("disabled"), null, { timeout: 30_000 });
        let seen = 0, wrong = 0, tries = 0;
        while (seen < 2 && tries < 12) {
          tries++;
          const before = await db.userMonster.aggregate({ where: { userId: u.id }, _sum: { count: true } });
          await btn.click();
          await page.waitForFunction(() => /ビリ！/.test(document.body.innerText) && !/魔法陣に|まほうじんに/.test(document.body.innerText), null, { timeout: 30_000 });
          const after = await db.userMonster.aggregate({ where: { userId: u.id }, _sum: { count: true } });
          const text = await page.locator("body").innerText();
          if (/すごいビリ/.test(text)) { await page.waitForTimeout(300); continue; } // ★3 いじょう
          seen++;
          const ok = kanaKid ? /また あえたビリ/.test(text) : /また会えたビリ/.test(text);
          if (!ok || /新しいなかま|あたらしい なかま/.test(text)) wrong++;
          if ((after._sum.count ?? 0) !== (before._sum.count ?? 0) + 1) wrong++;
          await page.screenshot({ path: path.join(OUT, `gacha-dup-${kanaKid ? "kana" : "kanji"}-${seen}.png`) });
          await page.waitForFunction(() => ![...document.querySelectorAll("button")].find((b) => /🪙100 で/.test(b.textContent ?? ""))?.hasAttribute("disabled"), null, { timeout: 30_000 });
        }
        check(seen > 0 && wrong === 0, `ガチャで ダブる（${kanaKid ? "1年・かな" : "4年"}）: ★1・★2 ${seen}かい・「また あえた」でない ${wrong}（${tries}かい しょうかん）`);
        check(errors.length === 0, `/gacha エラー ${errors.join(" | ") || "なし"}`);
        await ctx.close();
      }

      // 55 3G で シールちょう（ユイ・L40 まで → 40まい）
      await post(`/api/children/${yui.id}/select`, {});
      {
        const { ctx, page, errors } = await open("/stickers", { slow3g: true });
        const zero: string[] = [];
        let loading = false;
        const t0 = Date.now();
        while (Date.now() - t0 < 120_000) {
          const text = await page.locator("body").innerText().catch(() => "");
          if (/ひらいているよ/.test(text)) loading = true;
          if (/あつめた シール：0まい/.test(text)) zero.push(`${Math.round((Date.now() - t0) / 1000)}s`);
          if (/あつめた シール：[1-9]/.test(text)) break;
          await page.waitForTimeout(250);
        }
        const got = (await page.locator("body").innerText().catch(() => "")).match(/あつめた シール：(\d+)まい/)?.[1];
        check(got === "40" && zero.length === 0, `3G シールちょう: ${got ?? "出ない"}まい（40）・${Math.round((Date.now() - t0) / 1000)}秒・「ひらいているよ」${loading ? "あり" : "見えず"}・「0まい」${zero.length ? zero.join(",") : "なし"}`);
        check(errors.length === 0, `3G /stickers エラー ${errors.join(" | ") || "なし"}`);
        await page.screenshot({ path: path.join(OUT, "stickers-3g.png") });

        // 55 電波なし: いちど ひらいた 端末で 電波を きって ひらきなおす
        await ctx.setOffline(true);
        await page.goto(`${server.base}/stickers`, { waitUntil: "commit", timeout: 30_000 }).catch(() => {});
        await page.waitForTimeout(8000);
        const off = await page.locator("body").innerText().catch(() => "");
        check(!/あつめた シール：0まい/.test(off), `電波なし シールちょう: 「0まい」と 出ない（${off.replace(/\s+/g, " ").slice(0, 80) || "まっしろ（ブラウザの オフライン画面）"}）`);
        await page.screenshot({ path: path.join(OUT, "stickers-offline.png") });
        await ctx.close();
      }

      // 55 チャンツの まねっこを とめて すぐ もういちど（タク・L480 まで → c-01）
      await post(`/api/children/${taku.id}/select`, {});
      {
        const { ctx, page, errors } = await open("/library/chant/c-01");
        const echo = page.getByRole("button", { name: /まねっこ/ });
        await echo.waitFor({ timeout: 60_000 });
        await echo.click();
        const turn = page.getByText(/きみの ばん！/);
        const firstTurn = await turn.waitFor({ timeout: 60_000 }).then(() => true, () => false);
        check(firstTurn, "チャンツ まねっこ:「きみの ばん！」が 出る");
        await page.getByRole("button", { name: /とめる/ }).click();
        await echo.click();
        // まえの ぶんの「きみの ばん」の 間（さいだい 数秒）が おわっても、あんないの カードが のこる
        const lost: string[] = [];
        let done = false;
        const t0 = Date.now();
        while (Date.now() - t0 < 12_000) {
          const text = await page.locator("body").innerText().catch(() => "");
          if (!/きみの ばん！|よく きいてね/.test(text)) lost.push(`${Math.round((Date.now() - t0) / 100) / 10}s`);
          if (/さいごまで できたね/.test(text)) done = true;
          await page.waitForTimeout(200);
        }
        check(lost.length === 0 && !done, `チャンツ とめて すぐ もういちど: あんないが きえた ${lost.length ? lost.slice(0, 5).join(",") : "なし"}・まえの「さいごまで」${done ? "出た" : "出ない"}`);
        await page.screenshot({ path: path.join(OUT, "chant-restart.png") });
        await page.getByRole("button", { name: /とめる/ }).click().catch(() => {});
        check(errors.length === 0, `チャンツ エラー ${errors.join(" | ") || "なし"}`);
        await ctx.close();
      }

      // 58 あたらしい お子さま（ハナ・0回）と 57 まちがえて いない 子 → おうちの方の ページ（390px と 320px）
      const hana = await kid("ハナ", 2, 0, 0);
      await post(`/api/children/${hana.id}/select`, {});
      check((await post("/api/parent/verify-pin", { pin })).status === 200, "PIN");
      for (const width of [390, 320]) {
        const { ctx, page, errors } = await open("/parent");
        await page.setViewportSize({ width, height: 800 });
        await page.getByText("ハナ").first().waitFor({ timeout: 60_000 });
        await page.waitForLoadState("networkidle").catch(() => {});
        const text = await page.locator("body").innerText();
        check(!/先週と同じ/.test(text), `${width}px おうちの方: あたらしい 子に「先週と同じ」が 出ない`);
        check(!/伸びしろです/.test(text), `${width}px おうちの方:「伸びしろです」と いわない`);
        const wide = await page.evaluate(() => document.documentElement.scrollWidth);
        check(wide <= width && errors.length === 0, `${width}px /parent はみ出し ${wide}px・エラー ${errors.join(" | ") || "なし"}`);
        await page.screenshot({ path: path.join(OUT, `parent-new-${width}.png`), fullPage: true });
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
