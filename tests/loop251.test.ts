/**
 * 改善ループ 251（声 0）: ループ 250 スキャンの のこり（L752〜L1200）＋ ランダム 14
 *  - おはなしの 区切りで 黒板から 声に つづく ことばを 字幕にも（subtitleJa だけ）
 *  - L866・L1106〜L1110 s10: フォニックスの Your turn の マイクの こたえを 先生が いう ことばに そろえる（黒板の ならび だけ）
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { withoutStressMarkup } from "@/lib/teacher/timeline";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop251-content.mjs";

const seg = (n: number, i: number) => getLesson(n)!.teacher!.segments[i];
const norm = (s: string) => s.toLowerCase().replace(/[^a-z ]/g, " ").replace(/\s+/g, " ").trim();

describe("ループ 251: 字幕と 黒板の なおし（声は かわらない）", () => {
  const ops = OPS as [number, string, string | null, unknown][];
  it("181 こ・もう はいって いる", () => {
    expect(ops.length).toBe(181);
    for (const [n, path, from, to] of ops) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let v: any = getLesson(n);
      for (const k of path.split(".")) v = v?.[k];
      if (from === null) expect(v, `L${n} ${path}`).toEqual(to);
      else expect(v, `L${n} ${path}`).toContain(to);
    }
  });
  it("字幕 いがいは フォニックスの 黒板 6 つ だけ", () => {
    const other = ops.filter(([, p]) => !/^teacher\.segments\.\d+\.subtitleJa$/.test(p));
    expect(other.map(([n, p]) => `${n} ${p}`).sort()).toEqual(
      [866, 1106, 1107, 1108, 1109, 1110].map((n) => `${n} teacher.segments.10.slide.items`).sort(),
    );
  });
  it("黒板の ことばは ぜんぶ 先生の say に ある（声に たされない）・はじめの 3 つは Your turn の ことば", () => {
    for (const n of [866, 1106, 1107, 1108, 1109, 1110]) {
      const s = withoutStressMarkup(seg(n, 10));
      const say = norm(s.say);
      for (const it of s.slide!.items as string[]) expect(say, `L${n} ${it}`).toContain(norm(it));
      const turn = norm(s.say.slice(s.say.indexOf("Your turn")));
      for (const it of (s.slide!.items as string[]).slice(0, 2)) expect(turn, `L${n} ${it}`).toContain(norm(it));
    }
  });
  it("L1109 の 黒板は Your turn の ことばから・L1187 リコへの といに 日本語", () => {
    expect(seg(1109, 10).slide!.items[0]).toBe("stumble");
    expect(seg(1187, 6).subtitleJa).toMatch(/リコ/);
  });
});
