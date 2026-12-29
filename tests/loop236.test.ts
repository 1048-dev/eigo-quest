/**
 * 改善ループ 236: ランダム 50 レッスン ＋ ループ 235 の のこりの なおし（ぜんぶ 黒板だけ・say の ことばは かえない・声は みじかく なる だけ）
 *  - 「Your turn」の マイクが 黒板の れいぶんを まつ（L1169「I learned that friends are important.」0.18 ほか）→ 黒板を ～ の わくに
 *  - わくの きれはし（L374「I after school.」・L829「I've since.」・L811／L991 の point）・キャラの 文 2 回・ほめた あとに こたえ → 黒板を へらす */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { pickConversationPartner } from "@/lib/conversation/engine";
import { buildTeacherTimeline } from "@/lib/teacher/timeline";
import { unknownSlideItems } from "@/lib/teacher/timing";
import { matchSpeechAny } from "@/lib/speech/speechMatch";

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
  [760, 17], [829, 17], [965, 17], [1024, 17], [1086, 17], [1100, 16], [1141, 16], [1169, 16], [1170, 16],
];
/** 声は 台本 どおり（黒板の 文を たさない） */
const plain: Array<[number, number]> = [
  [50, 16], [77, 17], [137, 19], [242, 19], [369, 7], [595, 7], [811, 8], [991, 8], [1058, 8],
];

describe("ループ 236: Your turn は じぶんの 文で マイクが とおる", () => {
  for (const [n, i] of ownAnswer) {
    it(`L${n} seg ${i}`, () => {
      const hit = find(n, i);
      expect(hit.length, `L${n}`).toBe(1);
      expect(hit[0].speakTarget, `L${n}`).toBeUndefined();
      expect(hit[0].say, `L${n}`).toBe(raw(n, i).say);
    });
  }
  it("L374 seg 17: 「I after school.」を 読まない・「What about you?」で とおる", () => {
    const hit = find(374, 17);
    expect(hit.length).toBe(1);
    expect(hit[0].say).toBe(raw(374, 17).say);
    expect(hit[0].say).not.toContain("I after school");
    expect(hit[0].speakTarget).toBe("What about you?");
    for (const said of ["I play soccer after school. What about you?", "I read books after school. What about you?"]) {
      expect(matchSpeechAny(hit[0].speakTarget!, hit[0].speakAlts, [said]).ok, said).toBe(true);
    }
  });
});

describe("ループ 236: なおした 文の おわりに 黒板の 文を たさない", () => {
  for (const [n, i] of plain) {
    it(`L${n} seg ${i}`, () => {
      expect(find(n, i).map((s) => s.say), `L${n} seg ${i}`).toEqual([raw(n, i).say]);
    });
  }
});

describe("ループ 236: 黒板の チェック", () => {
  const touched = [50, 77, 137, 242, 369, 374, 595, 760, 811, 829, 965, 991, 1024, 1058, 1086, 1100, 1141, 1169, 1170];
  it("なおした レッスンに しらない 黒板の 文が ない", () => {
    for (const n of touched) expect(unknownSlideItems(getLesson(n)!), `L${n}`).toEqual([]);
  });
});
