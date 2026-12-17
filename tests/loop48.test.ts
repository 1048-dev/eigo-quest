/**
 * 改善ループ 48
 *  - きょうの まとめ: よわい 電波でも ブラウザの 声に かわるまで まつ・つぎの 声を さきに とる
 *  - LINE: 返事が 来ない・5xx は おなじ retryKey で 1回だけ 送り直す・待つ 上限が ある
 *  - LINE: その月の あとに 登録した子に 中身が 0 の レポートを 送らない（ひきついだ きろくが あれば 送る）
 *  - 学習レポート PDF: 英語の ことばの とちゅうで 行を かえない
 */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { FakeDb } from "./helpers/fakePrisma";

const db = new FakeDb();
vi.mock("@/lib/db", () => ({ prisma: db.client(), isDbUp: async () => true, markDbDown: () => {} }));

const { getLesson, TOTAL_LESSONS } = await import("@/lib/curriculum");
const { buildRecapScript } = await import("@/lib/recap/script");
const { recapAheadTexts, recapVoiceCapMs } = await import("@/components/recap/RecapPlayer");
const { browserSpeakSafetyMs } = await import("@/lib/speech/tts");
const { noDataMs } = await import("@/lib/speech/ttsAudio");
const { PUSH_TIMEOUT_MS, lineMessagingConfig, pushMessage } = await import("@/lib/line/messaging");
const { deliverToParent } = await import("@/lib/services/monthlyDeliveryService");
const { wrapLines } = await import("@/lib/report/pdf");

describe("きょうの まとめの 声", () => {
  it("1,200 レッスンの ぜんぶの 行で、mp3 が とどかず ブラウザの 声に かわって 読みおわるまで まつ", () => {
    const short: string[] = [];
    for (let n = 1; n <= TOTAL_LESSONS; n++) {
      for (const s of buildRecapScript(getLesson(n)!).segments) {
        if (s.en && recapVoiceCapMs(s.speakMs, true) < noDataMs(true, false) + browserSpeakSafetyMs(s.en, 0.85)) short.push(`L${n} ${s.en}`);
      }
    }
    expect(short).toEqual([]);
  });

  it("ブラウザの 声が ない ときは 20秒も だまって またない", () => {
    expect(recapVoiceCapMs(1000, false)).toBeLessThan(noDataMs(false, false));
  });

  it("つぎの 3つの 英語を さきに とる（声の ない 行は とばす・文が いくつか あれば 文ごと）", () => {
    const segs = [{ en: "apple" }, {}, { en: "banana" }, { en: "Great job! See you tomorrow!" }, {}, { en: "cat" }, { en: "dog" }];
    expect(recapAheadTexts(segs, 0)).toEqual(["banana", "Great job!", "See you tomorrow!", "cat"]);
    expect(recapAheadTexts(segs, 6)).toEqual([]);
  });
});

describe("LINE の push", () => {
  const cfg = lineMessagingConfig({ LINE_MESSAGING_CHANNEL_ACCESS_TOKEN: "t", APP_BASE_URL: "https://example.test" });
  const run = async (...replies: (() => Promise<Response>)[]) => {
    const keys: string[] = [];
    const signals: unknown[] = [];
    const r = await pushMessage(cfg, "U1", [], {
      retryKey: "key-1",
      fetchImpl: async (_url, init) => {
        keys.push((init!.headers as Record<string, string>)["x-line-retry-key"]!);
        signals.push(init!.signal);
        return replies[keys.length - 1]!();
      },
    });
    return { r, keys, signals };
  };
  const down = async (): Promise<Response> => { throw new Error("timeout"); };
  const status = (n: number) => async () => new Response("{}", { status: n });

  it("返事だけ とどかなかった → おなじ key で もういちど → 409（受け付けずみ）は 送れた", async () => {
    const { r, keys, signals } = await run(down, status(409));
    expect(r.ok).toBe(true);
    expect(keys).toEqual(["key-1", "key-1"]);
    expect(signals.every((s) => s instanceof AbortSignal)).toBe(true);
    expect(PUSH_TIMEOUT_MS).toBeLessThanOrEqual(15_000);
  });

  it("5xx は 1回だけ 送り直す・4xx は 送り直さない", async () => {
    expect(await run(status(500), status(200))).toMatchObject({ r: { ok: true }, keys: ["key-1", "key-1"] });
    expect(await run(status(500), status(503))).toMatchObject({ r: { ok: false, status: 503 }, keys: ["key-1", "key-1"] });
    expect(await run(status(400))).toMatchObject({ r: { ok: false, status: 400 }, keys: ["key-1"] });
  });
});

describe("毎月の レポート: その月の あとに 登録した子", () => {
  const NOW = new Date("2027-01-03T00:00:00Z");
  const push = vi.fn(async () => Response.json({}));
  const deps = { env: { LINE_MESSAGING_CHANNEL_ACCESS_TOKEN: "t", APP_BASE_URL: "https://example.test" }, fetchImpl: push };
  const child = (id: string, createdAt: string) => db.table("user").push({ id, parentId: "p1", nickname: id, friendCode: id, isTrial: false, streakDays: 0, longestStreak: 0, lastStudyDate: null, createdAt: new Date(createdAt) });
  const send = (over: { force?: boolean; trigger?: "MANUAL" } = {}) => deliverToParent("p1", { month: "2026-12", trigger: "MONTHLY", now: NOW, deps, ...over });
  beforeEach(() => {
    db.reset();
    push.mockClear();
    db.table("parent").push({ id: "p1", lineUserId: "U1", lineFriend: true, lineMonthlyEnabled: true });
  });
  afterEach(() => db.reset());

  it("1/2 に 登録した子だけの 家には 12月分を 送らない（手動・force は 送る）", async () => {
    child("new", "2027-01-02T03:00:00Z");
    expect(await send()).toMatchObject({ status: "skipped", reason: "NOT_YET_REGISTERED" });
    expect(push).not.toHaveBeenCalled();
    expect((await send({ force: true })).status).toBe("sent");
    expect((await send({ trigger: "MANUAL" })).status).toBe("sent");
  });

  it("12/31 の 夜（日本時間）に 登録した きょうだいには 送り、1/1 に 登録した子は のぞく", async () => {
    child("old", "2026-12-31T14:59:00Z");
    child("new", "2026-12-31T15:01:00Z");
    expect((await send()).children.map((c) => c.childId)).toEqual(["old"]);
  });

  it("おためしの 12月の レッスンを ひきついだ子には 送る", async () => {
    child("carried", "2027-01-02T03:00:00Z");
    db.table("lessonProgress").push({ userId: "carried", lessonNo: 1, status: "COMPLETED", completedOn: "2026-12-28", completedAt: new Date("2026-12-28T03:00:00Z") });
    expect((await send()).children.map((c) => c.childId)).toEqual(["carried"]);
  });
});

describe("学習レポート PDF の 行", () => {
  const w = (s: string) => [...s].reduce((n, c) => n + (c.charCodeAt(0) < 128 ? 1 : 2), 0);
  it("英語の ことば・数字の とちゅうで 行を かえない・字は なくならない", () => {
    const text = "ことば: sandwich（サンドイッチ） umbrella（かさ） Lesson 1200";
    const lines = wrapLines(text, 1, 12, (s) => w(s));
    for (const word of ["sandwich", "umbrella", "Lesson", "1200"]) expect(lines.some((l) => l.includes(word)), word).toBe(true);
    expect(lines.every((l) => w(l) <= 12)).toBe(true);
    expect(lines.join("").replace(/ /g, "")).toBe(text.replace(/ /g, ""));
  });
  it("1行に 入らない ながい ものは 1文字ずつ", () => {
    expect(wrapLines("abcdefgh", 1, 3, (s) => s.length)).toEqual(["abc", "def", "gh"]);
  });
});
