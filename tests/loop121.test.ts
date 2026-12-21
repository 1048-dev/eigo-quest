/**
 * 改善ループ 121: エマ先生の 絵の 切りぬき（本の ページ・ブラウスが とうめい／足や うでの あいだに 白が のこる）と 話す 口。
 */
import { describe, expect, it } from "vitest";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { visemeAt, visemeOf } from "@/lib/teacher/timeline";
import { jaWrapClass } from "@/lib/kana/wrap";
import { emmaMouthShape } from "@/lib/teacher/emmaMouth";

const DIR = path.join(process.cwd(), "public", "art", "characters");
const raw = async (f: string) => {
  const { data, info } = await sharp(path.join(DIR, f)).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  return { d: data, w: info.width, h: info.height };
};

describe("改善ループ 121: エマ先生の 絵", () => {
  it("本の ポーズ: 本の ページと むねの ブラウスが とうめい では ない", async () => {
    const { d, w } = await raw("emma-book.webp");
    const alpha = (x: number, y: number) => d[(y * w + x) * 4 + 3];
    // 本の 右の ページ（太陽の まわり）・左の ページ・えりもとの ブラウス
    for (const [x, y] of [[300, 300], [325, 330], [290, 262], [215, 270], [222, 240], [205, 228]]) expect(alpha(x, y), `${x},${y}`).toBeGreaterThan(240);
  });

  it("どの ポーズも 足や うでの あいだに 背景の 白が のこって いない（25 px いじょうの 白い かたまり）", async () => {
    const bad: string[] = [];
    for (const f of readdirSync(DIR).filter((x) => /^emma-[a-z_]+\.webp$/.test(x))) {
      const { d, w, h } = await raw(f);
      const seen = new Uint8Array(w * h);
      // ブラウス（クリーム色）・歯は これより くらい
      const white = (p: number) => d[p * 4 + 3] > 200 && Math.min(d[p * 4], d[p * 4 + 1], d[p * 4 + 2]) >= 247;
      for (let s = 0; s < w * h; s++) {
        if (seen[s] || !white(s)) continue;
        const st = [s]; seen[s] = 1; let n = 0;
        while (st.length) {
          const p = st.pop()!; n++;
          for (const q of [p - 1, p + 1, p - w, p + w]) if (q >= 0 && q < w * h && !seen[q] && white(q)) { seen[q] = 1; st.push(q); }
        }
        if (n >= 60) bad.push(`${f} ${n}px @${s % w},${Math.floor(s / w)}`);
      }
    }
    expect(bad).toEqual([]);
  });
});

describe("改善ループ 121: 話す 口", () => {
  it("英語の 子音は「すこし あける」（まえは e と a の 大きな 口を いれかえて いた）", () => {
    for (const c of "tdsnklrghjxzc") expect(visemeOf(c), c).toBe("c");
    expect(emmaMouthShape("c", 0.9)).toBe("small");
    expect(emmaMouthShape("c", null)).toBe("small");
    expect(emmaMouthShape("c", 0.01)).toBeNull();
    // 「Hello, everyone!」で 大きく あく（a・e・o）のは 文字の 半分 いか
    const t = "Hello, everyone! Let's start our English adventure together today!";
    const big = [...t].filter((_, i) => ["a", "e", "o"].includes(visemeAt(t, i))).length;
    expect(big / t.length).toBeLessThan(0.5);
  });

  it("くらい 画面で 見えない 🗣️ を 子どもの 画面の ぶひんに つかわない", () => {
    for (const f of ["lesson/ConversationStep.tsx", "library/ChantView.tsx", "speech/SpeakCheck.tsx", "yearly/YearlyResultCard.tsx", "yearly/YearlyView.tsx"])
      expect(readFileSync(path.join(process.cwd(), "src", "components", f), "utf8"), f).not.toContain("🗣️");
  });
});

describe("改善ループ 121: 改行", () => {
  it("スペースの ない 漢字の 文だけ 文節で 改行。わかちがきは いままでどおり", () => {
    expect(jaWrapClass("魔法陣にコインをささげると、モンスターが召喚されるビリ！")).toBe("ja-prose");
    expect(jaWrapClass("学校テストの力がのびしろビリ！")).toBe("ja-prose");
    expect(jaWrapClass("まほうじんに コインを ささげると、モンスターが しょうかん されるビリ！")).toBe("");
    expect(jaWrapClass("やったね！ すごいビリ！")).toBe("");
  });
});
