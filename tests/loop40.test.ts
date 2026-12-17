/**
 * 改善ループ 40: よわい 電波で「レッスン クリア！」を 2回 おした とき・ディスクの みはり。
 * 画面（2回めの タップを うけない・「きろくを おくっているよ…」）は scripts/loop40-doubletap.ts が ほんとうの ブラウザで たしかめる。
 */
import { beforeEach, describe, expect, it, vi } from "vitest";
import { itemsInRange } from "@/lib/curriculum";
import { FakeDb } from "./helpers/fakePrisma";
// @ts-expect-error 型の ない .mjs
import { parseArgs } from "../scripts/disk-guard.mjs";

const db = new FakeDb();
vi.mock("@/lib/db", () => ({ prisma: db.client(), isDbUp: async () => true, markDbDown: () => {} }));
const { completeLesson } = await import("@/lib/services/progressService");

describe("おなじ クリアが 2回 おくられた", () => {
  const item = itemsInRange(1, 1)[0].id;
  const input = { quizScore: 1, conversationFinished: true, logs: [{ itemId: item, skill: "VOCABULARY" as const, questionType: "listen_choose", correct: true }] };
  const t0 = new Date("2026-12-17T08:00:00Z");
  const later = (sec: number) => new Date(t0.getTime() + sec * 1000);
  beforeEach(() => {
    db.reset();
    db.table("user").push({ id: "c1", parentId: null, nickname: "タロウ", streakDays: 0, longestStreak: 0, lastStudyDate: null, coins: 0, totalCoinsEarned: 0 });
  });

  it("すぐ とどいた 2回めは、1回めと おなじ ごほうび（+0 に しない）・きろくも コインも 1回だけ", async () => {
    const first = await completeLesson("c1", 1, input, t0);
    if (!first.ok) throw new Error("1回めが だめ");
    expect(first.reward.total).toBeGreaterThan(0);
    const coins = db.table("user")[0].coins;
    const second = await completeLesson("c1", 1, input, later(3));
    expect(second).toMatchObject({ ok: true, reward: { total: first.reward.total } });
    expect(db.table("user")[0].coins).toBe(coins);
    expect(db.table("itemResponse")).toHaveLength(1);
  });

  it("あとから もういちど やった（おさらい）は いままでどおり: コインは +0・こたえは きろくする", async () => {
    await completeLesson("c1", 1, input, t0);
    const again = await completeLesson("c1", 1, input, later(600));
    expect(again).toMatchObject({ ok: true, reward: { total: 0 } });
    expect(db.table("itemResponse")).toHaveLength(2);
  });
});

describe("ディスクの みはり（scripts/disk-guard.mjs）", () => {
  it("-- の うしろが コマンド。コマンドなし・おかしな --min は ことわる", () => {
    expect(parseArgs(["--min", "900", "--log", "a.csv", "--", "npx", "tsx", "x.ts", "--min", "1"])).toEqual({ min: 900, log: "a.csv", cmd: ["npx", "tsx", "x.ts", "--min", "1"] });
    expect(parseArgs(["--", "node"]).min).toBe(700);
    expect(() => parseArgs(["npx"])).toThrow();
    expect(() => parseArgs(["--min", "abc", "--", "node"])).toThrow();
  });
});
