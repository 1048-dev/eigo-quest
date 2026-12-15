/**
 * 改善ループ 29: 問題の 🔊・ヒント・こたえが、きいて こたえる ものに なって いるか
 */
import { describe, expect, it } from "vitest";
import { ASSESSMENTS, getLesson, itemsOfLesson } from "@/lib/curriculum";
import { MIX_BACK, buildLessonFlow, buildTestQuestions, choiceAudio, chunkQuestion, makeQuestion, type Question } from "@/lib/curriculum/questions";
import { ensurePhonicsLoaded } from "@/lib/curriculum/phonicsWorlds";

const quiz = (n: number): Question[] => buildLessonFlow(getLesson(n)!).flatMap((s) => (s.kind === "quiz" ? s.questions : []));
const right = (q: Question) => q.choices!.find((c) => c.id === q.answer)!.label;
const breathe = () => new Promise((f) => setTimeout(f, 0));
let made: { at: string; q: Question }[] | undefined;
/** ぜんぶの 問題（1回だけ つくる。とちゅうで vitest の 連絡が とおる ように 休む） */
const all = async () => {
  if (made) return made;
  await ensurePhonicsLoaded(1200);
  const out: { at: string; q: Question }[] = [];
  for (let n = 1; n <= 1200; n++) { out.push(...quiz(n).map((q) => ({ at: `L${n}`, q }))); if (n % 50 === 0) await breathe(); }
  for (const [i, a] of ASSESSMENTS.entries()) { out.push(...[3, 7].flatMap((seed) => buildTestQuestions(a, { seed }).map((q) => ({ at: a.id, q })))); if (i % 50 === 0) await breathe(); }
  return (made = out);
};

describe("選択肢の 🔊", () => {
  it("つづり・おとの しるしは おてほんの ことば。問題と おなじ ことばは つかわない", () => {
    expect(choiceAudio("a_e", "game")).toBe("cake");
    expect(choiceAudio("a_e", "cake")).toBe("name");
    expect(choiceAudio("u_e", "huge")).toBe("cute");
    expect(choiceAudio("u_e", "June")).toBe("flute");
    expect(choiceAudio("ズ（z）", "plays")).toBe("reads");
    expect(choiceAudio("where", "were")).toBe("where");
  });

  it("ぜんぶの レッスンと テストで、🔊 は ことば・文（しるし・かな・1もじを よまない）。「🔊で」と 書いた 問題には 🔊 が ある", async () => {
    const bad: string[] = [];
    for (const { at, q } of await all()) {
      const cs = q.choices ?? [];
      for (const c of cs) if (c.audio && (/[ぁ-んァ-ン_＿]/.test(c.audio) || !/[aeiouy]/i.test(c.audio) || /^[a-z]$/.test(c.audio))) bad.push(`${at} ${q.promptJa} ${c.label} → ${c.audio}`);
      if (/🔊で/.test(q.promptJa) && !cs.some((c) => c.audio)) bad.push(`${at} 🔊 が ない: ${q.promptJa}`);
    }
    expect(bad).toEqual([]);
  }, 180_000);
});

describe("おなじ おとの ことば", () => {
  // L322 は would と wood が ならび、どちらを おしても 音は おなじだった
  const SAME = ["wood would", "see sea", "meet meat", "there their", "two too to", "for four", "one won", "no know", "right write", "here hear", "where wear", "buy by bye", "son sun", "blue blew", "red read",
    "eight ate", "week weak", "flour flower", "tail tale", "sail sale", "mail male", "pair pear", "hair hare", "fair fare", "road rode", "hole whole", "new knew", "night knight", "not knot", "our hour", "be bee",
    "piece peace", "made maid", "wait weight", "way weigh", "which witch", "through threw", "feet feat", "cell sell", "cent sent", "dear deer"].map((s) => s.split(" "));
  it("音だけの 問題に いっしょに 出ない", async () => {
    const bad: string[] = [];
    for (const { at, q } of await all()) {
      if (!q.choices || !q.audioText || (q.display && q.display !== "🔊")) continue;
      const a = right(q)?.toLowerCase();
      for (const c of q.choices ?? []) { const l = c.label.toLowerCase(); if (l !== a && SAME.some((g) => g.includes(a) && g.includes(l))) bad.push(`${at} ${a} / ${l}`); }
    }
    expect(bad).toEqual([]);
  }, 180_000);
});

describe("2つに わけて よむ 回（L116〜120・L141〜145・L150）", () => {
  const ask = (n: number, text: string) => makeQuestion(itemsOfLesson(getLesson(n)!).find((i) => i.kind === "PHONICS" && i.text === text)!, "phonics_sound", [], Math.random, 0);
  it("おわりの ことば・まとまりを きく（まえは sunset → s）", () => {
    expect(ask(116, "sunset")).toMatchObject({ answer: "set", promptJa: "おわりの ことばは どれ？ 🔊で きいて くらべよう" });
    expect(ask(116, "sunset").choices!.every((c) => c.audio === c.label)).toBe(true);
    expect(ask(141, "rabbit")).toMatchObject({ answer: "bit", promptJa: "おわりの まとまりは どれ？" });
    for (const n of [116, 117, 118, 119, 141, 142, 143, 144, 145, 150]) for (const i of itemsOfLesson(getLesson(n)!).filter((x) => x.kind === "PHONICS")) {
      const q = chunkQuestion(i, Math.random);
      if (!q) continue;
      expect(i.text.endsWith(q.answer)).toBe(true);
      expect(new Set(q.choices!.map((c) => c.id)).size, i.text).toBe(4);
    }
  });
  it("3もじで ない まとまり・munk・ほかの 回は いままでどおり", () => {
    expect(ask(144, "pocket").promptJa).toBe("さいしょの おとは どれ？");
    expect(ask(117, "chipmunk").answer).toBe("ch");
    expect(ask(121, "nest").answer).toBe("st");
  });
});

describe("きかなくても わかる 問題を へらす", () => {
  it("ヒントに あなの もじを 書かない（まえは penc＿l の よこに PEN・cil）", async () => {
    const bad = (await all()).filter(({ q }) => /よわい「ア」/.test(q.promptJa) && q.display!.toLowerCase().replace(/・/g, "").includes(q.audioText!.toLowerCase())).map(({ at, q }) => `${at} ${q.display}`);
    expect(bad).toEqual([]);
  }, 180_000);

  it("こたえが ぜんぶ おなじ フォニックスの クイズに、まえの 10 レッスンの ちがう こたえを 1つ まぜる", async () => {
    await ensurePhonicsLoaded(1200);
    for (const n of [78, 139, 164, 189, 219, 249]) {
      const ph = quiz(n).filter((q) => q.type === "phonics_sound");
      expect(new Set(ph.map(right)).size, `L${n}`).toBe(2);
      expect(new Set(ph.map((q) => q.promptJa)).size, `L${n}`).toBe(1);
      const from = ph.map((q) => Array.from({ length: n }, (_, i) => i + 1).find((m) => itemsOfLesson(getLesson(m)!).some((i) => i.id === q.itemId))!);
      expect(from.filter((m) => m === n).length, `L${n}`).toBe(ph.length - 1);
      expect(Math.min(...from), `L${n}`).toBeGreaterThanOrEqual(n - MIX_BACK);
    }
    // なおした あとも 問題の 数は かわらない
    for (let n = 1; n <= 1200; n++) expect(new Set(quiz(n).map((q) => q.id)).size, `L${n}`).toBe(quiz(n).length);
  }, 180_000);
});
