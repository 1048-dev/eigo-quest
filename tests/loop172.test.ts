/**
 * 改善ループ 172:
 *  1. こどもが きいて いない こたえ（L657 キコの おわりかた・L1117 まちがいが 1つ あっても）→ 先生が いう
 *  2. L990・L1192 の こたえ ＝ B／A の 文 その まま（L1192 は did・A と B が おなじ かたち）
 *  3. クイズの 黒板が ヒント・ひながた・セリフ → 先生が いう A・B（1・2年 ほか）
 *  4〜5. こたえ・くりかえし・はなしの 黒板 ＝ 先生が その セグメントで いう 文
 *  7〜8. 1・2年の むずかしい ことば（ぼいん・サイトワード・ふくすうけい・ごとうブレンド・2おんせつ ほか）
 *  ロールプレイ: L657・L190・L164・L973・L343
 */
import { execFileSync } from "node:child_process";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { unknownSlideItems } from "@/lib/teacher/timing";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop172-content.mjs";

const lesson = (n: number) => getLesson(n)!;
const seg = (n: number, i: number) => lesson(n).teacher!.segments[i];
const board = (n: number, i: number) => seg(n, i).slide!.items;
const turns = (n: number) => JSON.stringify(lesson(n).conversation!.rolePlay!.turns);
const norm = (s: string) => s.toLowerCase().replace(/[’]/g, "'").replace(/[.!?,]+$/g, "");

const SAID: [number, number][] = [
  [990, 19], [1192, 20], [152, 19], [151, 19], [160, 19], [222, 19], [349, 19], [886, 20], [1188, 20], [248, 19], [316, 19], [708, 16],
];
const QUIZ: [number, number][] = [
  [1192, 19], [483, 17], [166, 18], [152, 18], [151, 18], [158, 18], [160, 18], [168, 18], [171, 18], [180, 18], [44, 16], [140, 18], [1149, 17],
];

describe("ループ 172", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない（ループ 170・171 も）", () => {
    for (const f of ["scripts/loop170-content.mjs", "scripts/loop171-content.mjs", "scripts/loop172-content.mjs"]) {
      expect(execFileSync(process.execPath, [f, "--dry"], { encoding: "utf8" }), f).toContain("dry: 0 かえた");
    }
  });

  it("どの 黒板も unknownSlideItems に とおる", () => {
    for (const n of new Set((OPS as [number][]).map(([n]) => n))) expect(unknownSlideItems(lesson(n)), `L${n}`).toEqual([]);
  });

  it("こたえの 黒板の 文は 先生が その セグメントで いう 文", () => {
    for (const [n, i] of SAID) {
      const say = norm(seg(n, i).say);
      for (const it of board(n, i)) expect(say, `L${n}[${i}] ${it}`).toContain(norm(it));
    }
  });

  it("クイズの 黒板は A・B を 先生の いう じゅんばんで（～・ヒント なし）", () => {
    for (const [n, i] of QUIZ) {
      const items = board(n, i);
      expect(items.length, `L${n}`).toBe(2);
      expect(JSON.stringify(items), `L${n}`).not.toContain("～");
      const say = norm(seg(n, i).say);
      const a = say.indexOf(norm(items[0]));
      const b = say.indexOf(norm(items[1]), a + 1);
      expect(a, `L${n} ${JSON.stringify(items)}`).toBeGreaterThanOrEqual(0);
      expect(a, `L${n}`).toBeLessThan(b);
    }
  });

  it("こどもが きいて いない こたえを 先生が いう（字幕も）", () => {
    for (const k of ["say", "subtitleEn"] as const) {
      expect(seg(657, 7)[k]).toContain("Kiko says, In my ending, Ember and Lulu come and help him.");
      expect(seg(1117, 8)[k]).toContain("One mistake doesn't stop the music.");
      expect(seg(990, 19)[k]).toContain("It's B! Know it, prepare for it, and help each other.");
      expect(seg(1192, 19)[k]).toContain("Why did Birimo ask me about pancakes?");
    }
    expect(seg(657, 7).subtitleJa).toContain("キコちゃん");
    expect(seg(1117, 8).subtitleJa).toContain("とまらない");
  });

  it("1・2年の むずかしい ことばに こどもの ことばの せつめい", () => {
    expect(lesson(82).phonics!.tipJa).toContain("ぼいん（a・i・u・e・o の おと）");
    expect(lesson(306).phonics!.tipJa).toContain("サイトワード（みたら すぐ よみたい ことば）");
    expect(lesson(331).phonics!.tipJa).not.toContain("どうし");
    for (let n = 1; n <= 400; n++) {
      const l = lesson(n);
      const tps = JSON.stringify(l.school?.testPoints ?? []);
      expect(tps, `L${n}`).not.toMatch(/ふくすうけい|ごとうブレンド|2おんせつ|しいん＋|3にんしょう|ひんど/);
      expect(l.phonics?.tipJa ?? "", `L${n}`).not.toContain("そうまとめ");
      expect(JSON.stringify(l.teacher?.segments.map((s) => s.subtitleJa)), `L${n}`).not.toContain("ネイティブ");
    }
  });

  it("ロールプレイ: L657・L190・L164・L973・L343", () => {
    expect(turns(657)).not.toContain("Ember comes and helps him");
    expect(turns(657)).not.toContain("Sparky makes new friends in the forest");
    expect(turns(190)).not.toContain("How many birthdays are in May?");
    expect(turns(190)).toContain("When is Haru's birthday?");
    expect(turns(164)).not.toContain("Straight and right");
    expect(turns(164)).not.toContain("small n");
    expect(turns(973)).not.toContain("A big place!");
    expect(turns(343)).not.toContain("Nice! With your friends!");
  });
});
