/**
 * FINAL 7: 保護者ページの「この1週間」（純粋関数。DB には 触らない）。
 *  - 7日分の 学習の しるし（今日を ふくむ 直近 7日）と 前の 7日との くらべ
 *  - この1週間に クリアした レッスン: 題名・学校の 単元（短く）・英語の 形・テストで 見られる点・ことば・表現・フォニックス
 *  - これから 進む 学校の 単元（つぎの レッスンから）
 *  - 保護者への ひとこと（数字から。ほめる → 声かけの ヒント）
 * 日付は "YYYY-MM-DD"（APP_TIMEZONE の 日付。completedOn・takenOn と おなじ）。
 */
import { getAssessment, getLesson, TOTAL_LESSONS } from "@/lib/curriculum";
import type { LessonDef } from "@/lib/domain/types";
import { attemptCountsForStreak } from "@/lib/domain/coins";

export const WEEK_DAYS = 7;
/** 一覧に 出す レッスンの 上限（それより 多い 週は「ほか N回」） */
export const MAX_LEARNED = 7;
const MAX_WORDS = 4;
const MAX_EXPRESSIONS = 2;
const MAX_TEST_POINTS = 2;
const MAX_UPCOMING = 3;
/** これから の 単元を さがす はんい（つぎの レッスンから） */
const UPCOMING_LOOKAHEAD = 15;

const WEEKDAY_JA = ["日", "月", "火", "水", "木", "金", "土"] as const;

export interface WeeklyLearned {
  lessonNo: number;
  titleJa: string;
  title: string;
  /** 学校の 単元（短く。英文の 見出しは のぞく） */
  topicJa: string;
  /** 英語の 形（例: "How are you? ― I'm ～."） */
  grammar: string;
  /** 学校の テストで 見られる 点（最大 2） */
  testPoints: string[];
  words: { en: string; ja: string }[];
  expressions: { en: string; ja: string }[];
  phonics: string[];
  completedOn: string;
}

export interface WeeklyDigest {
  /** 古い 日 → 今日 の 7日 */
  days: { date: string; weekdayJa: string; lessons: number; tests: number; /** クリアずみの レッスンの おさらいだけを した 日 */ review: boolean; /** loop151: 学習した日（れんぞくと おなじ きまり）。7日の ● */ studied: boolean }[];
  lessonsThisWeek: number;
  lessonsLastWeek: number;
  studyDaysThisWeek: number;
  testsPassedThisWeek: number;
  learned: WeeklyLearned[];
  /** 一覧に 入りきらなかった レッスンの 数 */
  learnedMore: number;
  /** これから 進む 学校の 単元 */
  upcoming: { lessonNo: number; topicJa: string; titleJa: string }[];
  commentJa: string;
  /** 改善ループ 33: いま なんども 受けて いて、まだ 合格して いない まとめ・ボス（つぎの レッスンが ひらかない） */
  stuck: StuckTest | null;
}

export interface StuckTest {
  kind: "MINI" | "BOSS";
  start: number;
  end: number;
  fails: number;
}

/** この 回数 ふごうかくが つづいたら 保護者に 知らせる（1回は ふつうの こと） */
const STUCK_FAILS = 2;

/** attempts（直近 2週間）から、つぎの レッスンを とめて いる テストを さがす。合格ずみ・さきへ 進んだ テストは 出さない */
export function stuckTest(completed: ReadonlyMap<number, string>, attempts: readonly { passed: boolean; assessmentId: string }[], finalBossPassed = false): StuckTest | null {
  const fails = new Map<string, number>();
  for (const a of attempts) if (!a.passed) fails.set(a.assessmentId, (fails.get(a.assessmentId) ?? 0) + 1);
  for (const a of attempts) if (a.passed) fails.delete(a.assessmentId);
  let out: StuckTest | null = null;
  for (const [id, n] of fails) {
    const t = getAssessment(id);
    if (n < STUCK_FAILS || !t || (t.kind !== "MINI" && t.kind !== "BOSS")) continue;
    // loop149: さいごの ボス（ひらく レッスンが ない）も（ごうかくした テストは 上で のぞいて ある）
    if (t.unlocksLesson != null && completed.has(t.unlocksLesson)) continue;
    // loop150: 3週間 まえに ごうかくした さいごの ボスを もういちど して おちた だけ（2週間の attempts には ごうかくが ない）
    if (t.unlocksLesson == null && finalBossPassed) continue;
    if (!out || t.rangeEnd > out.end) out = { kind: t.kind, start: t.rangeStart, end: t.rangeEnd, fails: n };
  }
  return out;
}

/**
 * 合格した テストの 数。おなじ テストは なんど 合格しても 1つ。
 * 改善ループ 54: おたからクエストは ぜんぶ おなじ id（"treasure"）で DB に 入るので、まえは 週に 5つ クリアしても 1つと 数えた → 日ごとに 1つ（おたからは 1日 1つ）
 */
export function countPassedTests(attempts: readonly { passed: boolean; assessmentId: string; takenOn: string }[]): number {
  return new Set(attempts.filter((a) => a.passed).map((a) => (a.assessmentId === "treasure" ? `treasure:${a.takenOn}` : a.assessmentId))).size;
}

/** "YYYY-MM-DD" を n 日 ずらす（UTC で 計算 = タイムゾーンに よらない） */
export function shiftDay(day: string, n: number): string {
  const [y, m, d] = day.split("-").map(Number) as [number, number, number];
  return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10);
}

function weekdayOf(day: string): string {
  const [y, m, d] = day.split("-").map(Number) as [number, number, number];
  return WEEKDAY_JA[new Date(Date.UTC(y, m - 1, d)).getUTCDay()]!;
}

/**
 * 学校の 単元を 保護者向けに 短く する。
 *  - 「The wind is blowing.：いま おきている こと（…）」→ 英文の 見出し（ローマ字を ふくむ 前半）を のぞく
 *  - 「まとめ：わたしの 1しゅうかん…」は そのまま（前半が 日本語）
 *  - 改善ループ 83: 前半に 日本語が ある もの（「5W1H のしつもん：Who ～?」「3にんしょう たんすうの -s：…」）も そのまま。
 *    まえは 英字が 1つでも あると 前半を けして、のこりが「Who ～? / What ～?」と 英語 だけに なった（L351〜353・L362）
 *  - 2文め いこう（「。」の あと）は のぞく
 */
export function shortTopicJa(topic: string): string {
  let t = topic.trim();
  const i = t.indexOf("：");
  const head = i > 0 ? t.slice(0, i) : "";
  if (i > 0 && /[A-Za-z]/.test(head) && !/[\u3040-\u30ff\u4e00-\u9fff]/.test(head)) t = t.slice(i + 1).trim();
  const j = t.indexOf("。");
  if (j > 0) t = t.slice(0, j);
  return t || topic.trim();
}

/** これより 長い 単元名は、おはなしの ばめん（「あつい なつの 日、ガスと ゲイルが おちついて…」）に なって いる ことが 多い */
const MAX_TOPIC_CHARS = 20;

/**
 * 改善ループ 122: 保護者に 見せる レッスンの 見出し。みじかい 単元名は そのまま、長い ものは レッスンの 題名（「ちょっとだけ さんせい」）。
 * まえは 3年 いこうの 半分 いじょうで、「ならったこと（学校の単元）」に 物語の 文が ならび、何を 習ったか わからなかった
 */
export function parentTopicJa(l: Pick<LessonDef, "titleJa"> & { school: Pick<LessonDef["school"], "topic"> }): string {
  const topic = shortTopicJa(l.school.topic);
  return [...topic].length > MAX_TOPIC_CHARS && l.titleJa ? l.titleJa : topic;
}

function coreFirst<T extends { core?: boolean }>(xs: readonly T[]): T[] {
  return [...xs.filter((x) => x.core), ...xs.filter((x) => !x.core)];
}

export function learnedOf(l: LessonDef, completedOn: string): WeeklyLearned {
  return {
    lessonNo: l.lessonNo,
    titleJa: l.titleJa,
    title: l.title,
    topicJa: parentTopicJa(l),
    grammar: l.school.grammar,
    testPoints: l.school.testPoints.slice(0, MAX_TEST_POINTS),
    words: coreFirst(l.vocab).slice(0, MAX_WORDS).map((v) => ({ en: v.en, ja: v.ja })),
    expressions: coreFirst(l.school.expressions).slice(0, MAX_EXPRESSIONS).map((e) => ({ en: e.en, ja: e.ja })),
    phonics: [...l.phonics.focus],
    completedOn,
  };
}

/** つぎの レッスン（まだ クリアして いない 最初の 番号）から、ちがう 単元を 最大 3つ */
export function upcomingTopics(completed: ReadonlyMap<number, string>, total = TOTAL_LESSONS) {
  let next: number | null = null;
  for (let n = 1; n <= total; n++) if (!completed.has(n)) { next = n; break; }
  const out: WeeklyDigest["upcoming"] = [];
  if (next == null) return out;
  const seen = new Set<string>();
  for (let n = next; n < next + UPCOMING_LOOKAHEAD && n <= total && out.length < MAX_UPCOMING; n++) {
    const l = getLesson(n);
    if (!l) continue;
    const topicJa = parentTopicJa(l);
    if (seen.has(topicJa)) continue;
    seen.add(topicJa);
    out.push({ lessonNo: n, topicJa, titleJa: l.titleJa });
  }
  return out;
}

/** loop149: レッスンは ぜんぶ おわり、さいごの ボスが まだ */
export const FINAL_BOSS_AHEAD_JA = "すべてのレッスンを終えました。あとは最後のボステスト（これまでの まとめ）だけです。合格すると 最後の 復習アリーナ（1〜1200）も ひらきます。";

export function weeklyCommentJa(d: Pick<WeeklyDigest, "lessonsThisWeek" | "lessonsLastWeek" | "studyDaysThisWeek">, lessonsDone: number, total = TOTAL_LESSONS, finalBossPassed = true): string {
  // loop149: さいごの ボスの まえに「復習アリーナで」と 出して いた（アリーナは ボスの あとに ひらく）
  if (lessonsDone >= total && !finalBossPassed) return FINAL_BOSS_AHEAD_JA;
  if (lessonsDone >= total) return "すべてのレッスンを終えました。復習アリーナで にがてな ところを くり返すと、さらに定着します。";
  if (d.lessonsThisWeek === 0) {
    return lessonsDone === 0
      ? "まだレッスンを始めていません。まずは Lesson 1（25〜30分ほど）を、いっしょに始めてみましょう。"
      // 改善ループ 50: テストだけの 週（ボスに なんども 挑戦・アリーナ）に「レッスンがありませんでした。再開してみましょう」と 出て いた
      : d.studyDaysThisWeek > 0 ? `この1週間は、テストや復習に${d.studyDaysThisWeek}日取り組みました。習ったことを思い出す、大切な学習です。`
      : "この1週間はレッスンがありませんでした。短い時間でもよいので、1日1レッスンから再開してみましょう。";
  }
  const praise = d.studyDaysThisWeek >= 5 ? "ほぼ毎日の学習、すばらしいです！"
    : d.lessonsThisWeek > d.lessonsLastWeek && d.lessonsLastWeek > 0 ? "先週より多く学習できました。"
      : d.studyDaysThisWeek >= 3 ? "よいペースで続けられています。"
        : "少しずつ前に進んでいます。";
  return `${praise}下の「ならったこと」を開くと、習った表現が出ます。おうちでも英語で声をかけてみてください（例：お子さまに質問して、英語で答えてもらう）。`;
}

export function buildWeeklyDigest(input: {
  completedLessons: ReadonlyMap<number, string>;
  attempts: readonly { passed: boolean; takenOn: string; assessmentId: string; source?: string | null; score?: number | null }[];
  /** 改善ループ 59: レッスンを した 日（クリアずみの レッスンの おさらいも） */
  lessonDays?: ReadonlySet<string>;
  today: string;
  /** loop149: さいごの ボスに ごうかく したか（ない ときは した ことに する） */
  finalBossPassed?: boolean;
}): WeeklyDigest {
  const { completedLessons, attempts, today } = input;
  const start = shiftDay(today, -(WEEK_DAYS - 1));
  const prevStart = shiftDay(today, -(WEEK_DAYS * 2 - 1));
  const inWeek = (d: string) => d >= start && d <= today;
  // 改善ループ 123: きょう まだ して いない あいだは、先週の おなじ ようびの 日も かぞえない（7日 と 6日を くらべて、
  // 毎日 2回 する 子の 保護者にも 朝は いつも「先週より -2回」と 出て いた）
  const prevEnd = [...completedLessons.values()].includes(today) ? start : shiftDay(start, -1);
  const inPrev = (d: string) => d >= prevStart && d < prevEnd;

  const lessonCount = new Map<string, number>();
  const testCount = new Map<string, number>();
  let lessonsLastWeek = 0;
  const thisWeek: [number, string][] = [];
  for (const [no, day] of completedLessons) {
    if (inWeek(day)) { thisWeek.push([no, day]); lessonCount.set(day, (lessonCount.get(day) ?? 0) + 1); }
    else if (inPrev(day)) lessonsLastWeek++;
  }
  const weekAttempts = attempts.filter((a) => inWeek(a.takenOn));
  for (const a of weekAttempts) testCount.set(a.takenOn, (testCount.get(a.takenOn) ?? 0) + 1);
  // loop150: べんきょうした 日は れんぞくと おなじ きまり（てきとうに おした アリーナ・おちた おたからは 入れない）
  const studyTestDays = new Set(weekAttempts.filter(attemptCountsForStreak).map((a) => a.takenOn));

  const days = Array.from({ length: WEEK_DAYS }, (_, i) => {
    const date = shiftDay(start, i);
    const lessons = lessonCount.get(date) ?? 0;
    const review = lessons === 0 && !!input.lessonDays?.has(date);
    // loop151: 7日の ならびの ● も「学習した日」と おなじ きまり（まえは てきとうな アリーナ だけの 日に ● が つき、● 3つ・学習した日 2日）
    return { date, weekdayJa: weekdayOf(date), lessons, tests: testCount.get(date) ?? 0, review, studied: lessons > 0 || studyTestDays.has(date) || review };
  });

  // あたらしい 順（いま 習って いる ところが 上）
  thisWeek.sort((a, b) => b[0] - a[0]);
  const learned = thisWeek.slice(0, MAX_LEARNED).flatMap(([no, day]) => {
    const l = getLesson(no);
    return l ? [learnedOf(l, day)] : [];
  });

  const base = {
    lessonsThisWeek: thisWeek.length,
    lessonsLastWeek,
    studyDaysThisWeek: days.filter((d) => d.studied).length,
  };
  return {
    days,
    ...base,
    testsPassedThisWeek: countPassedTests(weekAttempts),
    learned,
    learnedMore: Math.max(0, thisWeek.length - learned.length),
    upcoming: upcomingTopics(completedLessons),
    commentJa: weeklyCommentJa(base, completedLessons.size, TOTAL_LESSONS, input.finalBossPassed ?? true),
    stuck: stuckTest(completedLessons, attempts, input.finalBossPassed === true),
  };
}
