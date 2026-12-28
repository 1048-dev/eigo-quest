/**
 * 改善ループ 229: ランダム 50 レッスンの なおし
 *  - 黒板に キャラの 文 ぜんぶ・先生は みじかく いう → 声が つぎの 人の あとに もう いちど 読む（ループ 227／228 と おなじ 形）
 *  - 「Your turn」の マイクが 黒板の れいぶんを まつ → じぶんの 文が「もういちど」（黒板を ～ の わくに）
 *  - 黒板の 数字は 先生が ことばで いえば よい（spokenInSegment） */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { pickConversationPartner } from "@/lib/conversation/engine";
import { buildTeacherTimeline } from "@/lib/teacher/timeline";
import { spokenInSegment, unknownSlideItems } from "@/lib/teacher/timing";

const timeline = (n: number) => {
  const lesson = getLesson(n)!;
  const partner = lesson.conversation ? pickConversationPartner(lesson.lessonNo, lesson.conversation) : undefined;
  return buildTeacherTimeline(lesson, { partner }).segments;
};
const raw = (n: number, i: number) => getLesson(n)!.teacher!.segments[i];

describe("ループ 229: なおした 文の おわりに 黒板の 文を たさない（おなじ 文を 2 回 読まない）", () => {
  const fixed: Array<[number, number[]]> = [
    [193, [6]], [199, [6]], [303, [6]], [457, [7]], [484, [6, 7]], [528, [7]], [531, [6, 7]], [534, [6, 7]], [535, [6, 7]],
    [566, [6, 7]], [580, [6]], [599, [7]], [600, [6]], [664, [7]], [701, [7, 15, 16]], [798, [6]], [803, [6]], [885, [7, 8]],
    [906, [7]], [916, [14, 15]], [958, [7]], [990, [6]], [1036, [15, 16]], [1052, [8]], [1076, [7, 16]], [1093, [6, 7]], [1183, [6, 7]],
  ];
  for (const [n, idx] of fixed) {
    it(`L${n} seg ${idx.join("・")}`, () => {
      const all = timeline(n).map((s) => s.say);
      for (const i of idx) {
        const say = raw(n, i).say;
        const hit = all.filter((s) => s.startsWith(say.slice(0, 25)));
        expect(hit, `L${n} seg ${i}`).toEqual([say]);
      }
    });
  }
  it("L1093 s10・L1076 s10 は 黒板に 先生の いわない 文が ない", () => {
    for (const n of [1076, 1093]) expect(unknownSlideItems(getLesson(n)!), `L${n}`).toEqual([]);
  });
});

describe("ループ 229: Your turn は じぶんの 文で マイクが とおる（きまった めあて なし）", () => {
  const frames: Array<[number, number]> = [[168, 17], [175, 17], [687, 18], [701, 17], [798, 17], [885, 18], [969, 17], [1036, 17], [1183, 18]];
  for (const [n, i] of frames) {
    it(`L${n} seg ${i}`, () => {
      const items = raw(n, i).slide?.items ?? [];
      expect(items.length).toBeGreaterThan(0);
      for (const t of items) expect(t, `L${n}`).toMatch(/～/);
      const s = timeline(n).find((x) => x.say.startsWith(raw(n, i).say.slice(0, 25)))!;
      expect(s.speakTarget, `L${n}`).toBeUndefined();
    });
  }
});

describe("ループ 229: そのほか", () => {
  it("黒板の 数字は 先生が ことばで いえば よい", () => {
    expect(spokenInSegment("First, the bridge was built in 1900.", "Repeat after me. First, the bridge was built in nineteen hundred.", "repeat")).toBe(true);
    expect(spokenInSegment("It increased from 100 to 900.", "Haru reads, It increased from one hundred to nine hundred.", "expressions")).toBe(true);
    expect(spokenInSegment("It increased from 100 to 900.", "Haru reads, It increased from one hundred to eight hundred.", "expressions")).toBe(false);
  });
  it("L1183 s7 の ハルは わけを 2 つ いう", () => {
    expect(raw(1183, 7).say).toMatch(/Haru/);
    expect(raw(1183, 7).subtitleJa).toBeTruthy();
  });
});
