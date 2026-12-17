/**
 * 改善ループ 44: 先生の じゅぎょう・おはなしの とちゅうで「この えいご、へん？」を 書く 子。
 *
 *   npx tsx scripts/loop44-report.ts             # 手元の ビルド（.next）と 確認用 DB（5544）
 *
 * まどを ひらいて 15秒 かけて 書く → 先生は とまって いて、書いた ことが のこる。「やめる」で つづきから。報告は おくらない。
 */
import { chromium, LAUNCH_OPTS } from "./lib/browserLaunch";
import { FAKE_MEDIA } from "./lib/e2eRobot";
import { ensureServer } from "./lib/checkServer";

const TEXT = "ここの えいごが へん";

async function main() {
  const { base, stop } = await ensureServer(3760, "loop44");
  let ng = 0;
  const check = (ok: boolean, what: string) => { if (!ok) ng++; console.log(`${ok ? "✔" : "✖"} ${what}`); };
  const browser = await chromium.launch(LAUNCH_OPTS);
  try {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: "ja-JP", timezoneId: "Asia/Tokyo" });
    ctx.setDefaultTimeout(60_000);
    await ctx.addInitScript({ content: FAKE_MEDIA });
    const page = await ctx.newPage();
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message.slice(0, 160)));
    await page.goto(`${base}/welcome`, { waitUntil: "domcontentloaded" });
    await page.getByRole("button", { name: "おためしで あそぶ" }).click();
    await page.waitForURL(/\/map$/, { waitUntil: "commit" });

    await page.goto(`${base}/lesson/1`, { waitUntil: "domcontentloaded" });
    await page.getByTestId("teacher-start").click();
    const room = page.getByTestId("virtual-classroom");
    const part = async () => Number(/(\d+) \/ \d+/.exec((await room.getByText(/^\d+ \/ \d+/).first().textContent()) ?? "")?.[1] ?? 0);
    await room.getByTestId("report-english").click();
    await room.getByTestId("report-english-comment").fill(TEXT);
    const before = await part();
    await page.waitForTimeout(15_000);
    const kept = await room.getByTestId("report-english-comment").inputValue().catch(() => "（まどが とじた）");
    check(kept === TEXT && (await part()) === before, `じゅぎょう: 15秒 あとも ${before} パートめの まま・書いた こと「${kept}」`);
    await room.getByRole("button", { name: "やめる" }).click();
    await page.waitForTimeout(300);
    check(/ていし/.test((await page.getByTestId("teacher-pause").textContent()) ?? ""), "じゅぎょう:「やめる」の あと 先生が つづける");

    check(errors.length === 0, `ページの エラー ${errors.length} ${errors.slice(0, 3).join(" / ")}`);
  } finally {
    await browser.close().catch(() => undefined);
    await stop();
  }
  console.log(`CHECK-SUMMARY: loop44-report NG ${ng}`);
  process.exit(ng ? 1 : 0);
}
main().catch((e) => { console.error(e instanceof Error ? e.message.split("\n")[0] : "エラー"); process.exit(1); });
