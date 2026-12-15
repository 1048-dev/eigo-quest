/**
 * 改善ループ 17: hydration エラー（#418）の 再現。
 * 見たて: KanaModeProvider が 読みこみ 直後（useLayoutEffect）に この ブラウザの きろく（localStorage）で かな ⇄ 漢字 を かえる。
 *   PC が 重くて 一部の JS が まだ とどいて いない（その ぶんの 画面が まだ hydrate されて いない）と、あとから かわった 文で hydrate して
 *   サーバーの HTML と ちがう → #418。ループ 15 の E2E（W5 L125）・ループ 7 の QA（L712）・ループ 17 の E2E（パスワードの 再設定 → ログイン）。
 * JS の ファイルの 半分を ランダムに おくらせて、きろく あり（L900 = 漢字）と なし（かな のまま）を くらべる。
 *
 *   npx next build && npx tsx scripts/loop17-hydration.ts [--rounds 10] [--delay 2500]
 */
import { chromium } from "./lib/browserLaunch";
import { argOf, ensureServer } from "./lib/checkServer";
import { FAKE_MEDIA } from "./lib/e2eRobot";

const ROUNDS = Number(argOf("rounds", "10"));
const DELAY = Number(argOf("delay", "2500"));
const PATHS = (argOf("paths") ?? "/map,/dashboard,/library,/stickers,/welcome,/lesson/125").split(",");
const STORE_KEY = "eigo-quest:kana-mode:v1";

async function main() {
  Object.assign(process.env, { SITE_ACCESS_PASSWORD: "", BLOB_READ_WRITE_TOKEN: "", ANTHROPIC_API_KEY: "", E2E: "0" });
  const server = await ensureServer(3475, "loop17-hydration");
  const browser = await chromium.launch();
  const result: Record<string, { loads: number; errors: string[] }> = {};
  try {
    for (const stored of [900, 0]) {
      const key = stored ? `きろく あり（L${stored}・漢字）` : "きろく なし（かな の まま）";
      const r = (result[key] = { loads: 0, errors: [] as string[] });
      for (let round = 0; round < ROUNDS; round++) {
        const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, locale: "ja-JP" });
        await ctx.addInitScript({ content: FAKE_MEDIA });
        if (stored) await ctx.addInitScript({ content: `try { localStorage.setItem(${JSON.stringify(STORE_KEY)}, ${JSON.stringify(JSON.stringify({ currentLesson: stored }))}); } catch {}` });
        // JS の 半分を おくらせる（PC が 重くて とどくのが おそい ファイルの まね。どれが おそいかは 回ごとに かわる）
        let seed = round * 7919 + stored;
        const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
        await ctx.route("**/_next/static/chunks/**", async (route) => {
          if (rnd() < 0.5) await new Promise((ok) => setTimeout(ok, DELAY * (0.5 + rnd())));
          await route.continue().catch(() => undefined);
        });
        const page = await ctx.newPage();
        let cur = "";
        page.on("pageerror", (e) => { if (/418|419|421|423|425|hydrat/i.test(e.message)) r.errors.push(`${cur}: ${e.message.slice(0, 120)}`); });
        page.on("console", (m) => { if (m.type() === "error" && /418|419|421|423|425|hydrat/i.test(m.text())) r.errors.push(`${cur} console: ${m.text().slice(0, 120)}`); });
        for (const p of PATHS) {
          cur = p;
          await page.goto(server.base + p, { waitUntil: "domcontentloaded" }).catch(() => undefined);
          await page.waitForTimeout(DELAY * 2 + 1500);
          r.loads++;
        }
        await ctx.close();
      }
      console.log(`${key}: ${r.errors.length} / ${r.loads}${r.errors.length ? `\n   ${[...new Set(r.errors)].slice(0, 6).join("\n   ")}` : ""}`);
    }
  } finally {
    await browser.close();
    await server.stop();
  }
  const withStore = Object.values(result)[0].errors.length;
  console.log(`CHECK-SUMMARY: loop17-hydration ${withStore ? `NG ${withStore}` : "OK"}（きろく あり ${withStore}・なし ${Object.values(result)[1].errors.length}）`);
  process.exit(withStore ? 1 : 0);
}

main().catch((e) => { console.error(e); process.exit(1); });
