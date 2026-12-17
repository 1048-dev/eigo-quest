/**
 * 改善ループ 31: 「いま 思い出せる 割合」の 小さい ことわり（おうちの方の ページ・PDF・LINE で おなじ 文）。
 * 画面（client）からも よむ ので、カリキュラムを よみこむ learnedWords.ts とは わけて ある。
 */
export const UNASKED_NOTE_JA = "まだクイズに出ていないことばは 0% として数えるため、全問正解でも低めに出ます。";

export const recallNoteJa = (overall: number) => `いま思い出せる割合 ${Math.round(overall)}%（新しいことばが増えると、一時的に下がります）`;
