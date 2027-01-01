/**
 * 改善ループ 313（声 0）: 41 かいめの ランダム QA（22 レッスン）→ 字幕 40 op ＋ ロールプレイ 日本語 6 op
 *  - こえで よむ 人の 名前と 日本語（L663 s6／s7・L923 s6・L1080 s6・L704 s7・L1148 s7）
 *  - きょうの 文を レッスンの ほかと おなじに（L678／L691／L704／L809／L923／L935／L954／L987／L1012／L1038／L1043／L1148 ほか）
 *  - ロールプレイ: L691（ごじょうしゃ）／L987（それから）／L1012（いただけますか）／L1148（きずつける）
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop313-content.mjs";

type Seg = { say: string; subtitleJa?: string };
type L = { teacher: { segments: Seg[] } };
const lesson = (n: number) => getLesson(n) as unknown as L;
const sub = (n: number, si: number) => lesson(n).teacher.segments[si].subtitleJa ?? "";
const all = (n: number) => JSON.stringify(getLesson(n));
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 313", () => {
  it("どの op も レッスンに はいっている", () => {
    for (const [n, path, , to] of OPS as [number, string, unknown, string][]) {
      expect(String(at(n, path)), `L${n} ${path}`).toContain(to);
    }
    for (const [, n, , to] of RP_OPS as [number, number, string, string][]) {
      for (const piece of to.split(/",\s*"/).map((x) => x.replace(/^"|"$/g, ""))) {
        expect(all(n), `L${n} RP`).toContain(JSON.stringify(piece).slice(1, -1));
      }
    }
  });

  it("ことばは レッスンの ほかと おなじ", () => {
    expect(sub(1043, 20)).toContain("いいたい ことは わかる");
    expect(sub(663, 6)).toContain("ハルくん「");
    expect(sub(663, 7)).toContain("キコちゃん「");
    expect(sub(1148, 1)).toContain("海岸で");
    expect(sub(1148, 1)).not.toContain("two thirds");
    expect(sub(1148, 19).split("two thirds").length).toBe(2);
    expect(all(1012)).not.toContain("メニューを もらえますか");
    expect(all(691)).not.toContain("みなさん、のって ください");
  });

  it("スクリプトは 字幕と 日本語だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(6);
    expect((OPS as unknown[]).length).toBe(40);
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$|^conversation\.lines\.\d+\.ja$/);
  });
});
