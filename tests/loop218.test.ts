/**
 * 改善ループ 218（ElevenLabs の クレジットが ほぼ 0 → 声が かわらない なおし だけ）:
 *  1. あたらしい みかた: 「Nぶん」（文の かず）が「N分」に よめる（L365〜L597 → Nつの ぶん）・だいめい（L1008・L419）
 *  2. ランダム 25 レッスン: 字幕の 同じ 文の くりかえし（L270・L318・L325・L350）・L97 s6
 *  3. あたらしい みかた: ちからだめし（ステージ1 の 1語の こたえが 0点・絵の 文の 主語・ステージ4 の 語数・（3もじ））
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { hasClause, scoreSpeakingRule } from "@/lib/yearly/scoring";
import type { SpeakingPrompt } from "@/lib/yearly/types";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, FILE_OPS } from "../scripts/loop218-content.mjs";

type Op = [number, string, unknown, unknown];
const json = (f: string) => JSON.parse(readFileSync(f, "utf8"));
const stage = (n: number) => json(`content/yearly/stage-${n}.json`) as { speaking: { prompts: SpeakingPrompt[] }; writing: { maxWords?: number; promptJa: string } };
const allJa = (n: number) => JSON.stringify(getLesson(n));

describe("ループ 218: ないよう", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない", () => {
    expect(execFileSync(process.execPath, ["scripts/loop218-content.mjs", "--dry"], { encoding: "utf8" })).toMatch(/dry: 0 かえた/);
  });

  it("声に はいる ところ（say・subtitleEn・黒板・英語）は かえて いない", () => {
    expect((OPS as Op[]).length).toBe(41);
    for (const [n, path] of OPS as Op[]) expect(path, `L${n}`).not.toMatch(/\.(say|subtitleEn|items|en)(\.|$)/);
    expect((FILE_OPS as unknown[]).length).toBe(10);
    for (const [f] of FILE_OPS as [string][]) expect(f).toMatch(/^content\/yearly\/stage-\d\.json$/);
  });

  it("文の かずの「Nぶん」が のこって いない（N分に よめる）", () => {
    for (const n of [365, 370, 375, 387, 388, 390, 460, 597]) expect(allJa(n), `L${n}`).not.toMatch(/[0-9〜]ぶん(で|を|が|の|。|！| い|（)/);
    expect(getLesson(597)!.titleJa).toBe("5つの ぶんの スピーチ");
  });

  it("字幕で おなじ 文を 2かい いわない", () => {
    const seg = (n: number, i: number) => (getLesson(n)! as unknown as { teacher: { segments: { subtitleJa?: string }[] } }).teacher.segments[i].subtitleJa ?? "";
    expect(seg(318, 0).split("ぶかつ ガイドを よもう").length).toBe(2);
    expect(seg(350, 0).split("1ねんを ふりかえろう").length).toBe(2);
    expect(seg(97, 6)).toContain("ハート");
  });
});

describe("ループ 218: ちからだめし", () => {
  const s1 = stage(1).speaking.prompts;
  it("ステージ1: 1語の ただしい こたえ（Pizza. など）は 0点に ならない・ぜんぶ いえたら 4点", () => {
    const food = s1.find((p) => p.keywords.includes("pizza"))!;
    expect(scoreSpeakingRule(food, "Pizza.").score).toBeGreaterThanOrEqual(1);
    expect(scoreSpeakingRule(food, "I like pizza very much.").score).toBe(4);
    const can = s1.find((p) => p.keywords.includes("swim"))!;
    expect(scoreSpeakingRule(can, "Swim.").score).toBeGreaterThanOrEqual(1);
  });

  it("絵の もんだい: A boy is ～. は 文として かぞえる・ヒントは 絵の 文", () => {
    expect(hasClause("A boy is playing soccer.")).toBe(true);
    expect(hasClause("Students are cleaning.")).toBe(true);
    expect(hasClause("pizza")).toBe(false);
    const pic = stage(3).speaking.prompts.find((p) => p.kind === "picture")!;
    expect(scoreSpeakingRule(pic, "fishing reading book lake tree big nice happy sunny day blue sky water green").commentJa).toContain("A boy is");
  });

  it("ステージ4 の 語数の めやすが 問題文と おなじ（50〜60）・ステージ1 の（3もじ）は ない", () => {
    expect(stage(4).writing.promptJa).toContain("50〜60");
    expect(stage(4).writing.maxWords).toBe(60);
    expect(readFileSync("content/yearly/stage-1.json", "utf8")).not.toContain("3もじ");
  });

  it("オフラインでも かなモード（1・2年）は ステージ1", () => {
    expect(readFileSync("src/lib/yearly/client.ts", "utf8")).toContain("stage: opts.kana ? 1 : testStageFor(reachedLesson)");
    expect(readFileSync("src/app/yearly/page.tsx", "utf8")).toContain("loadYearlyState({ kana })");
  });
});
