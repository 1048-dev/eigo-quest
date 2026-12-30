/**
 * 改善ループ 247（声 0）: ランダム 30 レッスン QA ＋ スキャン 2 つ の なおし
 *  - phonics の マイクの めあてに 語根（rupt ← erupt・port ← transport）が のこって「もういちど」→ isSoundLabel で のぞく
 *  - L391 まちの なまえ・L1091/L1095 字幕を マイクの めあてまで・L1179 tpr の ja
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { buildTeacherTimeline } from "@/lib/teacher/timeline";
import { isSoundLabel } from "@/lib/teacher/listenFirst";
import { matchSpeechAny } from "@/lib/speech/speechMatch";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop247-content.mjs";

const seg = (n: number, i: number) => getLesson(n)!.teacher!.segments[i];
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const timeline = (n: number) => buildTeacherTimeline(getLesson(n)! as never).segments as any[];

describe("ループ 247: 語根の しるしは マイクの めあてに しない", () => {
  it("rupt（erupt の 一部）・port（transport の 一部）は しるし、ことばの sport・port だけ は ちがう", () => {
    expect(isSoundLabel("rupt.", ["rupt.", "erupt", "interrupt"], "phonics")).toBe(true);
    expect(isSoundLabel("port.", ["port.", "transport", "import"], "phonics")).toBe(true);
    expect(isSoundLabel("port", ["port"], "phonics")).toBe(false);
    expect(isSoundLabel("rupt", ["erupt"], "repeat")).toBe(false);
  });
  it("L1044「Your turn! Transport. Erupt. Project.」→ 3 つの ことばを いえば いえた", () => {
    const hits = timeline(1044).filter((s) => s.kind === "phonics" && /Your turn! Transport\. Erupt\. Project\./.test(s.say ?? ""));
    expect(hits.length).toBeGreaterThan(0);
    for (const s of hits) {
      expect(s.speakTarget).not.toMatch(/\b(port|rupt)\./);
      expect(matchSpeechAny(s.speakTarget, undefined, ["transport erupt project"]).ok).toBe(true);
    }
  });
});

describe("ループ 247: 字幕・ja の なおし（声は かわらない）", () => {
  it("4 こ・もう はいって いる", () => {
    expect(OPS.length).toBe(4);
    for (const [n, path, , to] of OPS as [number, string, string | null, string][]) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let v: any = getLesson(n);
      for (const k of path.split(".")) v = v?.[k];
      expect(v, `L${n} ${path}`).toContain(to);
    }
  });
  it("L391 は あさひのみなとまち（1〜2年: 漢字 なし）", () => {
    expect(seg(391, 0).subtitleJa).toContain("あさひのみなとまちに さよならして");
    expect(seg(391, 0).subtitleJa).not.toMatch(/サンライズ|[\u4e00-\u9fff]/);
  });
  it("L1091/L1095 字幕に 黒板の 文の やく", () => {
    for (const n of [1091, 1095]) expect(seg(n, 9).subtitleJa).toContain("はこを あけると、なかには ちいさな ドラゴンが いた。");
  });
});
