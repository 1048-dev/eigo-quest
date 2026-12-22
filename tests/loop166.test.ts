/**
 * 改善ループ 166:
 *  1. L474 more best days → more great days（ロールプレイ）
 *  2. 「Tell about ～」→ Tell us about／Talk about（9 か所）
 *  3. L892・L634・L212 の ことばたらずの 先生の ことば
 *  4. L327・L131 の 場面の 文
 *  5. L1019・L1045「Yes, I mind.」→「Yes, I would.」
 *  6. L689「ねむる たねが めを さますと よそう」
 *  7〜10. こたえ／ポイント／Say it／おとの 黒板（L689・L270・L1045・L740・L1189・L737）
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { unknownSlideItems } from "@/lib/teacher/timing";

const lesson = (n: number) => getLesson(n)!;
const seg = (n: number, i: number) => lesson(n).teacher!.segments[i];
const text = (n: number) => JSON.stringify(lesson(n));
const allWorlds = () =>
  Array.from({ length: 40 }, (_, i) => readFileSync(`content/curriculum/worlds/world-${String(i + 1).padStart(2, "0")}.json`, "utf8")).join("\n");

describe("ループ 166", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない（ループ 165 も）", () => {
    for (const f of ["scripts/loop165-content.mjs", "scripts/loop166-content.mjs"]) {
      expect(execFileSync(process.execPath, [f, "--dry"], { encoding: "utf8" }), f).toContain("dry: 0 かえた");
    }
  });

  it("英語の ぶんぽう（more best・Tell about・Yes, I mind）が のこって いない", () => {
    const all = allWorlds();
    expect(all).not.toMatch(/more best/i);
    expect(all).not.toMatch(/\b[Tt]ell about (your|the|what|something)\b/);
    expect(all).not.toContain("Yes, I mind");
    expect(readFileSync("scripts/roleplay/world-16.ts", "utf8")).not.toContain("more best days");
    expect(lesson(474).conversation!.rolePlay!.closing.en).toBe("Let's make more great days together!");
    expect(seg(1045, 18).slide!.items).toEqual(["Yes, I would.", "Not at all!"]);
    expect(seg(1019, 18).slide!.items).toEqual(["Not at all.", "Yes, I would."]);
  });

  it("先生の ことば・場面の 文", () => {
    expect(seg(892, 9).say).toContain("More fast, friendly English!");
    expect(seg(634, 9).say).toContain("Three endings for people.");
    expect(seg(212, 9).say).toContain("More long oo words.");
    expect(lesson(327).conversation!.scene).toMatch(/^The friends' dream quiz show/);
    expect(lesson(131).conversation!.scene).toBe("The seven rooms of the week in the Tower of Time");
    for (const [n, i] of [[892, 9], [634, 9], [1189, 20]] as const) expect(seg(n, i).subtitleEn, `L${n}`).toBe(seg(n, i).say);
  });

  it("L689: たねが めを さますと よそうする（たねが よそうする のでは ない）", () => {
    expect(text(689)).not.toContain("ねむる たねは めを さますと");
    expect(readFileSync("scripts/roleplay/world-23.ts", "utf8")).not.toContain("ねむる たねは めを さますと");
  });

  it("黒板（こたえ・ポイント・Say it・おと）", () => {
    expect(seg(689, 19).slide!.items).toEqual(["Paper is made from trees."]);
    expect(seg(270, 8).slide!.items[0]).toMatch(/^I usually/);
    expect(seg(1045, 15).slide!.items).toEqual(["Not at all!"]);
    expect(seg(1045, 19).slide!.items).toEqual(["Not at all!"]);
    expect(seg(740, 19).slide!.items).toEqual(["No, I'm not!"]);
    expect(seg(1189, 20).slide!.items).toEqual(["If something is difficult, take a breath and keep going."]);
    expect(seg(737, 10).slide!.items).toEqual(["begin", "finish", "quick", "simple"]);
    for (const n of [131, 212, 270, 327, 474, 625, 634, 638, 665, 689, 716, 724, 737, 740, 838, 892, 1018, 1019, 1045, 1189]) {
      expect(unknownSlideItems(lesson(n)), `L${n}`).toEqual([]);
    }
  });
});
