import { describe, expect, it } from "vitest";
import { bioOf, bioWhy } from "@/lib/curriculum/w36Phonics";

// 改善ループ 79: ワールド36（L1051〜）の bio の 問題の 解説。「biography（でんき）」は かなだけで、
// bio（いのち）の はなしの なかで 電気と よめた。L911・L926（ループ 75〜77）と おなじ ことわりを つける。声は かわらない
describe("W36 の bio の 解説の でんき（伝記）", () => {
  const words = ["biology", "biography", "biome", "bioluminescent", "biodiversity", "biosphere", "biographer", "antibiotic", "biodegradable", "symbiosis", "biomimicry", "biofuel"];

  it("どの 解説でも biography には いみの ことわり（人の 一生を かいた 本）", () => {
    for (const w of words) {
      const why = bioWhy(bioOf(w)!);
      expect(why).not.toContain("biography（でんき）");
      expect(why).toContain("biography（人の 一生を かいた 本・でんき）");
    }
  });

  it("biographer の いみも かなの でんき だけに しない", () => {
    expect(bioOf("biographer")!.ja).toBe("でんき（人の 一生を かいた 本）を かく 人");
    expect(bioOf("biography")!.ja).toBe("でんき（ある 人の 一生を かいた 本）");
  });

  it("symbiosis の パーツの さいごにも いみ（「sisで」と くっつかない）", () => {
    const why = bioWhy(bioOf("symbiosis")!);
    expect(why).toContain("sym（いっしょに）＋ bio（いのち）＋ sis（こと）で「きょうせい");
    expect(why).not.toMatch(/sisで/);
  });
});
