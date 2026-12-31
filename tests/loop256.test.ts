/**
 * 改善ループ 256（声 3 文）
 *  - L128 クイズ: 黒板 B を「I win!」に → 先生の しつもんの あとに キコの セリフ ぜんぶ（Yay! I win! Let's do a puzzle next.）を よまない
 *  - L459 s17: 「I went to... Or, I stayed home.」（黒板の 2つめ が 先生の ことばの なかに はいる・おなじ 文を 2かい よまない）
 *  - L1143: クイズ「Where is Amina's new pump?」の こたえ（right next to the market）を おはなしで いう
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { buildTeacherTimeline } from "@/lib/teacher/timeline";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop256-content.mjs";

const says = (n: number) => buildTeacherTimeline(getLesson(n)! as never).segments.map((s) => s.say);

describe("ループ 256", () => {
  it("L128 クイズの 声は しつもんで おわる", () => {
    const q = says(128).find((s) => s.startsWith("Quiz time!") && s.includes("Your turn? Or I win?"))!;
    expect(q).toBeTruthy();
    expect(q.trim().endsWith("Or I win?")).toBe(true);
    expect(q).not.toMatch(/Yay|puzzle/);
  });
  it("L459 の Your turn: Or, I stayed home. を 1かい だけ", () => {
    const s = says(459).find((x) => x.startsWith("Your turn! Where did you go last weekend"))!;
    expect(s).toContain("I went to... Or, I stayed home.");
    expect(s.split("I stayed home").length - 1).toBe(1);
  });
  it("L1143: ポンプの ばしょ（クイズの こたえ）を クイズの まえに いう", () => {
    const all = says(1143);
    const story = all.findIndex((s) => s.includes("with a pump, right next to the market"));
    const quiz = all.findIndex((s) => s.includes("Where is Amina's new pump?"));
    expect(story).toBeGreaterThanOrEqual(0);
    expect(quiz).toBeGreaterThan(story);
    const seg = (getLesson(1143) as any).teacher.segments[8];
    expect(seg.subtitleEn).toBe(seg.say);
    expect(seg.subtitleJa).toContain("市場の すぐ となりに");
  });
  it("OPS は 6・もう はいって いる", () => {
    expect((OPS as unknown[]).length).toBe(6);
  });
});
