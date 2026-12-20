import { describe, expect, it } from "vitest";
import { LESSONS } from "@/lib/curriculum";

// 改善ループ 108: 5年（L801〜L1000）の 先生の 声（ElevenLabs は say を そのまま よむ）の 内容レビュー [tts] しらせ（say）と、
// おなじ かたちの のこり（.tmp/scan108.mjs）。
// - 1もじずつの つづりは 大文字（小文字の a は「アッ」と よまれる）: A, L・W, A, R, D・I, B, L, E
// - ことばの おわりだけ（ible／ic／al）を 声に しない → I, B, L, E・ick
// - だれの せりふか わからない ところに 話し手（Birimo says, など）
// - For is tiny → The word for is tiny（ことばの 名まえ）
// - 文の とちゅうの ?（How can we help? asks…）・One reason is that.・What do you mean by?
const G5 = LESSONS.filter((l) => l.lessonNo > 800 && l.lessonNo <= 1000 && l.teacher?.segments);
const seg = (n: number) => LESSONS.find((l) => l.lessonNo === n)!.teacher!.segments!;
const each = (f: (say: string, where: string) => void) => {
  for (const l of G5) l.teacher!.segments!.forEach((s, i) => f(s.say, `L${l.lessonNo} seg${i}: ${s.say}`));
};

describe("5年の 先生の 声（ループ 108）", () => {
  it("1もじずつの つづりは 大文字（小文字の a などを のこさない）", () => {
    each((say, w) => expect(say, w).not.toMatch(/\b[a-z], [a-z]\b|\ba l\b|\be d\b|\bE r\b|\bI c\b|\b[A-Z](-[A-Z])+\b/));
    expect(seg(943)[9].say).toContain("W, A, R, D");
    expect(seg(936)[9].say).toContain("The ending A, L makes a describing word.");
  });

  it("ことばの おわりだけ（ible／ic／al）を 声に しない", () => {
    each((say, w) => expect(say, w).not.toMatch(/\b(ible|ic|al)\b(?!-)/));
    expect(seg(862)[9].say).toContain("They end in I, B, L, E.");
    expect(seg(881)[9].say).toContain("the ick ending");
  });

  it("話し手が わかる", () => {
    expect(seg(962)[7].say).toContain("Birimo says, The crust.");
    expect(seg(965)[6].say).toContain("Riko says, They're huge pieces of the crust.");
    expect(seg(852)[6].say).toContain("He says, I do!");
    expect(seg(984)[6].say).toContain("Grandma Tomo says, Yes.");
    expect(seg(988)[6].say).toContain("Then I ask, What will you check?");
  });

  it("ことばの 名まえ・文の とちゅうの ?・きれた 文", () => {
    each((say, w) => expect(say, w).not.toMatch(/(^|[.!?] )(For|And|To) is (tiny|short)|(^|[.!?] )So that tells|\? (asks|passes)\b|\b[OA]\w* reason is that\.(?!\.)|mean by\?|What do you mean by\?/));
    expect(seg(981)[8].say).toContain("To ask for a job, say, How can we help?");
    expect(seg(844)[8].say).toContain("One reason is that...");
  });

  it("字幕（subtitleEn）は say と おなじ（NOSUB の ほかは）", () => {
    for (const [n, i] of [[802, 8], [936, 9], [943, 9], [961, 11], [985, 6], [996, 8]] as const) {
      expect(seg(n)[i].subtitleEn, `L${n}`).toBe(seg(n)[i].say);
    }
    // 大文字の つよい ところは 字幕に のこす
    expect(seg(830)[9].subtitleEn).toContain("I WANT to SWIM in the SEA.");
  });
});
