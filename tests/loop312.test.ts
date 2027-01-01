/**
 * 改善ループ 312（声 0）: 40 かいめの ランダム QA（22 レッスン）→ 字幕 48 op ＋ ロールプレイ 日本語 18 op
 *  - こえで よむ 英語に 日本語（L425 s19・L471 s1・L491 s1／s17・L672 s17）
 *  - きょうの 文を レッスンの ほかと おなじに（L624／L744／L857／L955／L960／L971／L1035／L1059／L1078／L1097／L1118／L1176 ほか）
 *  - ロールプレイ: L858／L960／L1059／L1078／L1118／L1164（とうばん）／L1176
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop312-content.mjs";

type Seg = { say: string; subtitleJa?: string };
type L = { teacher: { segments: Seg[] } };
const lesson = (n: number) => getLesson(n) as unknown as L;
const sub = (n: number, si: number) => lesson(n).teacher.segments[si].subtitleJa ?? "";
const all = (n: number) => JSON.stringify(getLesson(n));
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 312", () => {
  it("どの op も レッスンに はいっている", () => {
    for (const [n, path, , to] of OPS as [number, string, unknown, string][]) {
      expect(String(at(n, path)), `L${n} ${path}`).toContain(to);
    }
    for (const [, n, , to] of RP_OPS as [number, number, string, string][]) {
      // RP op の to が TS の "…", "…" を またぐ ときは 文ごとに みる
      for (const piece of to.split(/",\s*"/).map((x) => x.replace(/^"|"$/g, ""))) {
        expect(all(n), `L${n} RP`).toContain(JSON.stringify(piece).slice(1, -1));
      }
    }
  });

  it("ことばは レッスンの ほかと おなじ", () => {
    expect(sub(1035, 20)).toContain("やくわり");
    expect(sub(1035, 20)).not.toContain("せきにん");
    expect(sub(955, 20)).toContain("しめる ことで");
    expect(sub(471, 18)).toContain("さいこう だった");
    expect(sub(1097, 8)).toContain("書き出し");
    expect(all(1164)).not.toContain("かかり");
    expect(all(1059)).not.toContain("チョウチンアンコウ");
  });

  it("スクリプトは 字幕と 日本語だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(18);
    expect((OPS as unknown[]).length).toBe(48);
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$|^conversation\.lines\.\d+\.ja$/);
  });
});
