import { describe, expect, it } from "vitest";
import { LESSONS } from "@/lib/curriculum";

// 改善ループ 109: 6年（L1001〜L1200）の 先生の 声（ElevenLabs は say を そのまま よむ）の 内容レビュー [tts] しらせ（say）と、
// おなじ かたちの のこり（.tmp/scan109.mjs → .tmp/fix109b.mjs）。
// - 1もじずつの つづりは 大文字＋コンマ（小文字の a は「アッ」と よまれる）: I, Z, E・G, R, A, T, E・C, K・W, H
// - 大文字の 音節（HAPS・QUAL・NOL・GETH…）は 声では 小文字（もじで よまない）。字幕は 大文字の まま
// - だれの せりふか わからない ところに 話し手（Birimo says, / Mr. Lee says,）
// - Zzz → Snore, snore・Bow. → Bow down.
const G6 = LESSONS.filter((l) => l.lessonNo > 1000 && l.lessonNo <= 1200 && l.teacher?.segments);
const seg = (n: number) => LESSONS.find((l) => l.lessonNo === n)!.teacher!.segments!;
const each = (f: (say: string, where: string) => void) => {
  for (const l of G6) l.teacher!.segments!.forEach((s, i) => f(s.say, `L${l.lessonNo} seg${i}: ${s.say}`));
};

describe("6年の 先生の 声（ループ 109）", () => {
  it("1もじずつの つづりは 大文字（小文字・ハイフンを のこさない）", () => {
    each((say, w) => expect(say, w).not.toMatch(/\b[a-z], [a-z]\b|\b[a-z](-[a-z])+\b|\b[A-Z](-[A-Z])+\b|(?<![\w'])[a-z] [a-z] [a-z]\b/));
    expect(seg(1001)[9].say).toContain("A, C, C, O, M, M, O");
    expect(seg(1015)[9].say).toContain("add I, Z, E");
    expect(seg(1115)[10].say).toContain("G, R, A, T, E, plus F, U, L. Not G, R, E, A, T!");
    expect(seg(1087)[10].say).toContain("C, K, then L, E.");
  });

  it("大文字の 音節を 声に しない（字幕は 大文字の まま）", () => {
    each((say, w) => expect(say, w).not.toMatch(/\b(HAPS|LAR|QUAL|PER|NOL|GETH|TEEN|OL|COL|AL|AM|KIKO)\b|Zzz|ge-dover|o-pe-nup/));
    expect(seg(1050)[9].subtitleEn).toContain("Make QUAL strong.");
    expect(seg(1032)[9].subtitleEn).toContain("No, KIKO feeds the fish!");
    expect(seg(1066)[10].subtitleEn).toContain("Make OL strong.");
  });

  it("話し手が わかる", () => {
    expect(seg(1007)[7].say).toContain("Birimo says, I'm sorry. We'll send someone right away.");
    expect(seg(1009)[7].say).toContain("Mr. Lee says, Don't worry.");
    expect(seg(1010)[7].say).toContain("Mr. Lee says, You're welcome.");
    expect(seg(1019)[7].say).toContain("Birimo says, Certainly.");
    expect(seg(1020)[7].say).toContain("Skye says, Congratulations!");
    expect(seg(1157)[6].say).toContain("Snore, snore!");
    // ループ 178: Bow down は「ひれふす」の いみ → スピーチの おじぎは Take a bow（bow は 1語 だけに しない）
    expect(seg(1069)[5].say).toContain("Take a bow.");
  });

  it("字幕（subtitleEn）は say と おなじ（NOSUB の ほかは）", () => {
    for (const [n, i] of [[1001, 9], [1007, 7], [1087, 10], [1115, 10], [1173, 9], [1083, 8]] as const) {
      expect(seg(n)[i].subtitleEn, `L${n}`).toBe(seg(n)[i].say);
    }
  });
});
