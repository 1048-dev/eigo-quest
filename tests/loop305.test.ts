/**
 * 改善ループ 305（声 0）: 33 かいめの ランダム QA（22 レッスン）→ 字幕 38 op ＋ ロールプレイの 日本語 3 op だけ
 *  - きょうの 文を レッスンの ほかと おなじに（L546／L580／L596／L781／L864／L1130 ほか）
 *  - こえで よむ 英語に 日本語を つける（L550／L555／L597 ほか）・L848 s15／L652 s6 s7 の「」
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop305-content.mjs";

type Seg = { say: string; subtitleJa?: string };
type L = { teacher: { segments: Seg[] } };
const lesson = (n: number) => getLesson(n) as unknown as L;
const sub = (n: number, si: number) => lesson(n).teacher.segments[si].subtitleJa ?? "";
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 305", () => {
  it("どの op も レッスンに はいっている", () => {
    for (const [n, path, , to] of OPS as [number, string, unknown, string][]) {
      expect(String(at(n, path)), `L${n} ${path}`).toContain(to);
    }
  });

  it("ことばは レッスンの ほかと おなじ", () => {
    expect(sub(546, 8)).not.toContain("おりさげる");
    expect(sub(546, 20)).toContain("かどを したに おって");
    expect(sub(580, 20)).toContain("ランタンを うかべます");
    expect(sub(596, 20)).toContain("ランタンまつり");
    expect(sub(781, 17)).not.toContain("わきみず");
    expect(sub(864, 17)).not.toContain("せかいいちの おもちゃ");
    expect(sub(1130, 8)).not.toContain("きょうの 文「まどの");
  });

  it("こえで よむ 英語にも 日本語・「」の くぎり", () => {
    expect(sub(550, 19)).toContain("「まず きる。つぎに おる。それから はる。さいごに あそぶ！」");
    expect(sub(555, 1)).toContain("おたがいに たすけあった ほうが いい");
    expect(sub(597, 19)).toContain("きょねんは およげなかったけど、いまは およげる");
    expect(sub(848, 15)).not.toContain("いい？」「うーん");
    expect(sub(652, 7)).toContain("『ともだちに なって くれる？』");
  });

  it("スクリプトは 字幕と ロールプレイの 日本語だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(3);
    for (const [w, n, , to] of RP_OPS as [number, number, string, string][]) {
      expect([w, n]).toEqual([19, 546]);
      expect(to).toMatch(/そっと|つばさ/);
    }
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$/);
  });
});
