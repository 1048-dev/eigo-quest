/**
 * 改善ループ 226: 数を 2 回 読まない
 *  - 先生が「twenty degrees」と いった あとに、黒板の「20 degrees」を 文の おわりに もう いちど たさない
 *  - ちがう 数の 文（ことばが ちがう もの）は いままでどおり たす
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { pickConversationPartner } from "@/lib/conversation/engine";
import { isSpoken } from "@/lib/teacher/listenFirst";
import { buildTeacherTimeline } from "@/lib/teacher/timeline";

const says = (n: number): string[] => {
  const lesson = getLesson(n)!;
  const partner = lesson.conversation ? pickConversationPartner(lesson.lessonNo, lesson.conversation) : undefined;
  return buildTeacherTimeline(lesson, { partner }).segments.map((s) => s.say);
};

describe("ループ 226: 数の 書きかたの ちがいは おなじと みる", () => {
  it("isSpoken", () => {
    const seg = (say: string) => ({ kind: "repeat" as const, lang: "en" as const, say });
    expect(isSpoken(seg("The water is twenty degrees."), "The water is 20 degrees.")).toBe(true);
    expect(isSpoken(seg("Flight two oh five is now boarding at gate twenty-three B."), "Flight 205 is now boarding at gate 23B.")).toBe(true);
    expect(isSpoken(seg("My birthday is July third."), "My birthday is July 3rd.")).toBe(true);
    expect(isSpoken(seg("The water is twenty degrees."), "It's 15 centimeters long.")).toBe(false);
    expect(isSpoken(seg("I have two cats."), "I have 2 dogs.")).toBe(false);
  });
  it("L664 の 先生の 文が「twenty degrees」の あとに「20 degrees」を もう いちど 読まない", () => {
    const all = says(664);
    expect(all.some((s) => /twenty degrees/.test(s) && /20 degrees/.test(s))).toBe(false);
  });
  it("L991 は「two oh five」と おしえた あとに「Flight 205」を 読まない", () => {
    const all = [991, 992, 993, 994, 995].flatMap(says);
    expect(all.some((s) => /two oh five is now boarding/i.test(s) && /Flight 205 is now boarding/.test(s))).toBe(false);
    expect(all.some((s) => /two oh five is now boarding/i.test(s))).toBe(true);
  });
});

describe("ループ 226: ランダム 50 レッスンの なおし", () => {
  it("L164 は「Are you OK, Birimo?」を 2 回 読まない・L526 は We're here. を 2 回 読まない", () => {
    expect(says(164).some((s) => (s.match(/Are you OK, Birimo\?/g) ?? []).length > 1)).toBe(false);
    expect(says(526).some((s) => (s.match(/We're here\./g) ?? []).length > 1)).toBe(false);
  });
  it("L93 の Here! の ばんは「Where is the S?」を 黒板から たさない", () => {
    const l = getLesson(93)!;
    expect(l.teacher!.segments[16].slide?.items?.[0]).toBe("Here!");
  });
});
