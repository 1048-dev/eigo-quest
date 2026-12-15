/**
 * 改善ループ 28: 問題が 子どもに フェアか（正解が 2つに みえない・まだ ならって いない 文字で ひっかけない・おなじ ことばを 2回 きかない・読む 時間）
 */
import { describe, expect, it } from "vitest";
import { ASSESSMENTS, getAssessment, getLesson, itemsOfLesson } from "@/lib/curriculum";
import { buildLessonFlow, buildTestQuestions, letterTip, makeQuestion, unfairLetter, type Question } from "@/lib/curriculum/questions";
import { ensurePhonicsLoaded } from "@/lib/curriculum/phonicsWorlds";
import { pickArenaItems } from "@/lib/domain/arena";
import { pictureClash } from "@/lib/curriculum/pictureClash";

const flow = (n: number) => buildLessonFlow(getLesson(n)!);
const lessonQuestions = (n: number): Question[] => flow(n).flatMap((s) => (s.kind === "quiz" ? s.questions : s.kind === "speed_listening" ? s.rounds.flatMap((r) => r.questions) : []));
const twoRight = (q: Question) => q.type === "listen_choose" && q.choices!.some((c) => c.id !== q.answer && pictureClash(q.audioText!, c.label));
const isLetter = (q: Question) => q.type === "phonics_sound" && /さい(しょ|ご)の おとは どれ/.test(q.promptJa);

describe("絵を えらぶ 問題: 正解が 2つに みえない", () => {
  it("きまりは ことば → 絵 の 一方むき", () => {
    expect(pictureClash("birthday", "🍰")).toBe(true);
    expect(pictureClash("fish", "🦈")).toBe(true);
    expect(pictureClash("circle", "🔴")).toBe(true);
    expect(pictureClash("red", "🍎")).toBe(true);
    expect(pictureClash("apple", "🔴")).toBe(false);
    // くらべる ことを ならう 組は のこす
    expect(pictureClash("mom", "👵")).toBe(false);
    expect(pictureClash("sunny", "☁️")).toBe(false);
  });

  it("ぜんぶの レッスンの クイズ・スピードリスニングに ない", async () => {
    await ensurePhonicsLoaded(1200);
    const bad: string[] = [];
    for (let n = 1; n <= 1200; n++) for (const q of lessonQuestions(n)) if (twoRight(q)) bad.push(`L${n} ${q.audioText} ${q.choices!.map((c) => c.label).join(" ")}`);
    expect(bad).toEqual([]);
  }, 120_000);

  it("えさがし（find）にも どちらにも みえる 絵を ならべない（L28 の birthday と party）", () => {
    const step = flow(28).find((s) => s.kind === "flashcards")!;
    const ids = step.kind === "flashcards" ? step.findIds ?? [] : [];
    const items = itemsOfLesson(getLesson(28)!).filter((i) => ids.includes(i.id));
    for (const a of items) for (const b of items) if (a !== b) expect(pictureClash(a.text, b.emoji), `${a.text} / ${b.text}`).toBe(false);
  });
});

describe("さいしょの おとは どれ？", () => {
  it("おなじ おとの 文字は ならべない（queen の k・box の s）", () => {
    expect(unfairLetter("q", "k", 1200)).toBe(true);
    expect(unfairLetter("x", "s", 1200)).toBe(true);
    expect(unfairLetter("c", "k", 1200)).toBe(true);
    expect(unfairLetter("s", "t", 1)).toBe(false);
  });

  it("にた おとは 両方 ならってから（L1 の apple に e・u は 出ない・L16 の red に l は 出ない・L21 からは r と l を くらべる）", () => {
    expect(unfairLetter("a", "e", 1)).toBe(true);
    expect(unfairLetter("a", "e", 13)).toBe(false);
    expect(unfairLetter("r", "l", 16)).toBe(true);
    expect(unfairLetter("r", "l", 21)).toBe(false);
    const apple = itemsOfLesson(getLesson(1)!).find((i) => i.kind === "PHONICS" && i.text === "apple")!;
    for (let seed = 0; seed < 50; seed++) {
      let s = seed;
      const q = makeQuestion(apple, "phonics_sound", [], () => ((s = (s * 16807 + 7) % 2147483647) / 2147483647), 0);
      expect(q.choices).toHaveLength(4);
      expect(q.choices!.filter((c) => "iueo".includes(c.id))).toEqual([]);
    }
  });

  it("L1〜30 の レッスンと テストで 4択の まま・フェア", () => {
    const tests = ASSESSMENTS.filter((a) => a.rangeEnd <= 30 && a.kind !== "ARENA");
    const all = [
      ...Array.from({ length: 30 }, (_, i) => i + 1).flatMap((n) => lessonQuestions(n).map((q) => ({ q, n }))),
      ...tests.flatMap((a) => [1, 2, 3, 4, 5].flatMap((seed) => buildTestQuestions(a, { seed }).map((q) => ({ q, n: a.rangeEnd })))),
    ].filter((x) => isLetter(x.q));
    expect(all.length).toBeGreaterThan(100);
    for (const { q, n } of all) {
      expect(q.choices).toHaveLength(4);
      expect(q.choices!.filter((c) => c.id !== q.answer && unfairLetter(q.answer, c.id, n)), `${q.audioText}`).toEqual([]);
    }
  });

  it("queen の 解説は qu の コツ（まえは まとめの 回で「26の おとを いえるかな」）", () => {
    const queen = itemsOfLesson(getLesson(30)!).find((i) => i.kind === "PHONICS" && i.text === "queen")!;
    expect(letterTip(queen, "q")).toMatch(/^qu は /);
  });
});

describe("ワールド2 は ならった ところを きく", () => {
  const ask = (n: number, text: string) => makeQuestion(itemsOfLesson(getLesson(n)!).find((i) => i.kind === "PHONICS" && i.text === text)!, "phonics_sound", [], Math.random, 0);
  it("L31〜60 に「さいしょの おとは どれ？」は ない（まえは cat → c）", () => {
    for (let n = 31; n <= 60; n++) for (const i of itemsOfLesson(getLesson(n)!).filter((x) => x.kind === "PHONICS")) {
      const q = ask(n, i.text);
      expect(q.promptJa, `L${n} ${i.text}`).toMatch(/^(まんなかの おと|おわりの つづり)は どれ？$/);
      expect(getLesson(n)!.phonics.focus, `L${n} ${i.text}`).toContain(q.answer);
      expect(new Set(q.choices!.map((c) => c.id)).size).toBe(4);
      expect(q.choices!.filter((c) => c.id === q.answer)).toHaveLength(1);
    }
  });
  it("いちばん まよいやすい 母音は 出さない。アルファベットの 回は かわらない", () => {
    expect(ask(31, "cat").choices!.map((c) => c.id)).not.toContain("u");
    expect(ask(36, "pig").answer).toBe("i");
    expect(ask(57, "bell").answer).toBe("ll");
    expect(ask(2, itemsOfLesson(getLesson(2)!).find((i) => i.kind === "PHONICS")!.text).promptJa).toBe("さいしょの おとは どれ？");
  });
});

describe("おなじ ことばを 2回 きかない", () => {
  const twice = (qs: readonly Question[]) => { const k = qs.map((q) => `${q.type}|${q.audioText ?? q.promptJa}`); return k.filter((x, i) => k.indexOf(x) !== i); };
  it("レッスンの クイズ（まえは L10 の two・L40 の lid など 15 レッスン）", async () => {
    await ensurePhonicsLoaded(1200);
    for (let n = 1; n <= 1200; n++) { const s = flow(n).find((x) => x.kind === "quiz"); if (s?.kind === "quiz") expect(twice(s.questions), `L${n}`).toEqual([]); }
  }, 120_000);
  it("まとめ・ボス。問題の 数は かわらない", async () => {
    await ensurePhonicsLoaded(1200);
    for (const a of ASSESSMENTS.filter((x) => x.kind === "MINI" || x.kind === "BOSS")) {
      const qs = buildTestQuestions(a, { seed: 3 });
      expect(twice(qs), a.id).toEqual([]);
      expect(qs, a.id).toHaveLength(a.questionCount);
    }
  }, 120_000);
});

describe("アリーナ", () => {
  it("おなじ ことばは 1回（たりる とき）。たりない ときは くりかえして 数を まもる", () => {
    const pool = Array.from({ length: 30 }, (_, i) => i + 1).flatMap((n) => itemsOfLesson(getLesson(n)!));
    for (let k = 0; k < 30; k++) {
      const t = pickArenaItems(pool, new Map(), 20, new Date()).map((i) => i.text.toLowerCase());
      expect(t).toHaveLength(20);
      expect(new Set(t).size).toBe(20);
    }
    const two = [pool[0], { ...pool[0], id: "again" }];
    expect(pickArenaItems(two, new Map(), 2, new Date())).toHaveLength(2);
  });
});

describe("めいれいの 問題の 時間", () => {
  const limit = (id: string) => { for (let seed = 1; seed < 40; seed++) { const q = buildTestQuestions(getAssessment(id)!, { seed }).find((x) => x.type === "tpr_reflex"); if (q) return q.timeLimitMs; } return undefined; };
  it("1・2年 8秒・3・4年 6秒・5・6年 4秒", async () => {
    await ensurePhonicsLoaded(1200);
    expect(limit("mini-1-5")).toBe(8000);
    expect(limit("mini-401-405")).toBe(6000);
    expect(limit("mini-1161-1165")).toBe(4000);
  });
  it("スピードリスニング: 1・2年の 読む 選択肢は ながく、絵だけなら いままでどおり", () => {
    const s = flow(1).find((x) => x.kind === "speed_listening")!;
    if (s.kind !== "speed_listening") throw new Error();
    expect(s.rounds[1].questions.every((q) => q.timeLimitMs === (q.type === "listen_choose" ? 5000 : 7500))).toBe(true);
  });
});
