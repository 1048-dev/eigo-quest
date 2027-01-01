/**
 * 改善ループ 204:
 *  1. ループ 203 の 差分: L811 s9 字幕が まだ 声（Only the first part is strong.）と あわない
 *     src: speakAltsOf の ask は 先生じしんの「I'll ask you…」「Let me ask…」では きかない
 *  2. ランダム 25 レッスン: L987 s7 だれが いったか（Haru says）・L324／L1020 字幕
 *  3. あたらしい みかた「レッスンの あいだの コピーの のこり」: 約 3,000 の しるし → ほんもの 0（くりかえさない）
 */
import { execFileSync } from "node:child_process";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { scriptMs, TEACHER_MAX_MS, TEACHER_MIN_MS, unknownSlideItems } from "@/lib/teacher/timing";
import { speakAltsOf } from "@/lib/teacher/listenFirst";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop204-content.mjs";

const lesson = (n: number) => getLesson(n)!;
type Op = [number, string, unknown, unknown];
type Seg = Parameters<typeof speakAltsOf>[0];
const sg = (say: string, items: string[]) =>
  ({ kind: "repeat", lang: "en", say, subtitleEn: say, subtitleJa: "", pauseMs: 3000, slide: { title: "", items } }) as unknown as Seg;

describe("ループ 204: Your turn の ask", () => {
  it("子どもが たずねる 場面は しつもんも こたえ（203 の まま）", () => {
    expect(speakAltsOf(sg("Your turn! Ask me again!", ["Can you say that again?", "The screen froze."]))).toHaveLength(2);
    expect(speakAltsOf(sg("Your turn! Then ask, Can you see me?", ["Can you see me?", "Yes, I can."]))).toHaveLength(2);
  });

  it("先生じしんが たずねる ときは しつもんを のぞく", () => {
    for (const say of ["Your turn! I'll ask you. Do you like cats?", "Your turn! Let me ask, Do you like cats?", "Your turn! I ask, Do you like cats?"])
      expect(speakAltsOf(sg(say, ["Do you like cats?", "Yes, I do."])), say).toEqual(["Yes, I do."]);
  });

  it("いまの レッスンで ask の 場面は 6 つ とも かわらない", () => {
    for (const n of [319, 409, 410, 606, 608, 782]) {
      const segs = lesson(n).teacher!.segments;
      const hit = segs.some((s) => {
        const alts = speakAltsOf(s as Seg);
        return !!alts && /\bask\b/i.test(s.say) && alts.some((a) => /\?$/.test(a));
      });
      expect(hit, `L${n}`).toBe(true);
    }
  });
});

describe("ループ 204: ないよう", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない（203 も）", () => {
    for (const f of ["loop204", "loop203"])
      expect(execFileSync(process.execPath, [`scripts/${f}-content.mjs`, "--dry"], { encoding: "utf8" }), f).toMatch(/dry: 0 かえた/);
  });

  it("どの 黒板も unknownSlideItems に とおる・先生の じかんも はんいの なか", () => {
    const ns = [...new Set((OPS as Op[]).map(([n]) => n))];
    for (const n of ns) {
      expect(unknownSlideItems(lesson(n)), `L${n}`).toEqual([]);
      const ms = scriptMs(lesson(n).teacher!);
      expect(ms, `L${n}`).toBeLessThanOrEqual(TEACHER_MAX_MS);
      expect(ms, `L${n}`).toBeGreaterThanOrEqual(TEACHER_MIN_MS);
    }
  });

  it("L811・L987・L324・L1020 の 字幕", () => {
    expect(lesson(811).teacher!.segments[9].subtitleJa).toContain("さいしょの ところ だけが つよい");
    const s7 = lesson(987).teacher!.segments[7];
    expect(s7.say).toContain("Haru says, The stairs.");
    expect(s7.subtitleEn).toBe(s7.say);
    expect(s7.subtitleJa).toContain("ハルくん「かいだん");
    expect(lesson(324).teacher!.segments[9].subtitleJa).toContain("could・would・should の L は よまない");
    expect(lesson(1020).teacher!.segments[19].subtitleJa).toMatch(/つぎは ワールド35.*またね！/); // ループ 266: さいごに 黒板の 文の 字幕が つづく
  });
});
