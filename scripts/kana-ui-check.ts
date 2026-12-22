/**
 * run20 D: 小1・小2 の 子どもの 画面に 漢字が ないかを ブラウザで たしかめる（Playwright / chromium）。
 *   改善ループ 126: かなモードは 子どもの 学年で きまる（オーナー 12/22）。子どもを 5人 つくり、学年と 進みぐあいを DB に 直接 入れる:
 *   1年 L1・2年 L300（画面を ぜんぶ たどる）・1年 L500（はじめの 画面だけ）= かな ／ 5年 L500・3年 L30 = 漢字の 文。
 *   かなの 子として 子どもの 画面を スマホ（390x844）で ひらき、`document.body.innerText` に 漢字が あれば 失敗。
 *   画面から 子どもの 画面への リンク（レッスン・テスト・まとめ・としょかんの 本 など）も たどる。ガチャの 召喚・図鑑の カードも ひらく。
 *   3年・5年 の 子は 「いままでの 文（漢字あり）」の まま かを たしかめる（ステータスに 漢字が なければ 失敗）。
 *   保護者の 画面（/parent・/admin・ログイン・とうろく・規約など）は しらべない。
 *
 *   npm run check:kana-ui                    # 使いすての DB（5544）+ next start（next build は すんでいること）
 *   npm run check:kana-ui -- --base http://localhost:3100 --db <URL>   # 動いている サーバー（check:all）
 *   オプション: --out <file.md>（既定 docs/run20/kana-ui.md）/ --timeout <秒>（既定 900）/ --screens <dir>（画面ごとの スクリーンショット）
 * さいごに「CHECK-SUMMARY: …」の 1行を 出す（check:all が 表に つかう）。
 */
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { PrismaClient } from "@prisma/client";
import type { Browser, BrowserContext, Page } from "playwright";
import { chromium, LAUNCH_OPTS } from "./lib/browserLaunch";
import { clearRateLimits, installDeadline, timeoutArg } from "./lib/checkKit";
import { assertSafeDbUrl } from "./lib/checkDb";
import { argOf, ensureServer } from "./lib/checkServer";
import { ASSESSMENTS, itemsInRange } from "../src/lib/curriculum";
import { localDate } from "../src/lib/domain/dates";
import { kanjiGrade, maxKanjiGrade } from "../src/lib/kana/gradeKanji";

const OUT = path.resolve(argOf("out", "docs/run20/kana-ui.md")!);
const TIMEOUT_SEC = timeoutArg(900);
/** --screens <dir>: 画面ごとの スマホの スクリーンショット（390x844）を のこす */
const SCREENS_DIR = argOf("screens", "") ? path.resolve(argOf("screens", "")!) : null;
const KANJI_RUN = /[㐀-鿿豈-﫿々〆]+/g;
const KANJI_RUN_1 = /[㐀-鿿豈-﫿々〆]/;
const LOADING_TEXT = /よみこみちゅう|じゅんびちゅう|きろくしています|読み込み中/;
/** 子どもの 画面（どの 子でも ひらく） */
const BASE_SCREENS: { name: string; url: string }[] = [
  { name: "マップ", url: "/map" },
  { name: "ステータス", url: "/dashboard" },
  { name: "ずかん・ガチャ", url: "/gacha" },
  { name: "アリーナ", url: "/arena" },
  { name: "ランキング", url: "/ranking" },
  { name: "としょかん", url: "/library" },
  { name: "シールちょう", url: "/stickers" },
  { name: "ちからだめし", url: "/yearly" },
  { name: "だれが あそぶ？", url: "/who" },
  { name: "スタート", url: "/welcome" },
];
/** これらの 画面の リンクを たどる（子どもの 画面だけ。おなじ しゅるいは 2つまで） */
const FOLLOW_FROM = ["/map", "/arena", "/library", "/yearly", "/dashboard"];
const FOLLOW_KINDS: { re: RegExp; max: number }[] = [
  { re: /^\/lesson\/\d+$/, max: 2 },
  { re: /^\/recap\/\d+$/, max: 1 },
  { re: /^\/test\/check-/, max: 1 },
  { re: /^\/test\/mini-/, max: 1 },
  { re: /^\/test\/boss-/, max: 1 },
  { re: /^\/test\/[^?]*\?mode=/, max: 1 },
  { re: /^\/test\/(arena|treasure)/, max: 1 },
  { re: /^\/library\/story\//, max: 2 },
  { re: /^\/library\/chant\//, max: 1 },
  { re: /^\/library\/talk\//, max: 1 },
];

interface Hit { snippet: string; chars: string }
interface ScreenResult { child: string; name: string; url: string; hits: Hit[]; error?: string; textLength: number }

async function settle(page: Page) {
  await page.waitForLoadState("networkidle", { timeout: 20_000 }).catch(() => undefined);
  await page.waitForFunction((src) => !new RegExp(src).test(document.body?.innerText ?? ""), LOADING_TEXT.source, { timeout: 20_000 }).catch(() => undefined);
  await page.waitForTimeout(800);
  await page.waitForLoadState("networkidle", { timeout: 10_000 }).catch(() => undefined);
}

/** 漢字の まわり（前後 14 文字）を 1行で */
export function kanjiHits(text: string): Hit[] {
  // 1行ずつ。おなじ 行は 1回だけ。ながい 行は 漢字の まわり（前後 20 文字）
  const out = new Map<string, Hit>();
  for (const raw of text.split(/\n+/)) {
    const line = raw.replace(/\s+/g, " ").trim();
    const runs = line.match(KANJI_RUN);
    if (!runs) continue;
    let snippet = line;
    if (line.length > 90) {
      const i = line.search(KANJI_RUN_1);
      snippet = `${i > 20 ? "…" : ""}${line.slice(Math.max(0, i - 20), i + 60)}…`;
    }
    if (!out.has(snippet)) out.set(snippet, { snippet, chars: [...new Set(runs)].join("・") });
  }
  return [...out.values()];
}

/**
 * 改善ループ 128: 3〜6年の 子の 画面で、まだ 学校で ならって いない 漢字（学年別漢字配当表・lib/kana/gradeKanji）。
 * レッスンの 中身（先生の 日本語 など）は 漢字の ままで よい きまり なので、しらせる だけ（失敗には しない）
 */
export function unlearnedKanji(hits: readonly Hit[], schoolGrade: number, now = new Date()): string[] {
  const max = maxKanjiGrade(schoolGrade, now);
  const out = new Set<string>();
  for (const h of hits) for (const ch of h.chars.replace(/・/g, "")) {
    if (ch === "々" || ch === "〆") continue;
    const g = kanjiGrade(ch);
    if (g === undefined || g > max) out.add(ch);
  }
  return [...out];
}

async function scan(page: Page, child: string, name: string, url: string, goto = true): Promise<ScreenResult> {
  try {
    if (goto) {
      await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60_000 });
      await settle(page);
    }
    const text = await page.evaluate(() => document.body.innerText);
    // aria-label（読みあげ）も 子どもに とどく 文
    const labels = await page.evaluate(() => [...new Set([...document.querySelectorAll("[aria-label]")].map((e) => e.getAttribute("aria-label") ?? ""))].join("\n"));
    const hits = [...kanjiHits(text), ...kanjiHits(labels).map((h) => ({ ...h, snippet: `[aria-label] ${h.snippet}` }))];
    return { child, name, url: new URL(page.url()).pathname + new URL(page.url()).search, hits, textLength: text.length };
  } catch (e) {
    return { child, name, url, hits: [], textLength: 0, error: e instanceof Error ? e.message.split("\n")[0] : String(e) };
  }
}

async function newCtx(browser: Browser): Promise<BrowserContext> {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: "ja-JP", timezoneId: "Asia/Tokyo", reducedMotion: "reduce" });
  ctx.setDefaultTimeout(30_000);
  return ctx;
}

const CHILDREN = [
  { nickname: "あお", grade: 1, lesson: 1, expectKana: true, crawl: true },
  { nickname: "みどり", grade: 2, lesson: 300, expectKana: true, crawl: true },
  { nickname: "きいろ", grade: 1, lesson: 500, expectKana: true, crawl: false },
  { nickname: "あか", grade: 5, lesson: 500, expectKana: false, crawl: false },
  { nickname: "しろ", grade: 3, lesson: 30, expectKana: false, crawl: false },
] as const;
const labelOf = (c: (typeof CHILDREN)[number]) => `${c.nickname}（${c.grade}年・L${c.lesson}）`;
const KANA_LABELS = new Set<string>(CHILDREN.filter((c) => c.expectKana).map(labelOf));
const isKanaRow = (r: { child: string }) => KANA_LABELS.has(r.child);
const gradeOfRow = (r: { child: string }) => CHILDREN.find((c) => labelOf(c) === r.child)?.grade;

/** レッスン 1〜to と その あいだの まとめ・ボスを 合格ずみに する（DB に 直接。e2e-check と おなじ） */
async function seedProgress(db: PrismaClient, userId: string, to: number) {
  if (to < 1) return;
  const completedOn = "2026-01-01";
  await db.lessonProgress.createMany({
    data: Array.from({ length: to }, (_, i) => ({ userId, lessonNo: i + 1, status: "COMPLETED" as const, completedAt: new Date(), completedOn, quizScore: 1, speedListeningBest: 1 })),
    skipDuplicates: true,
  });
  const gates = ASSESSMENTS.filter((a) => (a.kind === "MINI" || a.kind === "BOSS") && a.rangeEnd <= to);
  if (gates.length) await db.testAttempt.createMany({ data: gates.map((a) => ({ userId, assessmentId: a.id, source: "NORMAL" as const, score: 1, passed: true, isFirstAttempt: true, coinsAwarded: 0, takenOn: completedOn })) });
  await db.user.update({ where: { id: userId }, data: { coins: 2000 } });
}

async function setup(page: Page, base: string, db: PrismaClient) {
  const email = `kana-${Date.now()}@example.com`;
  const pw = "kana-pass-9876";
  const pin = "2580";
  await page.goto(base + "/register", { waitUntil: "networkidle" });
  await page.getByLabel("メールアドレス").fill(email);
  await page.getByLabel("パスワード", { exact: true }).fill(pw);
  await page.getByLabel("パスワード（確認）", { exact: true }).fill(pw);
  await page.getByLabel("暗証番号", { exact: true }).fill(pin);
  await page.getByLabel("暗証番号（確認）", { exact: true }).fill(pin);
  await page.locator('form button[type="submit"]').click();
  await page.waitForURL(/\/parent/);
  const parent = await db.parent.findUniqueOrThrow({ where: { email } });
  for (const c of CHILDREN) {
    const form = page.getByRole("form", { name: "お子さまを追加" });
    const add = page.getByRole("button", { name: "＋ お子さまを追加" });
    await form.or(add).first().waitFor();
    if ((await form.count()) === 0) await add.click();
    await form.getByLabel("ニックネーム").fill(c.nickname);
    await form.getByRole("radio", { name: "1年", exact: true }).check({ force: true }); // loop153: 学年は えらぶ まで 未選択
    await form.getByRole("button", { name: "追加する" }).click();
    await page.getByRole("heading", { name: new RegExp(c.nickname) }).first().waitFor();
    const row = await db.user.findFirstOrThrow({ where: { parentId: parent.id, nickname: c.nickname }, select: { id: true } });
    await db.user.update({ where: { id: row.id }, data: { schoolGrade: c.grade } });
    await seedProgress(db, row.id, c.lesson - 1);
  }
}

async function choose(page: Page, base: string, nickname: string) {
  await page.goto(base + "/who", { waitUntil: "networkidle" });
  const btn = page.getByRole("button", { name: new RegExp(`^${nickname}\\s*さん`) });
  await btn.waitFor({ timeout: 30_000 });
  await btn.click();
  await page.waitForURL(/\/map$/, { timeout: 30_000 });
  await settle(page);
}

async function collectLinks(page: Page): Promise<string[]> {
  return page.evaluate(() => [...document.querySelectorAll("a[href]")].map((a) => a.getAttribute("href") ?? "").filter((h) => h.startsWith("/")));
}

/** お宝アラート（マップの ポップアップ）を きょうの ぶん だけ つくる */
async function seedTreasureAlert(db: PrismaClient, nickname: string): Promise<{ id: string; lessonNo: number } | null> {
  const u = await db.user.findFirst({ where: { nickname, parentId: { not: null } }, orderBy: { createdAt: "desc" }, select: { id: true } });
  if (!u) return null;
  const lessonNo = 3;
  const itemIds = itemsInRange(lessonNo, lessonNo).slice(0, 6).map((v) => v.id);
  const a = await db.reviewAlert.create({ data: { userId: u.id, lessonNo, itemIds, retrievability: 0.4, offeredOn: localDate(new Date()), expiresAt: new Date(Date.now() + 86_400_000) } });
  return { id: a.id, lessonNo };
}

let dbRef: PrismaClient | null = null;

async function visitChild(browser: Browser, base: string, c: (typeof CHILDREN)[number], log: (s: string) => void): Promise<ScreenResult[]> {
  const ctx = await newCtx(browser);
  const page = await ctx.newPage();
  const label = labelOf(c);
  const out: ScreenResult[] = [];
  const push = async (r: ScreenResult) => {
    out.push(r);
    if (SCREENS_DIR && !r.error) {
      const slug = (r.url.split("?")[0].replace(/^\//, "") || "top").replace(/[^a-zA-Z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40);
      const file = `L${c.lesson}-${String(out.length).padStart(2, "0")}-${slug}.png`;
      await page.screenshot({ path: path.join(SCREENS_DIR, file) }).catch(() => undefined);
    }
    log(`  ${r.error ? "✖" : r.hits.length ? (c.expectKana ? "✖" : "・") : "✓"} ${label} ${r.name} ${r.url}${r.error ? `: ${r.error}` : r.hits.length ? `: 漢字 ${r.hits.length} か所` : ""}`);
  };
  try {
    // ログインは 前の ブラウザの cookie を つかう
    await ctx.addCookies(await sharedCookies!);
    await choose(page, base, c.nickname);
    const links = new Set<string>();
    for (const s of BASE_SCREENS) {
      await push(await scan(page, label, s.name, base + s.url));
      if (FOLLOW_FROM.includes(s.url)) for (const h of await collectLinks(page)) links.add(h);
      if (s.url === "/who") await choose(page, base, c.nickname); // だれが あそぶ？ で えらびなおす
    }
    if (!c.crawl) return out;
    // お宝アラート → マップの ポップアップ・お宝の テスト
    const alert = dbRef ? await seedTreasureAlert(dbRef, c.nickname) : null;
    if (alert) {
      const mapRes = await scan(page, label, "お宝アラート（マップ）", base + "/map");
      // ポップアップが ほんとうに 出たか（出て いなければ しらべて いない のと おなじ）
      const shown = await page.getByText("いますぐ ちょうせん").first().isVisible({ timeout: 15_000 }).catch(() => false);
      if (!shown && !mapRes.error) mapRes.error = "お宝アラートの ポップアップが 出なかった";
      await push(mapRes);
      await push(await scan(page, label, "お宝の テスト", `${base}/test/treasure-${alert.lessonNo}?alert=${alert.id}`));
    }
    // かならず みる 画面（ロック中の 案内も 子どもの 画面）
    for (const u of [`/lesson/${c.lesson}`, "/test/mini-1-5", "/recap/1", "/library/chant/c-01", "/library/talk/t-food"]) links.add(u);
    // リンクを たどる
    const seen = new Map<RegExp, number>();
    for (const h of links) {
      const kind = FOLLOW_KINDS.find((k) => k.re.test(h));
      if (!kind) continue;
      const n = seen.get(kind.re) ?? 0;
      if (n >= kind.max) continue;
      seen.set(kind.re, n + 1);
      await push(await scan(page, label, `リンク ${h}`, base + h));
    }
    // ガチャを まわす → けっか・図鑑の カード
    await page.goto(base + "/gacha", { waitUntil: "domcontentloaded" });
    await settle(page);
    const roll = page.locator("button.btn-coin").first();
    if (await roll.isEnabled().catch(() => false)) {
      await roll.click();
      await page.waitForTimeout(4500);
      await settle(page);
      await push(await scan(page, label, "ガチャの けっか", "", false));
      const close = page.getByRole("button", { name: /とじる|OK|やったー|もどる/ }).first();
      if (await close.isVisible().catch(() => false)) await close.click().catch(() => undefined);
      await page.goto(base + "/gacha", { waitUntil: "domcontentloaded" });
      await settle(page);
      const card = page.locator('li button.block, [role="list"] button.block, button.block.w-full').first();
      if (await card.isVisible().catch(() => false)) {
        await card.click().catch(() => undefined);
        await page.waitForTimeout(800);
        await push(await scan(page, label, "図鑑の カード", "", false));
      }
    }
    // 力だめしを はじめて さいしょの 問題の 画面
    await page.goto(base + "/yearly", { waitUntil: "domcontentloaded" });
    await settle(page);
    const begin = page.getByRole("button", { name: "はじめる ▶" });
    if (await begin.isVisible().catch(() => false)) {
      await begin.click();
      await page.waitForTimeout(1000);
      await push(await scan(page, label, "力だめしの 問題", "", false));
    }
  } catch (e) {
    out.push({ child: label, name: "とちゅうで とまった", url: page.url(), hits: [], textLength: 0, error: e instanceof Error ? e.message.split("\n")[0] : String(e) });
  } finally {
    await ctx.close();
  }
  return out;
}

let sharedCookies: Promise<Parameters<BrowserContext["addCookies"]>[0]> | null = null;

function render(results: ScreenResult[], base: string): string {
  const kanaRows = results.filter(isKanaRow);
  const bad = kanaRows.filter((r) => r.hits.length || r.error);
  const sanity = results.filter((r) => !isKanaRow(r));
  const lines = [
    "# 小1・小2 の 画面の 漢字（run20 D）",
    "",
    `- 日時: ${new Date().toISOString()}・サーバー: ${base}・画面 390x844・\`npm run check:kana-ui\``,
    "- 1・2年の 子どもで 子どもの 画面を ひらき、`document.body.innerText` と aria-label に 漢字（[\\u3400-\\u9FFF] など）が あれば 失敗。保護者の 画面は のぞく。",
    `- しらべた 画面 ${kanaRows.length}・漢字の あった 画面 ${kanaRows.filter((r) => r.hits.length).length}・ひらけなかった 画面 ${kanaRows.filter((r) => r.error).length}`,
    "",
    "| 子ども | 画面 | URL | 漢字 |",
    "|---|---|---|---|",
    ...kanaRows.map((r) => `| ${r.child} | ${r.name} | ${r.url.replace(base, "") || "（その まま）"} | ${r.error ? `ひらけない: ${r.error.replace(/\|/g, "\\|")}` : r.hits.length ? `${r.hits.length} か所` : "なし"} |`),
    "",
  ];
  if (bad.length) {
    lines.push("## 漢字が あった ところ", "");
    for (const r of bad) {
      lines.push(`### ${r.child} ${r.name}（${r.url}）`, "");
      if (r.error) lines.push(`- ひらけない: ${r.error}`);
      for (const h of r.hits) lines.push(`- 「${h.chars}」… ${h.snippet}`);
      lines.push("");
    }
  }
  lines.push("## 3・5年の 子（いままでの 文の まま か）", "");
  // 改善ループ 128: まだ ならって いない 漢字も（しらせる だけ）
  for (const r of sanity) {
    const g = gradeOfRow(r);
    const un = g === undefined ? [] : unlearnedKanji(r.hits, g);
    lines.push(`- ${r.child} ${r.name}（${r.url}）: 漢字 ${r.hits.length} か所${un.length ? `・まだ ならって いない 漢字 ${un.join("")}` : ""}${r.error ? `・ひらけない: ${r.error}` : ""}`);
  }
  lines.push("");
  return lines.join("\n");
}

async function main() {
  let stopRef: (() => Promise<void>) | null = null;
  installDeadline(TIMEOUT_SEC, () => { void stopRef?.(); });
  const srv = await ensureServer(3620, "kana-ui");
  stopRef = srv.stop;
  let code = 1;
  let browser: Browser | null = null;
  let db: PrismaClient | null = null;
  try {
    if (!srv.db) throw new Error("DB が ない（--db を わたすか、--base なしで うごかす）");
    assertSafeDbUrl(srv.db);
    db = new PrismaClient({ datasources: { db: { url: srv.db } } });
    dbRef = db;
    await clearRateLimits(db);
    if (SCREENS_DIR) mkdirSync(SCREENS_DIR, { recursive: true });
    browser = await chromium.launch(LAUNCH_OPTS);
    const log = (s: string) => console.log(s);
    console.log(`kana-ui: ${srv.base}`);
    const ctx = await newCtx(browser);
    const page = await ctx.newPage();
    await setup(page, srv.base, db).catch(async (e) => {
      mkdirSync(path.join(process.cwd(), ".tmp"), { recursive: true });
      await page.screenshot({ path: path.join(process.cwd(), ".tmp", "kana-ui-setup.png"), fullPage: true }).catch(() => undefined);
      throw new Error(`保護者・子どもの じゅんびで とまった（${page.url()}・.tmp/kana-ui-setup.png）: ${e instanceof Error ? e.message.split("\n")[0] : e}`);
    });
    sharedCookies = ctx.cookies();
    await sharedCookies;
    await ctx.close();
    const results: ScreenResult[] = [];
    for (const c of CHILDREN) results.push(...(await visitChild(browser, srv.base, c, log)));
    mkdirSync(path.dirname(OUT), { recursive: true });
    writeFileSync(OUT, render(results, srv.base));
    const kanaRows = results.filter(isKanaRow);
    const hits = kanaRows.reduce((n, r) => n + r.hits.length, 0);
    const errors = kanaRows.filter((r) => r.error);
    for (const r of kanaRows) for (const h of r.hits) console.log(`    ${r.child} ${r.name}: 「${h.chars}」… ${h.snippet}`);
    for (const e of errors) console.log(`  ✖ ${e.child} ${e.name}: ${e.error}`);
    const sanity = results.filter((r) => !isKanaRow(r));
    const sanityDash = sanity.filter((r) => r.name === "ステータス");
    const sanityLabels = CHILDREN.filter((c) => !c.expectKana).map(labelOf);
    const sanityOk = sanityLabels.every((l) => sanityDash.some((r) => r.child === l && r.hits.length > 0)) && !sanity.some((r) => r.error);
    console.log(`  3・5年の 子: ステータスの 漢字 ${sanityDash.map((r) => `${r.child} ${r.hits.length}`).join("・") || "?"} か所 → ${sanityOk ? "いままでの 文の まま" : "✖ かなモードに なっている？"}`);
    // 改善ループ 128: 3・5年の 子の まだ ならって いない 漢字（失敗には しない。QA で 見る）
    for (const r of sanity) {
      const g = gradeOfRow(r);
      const un = g === undefined ? [] : unlearnedKanji(r.hits, g);
      if (un.length) console.log(`  ⚠ ${r.child} ${r.name}: まだ ならって いない 漢字 ${un.join("")}`);
    }
    console.log(`→ ${path.relative(process.cwd(), OUT)}`);
    console.log(`CHECK-SUMMARY: ${kanaRows.length} screens・kanji ${hits}・errors ${errors.length}・kanji-kids ${sanityOk ? "ok" : "ng"}`);
    code = hits === 0 && errors.length === 0 && sanityOk ? 0 : 1;
  } finally {
    await browser?.close().catch(() => undefined);
    await db?.$disconnect().catch(() => undefined);
    await srv.stop();
  }
  process.exit(code);
}

if (process.argv[1] && /kana-ui-check\.ts$/.test(process.argv[1])) {
  main().catch((e) => {
    console.error("✖", e instanceof Error ? e.message : e);
    process.exit(1);
  });
}
