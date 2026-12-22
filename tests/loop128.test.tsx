/**
 * 改善ループ 128（C: の あきが 0.7 GB で ビルド なし。コードと テストだけ）:
 *  1. ステップの はじめての ひとこと（StepHint）は 子どもごと（まえは 端末で 1つ → 2人めの きょうだいに 出なかった）
 *  2. 先生の 声の 速さも 子どもごと（1年の 子の「ゆっくり」が 6年の きょうだいにも）
 *  3. 話して いる エマ先生は 口の 絵が ある ポーズだけ（あいさつ・はくしゅの さいしょ 3.5 秒・talk の idle）
 *  4. 学年が わかる 3〜6年の 子は L400 までの かいわも タイプできる
 *  5. 「だれが あそぶ？」（子を えらぶ まえ）も いちばん 下の 子の 学年の 漢字
 *  6. きょうだいを えらびなおすと、まえの 子の かな／漢字を つかわない（こたえが くるまで かな）
 *  7. 保護者の 6つの力も、まだ 出題されて いない 力は「まだ」
 *  8. 力だめし ステージ2〜の ことば（絵の 説明・意見文・英語で 入力・語）も 学年の 漢字
 *  9. check:kana-ui が 3・5年の 子の まだ ならって いない 漢字を しらせる
 */
import { afterEach, describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { stepHintStore } from "@/components/lesson/LessonGames";
import { loadSpeechRate, saveSpeechRate, speechRateKey, SPEECH_RATE_KEY } from "@/lib/speech/voice";
import { LAST_LEARNER_KEY } from "@/lib/offline/lastLearner";
import { emmaPosePool } from "@/lib/teacher/emmaPose";
import { hasEmmaMouth } from "@/lib/teacher/emmaMouth";
import { ChildSkillsSchema } from "@/lib/api/contracts";
import { YEARLY_SPECS } from "@/lib/yearly/spec";
import { KanaModeProvider, useK } from "@/lib/kana/KanaMode";
import { unlearnedKanji } from "../scripts/kana-ui-check";

const src = (p: string) => readFileSync(p, "utf8");

describe("1. ステップの ひとことは 子どもごと", () => {
  it("お子さま（c…）は 子どもごとの キー・おためしは 端末の キー", () => {
    expect(stepHintStore("cAbc123")).toBe("eq-step-hints-v1:cAbc123");
    expect(stepHintStore("cZzz999")).not.toBe(stepHintStore("cAbc123"));
    expect(stepHintStore(undefined)).toBe("eq-step-hints-v1");
    expect(stepHintStore("tTrial1")).toBe("eq-step-hints-v1");
  });
  it("レッスンは あそんで いる 子を わたす", () => {
    expect(src("src/components/lesson/LessonPlayer.tsx")).toMatch(/<StepHint learnerRef=\{learnerRef\}/);
  });
});

describe("2. 先生の 声の 速さは 子どもごと", () => {
  const g = globalThis as unknown as { window?: unknown; document?: unknown };
  afterEach(() => { delete g.window; delete g.document; });
  const setup = (learner?: string) => {
    const store = new Map<string, string>();
    if (learner) store.set(LAST_LEARNER_KEY, learner);
    g.window = { localStorage: { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, x: string) => void store.set(k, x), removeItem: (k: string) => void store.delete(k) } };
    g.document = { cookie: "eq_account=1" };
    return store;
  };
  it("きょうだいの 速さが まざらない", () => {
    const store = setup("cAoi0001");
    expect(speechRateKey()).toBe(`${SPEECH_RATE_KEY}:cAoi0001`);
    saveSpeechRate(0.85);
    expect(loadSpeechRate()).toBe(0.85);
    store.set(LAST_LEARNER_KEY, "cRiku002");
    expect(loadSpeechRate()).toBe(1); // 6年の きょうだいは ふつうの まま
    saveSpeechRate(1.15);
    store.set(LAST_LEARNER_KEY, "cAoi0001");
    expect(loadSpeechRate()).toBe(0.85);
  });
  it("おためし（ログイン なし）は いままでどおり 端末で 1つ", () => {
    const store = setup();
    g.document = { cookie: "" };
    expect(speechRateKey()).toBe(SPEECH_RATE_KEY);
    saveSpeechRate(1.15);
    expect(store.get(SPEECH_RATE_KEY)).toBe("1.15");
  });
  it("レッスンは 子の 部品が 速さを よむ まえに あそぶ 子を おぼえる", () => {
    expect(src("src/components/lesson/LessonPlayer.tsx")).toMatch(/useState\(\(\) => \{\s*if \(typeof window !== "undefined"\) rememberLearner\(data\.learnerRef\);/);
  });
});

describe("3. 話して いる エマ先生は 口の ある ポーズ", () => {
  const gestures = ["wave", "clap", "nod", "talk", "point", "open_hands", "think", "mime"];
  const kinds = [undefined, "greet", "goal", "words", "expressions", "phonics", "repeat", "wrap", "check", "tpr"] as const;
  it("phase = speaking では 口の 絵が ない ポーズを 出さない", () => {
    for (const gesture of gestures) for (const kind of kinds) {
      const pool = emmaPosePool({ gesture, kind, phase: "speaking" });
      expect(pool.length, `${gesture}/${kind}`).toBeGreaterThan(0);
      for (const p of pool) expect(hasEmmaMouth(p), `${gesture}/${kind}: ${p}`).toBe(true);
    }
  });
  it("話して いない ときは いままでの なかま（ウインク・グッド なども 出る）", () => {
    expect(emmaPosePool({ gesture: "wave" })).toContain("wink");
    expect(emmaPosePool({ gesture: "nod" })).toContain("thumbs_up");
    expect(emmaPosePool({ gesture: "wave", phase: "speaking" })).toEqual(["happy"]);
    expect(emmaPosePool({ gesture: "talk", phase: "speaking" })).not.toContain("idle");
  });
});

describe("4. 3〜6年は L400 までの かいわも タイプできる", () => {
  it("学年が わかる 子は かなモード（1・2年）だけ タイプ なし・学年が ない ときは L400 まで", () => {
    const conv = src("src/components/lesson/ConversationStep.tsx");
    expect(conv).toMatch(/noTyping = kanaMode\.kana \|\| \(!variant\.endpoint && \(kanaMode\.schoolGrade \?\? null\) === null && lessonNo <= KANA_MAX_LESSON\)/ /* loop152: としょかんも かなモードは タイプなし */);
  });
});

describe("5. だれが あそぶ？ は いちばん 下の 子の 学年", () => {
  it("みんな 3年 いじょう なら schoolGrade は いちばん 小さい 学年", () => {
    const route = src("src/app/api/kana-mode/route.ts");
    // loop136: 学年の わからない 子が いても わかる 子の いちばん 下（tests/loop136）
    expect(route).toContain("if (!kana && known.length) schoolGrade = Math.min(...known);");
  });
  it("3年の 学年なら「暗証番号が必要」は かなの 文", () => {
    function Probe() {
      const k = useK();
      return createElement("p", null, k("こどもを ついか（おうちの方の暗証番号が必要）", "こどもを ついか（おうちの かたの あんしょうばんごうが ひつよう）"));
    }
    const html = renderToStaticMarkup(createElement(KanaModeProvider, { fixed: { kana: false, currentLesson: 31, schoolGrade: 3 }, children: createElement(Probe) }));
    expect(html).toContain("あんしょうばんごう");
  });
});

describe("6. きょうだいを えらびなおすと まえの 子の 値を すてる", () => {
  it("ACCOUNT_EVENT で おぼえた 値を けして かなに もどし、読みなおす", () => {
    const km = src("src/lib/kana/KanaMode.tsx");
    expect(km).toMatch(/window\.localStorage\.removeItem\(STORE_KEY\)/);
    expect(km).toMatch(/setValue\(\(prev\) => \(sameValue\(prev, DEFAULT\) \? prev : DEFAULT\)\);\s*void load\(\);/);
  });
});

describe("7. 保護者の 6つの力も「まだ」", () => {
  it("契約に untried（まえの 形の こたえも よめる）", () => {
    expect(ChildSkillsSchema.parse({ scores: {}, wordHistory: [], weakest: [] }).untried).toEqual([]);
    expect(ChildSkillsSchema.parse({ scores: {}, wordHistory: [], weakest: [], untried: ["WRITING"] }).untried).toEqual(["WRITING"]);
  });
  it("API が わたし、画面が「まだ」を 出す", () => {
    expect(src("src/app/api/parent/overview/route.ts")).toMatch(/untried: d\.untried \?\? \[\]/);
    const panel = src("src/components/parent/SkillsPanel.tsx");
    expect(panel).toMatch(/untried\.has\(s\) \? <span className="text-\[var\(--ink-2\)\]">まだ<\/span>/);
    expect(panel).toContain("parent-skill-untried");
  });
});

describe("8. 力だめし ステージ2〜も 学年の 漢字", () => {
  it("どの ステージにも かなの せつめい（漢字 なし）", () => {
    for (const s of YEARLY_SPECS) for (const v of Object.values(s.formatKana)) expect(v, `stage ${s.stage}`).not.toMatch(/[\u4E00-\u9FFF]/);
  });
  it("画面は k() で えらぶ", () => {
    expect(src("src/components/yearly/YearlyView.tsx")).toMatch(/k\(spec\.formatJa\[s\], spec\.formatKana\[s\]\)/);
    expect(src("src/components/yearly/SpeakingTask.tsx")).toContain('k("マイクが つかえないので、英語で 入力してね"');
    const w = src("src/components/yearly/WritingTaskView.tsx");
    expect(w).toContain('k("語", "ご")');
    expect(w).toContain('aria-label={k("英語で 書こう", "えいごで かこう")}');
  });
});

describe("9. check:kana-ui: まだ ならって いない 漢字", () => {
  const dec = new Date("2026-12-22T03:00:00Z");
  const may = new Date("2026-05-10T03:00:00Z");
  it("3年の 2学期は 3年の 漢字まで・英（4年）は まだ", () => {
    expect(unlearnedKanji([{ snippet: "", chars: "英語・発音" }], 3, dec)).toEqual(["英"]);
    expect(unlearnedKanji([{ snippet: "", chars: "発音" }], 3, may)).toEqual(["発"]);
    expect(unlearnedKanji([{ snippet: "", chars: "炎" }], 6, dec)).toEqual(["炎"]);
    expect(unlearnedKanji([{ snippet: "", chars: "人々" }], 3, dec)).toEqual([]);
  });
});
