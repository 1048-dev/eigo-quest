/**
 * 改善ループ 240: ランダム 50 レッスンの なおし（黒板と 字幕だけ・say の ことばは かえない・声は みじかく なる だけ）
 *  - 「Your turn」の マイクが 黒板の れいぶんを まつ（L846・L1164）→ 黒板を ～ の わくに（きまった めあて なし）
 *  - L758 めあては 先生が 言った 文・L1074 おなじ 数を 2 回 またない・L600 さいごに ハルの 文を 読まない・L1104 字幕は 風 */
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

const ownAnswer: Array<[number, number]> = [[846, 17], [1164, 17], [758, 17]]; // ループ 242: L758 も じぶんの アイデア（ownAnswer）
const target: Array<[number, number, string]> = [
  [1074, 9, "400 times."],
];

describe("ループ 240: Your turn は じぶんの 文で マイクが とおる", () => {
  for (const [n, i] of ownAnswer) {
    it(`L${n} seg ${i}`, () => {
      const hit = find(n, i);
      expect(hit.length, `L${n}`).toBe(1);
      expect(hit[0].speakTarget, `L${n}`).toBeUndefined();
      expect(hit[0].say, `L${n}`).toBe(raw(n, i).say);
    });
  }
});

describe("ループ 240: めあては みじかい 文 だけ・声は 台本 どおり", () => {
  for (const [n, i, t] of target) {
    it(`L${n} seg ${i}: ${t}`, () => {
      const hit = find(n, i);
      expect(hit.length, `L${n}`).toBe(1);
      expect(hit[0].speakTarget).toBe(t);
      expect(hit[0].say, `L${n}`).toBe(raw(n, i).say);
    });
  }
});

describe("ループ 240: 黒板と 字幕の チェック", () => {
  it("L600 seg 21: 先生は ハルの 文を 読まない", () => {
    const hit = find(600, 21);
    expect(hit.map((s) => s.say)).toEqual([raw(600, 21).say]);
    expect(hit[0].say).not.toContain("Thank you, Ms. Emma");
  });
  it("L1104 seg 19: 字幕は 風の ように（ほかの セグメントと おなじ）", () => {
    expect(raw(1104, 19).subtitleJa).toContain("風の ように");
  });
  it("なおした レッスンに しらない 黒板の 文が ない", () => {
    for (const n of [600, 758, 846, 1074, 1104, 1164]) expect(unknownSlideItems(getLesson(n)!), `L${n}`).toEqual([]);
  });
});
