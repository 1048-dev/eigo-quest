/**
 * 改善ループ 178:
 *  1. 5年の こたえ 10（先生が こたえの 文を いう・黒板が こたえ）・L996 クイズの 黒板・L905 Your turn の 黒板・L985 の いいかた
 *  2. ロールプレイ: あいての いった ことを こどもが いったのに「Me too!」（L16・L125・L31）・L1194 どちらでも「はやかった」・L1136 しつもんの くりかえし
 *  3. ロールプレイ: へんじの しつもんに こたえる ばんが ない（L1038・L663・L635・L715・L827・L1102）・L583
 *  4. L365 Add an S → have は has・L693 いきさき・L221 先生が いう 会話の 文が 会話に ない・L732 クリスタルの おうかん・L834・L269・L421・L319・L1069
 *  5. かなモードの tpr_reflex: 漢字が 解説 だけなら 選択肢は 絵だけに しない
 */
import { execFileSync } from "node:child_process";
import { describe, expect, it } from "vitest";
import { getLesson, LESSONS } from "@/lib/curriculum";
import { buildLessonFlow, type LessonStep } from "@/lib/curriculum/questions";
import { kanjiAllLearned } from "@/lib/kana/gradeKanji";
import { unknownSlideItems } from "@/lib/teacher/timing";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, LINE_INSERTS } from "../scripts/loop178-content.mjs";

const lesson = (n: number) => getLesson(n)!;
const seg = (n: number, i: number) => lesson(n).teacher!.segments[i];
const norm = (s: string) => s.toLowerCase().replace(/[’]/g, "'").replace(/[.!?,]+$/g, "");
const rp = (n: number) => lesson(n).conversation!.rolePlay!;
const replies = (n: number) => rp(n).turns.flatMap((t) => t.answers.map((a) => a.reply.en));
const step = <K extends LessonStep["kind"]>(steps: LessonStep[], kind: K) => steps.find((s) => s.kind === kind) as Extract<LessonStep, { kind: K }>;

describe("ループ 178: ないよう", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない", () => {
    expect(execFileSync(process.execPath, ["scripts/loop178-content.mjs", "--dry"], { encoding: "utf8" })).toMatch(/dry: 0 かえた/);
  });

  it("どの 黒板も unknownSlideItems に とおる", () => {
    const ns = new Set([...(OPS as [number][]).map(([n]) => n), ...(LINE_INSERTS as [number][]).map(([n]) => n)]);
    for (const n of ns) expect(unknownSlideItems(lesson(n)), `L${n}`).toEqual([]);
  });

  it("5年の こたえ: 先生が こたえの 文を いい、黒板に こたえが ある", () => {
    for (const [n, i] of [[905, 20], [995, 18], [988, 19], [940, 19], [957, 19], [806, 19], [864, 19], [996, 18], [892, 19]] as const) {
      const q = seg(n, i - 1), a = seg(n, i);
      const letter = /^It's ([AB])/.exec(a.say)![1];
      const ans = q.slide!.items[letter === "A" ? 0 : 1];
      expect(a.say.toLowerCase(), `L${n}`).toContain(norm(ans).replace(/23b/, "twenty-three b"));
      for (const it of a.slide!.items) expect(a.say.toLowerCase(), `L${n} ${it}`).toContain(norm(it).replace(/23b/, "twenty-three b"));
      expect(a.subtitleEn).toBe(a.say);
    }
    expect(seg(845, 19).say).toContain("Opinion, reason, example.");
    // L996 クイズの 黒板: A も B も 1ぎょう（A だけ 長くて こたえが わかる のを やめた）
    expect(seg(996, 17).slide!.items).toEqual(["Could I have a blanket, please?", "Could I have some water, please?"]);
    expect(seg(905, 18).slide!.items[0]).toContain("candlelight");
    expect(seg(985, 19).say).toMatch(/^It's B! My voice goes down on the last thing\./);
  });

  it("ロールプレイ: Me too の さかさま・どちらでも おなじ だめだし・くりかえし", () => {
    expect(replies(16)).toContain("You too? Yay! Woof!");
    expect(replies(125)).toContain("You too? Here's some jam!");
    expect(replies(31).some((r) => r.startsWith("Me too! Books"))).toBe(false);
    expect(replies(1194).filter((r) => r.includes("a little fast"))).toEqual([]);
  });

  it("ロールプレイ: へんじの さいごの しつもんに こたえる ばんが ある（または しつもんを しない）", () => {
    for (const n of [1038, 663, 635, 715, 827, 1102]) {
      const turns = rp(n).turns;
      turns.forEach((t, i) => {
        for (const a of t.answers) {
          // さいごの ターン、または つぎの ターンが おなじ しつもんを する ときは、へんじを しつもんで おわらせない
          if (i === turns.length - 1 || n === 1038 || n === 663 || n === 827 || n === 1102) expect(a.reply.en.trim().endsWith("?"), `L${n} ${a.reply.en}`).toBe(false);
        }
      });
    }
    expect(rp(583).turns.flatMap((t) => t.answers.map((a) => a.en))).toContain("Sure! I had a great time here.");
  });

  it("L365・L693・L221・L732・L834・L269・L421・L319・L1069", () => {
    expect(seg(365, 8).say).toContain("But have becomes has!");
    const l693 = lesson(693).conversation!.lines;
    expect(l693[1].en).toBe("Star Station, please.");
    expect(seg(693, 6).say).toContain("Kiko says, Star Station, please.");
    const l221 = lesson(221).conversation!.lines;
    expect(l221.find((l) => l.en === "We have many hot springs!")?.speaker).toBe("Birimo");
    expect(l221.filter((l) => l.en === "We have many hot springs!")).toHaveLength(1);
    expect(JSON.stringify(rp(732))).not.toContain("gold crown");
    expect(lesson(732).conversation!.sceneJa).toContain("ガラスの はこ");
    expect(JSON.stringify(rp(834))).toContain("my face gets stiff");
    expect(replies(269)).not.toContain("Paintings! You're an artist!");
    expect(replies(421)).toEqual(expect.arrayContaining(["Yes! It's moving like the sea!", "Don't worry! I've got it!"]));
    expect(JSON.stringify(rp(319))).toContain("Can I try it on?");
    expect(seg(1069, 5).say).not.toContain("Bow down");
    expect(lesson(163).tpr.find((t) => t.en === "Go up the stairs.")!.emoji).toBe("⬆️");
    expect(lesson(598).conversation!.lines[6].speaker).toBe("Riko");
  });
});

describe("ループ 178: かなモードの うごきの クイズ", () => {
  it("選択肢に 漢字が なければ 選択肢の ことばは のこす（解説は かな）", () => {
    let kept = 0;
    for (const l of LESSONS.filter((x) => x.lessonNo > 400 && x.lessonNo <= 800)) {
      const steps = buildLessonFlow(l, l.lessonNo, { kana: true });
      for (const q of step(steps, "quiz").questions) {
        if (q.type !== "tpr_reflex") continue;
        expect(kanjiAllLearned(q.explanationJa ?? "", 0), `L${l.lessonNo}`).toBe(true);
        if ((q.choices ?? []).some((c) => /[\p{Script=Hiragana}\p{Script=Katakana}]/u.test(c.label))) kept++;
      }
    }
    expect(kept).toBeGreaterThan(0);
  });
});
