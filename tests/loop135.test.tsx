/**
 * 改善ループ 135（C: の あきが 1.3 GB で ビルド なし。コードと テストだけ）:
 *  1. おうちの方の「+N こ」は きょうまでの 7日 →「（この1週間）」（月曜の あさに 先週の ぶんを「今週」と 出して いた）
 *  2. 見えない 文字だけの 名前を ことわる（ゼロ幅・向きの しるし・BOM を けしてから）
 *  3. ステータスの 30秒 よみなおしで おなじ 値なら スナップショットを かかない
 *  4. ステータスは はじめに 見せた 子の まま（べつの タブで えらばれた きょうだいに かわらない）
 *  5. フォニックスの 1回めは「ゆっくり」で 0.6 より おそく
 *  6. /who?next=: だれだったか わからない（ログアウト）＋ きょうだいが いる → マップ
 *  7. 無料体験が おわった（課金 ON）おくりは 402 PLAN_REQUIRED・カードは「むりょうの きかんが おわったよ」
 *  8. 無料体験の おわりを 時刻まで（「12月29日 21:00まで」）
 *  9. すぎた 月の レポートの「最長連続」は その 月の おわりまで
 * 10. おなじ 名前の ふたご（ちがう キャラクター）は 2人 できる
 */
import { afterEach, describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { FakeDb } from "./helpers/fakePrisma";

const db = new FakeDb();
vi.mock("@/lib/db", () => ({ prisma: db.client(), isDbUp: async () => true, markDbDown: () => {} }));

const contracts = await import("@/lib/api/contracts");
const { getDashboard } = await import("@/lib/services/progressService");
const { childRate, SPEECH_RATE_KEY } = await import("@/lib/speech/voice");
const { LAST_LEARNER_KEY } = await import("@/lib/offline/lastLearner");
const { rememberAfterWho, takeAfterWho } = await import("@/lib/auth/accountMark");
const { learnerMismatch, learnerRefOf } = await import("@/lib/auth/learnerRef");
const { OtherChildCard } = await import("@/components/common/OtherChildCard");
const { formatDateTimeJa, planLabelJa } = await import("@/lib/billing/access");
const { longestStreakAsOf } = await import("@/lib/domain/coins");
const { createChild } = await import("@/lib/services/parentService");

const src = (p: string) => readFileSync(p, "utf8").replace(/\r\n/g, "\n");
const KANJI = /[\u4e00-\u9fff]/;

describe("1. この1週間", () => {
  it("ChildCard の ことば", () => {
    const card = src("src/components/parent/ChildCard.tsx");
    expect(card).toContain("こ（この1週間）");
    expect(card).not.toContain("こ（今週）");
  });
});

describe("2. 見えない 文字の 名前", () => {
  it("ゼロ幅・向きの しるし・BOM だけ → ことわる", () => {
    for (const bad of ["\u200B", "\u200B\u200C", "\u202E", "\uFEFF", "\u2060 ", "\u3000"]) {
      expect(contracts.ChildCreateRequestSchema.safeParse({ nickname: bad, schoolGrade: 2 }).success).toBe(false);
    }
  });
  it("ふつうの 名前に まざった ものは けして とおす", () => {
    const r = contracts.ChildCreateRequestSchema.parse({ nickname: " ハル\u200B\u202E ", schoolGrade: 2 });
    expect(r.nickname).toBe("ハル");
    expect(contracts.cleanNickname("\u200Bあおい")).toBe("あおい");
    expect(contracts.ChildCreateRequestSchema.safeParse({ nickname: "a<b", schoolGrade: 2 }).success).toBe(false);
  });
  it("2つの フォームも おなじ cleanNickname", () => {
    expect(src("src/components/parent/ChildCard.tsx")).toContain("const name = cleanNickname(nickname);");
    expect(src("src/components/parent/SettingsPanels.tsx")).toContain("const name = cleanNickname(nickname);");
  });
});

describe("3. ステータスの スナップショット", () => {
  it("おなじ 日・おなじ 値の 2かいめは かかない", async () => {
    // FakeDb は よぶ たびに あたらしい delegate を つくる → delegate を つつんで upsert を かぞえる
    let n = 0;
    const orig = db.delegate.bind(db);
    const spy = vi.spyOn(db, "delegate").mockImplementation((m: string) => {
      const d = orig(m) as unknown as { upsert: (a: unknown) => Promise<unknown> };
      if (m === "masterySnapshot") { const u = d.upsert; d.upsert = (a: unknown) => { n++; return u(a); }; }
      return d as unknown as ReturnType<typeof orig>;
    });
    const calls = { get length() { return n; } };
    db.table("user").push({ id: "s1", nickname: "ソラ", coins: 0, streakDays: 0, longestStreak: 0, lastStudyDate: null, createdAt: new Date("2026-12-01T00:00:00Z") });
    const now = new Date("2026-12-22T03:00:00Z");
    await getDashboard("s1", now);
    await getDashboard("s1", now);
    await getDashboard("s1", new Date("2026-12-22T03:00:30Z"));
    expect(calls.length).toBe(1);
    await getDashboard("s1", new Date("2026-12-23T03:00:00Z"));
    expect(calls.length).toBe(2);
    spy.mockRestore();
  });
});

describe("4. ステータスは はじめの 子の まま", () => {
  it("API が learnerRef を かえし、画面は ちがう 子の よみなおしを つかわない", () => {
    expect(contracts.DashboardResponseSchema.parse({ learnerRef: "cAbc" }).learnerRef).toBe("cAbc");
    expect(contracts.DashboardResponseSchema.parse({ learnerRef: 5 }).learnerRef).toBeUndefined();
    expect(src("src/app/api/dashboard/route.ts")).toContain("learnerRef: learnerRefOf(learner)");
    const page = src("src/app/dashboard/page.tsx");
    expect(page).toContain('if (shownRef?.startsWith("c") && r.data.learnerRef !== shownRef) return;');
  });
});

describe("5. フォニックスの ゆっくり", () => {
  const g = globalThis as unknown as { window?: unknown; document?: unknown };
  afterEach(() => { delete g.window; delete g.document; });
  it("ゆっくり 0.85 × 0.6 = 0.51（まえは 0.6 で ふつうと おなじ）・ほかは 0.6 より おそく ならない", () => {
    const store = new Map<string, string>([[LAST_LEARNER_KEY, "cAoi0001"], [`${SPEECH_RATE_KEY}:cAoi0001`, "0.85"]]);
    g.window = { localStorage: { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, x: string) => void store.set(k, x), removeItem: (k: string) => void store.delete(k) } };
    g.document = { cookie: "eq_account=1" };
    expect(childRate(0.6, 0.5)).toBe(0.51);
    expect(childRate(0.6)).toBe(0.6);
    store.set(`${SPEECH_RATE_KEY}:cAoi0001`, "1");
    expect(childRate(0.6, 0.5)).toBe(0.6);
  });
});

describe("6. /who?next= と ログアウト", () => {
  const g = globalThis as unknown as { sessionStorage?: unknown };
  afterEach(() => { delete g.sessionStorage; });
  const mem = () => {
    const store = new Map<string, string>();
    g.sessionStorage = { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, x: string) => void store.set(k, x), removeItem: (k: string) => void store.delete(k) };
  };
  it("だれだったか わからない ＋ きょうだい 2人 → マップ（null）・1人なら もどる", () => {
    mem();
    rememberAfterWho("/lesson/240", 1_000);
    expect(takeAfterWho(2_000, "cB", 2)).toBeNull();
    rememberAfterWho("/lesson/240", 1_000);
    expect(takeAfterWho(2_000, "cB", 1)).toBe("/lesson/240");
    rememberAfterWho("/lesson/240", 1_000, "cA");
    expect(takeAfterWho(2_000, "cA", 3)).toBe("/lesson/240");
  });
  it("/who が きょうだいの 数を わたす", () => {
    const who = src("src/app/who/page.tsx");
    expect(who).toContain("takeAfterWho(Date.now(), ref, me?.children.length)");
    expect(who).toContain("takeAfterWho(Date.now(), chosenRef, me.children.length)");
  });
});

describe("7. 無料体験が おわった おくり", () => {
  const refA = learnerRefOf({ userId: "k1", kind: "child" });
  it("402 PLAN_REQUIRED（まえは 503）", async () => {
    const r = learnerMismatch(refA, { userId: "none", kind: "none", reason: "PLAN" })!;
    expect(r.status).toBe(402);
    const body = await r.json() as { code?: string; error?: string };
    expect(body.code).toBe("PLAN_REQUIRED");
    // DB が とまった ときは いままでどおり 503
    expect(learnerMismatch(refA, { userId: "none", kind: "none" })!.status).toBe(503);
  });
  it("カードは かなだけ・3つの 画面が PLAN_REQUIRED を うける", () => {
    const html = renderToStaticMarkup(<OtherChildCard plan />);
    expect(html).toContain("むりょうの きかんが おわったよ");
    expect(html).toContain('data-testid="plan-ended"');
    expect(html.replace(/<[^>]+>/g, "")).not.toMatch(KANJI);
    expect(contracts.PLAN_ENDED_KID_JA).not.toMatch(KANJI);
    expect(src("src/components/lesson/LessonPlayer.tsx")).toContain('plan={result.code === "PLAN_REQUIRED"}');
    expect(src("src/components/test/TestRunner.tsx")).toContain('plan={otherChild === "plan"}');
    expect(src("src/components/yearly/YearlyView.tsx")).toContain('plan={outcome.code === "PLAN_REQUIRED"}');
  });
  it("resolveLearner: えらんだ 子を はずした あとの おくりなおしも おためしに しない", () => {
    const auth = src("src/lib/auth/index.ts");
    expect(auth).toContain('return { ...none, reason: "PLAN" };');
    expect(auth).toContain("if (ctx && !childId && !(await parentHasAccess(ctx.parent.id, { now }))) return { ...none, reason: \"PLAN\" };");
  });
});

describe("8. 無料体験の おわりの 時刻", () => {
  it("日本時間の 時刻まで", () => {
    const end = new Date("2026-12-29T12:00:00Z");
    expect(formatDateTimeJa(end)).toBe("2026年12月29日 21:00");
    expect(formatDateTimeJa(new Date("2026-12-28T15:05:00Z"))).toBe("2026年12月29日 00:05");
    expect(planLabelJa({ kind: "trial", endsAt: end, daysLeft: 1, subscribed: false })).toContain("無料体験中（2026年12月29日 21:00まで・あと1日）");
    expect(src("src/components/parent/BillingPanel.tsx")).toContain("formatDateTimeJa(new Date(info.endsAt))}までは請求されません");
  });
});

describe("9. すぎた 月の 最長連続", () => {
  const nov = ["2026-11-10", "2026-11-11", "2026-11-12"];
  const dec = Array.from({ length: 22 }, (_, i) => `2026-12-${String(i + 1).padStart(2, "0")}`);
  const u = { longestStreak: 22, lastStudyDate: "2026-12-22" };
  it("11月の おわりまでで 3日（まえは いまの 22日）", () => {
    expect(longestStreakAsOf(u, [...nov, ...dec], "2026-11-30")).toBe(3);
  });
  it("いまの 月は そのまま・やすみを はさむと きれる", () => {
    expect(longestStreakAsOf(u, [...nov, ...dec], "2026-12-22")).toBe(22);
    expect(longestStreakAsOf({ longestStreak: 5, lastStudyDate: "2026-12-05" }, ["2026-11-01", "2026-11-03", "2026-11-04"], "2026-11-30")).toBe(2);
    expect(longestStreakAsOf({ longestStreak: 0, lastStudyDate: null }, [], "2026-11-30")).toBe(0);
  });
  it("レポートが つかう", () => {
    expect(src("src/lib/report/monthlyReport.ts")).toContain("longestStreak: longestStreakAsOf(child, allStudyDays, localDate(now))");
  });
});

describe("10. おなじ 名前の ふたご", () => {
  it("ちがう キャラクターなら 2人・おなじ（おくりなおし）なら 1人", async () => {
    const now = new Date(); // FakeDb の createdAt は ほんとうの いま
    const a = await createChild("pTwin", { nickname: "ゆう", schoolGrade: 1, avatarCharacter: "haru" }, now);
    const again = await createChild("pTwin", { nickname: "ゆう", schoolGrade: 1, avatarCharacter: "haru" }, new Date(now.getTime() + 5_000));
    expect(again.ok && a.ok && again.child.id === a.child.id).toBe(true);
    const twin = await createChild("pTwin", { nickname: "ゆう", schoolGrade: 1, avatarCharacter: "riko" }, new Date(now.getTime() + 30_000));
    expect(twin.ok && a.ok && twin.child.id !== a.child.id).toBe(true);
    expect(db.table("user").filter((r) => r.parentId === "pTwin")).toHaveLength(2);
  });
});
