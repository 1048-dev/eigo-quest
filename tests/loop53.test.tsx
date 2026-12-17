/**
 * 改善ループ 53
 *  - 日本語の キーボードを かえられない 子が とまらない（レッスンの 書きとり・テストの 書く もんだい）
 *  - 書きとり: おなじ まちがいで Enter を なんども おしても きろくは 1つ
 *  - あした ひらく ふくしゅうクエスト: すすめる レッスンが ない ときは「すすめるよ」と いわない
 */
import type { ReactElement } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { FakeDb } from "./helpers/fakePrisma";
import { mount } from "./helpers/miniRender";

const db = new FakeDb();
vi.mock("@/lib/db", () => ({ prisma: db.client(), isDbUp: async () => true, markDbDown: () => {} }));

const { getLesson, itemsOfLesson } = await import("@/lib/curriculum");
const { SchoolExpressions } = await import("@/components/lesson/LessonSteps");
const { QuestionView } = await import("@/components/test/QuestionView");
const { KEYBOARD_HINT_JA } = await import("@/lib/grading/localGrader");
const { canTakeGateTest } = await import("@/lib/domain/progression");
const { startTest } = await import("@/lib/services/progressService");
const { localDate } = await import("@/lib/domain/dates");

beforeEach(() => { db.reset(); vi.stubGlobal("fetch", async () => { throw new Error("電波なし"); }); });

type Log = { itemId: string; correct: boolean };
/** 5・6年の 書きとり（学校の 文が 2つ いじょう ある レッスン） */
function writing() {
  for (let n = 801; n <= 1200; n++) {
    const items = itemsOfLesson(getLesson(n)!).filter((i) => i.schoolCore);
    if (items.length < 2) continue;
    let logs: Log[] = [];
    const el = SchoolExpressions({ items, testPoints: [], mode: "sentence", onDone: ((l: Log[]) => { logs = l; }) as never }) as ReactElement<never>;
    const view = mount(el.type as never, el.props as object);
    return { items, view, logs: () => { (view.child("NextBtn")!.onClick as () => void)(); return logs; } };
  }
  throw new Error("書きとりの レッスンが ない");
}

describe("レッスンの 書きとり", () => {
  it("日本語の まま → しらせと「つぎ」。つぎの 文へ すすめて、まちがいの きろくは ない", async () => {
    const { items, view, logs } = writing();
    expect(view.has("つぎ")).toBe(false);
    view.type("いぬ");
    await view.submit();
    expect(view.text()).toContain(KEYBOARD_HINT_JA);
    view.click("つぎ");
    expect(view.text()).toContain(`かいてみよう：「${items[1].ja}」`);
    expect(view.text()).not.toContain(KEYBOARD_HINT_JA);
    expect(logs()).toEqual([]);
  });

  it("まちがいの まま Enter を 3回 → きろくは 1つ。書きなおすと また さいてん できる", async () => {
    const { items, view, logs } = writing();
    view.type("zzz");
    for (let i = 0; i < 3; i++) await view.submit();
    expect(logs().map((l) => l.correct)).toEqual([false]);
    expect(view.disabled("さいてん")).toBe(true);
    view.type(items[0].text);
    expect(view.disabled("さいてん")).toBe(false);
    for (let i = 0; i < 3; i++) await view.submit();
    expect(logs().map((l) => l.correct)).toEqual([false, true]);
  });
});

describe("テストの 書く もんだい", () => {
  const make = () => {
    const sent: string[] = [];
    const q = { id: "q1", type: "spell", skill: "WRITING", promptJa: "えいごで かこう", audioKey: "a1" };
    return { sent, view: mount(QuestionView as never, { q, onAnswer: (a: { value: string }) => sent.push(a.value) }) };
  };
  it("日本語の まま → こたえに しない。「こたえないで つぎへ」が 出て、すすめる", async () => {
    const { sent, view } = make();
    expect(view.has("こたえないで つぎへ")).toBe(false);
    view.type("いぬ");
    await view.submit();
    expect(sent).toEqual([]);
    view.click("こたえないで つぎへ");
    expect(sent).toEqual([""]);
  });
  it("英語に なおすと きえて、ふつうに こたえられる", async () => {
    const { sent, view } = make();
    view.type("いぬ");
    await view.submit();
    view.type("dog");
    expect(view.has("こたえないで つぎへ")).toBe(false);
    await view.submit();
    expect(sent).toEqual(["dog"]);
  });
});

describe("かいわ（ループ 51 の なおしを じっさいに おして たしかめる）", () => {
  it("日本語 → しらせ だけで 回数は へらない。おなじ ものを もういちど おくると すすむ", async () => {
    const { ConversationStep } = await import("@/components/lesson/ConversationStep");
    const view = mount(ConversationStep as never, {
      lessonNo: 450, conversation: getLesson(450)!.conversation, items: [], onDone: () => {},
      initial: { started: true, bubbles: [{ role: "ai", text: "Hello!" }], suggestions: ["I like dogs."] },
    });
    expect(view.text()).toContain("🗣️ 0/6");
    view.type("いぬが すき");
    await view.submit();
    expect(view.text()).toContain(KEYBOARD_HINT_JA);
    expect(view.text()).toContain("🗣️ 0/6");
    await view.submit();
    expect(view.text()).toContain("🗣️ 1/6");
    expect(view.text()).not.toContain(KEYBOARD_HINT_JA);
  });
});

describe("あした ひらく ふくしゅうクエスト", () => {
  const today = localDate(new Date());
  const start = async (limit: number | null, done: number[]) => {
    db.reset();
    db.table("parent").push({ id: "p1", email: "a@b.jp", settings: limit == null ? {} : { dailyLessonLimits: { c1: limit } } });
    db.table("user").push({ id: "c1", parentId: "p1", nickname: "タロウ" });
    for (const n of done) db.table("lessonProgress").push({ userId: "c1", lessonNo: n, status: "COMPLETED", completedOn: today });
    const r = await startTest("c1", "check-1", {});
    if (r.ok) throw new Error("ひらいて しまった");
    return r.reasonJa!;
  };
  it("回数が のこって いる・制限なし → すすめるよ。つかいきった・つぎが まとめテスト → いわない", async () => {
    expect(await start(null, [1, 2])).toContain("すすめるよ");
    expect(await start(3, [1, 2])).toContain("すすめるよ");
    for (const s of [await start(2, [1, 2]), await start(null, [1, 2, 3, 4, 5])]) {
      expect(s).toContain("あした");
      expect(s).not.toContain("すすめるよ");
    }
  });
  it("まだ やって いない レッスンの クエストは いままで どおり", () => {
    expect(canTakeGateTest([{ key: "T-check-1", type: "CHECK", lessonNo: 1, assessmentId: "check-1", world: 1, status: "LOCKED" }], "check-1", true).reasonJa).toContain("クリアすると");
  });
});
