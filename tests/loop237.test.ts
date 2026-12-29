/**
 * 改善ループ 237: ランダム 50 レッスン ＋ ループ 236 の のこりの なおし（ほぼ 黒板だけ・say の ことばは かえない・声は みじかく なる だけ）
 *  - 「Your turn」の マイクが 黒板の れいぶんを まつ（L879 0.37・L881 0.55）・こたえを 先に 読む（L489「I'll help you. Thanks!」）→ 黒板を ～ の わくに
 *  - わくの きれはし（L381・L468・L587・L867／L878／L879／L881／L1016 の point）・おなじ 文 2 回（L881 s14/s15・L836）・
 *    ほめた あとに こたえ（L113・L198・L202・L530）・クイズの まえに こたえ（L1128「get cold feet.」・L275）→ 黒板を へらす */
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

/** Your turn: じぶんの 文 → きまった めあて なし・声は 台本 どおり */
const ownAnswer: Array<[number, number]> = [
  [381, 17], [489, 17], [867, 16], [879, 17], [881, 18], [914, 17], [941, 17],
];
/** 声は 台本 どおり（黒板の 文を たさない） */
const plain: Array<[number, number]> = [
  [113, 18], [198, 19], [202, 19], [275, 6], [453, 7], [468, 8], [530, 19], [587, 8],
  [836, 16], [867, 8], [878, 8], [879, 8], [881, 8], [881, 14], [881, 15], [1016, 8], [1128, 15],
];

describe("ループ 237: Your turn は じぶんの 文で マイクが とおる", () => {
  for (const [n, i] of ownAnswer) {
    it(`L${n} seg ${i}`, () => {
      const hit = find(n, i);
      expect(hit.length, `L${n}`).toBe(1);
      expect(hit[0].speakTarget, `L${n}`).toBeUndefined();
      expect(hit[0].say, `L${n}`).toBe(raw(n, i).say);
    });
  }
});

describe("ループ 237: なおした 文の おわりに 黒板の 文を たさない", () => {
  for (const [n, i] of plain) {
    it(`L${n} seg ${i}`, () => {
      expect(find(n, i).map((s) => s.say), `L${n} seg ${i}`).toEqual([raw(n, i).say]);
    });
  }
  it("L1128 seg 15: クイズの まえに こたえ（get cold feet）を 読まない", () => {
    expect(find(1128, 15)[0].say).not.toMatch(/cold feet\.\s*$/);
  });
});

describe("ループ 237: 黒板の チェック", () => {
  const touched = [113, 198, 202, 246, 275, 381, 453, 468, 489, 530, 587, 836, 867, 878, 879, 881, 914, 941, 1016, 1128];
  it("なおした レッスンに しらない 黒板の 文が ない", () => {
    for (const n of touched) expect(unknownSlideItems(getLesson(n)!), `L${n}`).toEqual([]);
  });
});
