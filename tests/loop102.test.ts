import { describe, expect, it } from "vitest";
import { LESSONS } from "@/lib/curriculum";
import { speechUnits } from "@/lib/teacher/timeline";

// 改善ループ 102: ループ 101 の つづき。先生の 声（ElevenLabs）は say を そのまま よむので、
// 「sh, i, p. ship!」「Th, i, n, thin」「c, a, k, e. Cake!」「tr, ai, n. Train.」の ような つなげよみは
// もじの なまえ（エス・エイチ・アイ…）に なる → 1・2年（L61〜L360）は かなの おと（シュ、イ、プ、ship!）に した。
// 英語だけの セグメント（W13〜）の L381・L382 は つづりを よまない 英語に。
const seg = (n: number) => LESSONS.find((l) => l.lessonNo === n)!.teacher!.segments!;
const say = (n: number) => seg(n).map((s) => s.say);
const enSpoken = (n: number) => seg(n).flatMap((s) => speechUnits(s.say, s.lang)).filter((u) => u.lang === "en").map((u) => u.speak);

// 1もじずつの つづりの あとに その ことば（大文字 2こ いじょう＝アルファベットの もじの なまえ は のぞく）
function spelledBlend(t: string): string | null {
  const re = /(?<![A-Za-z'])((?:[A-Za-z]{1,3}(?:, |-)){1,6}[a-z]{1,3}(?![A-Za-z]))(?:\.\.\.|[.,!])? ?([A-Za-z]+)/g;
  for (const m of t.matchAll(re)) {
    const parts = m[1].split(/, |-/);
    if (parts.filter((x) => /^[A-Z]/.test(x)).length > 1) continue;
    const word = m[2].toLowerCase();
    if (parts.join("").toLowerCase() === word) {
      // 音節で わける もの（Pic, nic / Sat-ur-day / Ap, ple＝どの かたまりにも 母音）は 声でも そのまま よめる
      if (parts.every((x) => /[aeiouy]/i.test(x))) continue;
      return m[0];
    }
  }
  return null;
}

describe("1・2年: 声が もじの なまえで おとを つなげない（ループ 102）", () => {
  const range = Array.from({ length: 300 }, (_, i) => i + 61);
  it.each(range)("L%i: 英語の 声に つなげよみの つづりが ない", (n) => {
    for (const t of enSpoken(n)) expect(spelledBlend(t), t).toBeNull();
  });
  it.each(range)("L%i: /x/ の しるしが ない", (n) => {
    for (const s of say(n)) expect(s).not.toMatch(/\/[a-zæɪʃθðŋ]{1,3}\//);
  });
  it("おもな ところは かなの おと", () => {
    expect(say(61)[10]).toContain("シュ、イ、プ、ship!");
    expect(say(72)[8]).toContain("ズ、イ、ス、this.");
    expect(say(151)[10]).toContain("ク、エイ、ク、Cake!");
    expect(say(181)[10]).toContain("ゥル、エイ、ン、Rain.");
    expect(say(213)[10]).toContain("ブ、ウ、ク、book!");
    expect(say(241)[10]).toContain("ク、アー、car! スト、アー、star!");
  });
  it("つなげよみに した 英語の セグメント（L101〜L109・L177・L212・L217・L278）は mix", () => {
    for (const n of [101, 102, 103, 104, 106, 108, 109, 177, 212, 217, 278]) {
      const s = seg(n).find((x) => x.kind === "phonics" && /[ァ-ヶ]、[ァ-ヶ]/.test(x.say));
      expect(s?.lang, `L${n}`).toBe("mix");
    }
  });
  it("L381・L382（英語だけ）は つづりを よまない", () => {
    expect(say(381).join(" ")).toContain("Bridge! Edge!");
    expect(say(382).join(" ")).toContain("Judge! Dodge!");
    expect(say(381).join(" ")).not.toContain("B, r, i, dge");
  });
});
