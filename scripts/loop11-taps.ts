/**
 * 改善ループ 11: スマホで 子どもの 指が とどくか・字が 読めるか（6〜12さいの 子は 指が ずれる・小さい 字が 読めない）。
 *
 *   npx next build && npx tsx scripts/loop11-taps.ts [--out .tmp/loop11] [--kids mid1,mid4,mid6] [--play 1]
 *   npx tsx scripts/loop11-taps.ts --base http://localhost:3000 --db <5544 の URL>
 *
 * 1. 使いすての DB（5544）に 保護者 ＋ 子ども 3人（L35・L612・L1104 まで クリア。loop2-screens と おなじ）
 * 2. 360×780 で 子どもの 画面 ぜんぶ: おせる もの（a・button・input・[role=button] など）の 大きさ・字の 大きさ
 *    - 小さい ボタン: はば か 高さが 32px 未満（文の 中の リンクは のぞく）
 *    - 小さい 字: 11px 未満の 見える 字
 *    - かさなり: 2つの おせる ものの 中心が 24px 未満（下の メニューは 画面に とまって いるので、その 時の スクロールで かさなる ものも 出る）
 *    - 先生の じゅぎょうの すすみぐあい（data-tap-ok。動画の シークバーと おなじ）は かぞえない
 * 3. --play 1 なら つぎの レッスンを ロボットが あそび、2.5秒ごとに おなじ 計算（クイズ・カード・かいわ の ボタン）
 * 4. 改善ループ 12: --h 560（iPhone SE の Safari くらい）で ひらいた ときの 1まいめ（スクロール 0）に、おもな ボタン（.btn-coin・.btn-primary）が
 *    下の メニューの うらに かくれて いる・1つも 見えない 画面（"fold"）。おもな ボタンが ない 画面は かぞえない
 * 5. 改善ループ 13: --w 768 --h 1024（iPad）・--w 740 --h 360（よこむきの スマホ）。よこに はみ出す 画面（"wide": 画面より ひろい もの）も かぞえる
 */
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { PrismaClient } from "@prisma/client";
import type { Page } from "playwright";
import { chromium } from "./lib/browserLaunch";
import { hashSecret } from "@/lib/auth/password";
import { ASSESSMENTS, getLesson } from "@/lib/curriculum";
import { buildLessonFlow } from "@/lib/curriculum/questions";
import { FAKE_MEDIA, callLog, playLesson } from "./lib/e2eRobot";
import { lessonOracle } from "./lib/prodRobot";
import { argOf, ensureServer } from "./lib/checkServer";

const OUT = path.resolve(argOf("out", ".tmp/loop11")!);
const PLAY = argOf("play", "1") === "1";
const MIN_TAP = Number(argOf("min-tap", "32"));
const MIN_FONT = Number(argOf("min-font", "11"));
const VIEW_H = Number(argOf("h", "780"));
const VIEW_W = Number(argOf("w", "360"));
// 改善ループ 17: --font 130 = スマホの「文字の 大きさ」を 大きく した 家。ブラウザの 基本の 字（16px）を 130% に する（CDP の Page.setFontSizes）。
// rem の 字と メディアクエリの em（globals.css の max-width: 18em）が ほんものの 設定と おなじに かわる（CSS で html の 字を かえると em の メディアクエリは かわらない）
const FONT = Number(argOf("font", "100"));
const KIDS = [
  { key: "mid1", nickname: "ハナ", schoolGrade: 1, cleared: 35 },
  { key: "mid4", nickname: "ソウ", schoolGrade: 4, cleared: 612 },
  { key: "mid6", nickname: "ユイ", schoolGrade: 6, cleared: 1104 },
].filter((k) => argOf("kids", "mid1,mid4,mid6")!.split(",").includes(k.key));
const day = (off: number) => new Date(Date.now() + off * 86_400_000).toLocaleDateString("sv-SE", { timeZone: "Asia/Tokyo" });

interface Hit { kind: "tap" | "font" | "close" | "fold" | "wide" | "squeeze"; what: string; size: string; screen: string }

/** ブラウザの 中で 計算する（文字列で わたす: tsx の __name が 入らない ように） */
const MEASURE = `(() => {
  const MIN_TAP = __MIN_TAP__, MIN_FONT = __MIN_FONT__;
  const out = [];
  const vis = (el) => { const s = getComputedStyle(el); if (s.visibility === "hidden" || s.display === "none" || Number(s.opacity) === 0) return false; const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  const label = (el) => ((el.getAttribute("aria-label") || el.textContent || el.getAttribute("placeholder") || el.getAttribute("title") || el.tagName).replace(/\\s+/g, " ").trim().slice(0, 40));
  const taps = Array.from(document.querySelectorAll("a[href], button, input:not([type=hidden]), select, textarea, [role=button], [role=tab], [role=link]"))
    .filter((el) => vis(el) && !el.closest("[aria-hidden=true], [data-tap-ok]") && !el.disabled);
  const boxes = [];
  for (const el of taps) {
    const r = el.getBoundingClientRect();
    // 文の 中の リンク（p・li の 中の a）は 字の 大きさで よい
    const inline = el.tagName === "A" && getComputedStyle(el).display === "inline" && el.closest("p, li, dd");
    // ラベルで つつまれた input（チェックボックス）は ラベルの 大きさ
    const lab = el.tagName === "INPUT" && el.closest("label");
    const rr = lab ? lab.getBoundingClientRect() : r;
    if (!inline && (rr.width < MIN_TAP || rr.height < MIN_TAP)) out.push({ kind: "tap", what: label(el), size: Math.round(rr.width) + "x" + Math.round(rr.height) });
    if (!inline) boxes.push({ el, x: rr.left + rr.width / 2 + scrollX, y: rr.top + rr.height / 2 + scrollY, w: rr.width, h: rr.height });
  }
  for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
    const a = boxes[i], b = boxes[j];
    if (a.el.contains(b.el) || b.el.contains(a.el)) continue;
    const d = Math.hypot(a.x - b.x, a.y - b.y);
    if (d < 24) out.push({ kind: "close", what: label(a.el) + " ↔ " + label(b.el), size: Math.round(d) + "px" });
  }
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const seen = new Set();
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const t = (n.textContent || "").trim();
    const el = n.parentElement;
    if (!t || !el || seen.has(el) || el.closest("[aria-hidden=true], .sr-only, script, style, svg")) continue;
    seen.add(el);
    if (!vis(el)) continue;
    const fs = parseFloat(getComputedStyle(el).fontSize);
    if (fs < MIN_FONT) out.push({ kind: "font", what: t.replace(/\\s+/g, " ").slice(0, 40), size: fs + "px" });
    // 改善ループ 17: 字が たてに ならぶ（はばが 3.2文字より せまく、3行 いじょう。「と/め/る」）・6文字より せまい 箱で 4行 いじょう（「。」が 行の はじめに くる）
    if (t.replace(/\\s/g, "").length >= 3) {
      // 字の 行の 数は 文字の 箱（Range）で かぞえる（絵や アイコンの 高さを 行に しない）
      const rg = document.createRange(); rg.selectNodeContents(n);
      const rects = Array.from(rg.getClientRects()).filter((r) => r.width > 0);
      const tops = new Set(rects.map((r) => Math.round(r.top / 4)));
      const lines = tops.size, wide = Math.max(0, ...rects.map((r) => r.width));
      if ((wide < fs * 3.2 && lines >= 3) || (wide < fs * 6 && lines >= 4)) out.push({ kind: "squeeze", what: t.replace(/\\s+/g, " ").slice(0, 40), size: Math.round(wide) + "px " + lines + "行" });
    }
  }
  // 改善ループ 13: よこに はみ出す（ページが よこに スクロールできる・画面の 右から 出る もの）
  const sw = document.scrollingElement ? document.scrollingElement.scrollWidth : 0;
  if (sw > innerWidth + 1) {
    let worst = null, wr = 0;
    for (const el of Array.from(document.body.querySelectorAll("*"))) {
      if (!vis(el) || el.closest("[aria-hidden=true]")) continue;
      const r = el.getBoundingClientRect();
      if (r.right > innerWidth + 1 && r.right > wr && getComputedStyle(el).position !== "fixed") { wr = r.right; worst = el; }
    }
    out.push({ kind: "wide", what: worst ? (worst.tagName.toLowerCase() + "." + String(worst.className).split(" ").slice(0, 3).join(".") + " " + label(worst)).slice(0, 60) : "?", size: sw + "/" + innerWidth });
  }
  // 改善ループ 12: 1まいめ（スクロール 0 の とき）の おもな ボタン
  if (scrollY < 4) {
    const nav = document.querySelector("nav.fixed.bottom-0");
    const navTop = nav && vis(nav) ? nav.getBoundingClientRect().top : innerHeight;
    const mains = Array.from(document.querySelectorAll(".btn-coin, .btn-primary")).filter((el) => vis(el) && !el.closest("[aria-hidden=true]") && !el.disabled);
    for (const el of mains) {
      const r = el.getBoundingClientRect();
      if (r.top < navTop && r.bottom > navTop) out.push({ kind: "fold", what: "メニューの うら: " + label(el), size: Math.round(r.top) + "px" });
    }
    if (mains.length > 0 && !mains.some((el) => el.getBoundingClientRect().bottom <= navTop)) out.push({ kind: "fold", what: "1まいめに おもな ボタン なし（さいしょ: " + label(mains[0]) + "）", size: Math.round(mains[0].getBoundingClientRect().top) + "px" });
  }
  return out;
})()`.replace("__MIN_TAP__", String(MIN_TAP)).replace("__MIN_FONT__", String(MIN_FONT));

async function measure(page: Page, screen: string, hits: Hit[]) {
  const got = (await page.evaluate(MEASURE).catch(() => [])) as Omit<Hit, "screen">[];
  for (const h of got) hits.push({ ...h, screen });
  return got.length;
}

async function main() {
  const server = await ensureServer(3721, "loop11");
  const db = new PrismaClient({ datasources: { db: { url: server.db! } } });
  const browser = await chromium.launch({ args: ["--autoplay-policy=no-user-gesture-required"] });
  const hits: Hit[] = [];
  let failures = 0;
  try {
    const email = `loop11-${Date.now()}@example.com`;
    const password = "loop11-pass-1234";
    const pin = "2468";
    const [passwordHash, pinHash] = await Promise.all([hashSecret(password), hashSecret(pin)]);
    const parent = await db.parent.create({ data: { email, passwordHash, pinHash, settings: {} } });
    const ids: Record<string, string> = {};
    for (const [i, kid] of KIDS.entries()) {
      const u = await db.user.create({ data: { parentId: parent.id, nickname: kid.nickname, schoolGrade: kid.schoolGrade, friendCode: `LB${i}-${Date.now() % 100000}`, coins: 840, streakDays: 12, longestStreak: 20, lastStudyDate: day(-1) } });
      ids[kid.key] = u.id;
      await db.lessonProgress.createMany({ data: Array.from({ length: kid.cleared }, (_, n) => {
        const off = -1 - Math.floor((kid.cleared - 1 - n) / 2);
        return { userId: u.id, lessonNo: n + 1, status: "COMPLETED" as const, completedAt: new Date(Date.now() + off * 86_400_000), completedOn: day(off), quizScore: 0.7 + (n % 4) / 10, speedListeningBest: 0.8 };
      }) });
      const gates = ASSESSMENTS.filter((a) => (a.kind === "MINI" || a.kind === "BOSS") && a.rangeEnd <= kid.cleared);
      await db.testAttempt.createMany({ data: gates.map((a) => ({ userId: u.id, assessmentId: a.id, source: "NORMAL" as const, score: 0.9, passed: true, isFirstAttempt: true, takenOn: day(-2), createdAt: new Date(Date.now() - 2 * 86_400_000) })) });
    }
    for (const kid of KIDS) {
      const dir = path.join(OUT, kid.key);
      mkdirSync(dir, { recursive: true });
      const ctx = await browser.newContext({ viewport: { width: VIEW_W, height: VIEW_H }, deviceScaleFactor: 1.5, isMobile: true, hasTouch: true, locale: "ja-JP", timezoneId: "Asia/Tokyo" });
      await ctx.addInitScript({ content: FAKE_MEDIA });
      const page = await ctx.newPage();
      if (FONT !== 100) await (await ctx.newCDPSession(page)).send("Page.setFontSizes", { fontSizes: { standard: Math.round(16 * FONT / 100), fixed: Math.round(13 * FONT / 100) } });
      console.log(`▶ ${kid.key}（L${kid.cleared} まで）${FONT !== 100 ? `・字 ${FONT}%` : ""}`);
      await page.goto(`${server.base}/welcome`, { waitUntil: "domcontentloaded" });
      await measure(page, `${kid.key} /welcome`, hits);
      const post = (url: string, body: unknown) => page.evaluate(async ([u, b]) => (await fetch(u as string, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(b) })).status, [url, body] as const);
      console.log("  login", await post("/api/auth/login", { email, password }), "select", await post(`/api/children/${ids[kid.key]}/select`, {}));
      const next = kid.cleared + 1;
      const urls = ["/map", `/lesson/${next}`, `/recap/${kid.cleared}`, `/test/check-${kid.cleared}`, "/library", "/library/story/s1-01", "/gacha", "/ranking", "/stickers", "/dashboard", "/arena", "/yearly", "/who", "/pricing"];
      for (const u of urls) {
        try {
          await page.goto(server.base + u, { waitUntil: "load" });
          await page.waitForTimeout(2500);
          await page.evaluate("window.scrollTo(0, 0)");
          const n = await measure(page, `${kid.key} ${u}`, hits);
          await page.screenshot({ path: path.join(dir, `${u.replace(/\W+/g, "_")}.png`) });
          console.log(`  ${u}: ${n}`);
        } catch (e) { failures++; console.log(`✖ ${u} ${callLog(e)}`); }
      }
      if (kid === KIDS[0]) {
        await post("/api/parent/verify-pin", { pin });
        await page.goto(`${server.base}/parent`, { waitUntil: "load" });
        await page.getByText("この1週間").first().waitFor({ timeout: 45_000 }).catch(() => undefined);
        console.log(`  /parent: ${await measure(page, `${kid.key} /parent`, hits)}`);
      }
      if (PLAY) {
        let on = true;
        let step = 0;
        let loop: Promise<void> = Promise.resolve();
        try {
          await page.goto(`${server.base}/lesson/${next}`, { waitUntil: "domcontentloaded" });
          // 改善ループ 13: はかりはじめるのは レッスンを ひらいて から（まえは まえの 画面〈/pricing〉も「lesson」に 入って いた）
          loop = (async () => { while (on) { await measure(page, `${kid.key} L${next} play`, hits); step++; await new Promise((ok) => setTimeout(ok, 2500)); } })();
          await page.addStyleTag({ content: "nav.fixed.bottom-0, nav.fixed.bottom-0 * { pointer-events: none !important; }" });
          const r = await playLesson(page, next, buildLessonFlow(getLesson(next)!).map((s) => s.kind), lessonOracle(next));
          console.log(`✔ L${next} ${r.resultTitle}（${step} 回 はかった）`);
        } catch (e) { failures++; console.log(`✖ L${next} ${callLog(e)}`); }
        on = false;
        await loop;
        await measure(page, `${kid.key} L${next} result`, hits);
      }
      await ctx.close();
    }
  } finally {
    await browser.close();
    await db.$disconnect();
    await server.stop();
  }
  // おなじ もの（しゅるい・なまえ・大きさ）は 1行に まとめ、出た 画面を ならべる
  const groups = new Map<string, { h: Hit; screens: Set<string> }>();
  for (const h of hits) {
    const k = `${h.kind}|${h.what}|${h.size}`;
    const g = groups.get(k) ?? { h, screens: new Set<string>() };
    g.screens.add(h.screen.replace(/ L\d+ (play|result)$/, " lesson"));
    groups.set(k, g);
  }
  const rows = [...groups.values()].sort((a, b) => a.h.kind.localeCompare(b.h.kind) || b.screens.size - a.screens.size);
  mkdirSync(OUT, { recursive: true });
  writeFileSync(path.join(OUT, "hits.json"), JSON.stringify(rows.map((r) => ({ ...r.h, screens: [...r.screens] })), null, 1));
  for (const r of rows) console.log(`${r.h.kind}\t${r.h.size}\t${r.h.what}\t${[...r.screens].join(", ")}`);
  const count = (k: string) => rows.filter((r) => r.h.kind === k).length;
  console.log(`CHECK-SUMMARY: tap ${count("tap")}・font ${count("font")}・close ${count("close")}・fold ${count("fold")}・wide ${count("wide")}・squeeze ${count("squeeze")}（${failures ? `${failures} NG` : "画面 OK"}）`);
  process.exit(failures ? 1 : 0);
}

main().catch((e) => { console.error(e); process.exit(1); });
