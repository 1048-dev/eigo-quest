/**
 * 改善ループ 2: 「とちゅうまで すすんだ 子」の 画面を 目で 見る（いままでの スクリーンショットは はじめての 子が ほとんど）。
 *
 *   npx next build && npx tsx scripts/loop2-screens.ts [--out .tmp/loop2] [--lessons 1] [--kids mid1,mid4,mid6]
 *   npx tsx scripts/loop2-screens.ts --base http://localhost:3000 --db <5544 の URL>
 *
 * 1. 使いすての DB（5544）に 保護者 ＋ 子ども 3人（L35・L612・L1104 まで クリア）
 * 2. 360×780 で 子どもの 画面 ぜんぶ ＋ おうちの方（ページ ぜんたい）。はみ出し・こわれた 絵・5xx・コンソールの エラー
 * 3. --lessons 1 なら つぎの レッスンを ロボットが あそび、3秒ごとに うつして 一覧の 絵（contact sheet）に
 */
import { mkdirSync } from "node:fs";
import path from "node:path";
import { PrismaClient } from "@prisma/client";
import type { Page } from "playwright";
import { chromium } from "./lib/browserLaunch";
import sharp from "sharp";
import { hashSecret } from "@/lib/auth/password";
import { ASSESSMENTS, getLesson, itemsInRange } from "@/lib/curriculum";
import { buildLessonFlow } from "@/lib/curriculum/questions";
import { FAKE_MEDIA, callLog, playLesson } from "./lib/e2eRobot";
import { lessonOracle } from "./lib/prodRobot";
import { argOf, ensureServer } from "./lib/checkServer";

const OUT = path.resolve(argOf("out", ".tmp/loop2")!);
const PLAY = argOf("lessons", "0") === "1";
/** 改善ループ 3: --view 768x1024（iPad たて）・1024x768（よこ）・780x360（スマホ よこ） */
const [viewW, viewH] = argOf("view", "360x780")!.split("x").map(Number);
const KIDS = [
  { key: "mid1", nickname: "ハナ", schoolGrade: 1, cleared: 35 },
  { key: "mid4", nickname: "ソウ", schoolGrade: 4, cleared: 612 },
  { key: "mid6", nickname: "ユイ", schoolGrade: 6, cleared: 1104 },
  // 改善ループ 122: はじめの 週・2年・5年（--kids new1,mid2,mid5）
  { key: "new1", nickname: "メイ", schoolGrade: 1, cleared: 5 },
  { key: "mid2", nickname: "レン", schoolGrade: 2, cleared: 250 },
  { key: "mid5", nickname: "アオイ", schoolGrade: 5, cleared: 850 },
  // 改善ループ 123: 1年の なかば・3年・4年の おわり（--kids mid1b,mid3,mid4b）
  { key: "mid1b", nickname: "サク", schoolGrade: 1, cleared: 118 },
  { key: "mid3", nickname: "ミオ", schoolGrade: 3, cleared: 437 },
  { key: "mid4b", nickname: "リク", schoolGrade: 4, cleared: 763 },
  // 改善ループ 124: どの 学年も L1 から はじめる → 5年・3年の 子の はじめの 1か月と、2年の おわり（--kids new5,new3,mid2b）
  { key: "new5", nickname: "カイ", schoolGrade: 5, cleared: 12 },
  { key: "new3", nickname: "ノア", schoolGrade: 3, cleared: 29 },
  { key: "mid2b", nickname: "ルイ", schoolGrade: 2, cleared: 345 },
  // 改善ループ 125: 6年の はじめの 2か月・4年の 3か月め・1年の 半年（--kids new6,new4,mid1c）
  { key: "new6", nickname: "ハル", schoolGrade: 6, cleared: 45 },
  { key: "new4", nickname: "コト", schoolGrade: 4, cleared: 90 },
  { key: "mid1c", nickname: "ナギ", schoolGrade: 1, cleared: 180 },
].filter((k) => argOf("kids", "mid1,mid4,mid6")!.split(",").includes(k.key));
const day = (off: number) => new Date(Date.now() + off * 86_400_000).toLocaleDateString("sv-SE", { timeZone: "Asia/Tokyo" });
let failures = 0;
/** --no-memory: いままでの ように きおく なし（はじめて ログインした ような ステータス） */
const NO_MEMORY = process.argv.includes("--no-memory");

/**
 * 改善ループ 127: クリアした レッスンの ことばの きおく（ItemMemory）と、さいきん 14 日の こたえ（ItemResponse）。
 * きまった ばらつき（n で きめる）: 5 つに 1 つは 1 回 まちがえた・ふるい レッスンほど 前に ふくしゅう。
 * レッスンの 日は lessonProgress と おなじ（2 レッスンで 1 日）。
 */
function fakeLearning(userId: string, cleared: number) {
  const offOf = (lessonNo: number) => -1 - Math.floor((cleared - lessonNo) / 2);
  const items = itemsInRange(1, cleared);
  const memories = items.map((it, n) => {
    const off = offOf(it.lessonNo);
    const lapses = n % 5 === 0 ? 1 : 0;
    return { userId, itemId: it.id, stability: 2 + (n % 7) * 3, difficulty: 3 + (n % 5), reviewCount: 2 + (n % 3), lapses,
      accuracyEwma: lapses ? 0.62 : 0.85 + (n % 3) * 0.05, lastReviewedAt: new Date(Date.now() + Math.max(off, -30) * 86_400_000) };
  });
  const responses = items.filter((it) => offOf(it.lessonNo) >= -14).flatMap((it, n) => it.skills.slice(0, 2).map((skill, s) => ({
    userId, itemId: it.id, skill, questionType: skill === "LISTENING" ? "listen_choose" : skill === "SPEAKING" ? "speak" : "meaning_choose",
    correct: (n + s) % 6 !== 0, score: skill === "SPEAKING" ? 0.8 : null, responseMs: 1800 + (n % 5) * 400, playbackRate: skill === "LISTENING" ? 1 : null,
    createdAt: new Date(Date.now() + offOf(it.lessonNo) * 86_400_000),
  })));
  return { memories, responses };
}

async function look(page: Page, base: string, dir: string, url: string, name: string, errors: string[]) {
  const before = errors.length;
  const r = await page.goto(base + url, { waitUntil: "load" });
  await page.waitForTimeout(2500);
  await page.screenshot({ path: path.join(dir, `${name}-view.png`) });
  const m = await page.evaluate(() => ({
    y: Math.round(window.scrollY),
    over: document.documentElement.scrollWidth - window.innerWidth,
    broken: Array.from(document.images).filter((i) => i.complete && i.currentSrc && i.naturalWidth === 0).length,
    h: document.documentElement.scrollHeight,
  }));
  if (m.h < 9000) await page.screenshot({ path: path.join(dir, `${name}-full.png`), fullPage: true });
  const ok = !!r && r.status() < 400 && m.over <= 1 && m.broken === 0 && errors.length === before;
  if (!ok) failures++;
  console.log(`${ok ? "✔" : "✖"} ${url} ${JSON.stringify({ status: r?.status(), ...m, errors: errors.slice(before, before + 3) })}`);
}

/** うつした 絵を 6こずつ ならべる */
async function sheets(shots: Buffer[], file: string) {
  const w = 260, h = 563, cols = 6, per = 12;
  for (let s = 0; s * per < shots.length; s++) {
    const part = await Promise.all(shots.slice(s * per, (s + 1) * per).map((b) => sharp(b).resize(w, h, { fit: "contain" }).toBuffer()));
    await sharp({ create: { width: cols * (w + 6), height: Math.ceil(part.length / cols) * (h + 6), channels: 3, background: "#fff" } })
      .composite(part.map((input, i) => ({ input, left: (i % cols) * (w + 6), top: Math.floor(i / cols) * (h + 6) })))
      .png().toFile(`${file}-${s + 1}.png`);
  }
}

async function main() {
  const server = await ensureServer(3720, "loop2");
  const db = new PrismaClient({ datasources: { db: { url: server.db! } } });
  const browser = await chromium.launch({ args: ["--autoplay-policy=no-user-gesture-required"] });
  try {
    const email = `loop2-${Date.now()}@example.com`;
    const password = "loop2-pass-1234";
    const pin = "2468";
    const [passwordHash, pinHash] = await Promise.all([hashSecret(password), hashSecret(pin)]);
    const parent = await db.parent.create({ data: { email, passwordHash, pinHash, settings: {} } });
    const ids: Record<string, string> = {};
    for (const [i, kid] of KIDS.entries()) {
      const u = await db.user.create({ data: { parentId: parent.id, nickname: kid.nickname, schoolGrade: kid.schoolGrade, friendCode: `L2${i}-${Date.now() % 100000}`, coins: 840, streakDays: 12, longestStreak: 20, lastStudyDate: day(-1) } });
      ids[kid.key] = u.id;
      await db.lessonProgress.createMany({ data: Array.from({ length: kid.cleared }, (_, n) => {
        const off = -1 - Math.floor((kid.cleared - 1 - n) / 2);
        return { userId: u.id, lessonNo: n + 1, status: "COMPLETED" as const, completedAt: new Date(Date.now() + off * 86_400_000), completedOn: day(off), quizScore: 0.7 + (n % 4) / 10, speedListeningBest: 0.8 };
      }) });
      const gates = ASSESSMENTS.filter((a) => (a.kind === "MINI" || a.kind === "BOSS") && a.rangeEnd <= kid.cleared);
      await db.testAttempt.createMany({ data: gates.map((a) => ({ userId: u.id, assessmentId: a.id, source: "NORMAL" as const, score: 0.9, passed: true, isFirstAttempt: true, takenOn: day(-2), createdAt: new Date(Date.now() - 2 * 86_400_000) })) });
      // 改善ループ 127: ことばの きおくと こたえの きろくも 入れる（まえは ステータス・保護者ページが 0% ばかりで 見られなかった。ループ 125）
      const { memories, responses } = fakeLearning(u.id, kid.cleared);
      if (!NO_MEMORY) {
        for (let at = 0; at < memories.length; at += 2000) await db.itemMemory.createMany({ data: memories.slice(at, at + 2000), skipDuplicates: true });
        for (let at = 0; at < responses.length; at += 2000) await db.itemResponse.createMany({ data: responses.slice(at, at + 2000) });
      }
    }
    for (const kid of KIDS) {
      const dir = path.join(OUT, kid.key);
      mkdirSync(dir, { recursive: true });
      const ctx = await browser.newContext({ viewport: { width: viewW, height: viewH }, deviceScaleFactor: viewW > 500 ? 1 : 1.5, isMobile: true, hasTouch: true, locale: "ja-JP", timezoneId: "Asia/Tokyo" });
      await ctx.addInitScript({ content: FAKE_MEDIA });
      const page = await ctx.newPage();
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(`pageerror: ${e.message.slice(0, 200)}`));
      // まだの レッスン（403）・ない レッスン（404）は わざと ひらく → 通信の エラーは 5xx だけ みる
      page.on("console", (m) => { if (m.type() === "error" && !/^Failed to load resource/.test(m.text())) errors.push(`console: ${m.text().slice(0, 200)}`); });
      page.on("response", (r) => { if (r.status() >= 500) errors.push(`${r.status()} ${new URL(r.url()).pathname}`); });
      console.log(`▶ ${kid.key}（L${kid.cleared} まで）`);
      await page.goto(`${server.base}/welcome`, { waitUntil: "domcontentloaded" });
      const post = (url: string, body: unknown) => page.evaluate(async ([u, b]) => (await fetch(u as string, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(b) })).status, [url, body] as const);
      console.log("  login", await post("/api/auth/login", { email, password }), "select", await post(`/api/children/${ids[kid.key]}/select`, {}));
      const next = kid.cleared + 1;
      const w0 = Math.floor((kid.cleared - 1) / 30) * 30;
      const urls: [string, string][] = [["/map", "map"], [`/lesson/${next}`, "lesson"], [`/recap/${kid.cleared}`, "recap"], [`/test/check-${kid.cleared}`, "check"], ["/library", "library"], ["/library/story/s1-01", "story"],
        ["/gacha", "gacha"], ["/ranking", "ranking"], ["/stickers", "stickers"], ["/dashboard", "dashboard"], ["/arena", "arena"], ["/yearly", "yearly"], ["/who", "who"], [`/test/boss-1-${w0}`, "boss-done"], [`/lesson/${next + 40}`, "lesson-locked"], ["/lesson/9999", "lesson-none"]];
      for (const [u, n] of urls) await look(page, server.base, dir, u, n, errors).catch((e) => { failures++; console.log(`✖ ${u} ${callLog(e)}`); });
      // 改善ループ 16: シールちょう（あたらしい 3 ワールド・下の シールを タップしても ことばが 画面に 見える・まえの ワールドの ボタン）
      try {
        await page.goto(`${server.base}/stickers`, { waitUntil: "domcontentloaded" });
        await page.locator("section[aria-label$='の シール']").first().waitFor({ timeout: 30_000 });
        const before = await page.locator("section[aria-label$='の シール']").count();
        const last = page.locator("section[aria-label$='の シール']").last().locator("button").last();
        if (await last.count()) {
          await last.click();
          const picked = page.getByTestId("sticker-picked");
          await picked.waitFor({ timeout: 5000 });
          const box = await picked.boundingBox();
          const inView = !!box && box.y >= 0 && box.y + box.height <= viewH;
          if (!inView) failures++;
          console.log(`${inView ? "✔" : "✖"} /stickers タップした シールの ことばが 画面に（y ${Math.round(box?.y ?? -1)} / ${viewH}）`);
        }
        const more = page.getByTestId("stickers-more");
        const hasMore = (await more.count()) > 0;
        if (hasMore) await more.click();
        const after = await page.locator("section[aria-label$='の シール']").count();
        const ok = before <= 3 && (!hasMore || after > before);
        if (!ok) failures++;
        console.log(`${ok ? "✔" : "✖"} /stickers ワールド ${before} → ボタンの あと ${after}・高さ ${await page.evaluate(() => document.documentElement.scrollHeight)}px`);
      } catch (e) { failures++; console.log(`✖ /stickers ${callLog(e)}`); }
      if (kid === KIDS[0]) {
        console.log("  pin", await post("/api/parent/verify-pin", { pin }));
        await page.goto(`${server.base}/parent`, { waitUntil: "load" });
        await page.getByText("この1週間").first().waitFor({ timeout: 45_000 }).catch(() => { failures++; console.log("✖ /parent が ひらかない"); });
        await page.screenshot({ path: path.join(dir, "parent-full.png"), fullPage: true });
      }
      if (PLAY) {
        const shots: Buffer[] = [];
        let on = true;
        const loop = (async () => { while (on) { const b = await page.screenshot({ timeout: 10_000 }).catch(() => null); if (b) shots.push(b); await new Promise((ok) => setTimeout(ok, 3000)); } })();
        try {
          await page.addStyleTag({ content: "" }).catch(() => undefined);
          await page.goto(`${server.base}/lesson/${next}`, { waitUntil: "domcontentloaded" });
          await page.addStyleTag({ content: "nav.fixed.bottom-0, nav.fixed.bottom-0 * { pointer-events: none !important; }" });
          const r = await playLesson(page, next, buildLessonFlow(getLesson(next)!).map((s) => s.kind), lessonOracle(next));
          console.log(`✔ L${next} ${r.resultTitle} ${r.coinsText}`);
        } catch (e) { failures++; console.log(`✖ L${next} ${callLog(e)}`); }
        on = false;
        await loop;
        await page.screenshot({ path: path.join(dir, "result-full.png"), fullPage: true }).catch(() => undefined);
        await sheets(shots, path.join(dir, "play"));
      }
      await ctx.close();
    }
  } finally {
    await browser.close();
    await db.$disconnect();
    await server.stop();
  }
  console.log(`CHECK-SUMMARY: ${failures === 0 ? "OK" : `${failures} NG`}`);
  process.exit(failures ? 1 : 0);
}

main().catch((e) => { console.error(e); process.exit(1); });
