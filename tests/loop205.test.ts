/**
 * 改善ループ 205:
 *  1. ループ 204 の のこり: L1048 会話の じゅん（キコは リコの しつもんに こたえる）・L847〜850「Move your hand from your mouth!」
 *     src: speakAltsOf の ask は まがった ’（I’ll ask）も のぞく・子どもの「Can I ask…?」は 子どもが たずねる ほう
 *  2. ランダム 25 レッスン ＋ L1101〜1200: だれが こたえたか（L1002・L1104・L1118・L1122）・黒板と 声（L1093・L894・L533）
 *  3. あたらしい みかた「発音の せつめい」: L174 tube は「トゥーブ」だけ（ほかは ただしい・くりかえさない）
 */
import { execFileSync } from "node:child_process";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { scriptMs, TEACHER_MAX_MS, TEACHER_MIN_MS, unknownSlideItems } from "@/lib/teacher/timing";
import { speakAltsOf } from "@/lib/teacher/listenFirst";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop205-content.mjs";

const lesson = (n: number) => getLesson(n)!;
type Op = [number, string, unknown, unknown];
type Seg = Parameters<typeof speakAltsOf>[0];
const sg = (say: string, items: string[]) =>
  ({ kind: "repeat", lang: "en", say, subtitleEn: say, subtitleJa: "", pauseMs: 3000, slide: { title: "", items } }) as unknown as Seg;

describe("ループ 205: Your turn の ask", () => {
  it("まがった ’ の I’ll ask も 先生じしん", () => {
    expect(speakAltsOf(sg("Your turn! I’ll ask you. Do you like cats?", ["Do you like cats?", "Yes, I do."]))).toEqual(["Yes, I do."]);
  });

  it("子どもの「Can I ask…?」「May I ask…?」は 子どもが たずねる ほう（しつもんも こたえ）", () => {
    for (const say of ["Your turn! Say, Can I ask a question? Sure.", "Your turn! May I ask your name? Yes."])
      expect(speakAltsOf(sg(say, ["Can I ask a question?", "Sure."])), say).toHaveLength(2);
  });

  it("ループ 204 の きまりは そのまま", () => {
    expect(speakAltsOf(sg("Your turn! Let me ask, Do you like cats?", ["Do you like cats?", "Yes, I do."]))).toEqual(["Yes, I do."]);
    expect(speakAltsOf(sg("Your turn! Ask me again!", ["Can you say that again?", "The screen froze."]))).toHaveLength(2);
  });
});

describe("ループ 205: ないよう", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない（204 も）", () => {
    for (const f of ["loop205", "loop204"])
      expect(execFileSync(process.execPath, [`scripts/${f}-content.mjs`, "--dry"], { encoding: "utf8" }), f).toMatch(/dry: 0 かえた/);
  });

  it("どの 黒板も unknownSlideItems に とおる・先生の じかんも はんいの なか", () => {
    const ns = [...new Set((OPS as Op[]).map(([n]) => n))];
    expect(ns.length).toBeGreaterThan(15);
    for (const n of ns) {
      expect(unknownSlideItems(lesson(n)), `L${n}`).toEqual([]);
      const ms = scriptMs(lesson(n).teacher!);
      expect(ms, `L${n}`).toBeLessThanOrEqual(TEACHER_MAX_MS);
      expect(ms, `L${n}`).toBeGreaterThanOrEqual(TEACHER_MIN_MS);
    }
  });

  it("L1048 会話: リコの しつもん → キコの こたえ → ビリモ", () => {
    const sp = lesson(1048).conversation!.lines.map((l) => l.speaker);
    expect(sp.slice(3, 6)).toEqual(["Riko", "Kiko", "Birimo"]);
    expect(lesson(1048).conversation!.lines[4].en).toContain("take turns during vacation");
  });

  it("L847〜850 は「Move your hand from your mouth!」", () => {
    for (const n of [847, 848, 849, 850]) {
      const t = JSON.stringify(lesson(n).teacher);
      expect(t, `L${n}`).not.toMatch(/(?<!Move your )Hand from your mouth/);
    }
    expect(lesson(847).teacher!.segments[9].say).toContain("Move your hand from your mouth!");
  });

  it("だれが こたえたか（L1002・L1104・L1122）", () => {
    expect(lesson(1002).teacher!.segments[6].say).toContain("Haru says, Not at all!");
    expect(lesson(1104).teacher!.segments[7].say).toContain("Riko says, I cut some extra words");
    expect(lesson(1122).teacher!.segments[7].say).toContain("Riko says, Better.");
    for (const n of [1002, 1104, 1122]) for (const s of lesson(n).teacher!.segments) expect(s.subtitleEn ?? s.say).toBe(s.say);
  });

  it("L1171 ほか の 字幕は キコちゃん（ちゃん／くん つき）・L174 tube は トゥーブ", () => {
    expect(lesson(1171).teacher!.segments.at(-1)!.subtitleJa).toContain("キコちゃんと");
    expect(lesson(174).phonics!.tipJa).toContain("tube は「トゥーブ」");
  });
});
