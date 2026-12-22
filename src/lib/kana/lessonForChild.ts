/**
 * loop138（オーナーの きめた こと 12/22「1・2年は どの レッスンでも 漢字なし」）:
 * L401〜 の レッスンの 中身（エマの 字幕・かいわの やく・ばめん・フォニックスの こつ・題・まとめ など）は 漢字で 書かれて いて、
 * かなの 書きかえが ない。1・2年（かなモード）の 子には、漢字の ある「たすけの 日本語」だけ 出さない（英語・絵・声は そのまま）。
 *
 * - 出さない（""）: 字幕・ばめん・こつ・題・かいわ／よむ 文の やく・TPR の うごきの せつめい・まとめの ポイント
 * - かなの きまった 文に: かいわの めあて（goalJa）・クイズの ❌ の 解説（explanationJa）
 * - loop141: ことばカードの いみ（items[].ja）も 出さない（クイズは ループ 140 から サーバーで かなの 問題に なった ので もう いらない）。
 * - そのまま: クイズの 問題文・「おとで えらぼう」の いみ（画面の がわで contentJaForChild）。
 *   ここを けすと こたえられない ので のこす（L401 まで 1・2年の 子が すすむ ことは ほとんど ない）。
 * - 声（say・audioText）は かえない（あたらしい mp3 は いらない）。
 * かなモード で ない 子（3〜6年・学年が わからない）は なにも かえない。
 */
import { kanjiAllLearned } from "./gradeKanji";
import { jaForGrade, type Readings } from "./readings";

/** かなモードの 子に 出さない キー（文字列） */
const HIDE_KEYS = new Set(["subtitleJa", "sceneJa", "tipJa", "titleJa", "speakerJa"]);
/** クイズの ❌ の 解説は 空に しない（「❌ 」だけに なる） */
export const EXPLAIN_KANA_FALLBACK = "おしい！ つぎは きっと できるよ。";
/** かいわ・よむ 文の 中では「ja」（やく）も 出さない */
const LINE_PARENTS = new Set(["lines", "turns", "partner", "answers", "reply", "other", "closing"]);
export const GOAL_KANA_FALLBACK = "えいごで こたえて みよう！";

const hasUnlearned = (s: string) => !kanjiAllLearned(s, 0);

function walk(v: unknown, key: string, parents: string[]): unknown {
  if (typeof v === "string") {
    if (!hasUnlearned(v)) return v;
    if (HIDE_KEYS.has(key)) return "";
    if (key === "goalJa") return GOAL_KANA_FALLBACK;
    if (key === "explanationJa") return EXPLAIN_KANA_FALLBACK;
    if (key === "ja" && parents.some((p) => LINE_PARENTS.has(p) || p === "items")) return "";
    if (key === "action" && parents.includes("tpr")) return "";
    return v;
  }
  if (Array.isArray(v)) {
    // まとめの ポイント（highlightsJa）は 漢字の ある ものを ぬく
    if (key === "highlightsJa") return v.filter((x) => typeof x !== "string" || !hasUnlearned(x));
    return v.map((x) => walk(x, key, parents));
  }
  if (v && typeof v === "object") {
    const out: Record<string, unknown> = {};
    const next = key ? [...parents, key] : parents;
    for (const [k2, x] of Object.entries(v as Record<string, unknown>)) out[k2] = walk(x, k2, next);
    return out;
  }
  return v;
}

/**
 * loop146: 小3〜6 の 子に 見せる「たすけの 日本語」の キー（〜Ja・ja・TPR の action）。
 * 声に なる もの（say・en・audioText・teacherScript）・こたえ・問題文（prompt・label）は かえない。
 */
const isGradeKey = (key: string, parents: string[]) => key === "ja" || (key.endsWith("Ja") && key !== "audioJa") || (key === "action" && parents.includes("tpr"));

function walkGrade(v: unknown, key: string, parents: string[], maxGrade: number, table: Readings): unknown {
  if (typeof v === "string") return isGradeKey(key, parents) ? jaForGrade(v, maxGrade, table) : v;
  if (Array.isArray(v)) {
    let changed = false;
    const out = v.map((x) => { const y = walkGrade(x, key, parents, maxGrade, table); if (y !== x) changed = true; return y; });
    return changed ? out : v;
  }
  if (v && typeof v === "object") {
    const next = key ? [...parents, key] : parents;
    let changed = false;
    const out: Record<string, unknown> = {};
    for (const [k2, x] of Object.entries(v as Record<string, unknown>)) {
      const y = walkGrade(x, k2, next, maxGrade, table);
      if (y !== x) changed = true;
      out[k2] = y;
    }
    return changed ? out : v;
  }
  return v;
}

/**
 * レッスンの データ（GET /api/lessons/:n・内蔵の レッスン）を その 子むけに。かなモード で なければ おなじ ものを かえす。
 * loop146: grade（小3〜6 の いま 読める 漢字の 学年 maxKanjiGrade と ことば → よみ の 表）が あれば、
 * ならって いない 漢字の ある ことばを よみに する（表に ない ことばは そのまま）。
 */
export function lessonForChild<T>(data: T, kana: boolean, grade?: { maxGrade: number; readings: Readings } | null): T {
  if (kana) return walk(data, "", []) as T;
  if (!grade) return data;
  return walkGrade(data, "", [], grade.maxGrade, grade.readings) as T;
}
