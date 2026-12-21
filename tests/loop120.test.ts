/** 改善ループ 120: エマ先生の うごきを はじめて ブラウザで 見て なおした もの（scripts/loop120-emma.ts） */
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { emmaPrevPose } from "@/components/teacher/EmmaAnimated";
import { phonicsWordClass } from "@/lib/curriculum/phonicsButtons";

const read = (p: string) => readFileSync(p, "utf8");

describe("改善ループ 120", () => {
  it("ポーズが つづけて かわっても、よめて いる 絵を のこす（エマ先生が きえない）", () => {
    const loaded = new Set(["wave"]);
    // wave（よめた）→ happy（まだ）→ open_hands: のこすのは wave
    expect(emmaPrevPose({ cur: "wave", prev: "idle" }, "happy", loaded)).toBe("wave");
    expect(emmaPrevPose({ cur: "happy", prev: "wave" }, "open_hands", loaded)).toBe("wave");
    // おなじ ポーズの まま なら そのまま
    expect(emmaPrevPose({ cur: "happy", prev: "wave" }, "happy", loaded)).toBe("wave");
    // さいしょ（まえが ない）
    expect(emmaPrevPose({ cur: "idle" }, "wave", new Set())).toBe("idle");
  });

  it("フォニックスの ことば: m・w が ある 4 もじは 1 だん 小さい（320px で「mot / h」に ならない）", () => {
    expect(phonicsWordClass("moth")).toContain("text-2xl");
    expect(phonicsWordClass("with")).toContain("text-2xl");
    expect(phonicsWordClass("thin")).toContain("text-3xl");
  });

  it("❌ の せつめいと「わかった」を 見える ところまで うごかす・つぎの 問題は はじめから", () => {
    const steps = read("src/components/lesson/LessonSteps.tsx");
    expect(steps.match(/useShowWhen<HTMLButtonElement>\(!!flash && !flash\.ok\)/g)).toHaveLength(2);
    expect(steps.match(/ref=\{goOnBtn\}/g)).toHaveLength(2);
    expect(steps).toMatch(/useBackToTop<HTMLDivElement>\(i\)/);
    expect(steps).toMatch(/useBackToTop<HTMLDivElement>\(qi\)/);
  });

  it("口の カード: 1 コマめは いつも 下に ある（入れかわりで うしろが すけない）", () => {
    expect(read("src/app/globals.css")).not.toMatch(/@keyframes mouthcard-from/);
  });
});
