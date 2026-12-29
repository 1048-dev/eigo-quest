/**
 * 改善ループ 230: ランダム 50 レッスン ＋ ループ 229 の スキャンの のこりの なおし
 *  - 黒板に キャラの 文 ぜんぶ・先生は みじかく いう → 声が つぎの 人の あとに もう いちど 読む（ループ 227〜229 と おなじ 形）
 *  - 「Your turn」の マイクが 黒板の れいぶんを まつ → じぶんの 文が「もういちど」（黒板を ～ の わくに）
 *  - しつもんと こたえの くりかえし・L997 は ビリモが きく・L394 は 先生が いう */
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
  [91, [6]], [92, [6, 7]], [381, [6, 7]], [394, [7]], [421, [6, 7]], [425, [6]], [458, [6, 7]], [459, [6, 7]], [485, [6, 7]],
  [517, [7]], [522, [7]], [562, [6, 7]], [567, [7]], [598, [6]], [748, [6]], [844, [7]], [891, [7, 16]], [898, [15]],
  [945, [6]], [969, [8]], [997, [6]], [1032, [6]], [1034, [6, 7, 15]], [1046, [7, 16]], [1137, [6]], [1150, [6]],
  [1172, [6, 7, 15]], [1192, [6, 7, 8, 9]],
];

describe("ループ 230: なおした 文の おわりに 黒板の 文を たさない（おなじ 文を 2 回 読まない）", () => {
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

describe("ループ 230: Your turn は じぶんの 文で マイクが とおる（きまった めあて なし）", () => {
  const frames: Array<[number, number]> = [[119, 16], [811, 17], [817, 17], [898, 16], [945, 17], [1096, 17], [1137, 17]];
  for (const [n, i] of frames) {
    it(`L${n} seg ${i}`, () => {
      const items = raw(n, i).slide?.items ?? [];
      expect(items.some((t) => /～/.test(t)), `L${n}`).toBe(true);
      const s = timeline(n).find((x) => x.say.startsWith(raw(n, i).say.slice(0, 25)))!;
      expect(s.speakTarget, `L${n}`).toBeUndefined();
    });
  }
});

describe("ループ 230: そのほか", () => {
  it("なおした レッスンの 黒板に 先生の いわない 文が ない", () => {
    for (const [n] of fixed) expect(unknownSlideItems(getLesson(n)!), `L${n}`).toEqual([]);
    for (const n of [117, 119, 811, 817, 898, 938, 945, 1096, 1137]) expect(unknownSlideItems(getLesson(n)!), `L${n}`).toEqual([]);
  });
  it("L997 s6: 「What's the purpose of your visit?」は ビリモが きく", () => {
    expect(raw(997, 6).say).toMatch(/Birimo asks/);
  });
  it("L394 s7: 「Can I have a cup of tea?」は 先生が いう（ハルの あとに 読まない）", () => {
    const all = timeline(394).map((s) => s.say);
    const s7 = all.find((s) => s.startsWith(raw(394, 7).say.slice(0, 25)))!;
    expect(s7.endsWith("Can I have a cup of tea?") && /Oops/.test(s7.slice(-60))).toBe(false);
  });
});
