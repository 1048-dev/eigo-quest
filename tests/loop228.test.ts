/**
 * 改善ループ 228: ランダム 50 レッスンの なおし
 *  - 黒板に キャラの 文 ぜんぶ・先生は みじかく いう → 声が つぎの 人の あとに もう いちど 読む（ループ 227 と おなじ 形）
 *  - 「Your turn」の マイクが 黒板の 文を まつ → じぶんの 文が「もういちど」（黒板を ～ の わくに）
 *  - L1058 s14 こたえ だけ いう くりかえし・L1077 s11 フォニックスの じゅん・L1042 の まがった 引用符
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { pickConversationPartner } from "@/lib/conversation/engine";
import { buildTeacherTimeline } from "@/lib/teacher/timeline";

const timeline = (n: number) => {
  const lesson = getLesson(n)!;
  const partner = lesson.conversation ? pickConversationPartner(lesson.lessonNo, lesson.conversation) : undefined;
  return buildTeacherTimeline(lesson, { partner }).segments;
};
const raw = (n: number, i: number) => getLesson(n)!.teacher!.segments[i];

describe("ループ 228: なおした 文の おわりに 黒板の 文を たさない（おなじ 文を 2 回 読まない）", () => {
  const fixed: Array<[number, number[]]> = [
    [619, [7]], [637, [17]], [768, [7]], [863, [6, 7]], [901, [6, 7]], [1011, [6]], [1016, [6, 7]], [1042, [7, 8, 18]],
    [1051, [6]], [1058, [7, 14]], [1077, [6, 8]], [1098, [6, 8]], [1111, [6, 7]], [427, [17]], [55, [15]],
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
});

describe("ループ 228: Your turn は じぶんの 文で マイクが とおる（きまった めあて なし）", () => {
  const frames: Array<[number, number]> = [[55, 15], [194, 17], [415, 17], [427, 17], [498, 17], [637, 17]];
  for (const [n, i] of frames) {
    it(`L${n} seg ${i}`, () => {
      const items = raw(n, i).slide?.items ?? [];
      expect(items.length).toBeGreaterThan(0);
      for (const t of items) expect(t, `L${n}`).toMatch(/～/);
      const s = timeline(n).find((x) => x.say.startsWith(raw(n, i).say.slice(0, 25)))!;
      expect(s.speakTarget, `L${n}`).toBeUndefined();
    });
  }
  it("L786 s17 は こたえる 文（しつもんでは ない）を まつ", () => {
    const s = timeline(786).find((x) => x.say.startsWith(raw(786, 17).say.slice(0, 25)))!;
    expect(s.speakAlts).toEqual(["Once a week.", "Every day."]);
  });
});

describe("ループ 228: そのほか", () => {
  it("L1058 s14 は しつもんと こたえを 両方 いう", () => {
    expect(raw(1058, 14).say).toMatch(/^Where did you find that\? I found it/);
  });
  it("L1077 s11 は Your turn と おなじ じゅん", () => {
    expect(raw(1077, 11).slide?.items?.slice(0, 3)).toEqual(["evidence", "zoology", "200 meters"]);
  });
  it("L1042 の 黒板に まがった 引用符が ない", () => {
    expect(JSON.stringify(getLesson(1042)!.teacher)).not.toMatch(/[“”]/);
  });
});
