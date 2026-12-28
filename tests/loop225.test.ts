/**
 * 改善ループ 225: 声が ほんとうに 読む 文（listen-first が 文の おわりに たす 黒板の ことば・日本語の 句読点）
 *  - 発音記号（/dʒ/・/kw/・/jʊr/）を「d.」「kw.」「j r.」と 1 文字ずつ 読まない
 *  - わく（I like ～s.・It's used for ～ing.・～, please.）・日本語・（ ）の 説明を「I like s.」「6 10.」と 読まない
 *  - 英語と 英語の あいだの「。」「、」は 間として のこす（shop。Shop! → shop. Shop!）
 */
import { describe, expect, it } from "vitest";
import { LESSONS, getLesson } from "@/lib/curriculum";
import { pickConversationPartner } from "@/lib/conversation/engine";
import { isPhonemeNotation, isSpoken, isUnreadableItem } from "@/lib/teacher/listenFirst";
import { buildTeacherTimeline, speechUnits } from "@/lib/teacher/timeline";

const says = (n: number): string[] => {
  const lesson = getLesson(n)!;
  const partner = lesson.conversation ? pickConversationPartner(lesson.lessonNo, lesson.conversation) : undefined;
  return buildTeacherTimeline(lesson, { partner }).segments.map((s) => s.say);
};

describe("ループ 225: 発音記号は 読まない", () => {
  it("isSpoken は 発音記号を 読む ものに しない", () => {
    const seg = { kind: "phonics" as const, lang: "mix" as const, say: "jam, jet." };
    expect(isPhonemeNotation("/dʒ/")).toBe(true);
    expect(isSpoken(seg, "/dʒ/")).toBe(true);
    expect(isSpoken(seg, "he/she")).toBe(false);
  });
  it("L22・L26・L29 の 先生の 文が「d.」「ks.」「kw.」で おわらない", () => {
    expect(says(22).some((s) => /jet は「ジェットき」。 d\.$/.test(s))).toBe(false);
    expect(says(26).some((s) => / ks\.$/.test(s))).toBe(false);
    expect(says(29).some((s) => / kw\.$/.test(s))).toBe(false);
  });
});

describe("ループ 225: こわれた わくは 読まない", () => {
  it("isUnreadableItem", () => {
    expect(isUnreadableItem("I like ～s.")).toBe(true);
    expect(isUnreadableItem("～, please.")).toBe(true);
    expect(isUnreadableItem("Let's count. / かず 6〜10")).toBe(true);
    expect(isUnreadableItem("hands (of a clock)")).toBe(true);
    expect(isUnreadableItem("I like ～.")).toBe(false);
    expect(isUnreadableItem("Here you are.")).toBe(false);
  });
  it("ぜんぶの レッスンで「I like s.」「used for ing.」「, please.」を 読まない", () => {
    for (const lesson of LESSONS.slice(0, 450)) {
      for (const s of says(lesson.lessonNo)) {
        expect(s, `L${lesson.lessonNo}`).not.toMatch(/\bI like s\.|for ing\.|(?:^|\s), please\.|in \( \)/);
      }
    }
  });
  it("L9 の ゴールで「6 10.」を 読まない", () => {
    expect(says(9).some((s) => /\b6 10\./.test(s))).toBe(false);
  });
});

describe("ループ 225: 英語の あいだの 句読点", () => {
  it("shop。Shop! → 間が ある", () => {
    const en = speechUnits("ぜんぶ shop。Shop!", "mix").filter((u) => u.lang === "en").map((u) => u.text).join(" ");
    expect(en).toMatch(/shop[.,] ?Shop!/);
  });
  it("on、in、under → on, in, under", () => {
    const en = speechUnits("つかうのは on、in、under の みっつ。", "mix").filter((u) => u.lang === "en").map((u) => u.text).join(" ");
    expect(en).toMatch(/on, ?in, ?under/);
  });
});
