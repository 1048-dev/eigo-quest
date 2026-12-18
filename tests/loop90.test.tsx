/**
 * 改善ループ 90
 *  - きょうの まとめ: じどうで はじまった しゅんかんに「▶ さいせい」を おしても（おなじ 場所の ボタンは もう「⏸ とめる」）、
 *    はじまった ばかりの まとめが 0:00 で とまらない（3G・scripts/loop90-screens.ts の 48 の 行で 見つけた）
 */
import { afterEach, describe, expect, it, vi } from "vitest";
import { mount } from "./helpers/miniRender";

vi.mock("@/lib/speech/tts", () => ({
  prefetchSpeech: () => undefined,
  speakItem: async () => undefined,
  speakSentences: () => new Promise<void>(() => undefined),
  stopSpeech: () => undefined,
}));

const { RecapPlayer, RECAP_TAP_GUARD_MS, ignoreStopTap } = await import("@/components/recap/RecapPlayer");
const { buildRecapScript } = await import("@/lib/recap/script");
const { getLesson } = await import("@/lib/curriculum");

afterEach(() => vi.restoreAllMocks());

describe("まとめの「とめる」は はじまって すぐは きかない", () => {
  it("きまり: はじまって 0.6秒 までは きかない・それより あとは きく", () => {
    expect(ignoreStopTap(1000, 1000)).toBe(true);
    expect(ignoreStopTap(1000, 1000 + RECAP_TAP_GUARD_MS - 1)).toBe(true);
    expect(ignoreStopTap(1000, 1000 + RECAP_TAP_GUARD_MS)).toBe(false);
    expect(ignoreStopTap(-Infinity, 5)).toBe(false);
    expect(RECAP_TAP_GUARD_MS).toBeLessThanOrEqual(1000);
  });

  it("さいせいを おした すぐあとの「とめる」は きかず、0.6秒 たてば とまる", () => {
    let now = 10_000;
    vi.spyOn(performance, "now").mockImplementation(() => now);
    const script = buildRecapScript(getLesson(1)!);
    const ui = mount(RecapPlayer, { script, initial: { playing: false } });
    expect(ui.has("さいせい")).toBe(true);
    ui.click("さいせい");
    expect(ui.has("とめる")).toBe(true);
    // おなじ 場所を もう 1回（じどう再生と かさなった タップ）→ とまらない
    now += 200;
    ui.click("とめる");
    expect(ui.has("とめる")).toBe(true);
    // 0.6秒 たった あとは ふつうに とまる
    now += RECAP_TAP_GUARD_MS;
    ui.click("とめる");
    expect(ui.has("さいせい")).toBe(true);
  });

  it("はじめから さいせい中で わたされた（とちゅうの 画面）ときの「とめる」は すぐ きく", () => {
    vi.spyOn(performance, "now").mockImplementation(() => 50);
    const script = buildRecapScript(getLesson(1)!);
    const ui = mount(RecapPlayer, { script, initial: { playing: true, index: 3 } });
    ui.click("とめる");
    expect(ui.has("さいせい")).toBe(true);
  });
});
