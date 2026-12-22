/**
 * リアルタイム英語習得率アルゴリズム（純粋関数）。
 *
 * 1. 項目習得度  m(i) = R_i(now) × accuracyEwma_i
 *      R  : 記憶モデルによる「今この瞬間に思い出せる確率」（時間とともに下がる＝忘却を反映）
 *      EWMA: 直近重視の正答率（たまたまの1回正解で100%にならない）
 *    未解答の導入済み項目は 0 として平均に含める（やっていない所は習得していない）。
 * 2. 軸スコア = 対象スキルを持つ導入済み項目の m(i) の加重平均
 *      学校テスト対応度は schoolCore（教科書頻出）項目を2倍の重みで評価。
 * 3. 軸ごとの補正
 *      リスニング反射力 = 0.7×項目習得 + 0.3×反射スコア（速さ×再生速度）
 *      発音             = 0.5×項目習得 + 0.5×直近の発音判定スコア平均
 * 4. 総合 = 各軸の重み付き平均、進捗(coverage) = 導入済み項目 / カリキュラム全項目
 */
import { MEMORY_RULES } from "./config";
import { retrievability } from "./memory";
import type { LearningItemDef, MasteryScores, MemoryState, ResponseLog, Skill } from "./types";
import { SKILLS } from "./types";

export const OVERALL_WEIGHTS: Record<Skill, number> = {
  SCHOOL_TEST: 0.25,
  LISTENING: 0.2,
  PHONICS: 0.15,
  SPEAKING: 0.15,
  VOCABULARY: 0.15,
  WRITING: 0.1,
};

/** run20 D: 小1・小2（かなモード）の 画面用 */
export const SKILL_LABELS_KANA: Record<Skill, string> = {
  SCHOOL_TEST: "がっこうの テスト",
  PHONICS: "フォニックス",
  LISTENING: "リスニング",
  SPEAKING: "はつおん",
  VOCABULARY: "たんご",
  WRITING: "もじ・つづり",
};

export const SKILL_LABELS_JA: Record<Skill, string> = {
  SCHOOL_TEST: "学校テスト対応度",
  PHONICS: "フォニックス定着度",
  LISTENING: "リスニング反射力",
  SPEAKING: "発音",
  VOCABULARY: "語彙",
  WRITING: "筆記・スペル",
};

export interface MasteryInput {
  introducedItems: readonly LearningItemDef[];
  totalItemCount: number;
  memories: ReadonlyMap<string, MemoryState>;
  /** 直近の解答ログ（例: 過去30日・最大500件） */
  recentResponses: readonly ResponseLog[];
  now: Date;
}

export interface MasteryResult {
  scores: MasteryScores; // 0..100
  overall: number; // 0..100
  coverage: number; // 0..100
  /** 忘れかけ トップ 10（レポート・ダッシュボードの「わすれかけ」）。1回は こたえた もので、いま 思い出せる 度合いが 75% 未満の ものだけ */
  weakestItemIds: string[];
  /** 改善ループ 57: 1回は きかれた 項目の 正答率（0..100。正解した 回数 ÷ こたえた 回数。「いえたよ！」の 0.6点や マイクの 点の ひくさは まちがいに かぞえない）。「にがて」を えらぶ ときだけ つかう。こたえが 1つも なければ なし */
  accuracy?: MasteryScores;
  /** 改善ループ 127: まだ 1回も きかれて いない 力（その 力の 項目に きおくが 1つも ない・はやさ／発音の 点も ない）。子どもの 画面で「0%」の かわりに「まだ」 */
  untried?: Skill[];
}

/** 正答率が これ 以上の 力は「にがて」と いわない */
export const WEAK_BELOW = 90;

/**
 * 改善ループ 57: おうちの方に 見せる「伸ばしたい力・にがて」（ひくい じゅん。なければ 空）。
 * まえは scores の ひくい じゅんに いつも 3つ。scores は まだ きかれて いない 項目を 0 と かぞえ、日が たつと さがるので、
 * 30日 ぜんぶ 正解した 子にも「フォニックスが にがて」と 出て いた → ほんとうに まちがえた 力だけ（正答率）
 */
export function weakSkillsOf(r: Pick<MasteryResult, "scores" | "accuracy">, opts: { farthestLesson?: number } = {}): Skill[] {
  const acc = r.accuracy;
  // 改善ループ 93: 1・2年（L1〜400）は 書く・タイプする 問題が ない（run19 の きまり）。それでも たんごの 項目は WRITING も もつので、
  // 意味の 問題を まちがえた 1年の 子の 月の レポートに「筆記・スペル」がまだ伸びしろです と 出て いた → 3年の レッスンに 来るまで 出さない
  const skills = opts.farthestLesson != null && !writingTaught(opts.farthestLesson) ? SKILLS.filter((s) => s !== "WRITING") : SKILLS;
  if (!acc) return [...skills].sort((a, b) => r.scores[a] - r.scores[b]);
  return skills.filter((s) => acc[s] < WEAK_BELOW).sort((a, b) => acc[a] - acc[b]);
}

/** 書く（スペル・書きとり）が はじまる のは 3年（L401〜）。lessonNo: クリアした いちばん 先の レッスン */
export const WRITING_FROM_LESSON = 401;
export const writingTaught = (lessonNo: number) => lessonNo >= WRITING_FROM_LESSON;

export function itemMastery(mem: MemoryState | undefined, now: Date): number {
  if (!mem) return 0;
  return retrievability(mem, now) * mem.accuracyEwma;
}

/** 反応速度 → 0.3..1（1.5秒以内=1.0、6秒以上=0.3） */
export function speedFactor(ms: number | null | undefined): number {
  if (ms == null) return 0.8;
  return clamp(1 - (ms - 1500) / 6430, 0.3, 1);
}

/** 再生速度ボーナス: 0.8倍速での正解は少し割り引き、1.2倍速は割り増し */
export function rateFactor(rate: number | null | undefined): number {
  if (rate == null) return 1;
  return clamp(0.25 + 0.75 * rate, 0.8, 1.15);
}

export function reflexScore(logs: readonly ResponseLog[]): number | null {
  const l = logs.filter((r) => r.skill === "LISTENING");
  if (l.length === 0) return null;
  const sum = l.reduce((s, r) => s + (r.correct ? Math.min(1, speedFactor(r.responseMs) * rateFactor(r.playbackRate)) : 0), 0);
  return sum / l.length;
}

export function pronunciationScore(logs: readonly ResponseLog[]): number | null {
  const s = logs.filter((r) => r.skill === "SPEAKING" && r.score != null);
  if (s.length === 0) return null;
  return s.reduce((a, r) => a + (r.score as number), 0) / s.length;
}

export function computeMastery(input: MasteryInput): MasteryResult {
  const { introducedItems, memories, now } = input;
  const raw = {} as MasteryScores;
  const right = {} as MasteryScores;
  const asked = new Set<Skill>();

  for (const skill of SKILLS) {
    let wsum = 0;
    let askedSum = 0;
    let rightSum = 0;
    let total = 0;
    for (const item of introducedItems) {
      if (!item.skills.includes(skill)) continue;
      const w = skill === "SCHOOL_TEST" && item.schoolCore ? 2 : 1;
      wsum += w;
      const mem = memories.get(item.id);
      if (mem) { askedSum += w; rightSum += w * (1 - mem.lapses / Math.max(1, mem.reviewCount)); }
      total += w * itemMastery(mem, now);
    }
    raw[skill] = wsum === 0 ? 0 : total / wsum;
    if (askedSum > 0) asked.add(skill);
    right[skill] = askedSum === 0 ? 1 : rightSum / askedSum; // 1回も きかれて いない 力は「にがて」に しない
  }

  const reflex = reflexScore(input.recentResponses);
  if (reflex != null) { raw.LISTENING = 0.7 * raw.LISTENING + 0.3 * reflex; asked.add("LISTENING"); }
  const pron = pronunciationScore(input.recentResponses);
  if (pron != null) { raw.SPEAKING = 0.5 * raw.SPEAKING + 0.5 * pron; asked.add("SPEAKING"); }

  const percent = (r: MasteryScores) => Object.fromEntries(SKILLS.map((s) => [s, round(r[s] * 100)])) as MasteryScores;
  const scores = percent(raw);
  const overall = round(SKILLS.reduce((a, s) => a + raw[s] * OVERALL_WEIGHTS[s], 0) * 100);
  const coverage = input.totalItemCount === 0 ? 0 : round((introducedItems.length / input.totalItemCount) * 100);

  // 改善ループ 27: まだ 1回も きかれて いない 項目（m=0）が いつも 上に ならび、「忘れかけ」と 出て いた
  const weakestItemIds = introducedItems
    .filter((i) => memories.has(i.id))
    .map((i) => ({ id: i.id, m: itemMastery(memories.get(i.id), now) }))
    .filter((x) => x.m < MEMORY_RULES.alertThreshold)
    .sort((a, b) => a.m - b.m)
    .slice(0, 10)
    .map((x) => x.id);

  return { scores, overall, coverage, weakestItemIds, untried: SKILLS.filter((s) => !asked.has(s)), ...(memories.size > 0 ? { accuracy: percent(right) } : {}) };
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const round = (v: number) => Math.round(v * 10) / 10;

/** loop131: はじめの 1しゅうかん（L1〜6）は 1% より すくない → 「0%」でなく 小数 1けた（すすんだ のに 0% に みえた） */
export function coveragePercent(c: number): string {
  const v = Number.isFinite(c) ? c : 0;
  return v > 0 && v < 1 ? `${Math.max(0.1, Math.floor(v * 10) / 10).toFixed(1)}%` : `${Math.round(v)}%`;
}
