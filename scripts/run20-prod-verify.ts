/**
 * run20 本番の 確認: デプロイした サイトで（合い言葉あり・ANTHROPIC_API_KEY なし = 台本の かいわ）
 *   1. おためしで レッスン1 を 画面で さいごまで → かいわ（ロールプレイ台本）の 筋・子どもの こたえが 相手の セリフに あう
 *   2. レッスン900 の かいわを 本番の /api/conversation で さいごまで（候補の 1つめを えらぶ 子）
 *      → ターン数・こたえが あう・ほかの なまえで よばない・とちゅうで さよならしない・さいごに おわる
 *
 *   npx tsx scripts/run20-prod-verify.ts [--secrets <path>]
 *
 * ひみつ（合い言葉など）は 画面にも ログにも 出さない。けっかは docs/run20/prod-verify.md。
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import type { Page } from "playwright";
import { chromium } from "./lib/browserLaunch";
import { FAKE_MEDIA, callLog, playLesson } from "./lib/e2eRobot";
import { lessonOracle } from "./lib/prodRobot";
import { argOf } from "./lib/checkServer";
import { getLesson } from "../src/lib/curriculum";
import { buildLessonFlow } from "../src/lib/curriculum/questions";
import { CHARACTER_NAME, buildSuggestions, pickConversationPartner, starterLine, type ConversationTurn } from "../src/lib/conversation/engine";
import { implausibleAnswer } from "../src/lib/conversation/simulate";

const ROOT = path.resolve(__dirname, "..");
const SECRETS = argOf("secrets") ?? path.join(os.homedir(), "Desktop", "eigo-quest-secrets.txt");
const SHOTS = path.join(ROOT, "docs", "run20", "screens", "prod");
const DOC = path.join(ROOT, "docs", "run20", "prod-verify.md");
const PHONE = { width: 390, height: 844 };

function readSecrets(file: string): Record<string, string> {
  if (!existsSync(file)) throw new Error("ひみつファイルが ない");
  const out: Record<string, string> = {};
  for (const line of readFileSync(file, "utf8").split(/\r?\n/)) {
    const m = /^([A-Z][A-Z0-9_]*)=(.*)$/.exec(line.trim());
    if (m) out[m[1]] = m[2].trim().replace(/^"(.*)"$/, "$1");
  }
  return out;
}
const S = readSecrets(SECRETS);
const BASE = (S.APP_BASE_URL ?? "").replace(/\/+$/, "");
const PASSWORD = S.SITE_ACCESS_PASSWORD ?? "";
const SECRET_VALUES = Object.entries(S).filter(([k, v]) => v.length >= 8 && k !== "APP_BASE_URL" && k !== "SUPABASE_REGION" && k !== "STORAGE_DRIVER").map(([, v]) => v);
const mask = (s: string) => SECRET_VALUES.reduce((t, v) => t.split(v).join("***"), s);

const results: { label: string; ok: boolean; detail?: string }[] = [];
const report: string[] = [];
function check(label: string, ok: boolean, detail?: unknown) {
  const d = detail === undefined ? undefined : mask(typeof detail === "string" ? detail : JSON.stringify(detail)).slice(0, 800);
  results.push({ label, ok, detail: ok ? undefined : d });
  console.log(`${ok ? "✔" : "✖"} ${label}${!ok && d ? `\n    ${d}` : ""}`);
  return ok;
}
async function shot(page: Page, name: string) {
  mkdirSync(SHOTS, { recursive: true });
  await page.screenshot({ path: path.join(SHOTS, `${name}.png`), fullPage: false, timeout: 15_000 }).catch(() => undefined);
}

const NAME_RE = "(?:Ms\\.\\s+)?(Haru|Riko|Kiko|Birimo|Emma)";
const claimed = (t: string) => [...t.replace(/"[^"]*"/g, "").matchAll(new RegExp(`\\b(?:I'm|I am|My name is|Call me)\\s+${NAME_RE}\\b`, "g"))].map((m) => m[1]);
const addressed = (t: string) => [...t.replace(/"[^"]*"/g, "").matchAll(new RegExp(`(?:^|[,!.?]\\s*)(?:\\w+\\s+){0,4}?${NAME_RE}[.!?]`, "g"))].map((m) => m[1]);

/** PARTNER / CHILD の ログで 筋を みる */
function dialogProblems(partner: string, log: { who: "PARTNER" | "CHILD"; text: string }[]): string[] {
  const p: string[] = [];
  const partnerLines = log.filter((l) => l.who === "PARTNER").map((l) => l.text);
  partnerLines.forEach((t, i) => {
    for (const n of claimed(t)) if (n !== partner) p.push(`相手（${partner}）が ほかの なまえを 名のった「${t}」`);
    if (i < partnerLines.length - 1 && /See you next time|See you in World|Let's go to World/i.test(t)) p.push(`とちゅうで さよなら「${t}」`);
    if (/[぀-ヿ㐀-鿿]/.test(t)) p.push(`英語の セリフに 日本語「${t}」`);
    if (i > 0 && t === partnerLines[i - 1]) p.push(`おなじ セリフを くりかえした「${t}」`);
  });
  log.forEach((l, i) => {
    if (l.who !== "CHILD") return;
    for (const n of claimed(l.text)) if (n === partner) p.push(`子どもが 相手の なまえを 名のった「${l.text}」`);
    for (const n of addressed(l.text)) if (n !== partner && n !== "Emma") p.push(`子どもが ほかの キャラ（${n}）に よびかけた「${l.text}」`);
    const prev = log.slice(0, i).reverse().find((x) => x.who === "PARTNER");
    if (prev) { const why = implausibleAnswer(prev.text, l.text); if (why) p.push(`こたえが あわない: 「${prev.text}」→「${l.text}」（${why}）`); }
  });
  return p;
}

const table = (partner: string, log: { who: string; text: string }[]) => ["| だれ | セリフ |", "|---|---|", ...log.map((l) => `| ${l.who === "PARTNER" ? partner : "子ども"} | ${l.text.replace(/\|/g, "／")} |`)];

async function main() {
  if (!/^https:\/\//.test(BASE) || !PASSWORD) throw new Error("ひみつファイルに APP_BASE_URL と SITE_ACCESS_PASSWORD が ない");
  console.log("▶ run20 本番の 確認（レッスン1・レッスン900 の かいわ）");
  const t0 = Date.now();
  const anon = await fetch(`${BASE}/welcome`, { redirect: "manual" });
  check(`合い言葉 なしでは /welcome ${anon.status}`, anon.status === 401, anon.status);
  const health = (await fetch(`${BASE}/api/health`).then((r) => r.json()).catch(() => null)) as { ok?: boolean; db?: { reachable?: boolean } } | null;
  check("/api/health ok・DB つながる", health?.ok === true && health?.db?.reachable === true, health);

  const browser = await chromium.launch({ args: ["--autoplay-policy=no-user-gesture-required"] });
  const ctx = await browser.newContext({ viewport: PHONE, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: "ja-JP", timezoneId: "Asia/Tokyo" });
  ctx.setDefaultTimeout(30_000);
  ctx.setDefaultNavigationTimeout(90_000);
  await ctx.addInitScript({ content: FAKE_MEDIA });
  const page = await ctx.newPage();
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message.slice(0, 200)}`));
  page.on("console", (m) => {
    if (m.type() !== "error") return;
    const t = m.text();
    if (/^Failed to load resource|Failed to fetch RSC payload/.test(t)) return;
    errors.push(`console.error: ${t.slice(0, 200)}`);
  });
  page.on("response", (r) => { if (r.status() >= 500) errors.push(`${r.status()} ${r.request().method()} ${new URL(r.url()).pathname}`); });
  try {
    await page.goto(`${BASE}/welcome`, { waitUntil: "domcontentloaded" });
    await page.getByLabel("合い言葉").fill(PASSWORD);
    await page.getByRole("button", { name: "入る" }).click();
    await page.waitForURL(/\/welcome$/);
    check("合い言葉で 入る（cookie eq_site_gate）", (await ctx.cookies()).some((c) => c.name === "eq_site_gate"));
    await page.getByRole("button", { name: "おためしで あそぶ" }).click({ timeout: 60_000 });
    await page.waitForURL(/\/map$/, { timeout: 60_000 });
    await page.getByRole("list", { name: "ぼうけんマップ" }).waitFor({ timeout: 45_000 });
    check("おためしで あそぶ → マップ", (await ctx.cookies()).some((c) => c.name === "eq_trial_learner"));

    // 1. レッスン1 を 画面で さいごまで
    try {
      await page.goto(`${BASE}/lesson/1`, { waitUntil: "domcontentloaded" });
      const kinds = buildLessonFlow(getLesson(1)!).map((s) => s.kind);
      const r = await playLesson(page, 1, kinds, lessonOracle(1));
      check(`レッスン1 ステップ ${r.steps.length}/${kinds.length}`, r.steps.length === kinds.length, r.steps);
      check(`クリア画面「${r.resultTitle}」`, r.resultTitle === "Lesson 1 クリア！", r.resultTitle);
      await shot(page, "lesson1-clear");
      const log = (r.conversationLog ?? []).map((l) => { const [who, ...rest] = l.split(": "); return { who: who === "PARTNER" ? "PARTNER" as const : "CHILD" as const, text: rest.join(": ") }; });
      const step1 = buildLessonFlow(getLesson(1)!).find((s) => s.kind === "conversation");
      const partnerEn = CHARACTER_NAME[(step1 && step1.kind === "conversation" ? step1.character : undefined) ?? pickConversationPartner(1, getLesson(1)!.conversation)];
      const probs = dialogProblems(partnerEn, log);
      const childTurns = log.filter((l) => l.who === "CHILD").length;
      check(`レッスン1 の かいわ（${r.conversationPartner}・子ども ${childTurns} ターン）の 筋が とおる`, childTurns >= 3 && probs.length === 0, probs.length ? probs : `ターン ${childTurns}`);
      report.push("## レッスン1 の かいわ（本番の 画面）", "", `- 相手: ${r.conversationPartner}`, `- めあて: ${r.conversationGoal}`, "", ...table(r.conversationPartner ?? "", log), "",
        "ターンごとの 候補:", "", ...(r.conversationSuggestions ?? []).map((s, k) => `- ターン${k + 1}: ${s.map((x) => `「${x}」`).join(" ")}`), "");
      console.log(`    かいわ:\n      ${log.map((l) => `${l.who}: ${l.text}`).join("\n      ")}`);
    } catch (e) {
      check("レッスン1（とちゅうで 止まった）", false, callLog(e));
      await shot(page, "fail-lesson1");
    }

    // 2. レッスン900 の かいわ（本番の API。おためしの cookie と 合い言葉の cookie で）
    try {
      const conv = getLesson(900)!.conversation!;
      const step = buildLessonFlow(getLesson(900)!).find((s) => s.kind === "conversation");
      const character = (step && step.kind === "conversation" ? step.character : undefined) ?? pickConversationPartner(900, conv);
      const partnerEn = CHARACTER_NAME[character];
      const history: ConversationTurn[] = [{ role: "ai", text: starterLine(conv, character, 900) }];
      const log: { who: "PARTNER" | "CHILD"; text: string }[] = [{ who: "PARTNER", text: history[0].text }];
      const chips: string[][] = [];
      // 1ターンめの 候補は 画面と おなじく 台本の さいしょの ターンから（API に 空の こたえを おくると 候補が かえる）
      let suggestions: string[] = buildSuggestions(conv, [], 3, character, 900);
      let done = false; let turns = 0; let source = "";
      while (!done && turns < 12) {
        if (suggestions.length === 0) throw new Error(`ターン${turns + 1} の 候補が ない`);
        chips.push(suggestions);
        const childText = suggestions[0];
        log.push({ who: "CHILD", text: childText });
        const res = (await page.evaluate(async (body) => {
          const r = await fetch("/api/conversation", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
          return { status: r.status, json: await r.json().catch(() => null) };
        }, { lessonNo: 900, character, history, childText })) as { status: number; json: { replyEn: string; suggestions: string[]; done: boolean; source: string } | null };
        if (res.status !== 200 || !res.json) throw new Error(`/api/conversation ${res.status}`);
        history.push({ role: "child", text: childText }, { role: "ai", text: res.json.replyEn });
        log.push({ who: "PARTNER", text: res.json.replyEn });
        suggestions = res.json.suggestions; done = res.json.done; source = res.json.source; turns++;
      }
      const probs = dialogProblems(partnerEn, log);
      check(`レッスン900 の かいわ（${partnerEn}・子ども ${turns} ターン・${source}）が さいごまで いく`, done && turns >= 4 && turns <= 8 && source === "script", { done, turns, source });
      check("レッスン900 の かいわの 筋が とおる（こたえが あう・なまえ・とちゅうで さよならしない）", probs.length === 0, probs);
      report.push("## レッスン900 の かいわ（本番の /api/conversation・候補の 1つめを えらぶ 子）", "", `- 相手: ${partnerEn}`, `- めあて: ${conv.aiTask.goalJa}`, "", ...table(partnerEn, log), "",
        "ターンごとの 候補:", "", ...chips.map((s, k) => `- ターン${k + 1}: ${s.map((x) => `「${x}」`).join(" ")}`), "");
      console.log(`    L900 かいわ:\n      ${log.map((l) => `${l.who}: ${l.text}`).join("\n      ")}`);
    } catch (e) {
      check("レッスン900 の かいわ（とちゅうで 止まった）", false, callLog(e));
    }
    check("画面の エラー・5xx なし", errors.length === 0, errors.slice(0, 5));
  } finally {
    await browser.close();
  }
  const ng = results.filter((x) => !x.ok);
  const summary = `run20-prod-verify ${ng.length === 0 ? "OK" : "NG"} ${results.length - ng.length}/${results.length}（${Math.round((Date.now() - t0) / 1000)} 秒）`;
  mkdirSync(path.dirname(DOC), { recursive: true });
  writeFileSync(DOC, mask([
    "# run20 本番の 確認（scripts/run20-prod-verify.ts）", "",
    `- 日時: ${new Date().toISOString()}／スマホ 390×844／おためし／ANTHROPIC_API_KEY なし（台本の かいわ）`, `- けっか: **${summary}**`, "",
    ...results.map((x) => `- ${x.ok ? "✅" : "❌"} ${x.label}${x.detail ? `（${x.detail}）` : ""}`), "", ...report,
  ].join("\n")) + "\n");
  console.log(`\nCHECK-SUMMARY: ${summary}`);
  for (const x of ng) console.log(`  ✖ ${x.label} ${x.detail ?? ""}`);
  process.exitCode = ng.length === 0 ? 0 : 1;
}

main().catch((e) => {
  console.error(mask(`エラー: ${(e as Error)?.message ?? e}`));
  process.exit(1);
});
