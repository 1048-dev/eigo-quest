/**
 * 改善ループ 227: ランダム 50 レッスンの なおし
 *  - 黒板と 先生の 文が ちがい、声が おなじ 文を 2 回 読む（listen-first が 黒板の 文を おわりに たす）
 *  - クイズで こたえが ばれる（L127・L1127）
 *  - L499 ロールプレイの キコは どせいに いきたい（レッスンと おなじ）
 *  - マイクの めあてが「Repeat after me. …」に ならない（黒板の わくを 文に）
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { pickConversationPartner } from "@/lib/conversation/engine";
import { buildTeacherTimeline } from "@/lib/teacher/timeline";

const says = (n: number): string[] => {
  const lesson = getLesson(n)!;
  const partner = lesson.conversation ? pickConversationPartner(lesson.lessonNo, lesson.conversation) : undefined;
  return buildTeacherTimeline(lesson, { partner }).segments.map((s) => s.say);
};

describe("ループ 227: なおした 文の おわりに 黒板の 文を たさない（おなじ 文を 2 回 読まない）", () => {
  const fixed: Array<[number, number[]]> = [
    [127, [18]], [385, [6]], [624, [6, 8]], [628, [7, 8]], [637, [7]], [679, [7]], [815, [6]], [822, [6]], [857, [6]],
    [859, [6, 7]], [862, [6]], [1023, [6]], [1044, [7, 8]], [1050, [6, 7, 8, 16]], [1083, [6, 8, 13, 14]],
    [1102, [6, 7]], [1127, [6, 7, 17, 18]],
  ];
  for (const [n, idx] of fixed) {
    it(`L${n} seg ${idx.join("・")}`, () => {
      const all = says(n);
      for (const i of idx) {
        const raw = getLesson(n)!.teacher!.segments[i].say;
        const hit = all.filter((s) => s.startsWith(raw.slice(0, 25)));
        expect(hit).toEqual([raw]);
      }
    });
  }
  it("L385 は ビリモの「I'm a harbor kid again!」を おわりに たさない", () => {
    expect(says(385).some((s) => /How about you, Riko\?.*harbor kid again/.test(s))).toBe(false);
  });
});

describe("ループ 227: クイズで こたえが ばれない", () => {
  it("L127 の 2 つめの えらぶ ものに「Yes, let's!」が ない", () => {
    expect(getLesson(127)!.teacher!.segments[18].slide?.items?.[1]).toBe("You're it!");
  });
  it("L1127 は「Think!」の あとに こたえを 読まない", () => {
    expect(says(1127).some((s) => /Think!\s*break the ice/i.test(s))).toBe(false);
  });
});

describe("ループ 227: L499 の キコ", () => {
  it("ロールプレイで キコは どせいに いきたい（月の じょうだんは ビリモ）", () => {
    const rp = JSON.stringify(getLesson(499)!.conversation?.rolePlay);
    expect(rp).toContain("Saturn");
    expect(rp).not.toContain("come home for dinner");
  });
});

describe("ループ 227: マイクの めあての 黒板は 文", () => {
  const boards: Array<[number, string]> = [
    [269, "I'm good at drawing."],
    [273, "What do whales eat?"],
    [467, "First, he opened the box."],
    [585, "We're going to cook together."],
    [638, "The hero is Kai."],
  ];
  for (const [n, item] of boards) {
    it(`L${n} seg 14`, () => {
      expect(getLesson(n)!.teacher!.segments[14].slide?.items).toContain(item);
    });
  }
});
