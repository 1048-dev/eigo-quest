/**
 * 改善ループ 52: 1日の 回数を つかいきった 子の マップ・おたからの おしらせは 1日 1回だけ きめる・おたからの コインは 1回だけ・
 * さいしょの タップで 声の じゅんび・うごきを へらす 設定・ハイライトが 2つ いっしょに すすまない。
 * DB と <audio> は にせもの（音は 出ない）。
 */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { FakeDb } from "./helpers/fakePrisma";

const db = new FakeDb();
vi.mock("@/lib/db", () => ({ prisma: db.client(), isDbUp: async () => true, markDbDown: () => {} }));
vi.mock("@/lib/auth", () => ({ currentUserId: async () => "c1", resolveLearner: async () => ({ userId: "c1", kind: "child" }), DEMO_USER_ID: "demo-user" }));

const mapRoute = await import("@/app/api/map/route");
const { MapResponseSchema } = await import("@/lib/api/contracts");
const { startTest, submitTest, getOrCreateTreasureAlert } = await import("@/lib/services/progressService");
const { dayRng, decideTreasureAlert } = await import("@/lib/domain/treasureAlert");
const { itemsOfLesson, getLesson } = await import("@/lib/curriculum");
const { localDate } = await import("@/lib/domain/dates");
const { stageTapNote } = await import("@/components/map/WorldMap");
const { companionLine } = await import("@/lib/game/companion");

const today = localDate(new Date());
function setup(limit: number | null, doneToday: number[]) {
  db.reset();
  db.table("parent").push({ id: "p1", email: "a@b.jp", settings: limit == null ? {} : { dailyLessonLimits: { c1: limit } } });
  db.table("user").push({ id: "c1", parentId: "p1", nickname: "タロウ", streakDays: 0, longestStreak: 0, lastStudyDate: null, coins: 0, totalCoinsEarned: 0 });
  for (const n of doneToday) db.table("lessonProgress").push({ userId: "c1", lessonNo: n, status: "COMPLETED", completedOn: today });
}
const getMap = async () => MapResponseSchema.parse(await (await mapRoute.GET(new Request("http://x/api/map") as never, undefined as never)).json());

afterEach(() => { vi.unstubAllGlobals(); vi.useRealTimers(); });

describe("1日の 回数を つかいきった 子の マップ", () => {
  it("つかいきった → dayDone・つぎは まだ Lesson 3。のこって いる・制限なし → なし", async () => {
    setup(2, [1, 2]);
    const m = await getMap();
    expect(m.offline).toBeFalsy();
    expect(m.dayDone).toBe(true);
    expect(m.current).toMatchObject({ type: "LESSON", lessonNo: 3 });
    setup(3, [1, 2]);
    expect((await getMap()).dayDone).toBeUndefined();
    setup(null, [1, 2]);
    expect((await getMap()).dayDone).toBeUndefined();
  });

  it("🌙 の ことば: すすめる レッスンが ない ときは「すすめるよ」と いわない", () => {
    const n = { type: "CHECK", status: "WAIT_TOMORROW" } as const;
    expect(stageTapNote(n)).toContain("すすめるよ");
    expect(stageTapNote(n, false)).toContain("あした");
    expect(stageTapNote(n, false)).not.toContain("すすめるよ");
  });

  it("ビリモ: レッスンに さそわない。ふくしゅうクエストは いままで どおり・かなモードに 漢字は ない", () => {
    const base = { playerName: "タロウ", streakDays: 9, coins: 0, lessonsCleared: 2, dayDone: true };
    const l = companionLine({ ...base, current: { type: "LESSON", status: "AVAILABLE", lessonNo: 3 }, kana: true });
    expect(l.text).toContain("ここまで");
    expect(l.text).not.toMatch(/[一-龠]/);
    expect(companionLine({ ...base, current: { type: "CHECK", status: "AVAILABLE", lessonNo: 1 } }).text).toContain("復習クエスト");
  });
});

describe("おたからの おしらせ", () => {
  const c = { lessonNo: 2, avgRetrievability: 0.7, itemIds: ["a"] };
  const decide = (seed: number) => decideTreasureAlert({ candidates: [c], alreadyOfferedToday: false, rng: dayRng(seed) }).show;

  it("おなじ 子・おなじ 日は なんど ひらいても おなじ。日が かわると 出る 日と 出ない 日が ある", async () => {
    const item = itemsOfLesson(getLesson(1)!)[0].id;
    const shows: boolean[] = [];
    for (let d = 0; d < 30; d++) {
      const now = new Date(Date.UTC(2026, 11, 1 + d, 3));
      const seen = new Set<boolean>();
      for (let i = 0; i < 8; i++) {
        setup(null, [1, 2, 3]);
        // すこし わすれかけ（いそぎでは ない）に なる 日数を えらぶ
        db.table("itemMemory").push({ userId: "c1", itemId: item, stability: 3, difficulty: 5, reviewCount: 1, lapses: 0, lastReviewedAt: new Date(now.getTime() - 14 * 86_400_000), accuracyEwma: 1 });
        seen.add((await getOrCreateTreasureAlert("c1", now)).show);
      }
      expect(seen.size).toBe(1);
      shows.push([...seen][0]);
    }
    expect(new Set(shows).size).toBe(2);
  });

  it("だいたい 6わりの 日に 出る（いそぎは いつも）", () => {
    const n = Array.from({ length: 1000 }, (_, i) => decide(i)).filter(Boolean).length;
    expect(n).toBe(600);
    expect(decideTreasureAlert({ candidates: [{ ...c, avgRetrievability: 0.3 }], alreadyOfferedToday: false, rng: dayRng(999) }).show).toBe(true);
  });

  it("クリアした おたからを もういちど だしても コインは ふえない", async () => {
    setup(null, [1, 2, 3, 4]);
    const itemIds = itemsOfLesson(getLesson(2)!).slice(0, 6).map((i) => i.id);
    db.table("reviewAlert").push({ id: "al1", userId: "c1", lessonNo: 2, itemIds, status: "OFFERED", offeredOn: today, createdAt: new Date(), expiresAt: new Date(Date.now() + 3_600_000) });
    const t = await startTest("c1", "treasure-2", { reviewAlertId: "al1" });
    if (!t.ok) throw new Error(t.reasonJa);
    const send = (ms: number) => submitTest("c1", { assessmentId: "treasure-2", seed: t.seed, reviewAlertId: "al1", answers: t.questions.map((q) => ({ questionId: q.id, value: q.type === "speak" ? "1" : q.answer, responseMs: ms })) });
    const first = await send(100);
    const second = await send(200);
    if (!first.ok || !second.ok) throw new Error("submit");
    expect(first.passed).toBe(true);
    expect(first.reward.total).toBeGreaterThan(0);
    expect(second.passed).toBe(true);
    expect(second.reward.total).toBe(0);
  });
});

describe("声と うごき", () => {
  class FakeAudio {
    static all: FakeAudio[] = [];
    static plays: string[] = [];
    src = ""; muted = false; preload = ""; playbackRate = 1; defaultPlaybackRate = 1; currentTime = 0; duration = NaN; paused = true;
    private ok: (() => void)[] = [];
    constructor() { FakeAudio.all.push(this); }
    play() { this.paused = false; FakeAudio.plays.push(this.src.slice(0, 14)); return new Promise<void>((r) => { this.ok.push(r); }); }
    pause() { this.paused = true; }
    begin() { for (const r of this.ok.splice(0)) r(); }
  }
  const listeners = new Map<string, ((e?: unknown) => void)[]>();
  const fire = (t: string) => { for (const f of [...(listeners.get(t) ?? [])]) f(); };
  const load = async () => {
    vi.resetModules();
    listeners.clear();
    FakeAudio.all = []; FakeAudio.plays = [];
    vi.stubGlobal("window", {
      speechSynthesis: {},
      addEventListener: (t: string, f: () => void) => listeners.set(t, [...(listeners.get(t) ?? []), f]),
      removeEventListener: (t: string, f: () => void) => listeners.set(t, (listeners.get(t) ?? []).filter((x) => x !== f)),
    });
    vi.stubGlobal("Audio", FakeAudio);
    vi.stubGlobal("fetch", async () => new Response("", { status: 404 }));
    return import("@/lib/speech/ttsAudio");
  };
  const tick = () => new Promise((r) => setTimeout(r, 0));

  it("さいしょの click でも 音を けした じゅんびを 1回だけ する", async () => {
    await load();
    fire("pointerdown");
    FakeAudio.all[0].begin();
    await tick();
    fire("click");
    expect(FakeAudio.plays).toEqual(["data:audio/wav", "data:audio/wav"]);
    expect(FakeAudio.all[0].muted).toBe(true);
    FakeAudio.all[0].begin();
    await tick();
    expect(FakeAudio.all[0].muted).toBe(false);
    fire("click");
    expect(FakeAudio.plays.length).toBe(2);
  });

  it("じゅんびが おわるのが おくれても、もう ながれて いる 声を とめない", async () => {
    const { playTtsUrl } = await load();
    fire("click");
    void playTtsUrl("/tts/a.mp3");
    FakeAudio.all[0].begin();
    await tick();
    expect(FakeAudio.all[0].paused).toBe(false);
    expect(FakeAudio.all[0].muted).toBe(false);
    expect(FakeAudio.all[0].src).toContain("a.mp3");
  });

  it("うごきを へらす 設定 → すぐ その 場所へ。ふだん・わからない ときは なめらか", async () => {
    const { scrollBehavior } = await import("@/lib/device/motion");
    vi.stubGlobal("window", { matchMedia: () => ({ matches: true }) });
    expect(scrollBehavior()).toBe("auto");
    vi.stubGlobal("window", { matchMedia: () => ({ matches: false }) });
    expect(scrollBehavior()).toBe("smooth");
    vi.stubGlobal("window", {});
    expect(scrollBehavior()).toBe("smooth");
  });

  describe("ハイライト", () => {
    beforeEach(() => { vi.useFakeTimers(); });
    it("声が おそく はじまっても 1つずつ まえへ（もどったり とんだり しない）", async () => {
      let ut: { onstart?: () => void; onend?: () => void } = {};
      vi.resetModules();
      vi.stubGlobal("window", { addEventListener() {}, speechSynthesis: { getVoices: () => [], speak: (u: typeof ut) => { ut = u; }, cancel() {}, speaking: false } });
      vi.stubGlobal("SpeechSynthesisUtterance", class { constructor(public text: string) {} });
      const { speakTracked } = await import("@/lib/speech/tts");
      const seen: number[] = [];
      speakTracked("Haru sees a little yellow friend.", 1, (i) => seen.push(i));
      await vi.advanceTimersByTimeAsync(1600); // 保険の ハイライトが はじまる
      expect(seen.length).toBeGreaterThan(0);
      seen.length = 0;
      ut.onstart?.();
      await vi.advanceTimersByTimeAsync(6000);
      expect(seen.filter((i) => i >= 0)).toEqual([0, 1, 2, 3, 4, 5]);
    });
  });
});
