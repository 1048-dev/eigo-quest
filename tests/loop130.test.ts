/**
 * 改善ループ 130（C: の あきが 1.2 GB で ビルド なし。コードと テストだけ）:
 *  1. 「暗証番号を忘れた」の LINE 本人確認は 自動ログインで おわらせない（tests/password-reset に ルートの テスト）
 *  2. リセットした 新しい暗証番号は まちがい回数の せいげんを うけない（tests/password-reset）
 *  3. すぎた 月の レポートの「連続」は その 月の おわりの 連続（いまの 連続で ない）
 *  4. すぎた 月の 6つの力に その あとの こたえ・レッスンを 入れない
 *  5. LINE で とどく 月の レポートも その 月の おわり までの きろく
 *  6. おさらいの「もういちど おくる」で まえの おくりが とどいて いたら 2回 きろくしない・この 回の コイン（かいわ +5）を 見せる
 *  7. かいわの コインを もう もらった おさらいでは「🪙+5」と いわない
 *  8. 「つぎへ」「できた！」の 2どおしで カードを とばさない
 */
import { beforeEach, describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import { itemsInRange } from "@/lib/curriculum";
import { streakAsOf } from "@/lib/domain/coins";
import { DOUBLE_TAP_MS, useTapGuard } from "@/lib/device/tapGuard";
import { FakeDb } from "./helpers/fakePrisma";

const db = new FakeDb();
vi.mock("@/lib/db", () => ({ prisma: db.client(), isDbUp: async () => true, markDbDown: () => {} }));
vi.mock("react", async (orig) => ({ ...(await orig<typeof import("react")>()), useRef: <T,>(v: T) => ({ current: v }), useCallback: <T,>(f: T) => f }));
const { completeLesson, computeUserMastery } = await import("@/lib/services/progressService");

const src = (p: string) => readFileSync(p, "utf8");

describe("3. すぎた 月の 連続日数", () => {
  const days = (from: string, n: number) => Array.from({ length: n }, (_, i) => new Date(Date.parse(from + "T00:00:00Z") + i * 86_400_000).toISOString().slice(0, 10));
  it("1/20〜2/8 まいにち（いま 20日）→ 1月の レポートは 12日", () => {
    expect(streakAsOf({ streakDays: 20, lastStudyDate: "2027-02-08" }, days("2027-01-20", 20), "2027-01-31")).toBe(12);
  });
  it("月の さいごの 日は やすみ・その まえの 日まで つづいた → きのう まで OK（currentStreak と おなじ）", () => {
    expect(streakAsOf({ streakDays: 9, lastStudyDate: "2027-02-05" }, [...days("2027-01-25", 6), ...days("2027-02-01", 5)], "2027-01-31")).toBe(6);
  });
  it("2日 やすんで 月が おわった → 0", () => {
    expect(streakAsOf({ streakDays: 3, lastStudyDate: "2027-02-03" }, [...days("2027-01-20", 5), ...days("2027-02-01", 3)], "2027-01-31")).toBe(0);
  });
  it("さいごの 日が asOf まで（いまの 月・LINE の 1日の 朝）は いままでどおり DB の 数", () => {
    expect(streakAsOf({ streakDays: 40, lastStudyDate: "2027-01-31" }, days("2027-01-25", 7), "2027-01-31")).toBe(40);
    expect(streakAsOf({ streakDays: 40, lastStudyDate: "2027-01-28" }, [], "2027-01-31")).toBe(0);
  });
  it("レポートは streakAsOf を つかい、LINE も 月の おわりで つくる", () => {
    expect(src("src/lib/report/monthlyReport.ts")).toMatch(/streakDays: streakAsOf\(child, allStudyDays, localDate\(now\)\)/); // loop135: 最長と おなじ 日の リスト
    const s = src("src/lib/services/monthlyDeliveryService.ts");
    // ループ 131: 作成日（4つめ）も わたす
    expect(s).toMatch(/buildReportForChild\(child\.id, month, reportAsOf\(month, now\), now\)/);
    expect(s).toMatch(/buildReportForChild\(view\.childId, view\.month, reportAsOf\(view\.month, view\.createdAt\), view\.createdAt\)/);
  });
});

const item = itemsInRange(1, 1)[0].id;
const wrong = [{ itemId: item, skill: "VOCABULARY" as const, questionType: "listen_choose", correct: false }];
// コインの 台帳の createdAt は ほんとうの いま（@default(now())）→ いまに ちかい 時刻で
const t0 = new Date(Date.now() - 3 * 3600_000);
const at = (m: number) => new Date(t0.getTime() + m * 60_000);
beforeEach(() => {
  db.reset();
  db.table("user").push({ id: "c1", parentId: null, nickname: "T", streakDays: 0, longestStreak: 0, lastStudyDate: null, coins: 0, totalCoinsEarned: 0 });
});

describe("4. すぎた 日の 6つの力", () => {
  it("as-of より あとの クリア・こたえは 入れない", async () => {
    await completeLesson("c1", 1, { quizScore: 1, logs: [] }, t0);
    await completeLesson("c1", 2, { quizScore: 1, logs: wrong }, at(3 * 24 * 60));
    const before = await computeUserMastery("c1", at(60));
    const after = await computeUserMastery("c1", at(4 * 24 * 60));
    // L2 の ことばは 3日 あとに ならった → 1時間 あとの 力には 入らない
    expect(before.result.coverage).toBeLessThan(after.result.coverage);
    expect(src("src/lib/services/progressService.ts")).toMatch(/createdAt: \{ gte: since, lte: now \}/);
  });
});

describe("6. おさらいの「もういちど おくる」", () => {
  it("まえの おくりが とどいて いた → 2回 きろくしない・かいわの +5 を かえす", async () => {
    await completeLesson("c1", 1, { quizScore: 1, logs: [] }, t0); // はじめの クリア（かいわは とばした）
    for (const r of db.table("coinLedger")) r.createdAt = t0; // 台帳の 時刻は ほんとうの いま → はじめの クリアの 時刻に
    const first = await completeLesson("c1", 1, { quizScore: 1, conversationFinished: true, logs: wrong, sinceStartMs: 20 * 60_000 }, at(120));
    expect(first.ok && first.reward.total).toBe(5);
    const coins = db.table("user")[0].coins;
    const again = await completeLesson("c1", 1, { quizScore: 1, conversationFinished: true, logs: wrong, retry: true, sinceStartMs: 21 * 60_000 }, at(121));
    expect(again.ok && again.reward.total).toBe(5);
    expect(again.ok && again.again).toBe(true);
    expect(db.table("user")[0].coins).toBe(coins);
    expect(db.table("itemResponse").length).toBe(1);
    expect(db.table("itemMemory").find((m) => m.itemId === item)?.lapses).toBe(1);
  });
  it("まえの おくりが とどいて いない → ふつうに きろく", async () => {
    await completeLesson("c1", 1, { quizScore: 1, logs: [] }, t0);
    const r = await completeLesson("c1", 1, { quizScore: 1, logs: wrong, retry: true, sinceStartMs: 21 * 60_000 }, at(121));
    expect(r.ok).toBe(true);
    expect(db.table("itemResponse").length).toBe(1);
  });
});

describe("7. おさらいの かいわの コイン", () => {
  it("レッスンの API が conversationRewarded を かえし、画面は その とき「+5」を いわない", () => {
    expect(src("src/app/api/lessons/[lessonNo]/route.ts")).toMatch(/conversation:\$\{n\}:CONVERSATION_FINISHED:0/);
    expect(src("src/lib/services/progressService.ts")).toMatch(/conversation:\$\{lessonNo\}:CONVERSATION_FINISHED:0/);
    const p = src("src/components/lesson/LessonPlayer.tsx");
    expect(p).toMatch(/REVIEW_CONVERSATION: ConversationVariant = \{ coinNote: null, doneText: "かいわ クリア！" \}/);
    expect(p).toMatch(/variant=\{data\.conversationRewarded \? REVIEW_CONVERSATION : undefined\}/);
  });
});

describe("8. 2どおし", () => {
  it(`${DOUBLE_TAP_MS}ms いない の 2かいめは むし`, () => {
    let t = 1000;
    const guard = useTapGuard(() => t);
    let n = 0;
    guard(() => n++);
    t += 120;
    guard(() => n++);
    expect(n).toBe(1);
    t += DOUBLE_TAP_MS;
    guard(() => n++);
    expect(n).toBe(2);
  });
  it("カードの「つぎへ」と TPR の「できた！」が つかう", () => {
    const s = src("src/components/lesson/LessonSteps.tsx");
    expect(s).toMatch(/const next = \(\) => guard\(\(\) => \(i \+ 1 < items\.length/);
    expect(s).toMatch(/onClick=\{\(\) => guard\(\(\) => setRound\(round \+ 1\)\)\}>できた！/);
  });
});
