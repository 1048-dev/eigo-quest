/**
 * 改善ループ 217（ElevenLabs の クレジットが ほぼ 0 → 声が かわらない 日本語 だけ）:
 *  1. あたらしい みかた: 小3〜6 の 読みかえ（jaForGrade）で まちがって よめる ことば（大洋 → たいよう・自信 → じしん・表 → ひょう ほか）
 *  2. ループ 216 の のこり（L の したの ばしょ = はぐき: L1178 TPR・L1200 s9・w26/w40 フォニックスの 解説）
 *  3. あたらしい みかた: としょかん（ものがたり・チャンツ）の 日本語（てるてるぼうず・じまん・どくしょ コーナー・1しゅうかん ほか 27）
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { jaForGrade } from "@/lib/kana/readings";
import readings from "@/lib/kana/readings.json";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, FILE_OPS } from "../scripts/loop217-content.mjs";

type Op = [number, string, unknown, unknown];
const lesson = (n: number) => getLesson(n)! as unknown as { vocab: { ja: string }[]; tpr: { action?: string }[]; teacher: { segments: { subtitleJa?: string }[] } };
const src = (f: string) => readFileSync(f, "utf8");
const g3 = (s: string) => jaForGrade(s, 2, readings as never);

describe("ループ 217: ないよう", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない", () => {
    expect(execFileSync(process.execPath, ["scripts/loop217-content.mjs", "--dry"], { encoding: "utf8" })).toMatch(/dry: 0 かえた/);
  });

  it("声に はいる ところ（say・subtitleEn・黒板・英語）は かえて いない", () => {
    expect((OPS as Op[]).length).toBe(8);
    for (const [n, path] of OPS as Op[]) expect(path, `L${n}`).not.toMatch(/\.(say|subtitleEn|items|en)(\.|$)/);
    expect((FILE_OPS as unknown[]).length).toBe(27);
    for (const [f] of FILE_OPS as [string][]) expect(f).toMatch(/^content\/library\/(stories-\d|chants)\.json$/);
  });

  it("小3 の 読みかえで べつの ことばに ならない", () => {
    expect(g3(lesson(1190).vocab[2].ja)).not.toContain("たいよう");
    expect(g3(lesson(1119).vocab[2].ja)).toContain("しんじる");
    expect(g3(lesson(1104).vocab[3].ja)).toContain("バージョン");
    expect(g3(lesson(1108).teacher.segments[2].subtitleJa ?? "")).toContain("おもて");
    expect(g3(lesson(1108).teacher.segments[2].subtitleJa ?? "")).not.toContain("ひょうに");
  });

  it("L の したの ばしょは はぐき（ループ 216 の のこり）", () => {
    expect(lesson(1178).tpr[2].action).toContain("はぐき");
    expect(lesson(1200).teacher.segments[9].subtitleJa).toContain("はぐき");
    expect(src("src/lib/curriculum/w26Phonics.ts")).not.toContain("うえの はの うらに つける");
    expect(src("src/lib/curriculum/w40Phonics.ts")).not.toContain("上の 歯の うらに つける");
  });

  it("としょかんの 日本語", () => {
    const lib = [1, 2, 3, 4, 5].map((n) => src(`content/library/stories-${n}.json`)).join("\n");
    expect(lib).toContain("てるてるぼうず");
    expect(lib).not.toContain("よむ コーナー");
    expect(lib).not.toContain("ほこりに おもう");
    expect(src("content/library/chants.json")).not.toContain("なのか、やったー");
  });
});
