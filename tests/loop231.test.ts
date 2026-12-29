/**
 * 改善ループ 231: ランダム 50 レッスン ＋ ループ 230 の のこり 13 の なおし（黒板だけ）
 *  - 黒板に キャラの 文 ぜんぶ・先生は みじかく いう → 声が つぎの 人の あとに もう いちど 読む（ループ 227〜230 と おなじ 形）
 *  - 「Your turn」の マイクが 黒板の れいぶんを まつ・わくの きれはしを 読む → 黒板を わくに */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { pickConversationPartner } from "@/lib/conversation/engine";
import { buildTeacherTimeline } from "@/lib/teacher/timeline";
import { unknownSlideItems } from "@/lib/teacher/timing";

const timeline = (n: number) => {
  const lesson = getLesson(n)!;
  const partner = lesson.conversation ? pickConversationPartner(lesson.lessonNo, lesson.conversation) : undefined;
  return buildTeacherTimeline(lesson, { partner }).segments;
};
const raw = (n: number, i: number) => getLesson(n)!.teacher!.segments[i];

const fixed: Array<[number, number[]]> = [
  [184, [7]], [205, [7]], [254, [6]], [326, [6]], [359, [7]], [414, [7]], [483, [6]], [490, [6, 7]], [492, [6, 7]],
  [594, [6, 7]], [597, [6, 7]], [606, [7]], [646, [7]], [658, [6, 7]], [675, [6]], [682, [7]], [718, [6]], [826, [7]],
  [1006, [6]], [1015, [7]], [1046, [8]], [1067, [6]], [1093, [9]], [1150, [7]], [1167, [6, 18]],
];
const frames: Array<[number, number]> = [
  [444, 17], [483, 16], [511, 16], [873, 17], [891, 17], [907, 17], [997, 16], [1006, 16], [1015, 16], [1093, 17], [1167, 16],
];

describe("ループ 231: なおした 文の おわりに 黒板の 文を たさない（おなじ 文を 2 回 読まない）", () => {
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
});

describe("ループ 231: Your turn は じぶんの 文で マイクが とおる（きまった めあて なし・きれはしを 読まない）", () => {
  for (const [n, i] of frames) {
    it(`L${n} seg ${i}`, () => {
      const say = raw(n, i).say;
      const s = timeline(n).find((x) => x.say.startsWith(say.slice(0, 25)))!;
      expect(s.speakTarget, `L${n}`).toBeUndefined();
      expect(s.say, `L${n}`).toBe(say);
    });
  }
  it("L848 s17: マイクは「Hmm, it's hard to decide.」だけ", () => {
    const say = raw(848, 17).say;
    const s = timeline(848).find((x) => x.say.startsWith(say.slice(0, 25)))!;
    expect(s.say).toBe(say);
  });
});

describe("ループ 231: 黒板の チェック", () => {
  it("なおした レッスンの 黒板に 先生の いわない 文が ない", () => {
    const all = new Set([...fixed.map(([n]) => n), ...frames.map(([n]) => n), 848]);
    for (const n of all) expect(unknownSlideItems(getLesson(n)!), `L${n}`).toEqual([]);
  });
});
