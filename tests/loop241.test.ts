/**
 * 改善ループ 241: ランダム 50 レッスンの なおし（黒板と 字幕だけ・say の ことばは かえない・声は みじかく なる だけ）
 *  - 「Your turn」の マイクが 黒板の れいぶんを まつ（L669・L806・L850・L1177）→ 黒板を ～ の わくに（きまった めあて なし）
 *  - L768 先生の れい「This is MY pencil.」で とおる・L1078／L1093 先生が 言った じゅんに 黒板を ならべる
 *  - L994 クイズの さいごに まちがいの ゲート（41C）を 読まない・L593 字幕は「らいねん、たいこを」 */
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

const ownAnswer: Array<[number, number]> = [[669, 17], [806, 17], [850, 17], [1177, 17]];

describe("ループ 241: Your turn は じぶんの 文で マイクが とおる", () => {
  for (const [n, i] of ownAnswer) {
    it(`L${n} seg ${i}`, () => {
      const hit = find(n, i);
      expect(hit.length, `L${n}`).toBe(1);
      expect(hit[0].speakTarget, `L${n}`).toBeUndefined();
      expect(hit[0].say, `L${n}`).toBe(raw(n, i).say);
    });
  }
});

const pass: Array<[number, number, string]> = [
  [768, 17, "This is MY pencil."],
  [1078, 11, "Presentation. Archaeologist. Thirteen meters."],
  [1093, 10, "Under the cup sat a frog!"],
];

describe("ループ 241: 先生の 言った とおりに 言えば マイクが とおる", () => {
  for (const [n, i, heard] of pass) {
    it(`L${n} seg ${i}: ${heard}`, () => {
      const hit = find(n, i);
      expect(hit.length, `L${n}`).toBe(1);
      const s = hit[0];
      if (!s.speakTarget) return;
      const r = matchSpeechAny(s.speakTarget, s.speakAlts, [heard]);
      expect(r.ok, `L${n} ${s.speakTarget} ${JSON.stringify(s.speakAlts)} ${JSON.stringify(r)}`).toBe(true);
    });
  }
});

describe("ループ 241: 黒板と 字幕の チェック", () => {
  it("L994 seg 17: クイズの さいごに まちがいの ゲートを 読まない", () => {
    const hit = find(994, 17);
    expect(hit.map((s) => s.say)).toEqual([raw(994, 17).say]);
    expect(hit[0].say.trim().endsWith("Think!")).toBe(true);
  });
  it("L593 seg 19: 字幕は レッスンの ことば（らいねん、たいこを）", () => {
    expect(raw(593, 19).subtitleJa).toContain("「らいねん、たいこを ならう つもりです。」");
    expect(raw(593, 18).subtitleJa).toContain("A「Next year, I'm going to learn the drums.」");
  });
  it("なおした レッスンに しらない 黒板の 文が ない", () => {
    for (const n of [593, 669, 768, 806, 850, 994, 1078, 1093, 1177]) expect(unknownSlideItems(getLesson(n)!), `L${n}`).toEqual([]);
  });
});
