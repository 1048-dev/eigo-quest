/**
 * 改善ループ 32: あたらしい 🔊（ものがたりの クイズの こたえ・モンスターの カードの ことば）を ほんものの 画面で おす。音は 出さない（データで 見る）。
 *
 *   npx next build && npx tsx scripts/loop32-hear.ts [--out .tmp/loop32]
 *
 * 使いすての DB（5544）に 1年生の 子 ひとり。360×780 で
 *  - ものがたり 3つの クイズ（3問ずつ）: こたえの 🔊 を ぜんぶ おす → その たびに 声・こたえた ことには ならない。
 *    1つの 問題の 中で エマ先生の mp3 と 機械の 声が まざらない。よこに はみ出さない
 *  - 図鑑の カード: ことば 2つの 🔊 を おす → 声が なる・カードが とじない
 */
import { mkdirSync } from "node:fs";
import path from "node:path";
import { PrismaClient } from "@prisma/client";
import { chromium } from "./lib/browserLaunch";
import { hashSecret } from "@/lib/auth/password";
import { FAKE_MEDIA, callLog } from "./lib/e2eRobot";
import { argOf, ensureServer } from "./lib/checkServer";

const OUT = path.resolve(argOf("out", ".tmp/loop32")!);
const STORIES = (argOf("stories") ?? "s1-01,s1-02,s1-05").split(",");
/** ならそうと した 声（mp3 の URL・読み上げの 文字）を おぼえる */
const SPY = `(() => {
  window.__said = [];
  const play = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () { window.__said.push(this.src || this.currentSrc); return play.apply(this, arguments); };
  const S = window.speechSynthesis;
  if (S) { const sp = S.speak; S.speak = function (u) { window.__said.push("speak:" + u.text); return sp.apply(S, arguments); }; }
})();`;
let ok = 0, bad = 0;
const mark = (good: boolean, s: string) => { if (good) ok++; else bad++; console.log(`${good ? "✔" : "✖"} ${s}`); };

async function main() {
  mkdirSync(OUT, { recursive: true });
  const server = await ensureServer(3732, "loop32");
  const db = new PrismaClient({ datasources: { db: { url: server.db! } } });
  const browser = await chromium.launch();
  try {
    const email = `loop32-${Date.now()}@example.com`, password = "loop32-pass-1234";
    const [passwordHash, pinHash] = await Promise.all([hashSecret(password), hashSecret("2468")]);
    const parent = await db.parent.create({ data: { email, passwordHash, pinHash, settings: {} } });
    const u = await db.user.create({ data: { parentId: parent.id, nickname: "ハナ", schoolGrade: 1, friendCode: `L32-${Date.now() % 1000000}` } });
    // ものがたりは クリアした レッスンで ひらく → 60 レッスン クリアずみの 子
    await db.lessonProgress.createMany({ data: Array.from({ length: 60 }, (_, i) => ({ userId: u.id, lessonNo: i + 1, status: "COMPLETED" as const, completedAt: new Date(Date.now() - 2 * 86_400_000), completedOn: new Date(Date.now() - 2 * 86_400_000).toLocaleDateString("sv-SE", { timeZone: "Asia/Tokyo" }), quizScore: 1 })) });
    const monster = await db.monster.findFirstOrThrow({ where: { id: { startsWith: "mon-" } } });
    await db.userMonster.create({ data: { userId: u.id, monsterId: monster.id } });
    const ctx = await browser.newContext({ viewport: { width: 360, height: 780 }, isMobile: true, hasTouch: true, locale: "ja-JP", timezoneId: "Asia/Tokyo" });
    await ctx.addInitScript({ content: FAKE_MEDIA });
    await ctx.addInitScript({ content: SPY });
    const page = await ctx.newPage();
    const said = async () => (await page.evaluate(() => (window as unknown as { __said: string[] }).__said)).filter((x) => /\.mp3|^blob:|^speak:/.test(x));
    const over = () => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    await page.goto(`${server.base}/welcome`, { waitUntil: "domcontentloaded" });
    const post = (url: string, body: unknown) => page.evaluate(async ([a, b]) => (await fetch(a as string, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(b) })).status, [url, body] as const);
    await post("/api/auth/login", { email, password });
    await post(`/api/children/${u.id}/select`, {});

    for (const id of STORIES) {
      try {
        await page.goto(`${server.base}/library/story/${id}`, { waitUntil: "domcontentloaded" });
        await page.getByRole("button", { name: /クイズに こたえる/ }).click({ timeout: 60_000 });
        for (let q = 1; q <= 3; q++) {
          await page.getByText(new RegExp(`^クイズ ${q} / 3$`)).waitFor({ timeout: 20_000 });
          const hear = page.locator("button[data-hear]");
          const n = await hear.count();
          const from = (await said()).length;
          let each = 0;
          for (let i = 0; i < n; i++) {
            const before = (await said()).length;
            await hear.nth(i).click();
            await page.waitForTimeout(500);
            if ((await said()).length > before) each++;
          }
          const voices = (await said()).slice(from);
          const robot = voices.filter((v) => v.startsWith("speak:")).length;
          const unanswered = (await page.getByText(/せいかい！|おしい！/).count()) === 0;
          const px = await over();
          if (q === 1) await page.screenshot({ path: path.join(OUT, `${id}.png`) });
          mark(n >= 2 && each === n && unanswered && (robot === 0 || robot === voices.length) && px <= 1, `${id} クイズ ${q}: 🔊 ${n}・なった ${each}・${robot === 0 ? "エマ先生" : robot === voices.length ? "ブラウザの 声" : `まざる ${robot}/${voices.length}`}・まだ こたえて いない ${unanswered}・はみ出し ${px}px`);
          await page.locator('button.btn[lang="en"]').first().click();
          await page.getByRole("button", { name: /つぎへ|けっかを みる/ }).click();
        }
      } catch (e) {
        mark(false, `${id}: ${callLog(e)}`);
      }
    }

    try {
      await page.goto(`${server.base}/gacha`, { waitUntil: "domcontentloaded" });
      await page.locator("li button:has(.mcard-sm):not(:has(.mcard-unknown))").first().click({ timeout: 60_000 });
      const hear = page.getByRole("dialog").locator("button[data-hear]");
      await hear.first().waitFor({ timeout: 20_000 });
      const n = await hear.count();
      let each = 0;
      for (let i = 0; i < n; i++) {
        const before = (await said()).length;
        await hear.nth(i).click();
        await page.waitForTimeout(500);
        if ((await said()).length > before) each++;
      }
      const open = await page.getByRole("dialog").isVisible();
      const px = await over();
      await page.screenshot({ path: path.join(OUT, "monster.png") });
      mark(n === 2 && each === 2 && open && px <= 1, `図鑑の カード（${monster.id}）: 🔊 ${n}・なった ${each}・ひらいた まま ${open}・はみ出し ${px}px`);
    } catch (e) {
      mark(false, `図鑑: ${callLog(e)}`);
    }
  } finally {
    await browser.close();
    await db.$disconnect();
    await server.stop();
  }
  console.log(`CHECK-SUMMARY: loop32-hear ${ok}/${ok + bad}`);
  process.exit(bad ? 1 : 0);
}
main().catch((e) => { console.error(e); process.exit(1); });
