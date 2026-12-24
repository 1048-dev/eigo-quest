/**
 * 改善ループ 212（ElevenLabs の クレジットが 0 → 声が かわらない 日本語 だけ）:
 *  1. I partly agree = 「ちょっと／すこし（だけ） さんせい」→「いちぶは さんせい」（L849〜L1050・字幕・会話・ロールプレイ）
 *  2. ランダム 25 レッスン（L453 の 過去形・L1182 port・L1020 ボート・L402 はなす 人・L948 ウマ）
 *  3. あたらしい みかた: クイズ・カードの 日本語（L879 baker = パンやさん・〜 の もじ）
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getLesson, LESSONS } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop212-content.mjs";

type Op = [number, string, unknown, unknown];
const lesson = (n: number) => getLesson(n)!;

describe("ループ 212: ないよう", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない（まえの ループ 211・185 も）", () => {
    for (const f of ["loop212", "loop211", "loop185"])
      expect(execFileSync(process.execPath, [`scripts/${f}-content.mjs`, "--dry"], { encoding: "utf8" }), f).toMatch(/dry: 0 かえた/);
  });

  it("声に はいる ところ（say・subtitleEn・黒板・英語）は かえて いない", () => {
    expect((OPS as Op[]).length).toBeGreaterThan(60);
    for (const [n, path] of OPS as Op[]) {
      expect(path, `L${n}`).not.toMatch(/\.(say|subtitleEn|items|en)(\.|$)/);
      expect(path, `L${n}`).toMatch(/(subtitleJa|\.ja)$/);
    }
    for (const [, n, from, to] of RP_OPS as [number, number, string, string][]) {
      expect(to, `L${n}`).toContain("さんせい");
      expect(from.replace(/[^A-Za-z]/g, ""), `L${n} 英語は おなじ`).toBe(to.replace(/[^A-Za-z]/g, ""));
    }
  });

  it("I partly agree の 日本語が「ちょっと／すこし さんせい」で ない（L849 の だいめいは のこす）", () => {
    const bad: string[] = [];
    const walk = (n: number, o: unknown, path: string) => {
      if (typeof o === "string") {
        if (/(ちょっと|すこしだけ|すこし) さんせい/.test(o) && path !== "titleJa") bad.push(`L${n} ${path}`);
      } else if (o && typeof o === "object") for (const [k, v] of Object.entries(o)) walk(n, v, path ? `${path}.${k}` : k);
    };
    for (const l of LESSONS) if (JSON.stringify(l).includes("partly agree")) walk(l.lessonNo, l, "");
    expect(bad).toEqual([]);
    expect(JSON.stringify(lesson(1023))).toContain("いちぶは さんせい");
    for (const w of ["29", "35"]) expect(readFileSync(`scripts/roleplay/world-${w}.ts`, "utf8")).not.toMatch(/(ちょっと|すこしだけ|すこし) さんせい/);
  });

  it("1・2年（L1〜400）の かえた 日本語に 漢字が ない", () => {
    for (const [n, path] of OPS as Op[]) {
      if (n > 400) continue;
      let v: unknown = lesson(n);
      for (const k of path.split(".")) v = (v as Record<string, unknown>)[k];
      expect(v, `L${n} ${path}`).not.toMatch(/[\u4e00-\u9fff]/);
    }
  });

  it("L453 は 過去形・L879 は パンやさん・L948 は ウマ・〜 の もじ", () => {
    expect(lesson(453).teacher!.segments[6].subtitleJa).toContain("たたいたんだ");
    const baker = lesson(879).vocab.find((v) => v.en === "baker")!;
    expect(baker.ja).toBe("パンやさん");
    expect(lesson(948).teacher!.segments[20].subtitleJa).toContain("ラクダは ウマの 2ばい");
    expect(lesson(948).teacher!.segments[20].subtitleJa).not.toContain("馬");
    for (const n of [664, 790, 792, 800, 829, 869]) expect(JSON.stringify(lesson(n).vocab), `L${n}`).not.toContain("～");
  });
});
