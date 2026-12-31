/**
 * 改善ループ 257（声 0・字幕だけ）
 *  - 先生の 声の さいごに 黒板の 文を よむ 区切り（「Q ― A」黒板つき）で、その 文の 日本語が 字幕に ない → subtitleJa に たした
 *    L1138 s6・s7（ランダム 14）＋ スキャン（.tmp/qa257/dash.mts）で 7 こ（L924・L1061・L1070・L1095・L1126・L1130・L1139）
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { buildTeacherTimeline } from "@/lib/teacher/timeline";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop257-content.mjs";

const seg = (n: number, i: number) => (getLesson(n) as any).teacher.segments[i];

describe("ループ 257", () => {
  it("L1138 s6: 声の さいごの ハルの 文が 字幕にも ある", () => {
    const say = buildTeacherTimeline(getLesson(1138)! as never).segments.map((s) => s.say).find((s) => s.startsWith("Haru tells the baker"))!;
    expect(say).toContain("one kind word to the baker");
    expect(seg(1138, 6).subtitleJa).toContain("パン屋さんへの ひとことから");
  });
  it("L1138 s7・L1095 s8・L1139 s6 の 字幕", () => {
    expect(seg(1138, 7).subtitleJa).toContain("さそってる みたい");
    expect(seg(1095, 8).subtitleJa).toContain("3 まいめの 金の ページ");
    expect(seg(1139, 6).subtitleJa).toContain("きりが はれて");
  });
  it("声は かわらない（subtitleJa だけ）・OPS は 9", () => {
    expect((OPS as [number, string][]).every(([, p]) => p.endsWith(".subtitleJa"))).toBe(true);
    expect((OPS as unknown[]).length).toBe(9);
  });
});
