/**
 * 改善ループ 85: よわい 電波（Slow 3G）で /api/map（約 260 KB）が 8秒で よみきれず、2回とも とちゅうで きれて マップが ひらかなかった。
 * 中身が とどきつづけて いる あいだは まつ。とまったら（ループ 41 の とおり）時間ぎれ。
 */
import { afterEach, describe, expect, it, vi } from "vitest";
import { z } from "zod";
import { apiGet, apiRequest, isUnreachable } from "@/lib/api/client";
import { tidySpoken } from "@/lib/conversation/heard";

describe("かいわの 🎤 で きこえた 文の 見た目", () => {
  it("文の はじめ・I を 大文字・おわりに「.」か「?」", () => {
    expect(tidySpoken("hello i'm ken")).toBe("Hello I'm ken.");
    expect(tidySpoken("i want to thank my grandpa")).toBe("I want to thank my grandpa.");
    expect(tidySpoken("i like it and i'll play")).toBe("I like it and I'll play.");
    expect(tidySpoken("what is it")).toBe("What is it?");
    expect(tidySpoken("We visited a big castle.")).toBe("We visited a big castle.");
  });
  it("ことばは かえない（hi・ink は そのまま）・日本語が あれば そのまま", () => {
    expect(tidySpoken("hi it is ink")).toBe("Hi it is ink.");
    expect(tidySpoken("いぬ dog")).toBe("いぬ dog");
    expect(tidySpoken("  ")).toBe("");
  });
});

afterEach(() => { vi.unstubAllGlobals(); });

const Schema = z.object({ ok: z.boolean().optional().catch(undefined), nodes: z.array(z.number()).catch([]) });

/** ヘッダーは すぐ・中身は `every` ms ごとに 1 かたまり（ぜんぶで parts こ）。止められたら エラー */
const trickle = (parts: string[], every: number) => vi.fn(async (_url: string, init?: RequestInit) => new Response(new ReadableStream({
  async start(c) {
    let aborted = false;
    init?.signal?.addEventListener("abort", () => { aborted = true; c.error(new DOMException("aborted", "AbortError")); });
    for (const p of parts) {
      await new Promise((ok) => setTimeout(ok, every));
      if (aborted) return;
      c.enqueue(new TextEncoder().encode(p));
    }
    c.close();
  },
}), { status: 200 }));

describe("中身が すこしずつ とどく", () => {
  it("ぜんぶで timeoutMs より ながくても、とどきつづけて いれば よめる", async () => {
    const nums = Array.from({ length: 8 }, (_, i) => i);
    const parts = ['{"ok":true,"nodes":[', ...nums.map((n, i) => `${n}${i < nums.length - 1 ? "," : ""}`), "]}"];
    vi.stubGlobal("fetch", trickle(parts, 60)); // 10 かたまり × 60 ms ＝ 600 ms ＞ 200 ms
    const r = await apiRequest("/api/map", Schema, undefined, { timeoutMs: 200, retries: 0 });
    expect(r.ok).toBe(true);
    expect(r.data.nodes).toEqual(nums);
  }, 5000);

  it("とちゅうで とまったら 時間ぎれ（ループ 41 の まま）", async () => {
    vi.stubGlobal("fetch", trickle(['{"ok":true,', '"nodes":[1', ""], 400)); // 1つめが もう 400 ms ＞ 200 ms
    const r = await apiRequest("/api/map", Schema, undefined, { timeoutMs: 200, retries: 0 });
    expect(r.ok).toBe(false);
    expect(isUnreachable(r)).toBe(true);
  }, 5000);

  it("ストリームの ない 返事（テストの にせもの など）も よめる", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => ({ ok: true, status: 200, body: null, text: async () => '{"ok":true,"nodes":[3]}' }) as unknown as Response));
    const r = await apiGet("/api/map", Schema);
    expect(r.ok).toBe(true);
    expect(r.data.nodes).toEqual([3]);
  });

  it("日本語が かたまりの さかいで きれても こわれない", async () => {
    const bytes = new TextEncoder().encode('{"ok":true,"nodes":[],"x":"きょうの クエスト"}');
    const cut = 30; // 「き」の とちゅう あたり
    const f = vi.fn(async () => new Response(new ReadableStream({
      start(c) { c.enqueue(bytes.slice(0, cut)); c.enqueue(bytes.slice(cut)); c.close(); },
    }), { status: 200 }));
    vi.stubGlobal("fetch", f);
    const r = await apiRequest("/x", z.object({ x: z.string().catch("") }), undefined, { retries: 0 });
    expect(r.data.x).toBe("きょうの クエスト");
  });
});
