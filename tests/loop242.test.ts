/**
 * 改善ループ 242: ぜんぶの「Your turn」の マイクの めあてを しらべた（434 か所）。
 * 子どもが じぶんの こたえを いう ばんで、めあてが 先生の れいぶん だった 136 か所に ownAnswer: true（声は かわらない）
 *  - その ばんの マイクは きまった めあて なし（どんな こたえでも とおる）
 *  - say・黒板・字幕は かわらない（TTS の テキストが おなじ）
 *  - API の スキーマ（LessonSchema）を とおっても ownAnswer が のこる（クライアントで めあてが もどらない）
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { pickConversationPartner } from "@/lib/conversation/engine";
import { buildTeacherTimeline } from "@/lib/teacher/timeline";
import { LessonSchema } from "@/lib/api/contracts";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OWN_ANSWER } from "../scripts/loop242-content.mjs";

const timeline = (lesson: NonNullable<ReturnType<typeof getLesson>>) => {
  const partner = lesson.conversation ? pickConversationPartner(lesson.lessonNo, lesson.conversation) : undefined;
  return buildTeacherTimeline(lesson, { partner }).segments;
};

describe("ループ 242: じぶんの こたえの Your turn は きまった めあて なし", () => {
  it("136 か所", () => expect(OWN_ANSWER.length).toBe(136));
  for (const [n, i] of OWN_ANSWER as Array<[number, number]>) {
    it(`L${n} seg ${i}`, () => {
      const lesson = getLesson(n)!;
      const raw = lesson.teacher!.segments[i];
      expect(raw.ownAnswer).toBe(true);
      const hit = timeline(lesson).filter((s) => !s.focus && s.say.startsWith(raw.say.slice(0, 25)));
      expect(hit.length).toBeGreaterThan(0);
      for (const s of hit) expect(s.speakTarget, `L${n} ${s.say}`).toBeUndefined();
    });
  }
});

describe("ループ 242: ownAnswer は API の スキーマを とおる", () => {
  it("L105 seg 16", () => {
    const parsed = LessonSchema.parse(JSON.parse(JSON.stringify(getLesson(105))));
    expect(parsed.teacher?.segments[16].ownAnswer).toBe(true);
    const ok = timeline(parsed as never).filter((s) => s.say.startsWith(parsed.teacher!.segments[16].say.slice(0, 25)));
    for (const s of ok) expect(s.speakTarget).toBeUndefined();
  });
  it("ownAnswer の ない Your turn は いままでどおり めあて あり（L42 No, it can't.）", () => {
    const lesson = getLesson(42)!;
    const hit = timeline(lesson).filter((s) => s.speakTarget === "No, it can't.");
    expect(hit.length).toBeGreaterThan(0);
  });
});
