/**
 * 運営の ページ /admin の 数字（run16 B）。読むだけ（DB を かえない）。
 *  - loadAdminRaw: DB から 必要な 列だけ 読む
 *  - buildAdminStats: 数える（純粋な 関数。tests/admin.test.ts）
 * 個人を 特定できる ものは 出さない: id は ハッシュの 短い 記号（F-xxxxxx / C-xxxxxx）、名前は ニックネームだけ。
 * メール・LINE・パスワード・音声は 読まない。
 */
import { createHash } from "node:crypto";
import { prisma } from "@/lib/db";
import { currentStreak } from "@/lib/domain/coins";
import { localDate } from "@/lib/domain/dates";
import { currentSchoolGrade } from "@/lib/domain/schoolGrade";
import { STEP_KINDS, type StepKind } from "@/lib/services/stepReachService";

export const ADMIN_DAYS = 14;

export const STEP_LABEL_JA: Record<StepKind, string> = {
  teacher_video: "先生の授業",
  flashcards: "単語カード",
  tpr: "体を動かす",
  phonics: "フォニックス",
  school_expressions: "学校の表現",
  passage: "きいて よもう（5・6年）",
  pronunciation: "発音（いってみよう）",
  quiz: "確認クイズ",
  speed_listening: "スピードリスニング",
  conversation: "会話",
};

export const DEVICE_LABEL_JA: Record<string, string> = { phone: "スマホ", tablet: "タブレット", pc: "パソコン", unknown: "不明" };
export const PAGE_LABEL_JA: Record<string, string> = { parent: "おうちの方のページ", lesson_end: "レッスンのおわり", cancel: "退会の理由" };

export function anonId(prefix: "F" | "C", id: string | null | undefined): string | null {
  if (!id) return null;
  return `${prefix}-${createHash("sha256").update(`eq-admin:${id}`).digest("hex").slice(0, 6)}`;
}

// ---------------------------------------------------------------------------
// 入力（DB から 読んだ もの）
// ---------------------------------------------------------------------------
export interface AdminRaw {
  families: number;
  /** 登録された お子さま（おためしでは ない） */
  children: { id: string; parentId: string | null; nickname: string; schoolGrade: number | null; streakDays: number; lastStudyDate: string | null; lastActiveAt: Date | null; createdAt: Date }[];
  trialLearners: number;
  completions: { userId: string; lessonNo: number; completedOn: string | null; completedAt: Date | null }[];
  stepReaches: { userId: string; lessonNo: number; step: number; kind: string; reachedAt: Date }[];
  /** 日ごとの「あそんだ」: コインの 台帳・テスト（ステップと 完了は 上から） */
  coinEvents: { userId: string; createdAt: Date }[];
  testDays: { userId: string; takenOn: string }[];
  speaking: { userId: string; questionType: string; correct: boolean; answer: string | null; createdAt: Date }[];
  feedback: { id: string; parentId: string | null; userId: string | null; page: string; path: string | null; lessonNo: number | null; rating: number | null; message: string | null; device: string; createdAt: Date }[];
}

// ---------------------------------------------------------------------------
// 出力
// ---------------------------------------------------------------------------
export interface SpeakingStats {
  /** マイクで ためした 回数（1語・1文ごと） */
  micTotal: number;
  micSuccess: number;
  micFirstTry: number;
  /** マイクが 使えず「いえたよ！」を おした 回数 */
  selfReported: number;
  /** 成功率（0〜1。ためして いなければ null） */
  rate: number | null;
  firstTryRate: number | null;
}

export interface AdminStats {
  generatedAt: string;
  today: string;
  totals: {
    families: number;
    familiesWithChildren: number;
    children: number;
    trialLearners: number;
    activeChildrenToday: number;
    activeChildren7d: number;
    lessonsCompleted14d: number;
    feedbackCount: number;
    averageRating: number | null;
  };
  daily: { date: string; activeChildren: number; activeTrial: number; lessonsCompleted: number }[];
  children: {
    anonId: string;
    familyAnonId: string | null;
    nickname: string;
    schoolGrade: number | null;
    completedLessons: number;
    furthestLesson: number;
    lastActive: string | null;
    streakDays: number;
    stoppedAt: { lessonNo: number; kind: StepKind; labelJa: string } | null;
    speaking: SpeakingStats;
  }[];
  funnel: {
    /** ステップの きろくが ある「お子さま × レッスン」の 数 */
    started: number;
    completed: number;
    steps: { kind: StepKind; labelJa: string; reached: number; stoppedHere: number }[];
  };
  lessons: { lessonNo: number; started: number; completed: number; stopped: { kind: StepKind; labelJa: string; count: number }[] }[];
  speaking: { all: SpeakingStats; last14: SpeakingStats };
  feedback: { id: string; createdAt: string; pageJa: string; path: string | null; lessonNo: number | null; rating: number | null; message: string | null; deviceJa: string; familyAnonId: string | null; childAnonId: string | null }[];
}

const isStepKind = (k: string): k is StepKind => (STEP_KINDS as readonly string[]).includes(k);

export function speakingStats(rows: AdminRaw["speaking"]): SpeakingStats {
  let micTotal = 0, micSuccess = 0, micFirstTry = 0, selfReported = 0;
  for (const r of rows) {
    if (r.questionType === "speak_self") { selfReported++; continue; }
    if (r.questionType !== "speak_check") continue;
    micTotal++;
    if (r.correct) {
      micSuccess++;
      if (/(^|\s)tries=1(\s|$)/.test(r.answer ?? "")) micFirstTry++;
    }
  }
  return { micTotal, micSuccess, micFirstTry, selfReported, rate: micTotal ? micSuccess / micTotal : null, firstTryRate: micTotal ? micFirstTry / micTotal : null };
}

/** today から さかのぼった n 日（古い 順） */
export function lastDays(today: string, n: number): string[] {
  const base = Date.parse(`${today}T00:00:00Z`);
  return Array.from({ length: n }, (_, i) => new Date(base - (n - 1 - i) * 86_400_000).toISOString().slice(0, 10));
}

export function buildAdminStats(raw: AdminRaw, now = new Date()): AdminStats {
  const today = localDate(now);
  const days = lastDays(today, ADMIN_DAYS);
  const daySet = new Set(days);
  const childIds = new Set(raw.children.map((c) => c.id));

  // 日ごとの あそんだ 学習者（お子さま / おためし）
  const active = new Map<string, Set<string>>(days.map((d) => [d, new Set()]));
  const touch = (userId: string, day: string | null) => { if (day && daySet.has(day)) active.get(day)!.add(userId); };
  for (const r of raw.stepReaches) touch(r.userId, localDate(r.reachedAt));
  for (const r of raw.completions) touch(r.userId, r.completedOn ?? (r.completedAt ? localDate(r.completedAt) : null));
  for (const r of raw.coinEvents) touch(r.userId, localDate(r.createdAt));
  for (const r of raw.testDays) touch(r.userId, r.takenOn);
  const lessonsPerDay = new Map<string, number>(days.map((d) => [d, 0]));
  for (const r of raw.completions) {
    const d = r.completedOn ?? (r.completedAt ? localDate(r.completedAt) : null);
    if (d && lessonsPerDay.has(d)) lessonsPerDay.set(d, lessonsPerDay.get(d)! + 1);
  }
  const daily = days.map((date) => {
    const ids = [...active.get(date)!];
    const kids = ids.filter((id) => childIds.has(id)).length;
    return { date, activeChildren: kids, activeTrial: ids.length - kids, lessonsCompleted: lessonsPerDay.get(date)! };
  });
  const week = new Set<string>();
  for (const d of days.slice(-7)) for (const id of active.get(d)!) if (childIds.has(id)) week.add(id);

  // お子さま × レッスン ごとの いちばん先の ステップ
  const done = new Set(raw.completions.map((c) => `${c.userId}:${c.lessonNo}`));
  const pairs = new Map<string, { userId: string; lessonNo: number; maxStep: number; kind: StepKind; kinds: Set<StepKind>; at: number }>();
  for (const r of raw.stepReaches) {
    if (!isStepKind(r.kind)) continue;
    const key = `${r.userId}:${r.lessonNo}`;
    const p = pairs.get(key) ?? { userId: r.userId, lessonNo: r.lessonNo, maxStep: -1, kind: r.kind, kinds: new Set<StepKind>(), at: 0 };
    p.kinds.add(r.kind);
    if (r.step > p.maxStep) { p.maxStep = r.step; p.kind = r.kind; }
    p.at = Math.max(p.at, r.reachedAt.getTime());
    pairs.set(key, p);
  }
  const funnelSteps = STEP_KINDS.map((kind) => ({ kind, labelJa: STEP_LABEL_JA[kind], reached: 0, stoppedHere: 0 }));
  const byLesson = new Map<number, { started: number; completed: number; stopped: Map<StepKind, number> }>();
  let funnelCompleted = 0;
  for (const [key, p] of pairs) {
    const completed = done.has(key);
    if (completed) funnelCompleted++;
    for (const f of funnelSteps) if (p.kinds.has(f.kind)) f.reached++;
    const l = byLesson.get(p.lessonNo) ?? { started: 0, completed: 0, stopped: new Map() };
    l.started++;
    if (completed) l.completed++;
    else {
      funnelSteps.find((f) => f.kind === p.kind)!.stoppedHere++;
      l.stopped.set(p.kind, (l.stopped.get(p.kind) ?? 0) + 1);
    }
    byLesson.set(p.lessonNo, l);
  }
  const lessons = [...byLesson.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([lessonNo, l]) => ({
      lessonNo, started: l.started, completed: l.completed,
      stopped: STEP_KINDS.filter((k) => l.stopped.has(k)).map((k) => ({ kind: k, labelJa: STEP_LABEL_JA[k], count: l.stopped.get(k)! })),
    }));

  // お子さまごと
  const completedBy = new Map<string, number[]>();
  for (const c of raw.completions) completedBy.set(c.userId, [...(completedBy.get(c.userId) ?? []), c.lessonNo]);
  const speakingBy = new Map<string, AdminRaw["speaking"]>();
  for (const s of raw.speaking) speakingBy.set(s.userId, [...(speakingBy.get(s.userId) ?? []), s]);
  const children = raw.children
    .map((c) => {
      const lessonsDone = completedBy.get(c.id) ?? [];
      // とちゅうで 止まって いる いちばん 新しい レッスン
      let stop: { lessonNo: number; kind: StepKind; at: number } | null = null;
      for (const p of pairs.values()) {
        if (p.userId !== c.id || done.has(`${p.userId}:${p.lessonNo}`)) continue;
        if (!stop || p.at > stop.at) stop = { lessonNo: p.lessonNo, kind: p.kind, at: p.at };
      }
      return {
        anonId: anonId("C", c.id)!,
        familyAnonId: anonId("F", c.parentId),
        nickname: c.nickname,
        schoolGrade: currentSchoolGrade(c.schoolGrade, c.createdAt, now),
        completedLessons: lessonsDone.length,
        furthestLesson: lessonsDone.length ? Math.max(...lessonsDone) : 0,
        lastActive: c.lastActiveAt ? localDate(c.lastActiveAt) : c.lastStudyDate,
        streakDays: currentStreak(c, localDate(now)),
        stoppedAt: stop ? { lessonNo: stop.lessonNo, kind: stop.kind, labelJa: STEP_LABEL_JA[stop.kind] } : null,
        speaking: speakingStats(speakingBy.get(c.id) ?? []),
      };
    })
    .sort((a, b) => b.furthestLesson - a.furthestLesson || b.completedLessons - a.completedLessons || a.anonId.localeCompare(b.anonId));

  const since14 = Date.parse(`${days[0]}T00:00:00Z`) - 86_400_000; // タイムゾーンの ずれぶん 1日 ゆとり
  const ratings = raw.feedback.map((f) => f.rating).filter((r): r is number => typeof r === "number");
  return {
    generatedAt: now.toISOString(),
    today,
    totals: {
      families: raw.families,
      familiesWithChildren: new Set(raw.children.map((c) => c.parentId).filter(Boolean)).size,
      children: raw.children.length,
      trialLearners: raw.trialLearners,
      activeChildrenToday: daily[daily.length - 1]!.activeChildren,
      activeChildren7d: week.size,
      lessonsCompleted14d: daily.reduce((n, d) => n + d.lessonsCompleted, 0),
      feedbackCount: raw.feedback.length,
      averageRating: ratings.length ? ratings.reduce((a, b) => a + b, 0) / ratings.length : null,
    },
    daily,
    children,
    funnel: { started: pairs.size, completed: funnelCompleted, steps: funnelSteps },
    lessons,
    speaking: {
      all: speakingStats(raw.speaking),
      last14: speakingStats(raw.speaking.filter((s) => s.createdAt.getTime() >= since14 && daySet.has(localDate(s.createdAt)))),
    },
    feedback: raw.feedback.map((f) => ({
      id: f.id,
      createdAt: f.createdAt.toISOString(),
      pageJa: PAGE_LABEL_JA[f.page] ?? f.page,
      path: f.path,
      lessonNo: f.lessonNo,
      rating: f.rating,
      message: f.message,
      deviceJa: DEVICE_LABEL_JA[f.device] ?? f.device,
      familyAnonId: anonId("F", f.parentId),
      childAnonId: anonId("C", f.userId),
    })),
  };
}

/** DB から 読む（最近 ADMIN_DAYS 日ぶんの 動き・すべての 完了と ステップ・ご意見 500 件まで） */
export async function loadAdminRaw(now = new Date()): Promise<AdminRaw> {
  const since = new Date(now.getTime() - (ADMIN_DAYS + 1) * 86_400_000);
  const sinceDay = localDate(since);
  const [families, children, trialLearners, completions, stepReaches, coinEvents, testDays, speaking, feedback] = await Promise.all([
    prisma.parent.count(),
    prisma.user.findMany({
      where: { isTrial: false, parentId: { not: null } },
      select: { id: true, parentId: true, nickname: true, schoolGrade: true, streakDays: true, lastStudyDate: true, lastActiveAt: true, createdAt: true },
    }),
    prisma.user.count({ where: { isTrial: true } }),
    prisma.lessonProgress.findMany({ where: { status: "COMPLETED" }, select: { userId: true, lessonNo: true, completedOn: true, completedAt: true } }),
    prisma.lessonStepReach.findMany({ select: { userId: true, lessonNo: true, step: true, kind: true, reachedAt: true } }),
    prisma.coinLedger.findMany({ where: { createdAt: { gte: since }, amount: { gt: 0 } }, select: { userId: true, createdAt: true } }),
    prisma.testAttempt.findMany({ where: { takenOn: { gte: sinceDay } }, select: { userId: true, takenOn: true } }),
    prisma.itemResponse.findMany({ where: { questionType: { in: ["speak_check", "speak_self"] } }, select: { userId: true, questionType: true, correct: true, answer: true, createdAt: true } }),
    prisma.feedback.findMany({ orderBy: { createdAt: "desc" }, take: 500 }),
  ]);
  return { families, children, trialLearners, completions, stepReaches, coinEvents, testDays, speaking, feedback };
}

export async function getAdminStats(now = new Date()): Promise<AdminStats> {
  return buildAdminStats(await loadAdminRaw(now), now);
}
