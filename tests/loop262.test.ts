/**
 * 改善ループ 262（声 0・字幕だけ）
 *  - 黒板が 2 人の 文（Q ― A）なのに 字幕が 1 人の ように つながって いた 110 区切り（L1118 の なかま）→ 字幕に ― を いれた
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop262-content.mjs";

type Op = [number, string, string, string];
const at = (n: number, path: string) => path.split(".").reduce((o: any, k) => o?.[k], getLesson(n) as any);
const segOf = (n: number, path: string) => at(n, path.split(".").slice(0, 3).join("."));

describe("ループ 262", () => {
  it("どの 区切りも 字幕が ― で わかれて いる（もとの つながった 字幕は ない）", () => {
    for (const [n, path, from, to] of OPS as Op[]) {
      const sub = at(n, path) as string;
      expect(sub, `L${n} ${path}`).toContain(to);
      expect(sub.includes(from) && !to.includes(from), `L${n} ${path}`).toBe(false);
    }
  });
  it("黒板にも ― が ある（2 人の 文・L395/L404 は 黒板が 1 行の Q＋A）", () => {
    for (const [n, path] of OPS as Op[]) {
      if (n === 395 || n === 404) continue;
      const items: string[] = segOf(n, path).slide?.items ?? [];
      expect(items.join(" "), `L${n} ${path}`).toContain("―");
    }
  });
  it("ことばは かえない: ― を とれば もとの 字幕と おなじ", () => {
    const norm = (s: string) => s.replace(/\s*―\s*/g, "").replace(/\s+/g, "");
    // loop290: L772 s14 は「こまかく」→「ちいさな ほはばで」（レッスンの ほかと おなじ ことばに）
    const back = (s: string) => s.replace("ちいさなほはばで", "こまかく");
    for (const [n, path, from, to] of OPS as Op[]) expect(back(norm(to)), `L${n} ${path}`).toBe(norm(from));
  });
  it("1〜2年（L1-400）の 字幕に 漢字が ない", () => {
    for (const [n, , , to] of OPS as Op[]) if (n <= 400) expect(/[\u4e00-\u9fff]/.test(to), `L${n}`).toBe(false);
  });
  it("声は かわらない（subtitleJa だけ）・OPS は 110", () => {
    expect((OPS as Op[]).every(([, p]) => p.endsWith(".subtitleJa"))).toBe(true);
    expect((OPS as unknown[]).length).toBe(110);
  });
});
