/**
 * 改善ループ 33: テストで まちがえた 問題だけの れんしゅう・どちらも 正しく 見える めいれい・「color」に 🔵 など
 */
import { describe, expect, it } from "vitest";
import { ASSESSMENTS, getLesson } from "@/lib/curriculum";
import { ensurePhonicsLoaded } from "@/lib/curriculum/phonicsWorlds";
import { pictureClash } from "@/lib/curriculum/pictureClash";
import { buildLessonFlow, buildTestQuestions, nestedCommand, toPublic, type Question } from "@/lib/curriculum/questions";
import { offlineTestSubmit } from "@/lib/offline/tests";
import { practiceItems, practiceView } from "@/components/test/WrongPractice";
import { buildWeeklyDigest, stuckTest } from "@/lib/report/weeklyDigest";
import { WeeklyDigestSchema } from "@/lib/api/contracts";

const GATES = ASSESSMENTS.filter((a) => a.kind === "MINI" || a.kind === "BOSS");

describe("まちがえた 問題だけの れんしゅう", () => {
  it("ぜんぶの まとめ・ボス: まちがえた 問題は ぜんぶ れんしゅうに 出て、正解が わかる", async () => {
    await ensurePhonicsLoaded(1200);
    for (const a of GATES) {
      const seed = 33;
      const qs = buildTestQuestions(a, { seed });
      // 1つ おきに まちがえる
      const answers = qs.map((q, i) => ({ questionId: q.id, value: i % 2 ? q.answer : q.type === "spell" ? "zz" : q.choices!.find((c) => c.id !== q.answer)!.id }));
      const r = offlineTestSubmit(a.id, { seed, answers });
      const items = practiceItems(qs.map(toPublic), r.feedback);
      const wrong = r.feedback.filter((f) => !f.correct);
      expect(items.map((i) => i.q.id), a.id).toEqual(wrong.map((f) => f.questionId));
      for (const i of items) expect(i.answer, `${a.id} ${i.q.id}`).toBe(qs.find((q) => q.id === i.q.id)!.answer);
    }
  }, 120_000);

  it("ぜんぶ 正解なら なにも 出ない・マイクの 問題は のぞく", () => {
    const a = GATES[0];
    const qs = buildTestQuestions(a, { seed: 1 });
    expect(practiceItems(qs.map(toPublic), offlineTestSubmit(a.id, { seed: 1, answers: qs.map((q) => ({ questionId: q.id, value: q.answer })) }).feedback)).toEqual([]);
    const arena = ASSESSMENTS.find((x) => x.kind === "ARENA")!;
    const sp = buildTestQuestions(arena, { seed: 1, arenaMode: "SPEAKING" });
    const fb = offlineTestSubmit(arena.id, { seed: 1, arenaMode: "SPEAKING", answers: sp.map((q) => ({ questionId: q.id, value: "0.1" })) }).feedback;
    expect(fb.some((f) => !f.correct)).toBe(true);
    expect(practiceItems(sp.map(toPublic), fb)).toEqual([]);
  });

  it("時間切れは なし・選択肢は おなじ もので、場所が まいかい かわる", () => {
    const q = GATES.flatMap((a) => buildTestQuestions(a, { seed: 2 })).find((x) => x.type === "tpr_reflex")!;
    const pub = toPublic(q);
    const ids = (t: number) => practiceView(pub, t).choices!.map((c) => c.id);
    expect(pub.timeLimitMs).toBeGreaterThan(0);
    expect(practiceView(pub, 0).timeLimitMs).toBeUndefined();
    for (let t = 0; t < 12; t++) {
      expect([...ids(t)].sort()).toEqual(pub.choices!.map((c) => c.id).sort());
      expect(ids(t)).not.toEqual(pub.choices!.map((c) => c.id));
      expect(ids(t)).not.toEqual(ids(t + 1));
    }
  });
});

describe("どちらも 正しく 見える 選択肢", () => {
  it("きまり", () => {
    expect(nestedCommand("のんで。", "ミルクを のんで。")).toBe(true);
    expect(nestedCommand("2かい ジャンプして。", "ジャンプして。")).toBe(true);
    expect(nestedCommand("すわって。", "たって。")).toBe(false);
    expect(nestedCommand("Aの えを みて。", "こんどは Bの えを みて。")).toBe(false);
    expect(pictureClash("color", "🔵")).toBe(true);
    expect(pictureClash("food", "🥕")).toBe(true);
    expect(pictureClash("blue", "🎨")).toBe(false);
  });

  it("ぜんぶの レッスンと テストの めいれいの 問題に ない（まえは L8・L37・L86・L170）", async () => {
    await ensurePhonicsLoaded(1200);
    const bad: string[] = [];
    const look = (where: string, qs: readonly Question[]) => {
      for (const q of qs) {
        if (q.type !== "tpr_reflex") continue;
        expect(q.choices, where).toHaveLength(4);
        const right = q.choices!.find((c) => c.id === q.answer)!.label;
        for (const c of q.choices!) if (c.id !== q.answer && nestedCommand(right, c.label)) bad.push(`${where} ${q.audioText}: ${c.label}`);
      }
    };
    for (let n = 1; n <= 1200; n++) for (const s of buildLessonFlow(getLesson(n)!)) {
      if (s.kind === "quiz") look(`L${n}`, s.questions);
      if (s.kind === "speed_listening") for (const r of s.rounds) look(`L${n}`, r.questions);
    }
    for (const a of GATES) look(a.id, buildTestQuestions(a, { seed: 5 }));
    expect(bad).toEqual([]);
  }, 120_000);
});

describe("保護者ページ: なんども 受けて いる テスト", () => {
  const done = (n: number) => new Map(Array.from({ length: n }, (_, i) => [i + 1, "2026-12-10"] as [number, string]));
  const tries = (id: string, ...passed: boolean[]) => passed.map((p) => ({ assessmentId: id, passed: p, takenOn: "2026-12-15" }));
  it("2回 いじょう 不合格で まだ 合格して いない ときだけ", () => {
    expect(stuckTest(done(5), tries("mini-1-5", false))).toBeNull();
    expect(stuckTest(done(5), tries("mini-1-5", false, false, false))).toEqual({ kind: "MINI", start: 1, end: 5, fails: 3 });
    expect(stuckTest(done(5), tries("mini-1-5", false, false, true))).toBeNull();
    expect(stuckTest(done(6), tries("mini-1-5", false, false))).toBeNull(); // まえに 合格して さきへ 進んだ
    expect(stuckTest(done(30), tries("boss-1-30", false, false))).toMatchObject({ kind: "BOSS", end: 30 });
  });
  it("復習クエスト・アリーナ・知らない テストは 出さない", () => {
    for (const id of ["check-3", "arena-1-30", "treasure", "xx"]) expect(stuckTest(done(5), tries(id, false, false, false)), id).toBeNull();
  });
  it("契約を とおる・古い サーバーの こたえ（stuck なし）でも こわれない", () => {
    const w = buildWeeklyDigest({ today: "2026-12-16", completedLessons: done(5), attempts: tries("mini-1-5", false, false) });
    expect(WeeklyDigestSchema.parse(JSON.parse(JSON.stringify(w))).stuck).toEqual({ kind: "MINI", start: 1, end: 5, fails: 2 });
    const { stuck: _stuck, ...old } = w;
    expect(WeeklyDigestSchema.parse(old).stuck).toBeNull();
  });
});
