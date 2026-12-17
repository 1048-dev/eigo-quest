/**
 * 改善ループ 41: 返事の とちゅうで 電波が とまった とき・としょかんの コインが 入らなかった とき。
 */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { LibraryRewardResponseSchema } from "@/lib/api/contracts";
import { apiPost, isUnreachable } from "@/lib/api/client";

const storage = new Map<string, string>();
const localStorageStub = {
  getItem: (k: string) => storage.get(k) ?? null,
  setItem: (k: string, v: string) => void storage.set(k, v),
  removeItem: (k: string) => void storage.delete(k),
  clear: () => storage.clear(),
  key: (i: number) => [...storage.keys()][i] ?? null,
  get length() { return storage.size; },
};

/** ヘッダーは すぐ 来る・中身は とちゅうで とまる（時間ぎれで とめられたら エラー） */
const stalled = vi.fn(async (_url: string, init?: RequestInit) => new Response(new ReadableStream({
  start(c) {
    c.enqueue(new TextEncoder().encode('{"ok":true,'));
    init?.signal?.addEventListener("abort", () => c.error(new DOMException("aborted", "AbortError")));
  },
}), { status: 200 }));

beforeEach(() => {
  storage.clear();
  vi.stubGlobal("localStorage", localStorageStub);
  vi.stubGlobal("window", { localStorage: localStorageStub });
});
afterEach(() => { vi.unstubAllGlobals(); });

describe("返事の 中身の とちゅうで 電波が とまった", () => {
  it("時間ぎれで おわり「とどかなかった」に なる（まえは ずっと まちつづけた）", async () => {
    vi.stubGlobal("fetch", stalled);
    const r = await apiPost("/api/library/reward", LibraryRewardResponseSchema, {}, { timeoutMs: 200 });
    expect(r.ok).toBe(false);
    expect(isUnreachable(r)).toBe(true);
  }, 5000);
});

describe("としょかんの コインが 入らなかった", () => {
  const talk = { kind: "talk" as const, id: "x", turns: 5 };
  const reply = (body: unknown, status = 200) => vi.stubGlobal("fetch", vi.fn(async () => new Response(JSON.stringify(body), { status })));

  it("サーバーに とどかない・きろく できない → コインが まだの ことを いう", async () => {
    const { finishActivity } = await import("@/lib/library/client");
    reply({}, 503);
    expect((await finishActivity(talk, null, false)).messageJa).toContain("コインは まだだよ");
    storage.clear();
    reply({ ok: true, saved: false, coinsAwarded: 0 });
    expect((await finishActivity(talk, null, false)).messageJa).toContain("コインは まだだよ");
  });

  it("入った とき・きょう もう もらって いた ときは いわない", async () => {
    const { finishActivity } = await import("@/lib/library/client");
    reply({ ok: true, saved: true, coinsAwarded: 5, completed: true });
    expect((await finishActivity(talk, null, false)).messageJa).toBe("きょうの スタンプ ゲット！ 🪙+5");
    reply({ ok: true, saved: true, coinsAwarded: 0, alreadyToday: true, completed: true });
    expect((await finishActivity(talk, null, false)).messageJa).toBe("きょうの スタンプは もう もらったよ。");
  });
});
