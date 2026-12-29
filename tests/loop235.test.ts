/**
 * 改善ループ 235: ランダム 50 レッスン ＋ ループ 234 の のこりの なおし（ぜんぶ 黒板／まがった 引用符だけ・say の ことばは かえない）
 *  - 「Your turn」の マイクが 黒板の れいぶんを まつ → 黒板を ～ の わくに（じぶんの 文で とおる）
 *  - わくの きれはし（「He fixes.」「How was?」「There's next to.」）・キャラの 文 2 回・ほめた あとに こたえ・クイズの こたえを 先に 読む → 黒板を へらす
 *  - L14 s15: 「That's OK.」と いえば とおる（まえは「Oops! I'm sorry. That's OK.」を まった） */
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
  [355, 17], [378, 17], [668, 17], [893, 17], [915, 17], [966, 17], [1037, 17], [1058, 15], [1138, 17], [1140, 17], [1166, 17],
];
/** 声は 台本 どおり（黒板の 文を たさない） */
const plain: Array<[number, number]> = [
  [149, 18], [173, 18], [173, 19], [269, 19], [332, 6], [333, 7], [354, 8], [436, 8], [507, 8], [523, 19], [549, 19], [567, 8],
  [652, 7], [757, 17], [791, 8], [872, 8], [1010, 16], [1031, 8], [1037, 15], [1037, 16], [1185, 17], [1185, 19], [1191, 15],
];
const CURLY = /[\u2018\u2019\u201c\u201d]/;

describe("ループ 235: Your turn は じぶんの 文で マイクが とおる", () => {
  for (const [n, i] of ownAnswer) {
    it(`L${n} seg ${i}`, () => {
      const hit = find(n, i);
      expect(hit.length, `L${n}`).toBe(1);
      expect(hit[0].speakTarget, `L${n}`).toBeUndefined();
      expect(hit[0].say, `L${n}`).toBe(raw(n, i).say);
    });
  }
  it("L14 seg 15: 「That's OK.」で とおる", () => {
    const hit = find(14, 15)[0];
    expect(hit.speakTarget).toBe("That's OK.");
    expect(matchSpeechAny(hit.speakTarget!, hit.speakAlts, ["That's OK."]).ok).toBe(true);
  });
});

describe("ループ 235: なおした 文の おわりに 黒板の 文を たさない", () => {
  for (const [n, i] of plain) {
    it(`L${n} seg ${i}`, () => {
      expect(find(n, i).map((s) => s.say), `L${n} seg ${i}`).toEqual([raw(n, i).say]);
    });
  }
  it("L652 seg 7: 黒板の「He asked Lulu in the snow.」「Right!」を たさない", () => {
    expect(find(652, 7)[0].say).not.toContain("He asked Lulu");
    expect(find(652, 7)[0].say).not.toContain("Right!");
  });
});

describe("ループ 235: 黒板の チェック・まがった 引用符", () => {
  const touched = [14, 149, 173, 269, 332, 333, 354, 355, 378, 436, 507, 523, 549, 567, 652, 668, 757, 770, 791, 872, 893, 915, 966, 1010, 1031, 1037, 1049, 1058, 1138, 1140, 1166, 1185, 1191];
  it("なおした レッスンに しらない 黒板の 文が ない", () => {
    for (const n of touched) expect(unknownSlideItems(getLesson(n)!), `L${n}`).toEqual([]);
  });
  it("L770／L1010／L1049／L1191 と L1005／L1013 の ロールプレイに まがった 引用符が ない", () => {
    // 英語の 文だけ（日本語の メモの なかの “ ” は よい）
    const strings = (v: unknown): string[] =>
      typeof v === "string" ? [v] : Array.isArray(v) ? v.flatMap(strings) : v && typeof v === "object" ? Object.values(v).flatMap(strings) : [];
    for (const n of [770, 1010, 1049, 1191, 1005, 1013])
      expect(strings(getLesson(n)).filter((s) => !/[\u3040-\u30ff\u4e00-\u9fff]/.test(s) && CURLY.test(s)), `L${n}`).toEqual([]);
  });
});
