/**
 * 改善ループ 263（声 0・字幕だけ）
 *  - L956 s17（Your turn）: 声の さいごに よむ 黒板の 文「Read the story of a girl who found water.」に 字幕が なかった → 字幕に たした
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop263-content.mjs";

type Op = [number, string, string, string];

describe("ループ 263", () => {
  it("L956 s17 の 字幕に 黒板の 文の やくが ある（say と 黒板は そのまま）", () => {
    const s = getLesson(956)!.teacher!.segments[17] as { say: string; subtitleJa?: string; slide?: { items?: string[] } };
    expect(s.subtitleJa).toContain("「それは そらを とべる ねこの おはなし。」");
    expect(s.subtitleJa).toContain("水を みつけた 女の子の おはなしを よんでね。");
    expect(s.say).toBe("Your turn! Make up a story. It's the story of a cat who could fly.");
    expect(s.slide?.items).toEqual(["Read the story of a girl who found water."]);
  });
  it("声は かわらない（subtitleJa だけ）・OPS は 1", () => {
    expect((OPS as Op[]).every(([, p]) => p.endsWith(".subtitleJa"))).toBe(true);
    expect((OPS as unknown[]).length).toBe(1);
  });
});
