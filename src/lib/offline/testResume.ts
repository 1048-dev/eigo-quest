/**
 * 改善ループ 4: テスト（まとめ 15問・ボス 30問 など）と ちからだめし（20〜40分）の「つづきから」。
 * レッスンの つづき（lessonResume.ts）と おなじ 考えかた:
 *  - この 端末に 1つずつだけ。テストは 1日・ちからだめしは 2日。おわったら けす
 *  - ref（その子の しるし）が ちがえば 出さない（きょうだい）
 *  - localStorage が つかえない・こわれた 値 → なにも ない と して あつかう
 * 正解は 入って いない（出題の 中身と こたえた ものだけ）。
 */
import type { TestStartResponse } from "@/lib/api/contracts";
import type { YearlyAnswers } from "@/lib/yearly/types";

const DAY = 24 * 60 * 60 * 1000;
export const TEST_RESUME_KEY = "eq-test-resume-v1";
export const YEARLY_RESUME_KEY = "eq-yearly-resume-v1";
export const TEST_RESUME_MS = DAY;
export const YEARLY_RESUME_MS = 2 * DAY;

export interface TestAnswer { questionId: string; value: string; responseMs: number }
export interface TestResume {
  ref: string;
  /** テスト・モード・おたからの id（testResumeKey） */
  key: string;
  session: TestStartResponse;
  answers: TestAnswer[];
  at: number;
}

export const YEARLY_SECTIONS = ["listening", "reading", "speaking", "writing"] as const;
export interface YearlyResume {
  ref: string;
  stage: number;
  phase: (typeof YEARLY_SECTIONS)[number];
  idx: number;
  answers: YearlyAnswers;
  at: number;
}

export const testResumeKey = (assessmentId: string, arenaMode?: string, reviewAlertId?: string) => [assessmentId, arenaMode ?? "", reviewAlertId ?? ""].join("|");

function storage(): Storage | null {
  try {
    return typeof window !== "undefined" && window.localStorage ? window.localStorage : null;
  } catch {
    return null;
  }
}
const isObj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === "object" && !Array.isArray(v);
const fresh = (at: unknown, max: number, now: number) => typeof at === "number" && now - at <= max && at <= now + 60_000;

function parse<T>(raw: string | null, ok: (v: Record<string, unknown>) => boolean): T | null {
  if (!raw) return null;
  try {
    const v = JSON.parse(raw) as unknown;
    return isObj(v) && ok(v) ? (v as T) : null;
  } catch {
    return null;
  }
}

/** こたえが 1つ 以上 あり、出題の はじめから じゅんばんに ならんで いる ものだけ */
export function parseTestResume(raw: string | null, want: { ref: string; key: string }, now = Date.now()): TestResume | null {
  return parse<TestResume>(raw, (v) => {
    if (v.ref !== want.ref || v.key !== want.key || !fresh(v.at, TEST_RESUME_MS, now)) return false;
    const s = v.session;
    if (!isObj(s) || !isObj(s.assessment) || typeof s.seed !== "number" || !Array.isArray(s.questions) || !Array.isArray(v.answers)) return false;
    const qs = s.questions as { id?: unknown }[];
    return v.answers.length > 0 && v.answers.length <= qs.length
      && (v.answers as unknown[]).every((a, i) => isObj(a) && a.questionId === qs[i]?.id && typeof a.value === "string" && typeof a.responseMs === "number");
  });
}

export function parseYearlyResume(raw: string | null, want: { ref: string; stage: number; lengths: Record<YearlyResume["phase"], number> }, now = Date.now()): YearlyResume | null {
  return parse<YearlyResume>(raw, (v) => {
    if (v.ref !== want.ref || v.stage !== want.stage || !fresh(v.at, YEARLY_RESUME_MS, now)) return false;
    const n = want.lengths[v.phase as YearlyResume["phase"]];
    return typeof n === "number" && Number.isInteger(v.idx) && (v.idx as number) >= 0 && (v.idx as number) < n
      && isObj(v.answers) && isObj(v.answers.choices) && isObj(v.answers.speaking);
  });
}

const read = (key: string) => { try { return storage()?.getItem(key) ?? null; } catch { return null; } };
const write = (key: string, v: object) => { try { storage()?.setItem(key, JSON.stringify({ ...v, at: Date.now() })); } catch { /* いっぱい・きんし */ } };
const drop = (key: string) => { try { storage()?.removeItem(key); } catch { /* きんし */ } };

export const loadTestResume = (want: { ref: string; key: string }) => parseTestResume(read(TEST_RESUME_KEY), want);
export const saveTestResume = (v: Omit<TestResume, "at">) => write(TEST_RESUME_KEY, v);
export const clearTestResume = () => drop(TEST_RESUME_KEY);
export const loadYearlyResume = (want: Parameters<typeof parseYearlyResume>[1]) => parseYearlyResume(read(YEARLY_RESUME_KEY), want);
export const saveYearlyResume = (v: Omit<YearlyResume, "at">) => write(YEARLY_RESUME_KEY, v);
export const clearYearlyResume = () => drop(YEARLY_RESUME_KEY);
