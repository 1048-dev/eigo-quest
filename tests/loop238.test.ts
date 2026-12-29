/**
 * 改善ループ 238: ランダム 50 レッスン ＋ ループ 237 の のこりの なおし（ほぼ 黒板だけ・say の ことばは かえない・声は みじかく なる だけ）
 *  - 「Your turn」の マイクが 黒板の れいぶんを まつ（L963・L1022・L1065・L1134・L1119・L761）→ 黒板を ～ の わくに
 *  - L42: 「shark.」だけで 正解 → めあては こたえ「No, it can't.」だけ・L1131: くりかえしの めあては といだけ
 *  - クイズの まえに こたえ（L78「Wow! It's green!」）・おなじ 文 2 回（L422・L552・L761 s6）・わくの きれはし（L595）→ 黒板を へらす */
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
  [761, 17], [963, 17], [1022, 17], [1065, 17], [1119, 18], [1134, 17],
];
/** 声は 台本 どおり（黒板の 文を たさない） */
const plain: Array<[number, number]> = [
  [78, 16], [78, 17], [422, 7], [552, 7], [595, 8], [761, 6], [1131, 14],
];

describe("ループ 238: Your turn は じぶんの 文で マイクが とおる", () => {
  for (const [n, i] of ownAnswer) {
    it(`L${n} seg ${i}`, () => {
      const hit = find(n, i);
      expect(hit.length, `L${n}`).toBe(1);
      expect(hit[0].speakTarget, `L${n}`).toBeUndefined();
      expect(hit[0].say, `L${n}`).toBe(raw(n, i).say);
    });
  }
  it("L42 seg 15: めあては こたえ だけ（shark. では とおらない）", () => {
    const hit = find(42, 15);
    expect(hit.length).toBe(1);
    expect(hit[0].speakTarget).toBe("No, it can't.");
    expect(hit[0].say).not.toMatch(/shark\.\s*No, it can't\.\s*$/);
  });
  it("L1131 seg 14: くりかえしの めあては といだけ", () => {
    expect(find(1131, 14)[0].speakTarget).toBe("Who do you look up to?");
  });
});

describe("ループ 238: なおした 文の おわりに 黒板の 文を たさない", () => {
  for (const [n, i] of plain) {
    it(`L${n} seg ${i}`, () => {
      expect(find(n, i).map((s) => s.say), `L${n} seg ${i}`).toEqual([raw(n, i).say]);
    });
  }
  it("L78 seg 16: クイズの まえに「Wow! It's green!」を 読まない", () => {
    expect(find(78, 16)[0].say).not.toMatch(/Wow! It's green!\s*$/);
  });
  it("L583 seg 19: 字幕は むかえる 人の ことば", () => {
    expect(raw(583, 19).subtitleJa).toContain("むかえる 人が いう");
  });
});

describe("ループ 238: 黒板の チェック", () => {
  const touched = [42, 78, 422, 552, 583, 595, 761, 963, 1022, 1065, 1119, 1131, 1134];
  it("なおした レッスンに しらない 黒板の 文が ない", () => {
    for (const n of touched) expect(unknownSlideItems(getLesson(n)!), `L${n}`).toEqual([]);
  });
});
