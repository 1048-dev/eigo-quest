/**
 * 改善ループ 177:
 *  1. カードの あそびかた: (n-1+week)%3 は 週が かわっても おなじ（ボスの 日は いつも mystery・find は 4日め だけ）→ (n-1)%3
 *  2. エマせんせいが いったら: ビリモの ひっかけが、エマせんせいが いった おなじ めいれいの となりに こない
 *  3. えさがし: きく じゅんばんが いつも 2・4・6・1・3・5 ばんめ → findOrder（id で きまる まぜかた）
 *  4. えさがし: ことばが めいれいの なかに ある（📄 paper と ✂️ Cut the paper.）ものは いっしょに ならべない
 *  5. カード: めいれいと ことばが おなじ 英語（L27 run）なら 1まい
 *  6. かなモード（1・2年）の 子の L401〜: うごきの 選択肢（tpr_reflex）に 漢字を 出さない
 *  7. 5年の こたえ 10（先生が こたえの 文を いう・黒板が こたえ）
 *  8. L333 Is he…? には No, he isn't・L247 きたは ちずの うえ・ロールプレイ L176／L95
 *  9. 黒板・字幕・よみかたの きごう（L95・L1166・L658・L759）
 */
import { execFileSync } from "node:child_process";
import { describe, expect, it } from "vitest";
import { getLesson, itemsOfLesson, LESSONS } from "@/lib/curriculum";
import { buildLessonFlow, wordInside, type LessonStep } from "@/lib/curriculum/questions";
import { emmaSaysRounds, findOrder, lessonVariety, VARIETY_LAST_LESSON } from "@/lib/curriculum/variety";
import { kanjiAllLearned } from "@/lib/kana/gradeKanji";
import { unknownSlideItems } from "@/lib/teacher/timing";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, DEEP_OPS } from "../scripts/loop177-content.mjs";

const lesson = (n: number) => getLesson(n)!;
const seg = (n: number, i: number) => lesson(n).teacher!.segments[i];
const norm = (s: string) => s.toLowerCase().replace(/[’]/g, "'").replace(/[.!?,]+$/g, "");
const step = <K extends LessonStep["kind"]>(steps: LessonStep[], kind: K) => steps.find((s) => s.kind === kind) as Extract<LessonStep, { kind: K }>;
const VARIETY = LESSONS.filter((l) => l.lessonNo <= VARIETY_LAST_LESSON);

describe("ループ 177: あそびかた", () => {
  it("カードの あそびかたは 週ごとに ちがう 曜日に まわる（ボスの 日も 3つ ぜんぶ）", () => {
    const boss = new Set<string>();
    const findDays = new Set<number>();
    for (let n = 2; n <= VARIETY_LAST_LESSON; n++) {
      const v = lessonVariety(n);
      if (v.quiz === "boss_show") boss.add(v.cards);
      if (v.cards === "find") findDays.add((n - 1) % 5);
    }
    expect([...boss].sort()).toEqual(["cards", "find", "mystery"]);
    expect(findDays.size).toBe(5);
  });

  it("エマせんせいが いったら: ひっかけの となりに おなじ めいれいが ない（めいれいが 3つ いじょう）", () => {
    let checked = 0;
    for (const l of VARIETY) {
      const s = step(buildLessonFlow(l), "tpr");
      if (s.game !== "emma_says" || s.itemIds.length < 3) continue;
      const r = emmaSaysRounds(s.itemIds, l.lessonNo);
      r.forEach((x, i) => {
        if (x.who !== "birimo") return;
        expect(r[i - 1]?.id, `L${l.lessonNo}`).not.toBe(x.id);
        expect(r[i + 1]?.id, `L${l.lessonNo}`).not.toBe(x.id);
      });
      checked++;
    }
    expect(checked).toBeGreaterThan(100);
  });

  it("えさがし: きく じゅんばんは いつも おなじ では ない・ことばと めいれいが かさならない", () => {
    const firsts = new Set<number>();
    for (const l of VARIETY) {
      const s = step(buildLessonFlow(l), "flashcards");
      if (s.game !== "find") continue;
      const items = itemsOfLesson(l);
      const finds = s.findIds!.map((id) => items.find((i) => i.id === id)!);
      const order = findOrder(finds);
      expect(findOrder(finds).map((f) => f.id)).toEqual(order.map((f) => f.id));
      expect(order.map((f) => f.id)).not.toEqual(finds.map((f) => f.id));
      expect([...order.map((f) => f.id)].sort()).toEqual([...s.findIds!].sort());
      firsts.add(finds.indexOf(order[0]));
      for (const a of finds) for (const b of finds) expect(wordInside(a.text, b.text), `L${l.lessonNo} ${a.text} / ${b.text}`).toBe(false);
    }
    expect(firsts.size).toBeGreaterThanOrEqual(3);
    expect(wordInside("paper", "Cut the paper.")).toBe(true);
    expect(wordInside("pen", "Open the door.")).toBe(false);
  });

  it("カード: おなじ 英語は 1まい（L27 run・swim・dance）", () => {
    for (const l of VARIETY) {
      const s = step(buildLessonFlow(l), "flashcards");
      const items = itemsOfLesson(l);
      const texts = s.itemIds.map((id) => norm(items.find((i) => i.id === id)!.text));
      expect(new Set(texts).size, `L${l.lessonNo}`).toBe(texts.length);
    }
  });

  it("かなモードの 子（L401〜800）: うごきの 選択肢に 漢字が ない", () => {
    let tpr = 0;
    for (const l of LESSONS.filter((x) => x.lessonNo > 400 && x.lessonNo <= 800)) {
      const steps = buildLessonFlow(l, l.lessonNo, { kana: true });
      const qs = [...step(steps, "quiz").questions, ...step(steps, "speed_listening").rounds.flatMap((r) => r.questions)];
      for (const q of qs) {
        if (q.type === "tpr_reflex") tpr++;
        for (const c of q.choices ?? []) expect(kanjiAllLearned(c.label, 0), `L${l.lessonNo} ${c.label}`).toBe(true);
      }
    }
    expect(tpr).toBeGreaterThan(100);
  });
});

describe("ループ 177: ないよう", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない", () => {
    expect(execFileSync(process.execPath, ["scripts/loop177-content.mjs", "--dry"], { encoding: "utf8" })).toMatch(/dry: 0 かえた/);
  });

  it("どの 黒板も unknownSlideItems に とおる", () => {
    const ns = new Set([...(OPS as [number][]).map(([n]) => n), ...(DEEP_OPS as [number][]).map(([n]) => n)]);
    for (const n of ns) expect(unknownSlideItems(lesson(n)), `L${n}`).toEqual([]);
  });

  it("5年の こたえ: 先生が こたえの 文を いい、黒板に こたえが ある", () => {
    for (const [n, i] of [[950, 20], [825, 19], [896, 19], [853, 19], [985, 19], [978, 19], [977, 19], [979, 19], [972, 20], [910, 20]] as const) {
      const q = seg(n, i - 1), a = seg(n, i);
      const letter = /^It's ([AB])/.exec(a.say)![1];
      const ans = q.slide!.items[letter === "A" ? 0 : 1];
      expect(norm(a.say).includes(norm(ans)) || a.say.toLowerCase().includes(norm(ans)), `L${n}`).toBe(true);
      expect(a.slide!.items.map(norm), `L${n}`).toContain(norm(ans));
      for (const it of a.slide!.items) expect(a.say.toLowerCase(), `L${n} ${it}`).toContain(norm(it));
      expect(a.subtitleEn).toBe(a.say);
    }
  });

  it("L333・L247・ロールプレイ・黒板", () => {
    expect(seg(333, 8).say).not.toContain("If not, say No, I'm not");
    expect(seg(333, 8).say).toContain("No, he isn't.");
    expect(seg(247, 12).say).toContain("On a map, north is up!");
    expect(lesson(247).tpr.find((t) => t.en === "Point north.")!.action).toContain("ちず");
    const rp = (n: number) => JSON.stringify(lesson(n).conversation);
    expect(rp(176)).toContain("Show me your favorite place.");
    expect(rp(95)).toContain("Now we have C, A, T. Cat!");
    expect(seg(95, 7).subtitleEn).not.toContain("says");
    expect(seg(1166, 10).subtitleJa).not.toContain("「di」");
    expect(lesson(658).phonics.tipJa).not.toContain("SEC・");
    expect(seg(759, 10).slide!.items.join(" ")).not.toContain("/");
  });
});
