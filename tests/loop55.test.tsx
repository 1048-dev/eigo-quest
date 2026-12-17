/**
 * 改善ループ 55
 *  - アリーナの 画面: はじめの 1か月（1つも ひらいて いない）に「どうすれば ひらくか」を 出す・コインの さそいを 出さない
 *  - 月の レポート（PDF）: 12月に ひらく 11月の レポートに「今月」「来月」「同封」と 書かない
 *  - ガチャ: 2かいめの モンスターに「あたらしい なかま」と いわない
 *  - チャンツ・おはなし: まえの 回の おわりが あとから とどいても、いまの 画面を かえない
 *  - シールちょう: シールの 一覧が まだ・とどかない ときに「0まい」と いわない
 */
import { beforeEach, describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { readFileSync } from "node:fs";
import { mount } from "./helpers/miniRender";
import { ASSESSMENTS, ALL_ITEMS } from "@/lib/curriculum";
import { listArenas } from "@/lib/domain/arena";
import { summonedLine } from "@/lib/game/companion";
import { buildMonthlyReport } from "@/lib/report/monthlyReport";
import { basicReportPdf } from "@/lib/report/pdf";
import { ArenaList } from "@/components/arena/ArenaList";

// 読み上げと おくる ところだけ かわりに（おわる じゅんばんを テストで きめる）
const plays: ((completed: boolean) => void)[] = [];
const sends: ((r: unknown) => void)[] = [];
vi.mock("@/components/library/ReadAlong", () => ({
  ReadAlongText: () => null,
  useReadAloud: () => ({ lineIdx: -1, wordIdx: -1, playing: false, yourTurn: true, play: () => new Promise((ok) => plays.push(ok)), stop: () => {}, sayWord: () => {} }),
}));
vi.mock("@/lib/library/client", () => ({ finishActivity: () => new Promise((ok) => sends.push(ok)) }));
const { ChantView } = await import("@/components/library/ChantView");
const { StoryView } = await import("@/components/library/StoryView");
const { loadStory, loadChant } = await import("@/lib/library/catalog");
const { emptyLibrary } = await import("@/lib/library/localLibrary");

const tick = () => new Promise((r) => setTimeout(r, 0));
const state = { reachedLesson: 1200, offline: false, coins: 0, rewardedToday: false, dailyCoins: 5, local: emptyLibrary() };
const finish = (messageJa: string) => ({ completed: true, stampedNow: true, coinsAwarded: 5, messageJa });
beforeEach(() => { plays.length = 0; sends.length = 0; });

describe("アリーナの 画面", () => {
  const html = (passed: string[]) => renderToStaticMarkup(<ArenaList arenas={listArenas(ASSESSMENTS, new Map(passed.map((p) => [p, "2026-12-01"]))) as never} offline={false} />);
  it("1つも ひらいて いない → L30 の ボスの あんないと マップへ。「もらえるビリ」は 出ない", () => {
    const h = html([]);
    expect(h).toContain("アンブラ・ドラゴン");
    expect(h).toContain('href="/map"');
    expect(h).toContain("Lesson 30 の ボスを たおすと ひらくよ");
    expect(h).not.toContain("もらえるビリ");
    expect(h).not.toContain("なんどでも ちょうせんOK");
    expect(h).not.toContain("/test/");
  });
  it("ひらいたら いままで どおり。つぎの アリーナは どの ボスか わかる", () => {
    const h = html(["boss-1-30"]);
    expect(h).toContain("もらえるビリ");
    expect(h).toContain("/test/arena-1-30?mode=MIXED");
    expect(h).not.toContain("アンブラ・ドラゴン");
    expect(h).toContain("Lesson 60 の ボスを たおすと ひらくよ");
    expect(h).not.toContain("Lesson 30 の ボスを たおすと");
  });
});

describe("月の レポート（PDF）", () => {
  /** かんたんな PDF の 文字（16進の UTF-16BE）を もどす */
  const textOf = (pdf: Buffer) => [...pdf.toString("latin1").matchAll(/<([0-9a-f]+)> Tj/g)]
    .map((m) => (m[1]!.match(/.{4}/g) ?? []).map((h) => String.fromCharCode(parseInt(h, 16))).join("")).join("\n");
  const report = (done: number) => buildMonthlyReport({
    child: { id: "c", nickname: "はる", streakDays: 4, longestStreak: 12, lastStudyDate: "2026-11-30" },
    month: "2026-11",
    completedLessons: new Map(Array.from({ length: done }, (_, i) => [i + 1, "2026-11-20"])),
    attempts: [{ assessmentId: "mini-1-5", passed: true, takenOn: "2026-11-21" }],
    mastery: { scores: { SCHOOL_TEST: 70, PHONICS: 50, LISTENING: 60, SPEAKING: 20, VOCABULARY: 80, WRITING: 40 } as never, overall: 55, coverage: 5, weakestItemIds: ALL_ITEMS.slice(0, 3).map((i) => i.id) },
    words: new Map(),
    now: new Date("2026-12-01T01:00:00Z"),
  });
  it("11月の レポート → 「11月のレッスン」。いつ ひらいても まちがえない", () => {
    const t = textOf(basicReportPdf(report(12)));
    expect(t).toContain("11月のレッスン");
    expect(t).toContain("合格したテスト（11月） 1");
    expect(t).toContain("これからの 予定（Lesson 13 から）");
    expect(t).not.toMatch(/今月|来月|同封/);
    expect(textOf(basicReportPdf(report(1200)))).not.toMatch(/今月|来月|同封/);
  });
});

describe("ガチャの ひとこと", () => {
  it("はじめて → あたらしい なかま・2かいめ → また あえた。かなに 漢字は ない", () => {
    expect(summonedLine({ stars: 1, isNew: true, kana: true })).toContain("あたらしい なかま");
    for (const kana of [true, false]) expect(summonedLine({ stars: 1, isNew: false, kana })).toMatch(/また (あえた|会えた)|また会えた/);
    for (const stars of [1, 3]) for (const isNew of [true, false]) expect(summonedLine({ stars, isNew, kana: true })).not.toMatch(/[一-龠]/);
  });
});

describe("まえの 回が あとから おわる", () => {
  it("チャンツ: とめて もういちど「まねっこ」→ まえの 回の おわりで「きみの ばん」が きえない", async () => {
    const chant = (await loadChant("c-01"))!;
    const ui = mount(ChantView, { chant, state: state as never });
    ui.click("まねっこ");
    ui.click("まねっこ"); // とめて すぐ もういちど
    plays[0]!(false); // まえの 回が いま おわる
    await tick();
    expect(ui.text()).toContain("きみの ばん");
    plays[1]!(true);
    await tick();
    expect(ui.text()).not.toContain("きみの ばん");
    sends[0]!(finish("スタンプ ゲット"));
    await tick();
    expect(ui.text()).toContain("スタンプ ゲット");
  });

  it("おはなし: きろくを まつ あいだに もういちど よむ → まえの けっかは つぎの けっかに 出ない", async () => {
    const story = (await loadStory("s1-01"))!;
    const ui = mount(StoryView, { story, state: state as never });
    const quiz = async () => {
      ui.click("クイズに こたえる");
      (ui.child("StoryQuiz")!.onDone as (a: number[]) => void)(story.questions.map((q) => q.answer));
      await tick();
    };
    await quiz();
    ui.click("もういちど よむ");
    await quiz();
    sends[0]!(finish("まえの けっか"));
    await tick();
    expect(ui.text()).not.toContain("まえの けっか");
    sends[1]!(finish("いまの けっか"));
    await tick();
    expect(ui.text()).toContain("いまの けっか");
  });
});

describe("シールちょう", () => {
  it("一覧が まだ → よみこみちゅう・読めない → わけを 出す（ページの コードを 見る だけ）", () => {
    const src = readFileSync("src/app/stickers/page.tsx", "utf8");
    expect(src).toContain("if (!cleared || !stickers) return");
    expect(src).toMatch(/stickers\.length === 0\) return <AwayCard testId="load-failed"/);
  });
});
