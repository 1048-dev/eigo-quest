/**
 * 改善ループ 232: ランダム 50 レッスン ＋ ループ 231 の のこり 13 の なおし（ほぼ 黒板だけ・L220 は say も）
 *  - 黒板に キャラの 文 ぜんぶ・先生は みじかく いう → 声が つぎの 人の あとに もう いちど 読む（ループ 227〜231 と おなじ 形）
 *  - 「Your turn」の マイクが 黒板の れいぶんを まつ・わくの きれはし（「She's wearing.」「In picture B,.」）を 読む → 黒板を わくに
 *  - しつもんと こたえを 2 回 → 黒板は いう 半分 だけ・マイクも それ */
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
const find = (n: number, i: number) => {
  const say = raw(n, i).say;
  return timeline(n).filter((x) => x.say.startsWith(say.slice(0, 25)));
};

const fixed: Array<[number, number[]]> = [
  [220, [8]], [297, [7]], [390, [8]], [430, [7]], [496, [8]], [533, [7, 8]], [571, [8]], [675, [7]], [690, [18]],
  [718, [7]], [826, [6]], [853, [7]], [900, [6]], [907, [6]], [946, [7]], [1015, [6]], [1045, [6]], [1067, [7]],
  [1090, [6]], [1165, [6]], [1167, [7]],
];
const frames: Array<[number, number]> = [
  [139, 17], [220, 17], [224, 17], [447, 17], [496, 17], [533, 17], [678, 17], [742, 17], [746, 17], [820, 17],
  [900, 17], [1023, 17], [1040, 17], [1179, 17],
];
const targets: Array<[number, number, string]> = [
  [407, 17, "No, thank you. Yes, please."],
  [1040, 16, "I see your point, but not everyone has a phone."],
  [1071, 15, "That's because sunlight only reaches about 200 meters."],
  [1071, 16, "Does that answer your question?"],
  [1073, 16, "How big are its eyes?"],
  [1073, 17, "Which are bigger, males or females?"],
];

describe("ループ 232: なおした 文の おわりに 黒板の 文を たさない（おなじ 文を 2 回 読まない）", () => {
  for (const [n, idx] of fixed) {
    it(`L${n} seg ${idx.join("・")}`, () => {
      for (const i of idx) expect(find(n, i).map((s) => s.say), `L${n} seg ${i}`).toEqual([raw(n, i).say]);
    });
  }
});

describe("ループ 232: Your turn は じぶんの 文で マイクが とおる（きまった めあて なし・きれはしを 読まない）", () => {
  for (const [n, i] of frames) {
    it(`L${n} seg ${i}`, () => {
      const hit = find(n, i);
      expect(hit.length, `L${n}`).toBe(1);
      expect(hit[0].speakTarget, `L${n}`).toBeUndefined();
      expect(hit[0].say, `L${n}`).toBe(raw(n, i).say);
    });
  }
});

describe("ループ 232: しつもんと こたえは 1 回・マイクは いった 文", () => {
  for (const [n, i, t] of targets) {
    it(`L${n} seg ${i}`, () => {
      const hit = find(n, i);
      expect(hit.length).toBe(1);
      expect(hit[0].say).toBe(raw(n, i).say);
      expect(hit[0].speakTarget).toBe(t);
    });
  }
});

describe("ループ 232: 黒板の チェック", () => {
  it("L220: こわれた わく「I'd like, please.」を いわない", () => {
    for (const i of [8, 17]) expect(raw(220, i).say).not.toContain("I'd like, please.");
  });
  it("なおした レッスンの 黒板に 先生の いわない 文が ない", () => {
    const all = new Set([...fixed.map(([n]) => n), ...frames.map(([n]) => n), ...targets.map(([n]) => n)]);
    for (const n of all) expect(unknownSlideItems(getLesson(n)!), `L${n}`).toEqual([]);
  });
});
