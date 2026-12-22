/**
 * 改善ループ 31: 「いま 思い出せる 割合」の 小さい ことわり（おうちの方の ページ・PDF・LINE で おなじ 文）。
 * 画面（client）からも よむ ので、カリキュラムを よみこむ learnedWords.ts とは わけて ある。
 */
export const UNASKED_NOTE_JA = "まだクイズに出ていないことばは 0% として数えるため、全問正解でも低めに出ます。";

export const recallNoteJa = (overall: number) => `いま思い出せる割合 ${Math.round(overall)}%（新しいことばが増えると、一時的に下がります）`;

/**
 * 改善ループ 129: おぼえた たんごが 0こ（まだ なにも ならって いない）なら 思い出せる 割合の ことわりは 出さない。
 * まえは LINE・/d・PDF だけ「0こ / いま思い出せる割合 0%（新しいことばが増えると、一時的に下がります）」と 出て いた。
 * 数が ない 古い きろくは いままでどおり 出す
 */
export const showRecallNote = (wordsLearned: number | null | undefined) => wordsLearned == null || wordsLearned > 0;

/** 改善ループ 129: PDF の「まだ」の せつめい（おうちの方の ページ〈SkillsPanel〉と おなじ 文） */
export const UNTRIED_NOTE_JA = "「まだ」は、まだ その力の問題が出ていない項目です。";
