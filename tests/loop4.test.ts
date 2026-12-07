/**
 * 改善ループ 4: 電波が わるい・きょうだいが いる・とちゅうで やめる 家族。
 * ブラウザと DB の うごき（返事が きえる・DB が いっしゅん とまる・べつの タブ）は scripts/loop4-family.ts が たしかめる。
 */
import { describe, expect, it } from "vitest";
import { learnerMismatch, learnerRefOf } from "@/lib/auth/learnerRef";
import { ASSESSMENTS, itemsInRange } from "@/lib/curriculum";
import { audioKeyOf, buildTestQuestions, toPublic } from "@/lib/curriculum/questions";
import { rewardFromLessonLedger } from "@/lib/domain/coins";
import { initialMemory, updateMemory } from "@/lib/domain/memory";
import { offlineTestSubmit } from "@/lib/offline/tests";
import { parseTestResume, parseYearlyResume, testResumeKey, TEST_RESUME_MS, YEARLY_RESUME_MS } from "@/lib/offline/testResume";

const NOW = 1_800_000_000_000;

describe("アリーナの 採点（askedKeys）", () => {
  const a = ASSESSMENTS.find((x) => x.id === "arena-1-30")!;
  const at = new Date(NOW - 5 * 86_400_000);
  const mem = new Map(itemsInRange(1, 30).map((it, i) => [it.id, initialMemory(it.id, i % 4 !== 0, at)]));

  it("きろくの あとで もういちど 採点しても、出題と おなじ 問題・おなじ 正解", () => {
    let wouldChange = 0;
    for (let seed = 1; seed <= 30; seed++) {
      const asked = buildTestQuestions(a, { seed, memories: mem, now: new Date(NOW), arenaMode: "MIXED" });
      const later = new Map(mem);
      for (const q of asked) later.set(q.itemId, updateMemory(mem.get(q.itemId), q.itemId, true, new Date(NOW)));
      const opts = { seed, memories: later, now: new Date(NOW + 600_000), arenaMode: "MIXED" as const };
      expect(buildTestQuestions(a, { ...opts, askedKeys: asked.map((q) => audioKeyOf(q.itemId)) })).toEqual(asked);
      if (JSON.stringify(buildTestQuestions(a, opts)) !== JSON.stringify(asked)) wouldChange++;
    }
    expect(wouldChange).toBeGreaterThan(0); // askedKeys が ないと かわる（この テストが いみを もつ）
  });

  it("ブラウザだけの 採点（きろくしないで さいてん）でも、サーバーの 出題を 正しく 採点する", () => {
    const asked = buildTestQuestions(a, { seed: 5, memories: mem, now: new Date(NOW), arenaMode: "LISTENING" });
    const r = offlineTestSubmit(a.id, { seed: 5, arenaMode: "LISTENING", askedKeys: asked.map((q) => toPublic(q).audioKey), answers: asked.map((q) => ({ questionId: q.id, value: q.answer })) });
    expect(r.score).toBe(1);
  });

  it("数が ちがう・かさなる・範囲の そとの askedKeys は つかわない", () => {
    const opts = { seed: 9, memories: mem, now: new Date(NOW), arenaMode: "MIXED" as const };
    const asked = buildTestQuestions(a, opts);
    const keys = asked.map((q) => audioKeyOf(q.itemId));
    for (const bad of [keys.slice(1), keys.map(() => keys[0]), ["zzz", ...keys.slice(1)], []]) expect(buildTestQuestions(a, { ...opts, askedKeys: bad })).toEqual(asked);
  });

  it("まとめテストの 出題は askedKeys で かわらない", () => {
    const m = ASSESSMENTS.find((x) => x.id === "mini-1-5")!;
    const q = buildTestQuestions(m, { seed: 3 });
    expect(buildTestQuestions(m, { seed: 3, askedKeys: [...q].reverse().map((x) => audioKeyOf(x.itemId)) })).toEqual(q);
  });

  it("おなじ 範囲の 中で しるし（audioKey）は かさならない", () => {
    const ids = itemsInRange(1, 1200).map((i) => i.id);
    expect(new Set(ids.map(audioKeyOf)).size).toBe(new Set(ids).size);
  });
});

describe("はじめた 子と ちがう 子（learnerMismatch）", () => {
  const a = { userId: "a", kind: "child" as const };
  const b = { userId: "b", kind: "child" as const };
  it("おなじ 子・しるしなし・おためしで はじめた ときは とおす", () => {
    expect(learnerMismatch(learnerRefOf(a), a)).toBeNull();
    expect(learnerMismatch(undefined, a)).toBeNull();
    expect(learnerMismatch(learnerRefOf({ userId: "x", kind: "trial" }), { userId: "y", kind: "trial" })).toBeNull();
  });
  it("きょうだい・ログアウトは 409、だれか わからない ときは 503（もういちど おくる）", async () => {
    const r = learnerMismatch(learnerRefOf(a), b)!;
    expect(r.status).toBe(409);
    expect(await r.json()).toMatchObject({ ok: false, code: "OTHER_CHILD" });
    expect(learnerMismatch(learnerRefOf(a), { userId: "t", kind: "trial" })!.status).toBe(409);
    expect(learnerMismatch(learnerRefOf(a), { userId: "no-learner", kind: "none" })!.status).toBe(503);
  });
  it("しるしに User.id は 入らない", () => expect(learnerRefOf({ userId: "user-123", kind: "child" })).not.toContain("user-123"));
});

describe("もういちど おくった レッスンの ごほうび", () => {
  it("台帳の とおりに 見せる（ほかの わけの コインは 入れない）", () => {
    const r = rewardFromLessonLedger([{ amount: 10, reason: "LESSON_COMPLETE" }, { amount: 5, reason: "CONVERSATION_FINISHED" }, { amount: 7, reason: "STREAK_BONUS" }]);
    expect(r.total).toBe(15);
    expect(r.coins.map((c) => c.labelKana)).toEqual(["レッスンクリア！", "かいわ クリア！"]);
  });
});

describe("テストの つづきから", () => {
  const key = testResumeKey("mini-1-5");
  const saved = {
    ref: "cA", key, at: NOW - 1000,
    session: { assessment: { id: "mini-1-5" }, seed: 1, questions: [{ id: "q0" }, { id: "q1" }, { id: "q2" }] },
    answers: [{ questionId: "q0", value: "a", responseMs: 900 }, { questionId: "q1", value: "b", responseMs: 800 }],
  };
  const parse = (v: unknown) => parseTestResume(JSON.stringify(v), { ref: "cA", key }, NOW);
  it("おなじ 子・おなじ テスト・1日 いない", () => {
    expect(parse(saved)).toEqual(saved);
    expect(parse({ ...saved, ref: "cB" })).toBeNull();
    expect(parse({ ...saved, key: testResumeKey("mini-1-5", "LISTENING") })).toBeNull();
    expect(parse({ ...saved, at: NOW - TEST_RESUME_MS - 1 })).toBeNull();
  });
  it("こたえが ない・じゅんばんが ちがう・こわれた 値は つかわない", () => {
    expect(parse({ ...saved, answers: [] })).toBeNull();
    expect(parse({ ...saved, answers: [saved.answers[1]] })).toBeNull();
    expect(parse({ ...saved, session: null })).toBeNull();
    for (const raw of [null, "", "{", "null", "[]", "1"]) expect(parseTestResume(raw, { ref: "cA", key }, NOW)).toBeNull();
  });
});

describe("ちからだめしの つづきから", () => {
  const want = { ref: "cA", stage: 1, lengths: { listening: 10, reading: 10, speaking: 3, writing: 1 } };
  const saved = { ref: "cA", stage: 1, phase: "reading", idx: 4, answers: { choices: { l1: 2 }, speaking: {}, writingText: "", writingWords: [] }, at: NOW - 1000 };
  const parse = (v: unknown) => parseYearlyResume(JSON.stringify(v), want, NOW);
  it("おなじ 子・おなじ ステージ・2日 いない", () => {
    expect(parse(saved)).toEqual(saved);
    expect(parse({ ...saved, ref: "cB" })).toBeNull();
    expect(parse({ ...saved, stage: 2 })).toBeNull();
    expect(parse({ ...saved, at: NOW - YEARLY_RESUME_MS - 1 })).toBeNull();
  });
  it("ない 問題・ない ところは つかわない", () => {
    for (const bad of [{ idx: 10 }, { idx: -1 }, { idx: "4" }, { phase: "result" }, { phase: "intro" }, { answers: null }, { answers: { choices: {} } }]) expect(parse({ ...saved, ...bad })).toBeNull();
  });
});
