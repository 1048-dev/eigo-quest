/**
 * 改善ループ 213（ElevenLabs の クレジットが 0 → 声が かわらない 日本語 だけ）:
 *  1. ていどの ことば: L849 だいめい「いちぶだけ さんせい」・Maybe someday = いつか きっと → かもね・L787 たいてい
 *  2. ランダム 25 レッスン（L620 ほんを よんでいた・L656 かぎが かかってる）
 *  3. あたらしい みかた: 保護者ページの「ならったこと」見出しが 物語の 場面 → ならう ことに（45 レッスン）・L870 グランドレビュー
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { parentTopicJa } from "@/lib/report/weeklyDigest";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, OPS_PARENT } from "../scripts/loop213-content.mjs";

type Op = [number, string, unknown, unknown];
const lesson = (n: number) => getLesson(n)!;

describe("ループ 213: ないよう", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない（まえの ループ 212 も）", () => {
    for (const f of ["loop213", "loop212"])
      expect(execFileSync(process.execPath, [`scripts/${f}-content.mjs`, "--dry"], { encoding: "utf8" }), f).toMatch(/dry: 0 かえた/);
  });

  it("声に はいる ところ（say・subtitleEn・黒板・英語）は かえて いない", () => {
    expect((OPS as Op[]).length).toBeGreaterThan(55);
    for (const [n, path] of OPS as Op[]) {
      expect(path, `L${n}`).not.toMatch(/\.(say|subtitleEn|items|en)(\.|$)/);
      expect(path, `L${n}`).toMatch(/(subtitleJa|\.ja|titleJa|school\.topic)$/);
    }
  });

  it("保護者の 見出しは 物語の 場面では なく ならう こと（みじかく・ぜんぶ ちがう）", () => {
    const seen = new Set<string>();
    for (const [n, , , to] of OPS_PARENT as Op[]) {
      if (typeof to !== "string" || !lesson(n).school?.topic) continue;
      const head = parentTopicJa(lesson(n));
      expect(head.length, `L${n}`).toBeLessThanOrEqual(20);
      expect(to.startsWith(head) || to.includes(`：${head}`), `L${n} ${head}`).toBe(true);
      expect(seen.has(head), `L${n} ${head}`).toBe(false);
      seen.add(head);
    }
    expect(seen.size).toBeGreaterThan(40);
    expect(parentTopicJa(lesson(1146))).toBe("農家の 立場で 考える");
  });

  it("ていどの ことば と ランダムの なおし", () => {
    expect(lesson(849).titleJa).toBe("いちぶだけ さんせい");
    expect(lesson(849).vocab[0].ja).not.toContain("すこし");
    for (const n of [696, 700, 710, 718]) expect(JSON.stringify(lesson(n).teacher), `L${n}`).not.toContain("いつか きっと");
    expect(lesson(787).teacher!.segments[20].subtitleJa).toContain("たいてい なんじに");
    expect(JSON.stringify(lesson(620))).not.toMatch(/ビリモは よんでいた/);
    expect(lesson(656).teacher!.segments[6].subtitleJa).toContain("かぎが かかってる");
    expect(readFileSync("scripts/roleplay/world-22.ts", "utf8")).toContain("もう 1つ かぎが かかってる");
    expect(lesson(870).titleJa).toBe("ワールド29 グランドレビュー");
    const titles = readFileSync("content/curriculum/titles.json", "utf8");
    expect(titles).not.toContain("ワールド29 グランドフィナーレ");
    expect(titles).not.toContain("ちょっとだけ さんせい");
  });
});
