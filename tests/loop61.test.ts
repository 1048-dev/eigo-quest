/**
 * 改善ループ 61: ランキングの「こんしゅうの コイン」
 *  - おためしから ひきついだ コイン（TRIAL_CARRY_OVER）は 入れない
 *  - おためしの 端末が 200 より 多くても、登録した 子は きえない
 */
import { beforeEach, describe, expect, it, vi } from "vitest";
import { FakeDb } from "./helpers/fakePrisma";

const db = new FakeDb();
vi.mock("@/lib/db", () => ({ prisma: db.client(), isDbUp: async () => true, markDbDown: () => {} }));

const { getRanking } = await import("@/lib/services/progressService");

const NOW = new Date("2026-12-18T03:00:00Z");
const daysAgo = (n: number) => new Date(NOW.getTime() - n * 86_400_000);
let k = 0;
const coin = (userId: string, amount: number, reason: string, createdAt = daysAgo(1)) =>
  db.table("coinLedger").push({ id: `c${k}`, userId, amount, reason, createdAt, idempotencyKey: `k${k++}` });
const child = (id: string, extra: Record<string, unknown> = {}) =>
  db.table("user").push({ id, nickname: id, parentId: "p1", isTrial: false, streakDays: 1, avatarCharacter: "riko", ...extra });

beforeEach(() => db.reset());

describe("ランキング: こんしゅうの コイン", () => {
  it("おためしから ひきついだ コインは 入れない（きょうだいの 順位が かわらない）", async () => {
    child("a");
    child("b");
    coin("a", 900, "TRIAL_CARRY_OVER", daysAgo(0));
    coin("a", 40, "LESSON_COMPLETE");
    coin("b", 100, "LESSON_COMPLETE");
    coin("b", -100, "GACHA_SPEND");
    const rows = await getRanking("a", "friends", "coins", NOW);
    expect(rows.map((r) => [r.userId, r.value, r.rank])).toEqual([["b", 100, 1], ["a", 40, 2]]);
  });

  it("1週間より まえの コインは 入れない", async () => {
    child("a");
    coin("a", 50, "LESSON_COMPLETE", daysAgo(8));
    coin("a", 10, "LESSON_COMPLETE", daysAgo(2));
    expect((await getRanking("a", "friends", "coins", NOW)).map((r) => r.value)).toEqual([10]);
  });

  it("おためしの 端末が 250 あっても、登録した 子は ぜんこくに のる", async () => {
    for (let i = 0; i < 250; i++) {
      db.table("user").push({ id: `t${i}`, nickname: "おためし", parentId: null, isTrial: true, streakDays: 1, avatarCharacter: "haru" });
      coin(`t${i}`, 500, "LESSON_COMPLETE");
    }
    child("r");
    coin("r", 30, "LESSON_COMPLETE");
    const rows = await getRanking("r", "national", "coins", NOW);
    expect(rows.map((r) => [r.userId, r.value, r.rank])).toEqual([["r", 30, 1]]);
  });

  it("おためしの 子 じぶんには、じぶんの 行が 見える", async () => {
    db.table("user").push({ id: "t0", nickname: "おためし", parentId: null, isTrial: true, streakDays: 1, avatarCharacter: "haru" });
    coin("t0", 20, "LESSON_COMPLETE");
    child("r");
    coin("r", 30, "LESSON_COMPLETE");
    expect((await getRanking("t0", "national", "coins", NOW)).map((r) => r.userId)).toEqual(["r", "t0"]);
  });
});
