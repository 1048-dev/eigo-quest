/**
 * 改善ループ 34: どちらも 正しく 見える 絵（taste に 😋・recycle に 🗑️）と 日本語（trip に「りょこう」・great に「いい」）を いっしょに 出さない
 */
import { describe, expect, it } from "vitest";
import { ASSESSMENTS, LESSONS } from "@/lib/curriculum";
import { meaningClash, MeaningSet } from "@/lib/curriculum/choiceMeaning";
import { pictureClash } from "@/lib/curriculum/pictureClash";
import { ensurePhonicsLoaded } from "@/lib/curriculum/phonicsWorlds";
import { buildLessonFlow, buildTestQuestions, type Question } from "@/lib/curriculum/questions";

const GATES = ASSESSMENTS.filter((a) => a.kind === "MINI" || a.kind === "BOSS");
const bad = (q: Question): string | null => {
  const right = q.choices?.find((c) => c.id === q.answer)?.label;
  if (!right) return null;
  for (const c of q.choices!) {
    if (c.id === q.answer) continue;
    if (q.type === "listen_choose" && pictureClash(q.audioText!, c.label)) return `${q.audioText} ${right} / ${c.label}`;
    if (q.type === "meaning_choose" && meaningClash(right, c.label)) return `${q.audioText} ${right} / ${c.label}`;
  }
  return null;
};

describe("どちらも 正しく 見える 選択肢", () => {
  it("絵の きまり（くらべる ことを ならう 組は のこす）", () => {
    for (const [w, e] of [["taste", "😋"], ["recycle", "🗑️"], ["trash", "♻️"], ["museum", "🖼️"], ["passport", "🎫"], ["egg", "🍳"], ["goalkeeper", "🥅"], ["picnic", "🍱"]]) expect(pictureClash(w, e), `${w} ${e}`).toBe(true);
    for (const [w, e] of [["right", "⬅️"], ["first", "🥈"], ["taste", "👃"], ["egg", "🍞"], ["grandma", "👩"]]) expect(pictureClash(w, e), `${w} ${e}`).toBe(false);
  });

  it("日本語の きまり", () => {
    for (const [a, b] of [["たび", "りょこう"], ["たびを する", "たび"], ["旅", "りょこう"], ["すごく いい", "いい"], ["はっぴょう", "スピーチ"], ["さびしい", "かなしい"], ["よてい", "スケジュール"], ["え（かいた え）", "え（かいた もの）"], ["え", "しゃしん"]]) {
      expect(meaningClash(a, b), `${a} / ${b}`).not.toBeNull();
      const s = new MeaningSet();
      s.add(a);
      expect(s.clashes(b), `${a} / ${b}`).toBe(true);
    }
    // ことばの 一部が おなじ だけの ものは のこす
    for (const [a, b] of [["いえ", "え"], ["いいえ", "いい"], ["えき", "え"], ["いつも", "たいてい"], ["うれしい", "かなしい"]]) expect(meaningClash(a, b), `${a} / ${b}`).toBeNull();
  });

  it("ぜんぶの レッスンと まとめ・ボスに 0", async () => {
    await ensurePhonicsLoaded(1200);
    const out: string[] = [];
    for (const l of LESSONS) for (const s of buildLessonFlow(l)) {
      const qs = s.kind === "quiz" ? s.questions : s.kind === "speed_listening" ? s.rounds.flatMap((r) => r.questions) : [];
      for (const q of qs) { const b = bad(q); if (b) out.push(`L${l.lessonNo} ${b}`); if (q.type === "listen_choose" || q.type === "meaning_choose") expect(q.choices!.length, `L${l.lessonNo} ${q.audioText}`).toBeGreaterThanOrEqual(3); }
    }
    for (const a of GATES) for (const q of buildTestQuestions(a, { seed: 34 })) { const b = bad(q); if (b) out.push(`${a.id} ${b}`); }
    expect(out).toEqual([]);
  }, 240_000);
});
