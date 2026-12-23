/**
 * 改善ループ 179:
 *  1. L693 の 黒板: ループ 178 で 3ぎょうが 1ぎょうに なった のを もどす
 *  2. 5年の こたえ 10・3. 6年の こたえ 10（先生が こたえの 文を いう・黒板が こたえ）
 *  4〜8. ロールプレイ（L391 こんでる・L349 Me too・L711・L815）・クイズの はなす ひと（L349・L233）・L815 Your turn の 黒板
 *  9. 字幕に おなじ 日本語が 2かい（L307・L233・L281）
 * 10. えさがしの wordInside: 複数形（apple と Eat the apples.）も おなじ ことば
 */
import { execFileSync } from "node:child_process";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { wordInside } from "@/lib/curriculum/questions";
import { unknownSlideItems } from "@/lib/teacher/timing";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop179-content.mjs";

const lesson = (n: number) => getLesson(n)!;
const seg = (n: number, i: number) => lesson(n).teacher!.segments[i];
const norm = (s: string) => s.toLowerCase().replace(/[’]/g, "'").replace(/[.!?,]+$/g, "");
const rp = (n: number) => lesson(n).conversation!.rolePlay!;
const answers = (n: number) => rp(n).turns.flatMap((t) => t.answers);

describe("ループ 179: ないよう", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない（178 も）", () => {
    expect(execFileSync(process.execPath, ["scripts/loop179-content.mjs", "--dry"], { encoding: "utf8" })).toMatch(/dry: 0 かえた/);
    expect(execFileSync(process.execPath, ["scripts/loop178-content.mjs", "--dry"], { encoding: "utf8" })).toMatch(/dry: 0 かえた/);
  });

  it("どの 黒板も unknownSlideItems に とおる", () => {
    const ns = new Set([...(OPS as [number][]).map(([n]) => n), 693]);
    for (const n of ns) expect(unknownSlideItems(lesson(n)), `L${n}`).toEqual([]);
  });

  it("L693: 先生が いう 3つの 文が ぜんぶ 黒板に ある", () => {
    expect(seg(693, 6).slide!.items).toEqual(["Star Station, please.", "One way or round trip?", "Hmm. What's the difference?"]);
  });

  it("5・6年の こたえ: 先生が こたえの 文を いう", () => {
    const list = [[908, 20], [922, 19], [1000, 18], [998, 18], [855, 19], [880, 19], [931, 19], [966, 19], [991, 19],
      [1004, 18], [1012, 19], [1042, 19], [1061, 19], [1069, 19], [1097, 18], [1113, 20], [1116, 20], [1184, 20], [1123, 18]] as const;
    for (const [n, i] of list) {
      const q = seg(n, i - 1), a = seg(n, i);
      const letter = /^It's ([AB])/.exec(a.say)![1];
      const items = q.slide!.items;
      // クイズの 黒板が 3ぎょう（さいしょが おだい）の ときは うしろの 2つ
      const opts = items.length === 3 ? items.slice(1) : items;
      const ans = norm(opts[letter === "A" ? 0 : 1]);
      expect(a.say.toLowerCase(), `L${n}`).toContain(ans);
      expect(a.subtitleEn, `L${n}`).toBe(a.say);
    }
    expect(seg(930, 19).slide!.items).toContain("the two thousands");
  });

  it("ロールプレイ・クイズの はなす ひと・Your turn の 黒板", () => {
    expect(answers(391).map((a) => a.en)).not.toContain("Let's take a basket!");
    expect(answers(391).map((a) => a.en)).toContain("Let's walk slowly!");
    expect(answers(349).map((a) => a.reply.en)).not.toContain("Me too! My hands hurt!");
    expect(answers(711).map((a) => a.reply.en)).not.toContain("Good question! I'm not sure.");
    expect(answers(815).map((a) => a.en).join(" ")).not.toContain("It's long and tasty");
    expect(seg(349, 18).say).toContain("Riko asks, How was sports day?");
    expect(seg(349, 18).subtitleJa).toContain("リコちゃん");
    expect(seg(233, 18).say).toContain("Kiko asks, Why?");
    expect(seg(233, 18).subtitleJa).not.toContain("ハルくん");
    expect(seg(815, 17).slide!.items).toEqual(["In my family, we eat soba!"]);
  });

  it("字幕に おなじ 日本語が 2かい ならばない", () => {
    expect(seg(307, 11).subtitleJa).not.toMatch(/くるっと まわって.*くるっと まわって/);
    expect(seg(233, 12).subtitleJa).not.toMatch(/めを とじて.*めを とじて/);
    expect(seg(281, 8).subtitleJa).not.toContain("ぜんいん じゃ ないけど");
    expect((seg(281, 18).subtitleJa ?? "").match(/はかせ/g)).toHaveLength(1);
  });
});

describe("ループ 179: えさがしの wordInside は 複数形も みる", () => {
  it("apple と Eat the apples.・box と boxes・baby と babies", () => {
    expect(wordInside("apple", "Eat the apples.")).toBe(true);
    expect(wordInside("box", "Open the boxes.")).toBe(true);
    expect(wordInside("baby", "Look at the babies.")).toBe(true);
    expect(wordInside("apple", "apples")).toBe(true);
    expect(wordInside("pen", "Open the door.")).toBe(false);
    expect(wordInside("cat", "Catch the ball.")).toBe(false);
    expect(wordInside("day", "Have a nice day.")).toBe(true);
    expect(wordInside("toy", "toys")).toBe(true);
  });
});
