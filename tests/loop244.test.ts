/**
 * 改善ループ 244（声 0）:
 *  A. QA（ランダム 50 レッスン）の なおし — L802 s17 ownAnswer・L1142 s15 字幕に こたえも・L795「みっかかん」・L835「わたし」・L513「石です」・L97 字幕
 *  B. きまった めあての ない「いってみよう！」で マイクの メーターが こえを きいたら「いえたね！👏」
 */
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { pickConversationPartner } from "@/lib/conversation/engine";
import { buildTeacherTimeline } from "@/lib/teacher/timeline";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop244-content.mjs";

const lesson = (n: number) => getLesson(n)!;

describe("ループ 244 A: QA の なおし", () => {
  it("7 つ", () => expect(OPS.length).toBe(7));
  it("L802 s17 Be the teacher は きまった めあて なし", () => {
    const l = lesson(802);
    const raw = l.teacher!.segments[17];
    expect(raw.ownAnswer).toBe(true);
    const partner = l.conversation ? pickConversationPartner(802, l.conversation) : undefined;
    const hit = buildTeacherTimeline(l, { partner }).segments.filter((s) => !s.focus && s.say.startsWith(raw.say.slice(0, 25)));
    expect(hit.length).toBeGreaterThan(0);
    for (const s of hit) expect(s.speakTarget).toBeUndefined();
  });
  it("L1142 s15 字幕に とい と こたえ", () => {
    const s = lesson(1142).teacher!.segments[15].subtitleJa!;
    expect(s).toContain("もらえますか");
    expect(s).toContain("おかわり");
  });
  it("L795 みっかかん・L835 わたし・L513 です・L97 Birimo says なし", () => {
    expect(lesson(795).conversation!.lines[5].ja).toContain("みっかかん");
    expect(lesson(835).teacher!.segments[7].subtitleJa).toContain("わたし「あいいろも！」");
    expect(lesson(513).school!.expressions[1].ja).toContain("石です");
    expect(lesson(513).teacher!.segments[15].subtitleJa).toContain("いしです");
    expect(lesson(97).teacher!.segments[6].subtitleEn).not.toContain("Birimo says");
  });
});

describe("ループ 244 B: いえたね", () => {
  it("Countdown が マイクの こえで かわる", () => {
    const src = readFileSync("src/components/teacher/VirtualClassroom.tsx", "utf8");
    expect(src).toContain("いえたね！👏");
    expect(src).toMatch(/mic\.level < 0\.3/);
  });
});
