/**
 * 改善ループ 239: ランダム 50 レッスンの なおし（黒板だけ・say の ことばは かえない・声は みじかく なる だけ）
 *  - 「Your turn」の マイクが 黒板の れいぶんを まつ（L386・L366・L711・L1190）→ 黒板を ～ の わくに（きまった めあて なし）
 *  - くりかえしの めあてが とい＋こたえ（L1196 s16/s17・L1057・L1155）→ めあては とい だけ・L494「It's a secret!」・L1046 phonics
 *  - L596 クイズの 黒板が わく → ふたつの こたえ */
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

/** Your turn: じぶんの 文 → きまった めあて なし */
const ownAnswer: Array<[number, number]> = [[386, 16], [366, 17], [711, 17], [1190, 18], [494, 17]]; // ループ 242: L494 は ねがいを 言っても よい（ownAnswer）
/** めあては この 文 だけ */
const target: Array<[number, number, string]> = [
  [1196, 16, "Have you ever tried it?"],
  [1196, 17, "What happened next?"],
  [1057, 15, "Can I interview you for my research?"],
  [1155, 13, "Yes team, please begin."],
  [1046, 10, "I feed the dog."],
];

describe("ループ 239: Your turn は じぶんの 文で マイクが とおる", () => {
  for (const [n, i] of ownAnswer) {
    it(`L${n} seg ${i}`, () => {
      const hit = find(n, i);
      expect(hit.length, `L${n}`).toBe(1);
      expect(hit[0].speakTarget, `L${n}`).toBeUndefined();
      expect(hit[0].say, `L${n}`).toBe(raw(n, i).say);
    });
  }
});

describe("ループ 239: くりかえしの めあては みじかい 文 だけ", () => {
  for (const [n, i, t] of target) {
    it(`L${n} seg ${i}: ${t}`, () => {
      const hit = find(n, i);
      expect(hit.length, `L${n}`).toBe(1);
      expect(hit[0].speakTarget).toBe(t);
      expect(hit[0].say, `L${n}`).toBe(raw(n, i).say);
    });
  }
});

describe("ループ 239: 黒板の チェック", () => {
  it("L596 seg 18: クイズの 黒板は ふたつの こたえ・声は 台本 どおり", () => {
    expect(raw(596, 18).slide?.items).toEqual(["the bananas at the market", "the stars at the observatory"]);
    expect(find(596, 18).map((s) => s.say)).toEqual([raw(596, 18).say]);
  });
  it("なおした レッスンに しらない 黒板の 文が ない", () => {
    for (const n of [366, 386, 494, 596, 711, 1046, 1057, 1155, 1190, 1196]) expect(unknownSlideItems(getLesson(n)!), `L${n}`).toEqual([]);
  });
});
