/**
 * 改善ループ 243:
 *  A. じぶんの こたえを いう ばんで めあてが 先生の れいぶん だった 6 か所（L4 s17 1年 など）に ownAnswer: true（声は かわらない）
 *  B. phonics の きまりの なまえ「silent l」「silent h」は マイクの めあてに しない（L789 talk, palm, calf が again 0.50 だった）
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { pickConversationPartner } from "@/lib/conversation/engine";
import { buildTeacherTimeline } from "@/lib/teacher/timeline";
import { isSoundLabel } from "@/lib/teacher/listenFirst";
import { matchSpeechAny } from "@/lib/speech/speechMatch";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OWN_ANSWER } from "../scripts/loop243-content.mjs";

const timeline = (lesson: NonNullable<ReturnType<typeof getLesson>>) => {
  const partner = lesson.conversation ? pickConversationPartner(lesson.lessonNo, lesson.conversation) : undefined;
  return buildTeacherTimeline(lesson, { partner }).segments;
};

describe("ループ 243 A: じぶんの こたえの ばんは きまった めあて なし", () => {
  it("6 か所", () => expect(OWN_ANSWER.length).toBe(6));
  for (const [n, i, head] of OWN_ANSWER as Array<[number, number, string]>) {
    it(`L${n} seg ${i}`, () => {
      const lesson = getLesson(n)!;
      const raw = lesson.teacher!.segments[i];
      expect(raw.say.startsWith(head)).toBe(true);
      expect(raw.ownAnswer).toBe(true);
      const hit = timeline(lesson).filter((s) => !s.focus && s.say.startsWith(raw.say.slice(0, 25)));
      expect(hit.length).toBeGreaterThan(0);
      for (const s of hit) expect(s.speakTarget, `L${n} ${s.say}`).toBeUndefined();
    });
  }
});

describe("ループ 243 B: phonics の「silent ～」は めあてに しない", () => {
  it("isSoundLabel", () => {
    expect(isSoundLabel("silent l", [], "phonics")).toBe(true);
    expect(isSoundLabel("silent h", [], "phonics")).toBe(true);
    expect(isSoundLabel("long ago", [], "phonics")).toBe(false);
    expect(isSoundLabel("silent l", [], "repeat")).toBe(false);
  });
  it("L789 talk, palm, calf → いえた", () => {
    const lesson = getLesson(789)!;
    for (const i of [9, 10]) {
      const raw = lesson.teacher!.segments[i];
      const hit = timeline(lesson).filter((s) => !s.focus && s.speakTarget && s.say.startsWith(raw.say.slice(0, 25)));
      expect(hit.length).toBeGreaterThan(0);
      for (const s of hit) {
        expect(s.speakTarget).not.toMatch(/silent/i);
        expect(matchSpeechAny(s.speakTarget!, s.speakAlts, ["Talk. Palm. Honest. Calf."]).ok).toBe(true);
      }
    }
  });
});
