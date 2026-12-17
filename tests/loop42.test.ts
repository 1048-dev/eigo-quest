/**
 * 改善ループ 42: よわい 電波で お子さまを 追加した とき（返事が とどかず もういちど おした）・まつ 時間。
 */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AUTH_LIMITS, AuthResultResponseSchema } from "@/lib/api/contracts";
import { sendJson } from "@/lib/auth/client";
import { FakeDb } from "./helpers/fakePrisma";

const db = new FakeDb();
vi.mock("@/lib/db", () => ({ prisma: db.client(), isDbUp: async () => true, markDbDown: () => {} }));
const { createChild, listChildren } = await import("@/lib/services/parentService");

describe("お子さまの 追加が 2回 とどいた", () => {
  const kid = { nickname: "はるくん", schoolGrade: 2, avatarCharacter: "haru" as const };
  beforeEach(() => db.reset());

  it("すぐの 2回めは おなじ お子さまを かえす（2人に ならない）", async () => {
    const a = await createChild("p1", kid);
    const b = await createChild("p1", kid);
    if (!a.ok || !b.ok) throw new Error("追加できない");
    expect(b.child.id).toBe(a.child.id);
    expect(await listChildren("p1")).toHaveLength(1);
  });

  it("さいごの 1人でも「人数が いっぱい」と いわない", async () => {
    for (let i = 1; i < AUTH_LIMITS.maxChildren; i++) await createChild("p1", { ...kid, nickname: `きょうだい${i}` });
    expect((await createChild("p1", kid)).ok).toBe(true);
    expect((await createChild("p1", kid)).ok).toBe(true);
    expect((await createChild("p1", { ...kid, nickname: "べつの子" })).ok).toBe(false);
  });

  it("名前・学年・生まれ年が ちがう・時間が たった・べつの 保護者 → あたらしい お子さま", async () => {
    await createChild("p1", kid);
    await createChild("p1", { ...kid, schoolGrade: 3 });
    await createChild("p1", { ...kid, birthYear: 2018 });
    expect(await listChildren("p1")).toHaveLength(3);
    await createChild("p1", kid, new Date(Date.now() + 10 * 60_000));
    expect(await listChildren("p1")).toHaveLength(4);
    await createChild("p2", kid);
    expect(await listChildren("p2")).toHaveLength(1);
  });
});

describe("登録・追加などを まつ 時間", () => {
  beforeEach(() => { vi.useFakeTimers(); });
  afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

  it("12秒 かかった 返事も うけとる（まえは 8秒で あきらめた）", async () => {
    vi.stubGlobal("fetch", vi.fn((_u: string, init?: RequestInit) => new Promise<Response>((ok, ng) => {
      setTimeout(() => ok(new Response('{"ok":true}', { status: 200 })), 12_000);
      init?.signal?.addEventListener("abort", () => ng(new DOMException("aborted", "AbortError")));
    })));
    const r = sendJson("POST", "/api/auth/register", AuthResultResponseSchema, {});
    await vi.advanceTimersByTimeAsync(12_500);
    expect((await r).ok).toBe(true);
  });
});
