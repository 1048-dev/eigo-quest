/**
 * 改善ループ 15: スマホの キーボードが 出た とき（iPhone の Safari）、書く ところの まわりが 見えるか。
 *
 *   npx next build && npx tsx scripts/loop15-keyboard.ts [--out .tmp/loop15] [--vh 360,290]
 *   npx tsx scripts/loop15-keyboard.ts --base http://localhost:3000 --db <5544 の URL>
 *
 * iPhone の Safari は キーボードが 出ても ページの 大きさを かえず、見える ところ（visual viewport）だけ 小さく して、
 * 入力欄が キーボードの すぐ 上に くる ように スクロールする。ブラウザの 大きさを かえると ロボットが こわれるので、
 * ページの 中の 位置から 計算する（ロボットの じゃまを しない）:
 *   見える 高さ V（iPhone 13 ≈ 360px・iPhone SE ≈ 290px。844 − 上の バー − キーボード 291 − 予測 45 − 「完了」の バー 44）
 *   入力欄が V より 下なら、入力欄の 下が V − 8 に くる まで スクロールした と みる
 * しらべる こと（入力欄ごと）:
 *   - "submit":  その 入力欄の こたえる・おくる ボタン（おなじ form か カードの 中）が 見えない。かつ Enter で おくれない（form が ない）
 *   - "prompt":  問題の 文（カードの さいしょの p）・🔊 が 見えない（子どもが 何を 書くか わからない まま 書く）
 *   - "attr":    英語を 書く 欄で autocapitalize・autocorrect・spellcheck が 切れて いない（iPhone が かってに なおす・大文字に する）
 *   - "enter":   form の 中だが enterKeyHint が ない（iPhone の キーが「改行」の まま。おくれるか わからない）は 数だけ
 * 画面: 登録・ログイン・パスワードを 忘れた・おうちの方（子どもの 追加・ご意見）・4年 L612 と 6年 L1104 の 子の つぎの レッスン
 * （書きとり・かいわ）と まとめテスト・ボス・アリーナ（ロボットが あそぶ あいだ 0.5秒ごと）。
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
import { lessonOracle, playTestProd } from "./lib/prodRobot";
import { argOf, ensureServer } from "./lib/checkServer";

const OUT = path.resolve(argOf("out", ".tmp/loop15")!);
const VHS = argOf("vh", "360,290")!.split(",").map(Number);
/** --talk-only 1: としょかんの フリートーク だけ（かいわの 入力欄の 上の ことば） */
const TALK_ONLY = argOf("talk-only", "0") === "1";
const KIDS = [
  { key: "mid4", nickname: "ソウ", schoolGrade: 4, cleared: 612 },
  { key: "mid6", nickname: "ユイ", schoolGrade: 6, cleared: 1104 },
].filter((k) => argOf("kids", "mid4,mid6")!.split(",").includes(k.key));
const day = (off: number) => new Date(Date.now() + off * 86_400_000).toLocaleDateString("sv-SE", { timeZone: "Asia/Tokyo" });

interface Hit { kind: string; vh: number; what: string; detail: string; screen: string }

/** ブラウザの 中で 計算（文字列で わたす）。focusedOnly: いま フォーカスの ある 入力欄だけ */
const MEASURE = `((VHS, focusedOnly) => {
  const out = [];
  const vis = (el) => { if (!el) return false; const s = getComputedStyle(el); if (s.visibility === "hidden" || s.display === "none") return false; const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  const label = (el) => ((el.getAttribute("aria-label") || el.getAttribute("placeholder") || el.name || el.id || el.textContent || el.tagName).replace(/\\s+/g, " ").trim().slice(0, 40));
  let inputs = Array.from(document.querySelectorAll("input:not([type=hidden]):not([type=checkbox]):not([type=radio]):not([type=range]):not([type=file]), textarea"))
    .filter((el) => vis(el) && !el.disabled && !el.readOnly && !el.closest("[aria-hidden=true]"));
  if (focusedOnly) inputs = inputs.filter((el) => el === document.activeElement);
  const SUBMIT = /こたえる|おくる|送る|送信|登録|ログイン|保存|追加|決める|つぎへ|次へ|けってい|OK|再設定/;
  for (const el of inputs) {
    const box = el.closest("form") || el.closest(".card") || el.parentElement.parentElement || el.parentElement;
    const r = el.getBoundingClientRect();
    const top = r.top + scrollY, bottom = r.bottom + scrollY;
    const buttons = Array.from(box.querySelectorAll("button, [type=submit]")).filter((b) => vis(b) && b.getBoundingClientRect().top + scrollY >= top - 4 && !/きく|もういちど|🔊|みせる|表示/.test(b.textContent + (b.getAttribute("aria-label") || "")));
    const submit = buttons.find((b) => b.type === "submit" || SUBMIT.test((b.textContent || "") + (b.getAttribute("aria-label") || ""))) || null;
    const promptEl = el.closest(".card") ? el.closest(".card").querySelector(":scope > p, :scope > div > p, h2, h3") : null;
    // 入力欄に いちばん ちかい（上の）🔊（かいわは あいての さいごの ことば）
    const listen = el.closest(".card") ? Array.from(el.closest(".card").querySelectorAll("button")).reverse().find((b) => /きく|🔊/.test((b.textContent || "") + (b.getAttribute("aria-label") || "")) && b.getBoundingClientRect().top + scrollY < top) : null;
    const english = el.lang === "en" || /えいご|英語|english/i.test(label(el));
    for (const V of VHS) {
      // Safari: 入力欄が 見える ところの 下に はみ出す なら、入力欄の 下が V-8 に くる まで スクロール。上に きれる なら 上を 8px に
      let s = scrollY;
      if (bottom > s + V - 8) s = bottom - V + 8;
      if (top < s + 8) s = top - 8;
      const seen = (x) => { if (!x || !vis(x)) return true; const q = x.getBoundingClientRect(); const t = q.top + scrollY, b = q.bottom + scrollY; return t >= s - 2 && b <= s + V + 2; };
      const where = (x) => { const q = x.getBoundingClientRect(); return Math.round(q.top + scrollY - s) + "〜" + Math.round(q.bottom + scrollY - s) + "/" + V; };
      if (submit && !seen(submit) && !el.form) out.push({ kind: "submit", vh: V, what: label(el) + " → " + label(submit), detail: where(submit) + "・Enter で おくれない" });
      else if (submit && !seen(submit)) out.push({ kind: "submit-enter", vh: V, what: label(el) + " → " + label(submit), detail: where(submit) + "・Enter で おくれる" });
      if (promptEl && !seen(promptEl)) out.push({ kind: "prompt", vh: V, what: label(el) + " の 問題「" + (promptEl.textContent || "").trim().slice(0, 30) + "」", detail: where(promptEl) });
      if (listen && !seen(listen)) out.push({ kind: "prompt", vh: V, what: label(el) + " の " + label(listen), detail: where(listen) });
    }
    if (english) {
      const bad = [];
      if ((el.getAttribute("autocapitalize") || "").toLowerCase() !== "off" && (el.getAttribute("autocapitalize") || "").toLowerCase() !== "none") bad.push("autocapitalize");
      if ((el.getAttribute("autocorrect") || "").toLowerCase() !== "off") bad.push("autocorrect");
      if (el.getAttribute("spellcheck") !== "false") bad.push("spellcheck");
      if (bad.length) out.push({ kind: "attr", vh: 0, what: label(el), detail: bad.join("・") + " が 切れて いない" });
    }
    if (el.form && !el.getAttribute("enterkeyhint")) out.push({ kind: "enter", vh: 0, what: label(el), detail: "enterkeyhint なし" });
  }
  return out;
})`;

async function measure(page: Page, screen: string, hits: Hit[], focusedOnly = false) {
  const got = (await page.evaluate(`${MEASURE}(${JSON.stringify(VHS)}, ${focusedOnly})`).catch(() => [])) as Omit<Hit, "screen">[];
  for (const h of got) hits.push({ ...h, screen });
  return got.length;
}

/** 入力欄に 1つずつ フォーカスして はかる（フォーム の 画面） */
async function measureForm(page: Page, screen: string, hits: Hit[]) {
  const n = await page.locator("input:visible:not([type=hidden]):not([type=checkbox]):not([type=radio]), textarea:visible").count();
  for (let i = 0; i < n; i++) {
    const el = page.locator("input:visible:not([type=hidden]):not([type=checkbox]):not([type=radio]), textarea:visible").nth(i);
    await el.focus().catch(() => undefined);
    await measure(page, screen, hits, true);
  }
  return n;
}

async function main() {
  const server = await ensureServer(3722, "loop15");
  const db = new PrismaClient({ datasources: { db: { url: server.db! } } });
  const browser = await chromium.launch({ args: ["--autoplay-policy=no-user-gesture-required"] });
  const hits: Hit[] = [];
  let failures = 0;
  mkdirSync(OUT, { recursive: true });
  const newPage = async () => {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 664 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: "ja-JP", timezoneId: "Asia/Tokyo" });
    await ctx.addInitScript({ content: FAKE_MEDIA });
    return { ctx, page: await ctx.newPage() };
  };
  try {
    const email = `loop15-${Date.now()}@example.com`;
    const password = "loop15-pass-1234";
    const pin = "2468";
    const [passwordHash, pinHash] = await Promise.all([hashSecret(password), hashSecret(pin)]);
    const parent = await db.parent.create({ data: { email, passwordHash, pinHash, settings: {} } });
    const ids: Record<string, string> = {};
    for (const [i, kid] of KIDS.entries()) {
      const u = await db.user.create({ data: { parentId: parent.id, nickname: kid.nickname, schoolGrade: kid.schoolGrade, friendCode: `KB${i}-${Date.now() % 100000}`, coins: 840, streakDays: 3, longestStreak: 9, lastStudyDate: day(-1) } });
      ids[kid.key] = u.id;
      await db.lessonProgress.createMany({ data: Array.from({ length: kid.cleared }, (_, n) => {
        const off = -1 - Math.floor((kid.cleared - 1 - n) / 2);
        return { userId: u.id, lessonNo: n + 1, status: "COMPLETED" as const, completedAt: new Date(Date.now() + off * 86_400_000), completedOn: day(off), quizScore: 0.8, speedListeningBest: 0.8 };
      }) });
      const gates = ASSESSMENTS.filter((a) => (a.kind === "MINI" || a.kind === "BOSS") && a.rangeEnd <= kid.cleared);
      await db.testAttempt.createMany({ data: gates.map((a) => ({ userId: u.id, assessmentId: a.id, source: "NORMAL" as const, score: 0.9, passed: true, isFirstAttempt: true, takenOn: day(-2), createdAt: new Date(Date.now() - 2 * 86_400_000) })) });
    }

    // 1. おうちの方の フォーム
    if (!TALK_ONLY) {
      const { ctx, page } = await newPage();
      for (const u of ["/register", "/login", "/forgot-password"]) {
        try {
          await page.goto(server.base + u, { waitUntil: "load" });
          await page.waitForTimeout(1500);
          console.log(`  ${u}: 入力欄 ${await measureForm(page, u, hits)}`);
        } catch (e) { failures++; console.log(`✖ ${u} ${callLog(e)}`); }
      }
      const post = (url: string, body: unknown) => page.evaluate(async ([a, b]) => (await fetch(a as string, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(b) })).status, [url, body] as const);
      console.log("  login", await post("/api/auth/login", { email, password }), "pin", await post("/api/parent/verify-pin", { pin }));
      try {
        await page.goto(`${server.base}/parent`, { waitUntil: "load" });
        await page.getByRole("heading", { name: "お子さまのようす" }).waitFor({ timeout: 45_000 });
        await page.getByRole("button", { name: /編集/ }).first().click({ timeout: 10_000 }).catch(() => undefined);
        await page.waitForTimeout(800);
        console.log(`  /parent: 入力欄 ${await measureForm(page, "/parent", hits)}`);
        await page.screenshot({ path: path.join(OUT, "parent.png") });
      } catch (e) { failures++; console.log(`✖ /parent ${callLog(e)}`); }
      await ctx.close();
    }

    // 2. 子どもが 書く ところ（ロボットが あそぶ あいだ 0.5秒ごとに）
    for (const kid of KIDS) {
      const { ctx, page } = await newPage();
      const post = (url: string, body: unknown) => page.evaluate(async ([a, b]) => (await fetch(a as string, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(b) })).status, [url, body] as const);
      await page.goto(`${server.base}/welcome`, { waitUntil: "domcontentloaded" });
      console.log(`▶ ${kid.key}（L${kid.cleared} まで）login`, await post("/api/auth/login", { email, password }), "select", await post(`/api/children/${ids[kid.key]}/select`, {}));
      await page.addInitScript({ content: "document.addEventListener('DOMContentLoaded', () => { const s = document.createElement('style'); s.textContent = 'nav.fixed.bottom-0, nav.fixed.bottom-0 * { pointer-events: none !important; }'; document.head.appendChild(s); });" });
      const watch = (screen: string) => {
        let on = true;
        let shots = 0;
        const loop = (async () => {
          while (on) {
            const n = await measure(page, screen, hits);
            if (n && shots < 3) { shots++; await page.screenshot({ path: path.join(OUT, `${kid.key}-${screen.replace(/\W+/g, "_")}-${shots}.png`) }).catch(() => undefined); }
            await new Promise((ok) => setTimeout(ok, 500));
          }
        })();
        return async () => { on = false; await loop; };
      };
      const next = kid.cleared + 1;
      if (!TALK_ONLY) {
        const stop = watch(`L${next}`);
        try {
          await page.goto(`${server.base}/lesson/${next}`, { waitUntil: "domcontentloaded" });
          const r = await playLesson(page, next, buildLessonFlow(getLesson(next)!).map((s) => s.kind), lessonOracle(next));
          console.log(`✔ L${next} ${r.resultTitle}`);
        } catch (e) { failures++; console.log(`✖ L${next} ${callLog(e)}`); }
        await stop();
      }
      // かいわで キーボードを つかう（ロボットの レッスンは 🎤・候補で こたえるので 入力欄に フォーカスしない）→ としょかんの フリートーク
      if (kid.key === KIDS[0].key) {
        try {
          await page.goto(`${server.base}/library/talk/t-food`, { waitUntil: "domcontentloaded" });
          await page.getByRole("button", { name: /はじめる/ }).click({ timeout: 45_000 });
          const input = page.getByLabel("えいごで かく");
          for (let i = 0; i < 2; i++) {
            await page.locator("li.self-start").nth(i).waitFor({ timeout: 30_000 });
            await input.focus();
            await page.waitForTimeout(400);
            const pos = await page.evaluate(`(() => { const l = document.querySelector('[data-testid=conv-last-line]'); const inp = document.querySelector('input[aria-label="えいごで かく"]'); const ai = Array.from(document.querySelectorAll('li.self-start')).pop(); if (!inp) return null; const r = inp.getBoundingClientRect(); return { line: l ? l.textContent : null, lastAi: ai ? ai.textContent : null, gap: l ? Math.round(r.bottom - l.getBoundingClientRect().top) : null }; })()`) as { line: string | null; lastAi: string | null; gap: number | null } | null;
            const ok = !!pos?.line && pos.gap !== null && pos.gap <= Math.min(...VHS) - 16 && !!pos.lastAi && pos.lastAi.replace(/\s+/g, "").includes(pos.line.replace(/^.*?:/, "").replace(/🔊/g, "").replace(/\s+/g, "").slice(0, 12));
            hits.push(...(ok ? [] : [{ kind: "talk", vh: 0, what: `ターン ${i + 1}: ${pos?.line ?? "あいての ことばが 入力欄の 上に ない"}`, detail: `入力欄の 下から ${pos?.gap ?? "?"}px`, screen: "/library/talk" }]));
            console.log(`${ok ? "✔" : "✖"} talk ターン ${i + 1}: 入力欄の 上「${(pos?.line ?? "なし").slice(0, 50)}」・入力欄の 下から ${pos?.gap ?? "?"}px`);
            await page.screenshot({ path: path.join(OUT, `${kid.key}-talk-${i + 1}.png`) });
            await input.fill(i === 0 ? "I like curry." : "Yes, I do. I like chocolate.");
            await page.getByRole("button", { name: "おくる" }).click({ timeout: 10_000 });
          }
          await page.locator("li.self-start").nth(2).waitFor({ timeout: 30_000 });
          console.log("✔ talk: 2かい おくれた（ボタンが うごかない）");
        } catch (e) { failures++; console.log(`✖ talk ${callLog(e)}`); }
      }
      const last = (kind: string) => ASSESSMENTS.filter((a) => a.kind === kind && a.rangeEnd <= kid.cleared).at(-1);
      for (const a of TALK_ONLY ? [] : [last("MINI"), last("BOSS"), last("ARENA")]) {
        if (!a) continue;
        const stop = watch(a.id);
        try {
          const arena = a.kind === "ARENA";
          const r = await playTestProd(page, () => page.goto(`${server.base}/test/${a.id}${arena ? "?mode=MIXED" : ""}`, { waitUntil: "domcontentloaded" }), { arenaMode: arena ? "MIXED" : undefined, memories: arena ? new Map() : undefined });
          console.log(`✔ ${a.id} ${r.title} ${JSON.stringify(r.types)}`);
        } catch (e) { failures++; console.log(`✖ ${a.id} ${callLog(e)}`); }
        await stop();
      }
      await ctx.close();
    }
  } finally {
    await browser.close();
    await db.$disconnect();
    await server.stop();
  }
  const groups = new Map<string, { h: Hit; screens: Set<string> }>();
  for (const h of hits) {
    const k = `${h.kind}|${h.vh}|${h.what.replace(/「.*」/, "「…」")}`;
    const g = groups.get(k) ?? { h, screens: new Set<string>() };
    g.screens.add(h.screen);
    groups.set(k, g);
  }
  const rows = [...groups.values()].sort((a, b) => a.h.kind.localeCompare(b.h.kind) || a.h.vh - b.h.vh);
  writeFileSync(path.join(OUT, "hits.json"), JSON.stringify(rows.map((r) => ({ ...r.h, screens: [...r.screens] })), null, 1));
  for (const r of rows) console.log(`${r.h.kind}\t${r.h.vh}\t${r.h.what}\t${r.h.detail}\t${[...r.screens].join(", ")}`);
  const count = (k: string, vh?: number) => rows.filter((r) => r.h.kind === k && (vh === undefined || r.h.vh === vh)).length;
  console.log(`CHECK-SUMMARY: ${VHS.map((v) => `V${v}: submit ${count("submit", v)}・submit-enter ${count("submit-enter", v)}・prompt ${count("prompt", v)}`).join(" / ")}・attr ${count("attr")}・enter ${count("enter")}（${failures ? `${failures} NG` : "画面 OK"}）`);
  process.exit(failures ? 1 : 0);
}

main().catch((e) => { console.error(e); process.exit(1); });
