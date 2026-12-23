/**
 * アプリケーションサービス層。純粋ドメインロジック（lib/domain）と DB（Prisma）をつなぐ。
 * ルートハンドラはこの層だけを呼ぶ。
 */
import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/db";
import { earlierLessonItemIds, learnedWordsOf, unclearItemIds, type LearnedWords } from "@/lib/report/learnedWords";
import { ALL_ITEMS, ASSESSMENTS, TOTAL_LESSONS, gateTestAfterLesson, getAssessment, getItem, itemsInRange, reviewQuestFor } from "@/lib/curriculum";
import { buildTestQuestions, hashSeed, type Question } from "@/lib/curriculum/questions";
import { kanaForUser } from "@/lib/services/kanaService";
import { COIN_RULES, CURRICULUM_RULES, MEMORY_RULES } from "@/lib/domain/config";
import { daysBetween, endOfLocalDay, localDate } from "@/lib/domain/dates";
import { mergeRewards, nextStreak, rewardForConversation, rewardForLesson, rewardFromLessonLedger, rewardForStreak, rewardForTest, type Reward } from "@/lib/domain/coins";
import { buildStageMap, canStartLesson, canTakeGateTest } from "@/lib/domain/progression";
import { updateMemory } from "@/lib/domain/memory";
import { computeMastery, weakSkillsOf } from "@/lib/domain/mastery";
import { dayRng, decideTreasureAlert, findForgettingLessons } from "@/lib/domain/treasureAlert";
import { listArenas, type ArenaMode } from "@/lib/domain/arena";
import type { AttemptSource, MemoryState, ResponseLog, Skill } from "@/lib/domain/types";
import { gradeWritten } from "@/lib/grading/aiGrader";
import type { Strictness, Verdict } from "@/lib/grading/localGrader";
import { SELF_SPOKEN, spokenLogScore, spokenOk } from "@/lib/speech/pronunciation";
import { checkDailyLessonLimit } from "@/lib/services/dailyLimit";
import { startedRecently } from "@/lib/services/stepReachService";

type Tx = Prisma.TransactionClient;

// ---------------------------------------------------------------------------
// 読み込みヘルパ
// ---------------------------------------------------------------------------
async function loadProgress(userId: string) {
  const [lessons, passed] = await Promise.all([
    prisma.lessonProgress.findMany({ where: { userId, status: "COMPLETED" } }),
    prisma.testAttempt.findMany({ where: { userId, passed: true, source: "NORMAL" }, orderBy: { createdAt: "asc" } }),
  ]);
  const completedLessons = new Map(lessons.map((l) => [l.lessonNo, l.completedOn!]));
  // loop148: 0時を またいで おわった レッスン（completedOn は はじめた 日）は おわった 日も（復習クエストの「あした」）
  const finishedLate = new Map<number, string>();
  // loop149: つぎの 日に おくりなおした レッスン（completedAt は とどいた 時刻）は のぞく（12/31 の レッスンを 1/1 8:00 に おくると 復習クエストが 1/2 まで まった）
  for (const l of lessons) if (l.completedAt && l.completedOn && localDate(l.completedAt) > l.completedOn && finishedJustAfterMidnight(l.completedAt, l.completedOn)) finishedLate.set(l.lessonNo, localDate(l.completedAt));
  const passedTests = new Map<string, string>();
  for (const a of passed) if (!passedTests.has(a.assessmentId)) passedTests.set(a.assessmentId, a.takenOn);
  return { completedLessons, passedTests, finishedLate };
}

async function loadMemories(userId: string): Promise<Map<string, MemoryState>> {
  const rows = await prisma.itemMemory.findMany({ where: { userId } });
  return new Map(rows.map((r) => [r.itemId, { ...r }]));
}

// ---------------------------------------------------------------------------
// マップ（ステージ）
// ---------------------------------------------------------------------------
export async function getStageMap(userId: string, now = new Date()) {
  const { completedLessons, passedTests, finishedLate } = await loadProgress(userId);
  const map = buildStageMap({
    totalLessons: TOTAL_LESSONS,
    lessonsPerWorld: CURRICULUM_RULES.lessonsPerWorld,
    completedLessons,
    passedTests,
    gateTestAfter: gateTestAfterLesson,
    reviewQuestFor,
    today: localDate(now),
    reviewWaitDay: finishedLate,
    skipDailyLock: process.env.SKIP_DAILY_LOCK === "1",
  });
  return { ...map, arenas: listArenas(ASSESSMENTS, passedTests) };
}

/** 改善ループ 58: 「きょうの クエスト」が、いちど おちた 復習クエストか（ビリモが「一発クリアで30コイン」と いわない ため）。わからない ときは false */
export async function questTried(userId: string, current: { type: string; status: string; assessmentId?: string } | null): Promise<boolean> {
  if (current?.type !== "CHECK" || current.status !== "AVAILABLE" || !current.assessmentId) return false;
  try {
    return (await prisma.testAttempt.count({ where: { userId, assessmentId: current.assessmentId } })) > 0;
  } catch { return false; }
}

// ---------------------------------------------------------------------------
// 解答ログ → 記憶モデル更新
// ---------------------------------------------------------------------------
export interface AnswerLog {
  itemId: string;
  skill: Skill;
  questionType: string;
  correct: boolean;
  score?: number;
  responseMs?: number;
  playbackRate?: number;
  answer?: string;
}

async function recordResponses(tx: Tx, userId: string, logs: AnswerLog[], context: AttemptSource, attemptId: string | null, now: Date) {
  if (logs.length === 0) return;
  await tx.itemResponse.createMany({
    data: logs.map((l) => ({ userId, ...l, context, attemptId, createdAt: now })),
  });
  // 同一項目が複数スキルで出ても、記憶更新は「項目単位」で1回（全問正解なら正解扱い）
  const byItem = new Map<string, { correct: boolean; score: number }>();
  for (const l of logs) {
    const p = byItem.get(l.itemId);
    const s = l.score ?? (l.correct ? 1 : 0);
    byItem.set(l.itemId, p ? { correct: p.correct && l.correct, score: Math.min(p.score, s) } : { correct: l.correct, score: s });
  }
  const existing = await tx.itemMemory.findMany({ where: { userId, itemId: { in: [...byItem.keys()] } } });
  const prev = new Map(existing.map((m) => [m.itemId, m]));
  for (const [itemId, r] of byItem) {
    const next = updateMemory(prev.get(itemId), itemId, r.correct, now, r.score);
    const { itemId: _id, ...data } = next;
    await tx.itemMemory.upsert({
      where: { userId_itemId: { userId, itemId } },
      create: { userId, itemId, ...data },
      update: data,
    });
  }
}

// ---------------------------------------------------------------------------
// コイン付与（台帳に追記 → User キャッシュ更新）。idempotencyKey で二重付与防止。
// ---------------------------------------------------------------------------
async function grantReward(tx: Tx, userId: string, reward: Reward, refType: string, refId: string) {
  for (const [i, c] of reward.coins.entries()) {
    await tx.coinLedger.create({
      data: { userId, amount: c.amount, reason: c.reason, multiplier: c.multiplier, refType, refId, idempotencyKey: `${userId}:${refType}:${refId}:${c.reason}:${i}` }, // idempotencyKey は全ユーザーで一意 → userId を入れる
    });
  }
  for (let i = 0; i < reward.rareGachaTickets; i++) {
    await tx.gachaTicket.create({ data: { userId, kind: "RARE", source: refId } });
  }
  if (reward.total > 0) {
    await tx.user.update({ where: { id: userId }, data: { coins: { increment: reward.total }, totalCoinsEarned: { increment: reward.total } } });
  }
}

const NO_REWARD: Reward = { coins: [], rareGachaTickets: 0, total: 0 };

/** もういちど おくられた きろく（day の at）と いっしょに 入って いた れんぞくボーナス（なければ 0） */
async function sentStreakReward(tx: Tx, userId: string, day: string, at: Date): Promise<Reward> {
  const n = await tx.coinLedger.count({ where: { userId, refType: "streak", refId: day, createdAt: { gte: new Date(at.getTime() - 60_000), lte: new Date(at.getTime() + 60_000) } } });
  if (n === 0) return NO_REWARD;
  const u = await tx.user.findUniqueOrThrow({ where: { id: userId }, select: { streakDays: true } });
  return rewardForStreak(u.streakDays);
}

async function touchStreak(tx: Tx, userId: string, today: string): Promise<Reward> {
  const u = await tx.user.findUniqueOrThrow({ where: { id: userId } });
  if (u.lastStudyDate === today) return NO_REWARD;
  // loop141: よる 0時を またいだ レッスン（きのうの 日で かぞえる）が、もう きょうの 日に なった れんぞくを もどさない
  if (u.lastStudyDate && u.lastStudyDate > today) return fillStreakGap(tx, userId, today, u);
  const streak = nextStreak({ streakDays: u.streakDays, lastStudyDate: u.lastStudyDate }, today, daysBetween);
  await tx.user.update({ where: { id: userId }, data: { streakDays: streak, longestStreak: Math.max(u.longestStreak, streak), lastStudyDate: today } });
  return rewardForStreak(streak);
}

/**
 * loop150: きのう（today）の ぶんが あとから とどいた（12/31 23:50 に おくれなかった レッスンを、1/1 に テストを して から おくりなおした）。
 * まえは テストで 1/1 が さきに かぞえられて いて（12/30 → 1/1 で れんぞく 1）、12/31 は なにも しなかった → れんぞく 1 の まま・
 * 12/31 の 台帳も なく、保護者の 日も 1/1 に なった。lastStudyDate が today の つぎの 日で、today の 台帳が まだ ない とき だけ、
 * 台帳の 日を さかのぼって れんぞくを たてなおす（へらさない。おためしから ひきついだ 日は 台帳が ない ので すくなめ）
 */
export async function fillStreakGap(tx: Tx, userId: string, today: string, u: { lastStudyDate: string | null; streakDays: number; longestStreak: number }): Promise<Reward> {
  // loop151: つぎの 日 だけで なく 2日 さき まで（retry は 26時間 しんじる → 12/31 23:50 の ぶんが 1/2 1:00 に とどく ことも ある）
  if (!u.lastStudyDate || u.lastStudyDate <= today || u.lastStudyDate > shiftDay(today, 2)) return NO_REWARD;
  if ((await tx.coinLedger.count({ where: { userId, refType: "streak", refId: today } })) > 0) return NO_REWARD;
  // loop151: 400日の 下の はしを なくした（500日 れんぞくの 子が 402日 に なった）
  const rows = await tx.coinLedger.findMany({ where: { userId, refType: "streak", refId: { lte: u.lastStudyDate } }, select: { refId: true } });
  const days = new Set(rows.map((r) => r.refId));
  let run = 0;
  for (let d = shiftDay(today, -1); days.has(d); d = shiftDay(d, -1)) run++;
  // today の あと lastStudyDate まで あいだが ない とき だけ つながる
  let ahead = 0;
  for (let d = shiftDay(today, 1); d <= u.lastStudyDate && (days.has(d) || d === u.lastStudyDate); d = shiftDay(d, 1)) ahead++;
  const linked = shiftDay(today, ahead) === u.lastStudyDate;
  const streak = linked ? Math.max(u.streakDays, run + 1 + ahead) : u.streakDays;
  if (streak !== u.streakDays) await tx.user.update({ where: { id: userId }, data: { streakDays: streak, longestStreak: Math.max(u.longestStreak, streak) } });
  const day = rewardForStreak(run + 1);
  // loop151: たてなおした れんぞくが 7・14・30日 などに なった とき、その ボーナスも（まえは 1/1 が れんぞく 1 で もらった だけで きえた）
  if (streak === u.streakDays) return day;
  // loop152: さいごの 日 だけで なく、あいだの 日（1/1 が 7日め など）の ボーナスも（まだ もらって いない かず ＝ まえの れんぞくより 上）
  const bonus: Reward["coins"] = [];
  let tickets = 0;
  for (let n = Math.max(u.streakDays, run + 1) + 1; n <= streak; n++) {
    const r = rewardForStreak(n);
    bonus.push(...r.coins.slice(1)); // [0] は まいにちボーナス（それは もう もらった・day の ぶん）
    tickets += r.rareGachaTickets;
  }
  if (bonus.length === 0) return day;
  return { coins: [...day.coins, ...bonus], rareGachaTickets: day.rareGachaTickets + tickets, total: day.total + bonus.reduce((s, c) => s + c.amount, 0) };
}

// ---------------------------------------------------------------------------
// レッスン完了
// ---------------------------------------------------------------------------
/**
 * 改善ループ 4: 「もういちど おくる」（retry）で、まえの きろくと おなじ ものと みなす 時間。
 * loop148: 6時間 → 26時間。画面は テストの こたえを 1日（TEST_RESUME_MS）のこし、つぎの 日 ひらくと retry で おくりなおす。
 * 6時間 だと 20時に とどいて いた テストを 朝 また きろくし、コイン・れんぞく・まちがいの かず・「つまずき」が 2回に なった。
 * テストは 問題・こたえ・かかった 時間 ぜんぶ おなじ とき だけ、レッスンは この 回（sinceStartMs）の クリア だけ おなじと みる
 */
const RETRY_WINDOW_MS = 26 * 3600_000;
/** loop148: retry の sinceFinishMs を しんじる ながさ（画面の LESSON_UNSENT_MS 24時間 ＋ ゆとり） */
const RETRY_FINISH_MAX_MS = 26 * 3600_000;

/**
 * loop148: retry の レッスンを かぞえる 日。おくれなかった 12/31 23:50 の レッスンを 1/1 8:00 に おくりなおすと、まえは いまの 時刻で
 * かぞえて 1/1 に なり 12/31 が きえて れんぞくが 1 に もどった → さいしょに おくろうと した 時刻（sinceFinishMs）で かぞえる
 */
export function retryStudyDay(now: Date, sinceStartMs?: number, sinceFinishMs?: number): string {
  if (sinceFinishMs == null || !Number.isFinite(sinceFinishMs) || sinceFinishMs <= 0 || sinceFinishMs > RETRY_FINISH_MAX_MS) return lessonStudyDay(now, sinceStartMs);
  const finishedAt = new Date(now.getTime() - sinceFinishMs);
  const start = sinceStartMs != null && sinceStartMs >= sinceFinishMs ? sinceStartMs - sinceFinishMs : undefined;
  return lessonStudyDay(finishedAt, start);
}
/** loop141: よる 0時を またいで おわった レッスンを はじめた 日で かぞえる ながさ（これより ながい ときは おわった 日） */
export const MIDNIGHT_LESSON_MS = 3 * 3600_000;
/** loop149: completedAt が completedOn の つぎの 日の 0時 から MIDNIGHT_LESSON_MS いない（0時を またいで おわった）か */
export function finishedJustAfterMidnight(completedAt: Date, completedOn: string): boolean {
  return localDate(new Date(completedAt.getTime() - MIDNIGHT_LESSON_MS)) <= completedOn;
}
/** loop148 の 6時間（sinceStartMs の ない 古い 画面の レッスンの retry。ちがう 回を おなじ 回と みない ため） */
const LEGACY_LESSON_RETRY_MS = 6 * 3600_000;

/**
 * loop149: retry の sinceFinishMs を しんじるのは、その 時刻 まで に この レッスンを ひらいた きろく（lessonStepReach）が ある とき だけ。
 * まえは 新しい レッスンを いつでも「26時間 まえに おわった」と おくれば きのうで かぞえ、れんぞくを つなげ・1日の 回数を こえられた
 */
export async function trustedFinishMs(userId: string, lessonNo: number, now: Date, sinceStartMs?: number, sinceFinishMs?: number): Promise<number | undefined> {
  if (sinceFinishMs == null || !Number.isFinite(sinceFinishMs) || sinceFinishMs <= 0 || sinceFinishMs > RETRY_FINISH_MAX_MS) return undefined;
  // loop151: sinceStartMs の ない おくりは しんじない（いまの 画面は いつも つける。まえは なしで おくると 1週間 まえの きろくで きのうに できた）
  if (sinceStartMs == null || sinceStartMs < sinceFinishMs) return undefined;
  // loop150: この 回（sinceStartMs）の あいだに ひらいた きろく だけ（まえは 1週間 まえに 1回 ひらいた
  // だけの レッスンを いま おわって「26時間 まえ」と おくると きのうで かぞえ、1日の 回数・れんぞくを ごまかせた）。
  // loop151: reachedAt は さいごに 来た 時刻（recordStepReach）に なった ので、クリアずみの おさらいも おなじ きまり
  const n = await prisma.lessonStepReach.count({ where: { userId, lessonNo, reachedAt: { gte: new Date(now.getTime() - sinceStartMs - 60_000), lte: new Date(now.getTime() - sinceFinishMs + 60_000) } } }).catch(() => 0);
  return n > 0 ? sinceFinishMs : undefined;
}

/**
 * loop141: レッスンを かぞえる 日（日本時間）。23:40 に はじめて 0:10 に おわった レッスンは まえの 日の ぶん。
 * まえは おわった 日で かぞえ、12/30 → 12/31（0:10 に おわった）で 12/31 が きえて れんぞくが 1 に もどり、
 * 1月1日の 夜には その レッスンで 1日の 回数を つかって「きょうは ここまで」に なった。
 */
export function lessonStudyDay(now: Date, sinceStartMs?: number): string {
  const today = localDate(now);
  if (sinceStartMs == null || !Number.isFinite(sinceStartMs) || sinceStartMs <= 0 || sinceStartMs > MIDNIGHT_LESSON_MS) return today;
  const startDay = localDate(new Date(now.getTime() - sinceStartMs));
  return startDay < today ? startDay : today;
}
/**
 * loop142: テストを かぞえる 日。きょう（0時の あと）に おわった レッスンが はじめた 日（きのう）で かぞえられて いて、
 * それが MIDNIGHT_LESSON_MS いない なら、おなじ すわった 時間の つづき ＝ その 日。ほかは きょう
 */
/**
 * loop151: おなじ すわった 時間の つづき と みる のは、さいごの レッスンの こたえ から 1時間 まで（まえは 3時間 で、0:10 に おわった
 * 12/31 の レッスンの あと、初詣から かえって 2:30 に した アリーナも 12/31 に なり、1/1 が きえて れんぞくが きれた）
 */
export const SITTING_GAP_MS = 60 * 60_000;
export async function sittingDay(userId: string, now: Date): Promise<string> {
  const today = localDate(now);
  const last = await prisma.lessonProgress.findFirst({
    where: { userId, status: "COMPLETED", completedAt: { gte: new Date(now.getTime() - SITTING_GAP_MS), lte: now } },
    orderBy: { completedAt: "desc" }, select: { completedAt: true, completedOn: true },
  }).catch(() => null);
  if (last?.completedAt && last.completedOn && last.completedOn < today && localDate(last.completedAt) === today && finishedJustAfterMidnight(last.completedAt, last.completedOn)) return last.completedOn; // loop150: つぎの 日に おくりなおした レッスン（12/31 を 1/1 8:00）の あとの テストは きょう
  // loop148: おさらい（クリアずみの レッスンを もういちど）は completedAt が かわらない ので 上では わからない。23:40〜0:10 の おさらい
  // （12/31 で かぞえた）の あと 0:15 の テストが 1/1 に なり、1回 すわった だけで れんぞくが 2日 ふえた →
  // きょう（0時の あと）に レッスンの こたえが 入って いて、れんぞくの さいごの 日が まだ きのう ＝ その レッスンは きのうで かぞえた
  const resp = await prisma.itemResponse.findFirst({
    where: { userId, attemptId: null, createdAt: { gte: new Date(now.getTime() - SITTING_GAP_MS), lte: now } },
    orderBy: { createdAt: "desc" }, select: { createdAt: true },
  }).catch(() => null);
  if (!resp || localDate(resp.createdAt) !== today) {
    // loop152: レッスン（23:20〜0:05・12/31）→ 0:10 の ミニテスト（12/31）→ 1:00 の ボステスト。テストの こたえは attemptId が ある ので
    // 上では 見えず、ボスが 1/1 に なって 1回 すわった だけで れんぞく +2 → 1時間 いないの まえの テストが きのうで かぞえられて いれば その 日
    const prev = await prisma.testAttempt.findFirst({
      where: { userId, createdAt: { gte: new Date(now.getTime() - SITTING_GAP_MS), lte: now } },
      orderBy: { createdAt: "desc" }, select: { createdAt: true, takenOn: true },
    }).catch(() => null);
    if (prev && prev.takenOn < today && localDate(prev.createdAt) === today && prev.takenOn >= localDate(new Date(now.getTime() - MIDNIGHT_LESSON_MS))) return prev.takenOn;
    return today;
  }
  const u = await prisma.user.findUnique({ where: { id: userId }, select: { lastStudyDate: true } }).catch(() => null);
  const day = u?.lastStudyDate;
  return day && day < today && day >= localDate(new Date(resp.createdAt.getTime() - MIDNIGHT_LESSON_MS)) ? day : today;
}
/** 改善ループ 40: クリアして すぐ（1分 いない）に おなじ レッスンが また とどいた ＝ おなじ ものが 2回 おくられた（レッスンは 1分では おわらない） */
const DOUBLE_SEND_MS = 60_000;

/** retry: まえに おくったが 返事が とどかなかった。もう きろくずみなら、2回 きろくせず その ときの ごほうびを かえす */
export async function completeLesson(userId: string, lessonNo: number, input: { quizScore: number; speedListeningBest?: number; logs: AnswerLog[]; conversationFinished?: boolean; retry?: boolean; sinceStartMs?: number; sinceFinishMs?: number }, now = new Date()) {
  const { nodes } = await getStageMap(userId, now);
  const guard = canStartLesson(nodes, lessonNo);
  if (!guard.ok) return { ok: false as const, reasonJa: guard.reasonJa };
  // おうちの方が決めた「1日のレッスン回数」（設定がなければ制限なし）
  const limit = await checkDailyLessonLimit(userId, lessonNo, now);
  if (!limit.ok && !(await startedRecently(userId, lessonNo, now))) return { ok: false as const, reasonJa: limit.reasonJa, code: limit.code };
  if (input.quizScore < CURRICULUM_RULES.lessonQuizPassRate) {
    return { ok: false as const, reasonJa: "クイズを もう いっかい やってみよう！7わり できたら クリアだよ。", code: "QUIZ_LOW" };
  }
  const today = input.retry ? retryStudyDay(now, input.sinceStartMs, await trustedFinishMs(userId, lessonNo, now, input.sinceStartMs, input.sinceFinishMs)) : lessonStudyDay(now, input.sinceStartMs);

  return prisma.$transaction(async (tx) => {
    // loop137: おなじ 子の レッスンの おくりを 1つずつ（まえは 2つ どうじに とどくと 2つめが ごほうびの キーで ぶつかって 500 →「もういちど おくる」）
    await lockLearnerRow(tx, userId);
    const prev = await tx.lessonProgress.findUnique({ where: { userId_lessonNo: { userId, lessonNo } } });
    const alreadyCompleted = prev?.status === "COMPLETED";
    // 改善ループ 54: おさらい（クリアずみの レッスンを もういちど）で、もう ごうかくした まとめ・ボスへ また さそわない
    const gate = gateTestAfterLesson(lessonNo);
    const gateDone = !!gate && alreadyCompleted && (await tx.testAttempt.count({ where: { userId, assessmentId: gate.id, passed: true, source: "NORMAL" } })) > 0;
    const nextTest = (gate && !gateDone ? gate : reviewQuestFor(lessonNo))?.id;
    // 改善ループ 129: 「もう きろくずみ」は この 回（はじめてから いま まで）に クリアした ときだけ。まえは おさらい（クリアずみの
    // レッスンを もういちど）を「もういちど おくる」と、6時間 いない なら はじめの クリアの コインを「+N」と 見せ（もらえない）、
    // おさらいの こたえも 記憶モデルに 入らなかった。sinceStartMs の ない 古い 画面は いままでどおり
    const thisAttempt = input.sinceStartMs == null || (prev?.completedAt != null && prev.completedAt.getTime() >= now.getTime() - input.sinceStartMs - 5_000);
    if (alreadyCompleted && prev?.completedAt && thisAttempt && now.getTime() - prev.completedAt.getTime() < (input.retry ? (input.sinceStartMs == null ? LEGACY_LESSON_RETRY_MS : RETRY_WINDOW_MS) : DOUBLE_SEND_MS)) {
      const rows = await tx.coinLedger.findMany({ where: { userId, refType: { in: ["lesson", "conversation"] }, refId: `${lessonNo}` }, orderBy: { amount: "desc" }, select: { amount: true, reason: true } });
      return { ok: true as const, reward: rewardFromLessonLedger(rows), streakReward: await sentStreakReward(tx, userId, prev.completedOn ?? today, prev.completedAt), nextTest };
    }
    // 改善ループ 130: おさらいの「もういちど おくる」で、まえの おくりが じつは とどいて いた（completedAt は はじめの クリアの まま
    // なので 上では わからない）→ この 回の こたえが もう ある なら 2回 きろくしない（まちがいを 2回 かぞえて 記憶が 2ばい へった）。
    // ごほうびは この 回に もらった ぶん（かいわの +5 など）を かえす
    if (alreadyCompleted && input.retry && input.sinceStartMs != null && input.logs.length > 0) {
      // loop143: さがす はばは この 回を はじめてから ぜんぶ（loop142 の 6時間 だと、6日 のこる とちゅうの おさらいで まえの おくりが
      // 6時間 より まえに とどいて いた とき こたえを 2回 きろくした）。かわりに「この 回の こたえ ぜんぶ（ことば × 問題の かたち）が
      // おなじ 時刻に 入って いる おくり」だけを「もう とどいた」と みる（1回の おくりは ぜんぶ おなじ createdAt。ほかの レッスンの
      // クイズが おなじ ことばを すこし ふくんで いても まちがえない）
      const start = new Date(now.getTime() - input.sinceStartMs - 5_000);
      const want = new Set(input.logs.map((l) => `${l.itemId}|${l.questionType}`));
      const rowsIn = await tx.itemResponse.findMany({
        where: { userId, attemptId: null, itemId: { in: [...new Set(input.logs.map((l) => l.itemId))] }, createdAt: { gte: start, lt: now } },
        orderBy: { createdAt: "desc" }, select: { createdAt: true, itemId: true, questionType: true },
      });
      const batches = new Map<number, Set<string>>();
      for (const r of rowsIn) {
        const t = r.createdAt.getTime();
        const b = batches.get(t) ?? new Set<string>();
        b.add(`${r.itemId}|${r.questionType}`);
        batches.set(t, b);
      }
      const sentAt = [...batches.entries()].filter(([, b]) => [...want].every((k) => b.has(k))).map(([t]) => t).sort((a, b) => b - a)[0];
      const sent = sentAt == null ? null : { createdAt: new Date(sentAt) };
      if (sent) {
        const rows = await tx.coinLedger.findMany({ where: { userId, refType: { in: ["lesson", "conversation"] }, refId: `${lessonNo}`, createdAt: { gte: new Date(sent.createdAt.getTime() - 60_000) } }, orderBy: { amount: "desc" }, select: { amount: true, reason: true } });
        return { ok: true as const, reward: rewardFromLessonLedger(rows), streakReward: await sentStreakReward(tx, userId, lessonStudyDay(sent.createdAt, input.sinceStartMs - (now.getTime() - sent.createdAt.getTime())), sent.createdAt), nextTest, again: true };
      }
    }
    // 今日これまでに完了した新しいレッスン数（今回を含まない）→ 1日の回数でコインが変わる
    const completedTodayBefore = alreadyCompleted ? 0 : await tx.lessonProgress.count({ where: { userId, status: "COMPLETED", completedOn: today } });
    await tx.lessonProgress.upsert({
      where: { userId_lessonNo: { userId, lessonNo } },
      create: { userId, lessonNo, status: "COMPLETED", completedAt: now, completedOn: today, quizScore: input.quizScore, speedListeningBest: input.speedListeningBest },
      update: alreadyCompleted ? { quizScore: Math.max(prev!.quizScore ?? 0, input.quizScore) } : { status: "COMPLETED", completedAt: now, completedOn: today, quizScore: input.quizScore, speedListeningBest: input.speedListeningBest },
    });
    await recordResponses(tx, userId, input.logs, "NORMAL", null, now);
    const reward = rewardForLesson({ alreadyCompleted, completedTodayBefore });
    await grantReward(tx, userId, reward, "lesson", `${lessonNo}`);
    // AIキャラとの かいわを さいごまで やった → レッスンごとに1回だけ +5（台帳の idempotencyKey で二重付与を防ぐ）
    const convKey = `${userId}:conversation:${lessonNo}:CONVERSATION_FINISHED:0`;
    const convAlready = input.conversationFinished ? (await tx.coinLedger.findUnique({ where: { idempotencyKey: convKey } })) != null : true;
    const convReward = rewardForConversation({ finished: !!input.conversationFinished, alreadyRewarded: convAlready });
    await grantReward(tx, userId, convReward, "conversation", `${lessonNo}`);
    const streakReward = await touchStreak(tx, userId, today);
    await grantReward(tx, userId, streakReward, "streak", today);
    // nextTest: 次に進むためのゲート（まとめ/ボス）があればそれ、無ければ復習クエスト（あした）
    return { ok: true as const, reward: mergeRewards(reward, convReward), streakReward, nextTest, again: alreadyCompleted };
  });
}

// ---------------------------------------------------------------------------
// テスト出題
// ---------------------------------------------------------------------------
export async function startTest(userId: string, assessmentId: string, opts: { arenaMode?: ArenaMode; reviewAlertId?: string }, now = new Date()) {
  const a = getAssessment(assessmentId) ?? treasureAssessment(assessmentId);
  if (!a) return { ok: false as const, reasonJa: "テストが みつからないよ" };

  let fixedItemIds: string[] | undefined;
  if (a.kind === "TREASURE") {
    const alert = await prisma.reviewAlert.findFirst({ where: { id: opts.reviewAlertId, userId, status: { in: ["OFFERED", "ACCEPTED"] } } });
    if (!alert || alert.expiresAt < now) return { ok: false as const, reasonJa: "この おたからは もう きえちゃった…また あした！" };
    await prisma.reviewAlert.update({ where: { id: alert.id }, data: { status: "ACCEPTED" } });
    fixedItemIds = alert.itemIds;
  } else if (a.kind === "ARENA") {
    const { arenas } = await getStageMap(userId, now);
    if (!arenas.find((x) => x.assessment.id === a.id)?.unlocked) return { ok: false as const, reasonJa: "ボスを たおすと アリーナが ひらくよ！" };
  } else {
    const { nodes } = await getStageMap(userId, now);
    const guard = canTakeGateTest(nodes, a.id);
    if (!guard.ok) {
      const day = await checkDailyLessonLimit(userId, 0, now).catch(() => ({ ok: true as const }));
      return { ok: false as const, reasonJa: day.ok ? guard.reasonJa : canTakeGateTest(nodes, a.id, true).reasonJa };
    }
  }

  const seed = hashSeed(`${userId}:${a.id}:${now.getTime()}`);
  const memories = a.kind === "ARENA" ? await loadMemories(userId) : undefined;
  // loop140: 1・2年（かなモード）の 子には 漢字の いみを えらぶ 問題を 出さない（さいてんも おなじ kana で つくりなおす）
  const kana = await kanaForUser(userId, now);
  const questions = buildTestQuestions(a, { seed, memories, now, arenaMode: opts.arenaMode, fixedItemIds, kana });
  return { ok: true as const, assessment: a, seed, kana, questions };
}

/** お宝アラート用の動的テスト定義: "treasure-<lessonNo>" */
function treasureAssessment(id: string) {
  const m = /^treasure-(\d+)$/.exec(id);
  if (!m) return undefined;
  const n = Number(m[1]);
  return { id, kind: "TREASURE" as const, rangeStart: n, rangeEnd: n, questionCount: CURRICULUM_RULES.treasureQuestions, passRate: CURRICULUM_RULES.treasurePassRate, unlocksLesson: null };
}

// ---------------------------------------------------------------------------
// テスト採点・提出
// ---------------------------------------------------------------------------
export interface SubmittedAnswer {
  questionId: string;
  value: string; // choice.id / 入力文字列 / 発音スコア("0.82")
  responseMs?: number;
}

export interface QuestionFeedback {
  questionId: string;
  correct: boolean;
  verdict?: Verdict;
  feedbackJa: string;
  explanationJa?: string; // 救済措置: 不正解時の解説
  correctAnswer?: string;
}

export async function submitTest(
  userId: string,
  input: { assessmentId: string; seed: number; answers: SubmittedAnswer[]; arenaMode?: ArenaMode; reviewAlertId?: string; askedKeys?: string[]; retry?: boolean; kana?: boolean; minLesson?: number },
  now = new Date(),
) {
  const started = await startTestQuestionsForGrading(userId, input, now);
  if (!started.ok) return started;
  const { assessment: a, questions } = started;
  const strictness: Strictness = a.kind === "MINI" || a.kind === "BOSS" ? "school" : "lenient";

  const feedback: QuestionFeedback[] = [];
  const logs: AnswerLog[] = [];
  for (const q of questions) {
    const ans = input.answers.find((x) => x.questionId === q.id);
    const fb = await gradeQuestion(q, ans?.value ?? "", strictness);
    feedback.push(fb);
    // 改善ループ 50: マイクなしの「いえたよ！」は レッスンと おなじ speak_self（「おぼえた たんご」に かぞえない）
    const self = q.type === "speak" && ans?.value === SELF_SPOKEN;
    logs.push({ itemId: q.itemId, skill: q.skill, questionType: self ? "speak_self" : q.type, correct: fb.correct, ...(q.type === "speak" ? { score: spokenLogScore(ans?.value ?? "") } : {}), responseMs: ans?.responseMs, playbackRate: q.playbackRate, answer: ans?.value });
  }
  const score = feedback.filter((f) => f.correct).length / Math.max(1, questions.length);
  const passed = score >= a.passRate;
  // loop142: 0時を またいで おわった レッスン（loop141 で はじめた 日の ぶん）の すぐ あとの テストも おなじ 日。まえは 23:40〜0:10 の
  // レッスン（12/30）の あと 0:15 の テストが 12/31 に なり、1回 すわった だけで れんぞくが 2日 ふえた
  const today = await sittingDay(userId, now);
  const source: AttemptSource = a.kind === "ARENA" ? "ARENA" : a.kind === "TREASURE" ? "TREASURE_ALERT" : "NORMAL";
  // TREASURE は動的ID（treasure-12）なので Assessment テーブルの共通行 "treasure" にぶら下げる
  const assessmentRowId = a.kind === "TREASURE" ? "treasure" : a.id;

  return prisma.$transaction(async (tx) => {
    // loop137: おなじ 子の テストの おくりを 1つずつ（まえは 20秒 こえて「もういちど さいてん」・2つの タブで、まだ コミット されて いない
    // 1回めが 見えず、「はじめての ごうかく」の ごほうび・ボスの レア券が 2回 出た）。この あとの よみは 1回めの コミットを 見る
    await lockLearnerRow(tx, userId);
    // 改善ループ 54: ごうかくずみの まとめ・ボスを もういちど → もう クリアした レッスンを「ひらいた！」と いわない・そこへ すすめない
    const opens = async (ok: boolean) =>
      ok && a.unlocksLesson != null && (await tx.lessonProgress.count({ where: { userId, lessonNo: a.unlocksLesson, status: "COMPLETED" } })) === 0 ? a.unlocksLesson : null;
    // 改善ループ 4: 返事が とどかず もういちど おくられた → まえの けっかを そのまま（まえは 2回め あつかいで ごほうびが +0・アリーナは コインが 2回）
    const sent = input.retry ? await findSameAttempt(tx, userId, assessmentRowId, logs, now) : null;
    if (sent) {
      const reward = sent.coinsAwarded === 0 ? NO_REWARD : rewardForTest({
        kind: a.kind, passed: sent.passed, score: sent.score, isFirstAttempt: sent.isFirstAttempt, alreadyPassed: false,
        arenaPlaysToday: sent.coinsAwarded >= COIN_RULES.arenaPlay ? 0 : COIN_RULES.arenaFullRewardPlaysPerDay, viaTreasureAlert: a.kind === "TREASURE",
      });
      return { ok: true as const, score: sent.score, passed: sent.passed, passRate: a.passRate, feedback, reward, streakReward: await sentStreakReward(tx, userId, sent.takenOn, sent.createdAt), unlocksLesson: await opens(sent.passed),
        alreadyPassed: (await tx.testAttempt.count({ where: { userId, assessmentId: assessmentRowId, passed: true, createdAt: { lt: sent.createdAt } } })) > 0 };
    }
    const prevAttempts = a.kind === "TREASURE" ? [] : await tx.testAttempt.findMany({ where: { userId, assessmentId: a.id } });
    // 改善ループ 62: 「1にち 5かい まで」は コインが もらえた 回だけ かぞえる（まえは 6わり に とどかず 0コインの 回も かぞえ、
    // むずかしくて 5回 まちがえた 子は、そのあと できても 3コイン だった）
    const arenaPlaysToday = a.kind === "ARENA"
      ? await tx.testAttempt.count({ where: { userId, source: "ARENA", takenOn: today, score: { gte: CURRICULUM_RULES.arenaCoinMinScore } } })
      : 0;
    // 改善ループ 52: おたからの ごほうびは 1回だけ（まえは べつの タブに のこった おなじ おたからを だすと、また 2ばいの コイン）
    const treasureDone = a.kind === "TREASURE" && (await tx.reviewAlert.findFirst({ where: { id: input.reviewAlertId ?? "", userId } }))?.status === "CLEARED";
    const reward = treasureDone ? NO_REWARD : rewardForTest({
      kind: a.kind,
      passed,
      score,
      isFirstAttempt: prevAttempts.length === 0,
      alreadyPassed: prevAttempts.some((p) => p.passed),
      arenaPlaysToday,
      viaTreasureAlert: a.kind === "TREASURE",
    });
    const attempt = await tx.testAttempt.create({
      data: { userId, assessmentId: assessmentRowId, source, reviewAlertId: input.reviewAlertId, score, passed, isFirstAttempt: prevAttempts.length === 0, coinsAwarded: reward.total, takenOn: today },
    });
    await recordResponses(tx, userId, logs, source, attempt.id, now);
    await grantReward(tx, userId, reward, "attempt", attempt.id);
    if (a.kind === "TREASURE" && passed && input.reviewAlertId) {
      await tx.reviewAlert.updateMany({ where: { id: input.reviewAlertId, userId }, data: { status: "CLEARED", clearedAt: now } });
    }
    // 改善ループ 5: アリーナ（コインが もらえる 正答率）・おたから（ごうかく）だけの 日も べんきょうした 日。まえは れんぞくが きれ、
    // おうちの方の「最終学習」も かわらなかった（この1週間の しるしには 出て いた）。てきとうに おした だけの 日は かぞえない
    const studied = source === "NORMAL" || (source === "ARENA" ? score >= CURRICULUM_RULES.arenaCoinMinScore : passed);
    const streakReward = studied ? await touchStreak(tx, userId, today) : NO_REWARD;
    await grantReward(tx, userId, streakReward, "streak", today);
    // 改善ループ 89: まえに ごうかくして いた（つぎの レッスンは もう ひらいて いる）→ 画面で「ひらいた！」と いわない
    return { ok: true as const, score, passed, passRate: a.passRate, feedback, reward, streakReward, unlocksLesson: await opens(passed), alreadyPassed: prevAttempts.some((p) => p.passed) };
  });
}

/** loop137: その 子の User 行を トランザクションの おわりまで ロック（Postgres の FOR UPDATE）。raw の ない テスト用の DB では なにも しない */
export async function lockLearnerRow(tx: unknown, userId: string): Promise<void> {
  const db = tx as { $queryRaw?: (s: TemplateStringsArray, ...v: unknown[]) => Promise<unknown> };
  if (typeof db.$queryRaw !== "function") return;
  await (db as { $queryRaw: (s: TemplateStringsArray, ...v: unknown[]) => Promise<unknown> }).$queryRaw`SELECT id FROM "User" WHERE id = ${userId} FOR UPDATE`;
}

/** さいごの 受けた きろくが、いま おくられた こたえと ぜんぶ おなじ（問題・こたえ・かかった 時間）なら それ */
async function findSameAttempt(tx: Tx, userId: string, assessmentId: string, logs: AnswerLog[], now: Date) {
  const last = await tx.testAttempt.findFirst({ where: { userId, assessmentId, createdAt: { gte: new Date(now.getTime() - RETRY_WINDOW_MS) } }, orderBy: { createdAt: "desc" } });
  if (!last) return null;
  const rows = await tx.itemResponse.findMany({ where: { userId, attemptId: last.id }, select: { itemId: true, questionType: true, answer: true, responseMs: true } });
  const sign = (l: readonly { itemId: string; questionType: string; answer?: string | null; responseMs?: number | null }[]) =>
    l.map((x) => JSON.stringify([x.itemId, x.questionType, x.answer ?? null, x.responseMs ?? null])).sort().join();
  return rows.length > 0 && sign(rows) === sign(logs) ? last : null;
}

async function startTestQuestionsForGrading(userId: string, input: { assessmentId: string; seed: number; arenaMode?: ArenaMode; reviewAlertId?: string; askedKeys?: string[]; kana?: boolean; minLesson?: number }, now: Date) {
  const a = getAssessment(input.assessmentId) ?? treasureAssessment(input.assessmentId);
  if (!a) return { ok: false as const, reasonJa: "テストが みつからないよ" };
  let fixedItemIds: string[] | undefined;
  if (a.kind === "TREASURE") {
    const alert = await prisma.reviewAlert.findFirst({ where: { id: input.reviewAlertId, userId } });
    fixedItemIds = alert?.itemIds;
  }
  // アリーナは 出題した ときの 記憶で えらぶ → 画面が 出題の 問題の しるし（askedKeys）を いっしょに おくる（なければ いまの 記憶で）
  const memories = a.kind === "ARENA" ? await loadMemories(userId) : undefined;
  // loop141: 出題の ときの kana（画面が おくる）を つかう。まえは さいてんの ときに もういちど きめて、
  // 学年の かわりめ（4月1日・保護者が 学年を かえた）や 電波なしの 出題（kana なし）で 問題が ずれ、ただしい こたえが ×に なった。
  // kana は 問題の 形だけを かえる（どちらでも 正解の しるしは サーバーが つくる）ので 画面の 値を しんじて よい
  const kana = typeof input.kana === "boolean" ? input.kana : await kanaForUser(userId, now);
  // loop147: 電波なしで ブラウザが つくった テストは、ブラウザに あった まえの レッスン だけで つくりなおす（minLesson。選択肢を せまく する だけ・正解の しるしは サーバーが つくる）
  const questions = buildTestQuestions(a, { seed: input.seed, memories, now, arenaMode: input.arenaMode, fixedItemIds, askedKeys: input.askedKeys, kana, minLesson: input.minLesson });
  return { ok: true as const, assessment: a, questions };
}

async function gradeQuestion(q: Question, value: string, strictness: Strictness): Promise<QuestionFeedback> {
  if (q.type === "spell") {
    const g = await gradeWritten({ expected: q.answer, answer: value, strictness, itemId: q.itemId });
    return { questionId: q.id, correct: g.verdict === "PASS", verdict: g.verdict, feedbackJa: g.feedbackJa, explanationJa: g.verdict === "PASS" ? undefined : q.explanationJa, correctAnswer: g.verdict === "PASS" ? undefined : q.answer };
  }
  if (q.type === "speak") {
    const correct = spokenOk(value);
    return { questionId: q.id, correct, feedbackJa: correct ? "いい はつおん！" : "もういちど まねして みよう！", explanationJa: correct ? undefined : q.explanationJa };
  }
  const correct = value === q.answer;
  const right = q.choices?.find((c) => c.id === q.answer)?.label ?? q.answer;
  return { questionId: q.id, correct, feedbackJa: correct ? "せいかい！" : "ざんねん！", explanationJa: correct ? undefined : q.explanationJa, correctAnswer: correct ? undefined : right };
}

// ---------------------------------------------------------------------------
// お宝復習アラート（ログイン時に呼ぶ）
// ---------------------------------------------------------------------------
export async function getOrCreateTreasureAlert(userId: string, now = new Date(), rng?: () => number) {
  const today = localDate(now);
  const todays = await prisma.reviewAlert.findFirst({ where: { userId, offeredOn: today }, orderBy: { createdAt: "desc" } });
  if (todays) {
    return todays.status === "OFFERED" || todays.status === "ACCEPTED" ? { show: true, alert: todays, messageJa: alertMessage(todays.lessonNo) } : { show: false };
  }
  const [memories, { completedLessons }] = await Promise.all([loadMemories(userId), loadProgress(userId)]);
  // loop150: のぞくのは きのう・きょう した いちばん さきの レッスン だけ。まえは いつも さいごに クリアした レッスンを のぞき、
  // L1200 を おえた 子（ほかに すすむ レッスンが ない）や 2週間 やすんだ 子の さいごの レッスンが ずっと おたからに 出なかった
  const yesterday = shiftDay(today, -1);
  const recent = [...completedLessons].filter(([, d]) => d >= yesterday).map(([n]) => n);
  const current = recent.length > 0 ? Math.max(...recent) + 1 : Math.max(0, ...completedLessons.keys()) + 2;
  const candidates = findForgettingLessons(ALL_ITEMS, memories, current, now);
  const decision = decideTreasureAlert({ candidates, alreadyOfferedToday: false, rng: rng ?? dayRng(hashSeed(`treasure:${userId}:${today}`)) });
  if (!decision.show || !decision.candidate) return { show: false };

  const alert = await prisma.reviewAlert.create({
    data: {
      userId,
      lessonNo: decision.candidate.lessonNo,
      itemIds: decision.candidate.itemIds.slice(0, CURRICULUM_RULES.treasureQuestions),
      retrievability: decision.candidate.avgRetrievability,
      offeredOn: today,
      expiresAt: endOfLocalDay(now),
    },
  });
  return { show: true, alert, messageJa: decision.messageJa };
}

// run20 D: 子どもに 出す 文なので どの 学年も かなで（domain/treasureAlert.ts と おなじ 文）
const alertMessage = (n: number) => `きみ、すこし まえに やった Lesson ${n} の たんごを わすれかけてるみたいビリ！いま クリアすると コイン2ばいビリ！`;

/** 「あとで」。改善ループ 46: いちど ちょうせんして とどかなかった あと（ACCEPTED）も とじる（まえは その日 マップを ひらく たびに また 出た） */
export async function dismissTreasureAlert(userId: string, alertId: string) {
  await prisma.reviewAlert.updateMany({ where: { id: alertId, userId, status: { in: ["OFFERED", "ACCEPTED"] } }, data: { status: "DISMISSED" } });
}

// ---------------------------------------------------------------------------
// 習得率ダッシュボード
// ---------------------------------------------------------------------------
/** 習得率を計算するだけ（DB には書かない）。保護者の「ようす」画面でも使う */
export async function computeUserMastery(userId: string, now = new Date()) {
  const since = new Date(now.getTime() - 30 * 86_400_000);
  const [memories, { completedLessons }, recent] = await Promise.all([
    loadMemories(userId),
    loadProgress(userId),
    // 改善ループ 130: now より あとの こたえは 入れない（すぎた 月の レポートに その あとの こたえが まざって いた）
    prisma.itemResponse.findMany({ where: { userId, createdAt: { gte: since, lte: now } }, orderBy: { createdAt: "desc" }, take: 500 }),
  ]);
  const asOfDay = localDate(now);
  const introduced = ALL_ITEMS.filter((i) => { const d = completedLessons.get(i.lessonNo); return d != null && d <= asOfDay; });
  const result = computeMastery({
    introducedItems: introduced,
    totalItemCount: ALL_ITEMS.length,
    memories,
    recentResponses: recent as ResponseLog[],
    now,
  });
  return { result, completedLessons };
}

/** 改善ループ 31: おぼえた たんご（1回は 正解した 単語 → はじめての 日）。レポート・おうちの方の ページだけが つかう */
export async function loadLearnedWords(userId: string): Promise<LearnedWords> {
  const [first, self, memories, carry] = await Promise.all([
    prisma.itemResponse.groupBy({ by: ["itemId"], where: { userId, correct: true, questionType: { not: "speak_self" } }, _min: { createdAt: true } }),
    prisma.itemResponse.groupBy({ by: ["itemId"], where: { userId, questionType: "speak_self" } }),
    prisma.itemMemory.findMany({ where: { userId }, select: { itemId: true, reviewCount: true, lapses: true, lastReviewedAt: true } }),
    prisma.coinLedger.findFirst({ where: { userId, reason: "TRIAL_CARRY_OVER" }, select: { id: true } }),
  ]);
  // 改善ループ 59: おためしを ひきついだ 子だけ、レッスンの 日も 読む
  const lessons = carry ? await prisma.lessonProgress.findMany({ where: { userId, status: "COMPLETED" }, select: { lessonNo: true, completedOn: true } }) : [];
  const rows = {
    lessonDays: new Map(lessons.flatMap((l) => (l.completedOn ? [[l.lessonNo, l.completedOn] as const] : []))),
    firstCorrect: first.flatMap((r) => (r._min.createdAt ? [{ itemId: r.itemId, at: r._min.createdAt }] : [])),
    selfReported: new Set(self.map((r) => r.itemId)),
    memories,
  };
  // 改善ループ 47: ひきついだ 単語に「いえたよ」が ついた ときだけ、この子の こたえを 読んで たしかめる
  const unclear = [...new Set([...unclearItemIds(rows), ...earlierLessonItemIds(rows)])];
  const ownResponses = unclear.length > 0
    ? await prisma.itemResponse.findMany({ where: { userId, itemId: { in: unclear } }, select: { itemId: true, correct: true, createdAt: true } })
    : [];
  return learnedWordsOf({ ...rows, ownResponses });
}

/**
 * 改善ループ 59: from 〜 to（"YYYY-MM-DD"）に レッスンを さいごまで やった 日（クリアずみの レッスンの「おさらい」も）。
 * lessonProgress は はじめて クリアした 日だけなので、おさらいだけの 日は「連続」と「最終学習」に 入るのに、「学習した日」に 入らなかった。
 * 1回の おくりものは おなじ createdAt なので、createdAt で まとめて 読む（テストの こたえは attemptId が ある）
 */
export async function loadLessonDays(userId: string, from: string, to: string): Promise<Set<string>> {
  const t = (day: string, add: number) => new Date(Date.parse(`${day}T00:00:00Z`) + add * 86_400_000);
  const rows = await prisma.itemResponse.groupBy({ by: ["createdAt"], where: { userId, attemptId: null, createdAt: { gte: t(from, -1), lt: t(to, 2) } } });
  // loop149: こたえを ほぞんした 時計の 日 では なく、れんぞくが かぞえた 日（れんぞくの 台帳 refType "streak" の refId）に そろえる。
  // まえは 12/31 23:40〜0:10 の レッスンが 1/1 にも 入り（保護者の 週・1月の PDF に しなかった 日）、つぎの 日の おくりなおしは 1/1 に なった
  const ledger = await prisma.coinLedger.findMany({ where: { userId, refType: "streak", refId: { gte: shiftDay(from, -2), lte: shiftDay(to, 1) } }, select: { refId: true, createdAt: true } }).catch(() => []);
  return new Set(rows.map((r) => countedDay(r.createdAt, ledger)).filter((d) => d >= from && d <= to));
}

/** loop149: さいごの ボスに ごうかく したか（レッスンが ぜんぶ おわった 子 だけ 読む。読めない ときは した ことに する） */
export async function finalBossPassed(userId: string, lessonsDone: number, asOf?: string): Promise<boolean> {
  if (lessonsDone < TOTAL_LESSONS) return true;
  // loop150: すぎた 月の レポート（asOf ＝ 月末）は その 日 までの ごうかく だけ（12/5 の ごうかくが 11月の コメントに 出た）
  return prisma.testAttempt.count({ where: { userId, assessmentId: `boss-1-${TOTAL_LESSONS}`, passed: true, source: "NORMAL", ...(asOf ? { takenOn: { lte: asOf } } : {}) } }).then((n) => n > 0, () => true);
}

/** loop149: 1回の レッスンの おくり（時刻 at）を かぞえた 日。台帳が ない（古い・ひきついだ）ときは 時計の 日 */
export function countedDay(at: Date, ledger: { refId: string | null; createdAt: Date }[]): string {
  const d = localDate(at);
  const t = at.getTime();
  // loop150: その 日か まえの 日の 台帳 だけ（12/31 23:59:40 の 2回めの レッスンを 1/1 0:00:30 の 台帳で 1/1 に しない）
  // loop151: 60秒 いないに 2行 ある（1/1 7:59:30 の テスト と 8:00 に おくりなおした 12/31 の レッスン）ときは いちばん ちかい 行
  const exact = ledger
    // loop152: 2日 まえも（retry は 26時間 しんじる → 12/31 23:50 の おさらいを 1/2 0:30 に おくりなおすと 台帳は 12/31）
    .filter((l) => l.refId && (l.refId === d || l.refId === shiftDay(d, -1) || l.refId === shiftDay(d, -2)) && Math.abs(l.createdAt.getTime() - t) <= 60_000)
    .sort((a, b) => Math.abs(a.createdAt.getTime() - t) - Math.abs(b.createdAt.getTime() - t))[0];
  if (exact?.refId) return exact.refId;
  // その 日が もう かぞえて あった（その 日の さいしょの おくりでは ない）
  if (ledger.some((l) => l.refId === d && l.createdAt.getTime() <= t + 60_000)) return d;
  // まだ その 日が ない のに きのうが ある ＝ 0時を またいだ レッスン・つぎの 日の おくりなおし（きのうで かぞえた）
  const prev = shiftDay(d, -1);
  if (ledger.some((l) => l.refId === prev)) return prev;
  return d;
}

function shiftDay(day: string, add: number): string {
  return new Date(Date.parse(`${day}T00:00:00Z`) + add * 86_400_000).toISOString().slice(0, 10);
}

export async function getDashboard(userId: string, now = new Date()) {
  const [{ result, completedLessons }, history] = await Promise.all([
    computeUserMastery(userId, now),
    // さいきんの 60日（改善ループ 5: まえは 古い じゅんで 60 → 61日めから グラフが うごかなかった）
    prisma.masterySnapshot.findMany({ where: { userId }, orderBy: { date: "desc" }, take: 60 }).then((r) => r.reverse()),
  ]);

  // 日次スナップショット（推移グラフ用）。同日は上書き。
  const date = localDate(now);
  const s = result.scores;
  const snap = { schoolTest: s.SCHOOL_TEST, phonics: s.PHONICS, listening: s.LISTENING, speaking: s.SPEAKING, vocabulary: s.VOCABULARY, writing: s.WRITING, overall: result.overall, coverage: result.coverage };
  // loop135: ステータスは 30秒ごとに よみなおす。きょうの 行が もう おなじ 値なら かかない（まえは 1タブ 1時間に 120 回 かいて いた）
  const todayRow = history.find((h) => h.date === date) as Record<string, unknown> | undefined;
  const same = !!todayRow && (Object.keys(snap) as (keyof typeof snap)[]).every((k) => todayRow[k] === snap[k]);
  // loop136: だれでも ない（NO_LEARNER_ID "no-learner"・プランが おわった ときなど）は かかない（まえは 30秒ごとに 外部キーの エラー）
  if (!same && userId !== "no-learner") await prisma.masterySnapshot.upsert({ where: { userId_date: { userId, date } }, create: { userId, date, ...snap }, update: snap });

  return {
    ...result,
    lessonsCompleted: completedLessons.size,
    // 改善ループ 124: 子どもの 画面も おうちの方の ページと おなじ きめかた（ループ 57）。まえは scores の いちばん ひくい 力を いつも「のびしろビリ」と
    // いって いた（ぜんぶ 正解でも・まだ きかれて いない 力でも）。まちがえた 力が なければ null
    weakSkill: result.accuracy ? weakSkillsOf(result, { farthestLesson: Math.max(0, ...completedLessons.keys()) })[0] ?? null : null,
    weakest: result.weakestItemIds.map((id) => getItem(id)).filter(Boolean),
    history: [...history.filter((h) => h.date !== date), { date, ...snap }],
    memoryRules: { targetRetention: MEMORY_RULES.targetRetention },
  };
}

// ---------------------------------------------------------------------------
// ランキング（週間コイン / 連続日数）
// ---------------------------------------------------------------------------
/** 自分・おなじ 家の きょうだい・フレンド。改善ループ 6: フレンドを ふやす 画面は まだ ないので、まえは いつも 自分 1人だけだった */
async function familyAndFriends(userId: string): Promise<string[]> {
  const [me, friends] = await Promise.all([
    prisma.user.findUnique({ where: { id: userId }, select: { parentId: true } }),
    prisma.friendship.findMany({ where: { userId } }),
  ]);
  // おためし（保護者なし）は parentId が null。null で さがすと ほかの おためしが ぜんぶ 出る
  const siblings = me?.parentId ? await prisma.user.findMany({ where: { parentId: me.parentId }, select: { id: true } }) : [];
  return [...new Set([userId, ...siblings.map((s) => s.id), ...friends.map((f) => f.friendId)])];
}

/** 改善ループ 47: おなじ 数は おなじ 順位（1・1・3）。まえは きょうだいが おなじ 日数でも 🥇 と 🥈 に わかれた。rows は 大きい じゅん */
function withRanks<T extends { value: number }>(rows: T[]): (T & { rank: number })[] {
  return rows.map((r) => ({ ...r, rank: rows.findIndex((x) => x.value === r.value) + 1 }));
}

export async function getRanking(userId: string, scope: "national" | "friends", metric: "coins" | "streak", now = new Date()) {
  const friendIds = scope === "friends" ? await familyAndFriends(userId) : undefined;
  // 端末ごとの おためし学習者（run5）は 全国ランキングに のせない（自分だけは見える）
  const visible = { OR: [{ isTrial: false }, { id: userId }] };
  if (metric === "streak") {
    // きのう・きょう べんきょうした 子だけ（改善ループ 5: まえは やめた 子の 古い れんぞくが ずっと 上に のこった）
    const users = await prisma.user.findMany({ where: { ...(friendIds ? { id: { in: friendIds } } : {}), ...visible, lastStudyDate: { gte: localDate(new Date(now.getTime() - 86_400_000)) } }, orderBy: { streakDays: "desc" }, take: 50, select: { id: true, nickname: true, streakDays: true, avatarCharacter: true } });
    return withRanks(users.map((u) => ({ userId: u.id, nickname: u.nickname, value: u.streakDays, avatar: u.avatarCharacter })));
  }
  const weekAgo = new Date(now.getTime() - 7 * 86_400_000);
  // 改善ループ 61: おためしから ひきついだ コインは「こんしゅうの コイン」に 入れない（まえは 20日 おためしで あそんだ 子が
  // 登録した 週に、おためしの あいだの コインが ぜんぶ「こんしゅう」に 入った）。おためしの 子を のぞく まえに 200人で 切らない（おためしの 端末が 多いと 登録した 子が きえる ことが あった）
  const rows = await prisma.coinLedger.groupBy({
    by: ["userId"],
    where: { amount: { gt: 0 }, reason: { not: "TRIAL_CARRY_OVER" }, createdAt: { gte: weekAgo }, ...(friendIds ? { userId: { in: friendIds } } : {}) },
    _sum: { amount: true },
    orderBy: { _sum: { amount: "desc" } },
  });
  const users = await prisma.user.findMany({ where: { id: { in: rows.map((r) => r.userId) }, ...visible }, select: { id: true, nickname: true, avatarCharacter: true } });
  return withRanks(rows.flatMap((r) => {
    const u = users.find((x) => x.id === r.userId);
    return u ? [{ userId: r.userId, nickname: u.nickname, value: r._sum.amount ?? 0, avatar: u.avatarCharacter }] : [];
  }).slice(0, 50));
}

export { itemsInRange };
