/**
 * 改善ループ 273（声 0・字幕 だけ）
 *  - 先生の 字幕（subtitleJa）で「」が かさなって いた 7 区切り → 中の「」を『』に
 *  - L521 の「その は は バナナと …」（は が 2つ ならんで よめない）→「その はの ながさは バナナと おなじくらい」
 */
import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

function nested(s: string): boolean {
  let d = 0;
  for (const ch of s) {
    if (ch === "「") { d++; if (d >= 2) return true; } else if (ch === "」") d--;
  }
  return false;
}

describe("ループ 273", () => {
  const dir = "content/curriculum/worlds";
  const worlds = readdirSync(dir).filter((f) => f.endsWith(".json")).map((f) => ({ f, j: JSON.parse(readFileSync(`${dir}/${f}`, "utf8")) }));

  it("先生の 字幕に「」の かさなりが ない", () => {
    const bad: string[] = [];
    for (const { f, j } of worlds) {
      j.lessons.forEach((l: { teacher?: { segments?: { subtitleJa?: string }[] } }, li: number) => {
        (l.teacher?.segments ?? []).forEach((s, si) => {
          if (s.subtitleJa && nested(s.subtitleJa)) bad.push(`${f} L${li} s${si}`);
        });
      });
    }
    expect(bad).toEqual([]);
  });

  it("L521 の は（歯）は よめる 形", () => {
    const t = readFileSync(`${dir}/world-18.json`, "utf8");
    expect(t).not.toContain("その は は");
    expect(t.split("その はの ながさは バナナと おなじくらい").length - 1).toBe(4); // ループ 304: s20 の「はは バナナくらい」も おなじ 形に
  });
});
