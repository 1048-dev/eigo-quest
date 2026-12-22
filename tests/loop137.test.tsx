/**
 * 改善ループ 137（C: の あきが 1.3 GB で ビルド なし。コードと テストだけ）:
 *  1. プランが おわって だれも えらべない: ステータス（/api/dashboard）は 402（まえは "no-learner" の 0 で 上書き）
 *  2. 学年の ない 子の へんしゅう: どの 学年も えらばれて いない ように 見せ、1年を おしても とどく
 *  3. レッスン・テストの 出題・ちからだめしを ひらく ときも 402（まえは 15分 やって おくる ときに はじめて）
 *  4. マップ: プランが おわった ときは ステージも 0 コインの ボードも 出さない・この 端末の「さいごの 子」を けさない
 *  5. テストの おくりを 子ごとに 1つずつ（User 行の FOR UPDATE）→ 「はじめての ごうかく」の ごほうびが 2回 出ない
 *  6. 申し込みの Stripe trial_end（49時間ご）で アプリの おためしの おわりを のばさない
 *  7. ちからだめしの 題「力」も 学年で・レベルの きごうは 5・6年 だけ
 *  8. すぎた 月の レポートの「学習できた 日」に 月の さいごの 日も 入れる（まえは 30日）
 *  9. 異体字セレクタ・タグ文字 など だけの 名前も ことわる
 * 10. レッスンの おくりも 子ごとに 1つずつ（2つめが 500 に ならない）
 */
import { describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import { FakeDb } from "./helpers/fakePrisma";

const db = new FakeDb();
vi.mock("@/lib/db", () => ({ prisma: db.client(), isDbUp: async () => true, markDbDown: () => {} }));

const contracts = await import("@/lib/api/contracts");
const { lockLearnerRow } = await import("@/lib/services/progressService");
const { syncSubscription } = await import("@/lib/billing/service");
const { showLevelMark } = await import("@/components/yearly/YearlyView");
const { monthSpan } = await import("@/lib/report/monthlyReport");

const src = (p: string) => readFileSync(p, "utf8").replace(/\r\n/g, "\n");

describe("1・3. プランが おわった とき さきに 402", () => {
  it("ステータス・レッスン・テストの 出題・ちからだめし", () => {
    for (const f of ["src/app/api/dashboard/route.ts", "src/app/api/lessons/[lessonNo]/route.ts", "src/app/api/tests/[assessmentId]/start/route.ts", "src/app/api/yearly/route.ts"]) {
      const s = src(f);
      const i = s.indexOf("const plan = planRequired(learner);\n  if (plan) return plan;");
      expect(i, f).toBeGreaterThan(0);
      // 学習者を よむ まえ
      expect(i, f).toBeLessThan(s.indexOf("userId"));
    }
  });
  it("ちからだめしの 画面は ひらいた ときに カード", () => {
    expect(src("src/lib/yearly/client.ts")).toContain("...(r.status === 402 ? { planEnded: true } : {}),");
    expect(src("src/app/yearly/page.tsx")).toContain("if (state?.planEnded) return <OtherChildCard plan />;");
  });
});

describe("2. 学年の ない 子の 学年えらび", () => {
  it("どれも えらばれて いない・おした 学年が とどく", () => {
    const s = src("src/components/parent/ChildCard.tsx");
    expect(s).toContain("value={child.schoolGrade == null && !gradeTouched ? null : grade}");
    expect(s).toContain("onClick={() => onChange(g)}");
    expect(s).toContain("value: number | null;");
  });
});

describe("4. マップ", () => {
  it("プランが おわった ときは からっぽ・ボードなし・さいごの 子を けさない", () => {
    const r = src("src/app/api/map/route.ts");
    expect(r).toContain("return jsonOk({ nodes: [], current: null, arenas: [], user: null, planLocked: true } satisfies MapResponse);");
    const p = src("src/app/map/page.tsx");
    expect(p).toContain("if (!d.offline && d.learnerRef) rememberLearner(d.learnerRef);");
    expect(p).toContain("{!(data.planLocked && !data.user) && (");
  });
});

describe("5・10. 子ごとに 1つずつ", () => {
  it("$queryRaw が あれば User 行を FOR UPDATE", async () => {
    const calls: { sql: string; values: unknown[] }[] = [];
    const tx = { $queryRaw: async (s: TemplateStringsArray, ...values: unknown[]) => { calls.push({ sql: s.join("?"), values }); return []; } };
    await lockLearnerRow(tx, "u1");
    expect(calls).toEqual([{ sql: 'SELECT id FROM "User" WHERE id = ? FOR UPDATE', values: ["u1"] }]);
    await expect(lockLearnerRow({}, "u1")).resolves.toBeUndefined();
  });
  it("テスト・レッスンの トランザクションの はじめに よぶ", () => {
    const s = src("src/lib/services/progressService.ts");
    expect(s.match(/return prisma\.\$transaction\(async \(tx\) => \{\n(?:\s*\/\/.*\n)*\s*await lockLearnerRow\(tx, userId\);/g)).toHaveLength(2);
  });
});

describe("6. 申し込みで おためしが のびない", () => {
  it("Stripe の trial_end が 49時間ご でも trialEndsAt は アプリの おわり", async () => {
    const createdAt = new Date("2027-01-10T12:00:00Z");
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const c = db.client() as any;
    const p = await c.parent.create({ data: { id: "cparent137", email: "p137@example.com", createdAt, stripeCustomerId: "cus_137" } });
    const appEnd = createdAt.getTime() + 14 * 86_400_000;
    const stripeEnd = Math.ceil((appEnd + 48 * 3_600_000) / 1000);
    const cfg = { trialDays: 14, startsAt: null };
    expect(await syncSubscription({ id: "sub_137", object: "subscription", customer: "cus_137", status: "trialing", trial_end: stripeEnd, current_period_end: stripeEnd, metadata: { parentId: p.id } }, new Date(appEnd - 3_600_000), null, cfg)).toBe(1);
    const after = await c.parent.findUnique({ where: { id: p.id } });
    expect(after.trialEndsAt.getTime()).toBe(appEnd);
    expect(after.currentPeriodEnd.getTime()).toBe(stripeEnd * 1000);
    // 解約 → また 申し込む: のびない
    await syncSubscription({ id: "sub_137", object: "subscription", customer: "cus_137", status: "canceled", trial_end: stripeEnd, metadata: { parentId: p.id } }, new Date(appEnd), null, cfg);
    await syncSubscription({ id: "sub_138", object: "subscription", customer: "cus_137", status: "trialing", trial_end: stripeEnd + 2 * 86_400, metadata: { parentId: p.id } }, new Date(appEnd + 86_400_000), null, cfg);
    expect((await c.parent.findUnique({ where: { id: p.id } })).trialEndsAt.getTime()).toBe(appEnd);
  });
});

describe("7. ちからだめしの 題と レベル", () => {
  it("レベルの きごうは 5・6年（学年が わからない ときは かなモード で なければ）", () => {
    expect(showLevelMark(true, 2)).toBe(false);
    expect(showLevelMark(false, 3)).toBe(false);
    expect(showLevelMark(false, 4)).toBe(false);
    expect(showLevelMark(false, 5)).toBe(true);
    expect(showLevelMark(false, null)).toBe(true);
    expect(showLevelMark(true, null)).toBe(false);
  });
  it("題は k() で かなも", () => {
    expect(src("src/components/yearly/YearlyView.tsx")).toContain("k(test.titleJa, `ステージ${test.stage} の ちからだめし`)");
  });
});

describe("8. 月の さいごの 日", () => {
  it("12月の レポート（12/31 23:59 まで）: 12/24〜28 だけ → 8日の うち 5日", () => {
    const study = new Set(["2026-12-24", "2026-12-25", "2026-12-26", "2026-12-27", "2026-12-28"]);
    // まえは today = 12/31（月の とちゅう あつかい）で 7日
    expect(monthSpan("2026-12", "2026-12-31", ["2026-12-24"], study).days).toBe(7);
    expect(monthSpan("2026-12", "2027-01-01", ["2026-12-24"], study).days).toBe(8);
    expect(src("src/lib/report/monthlyReport.ts")).toContain("monthSpan(month, localDate(input.createdAt ?? now),");
  });
});

describe("9. 見た目が 空の 名前", () => {
  it("異体字セレクタ・タグ文字・結合文字 だけは ことわる・絵文字の セレクタは のこす", () => {
    for (const bad of ["\uFE0F\uFE0F", "\u{E0041}\u{E0042}", "\u180B", "\u17B4", "\u0301", "\u{E0100}"]) {
      expect(contracts.cleanNickname(bad), JSON.stringify(bad)).toBe("");
      expect(contracts.ChildCreateRequestSchema.safeParse({ nickname: bad, schoolGrade: 2 }).success).toBe(false);
    }
    expect(contracts.cleanNickname("はる❤️")).toBe("はる❤️");
    expect(contracts.cleanNickname("ハル")).toBe("ハル");
  });
});
