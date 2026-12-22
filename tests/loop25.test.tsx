/**
 * 改善ループ 25: ホーム画面の アイコン（manifest・iPhone の マイク）・合い言葉の cookie を のばす・かいわの こたえを きく
 */
import { existsSync } from "node:fs";
import path from "node:path";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import sharp from "sharp";
import manifest from "@/app/manifest";
import { metadata } from "@/app/layout";
import { middleware } from "@/middleware";
import { GATE_COOKIE, GATE_TTL_MS, gateCookieNeedsRenewal, isGateExempt, signGateCookie, verifyGateCookie } from "@/lib/siteGate";
import { guidePageHtml } from "@/lib/guide/guideHtml";
import { listenForTarget } from "@/lib/speech/recognition";
import { matchSpeech } from "@/lib/speech/speechMatch";
import { ConversationStep } from "@/components/lesson/ConversationStep";
import { getLesson } from "@/lib/curriculum";
import { conversationTtsLines, pickConversationPartner } from "@/lib/conversation/engine";
import { buildRolePlay, spokenSlotModel } from "@/lib/conversation/roleplay";

vi.mock("next/font/google", () => ({ M_PLUS_Rounded_1c: () => ({ variable: "font" }) }));

const PASSWORD = "kirin-ringo-7Hq2-sora-umi-31";
const DAY = 86_400_000;

describe("ホーム画面に 追加（manifest）", () => {
  it("どこで 追加しても はじめの 画面・アイコンの ファイルと 大きさが 合う・合い言葉の 外", async () => {
    const m = manifest();
    expect(m.start_url).toBe("/");
    expect(m.display).toBe("minimal-ui");
    for (const i of m.icons!) {
      const file = path.join(__dirname, "..", "public", i.src);
      expect(existsSync(file), i.src).toBe(true);
      const meta = await sharp(file).metadata();
      expect(`${meta.width}x${meta.height}`).toBe(i.sizes);
      expect(isGateExempt(i.src), i.src).toBe(true);
    }
    expect(isGateExempt("/manifest.webmanifest")).toBe(true);
    for (const p of ["/icons/x.png", "/icons/", "/icon.pngx", "/art/characters/birimo-happy.webp", "/manifest.webmanifest/x"]) expect(isGateExempt(p), p).toBe(false);
  });
  it("iPhone で Web アプリに かってに しない（マイクの ため）", () => {
    expect(metadata.appleWebApp).toMatchObject({ capable: false });
  });
  it("ガイドは iPhone の「Webアプリとして開く」を オフに する ことを 書く", () => {
    const html = guidePageHtml();
    expect(html).toContain("Webアプリとして開く");
    expect(html.indexOf("Webアプリとして開く")).toBeLessThan(html.indexOf("Android（Chrome）</h3>"));
  });
});

describe("合い言葉の cookie: つかって いる あいだは きれない", () => {
  beforeEach(() => { vi.stubEnv("SITE_ACCESS_PASSWORD", PASSWORD); });
  afterEach(() => { vi.unstubAllEnvs(); vi.useRealTimers(); });
  const go = (p: string, value: string, method = "GET") =>
    middleware(new NextRequest(`https://app.example.test${p}`, { method, headers: { host: "app.example.test", origin: "https://app.example.test", cookie: `${GATE_COOKIE}=${value}; eq_trial_learner=x` } }));

  it("のこりが 23日より 少ない ときだけ、画面を ひらくと 30日に のびる", async () => {
    const old = (await signGateCookie(PASSWORD, Date.now() - 10 * DAY)).value;
    const res = await go("/map", old);
    const set = res.cookies.get(GATE_COOKIE);
    expect(set?.httpOnly).toBe(true);
    expect(await verifyGateCookie(set!.value, PASSWORD, Date.now() + 29 * DAY)).toBe(true);
    const fresh = (await signGateCookie(PASSWORD)).value;
    expect((await go("/map", fresh)).cookies.get(GATE_COOKIE)).toBeUndefined();
  });
  it("ファイル・API・きれた cookie・まえの 合い言葉では のばさない", async () => {
    const old = (await signGateCookie(PASSWORD, Date.now() - 10 * DAY)).value;
    for (const p of ["/api/map", "/_next/static/chunks/main.js", "/tts/audio/a.mp3", "/workbooks/month-01.pdf"]) expect((await go(p, old)).cookies.get(GATE_COOKIE), p).toBeUndefined();
    const expired = (await signGateCookie(PASSWORD, Date.now() - GATE_TTL_MS - 1000)).value;
    const other = (await signGateCookie("another-password", Date.now() - 10 * DAY)).value;
    for (const v of [expired, other]) {
      const res = await go("/map", v);
      expect(res.status).toBe(401);
      expect(res.cookies.get(GATE_COOKIE)).toBeUndefined();
    }
  });
  it("gateCookieNeedsRenewal は こわれた 値で false", () => {
    for (const v of [undefined, null, "", "x", "v1.abc.def"]) expect(gateCookieNeedsRenewal(v)).toBe(false);
  });
});

describe("iPhone の ホーム画面の アプリの マイク", () => {
  afterEach(() => { vi.unstubAllGlobals(); vi.useRealTimers(); });
  type R = { onstart?: () => void; onerror?: (e: unknown) => void; onend?: () => void };
  function setup(standalone: boolean | undefined, run: (r: R) => void) {
    const store = new Map<string, string>();
    const events: string[] = [];
    class Rec { start() { setTimeout(() => run(this as unknown as R), 0); } stop() { (this as unknown as R).onend?.(); } abort() {} }
    vi.stubGlobal("navigator", { standalone });
    vi.stubGlobal("window", {
      webkitSpeechRecognition: Rec,
      sessionStorage: { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v) },
      dispatchEvent: (e: Event) => { events.push(e.type); return true; },
    });
    return { store, events };
  }
  const listen = () => listenForTarget("dog", matchSpeech, { timeoutMs: 30 }).result;

  it("ことわられたら「この きかいでは つかえない」・おぼえて 知らせる", async () => {
    const { store, events } = setup(true, (r) => r.onerror?.({ error: "service-not-allowed" }));
    expect(await listen()).toEqual({ kind: "unavailable", reason: "home-screen" });
    expect(store.size).toBe(1);
    expect(events).toHaveLength(1);
  });
  it("なにも はじまらずに おわっても「きこえなかった」に しない", async () => {
    setup(true, () => undefined);
    expect(await listen()).toEqual({ kind: "unavailable", reason: "home-screen" });
  });
  it("はじまって だまって いた ときは いままでどおり（iPhone で なおったら そのまま つかえる）", async () => {
    const { store } = setup(true, (r) => { r.onstart?.(); r.onend?.(); });
    expect(await listen()).toEqual({ kind: "silence" });
    expect(store.size).toBe(0);
  });
  it("ふつうの ブラウザは いままでどおり", async () => {
    setup(undefined, (r) => r.onerror?.({ error: "service-not-allowed" }));
    // loop145: Siri・音声入力 オフ（service-not-allowed）は「ゆるして」では なく「つかえない（Siri オフ）」
    // loop146: 「Siri を オンに」（reason service-not-allowed）は アップルの きかい だけ。ここは userAgent が ない きかい → service-off
    expect(await listen()).toEqual({ kind: "unavailable", reason: "service-off" });
    setup(undefined, (r) => r.onerror?.({ error: "not-allowed" }));
    expect(await listen()).toEqual({ kind: "denied" });
    setup(undefined, (r) => r.onend?.());
    expect(await listen()).toEqual({ kind: "silence" });
  });
});

describe("おためしの しるし（iPhone は 画面が 入れた cookie を 7日で けす）", () => {
  it("画面からの POST /api/trial にも サーバーが eq_trial を 入れる（1年）", async () => {
    const { POST } = await import("@/app/api/trial/route");
    const res = await POST(new Request("https://app.example.test/api/trial", { method: "POST", headers: { "content-type": "application/json" }, body: "{}" }), {});
    expect(res.ok).toBe(true);
    expect(res.headers.getSetCookie().join("\n")).toMatch(/eq_trial=1; Path=\/; Max-Age=31536000/);
    const form = await POST(new Request("https://app.example.test/api/trial", { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body: "" }), {});
    expect(form.status).toBe(303);
    expect(form.headers.getSetCookie().filter((c) => c.startsWith("eq_trial="))).toHaveLength(1);
  });
});

describe("かいわの こたえを きく", () => {
  it("どの 候補も 声の 計画に 入る", () => {
    const conv = getLesson(1)!.conversation!;
    const who = pickConversationPartner(1, conv);
    const lines = new Set(conversationTtsLines(conv, who, 1));
    for (const s of buildRolePlay(1, conv, who).steps) for (const c of s.child) expect(lines.has(spokenSlotModel(c)), c).toBe(true);
  });
  it("候補 1つずつに 🔊（きく）が ある", () => {
    const html = renderToStaticMarkup(
      <ConversationStep lessonNo={1} conversation={getLesson(1)!.conversation} items={[]} onDone={() => undefined}
        initial={{ started: true, bubbles: [{ role: "ai", text: "Hello!" }], suggestions: ["Hello.", "I'm 〇〇."] }} />,
    );
    expect(html).toContain("ハルと おはなし");
    expect(html).not.toContain("Haruと");
    expect(html.match(/data-hear/g)).toHaveLength(2);
    expect(html).toContain('aria-label="Hello.（きく）"');
  });
});
