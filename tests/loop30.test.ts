/**
 * 改善ループ 30: 英語が わからなくても・声だけで こたえが わかって しまう 問題が ないか
 */
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { ASSESSMENTS, getLesson, itemsOfLesson } from "@/lib/curriculum";
import { buildLessonFlow, buildTestQuestions, choiceAudio, makeQuestion, saysAnswer, seededRng, type Question } from "@/lib/curriculum/questions";
import { ensurePhonicsLoaded } from "@/lib/curriculum/phonicsWorlds";
import { QuestionSchema } from "@/lib/api/contracts";
import { itemTtsText, sameSoundTexts, speakTtsText, ttsHash } from "@/lib/speech/ttsKey";
import { allTtsJobs } from "@/lib/speech/ttsPlan";

const quiz = (n: number): Question[] => buildLessonFlow(getLesson(n)!).flatMap((s) => (s.kind === "quiz" ? s.questions : []));
const right = (q: Question) => q.choices!.find((c) => c.id === q.answer)!.label;
const breathe = () => new Promise((f) => setTimeout(f, 0));
const recorded = new Set((JSON.parse(readFileSync("public/tts/manifest.json", "utf8")) as { hashes: string[] }).hashes);
const voiced = (t: string) => [itemTtsText(t), ...sameSoundTexts(itemTtsText(t))].some((x) => recorded.has(ttsHash(x)));

let made: { at: string; q: Question }[] | undefined;
const all = async () => {
  if (made) return made;
  await ensurePhonicsLoaded(1200);
  const out: { at: string; q: Question }[] = [];
  for (let n = 1; n <= 1200; n++) { out.push(...quiz(n).map((q) => ({ at: `L${n}`, q }))); if (n % 50 === 0) await breathe(); }
  for (const [i, a] of ASSESSMENTS.entries()) { out.push(...buildTestQuestions(a, { seed: 5 }).map((q) => ({ at: a.id, q }))); if (i % 50 === 0) await breathe(); }
  return (made = out);
};

describe("かたちだけで 正解が わからない", () => {
  it("正解だけに ？・〜・（せつめい）・― が ある 問題は ほとんど ない（まえは 1,000 こ いじょう）", async () => {
    const marks = [/[？?]/, /[〜～]/, /[（(]/, /―/];
    const bad = (await all()).filter(({ q }) => q.type !== "phonics_sound" && (q.choices?.length ?? 0) >= 3
      && marks.some((m) => m.test(right(q)) && q.choices!.every((c) => c.id === q.answer || !m.test(c.label))));
    expect(bad.length, bad.slice(0, 10).map((b) => `${b.at} ${right(b.q)}`).join(" | ")).toBeLessThanOrEqual(60);
  }, 180_000);

  it("選択肢は かぶらず、正解が かならず ある", async () => {
    const bad = (await all()).filter(({ q }) => q.choices && (new Set(q.choices.map((c) => c.id)).size !== q.choices.length || !q.choices.some((c) => c.id === q.answer)));
    expect(bad.map((b) => `${b.at} ${b.q.id}`)).toEqual([]);
  }, 180_000);

  it("フォニックスが 3問 いじょうの クイズは、こたえが ぜんぶ おなじに ならない", async () => {
    await ensurePhonicsLoaded(1200);
    const bad: number[] = [];
    for (let n = 2; n <= 1200; n++) {
      const ph = quiz(n).filter((q) => q.type === "phonics_sound");
      if (ph.length >= 3 && new Set(ph.map(right)).size === 1) bad.push(n);
    }
    expect(bad).toEqual([]);
  }, 180_000);
});

describe("声だけで 正解が わからない", () => {
  it("🔊つきの 選択肢で、エマ先生の 声が 正解だけ という 問題が ない", async () => {
    const bad: string[] = [];
    for (const { at, q } of await all()) {
      const cs = (q.choices ?? []).filter((c) => c.audio);
      if (cs.length < 2 || q.type !== "phonics_sound") continue;
      const has = cs.filter((c) => voiced(c.audio!));
      if (has.length === 1 && has[0].id === q.answer) bad.push(`${at} ${cs.map((c) => c.label).join(" / ")}`);
    }
    expect(bad).toEqual([]);
  }, 180_000);

  it("5・6年: 声が こたえを いう 問題は hintAudio（さきに ならさない）。1〜4年には つかない", async () => {
    const qs = (await all()).filter(({ at }) => /^L\d+$/.test(at));
    const hint = qs.filter(({ q }) => q.hintAudio);
    expect(hint.length).toBeGreaterThan(300);
    expect(hint.every(({ at }) => Number(at.slice(1)) > 800)).toBe(true);
    expect(hint.every(({ q }) => saysAnswer(q))).toBe(true);
    expect(qs.filter(({ at, q }) => Number(at.slice(1)) > 800 && q.type === "phonics_sound" && saysAnswer(q) && !q.hintAudio)).toEqual([]);
  }, 180_000);

  it("声を きいて こたえる 問題は hintAudio に しない", () => {
    const choices = [{ id: "cake", label: "cake" }, { id: "cat", label: "cat" }];
    expect(saysAnswer({ promptJa: "あてはまるのは どれ？", display: "I eat ＿＿.", audioText: "cake", choices, answer: "cake" })).toBe(true);
    expect(saysAnswer({ promptJa: "きこえた ことばは どれ？", display: "I eat ＿＿.", audioText: "cake", choices, answer: "cake" })).toBe(false);
    expect(saysAnswer({ promptJa: "あてはまるのは どれ？", display: "🔊", audioText: "cake", choices, answer: "cake" })).toBe(false);
  });

  it("hintAudio は API を とおっても きえない", async () => {
    const q = (await all()).find((x) => x.q.hintAudio)!.q;
    expect(QuestionSchema.parse(JSON.parse(JSON.stringify(q))).hintAudio).toBe(true);
  }, 180_000);
});

describe("かきかた・声の さがしかた", () => {
  it("マジックe の 選択肢は カードと おなじ a…e（🔊 は いままでどおり おてほん）", async () => {
    await ensurePhonicsLoaded(1200);
    expect((await all()).flatMap(({ q }) => q.choices ?? []).filter((c) => /_/.test(c.label))).toEqual([]);
    expect(choiceAudio("a…e", "game")).toBe("cake");
    expect(choiceAudio("u…e", "June")).toBe("flute");
  }, 180_000);

  it("つよく いう ことばの 問題は、文を 1つ 見せて ことばを えらぶ", async () => {
    await ensurePhonicsLoaded(1200);
    const item = itemsOfLesson(getLesson(768)!).find((i) => i.kind === "PHONICS" && i.text === "I didn't eat YOUR cake")!;
    const q = makeQuestion(item, "phonics_sound", [], seededRng(1), 0);
    expect(q.display).toContain("I didn't eat your cake");
    expect(q.choices!.map((c) => c.label).sort()).toEqual(["cake", "eat", "your"]);
    expect(q.answer).toBe("your");
  });

  it("おなじ よみかたの 声: ピリオド・はじめの 大文字だけ。? ! は よみかたが かわるので つかわない", () => {
    expect(sameSoundTexts("canada")).toContain("Canada");
    expect(sameSoundTexts("Water.")).toContain("water");
    expect(sameSoundTexts("Really?").every((t) => t.endsWith("?"))).toBe(true);
    expect(sameSoundTexts("Really")).not.toContain("Really?");
    expect(sameSoundTexts("Oh...").every((t) => t.endsWith("..."))).toBe(true);
    expect(sameSoundTexts("")).toEqual([]);
  });

  it("L1〜L1098 の フォニックスの 問題の 声は、もう あるか 1月の 計画に ある", async () => {
    await ensurePhonicsLoaded(1200);
    const { extraTtsLines } = await import("@/lib/speech/ttsExtra");
    const { LESSONS } = await import("@/lib/curriculum");
    const plan = new Set(allTtsJobs(LESSONS, await extraTtsLines()).map((j) => j.hash));
    const ok = (t: string) => { const k = speakTtsText(itemTtsText(t), "en"); return [k, ...sameSoundTexts(k)].some((x) => recorded.has(ttsHash(x)) || plan.has(ttsHash(x))); };
    const bad: string[] = [];
    for (let n = 1; n <= 1098; n++) for (const i of itemsOfLesson(getLesson(n)!).filter((x) => x.kind === "PHONICS")) {
      const q = makeQuestion(i, "phonics_sound", [], seededRng(1), 0);
      if (q.audioText && !ok(q.audioText)) bad.push(`L${n} ${q.audioText}`);
    }
    expect(bad).toEqual([]);
  }, 180_000);
});
