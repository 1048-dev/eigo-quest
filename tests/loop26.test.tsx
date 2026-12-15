/**
 * 改善ループ 26: はじめる ときに 電波が わるい・あそんで いる あいだに アプリが あたらしく なった
 * （画面の うごきは scripts/loop26-signal.ts が ブラウザで たしかめる）
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import vm from "node:vm";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import NotFound from "@/app/not-found";
import { AwayCard } from "@/components/common/AwayCard";
import { isChunkError, mayReload, RELOAD_GAP_MS, reloadOnce, retryImport } from "@/lib/device/freshPage";

const chunkError = Object.assign(new Error("Loading chunk 123 failed."), { name: "ChunkLoadError" });
const KANJI = /[一-鿿]/;
const textOf = (html: string) => html.replace(/<(style|script)[\s\S]*?<\/\1>/g, "").replace(/<[^>]+>/g, " ");

describe("スクリプトが とどかない（freshPage）", () => {
  afterEach(() => { vi.unstubAllGlobals(); });

  it("チャンクの 失敗だけ 見わける（webpack・Safari・Firefox・Chrome の 文）", () => {
    for (const e of [chunkError, new Error("Loading CSS chunk 9 failed."), new TypeError("Importing a module script failed."),
      new TypeError("error loading dynamically imported module: x"), new TypeError("Failed to fetch dynamically imported module: x")]) expect(isChunkError(e), e.message).toBe(true);
    for (const e of [new TypeError("x is undefined"), new TypeError("Failed to fetch"), null, undefined, "ChunkLoadError", {}]) expect(isChunkError(e)).toBe(false);
  });

  it("retryImport は 3回まで。さいごの エラーは そのまま", async () => {
    const ok = vi.fn().mockRejectedValueOnce(chunkError).mockRejectedValueOnce(chunkError).mockResolvedValue("m");
    expect(await retryImport(ok, 0)).toBe("m");
    expect(ok).toHaveBeenCalledTimes(3);
    const bad = vi.fn().mockRejectedValue(chunkError);
    await expect(retryImport(bad, 0)).rejects.toBe(chunkError);
    expect(bad).toHaveBeenCalledTimes(3);
  });

  it("読みなおしは 1分に 1回だけ・電波が ない とき・ほかの エラー・しるしを のこせない ときは しない", () => {
    const reload = vi.fn();
    const store = new Map<string, string>();
    const sessionStorage = { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v) };
    vi.stubGlobal("window", { location: { reload }, sessionStorage });
    vi.stubGlobal("navigator", { onLine: false });
    expect(reloadOnce(chunkError)).toBe(false);
    vi.stubGlobal("navigator", { onLine: true });
    expect(reloadOnce(new TypeError("x is undefined"))).toBe(false);
    expect(reloadOnce(chunkError)).toBe(true);
    expect(reloadOnce(chunkError)).toBe(false);
    expect(reload).toHaveBeenCalledTimes(1);
    vi.stubGlobal("window", { location: { reload }, sessionStorage: { getItem: () => null, setItem: () => { throw new Error("きんし"); } } });
    expect(reloadOnce(chunkError)).toBe(false);
    expect(reload).toHaveBeenCalledTimes(1);
  });
  it("mayReload: はじめて・時計が もどった・1分 すぎた", () => {
    const now = 1_000_000_000;
    expect(mayReload(null, now)).toBe(true);
    expect(mayReload("x", now)).toBe(true);
    expect(mayReload(String(now + 5000), now)).toBe(true);
    expect(mayReload(String(now - 1000), now)).toBe(false);
    expect(mayReload(String(now - RELOAD_GAP_MS - 1), now)).toBe(true);
  });
});

describe("画面の 文は 1年生も 読める かな", () => {
  it("とどかなかった カード", () => {
    const html = renderToStaticMarkup(<AwayCard testId="t" note="いままでの きろくは ちゃんと のこって いるよ。" back={{ href: "/map", label: "マップへ" }} practice={{ label: "れんしゅう", onClick: () => undefined }} />);
    expect(html).toContain('role="alert"');
    expect(html).toContain("もういちど");
    expect(textOf(html)).not.toMatch(KANJI);
  });
  it("ない ページ", () => {
    const html = renderToStaticMarkup(<NotFound />);
    expect(textOf(html)).toContain("みつからない");
    expect(html).toContain('href="/"');
    expect(textOf(html)).not.toMatch(KANJI);
  });
});

describe("public/sw.js（電波なしの 1まい）", () => {
  const src = readFileSync(path.join(__dirname, "..", "public", "sw.js"), "utf8");
  type FetchEv = { request: { mode: string; method: string }; preloadResponse: Promise<unknown>; respondWith: (p: Promise<Response>) => void };
  const load = (fetchImpl: () => Promise<unknown>) => {
    const on: Record<string, (e: unknown) => void> = {};
    vm.runInNewContext(src, { self: { addEventListener: (n: string, f: (e: unknown) => void) => { on[n] = f; }, skipWaiting: () => undefined, registration: {} }, fetch: fetchImpl, Response });
    return (mode: string, method = "GET", preload: unknown = undefined) => {
      let out: Promise<Response> | null = null;
      on.fetch({ request: { mode, method }, preloadResponse: Promise.resolve(preload), respondWith: (p) => { out = p; } } satisfies FetchEv);
      return out as Promise<Response> | null;
    };
  };

  it("画面を ひらく GET だけ。API・画像・声・フォームの 送信には さわらない", () => {
    const go = load(() => Promise.resolve("net"));
    for (const m of ["cors", "no-cors", "same-origin"]) expect(go(m)).toBeNull();
    expect(go("navigate", "POST")).toBeNull();
    expect(go("navigate")).not.toBeNull();
  });
  it("つながれば サーバーの 返事 そのまま・つながらない ときだけ 1まい", async () => {
    expect(await load(() => Promise.resolve("net"))("navigate")).toBe("net");
    expect(await load(() => Promise.reject(new Error("off")))("navigate", "GET", "preload")).toBe("preload");
    const r = (await load(() => Promise.reject(new TypeError("Failed to fetch")))("navigate"))!;
    expect(r.status).toBe(503);
    const html = await r.text();
    expect(html).toContain("でんぱが とどかないみたい");
    expect(textOf(html.replace(/<title>.*<\/title>/, ""))).not.toMatch(KANJI);
  });
  it("なにも ためない・外の ファイルを よまない", () => {
    const code = src.replace(/\/\*[\s\S]*?\*\//g, "");
    expect(code).not.toMatch(/caches|indexedDB|https?:\/\//);
  });
});
