/**
 * 改善ループ 8: 「ほんとうの 子どもの 話しかた・書きかた」で こまらないか（ブラウザ）。
 * いままでの ロボットの マイクは、お手本の 文が 1回で ぜんぶ とどいた。ここでは 1語ずつ とどく（とちゅうの 結果）・ゆっくり・いきつぎ。
 *
 *   npx next build && npx tsx scripts/loop8-voice.ts [--only second,own,...]
 *
 *  name    L1:「Hello! I'm Ken.」→ なまえまで きくか
 *  second  L321: 2つめの 候補「I want to thank my teacher.」→ その 文に なるか（1つめの friends に ならないか）
 *  own     L321: 自分の こたえ「… my grandpa」→ 候補の 文に かえられないか
 *  slow    L321: 4秒 かんがえて、1語 1.2秒で ゆっくり → とちゅうで きられないか
 *  long    L905 はつおん: ながい 文を さいごの ことばまで きくか
 *  half    L905 はつおん: 文の はじめの 2語だけ → 「いえた」に しないか（ゆるく しすぎて いないか）
 *  write   5年の テストの 採点: I am / I'm・コンマ なし・! と . → ○、ピリオド なし・つづりの まちがい → ○に しない
 *  hear    5年の まとめテスト: 文を 書く 問題で 声を きけるか
 *  yearly  ちからだめしの 話す 問題: いきつぎの あとの 文も こたえに 入るか
 *
 * マイクは ブラウザの 中で まねる（ほんものの 音声認識・iPhone では ない）。書きかたの 全レッスンの 計算は loop8-words.ts。
 */
import { mkdirSync } from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { PrismaClient } from "@prisma/client";
import type { Page } from "playwright";
import { chromium, LAUNCH_OPTS } from "./lib/browserLaunch";
import { ASSESSMENTS, getLesson, itemsOfLesson } from "@/lib/curriculum";
import { buildLessonFlow, type LessonStep } from "@/lib/curriculum/questions";
import { FAKE_MEDIA, callLog, waitArmed } from "./lib/e2eRobot";
import { CHOICE_BUTTONS, QUESTION_CARD } from "./lib/prodRobot";
import { argOf, ensureServer } from "./lib/checkServer";

const OUT = path.resolve(argOf("out", ".tmp/loop8/voice")!);
const ONLY = argOf("only")?.split(",");
const results: { name: string; ok: boolean }[] = [];
const check = (name: string, ok: boolean, detail: string) => { results.push({ name, ok }); console.log(`${ok ? "✔" : "✖"} ${name}: ${detail}`); };

/**
 * 1語ずつ とどく マイク。window.__say = { words, wait, each, pauseAt, pause }。
 * continuous で なければ、1.2秒 だまると おわり（final → end）。continuous なら いきつぎで 結果が わかれる。stop() は そこまでを final に して おわる。
 * window.__said = いい おわった 語の 数（アプリが とめたら ふえない）
 */
const MIC = `(() => {
  window.__said = 0; window.__starts = 0;
  class Rec {
    start() {
      window.__starts++;
      const s = window.__say; this._parts = [[]]; this._timers = []; this._over = false; window.__said = 0;
      if (!s) return;
      let t = s.wait || 300;
      const at = (ms, f) => this._timers.push(setTimeout(() => { if (!this._over) f(); }, ms));
      s.words.forEach((w, i) => {
        if (i && i === s.pauseAt) {
          t += 1200;
          at(t, () => { if (this.continuous) { this._emit(true); this._parts.push([]); } else this._end(); });
          t += (s.pause || 2500) - 1200;
        }
        t += s.each || 280;
        at(t, () => { window.__said = i + 1; this._parts[this._parts.length - 1].push(w); this._emit(false); });
      });
      if (!this.continuous) at(t + 1200, () => this._end());
      else at(t + 1200, () => this._emit(true));
    }
    _emit(last) {
      const parts = this._parts.filter((p) => p.length);
      if (!parts.length || !this.onresult || (!this.interimResults && !last)) return;
      const results = parts.map((p, i) => { const r = [{ transcript: p.join(" "), confidence: last || i < parts.length - 1 ? 0.9 : 0.5 }]; r.isFinal = last || i < parts.length - 1; return r; });
      this.onresult({ results });
    }
    _end() { if (this._over) return; this._emit(true); this._over = true; this._timers.forEach(clearTimeout); if (this.onend) this.onend(); }
    stop() { setTimeout(() => this._end(), 50); }
    abort() { this._over = true; (this._timers || []).forEach(clearTimeout); }
  }
  window.SpeechRecognition = Rec; window.webkitSpeechRecognition = Rec;
})();`;

interface Say { words: string[]; wait?: number; each?: number; pauseAt?: number; pause?: number }
type W = { __say: Say | null; __said: number; __starts: number };
const willSay = (page: Page, text: string, o: Omit<Say, "words"> = {}) => page.evaluate((s) => { (window as unknown as W).__say = s; }, { words: text.toLowerCase().replace(/[.,!?]/g, "").split(/\s+/), ...o });
const said = (page: Page) => page.evaluate(() => (window as unknown as W).__said);

async function main() {
  mkdirSync(OUT, { recursive: true });
  const server = await ensureServer(3810, "loop8");
  const db = new PrismaClient({ datasources: { db: { url: server.db! } } });
  const browser = await chromium.launch(LAUNCH_OPTS);

  /** upTo まで クリアした おためしの 子（ゲートも ごうかく） */
  const child = async (upTo: number) => {
    await db.rateLimitBucket.deleteMany({ where: { key: { startsWith: "trial-create:" } } });
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: "ja-JP", timezoneId: "Asia/Tokyo" });
    await ctx.addInitScript({ content: FAKE_MEDIA });
    await ctx.addInitScript({ content: MIC });
    const page = await ctx.newPage();
    page.on("dialog", (d) => void d.accept().catch(() => undefined));
    await page.goto(`${server.base}/welcome`, { waitUntil: "domcontentloaded" });
    await page.getByRole("button", { name: "おためしで あそぶ" }).click({ timeout: 60_000 });
    await page.waitForURL(/\/map$/, { timeout: 60_000, waitUntil: "commit" });
    await page.waitForLoadState("networkidle", { timeout: 30_000 }).catch(() => undefined);
    const token = (await ctx.cookies()).find((c) => c.name === "eq_trial_learner")!.value;
    const user = await db.user.findFirstOrThrow({ where: { trialTokenHash: createHash("sha256").update(token).digest("hex") } });
    const at = new Date(Date.now() - 36 * 3600_000);
    const day = at.toLocaleDateString("sv-SE", { timeZone: "Asia/Tokyo" });
    await db.lessonProgress.createMany({ data: Array.from({ length: upTo }, (_, i) => ({ userId: user.id, lessonNo: i + 1, status: "COMPLETED" as const, completedAt: at, completedOn: day, quizScore: 1, speedListeningBest: 1 })) });
    await db.testAttempt.createMany({ data: ASSESSMENTS.filter((a) => (a.kind === "MINI" || a.kind === "BOSS") && a.rangeEnd <= upTo)
      .map((a) => ({ userId: user.id, assessmentId: a.id, source: "NORMAL" as const, score: 1, passed: true, isFirstAttempt: true, takenOn: day, createdAt: at })) });
    return { ctx, page };
  };
  const open = async (page: Page, url: string) => {
    await page.goto(server.base + url, { waitUntil: "domcontentloaded" });
    await page.addStyleTag({ content: "nav.fixed.bottom-0, nav.fixed.bottom-0 * { pointer-events: none !important; }" });
  };
  /** 「つづきから」で その ステップへ */
  const jump = async (page: Page, n: number, kind: LessonStep["kind"]) => {
    await page.goto(`${server.base}/stickers`, { waitUntil: "domcontentloaded" });
    await page.evaluate(async ([no, k]) => {
      const d = await (await fetch(`/api/lessons/${no}`)).json() as { learnerRef: string; steps: { kind: string }[] };
      const kinds = d.steps.map((s) => s.kind);
      localStorage.setItem(`eq-lesson-resume-v1:${d.learnerRef}`, JSON.stringify({ ref: d.learnerRef, lessonNo: no, kinds: kinds.join(), step: kinds.indexOf(k as string), logs: [], quizScore: 1, speedBest: 1, at: Date.now() }));
    }, [n, kind] as const);
    await open(page, `/lesson/${n}`);
    await page.getByTestId("lesson-resume-go").click({ timeout: 45_000 });
  };
  /** かいわの さいしょの ばんに 話して、子どもの ふきだしに 出た 文を かえす */
  const talk = async (n: number, name: string, textOrPick: string | ((chips: string[]) => string), o: Omit<Say, "words"> = {}) => {
    const c = await child(n - 1);
    await jump(c.page, n, "conversation");
    await c.page.getByRole("button", { name: "▶ はじめる" }).click({ timeout: 20_000 });
    // 改善ループ 85: ループ 25 から 候補は <div>（候補 ＋ 🔊）の 中 → 🔊（data-hear）でない ボタンの 1つめの span
    const chips = c.page.locator("div.flex-wrap.gap-2 > div > button:not([data-hear]) > span:first-child");
    await chips.first().waitFor({ timeout: 10_000 });
    const shown = (await chips.allTextContents()).map((s) => s.trim());
    console.log(`   候補: ${shown.join(" ｜ ")}`);
    // 改善ループ 9: 候補は その日の あいて で かわる ことが ある → 画面に 出た 候補から えらべる
    const text = typeof textOrPick === "string" ? textOrPick : textOrPick(shown);
    await willSay(c.page, text, o);
    await c.page.getByRole("button", { name: /おして えいごで はなす/ }).click();
    const bubble = c.page.locator("ul[aria-live=polite] li.self-end").first();
    const got = await bubble.textContent({ timeout: 30_000 }).catch(() => "（なし）");
    const spoken = await said(c.page);
    await c.page.waitForTimeout(800);
    await c.page.screenshot({ path: path.join(OUT, `${name}.png`) });
    await c.ctx.close();
    return { got: (got ?? "").trim(), spoken, total: text.split(/\s+/).length };
  };
  const run = async (name: string, fn: () => Promise<void>) => {
    if (ONLY && !ONLY.includes(name)) return;
    console.log(`▶ ${name}`);
    await fn().catch((e) => check(name, false, `とちゅうで 止まった: ${callLog(e)}`));
  };

  try {
    await run("name", async () => {
      const r = await talk(1, "name", "Hello! I'm Ken.");
      check("name", /ken/i.test(r.got), `「Hello! I'm Ken.」→ ふきだし「${r.got}」（${r.spoken}/${r.total}語で おわり）`);
    });
    await run("second", async () => {
      // 改善ループ 9: 候補は その日の あいてで かわる → 画面の 2つめ（1つしか なければ それ）を いって、その 候補の 文に なるか
      let want = "";
      const r = await talk(303, "second", (c) => (want = c[1] ?? c[0]));
      check("second", r.got === want, `L303「${want}」→ ふきだし「${r.got}」（${r.spoken}/${r.total}語で おわり）`);
    });
    await run("own", async () => {
      const r = await talk(321, "own", "I want to thank my grandpa.");
      check("own", /grandpa/i.test(r.got), `「… my grandpa.」→ ふきだし「${r.got}」（${r.spoken}/${r.total}語で おわり）`);
    });
    await run("slow", async () => {
      let want = "";
      const r = await talk(303, "slow", (c) => (want = c[1] ?? c[0]), { wait: 4000, each: 1100 });
      check("slow", r.got === want, `4秒 かんがえて ゆっくり → ふきだし「${r.got}」（${r.spoken}/${r.total}語で おわり）`);
    });

    const l905 = getLesson(905)!;
    const pron = buildLessonFlow(l905).find((s) => s.kind === "pronunciation") as Extract<LessonStep, { kind: "pronunciation" }>;
    const targets = pron.itemIds.map((id) => itemsOfLesson(l905).find((i) => i.id === id)!.text);
    const long = targets[targets.length - 1];
    /** はつおんの ステップで ながい 文まで すすむ */
    const toLong = async (page: Page) => {
      await jump(page, 905, "pronunciation");
      for (const t of targets.slice(0, -1)) {
        await page.getByText(t, { exact: true }).first().waitFor({ timeout: 20_000 });
        await willSay(page, t);
        await page.getByRole("button", { name: /いってみる/ }).click();
        await page.getByRole("button", { name: /つぎの ことば/ }).click({ timeout: 20_000 });
      }
      await page.getByText(long, { exact: true }).first().waitFor({ timeout: 20_000 });
    };
    await run("long", async () => {
      const c = await child(904);
      await toLong(c.page);
      await willSay(c.page, long);
      await c.page.getByRole("button", { name: /いってみる/ }).click();
      await c.page.getByText("すごい！ じょうずに いえたね！").waitFor({ timeout: 30_000 });
      const n = await said(c.page);
      const total = long.split(/\s+/).length;
      await c.page.screenshot({ path: path.join(OUT, "long.png") });
      check("long", n === total, `「${long}」→ ${n}/${total}語 いった ところで「いえたね！」`);
      await c.ctx.close();
    });
    await run("half", async () => {
      const c = await child(904);
      await toLong(c.page);
      await willSay(c.page, long.split(/\s+/).slice(0, 2).join(" "));
      await c.page.getByRole("button", { name: /いってみる/ }).click();
      await c.page.waitForTimeout(6000);
      const praised = await c.page.getByText("すごい！ じょうずに いえたね！").count();
      check("half", praised === 0, `はじめの 2語だけ →「いえたね！」${praised}回（0 なら 正しい）`);
      await c.ctx.close();
    });

    await run("write", async () => {
      const c = await child(1);
      const items = [804, 806, 848].map((n) => itemsOfLesson(getLesson(n)!).find((i) => i.schoolCore && /\bI'm\b/.test(i.text))!);
      const grade = (itemId: string, answer: string) => c.page.evaluate(async (b) => (await (await fetch("/api/grade/written", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(b) })).json() as { verdict: string }).verdict, { itemId, answer, strictness: "school" });
      const good: string[] = [];
      const bad: string[] = [];
      for (const i of items) {
        for (const a of new Set([i.text.replace("I'm", "I am"), i.text.replace(/,/g, ""), i.text.replace(/\. (?=[A-Z])/g, "."), i.text.replace(/\.$/, " .")])) if (await grade(i.id, a) !== "PASS") good.push(a);
        for (const a of [i.text.replace(/\.$/, ""), i.text.replace("I'm", "i'm"), i.text.replace("I'm", "Im"), i.text.replace(/([a-z]{2})[a-z]([a-z])/, "$1$2")]) if (await grade(i.id, a) === "PASS") bad.push(a);
      }
      check("write", good.length === 0 && bad.length === 0, `正しいのに ○で ない: ${good.length}こ（${good.slice(0, 2).join(" ｜ ")}）・まちがいなのに ○: ${bad.length}こ（${bad.slice(0, 2).join(" ｜ ")}）`);
      await c.ctx.close();
    });

    await run("hear", async () => {
      const c = await child(845);
      let sentences = 0;
      let withVoice = 0;
      await open(c.page, "/test/mini-841-845");
      const counter = c.page.getByText(/^\d+ \/ \d+$/).first();
      await counter.waitFor({ timeout: 45_000 });
      const jaOf = new Map([841, 842, 843, 844, 845].flatMap((n) => itemsOfLesson(getLesson(n)!)).map((i) => [`「${i.ja}」を えいごで かいてみよう`, i.text]));
      for (let i = 0; i < 15; i++) {
        const card = c.page.locator(QUESTION_CARD).first();
        const h = await card.elementHandle({ timeout: 15_000 }).catch(() => null);
        if (!h) break;
        const spell = card.getByLabel("えいごで かいてね");
        if (await spell.isVisible().catch(() => false)) {
          const en = jaOf.get((await card.locator("p").first().textContent())!.trim()) ?? "";
          if (en.includes(" ")) {
            sentences++;
            if (await card.getByRole("button", { name: "もういちど きく" }).count()) withVoice++;
            await c.page.screenshot({ path: path.join(OUT, "hear.png") });
          }
          await spell.fill(en || "x");
          await card.getByRole("button", { name: "こたえる" }).click();
        } else {
          await waitArmed(card);
          await card.locator(CHOICE_BUTTONS).first().click({ timeout: 10_000 });
        }
        await h.waitForElementState("hidden", { timeout: 20_000 }).catch(() => undefined);
      }
      check("hear", sentences > 0 && withVoice === sentences, `文を 書く 問題 ${sentences}こ の うち 声を きける ${withVoice}こ`);
      await c.ctx.close();
    });

    await run("yearly", async () => {
      const c = await child(10);
      await open(c.page, "/yearly");
      await c.page.getByRole("button", { name: "はじめる ▶" }).click({ timeout: 45_000 });
      await c.page.waitForTimeout(800);
      // きく・よむは とばして「はなす」から（つづきから）
      await c.page.evaluate(() => {
        const k = Object.keys(localStorage).find((x) => x.startsWith("eq-yearly-resume-v1"))!;
        localStorage.setItem(k, JSON.stringify({ ...JSON.parse(localStorage.getItem(k)!), phase: "speaking", idx: 0 }));
      });
      await open(c.page, "/yearly");
      await c.page.getByTestId("yearly-resume-go").click({ timeout: 45_000 });
      await willSay(c.page, "My name is Ken. I like soccer.", { pauseAt: 4, pause: 2500 });
      await c.page.getByRole("button", { name: /タップして/ }).click({ timeout: 20_000 });
      await c.page.getByRole("button", { name: /つづけて/ }).waitFor({ timeout: 30_000 });
      const heard = (await c.page.getByTestId("yearly-heard").textContent()) ?? "";
      await c.page.screenshot({ path: path.join(OUT, "yearly.png") });
      check("yearly", /my name is ken i like soccer/i.test(heard), `「My name is Ken.（いきつぎ 2.5秒）I like soccer.」→ ${heard}`);
      // 改善ループ 43: きいて いる とちゅうで「つぎへ」→ そこまでの ことばが こたえに のこる
      await c.page.getByRole("button", { name: /^つぎへ/ }).click();
      await willSay(c.page, "I have a big dog at home");
      await c.page.getByRole("button", { name: /タップして/ }).click({ timeout: 20_000 });
      await c.page.getByText(/“.*big/i).waitFor({ timeout: 20_000 });
      await c.page.getByRole("button", { name: /^つぎ/ }).click();
      await c.page.waitForTimeout(500);
      const kept = await c.page.evaluate(() => {
        const k = Object.keys(localStorage).find((x) => x.startsWith("eq-yearly-resume-v1"))!;
        return Object.values((JSON.parse(localStorage.getItem(k)!) as { answers: { speaking: Record<string, string> } }).answers.speaking).join(" | ");
      });
      check("yearlyNext: とちゅうで「つぎへ」", /big/i.test(kept), kept);
      await c.ctx.close();
    });
  } finally {
    await browser.close().catch(() => undefined);
    await server.stop();
    await Promise.race([db.$disconnect(), new Promise((ok) => setTimeout(ok, 5000))]);
  }
  const ng = results.filter((r) => !r.ok).length;
  console.log(`CHECK-SUMMARY: loop8-voice ${ng ? `NG ${ng}` : "OK"} ${results.length - ng}/${results.length}`);
  process.exit(ng ? 1 : 0);
}

main().catch((e) => { console.error(callLog(e)); process.exit(1); });
