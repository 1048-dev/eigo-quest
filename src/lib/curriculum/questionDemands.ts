/**
 * run19 P1・P5: 1問が 子どもに なにを もとめるか（タイプ・英語を よむ・漢字を よむ）と、こたえられる 形か。
 * ゲートの シミュレーション（tests/run19-gates.test.ts）と データの 確認（scripts/lib/dataCheck.ts）で つかう。
 *
 * 学年の 段階（stages.ts の gradeBand）ごとに「できる こと」:
 *  - listen（1・2年）: きく・絵・はなす・ひらがな／カタカナ・その回で ならう フォニックスの 文字（s・sh・ai・-ing・a_e などの 3もじ まで）。
 *    英語の ことば・文の 選択肢は 🔊（choice.audio）が あれば よい。ことばを 画面に 出す 問題は 音も ながれれば よい
 *  - letters（3・4年）: ↑ ＋ 文字と みじかい ことば 1つ（10もじ まで）。文の 選択肢は 🔊 が いる。タイプは れんしゅうだけ（ゲートでは できない あつかい）
 *  - write（5・6年）: ぜんぶ
 */
import type { Question } from "./questions";
import type { GradeBand } from "./stages";

export const KANJI_RE = /[㐀-鿿豈-﫿々〆]/;
const LATIN_WORD = /[A-Za-z]{2,}/;

export interface QuestionDemands {
  /** タイプして こたえる（spell） */
  typing: boolean;
  /** 音の たすけ なしに 英語を よまないと こたえられない（その 段階で） */
  reading: boolean;
  /** 1・2年に 漢字を 見せる（問い・選択肢・解説） */
  kanji: boolean;
  /** 形の まちがい（正解が 選択肢に ない・正解と おなじ 見た目の 選択肢が ある など）。だれも こたえられない */
  broken: string | null;
}

/** フォニックスの つづりの まとまり（s・sh・igh・-ing・a_e・-le）＝ その回で 🔊つきで ならう 文字 */
const isLetterPattern = (label: string) => /^[A-Za-z_\- ]+$/.test(label) && label.replace(/[^A-Za-z]/g, "").length <= 3 && !/\s/.test(label.trim());
/** 3・4年が よめる みじかい ことば 1つ（「play + ground」のように ことばを わけた 形も、それぞれが みじかい ことばなら よい） */
const isShortWord = (label: string): boolean => {
  const parts = label.trim().split(/\s*\+\s*/);
  if (parts.length > 1) return parts.every((p) => isShortWord(p));
  // 音節の わけかた（cat-ER-pil-lar）: それぞれの まとまりが 6もじ まで（フォニックスで ならう まとまり）
  if (/^[A-Za-z]+(-[A-Za-z]+)+$/.test(label.trim())) return label.trim().split("-").every((p) => p.length <= 6);
  return /^[A-Za-z'-]+[.!?]?$/.test(label.trim()) && label.replace(/[^A-Za-z]/g, "").length <= 10;
};
const KANA = /[぀-ヿ]/;
/**
 * 日本語の 選択肢（「ABCの うたを うたおう。」「おいて くる（すぎた かたちは left）」）の 中の 英語。
 * 1・2年は 3もじ まで（A・ABC・OK）、3・4年は みじかい ことば（10もじ まで）なら よい
 */
const jaLabelOk = (label: string, band: GradeBand) => (label.match(/[A-Za-z]+/g) ?? []).every((w) => w.length <= (band === "listen" ? 3 : 10));

export function questionDemands(q: Pick<Question, "type" | "promptJa" | "display" | "audioText" | "choices" | "answer" | "explanationJa">, band: GradeBand): QuestionDemands {
  const typing = q.type === "spell";
  let reading = false;
  if (band !== "write") {
    for (const c of q.choices ?? []) {
      if (!LATIN_WORD.test(c.label) || c.audio) continue;
      if (KANA.test(c.label)) { if (!jaLabelOk(c.label, band)) reading = true; continue; }
      const ok = band === "listen" ? q.type === "phonics_sound" && isLetterPattern(c.label) : isLetterPattern(c.label) || isShortWord(c.label);
      if (!ok) reading = true;
    }
    // ことば・文を 画面に 出して、音が ながれない（よまないと わからない）
    if (q.display && LATIN_WORD.test(q.display) && !q.audioText && q.type !== "speak") reading = true;
  }
  const texts = [q.promptJa, q.explanationJa, ...(q.choices ?? []).map((c) => c.label)];
  const kanji = band === "listen" && texts.some((t) => KANJI_RE.test(t ?? ""));

  let broken: string | null = null;
  if (q.type !== "spell" && q.type !== "speak") {
    const choices = q.choices ?? [];
    const right = choices.find((c) => c.id === q.answer);
    if (choices.length < 2) broken = "選択肢が 2つ 未満";
    else if (!right) broken = "正解が 選択肢に ない";
    else if (!right.label.trim()) broken = "正解の 選択肢が からっぽ";
    else if (choices.filter((c) => c.label.trim() === right.label.trim()).length > 1) broken = `正解と おなじ 見た目の 選択肢（${right.label}）`;
    else if (new Set(choices.map((c) => c.id)).size !== choices.length) broken = "選択肢の id が かさなる";
    else if ((q.type === "listen_choose" || q.type === "tpr_reflex" || q.type === "meaning_choose" || q.type === "phonics_sound") && !q.audioText) broken = "きく 問題なのに 音が ない";
  }
  if (q.type === "spell" && !q.answer.trim()) broken = "つづりの 正解が からっぽ";
  return { typing, reading, kanji, broken };
}

/**
 * その 段階で「できる ことは ぜんぶ できる 子」が この 問題に こたえられるか（シミュレーション）。
 * タイプは write（5・6年）だけ できる あつかい（3・4年の つづりは れんしゅう。ゲートの 合否に つかわない）
 */
export function canGradeChildAnswer(q: Parameters<typeof questionDemands>[0], band: GradeBand): boolean {
  const d = questionDemands(q, band);
  if (d.broken || d.kanji || d.reading) return false;
  if (d.typing && band !== "write") return false;
  return true;
}
