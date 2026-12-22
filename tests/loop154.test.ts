/**
 * 改善ループ 154:
 *  1. 1・2年（かなモード）の 子は L420 を こえても 力だめしは ステージ1（タイプなし）
 *  2. アリーナの「ひっき」は かなモードの 子に 出さない
 *  3. 力だめしの AI さいてんは SDK の やりなおし なし（ブラウザの 45秒に まにあう）
 *  4. テストの 402（プランが おわった）は「じゅんびちゅう…」で とまらない
 *  5. おためしから ひきついだ 時刻は いまより あとに しない
 *  6. レポート PDF の 名前: 国旗・キーキャップ・タグの 絵文字も けす・「お子さま さん」に しない
 *  7. ランキングの コインは「さいきん 7にち」・まちがい れんしゅうの ほめことば
 *  8. クイズの スライドに こたえ だけを 出さない（A・B の 2つ）
 *  9. L284 の ポニー・L135 の class/club・L1127 の ロールプレイ・L210 の「こちらは」
 */
import { readFileSync, readdirSync } from "node:fs";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { FakeDb } from "./helpers/fakePrisma";

const db = new FakeDb();
vi.mock("@/lib/db", () => ({ prisma: db.client(), isDbUp: async () => true, markDbDown: () => {} }));

const { getYearlyStatus } = await import("@/lib/services/yearlyService");
const { nameForPdf, childLabelForPdf } = await import("@/lib/report/pdf");

const src = (p: string) => readFileSync(p, "utf8");
const NOW = new Date("2026-12-22T03:00:00Z");

function child(id: string, schoolGrade: number | null, reached: number) {
  db.table("user").push({ id, nickname: id, parentId: "p1", isTrial: false, schoolGrade, createdAt: NOW });
  for (let i = 1; i <= reached; i++) db.table("lessonProgress").push({ userId: id, lessonNo: i, status: "COMPLETED" });
}

describe("1. 力だめしの ステージ", () => {
  beforeEach(() => db.reset());
  it("2年の 子が L430 → ステージ1", async () => {
    child("a", 2, 430);
    expect((await getYearlyStatus("a", NOW)).stage).toBe(1);
  });
  it("3年の 子が L430 → ステージ2（いままでどおり）", async () => {
    child("b", 3, 430);
    expect((await getYearlyStatus("b", NOW)).stage).toBe(2);
  });
  it("学年の ない 子は レッスンで きめる（L430 → ステージ2）", async () => {
    child("c", null, 430);
    expect((await getYearlyStatus("c", NOW)).stage).toBe(2);
  });
});

describe("2〜4. 画面と AI", () => {
  it("アリーナの ひっきは かなモードで 出さない", () => {
    const s = src("src/components/arena/ArenaList.tsx");
    expect(s).toContain("useKanaMode()");
    expect(s).toMatch(/noWriting = \(end: number\) => kanaKid \|\| gradeBand\(end\) === "listen"/);
  });
  it("AI さいてんは やりなおさない", () => {
    expect(src("src/lib/yearly/aiScoring.ts")).toContain("{ timeout: 25_000, maxRetries: 0 }");
  });
  it("otherChild（プランが おわった）は session より さきに 見る", () => {
    const s = src("src/components/test/TestRunner.tsx");
    const other = s.indexOf("if (otherChild) return <OtherChildCard");
    const wait = s.indexOf("if (!session) return <p");
    expect(other).toBeGreaterThan(0);
    expect(other).toBeLessThan(wait);
  });
  it("ひきついだ 時刻は いまより あとに しない", () => {
    const s = src("src/lib/services/trialCarryService.ts");
    expect(s).toContain("createdAt: notAfter(atNoonJst(t.takenOn), now)");
    expect(s).toContain("completedAt: notAfter(atNoonJst(l.completedOn), now)");
  });
});

describe("6. PDF の 名前", () => {
  it("国旗・キーキャップ・タグの 絵文字", () => {
    expect(nameForPdf("けん🇯🇵")).toBe("けん");
    expect(nameForPdf("ゆい1️⃣")).toBe("ゆい1");
    expect(nameForPdf("そら🏴󠁧󠁢󠁥󠁮󠁧󠁿")).toBe("そら");
  });
  it("絵文字 だけなら「お子さま」（さん なし）", () => {
    expect(childLabelForPdf("🌸🌸")).toBe("お子さま");
    expect(childLabelForPdf("ゆい")).toBe("ゆい さん");
  });
});

describe("7. ことば", () => {
  it("ランキングは「さいきん 7にちの コイン」", () => {
    const s = src("src/app/ranking/page.tsx");
    expect(s).toContain("さいきん なのかかんの コイン"); // loop159: かなの 子は「ななにち」と よむ ので なのかかん
    expect(s).not.toContain(">こんしゅうの コイン<");
  });
  it("まちがい れんしゅうは「ぜんぶ できたね」", () => {
    const s = src("src/components/test/WrongPractice.tsx");
    expect(s).toContain("ぜんぶ できたね！ すごい！");
    expect(s).not.toContain("ぜんぶ いえたね");
  });
});

type Seg = { kind: string; say?: string; subtitleJa?: string; slide?: { title?: string; items?: string[] } };
type Lesson = { lessonNo: number; teacher: { segments: Seg[] }; conversation?: { rolePlay?: { turns: { partner: { en: string }; answers: { ja: string }[] }[] } } };
const lessons = new Map<number, Lesson>();
for (const f of readdirSync("content/curriculum/worlds").filter((x) => x.endsWith(".json"))) {
  const j = JSON.parse(src(`content/curriculum/worlds/${f}`));
  for (const l of (j.lessons ?? j) as Lesson[]) lessons.set(l.lessonNo, l);
}

describe("8. クイズの スライド", () => {
  it.each([
    [788, 18, ["Washing your hands is important.", "Wash your hands is important."]],
    [1010, 17, ["Thank you for finding my passport.", "I'm afraid my passport is broken."]],
    [1058, 16, ["at night", "at lunchtime"]],
    [210, 18, ["When is your birthday?", "What do you have on Thursday?"]],
    [782, 18, ["What's wrong?", "What's for lunch?"]],
  ])("L%i の クイズは A・B の 2つ", (n, i, items) => {
    expect(lessons.get(n)!.teacher.segments[i].slide?.items).toEqual(items);
  });
  it("こたえの スライドと おなじ 1行 だけの クイズは 300 より ずっと すくない（まえは 251）", () => {
    let same = 0;
    for (const l of lessons.values()) {
      const S = l.teacher.segments;
      for (let i = 0; i < S.length - 1; i++) {
        const s = S[i];
        if (s.kind !== "check" || !/quiz|クイズ/i.test(s.slide?.title ?? "")) continue;
        const items = s.slide?.items ?? [];
        if (items.length === 1 && JSON.stringify(items) === JSON.stringify(S[i + 1].slide?.items)) same++;
      }
    }
    expect(same).toBeLessThan(120);
  });
});

describe("9. ないよう", () => {
  it("L284: ポニーは およげない と いわない", () => {
    const s = lessons.get(284)!.teacher.segments[18];
    expect(s.say).not.toContain("およげない");
    expect(s.subtitleJa).not.toContain("およげない");
  });
  it("L135: class と club は おわり だけで なく まんなかの 音も ちがう", () => {
    expect(lessons.get(135)!.teacher.segments[4].say).toContain("まんなかの おとと おわりの おとが ちがうね");
  });
  it("L1127: 説得された ともだちは「いく かちが あった？」と きかない", () => {
    // ループ 161: 「How do you feel?」→「Totally!」が あわない ので「It was so worth it! Don't you think?」に
    const p = lessons.get(1127)!.conversation!.rolePlay!.turns[3].partner.en;
    expect(p).toContain("You were right.");
    expect(p).not.toContain("Was it worth it?");
  });
  it("L210: ひとを しょうかい するのは「こちらは」", () => {
    for (const a of lessons.get(210)!.conversation!.rolePlay!.turns[4].answers) expect(a.ja.startsWith("こちらは ")).toBe(true);
  });
});
