/**
 * 改善ループ 129（C: の あきが 0〜1.2 GB で ビルド なし。コードと テストだけ）:
 *  1. ログインした 端末の「きろくしないで おわる」は おためしの きろくに 入れない（きょうだいに「ひきつぐ？」と 出て いた）
 *  2. 「だれが あそぶ？」は 家族 ぜんたいの 学年（?scope=family）。まえの 子の 漢字を つかわない
 *  3. 顔を かえた だけでは「子どもが かわった」に しない（画面が かなに ならない）
 *  4. すぎた 月の レポートは その 月の おわり までの きろく
 *  5. PDF の まだ 出題されて いない 力は「まだ」
 *  6. おぼえた たんごが 0こ なら 思い出せる 割合の ことわりを 出さない（LINE・/d・PDF）
 *  7. 先週が 0回 なら「先週より +N回」と くらべない
 *  8. おさらいの「もういちど おくる」で はじめの クリアの コインを 見せない（この 回の きろくだけ）
 *  9. 1・2年の 子は L401 いこうの がっこうも「おとで えらぼう」
 */
import { beforeEach, describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import { getLesson, itemsInRange } from "@/lib/curriculum";
import { buildLessonFlow } from "@/lib/curriculum/questions";
import { reportAsOf } from "@/lib/report/monthlyReport";
import { recallNoteJa, showRecallNote, UNTRIED_NOTE_JA } from "@/lib/report/recallNote";
import { FakeDb } from "./helpers/fakePrisma";

const db = new FakeDb();
vi.mock("@/lib/db", () => ({ prisma: db.client(), isDbUp: async () => true, markDbDown: () => {} }));
const { completeLesson } = await import("@/lib/services/progressService");

const src = (p: string) => readFileSync(p, "utf8");

describe("1. ログインした 端末の「きろくしないで おわる」", () => {
  it("レッスン: おためしの きろく・端末の クリアは おためしの 端末だけ", () => {
    expect(src("src/components/lesson/LessonPlayer.tsx")).toMatch(/if \(!hasAccountMark\(\)\) \{ recordLocalLesson\(lesson\.lessonNo\); trialRecord\(off\.reward\.total\); \}/);
  });
  it("テスト: おなじ", () => {
    const s = src("src/components/test/TestRunner.tsx");
    expect(s).toMatch(/const trialDevice = !hasAccountMark\(\);/);
    expect(s).toMatch(/if \(trialDevice && r\.ok && r\.data\.passed[^\n]*recordLocalTestPass/);
    expect(s).toMatch(/if \(trialDevice && r\.ok && r\.data\.ok && r\.data\.offline\) recordTrialTest/);
  });
});

describe("2. 「だれが あそぶ？」は 家族 ぜんたい", () => {
  it("サーバー: ?scope=family は えらばれた 子が いても 家族の きまり", () => {
    const s = src("src/app/api/kana-mode/route.ts");
    expect(s).toMatch(/searchParams\.get\("scope"\) === "family"/);
    expect(s).toMatch(/learner\.kind === "child" && !family/);
  });
  it("画面: /who では family を きき、まえの 子の 値を つかわず・のこさない", () => {
    const s = src("src/lib/kana/KanaMode.tsx");
    expect(s).toMatch(/export const WHO_PATH = "\/who"/);
    expect(s).toMatch(/family \? "\/api\/kana-mode\?scope=family" : "\/api\/kana-mode"/);
    expect(s).toMatch(/if \(!family\) store\(next\)/);
    // loop148: のこした 値も けす
    expect(s).toMatch(/if \(path === WHO_PATH\) \{\n\s+try \{ window\.localStorage\.removeItem\(STORE_KEY\); \} catch \{[^}]*\}\n\s+setValue\(\(prev\) => \(sameValue\(prev, DEFAULT\) \? prev : DEFAULT\)\);\n\s+return;\n\s+\}/);
  });
});

describe("3. 顔を かえても 子どもは おなじ", () => {
  it("AccountBar の pickAvatar は notifyAccountChanged を よばない", () => {
    const s = src("src/components/account/AccountBar.tsx");
    const pick = s.slice(s.indexOf("const pickAvatar"), s.indexOf("setAvatarError(r.error"));
    expect(pick).not.toMatch(/notifyAccountChanged\(\)/);
  });
});

describe("4. すぎた 月の レポート", () => {
  const now = new Date("2026-12-22T03:00:00Z");
  it("すぎた 月は その 月の さいごの 日の 23:59:59（日本時間）", () => {
    expect(reportAsOf("2026-11", now).toISOString()).toBe("2026-11-30T14:59:59.000Z");
    expect(reportAsOf("2026-02", now).toISOString()).toBe("2026-02-28T14:59:59.000Z");
  });
  it("いまの 月は now の まま", () => {
    expect(reportAsOf("2026-12", now)).toBe(now);
  });
  it("おうちの方の PDF は reportAsOf を つかう", () => {
    // ループ 131: 作成日（4つめ）も わたす
    expect(src("src/app/api/parent/report/route.ts")).toMatch(/buildReportForChild\(child\.id, month, reportAsOf\(month, now\), now\)/);
  });
});

describe("5・6. PDF・LINE・/d の 6つの力と 思い出せる 割合", () => {
  it("0こ なら 出さない・数が ない 古い きろくは 出す", () => {
    expect(showRecallNote(0)).toBe(false);
    expect(showRecallNote(3)).toBe(true);
    expect(showRecallNote(undefined)).toBe(true);
    expect(recallNoteJa(37)).toContain("37%");
  });
  it("LINE・/d・PDF が showRecallNote を とおす", () => {
    expect(src("src/lib/line/messaging.ts")).toMatch(/showRecallNote\(s\.wordsLearned\) \?/);
    expect(src("src/app/d/[token]/page.tsx")).toMatch(/showRecallNote\(s\.wordsLearned\) &&/);
    expect(src("src/lib/report/pdf.ts")).toMatch(/if \(showRecallNote\(r\.wordsLearned\)\)/);
  });
  it("PDF は まだの 力を「まだ」（0 の 棒に しない）", () => {
    const s = src("src/lib/report/pdf.ts");
    expect(s).toMatch(/if \(m\.untried\) \{[^\n]*"まだ"/);
    expect(src("src/lib/report/monthlyReport.ts")).toMatch(/untried\.has\(skill\) \? \{ untried: true \}/);
    expect(UNTRIED_NOTE_JA).toContain("まだ");
  });
});

describe("7. 先週 0回 なら くらべない", () => {
  it("WeeklyPanel は lessonsLastWeek > 0 の ときだけ", () => {
    expect(src("src/components/parent/WeeklyPanel.tsx")).toMatch(/\{week\.lessonsLastWeek > 0 && <span/);
  });
});

describe("8. おさらいの「もういちど おくる」", () => {
  const item = itemsInRange(1, 1)[0].id;
  const input = { quizScore: 1, conversationFinished: true, logs: [{ itemId: item, skill: "VOCABULARY" as const, questionType: "listen_choose", correct: true }] };
  const t0 = new Date("2026-12-17T00:00:00Z");
  const at = (min: number) => new Date(t0.getTime() + min * 60_000);
  beforeEach(() => {
    db.reset();
    db.table("user").push({ id: "c1", parentId: null, nickname: "タロウ", streakDays: 0, longestStreak: 0, lastStudyDate: null, coins: 0, totalCoinsEarned: 0 });
  });

  it("2時間 あとの おさらいを retry で おくった → おさらい（+0・again）・こたえも きろく", async () => {
    const first = await completeLesson("c1", 1, input, t0);
    if (!first.ok) throw new Error("1回めが だめ");
    expect(first.reward.total).toBeGreaterThan(0);
    const coins = db.table("user")[0].coins;
    const again = await completeLesson("c1", 1, { ...input, retry: true, sinceStartMs: 20 * 60_000 }, at(120));
    expect(again).toMatchObject({ ok: true, reward: { total: 0 }, again: true });
    expect(db.table("user")[0].coins).toBe(coins);
    expect(db.table("itemResponse")).toHaveLength(2);
  });

  it("この 回の はじめての クリアが とどいて いた → いままでどおり その ときの ごほうび（2回 きろくしない）", async () => {
    const first = await completeLesson("c1", 1, input, at(0));
    if (!first.ok) throw new Error("1回めが だめ");
    const again = await completeLesson("c1", 1, { ...input, retry: true, sinceStartMs: 25 * 60_000 }, at(5));
    expect(again).toMatchObject({ ok: true, reward: { total: first.reward.total } });
    expect(db.table("itemResponse")).toHaveLength(1);
  });

  it("sinceStartMs の ない 古い 画面は いままでどおり", async () => {
    const first = await completeLesson("c1", 1, input, t0);
    if (!first.ok) throw new Error("1回めが だめ");
    const again = await completeLesson("c1", 1, { ...input, retry: true }, at(120));
    expect(again).toMatchObject({ ok: true, reward: { total: first.reward.total } });
  });

  it("画面は はじめてからの ミリ秒を おくる", () => {
    expect(src("src/components/lesson/LessonPlayer.tsx")).toMatch(/retry: opts\.retry, sinceStartMs: startedAt\.current \?/);
    expect(src("src/app/api/lessons/[lessonNo]/complete/route.ts")).toMatch(/sinceStartMs: z\.number\(\)\.int\(\)\.nonnegative\(\)/);
  });
});

describe("9. 1・2年の 子の がっこう（L401〜）", () => {
  const school = (n: number) => buildLessonFlow(getLesson(n)!).find((s) => s.kind === "school_expressions") as Extract<ReturnType<typeof buildLessonFlow>[number], { kind: "school_expressions" }>;
  it("かく ステップにも「おとで えらぼう」が ある（だいたい ぜんぶ）", () => {
    let withListen = 0;
    let total = 0;
    for (let n = 401; n <= 1200; n += 7) {
      const s = school(n);
      expect(s.mode).not.toBe("listen");
      total++;
      if ((s.listen ?? []).length > 0) {
        withListen++;
        for (const p of s.listen!) {
          expect(p.options.length).toBeGreaterThanOrEqual(2);
          expect(p.options.map((o) => o.id)).toContain(p.answer);
        }
      }
    }
    expect(withListen / total).toBeGreaterThan(0.95);
  });
  it("L400 までは いままでどおり listen", () => {
    for (const n of [1, 50, 200, 399]) {
      const s = school(n);
      expect(s.mode).toBe("listen");
      expect((s.listen ?? []).length).toBeGreaterThan(0);
    }
  });
  it("画面: かなモードの 子は listen", () => {
    expect(src("src/components/lesson/LessonPlayer.tsx")).toContain('mode={kanaMode.kana ? "listen" : s.mode}'); // loop142: えらぶ 問題が なくても かかない
  });
});
