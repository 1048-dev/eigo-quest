/**
 * 改善ループ 319（声 0）: 47 かいめの ランダム QA（22 レッスン）→ 字幕 44 op ＋ ロールプレイ 日本語 45 op
 *  - きょうの 文を レッスンの ほかと おなじに（L640／L709／L765／L803／L965／L970／L1026／L1200／L684／L716／L852／L891／L1032／L1036 ほか）
 *  - L1064 えさ → 食べもの・L816 ごはんを まるめた たべもの・L694 あって いますか・L606 はっきり きこえる・L716 がっこうの なまえ
 *  - ロールプレイ: L709／L816／L965／L970／L1026／L1064／L1200／L684／L716／L751／L852／L891／L1032／L1127
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop319-content.mjs";

const all = (n: number) => JSON.stringify(getLesson(n));
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 319", () => {
  it("どの op も レッスンに はいっている", () => {
    for (const [n, path, , to] of OPS as [number, string, unknown, string][]) {
      expect(String(at(n, path)), `L${n} ${path}`).toContain(to);
    }
    for (const [, n, , to] of RP_OPS as [number, number, string, string][]) {
      for (const piece of to.split(/",\s*"/).map((x) => x.replace(/^[\s",[\]()T]+|[\s",[\]]+$/g, "")).filter((x) => x && !/^[A-Za-z]/.test(x))) {
        expect(all(n), `L${n} RP`).toContain(JSON.stringify(piece).slice(1, -1));
      }
    }
  });

  it("ことばは レッスンの ほかと おなじ", () => {
    expect(all(1064)).not.toContain("ひかる、えさ");
    expect(all(816)).not.toContain("ライスボールの なかま");
    expect(all(716)).not.toContain("がっこうめい");
    expect(all(606)).not.toContain("うん、よく きこえるよ");
    expect(all(694)).toContain("ホームで あって いますか");
  });

  it("スクリプトは 字幕と 日本語だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(45);
    expect((OPS as unknown[]).length).toBe(44);
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$|^conversation\.lines\.\d+\.ja$/);
  });
});
