/**
 * run15: DB の 返事が おそい だけ（サーバーが 重い とき）で「止まった」と きめない（きろくが だまって オフラインに ならない）。
 * 本当に 止まって いる（エラー）・さいしょから つながらない ときは いままでどおり すぐ オフライン。
 */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

let mode: "ok" | "slow" | "error" = "ok";
const opts: unknown[] = [];
vi.mock("@prisma/client", () => ({
  PrismaClient: class {
    constructor(o: unknown) { opts.push(o); }
    $queryRaw() {
      if (mode === "ok") return Promise.resolve([1]);
      if (mode === "error") return Promise.reject(new Error("connect ECONNREFUSED"));
      return new Promise(() => undefined); // 返事が こない（おそい）
    }
  },
}));

const g = globalThis as unknown as { dbHealth?: unknown; prisma?: unknown };

beforeEach(() => {
  vi.resetModules();
  vi.useFakeTimers();
  delete g.dbHealth;
  delete g.prisma;
  process.env.DATABASE_URL = "postgresql://x@localhost:5544/x";
});
afterEach(() => { vi.useRealTimers(); });

async function ping(db: typeof import("@/lib/db")) {
  const p = db.isDbUp();
  await vi.advanceTimersByTimeAsync(2_000);
  return p;
}

describe("isDbUp（DB の 健康チェック）", () => {
  it("トランザクションの 時間を ながめに する（P2028 を さける）", async () => {
    const db = await import("@/lib/db");
    mode = "ok";
    await ping(db);
    expect(opts.at(-1)).toEqual({ transactionOptions: { maxWait: 10_000, timeout: 20_000 } });
  });

  it("さっきまで つながって いて 返事が おそい だけ → つながって いる ことに する", async () => {
    const db = await import("@/lib/db");
    mode = "ok";
    expect(await ping(db)).toBe(true);
    vi.advanceTimersByTime(31_000); // キャッシュ（30 秒）が きれる
    mode = "slow";
    expect(await ping(db)).toBe(true);
  });

  it("さいしょから 返事が ない → オフライン（DB 停止の スモークと おなじ）", async () => {
    const db = await import("@/lib/db");
    mode = "slow";
    const p = db.isDbUp();
    await vi.advanceTimersByTimeAsync(6_500);
    expect(await p).toBe(false);
  });

  it("run20: プロセスで さいしょの 確認は 6 秒 まつ（コールドスタートで おそい だけ なら つながって いる）", async () => {
    const db = await import("@/lib/db");
    mode = "slow";
    let done: boolean | null = null;
    const p = db.isDbUp().then((v) => { done = v; return v; });
    await vi.advanceTimersByTimeAsync(2_000);
    expect(done).toBeNull(); // 1.5 秒では きらない
    await vi.advanceTimersByTimeAsync(4_500);
    expect(await p).toBe(false);
    // 2かいめ からは 1.5 秒（5 秒 たって キャッシュが きれた あと）
    vi.advanceTimersByTime(5_100);
    let done2: boolean | null = null;
    const p2 = db.isDbUp().then((v) => { done2 = v; return v; });
    await vi.advanceTimersByTimeAsync(2_000);
    expect(done2).toBe(false);
    await p2;
  });

  it("エラー（つながらない）→ すぐ オフライン。markDbDown の あとも オフライン", async () => {
    const db = await import("@/lib/db");
    mode = "ok";
    expect(await ping(db)).toBe(true);
    vi.advanceTimersByTime(31_000);
    mode = "error";
    expect(await ping(db)).toBe(false);
    db.markDbDown();
    vi.advanceTimersByTime(6_000);
    mode = "slow";
    expect(await ping(db)).toBe(false);
  });

  it("2 分より まえに つながった きり → おそい ときは オフライン", async () => {
    const db = await import("@/lib/db");
    mode = "ok";
    expect(await ping(db)).toBe(true);
    vi.advanceTimersByTime(121_000);
    mode = "slow";
    expect(await ping(db)).toBe(false);
  });
});
