/**
 * ルールベースの一次採点（LLMを呼ぶ前に確定できるものはここで確定させる）。
 *   確定: 完全一致 / 大文字小文字だけの差 / 句読点だけの差 / 明らかな別単語
 *   未確定: 軽微なスペルミス（編集距離1〜2）や、別の正しい言い方の可能性がある文 → AI採点へ
 *
 * strictness:
 *   "lenient" … レッスン中。大文字・ピリオド忘れは合格＋アドバイス
 *   "school"  … 学校テスト対策モード（まとめ/ボス）。学校で×になる誤りは「再挑戦」
 */
import { numberWords } from "@/lib/speech/speechMatch";

export type Verdict = "PASS" | "RETRY" | "WRONG";
export type Strictness = "lenient" | "school";

export interface GradeResult {
  verdict: Verdict;
  feedbackJa: string;
  /** true ならAI採点不要 */
  certain: boolean;
  issues: string[];
  gradedBy: "rule" | "ai" | "cache";
}

export function normalizeInput(s: string): string {
  return s
    // 改善ループ 49: ´ は NFKC で「スペース ＋ べつの しるし」に なるので、さきに ' に する（まえは I´m が つづりの まちがい）
    .replace(/[‘’`´‛ʼ′]/g, "'")
    // 目に 見えない もじ（コピー・よそくへんかんで 入る ことが ある）
    .replace(/[\u200b-\u200d\u2060\ufeff\u00ad]/g, "")
    .normalize("NFKC") // 全角英数 → 半角
    .replace(/[“”「」『』]/g, '"')
    .replace(/[‐‑‒–—―−]/g, "-")
    // 改善ループ 7: 日本語キーボードの「。」「、」（まえは「つづりが ちがう」に なり、5・6年の ボスで 正しい 文が まちがいに なった）
    .replace(/。/g, ". ")
    .replace(/、/g, ", ")
    .replace(/\s+/g, " ")
    .trim();
}

/** ひらがな・カタカナ・漢字が まじって いる（キーボードが 日本語の まま） */
export const hasJapanese = (s: string): boolean => /[\u3041-\u30ff\u3400-\u9fff]/.test(s.normalize("NFKC"));
export const KEYBOARD_HINT_JA = "にほんごの もじが はいって いるよ。キーボードを えいごに かえて かいてね。";

/** 改善ループ 49: 11 いじょうの 数は 数字でも ことばでも おなじ（200 = two hundred・23B = twenty-three B）。10 までは ことばで 書く きまりなので そのまま */
const numbersAsWords = (s: string): string => s
  .replace(/(\d),(?=\d{3})/g, "$1")
  .replace(/(\d)\s*%/g, "$1 percent")
  .replace(/\d+(?=([A-Z])?)/g, (d: string, cap?: string) => (Number(d) > 10 ? `${numberWords(Number(d))}${cap ? " " : ""}` : d));

const FULL: [RegExp, string][] = [
  [/\b(?:OK|okay|Okay)\b/g, "OK"], [/\b(g)ood[- ]bye\b/gi, "$1oodbye"], [/\b(e)-mail/gi, "$1mail"],
  [/\bcan't\b/g, "can not"], [/\bCan't\b/g, "Can not"], [/\b(c)annot\b/gi, "$1an not"], [/\b(w)on't\b/gi, "$1ill not"],
  [/\b(do|does|did|is|are|was|were|have|has|had|could|should|would|must)n't\b/gi, "$1 not"],
  [/\b(I)'m\b/gi, "$1 am"], [/\b(you|we|they)'re\b/gi, "$1 are"], [/\b(I|you|we|they|he|she|it|that|there)'ll\b/gi, "$1 will"], [/\b(I|you|we|they)'ve\b/gi, "$1 have"],
  [/\b(it|that|what|where|who|how|when|he|she|there|here)'s\b/gi, "$1 is"],
];
/**
 * 改善ループ 8: 学校の テストでも ○ に なる 書きかたの ちがいを そろえる（大文字・つづり・おわりの . ? ・アポストロフィは そのまま 見る）。
 *  - ちぢめた 形と ちぢめない 形（I'm = I am・doesn't = does not）
 *  - コンマの ある なし・「!」と「.」・" " の ある なし
 *  - 改善ループ 49: 5・6年の 文は 声を きいて 書く → 声では わからない ちがい（「:」「-」・'…' と "…"・OK と okay・good-bye・e-mail・数）
 *  - しるしの まえの スペース・つぎの 文の まえの スペース なし（スマホの キーボードで よく おきる。P.E. や a.m. は そのまま）
 */
export function sameWriting(s: string): string {
  let t = numbersAsWords(s).replace(/\s+([.,!?])/g, "$1").replace(/((?:[A-Za-z0-9']{2}|-[A-Za-z])"?[.!?]+)(?=[A-Za-z])/g, "$1 ");
  // ↑ 改善ループ 10: つづりの「H-A-R-U.Haru.」（- の あとの 1もじ ＋ .）も つぎの 文の まえの スペース なし として そろえる
  for (const [re, to] of FULL) t = t.replace(re, to);
  t = t.replace(/(^|\s)'([^']*)'(?=[\s.,!?]|$)/g, '$1"$2"').replace(/[.!](?="\s+[a-z])/g, "");
  return t.replace(/"/g, "").replace(/[,:-]/g, " ").replace(/!/g, ".").replace(/\s+/g, " ").trim();
}

const stripPunct = (s: string) => s.replace(/[.,!?"]/g, "").replace(/\s+/g, " ").trim();
const lettersOnly = (s: string) => s.toLowerCase().replace(/[^a-z]/g, "");

export function levenshtein(a: string, b: string): number {
  const dp = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = dp[j];
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = tmp;
    }
  }
  return dp[b.length];
}

/** 学校テストで減点される大文字ルールの違反を列挙 */
export function capitalizationIssues(expected: string, answer: string): string[] {
  const issues: string[] = [];
  const e = expected.split(" ");
  const a = answer.split(" ");
  if (e.length !== a.length) return issues;
  // 改善ループ 49: 文の はじめの " や おわりの . を のぞいて くらべる（まえは "Cats … の 小文字を 見のがし、「here!」と 記号まで 出て いた）
  const bare = (w: string) => w.replace(/^[^A-Za-z]+|[^A-Za-z]+$/g, "");
  e.forEach((raw, i) => {
    const ew = bare(raw);
    const aw = bare(a[i]);
    if (ew.toLowerCase() !== aw.toLowerCase() || ew === aw) return;
    const startsSentence = i === 0 || raw.startsWith('"') || /[.!?]["']?$/.test(e[i - 1] ?? "");
    if (/^[A-Z]/.test(ew) && /^[a-z]/.test(aw)) {
      if (startsSentence && e.length > 1) issues.push(`文の最初の「${ew}」は大文字で書こう`);
      else if (/^I('|$)/.test(ew)) issues.push(`「I（わたし）」はいつも大文字だよ`);
      else issues.push(`「${ew}」は名前・曜日・月・国などなので大文字で始めよう`);
    } else if (/^[a-z]/.test(ew) && /^[A-Z]/.test(aw) && !startsSentence) {
      issues.push(`「${ew}」は小文字で書こう`);
    }
  });
  return issues;
}

export function gradeLocally(expectedRaw: string, answerRaw: string, strictness: Strictness = "lenient"): GradeResult {
  const expected = normalizeInput(expectedRaw);
  const typed = normalizeInput(answerRaw);
  const isSentence = expected.includes(" ");
  const done = (verdict: Verdict, feedbackJa: string, issues: string[] = []): GradeResult => ({ verdict, feedbackJa, certain: true, issues, gradedBy: "rule" });

  if (!typed) return done("WRONG", "まだ何も書いていないよ。ゆっくりでいいから書いてみよう！");
  if (hasJapanese(typed) && !hasJapanese(expected)) return done("RETRY", KEYBOARD_HINT_JA, ["japanese_input"]);
  if (typed === expected) return done("PASS", "パーフェクト！つづりも大文字も完ぺき！");

  // 改善ループ 49: お手本に「.」が ない（ことば・lunch box の ような まとまり）のに おわりに「.」を つけた → ○（まえは 学校モードで ×）
  const extraDot = !/[.!?]["']?$/.test(expected) && /[^.]\.$/.test(typed);
  const answer = extraDot ? typed.slice(0, -1).trim() : typed;
  if (extraDot && answer === expected) return done("PASS", "正解！（文ではないので、終わりの「.」はいらないよ）");

  const same = [sameWriting(expected), sameWriting(answer)] as const;
  if (same[0] === same[1]) return done("PASS", `正解！（お手本は「${expected}」）`);

  // 書いた ままで くらべ、だめなら 書きかたを そろえた 形（I am = I'm など）でも くらべる（改善ループ 49: まえは「I am happy」（. なし）が つづりの まちがい）
  for (const [e, a] of [[expected, answer], same] as const) {
    // 1) 大文字・小文字だけの差
    if (a.toLowerCase() === e.toLowerCase()) {
      const issues = capitalizationIssues(e, a);
      if (issues.length === 0) {
        // 単語単体で "Hello" と書いた等 → 内容は正しい
        return done("PASS", `正解！（${expected} と書くのがふつうだよ）`);
      }
      return strictness === "school"
        ? done("RETRY", `おしい！つづりは合ってるよ。${issues[0]}。学校のテストではここも見られるよ！`, issues)
        : done("PASS", `正解！ワンポイント：${issues[0]}。`, issues);
    }

    // 2) 句読点・アポストロフィだけの差（I'm → Im、ピリオド忘れ）
    if (stripPunct(a).replace(/'/g, "").toLowerCase() === stripPunct(e).replace(/'/g, "").toLowerCase()) {
      const tips: string[] = [];
      if (e.includes("'") && !a.includes("'")) tips.push("アポストロフィ（'）をわすれずに");
      if (/[.?!]$/.test(expected) && !/[.?!]$/.test(answer)) tips.push(`文の終わりには「${expected.slice(-1)}」をつけよう`);
      tips.push(...capitalizationIssues(stripPunct(e), stripPunct(a)));
      const tip = tips[0] ?? "記号をもう一度見てみよう";
      return strictness === "school"
        ? done("RETRY", `おしい！単語は合ってるよ。${tip}。`, tips)
        : done("PASS", `正解！ワンポイント：${tip}。`, tips);
    }
  }

  // 3) 軽微なスペルミス or 別の言い方 → AIに判断を委ねる（ここでは暫定判定）
  const dist = levenshtein(lettersOnly(answer), lettersOnly(expected));
  const len = lettersOnly(expected).length;
  const minor = dist <= (len >= 8 ? 2 : 1);
  if (minor) {
    // 改善ループ 49: 文字は ぜんぶ 合って いるのに「つづり」と いわない（lunchbox・数字の まちがい）
    const digits = (t: string) => t.replace(/\D/g, "");
    const feedbackJa = dist > 0 ? "おしい！あと少しでつづりが合うよ。もう一度見てみよう。"
      : digits(answer) !== digits(expected) ? "おしい！文字は合ってるよ。数字をもう一度見てみよう。"
        : "おしい！文字は合ってるよ。単語と単語のあいだのあけ方や記号をもう一度見てみよう。";
    return { verdict: "RETRY", feedbackJa, certain: false, issues: [`edit_distance=${dist}`], gradedBy: "rule" };
  }
  if (isSentence) {
    // "Hi! I'm Ken." のような別解の可能性 → AI
    return { verdict: "WRONG", feedbackJa: "お手本の文とちがうみたい。もう一度聞いてみよう。", certain: false, issues: [`edit_distance=${dist}`], gradedBy: "rule" };
  }
  return done("WRONG", `ざんねん！正しくは「${expected}」だよ。いっしょに書いてみよう。`, [`edit_distance=${dist}`]);
}
