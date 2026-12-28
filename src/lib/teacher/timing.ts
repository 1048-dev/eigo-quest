/**
 * run8: 先生の 台本の 長さの 見つもり（docs/teacher-plan.md）。
 * テスト・バーチャル先生プレイヤー・動画エクスポーターで 同じ 計算を つかう。
 */
import type { LessonDef, TeacherScript, TeacherSegment } from "@/lib/domain/types";
import { numberWords } from "@/lib/speech/speechMatch";

/** 英語 1 語あたり（こども向けの ゆっくりめ。約 130 語/分） */
export const MS_PER_EN_WORD = 460;
/** 日本語 1 文字あたり（ひらがな多め。約 7 文字/秒） */
export const MS_PER_JA_CHAR = 145;
/** セグメントの きりかえ（スライドの 動き・ひと呼吸） */
export const MS_SEGMENT_GAP = 500;
/**
 * run15 C: プレイヤーで ほんとうに まつ 時間。台本・タイムラインの 見つもり（上の 500ms・まち時間）は かえず、
 * 再生の ときだけ みじかく する（「おそすぎる」の 声への 対応）。
 *  - セグメントの きりかえ: 500ms → 250ms（はんぶん）
 *  - カウントダウン（TPR で うごく・クイズで かんがえる）: 見つもりの 65%（さいていでも 1.5 秒）
 *  - 子どもが いう ところは 時間では なく「いってみよう」の 門で まつ（run15 B）
 */
export const PLAYER_SEGMENT_GAP_MS = 250;
export function playerPauseMs(pauseMs: number): number {
  return pauseMs > 0 ? Math.max(1500, Math.round(pauseMs * 0.65)) : 0;
}
/** 台本の 長さの はんい（ミリ秒）。3〜4 分 */
export const TEACHER_MIN_MS = 180_000;
export const TEACHER_MAX_MS = 240_000;
/**
 * run15: プレイヤーの タイムラインの 上限。listen-first（あたらしい 英語を 2 回 きいて まねする 時間）が
 * 台本（3〜4 分）に くわわるので、タイムラインは 6 分半まで よい。台本そのものの 長さは 3〜4 分の まま。
 */
export const TEACHER_TIMELINE_MAX_MS = 390_000;

const JA_CHAR = /[぀-ヿ㐀-鿿ー々〆]/g;
const EN_WORD = /[A-Za-z][A-Za-z'’-]*/g;

export function countEnWords(text: string): number {
  return (text.match(EN_WORD) ?? []).length;
}
export function countJaChars(text: string): number {
  return (text.match(JA_CHAR) ?? []).length;
}

/** 話す 時間（まち時間を ふくまない） */
export function speechMs(text: string): number {
  return countEnWords(text) * MS_PER_EN_WORD + countJaChars(text) * MS_PER_JA_CHAR;
}

export function segmentMs(seg: TeacherSegment): number {
  return speechMs(seg.say) + (seg.pauseMs ?? 0) + MS_SEGMENT_GAP;
}

export function scriptMs(script: TeacherScript): number {
  return script.segments.reduce((sum, s) => sum + segmentMs(s), 0);
}

/** 英語で 話す 時間の わりあい（0〜1。まち時間は ふくまない） */
export function englishShare(script: TeacherScript): number {
  let en = 0;
  let all = 0;
  for (const s of script.segments) {
    const e = countEnWords(s.say) * MS_PER_EN_WORD;
    en += e;
    all += e + countJaChars(s.say) * MS_PER_JA_CHAR;
  }
  return all === 0 ? 0 : en / all;
}

/**
 * ワールドごとの「英語の わりあい」の めやす（BRIEF run8）。
 * W1-2: ほぼ 日本語の 説明 ＋ 英語の お手本 / W3-6: 半分ずつ / W7-12: ほぼ やさしい 英語 ＋ みじかい 日本語 /
 * W13-20: 英語 ＋ ちいさな 日本語ヒント / W21-40: 英語だけ（日本語字幕は ある）
 */
export interface ImmersionBand {
  label: string;
  labelJa: string;
  minEnglishShare: number;
  maxEnglishShare: number;
  /** ja の セグメントを つかって よいか */
  allowJaSegments: boolean;
}

export function immersionFor(world: number): ImmersionBand {
  if (world <= 2) return { label: "ja-led", labelJa: "日本語で 説明 ＋ 英語の お手本", minEnglishShare: 0.15, maxEnglishShare: 0.5, allowJaSegments: true };
  if (world <= 6) return { label: "half", labelJa: "英語と 日本語 半分ずつ", minEnglishShare: 0.4, maxEnglishShare: 0.7, allowJaSegments: true };
  if (world <= 12) return { label: "en-led", labelJa: "やさしい 英語 ＋ みじかい 日本語", minEnglishShare: 0.65, maxEnglishShare: 0.92, allowJaSegments: false };
  if (world <= 20) return { label: "en-hints", labelJa: "英語 ＋ ちいさな 日本語ヒント", minEnglishShare: 0.88, maxEnglishShare: 1, allowJaSegments: false };
  return { label: "en-only", labelJa: "英語だけ（日本語字幕あり）", minEnglishShare: 0.995, maxEnglishShare: 1, allowJaSegments: false };
}

function norm(s: string): string {
  return s
    .toLowerCase()
    .replace(/[’]/g, "'")
    .replace(/[.!?,。！？、]+$/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** スライドに のせて よい ことば（レッスンに ある ことば・表現・フォニックス・会話） */
export function lessonSlideVocabulary(lesson: LessonDef): Set<string> {
  const out = new Set<string>();
  const add = (s: string | undefined) => {
    if (s && s.trim()) out.add(norm(s));
  };
  add(lesson.title);
  add(lesson.school.grammar);
  lesson.school.expressions.forEach((e) => add(e.en));
  lesson.tpr.forEach((t) => add(t.en));
  lesson.vocab.forEach((v) => add(v.en));
  lesson.phonics.focus.forEach(add);
  lesson.phonics.sounds.forEach(add);
  lesson.phonics.words.forEach(add);
  lesson.conversation?.lines.forEach((l) => add(l.en));
  lesson.conversation?.aiTask.targetExpressions.forEach(add);
  return out;
}

/**
 * loop154: クイズ（check）の スライドの A・B は、その セグメントで 先生が 声で いう 文なら よい
 * （まえは レッスンの ことば だけ → こたえの 文 だけを のせて、こたえが さきに 見えて いた）
 */
export function spokenInSegment(item: string, say: string | undefined, kind: string | undefined): boolean {
  // loop159: 「Your turn」（repeat）の 黒板も 先生が その セグメントで いう れいぶんを のせて よい（まえは ちがう 文が 出ていた: L718 Italy・L730 ball）
  // loop161: フォニックスの スライドも 先生が いう ことば（L40「the snack, the shop」）なら よい
  // loop185: 会話の 場面（expressions）と まとめ（wrap）の 黒板も、その セグメントで いう 文なら よい（L1091 なぞなぞ・L343・L778 ほか）
  if (!say || !["check", "repeat", "phonics", "expressions", "wrap"].includes(kind ?? "")) return false;
  // loop155: スライドの「___」は 先生が いう「blank」（「The races, blank, exciting.」→「The races ___ exciting.」）
  // loop229: 黒板の 数字は 先生が ことばで いえば よい（1900 → nineteen hundred・−2 degrees → minus two degrees）
  const words = (s: string) => s.toLowerCase().replace(/_{2,}/g, " blank ").replace(/\d+/g, (d) => ` ${numberWords(Number(d))} `).replace(/[’‘]/g, "'").replace(/[^a-z0-9' ]+/g, " ").replace(/\s+/g, " ").trim();
  const heard = ` ${words(say)} `;
  // loop228: 「Your turn」の ～ の わく（My ～ is behind the ～.）は、～ の 前後が それぞれ 先生の れいぶんで きこえれば よい
  if (kind === "repeat" && /[～〜]/.test(item)) {
    const parts = item.split(/[～〜]/).map(words).filter(Boolean);
    return parts.length > 0 && parts.every((p) => heard.includes(` ${p} `));
  }
  const it = words(item);
  return it.length > 0 && heard.includes(` ${it} `);
}

/** レッスンに ない スライドの ことば（空なら OK） */
export function unknownSlideItems(lesson: LessonDef): string[] {
  if (!lesson.teacher) return [];
  const ok = lessonSlideVocabulary(lesson);
  const bad: string[] = [];
  for (const s of lesson.teacher.segments) {
    for (const it of s.slide?.items ?? []) if (!ok.has(norm(it)) && !spokenInSegment(it, s.say, s.kind)) bad.push(it);
  }
  return bad;
}
