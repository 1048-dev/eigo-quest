/**
 * 改善ループ 146（C: の あきが 1.2 GB で ビルド なし。コードと テストだけ）:
 *  1. 3〜6年の 子の まだ ならって いない 漢字を ことばごとに よみに（src/lib/kana/readings.json・lessonForChild の grade）
 *  2. ちからだめし ステージ1: マイクは あるが きこえなかった 1・2年も「いえたよ！」
 *  3. listenFree: ホーム画面アプリで はじまる まえに 子が とめた（2回 タップ）→ マイクを「つかえない」と おぼえない
 *  4. Siri の しらせは べつの キー（まえの「ゆるして」の 1回で つかいきって いた）
 *  5. ちからだめしでも Siri オフの しらせ（MicIssue "siri"）
 *  6. かいわ: 「This one, please.」の「one」で 数の こたえに しない
 *  7. 「Siri を オンに」は アップルの きかい だけ
 *  8. 「いえたよ！」だけの ちからだめしは AI に きかない
 */
import { afterEach, describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";

vi.mock("@/lib/conversation/aiBudget", () => ({ aiAllowed: vi.fn(async () => { throw new Error("AI を よんだ"); }) }));

import { jaForGrade } from "@/lib/kana/readings";
import readings from "@/lib/kana/readings.json";
import { lessonForChild } from "@/lib/kana/lessonForChild";
import { kanjiAllLearned } from "@/lib/kana/gradeKanji";
import { ensureLessonsLoaded, getLesson, itemsOfLesson, TEACHER } from "@/lib/curriculum";
import { buildLessonFlow } from "@/lib/curriculum/questions";
import { listenFree, listenForTarget } from "@/lib/speech/recognition";
import { matchSpeech } from "@/lib/speech/speechMatch";
import { isAppleSpeechDevice } from "@/lib/device/homeScreen";
import { expectsNumber } from "@/components/lesson/ConversationStep";
import { YEARLY_SELF_SPOKEN, ruleOpenScores } from "@/lib/yearly/scoring";
import { scoreOpenTasks } from "@/lib/yearly/aiScoring";
import { loadYearlyTest } from "@/lib/yearly/catalog";

const src = (p: string) => readFileSync(p, "utf8").replace(/\r\n/g, "\n");
const table = readings as Record<string, string>;

describe("1. 3〜6年の 学年の 漢字（ことば → よみ）", () => {
  it("ならって いない 漢字の ある ことば だけ よみに・ならった ことばと 表に ない ことばは そのまま", () => {
    const key = Object.keys(table).find((k) => k.startsWith("図書館"))!;
    expect(key).toBeTruthy();
    const text = `${key} 本を 読む`;
    expect(jaForGrade(text, 2, table)).toBe(`${table[key]} 本を 読む`);
    expect(jaForGrade(text, 3, table)).toBe(text); // 館 は 3年
    expect(jaForGrade("未知語彙 です", 2, table)).toBe("未知語彙 です");
    expect(jaForGrade("", 2, table)).toBe("");
  });
  it("表の よみは かなだけ・漢字いがいの 字は おなじ じゅんばん", () => {
    const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    for (const [k, v] of Object.entries(table)) {
      expect(v, k).toMatch(/^[ぁ-ゖァ-ヺー]+$/);
      const pat = "^" + k.split(/([一-鿿々〆]+)/).map((p, i) => (i % 2 ? "[ぁ-ゖー]+" : esc(p))).join("") + "$";
      expect(new RegExp(pat).test(v), `${k} → ${v}`).toBe(true);
    }
    expect(Object.keys(table).length).toBeGreaterThan(1100);
  });
  it("L1〜1200 ぜんぶ: 小3（1学期）の 画面の 文に 2年より 上の 漢字が のこらない・声の 文は かわらない", async () => {
    await ensureLessonsLoaded(1, 1200);
    const isGradeKey = (key: string, parents: string[]) => key === "ja" || (key.endsWith("Ja") && key !== "audioJa") || (key === "action" && parents.includes("tpr"));
    const left: string[] = [];
    const scan = (v: unknown, key: string, parents: string[], n: number) => {
      if (typeof v === "string") { if (isGradeKey(key, parents) && !kanjiAllLearned(v, 2)) left.push(`L${n} ${key}: ${v.slice(0, 40)}`); return; }
      if (Array.isArray(v)) { v.forEach((x) => scan(x, key, parents, n)); return; }
      if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) scan(x, k, key ? [...parents, key] : parents, n);
    };
    const voice = (v: unknown, out: string[], key = "") => {
      if (typeof v === "string") { if (["say", "en", "audioText", "teacherScript", "answer", "label", "prompt"].includes(key)) out.push(v); return; }
      if (Array.isArray(v)) { v.forEach((x) => voice(x, out, key)); return; }
      if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) voice(x, out, k);
    };
    let voiceChanged = 0;
    for (let n = 1; n <= 1200; n++) {
      const lesson = getLesson(n)!;
      const data = { lesson, teacher: TEACHER, items: itemsOfLesson(lesson), steps: buildLessonFlow(lesson, n, { kana: false }) };
      const out = lessonForChild(data, false, { maxGrade: 2, readings: table });
      const a: string[] = [], b: string[] = [];
      voice(data, a); voice(out, b);
      if (JSON.stringify(a) !== JSON.stringify(b)) voiceChanged++;
      scan(out, "", [], n);
    }
    expect(left.slice(0, 5)).toEqual([]);
    expect(voiceChanged).toBe(0);
  }, 240_000);
  it("学年が ない・表が ない ときは おなじ もの（かなモードは いままでどおり）", () => {
    const d = { lesson: { titleJa: "図書館" } };
    expect(lessonForChild(d, false)).toBe(d);
    expect(lessonForChild(d, false, null)).toBe(d);
    expect(lessonForChild(d, true).lesson.titleJa).toBe("");
  });
  it("画面: 小3〜6 の とき だけ 表を よみこむ（LessonPlayer）", () => {
    const s = src("src/components/lesson/LessonPlayer.tsx");
    expect(s).toContain('const gradeMax = !kanaMode.kana && typeof kanaMode.schoolGrade === "number" && kanaMode.schoolGrade >= 3 ? maxKanjiGrade(kanaMode.schoolGrade) : null;');
    expect(s).toContain("lessonForChild(rawData, kanaMode.kana, gradeMax !== null && readings ? { maxGrade: gradeMax, readings } : null)");
    expect(src("src/lib/kana/readings.ts")).toContain('import("./readings.json")');
  });
});

describe("2. ちからだめし ステージ1 の きこえなかった ときの いえたよ！", () => {
  it("マイクが ない とき と きこえなかった とき", () => {
    const s = src("src/components/yearly/SpeakingTask.tsx");
    expect(s).toContain("{stage === 1 && (!supported || (missed && !listening)) && !value && (");
    expect(s).toContain("    setMissed(false);\n");
  });
});

describe("3・5・7. マイクの わけ", () => {
  afterEach(() => { vi.unstubAllGlobals(); });
  type R = { onstart?: () => void; onerror?: (e: unknown) => void; onend?: () => void };
  const IPHONE = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1";
  const ANDROID = "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36";
  function setup(nav: Record<string, unknown>, run: (r: R) => void) {
    const store = new Map<string, string>();
    class Rec { start() { setTimeout(() => run(this as unknown as R), 0); } stop() { setTimeout(() => (this as unknown as R).onend?.(), 0); } abort() {} }
    vi.stubGlobal("navigator", nav);
    vi.stubGlobal("window", {
      webkitSpeechRecognition: Rec,
      sessionStorage: { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v) },
      dispatchEvent: () => true,
    });
    return store;
  }
  it("3. ホーム画面アプリで はじまる まえに 子が とめた → おぼえない（だまって おわった ときは おぼえる）", async () => {
    const store = setup({ standalone: true, userAgent: IPHONE }, () => undefined);
    const l = listenFree(10_000);
    l.stop();
    expect(await l.result).toBe("");
    expect(l.issue?.()).toBeNull();
    expect(store.size).toBe(0);
    const store2 = setup({ standalone: true, userAgent: IPHONE }, () => undefined);
    const l2 = listenFree(30);
    await l2.result;
    expect(l2.issue?.()).toBe("unavailable");
    expect(store2.size).toBe(1);
  });
  it("5・7. service-not-allowed: iPhone は siri・Android は unavailable", async () => {
    setup({ userAgent: IPHONE }, (r) => { r.onerror?.({ error: "service-not-allowed" }); });
    const a = listenFree(30); await a.result;
    expect(a.issue?.()).toBe("siri");
    setup({ userAgent: ANDROID }, (r) => { r.onerror?.({ error: "service-not-allowed" }); });
    const b = listenFree(30); await b.result;
    expect(b.issue?.()).toBe("unavailable");
    setup({ userAgent: ANDROID }, (r) => r.onerror?.({ error: "service-not-allowed" }));
    expect(await listenForTarget("dog", matchSpeech, { timeoutMs: 30 }).result).toEqual({ kind: "unavailable", reason: "service-off" });
  });
  it("7. アップルの きかい", () => {
    const at = (userAgent: string, maxTouchPoints = 0) => { vi.stubGlobal("navigator", { userAgent, maxTouchPoints }); return isAppleSpeechDevice(); };
    expect(at(IPHONE)).toBe(true);
    expect(at("Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/131.0 Mobile/15E148 Safari/604.1")).toBe(true);
    expect(at("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15", 5)).toBe(true);
    expect(at("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15")).toBe(true);
    expect(at("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36")).toBe(false);
    expect(at(ANDROID)).toBe(false);
    expect(at("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36 Edg/131.0")).toBe(false);
  });
  it("4・5. 画面: Siri の しらせの キー・ちからだめしの しらせ", () => {
    expect(src("src/components/speech/SpeakCheck.tsx")).toContain("if (takeHelpOnce(siri ? SIRI_HELP_KEY : BLOCKED_KEY)) setHelp(true);");
    expect(src("src/components/yearly/SpeakingTask.tsx")).toContain('{siriOff && !supported && <p className="text-center text-sm font-bold" role="status" data-testid="yearly-siri">{SIRI_OFF_JA}</p>}');
  });
});

describe("6. かいわの one", () => {
  it("This one, please. は 数の こたえ では ない・数の しつもんは いままでどおり", () => {
    expect(expectsNumber("Which cake do you want?", ["This one, please.", "The red one."])).toBe(false);
    expect(expectsNumber("How many?", ["One, please."])).toBe(true);
    expect(expectsNumber("Which do you like?", ["Two apples, please."])).toBe(true);
  });
});

describe("8. いえたよ！ だけ なら AI に きかない", () => {
  afterEach(() => { vi.unstubAllEnvs(); });
  it("ANTHROPIC_API_KEY が あっても ルールの 点（aiAllowed を よばない）", async () => {
    vi.stubEnv("ANTHROPIC_API_KEY", "test-key");
    const t = (await loadYearlyTest(1))!;
    const answers = { choices: {}, speaking: Object.fromEntries(t.speaking.prompts.map((p) => [p.id, YEARLY_SELF_SPOKEN])) };
    const r = await scoreOpenTasks(t, answers);
    expect(r).toEqual(ruleOpenScores(t, answers));
  });
});
