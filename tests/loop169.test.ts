/**
 * 改善ループ 169:
 *  1〜4. クイズの 黒板: こたえ／かたち だけ → A・B（先生の よむ じゅんばん）・1・2年の 音の クイズ・よむ 文と ちがう
 *  5. こたえの 黒板 = こたえ（L450・L1075 は 先生も こたえを いう）
 *  6〜7. Your turn／くりかえしの 黒板 = 先生の いう 文
 *  8. L280・L350 の 音の 黒板・L1075／L1117 字幕・L554 nail 🔩
 *  9. ロールプレイ: L85 ハルは ピザ・L1077
 *  10. L1074: ビリモの 発表・「ねむる？」の こたえ
 */
import { execFileSync } from "node:child_process";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { unknownSlideItems } from "@/lib/teacher/timing";

const lesson = (n: number) => getLesson(n)!;
const seg = (n: number, i: number) => lesson(n).teacher!.segments[i];
const board = (n: number, i: number) => seg(n, i).slide!.items;
const turns = (n: number) => lesson(n).conversation!.rolePlay!.turns;

/** クイズの 黒板: さいごの 2つが A・B（先生の いう じゅんばん） */
const QUIZ: [number, number][] = [
  [314, 18], [364, 18], [437, 18], [445, 18], [522, 18], [627, 18], [386, 17], [402, 18], [429, 18], [551, 18], [587, 18], [218, 18],
  [315, 18], [341, 18], [346, 18], [255, 18], [261, 18], [264, 18], [275, 18], [343, 18], [349, 18], [282, 18], [284, 17], [285, 17],
  [293, 18], [316, 18], [322, 18], [326, 18], [215, 18], [214, 18], [213, 18], [225, 18], [325, 18], [374, 18], [294, 18], [304, 18],
  [336, 18], [339, 18], [240, 18], [250, 18], [195, 18], [569, 18], [581, 18],
];
const TURN: [number, number][] = [
  [85, 17], [310, 17], [388, 16], [725, 17], [1046, 17], [1182, 18], [1198, 17], [841, 17], [948, 18], [729, 17], [65, 16], [1075, 18],
  [611, 17], [516, 16], [1132, 17], [1000, 16], [1020, 16], [1097, 16], [1100, 16], [1101, 17], [1143, 17], [1158, 16], [1121, 16],
  [1094, 17], [1150, 16], [1065, 17], [1054, 17], [1034, 17], [868, 17], [866, 17], [859, 17], [1160, 16],
  [1198, 15], [1190, 16], [1031, 15], [1031, 16],
];

describe("ループ 169", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない（ループ 160・168 も）", () => {
    for (const f of ["scripts/loop160-content.mjs", "scripts/loop168-content.mjs", "scripts/loop169-content.mjs"]) {
      expect(execFileSync(process.execPath, [f, "--dry"], { encoding: "utf8" }), f).toContain("dry: 0 かえた");
    }
  });

  it("クイズの 黒板は A・B を 先生の いう じゅんばんで みせる", () => {
    for (const [n, i] of QUIZ) {
      const items = board(n, i);
      expect(items.length, `L${n}`).toBeGreaterThanOrEqual(2);
      const say = seg(n, i).say.toLowerCase().replace(/[’]/g, "'");
      const from = Math.max(0, say.search(/\ba, /));
      const [x, y] = items.slice(-2).map((it) => it.toLowerCase().replace(/[.!?,]+$/g, ""));
      const a = say.indexOf(x, from);
      const b = say.indexOf(y, a + x.length);
      expect(a, `L${n} ${JSON.stringify(items)}`).toBeGreaterThanOrEqual(0);
      expect(a, `L${n} ${JSON.stringify(items)}`).toBeLessThan(b);
    }
    expect(board(218, 18)).toEqual(["It's three hundred yen.", "It's three yen."]);
    expect(board(314, 18)).not.toContain("-er");
  });

  it("こたえの 黒板は こたえ（L450・L1075 は 先生も いう）", () => {
    expect(board(380, 19)).toEqual(["She checks the lamp."]);
    expect(board(333, 19)).toEqual(["Yes, he is."]);
    expect(board(1046, 19)).toEqual(["a fact"]);
    expect(seg(450, 18).say).toContain("Riko and Kiko are dancing.");
    expect(seg(1075, 20).say).toContain("You first, and then you.");
    for (const [n, i] of [[450, 18], [1075, 20]]) expect(seg(n, i).subtitleEn, `L${n}`).toBe(seg(n, i).say);
  });

  it("どの 黒板も その セグメントで いう ことば（unknownSlideItems）・Your turn は 先生の 文", () => {
    const ns = new Set([...QUIZ, ...TURN].map(([n]) => n).concat([380, 333, 806, 513, 1046, 450, 1075, 280, 350, 554, 1074]));
    for (const n of ns) expect(unknownSlideItems(lesson(n)), `L${n}`).toEqual([]);
    const norm = (s: string) => s.toLowerCase().replace(/[’]/g, "'");
    for (const [n, i] of TURN) {
      const say = norm(seg(n, i).say);
      for (const it of board(n, i).flatMap((x) => x.split(" ― "))) {
        if (it.includes("～") || (n === 1075 && i === 18) || (n === 1132 && it.startsWith("How"))) continue;
        expect(say, `L${n}[${i}] ${it}`).toContain(norm(it).replace(/[.!?]+$/, ""));
      }
    }
  });

  it("音の 黒板・字幕・絵", () => {
    expect(board(280, 10)).toEqual(["giant", "goat", "page", "bag"]);
    expect(board(350, 9)).toEqual(["jumped", "rice", "sunny", "draw"]);
    expect(seg(1075, 10).subtitleEn).toBe(seg(1075, 10).say);
    expect(seg(1117, 11).subtitleEn).toBe(seg(1117, 11).say);
    expect(lesson(554).vocab.find((v) => v.en === "nail")?.emoji).toBe("🔩");
  });

  it("ロールプレイ・L1074", () => {
    expect(JSON.stringify(turns(85))).not.toContain("curry and rice");
    expect(turns(1077).at(-1)!.partner.en).not.toContain("really do it");
    expect(seg(1074, 0).say).toContain("Birimo gives a talk");
    expect(seg(1074, 8).say).toContain("Scientists are still finding out!");
    expect(seg(1074, 8).subtitleJa).toContain("かがくしゃも まだ");
  });
});
