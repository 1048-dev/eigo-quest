/**
 * 改善ループ 214（ElevenLabs の クレジットが 0 → 声が かわらない 日本語 だけ）:
 *  1. あたらしい みかた: クイズの 字幕が こたえを 先に いう（ききとり L413・969・992・994／いみ L698・699・749・769）
 *  2. ランダム 25 レッスン（L681 カップ・L147 うん、もってる・L771 What else? = ほかには？・L111 へび）
 *  3. レッスン いがいの 日本語（チャンツ Magic e・talk・ちからだめしの ヒント・L649 ロック）
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, FILE_OPS } from "../scripts/loop214-content.mjs";

type Op = [number, string, unknown, unknown];
const lesson = (n: number) => getLesson(n)!;
const seg = (n: number, i: number) => lesson(n).teacher!.segments[i].subtitleJa ?? "";

describe("ループ 214: ないよう", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない", () => {
    expect(execFileSync(process.execPath, ["scripts/loop214-content.mjs", "--dry"], { encoding: "utf8" })).toMatch(/dry: 0 かえた/);
  });

  it("声に はいる ところ（say・subtitleEn・黒板・英語）は かえて いない", () => {
    expect((OPS as Op[]).length).toBe(12);
    for (const [n, path] of OPS as Op[]) {
      expect(path, `L${n}`).not.toMatch(/\.(say|subtitleEn|items|en)(\.|$)/);
      expect(path, `L${n}`).toMatch(/(subtitleJa|\.ja)$/);
    }
    for (const [f] of FILE_OPS as [string][]) expect(f).toMatch(/^content\/(library|yearly)\//);
  });

  it("ききとりクイズの 字幕は こたえを 書かない", () => {
    expect(seg(992, 18)).not.toContain("seven fifteen");
    expect(seg(994, 17)).not.toContain("ただいま 23B");
    expect(seg(413, 18)).not.toContain("Thirty");
    expect(seg(969, 18)).not.toContain("まどを しめて ください");
    expect(seg(749, 18)).toContain("wind. B、");
    expect(seg(769, 18)).not.toContain("「みぎへ さがる」と ある");
    expect(seg(749, 18)).not.toContain("かぜに ちがいない");
  });

  it("ランダムと レッスン いがいの なおし", () => {
    expect(JSON.stringify(lesson(681).roleplay ?? lesson(681))).not.toContain("コップ");
    expect(readFileSync("scripts/roleplay/world-23.ts", "utf8")).not.toContain("だっしめん");
    expect(seg(147, 17)).toContain("うん、もってる");
    expect(seg(771, 7)).toContain("ほかには？");
    expect(lesson(649).vocab[1].ja).not.toContain("じょうまえ");
    expect(readFileSync("content/library/chants.json", "utf8")).not.toContain("まえの もじが なまえで よまれるよ");
    expect(readFileSync("content/stickers.json", "utf8")).not.toContain("じょうまえ");
  });
});
