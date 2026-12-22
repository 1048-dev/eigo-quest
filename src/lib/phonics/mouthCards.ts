/**
 * 改善ループ 117（PLAN「Update Dec 20 Emma motion」D）: フォニックスの 口の カード。
 *  - 正面: エマ先生の 口の アップ（public/art/phonics/mouth/<front>.webp・Gemini）
 *  - よこ: したと はと くちびるの かんたんな 図（SideView の 数・components/lesson/MouthCard.tsx が SVG に する）
 *  - 2 コマ: ふつうの 口 → その 音の 口（b・p は とじる → ぱっと あける）
 *  - ヒントは ぜんぶ ひらがな（1・2年でも よめる）
 * アメリカ英語。lesson.phonics.sounds の 発音記号（/θ/ など）で えらぶ。
 */

/** よこから 見た 図の 数（顔は 右むき・SVG 120×120） */
export interface SideView {
  /** あごを さげる（0 とじる 〜 10 おおきく） */
  jaw: number;
  /** くちびるを まるく つきだす（0〜1） */
  round: number;
  /** くちびるを とじる */
  closed?: boolean;
  /** したくちびるを うえの はに つける（f・v） */
  lipTeeth?: boolean;
  /** したの さき（x, y） */
  tip: [number, number];
  /** したの いちばん たかい ところ（x, y） */
  body: [number, number];
  /** したの さきを そらす（r） */
  curl?: boolean;
}

export type MouthCardKey = "th" | "dh" | "f" | "v" | "l" | "r" | "s" | "sh" | "ae" | "a" | "uh" | "w" | "y" | "b" | "p";

export interface MouthCard {
  key: MouthCardKey;
  /** カードの 大きな 字 */
  label: string;
  /** 発音記号 */
  ipa: string;
  /** おてほんの ことば */
  example: string;
  /** ひらがなの ヒント */
  hintJa: string;
  /** こえを だす か（いきだけ か） */
  voiced: boolean;
  /** 正面の コマ（public/art/phonics/mouth/<name>.webp） */
  frontFrames: [string, string];
  sideFrames: [SideView, SideView];
}

const REST: SideView = { jaw: 1, round: 0, closed: true, tip: [75, 67], body: [56, 57] };
const OPEN_UH: SideView = { jaw: 6, round: 0, tip: [76, 70], body: [56, 62] };

const C = (key: MouthCardKey, label: string, ipa: string, example: string, voiced: boolean, hintJa: string, front: string, side: SideView, from: { front: string; side: SideView } = { front: "rest", side: REST }): MouthCard =>
  ({ key, label, ipa, example, voiced, hintJa, frontFrames: [from.front, front], sideFrames: [from.side, side] });

const TH: SideView = { jaw: 3, round: 0, tip: [89, 65.5], body: [60, 58] };
const F: SideView = { jaw: 2, round: 0, lipTeeth: true, tip: [74, 68], body: [56, 58] };
const B_OPEN = { front: "b", side: { ...REST, closed: true } };

export const MOUTH_CARDS: Readonly<Record<MouthCardKey, MouthCard>> = {
  th: C("th", "th", "/θ/", "think", false, "したの さきを うえと したの はで かるく はさんで、いきだけ「スー」", "th", TH),
  dh: C("dh", "th", "/ð/", "this", true, "したを はの あいだに はさんだまま、こえを だして「ズー」", "th", TH),
  f: C("f", "f", "/f/", "fish", false, "うえの はを したくちびるに かるく のせて、いきだけ「フー」", "f", F),
  v: C("v", "v", "/v/", "van", true, "f と おなじ くち。こえを だして「ヴー」。くちびるが ふるえるよ", "f", F),
  // 改善ループ 126（PLAN「Update Dec 22 Emma fix」1）: アメリカ英語の /l/ = したの さきは うえの まえばの うしろの はぐき（歯ぐきの もりあがり）。
  // したは そとに 出さない・くちは すこし あける。よこ図の したの さきも はの うらでは なく はぐきへ。
  l: C("l", "l", "/l/", "lion", true, "したの さきを うえの まえばの うしろの はぐきに つけて「ル」。したは そとに ださないよ", "l", { jaw: 4, round: 0, tip: [78, 51], body: [58, 63] }),
  r: C("r", "r", "/r/", "red", true, "くちびるを すこし まるく。したは どこにも つけないで おくへ ひいて「ゥルー」", "r", { jaw: 3, round: 0.5, tip: [69, 58], body: [54, 59], curl: true }),
  s: C("s", "s", "/s/", "sun", false, "うえと したの はを ちかづけて、すきまから いきだけ「スー」", "s", { jaw: 1.5, round: 0, tip: [79, 59], body: [58, 56] }),
  sh: C("sh", "sh", "/ʃ/", "ship", false, "くちびるを まるく まえに つきだして、いきだけ「シュー」", "sh", { jaw: 2, round: 0.85, tip: [73, 60], body: [60, 55] }),
  ae: C("ae", "a", "/æ/", "cat", true, "くちを よこにも したにも おおきく あけて、「ア」と「エ」の あいだ", "ae", { jaw: 9, round: 0, tip: [79, 72], body: [64, 65] }),
  a: C("a", "o", "/ɑ/", "hot", true, "くちを たてに おおきく あけて、のどの おくから「アー」", "a", { jaw: 10, round: 0, tip: [74, 75], body: [46, 66] }),
  uh: C("uh", "u", "/ʌ/", "cup", true, "くちを かるく あけて、ちからを ぬいて みじかく「ア」", "uh", OPEN_UH),
  w: C("w", "w", "/w/", "water", true, "くちびるを ちいさく まるく つきだしてから「ゥワ」", "w", { jaw: 2, round: 1, tip: [72, 68], body: [46, 52] }),
  y: C("y", "y", "/j/", "yes", true, "「イ」の くちで、したを うえに ちかづけてから「ィヤ」", "y", { jaw: 2, round: 0, tip: [78, 67], body: [66, 52] }),
  b: C("b", "b", "/b/", "bus", true, "くちびるを とじて、こえと いっしょに ぱっと あけて「ブッ」", "uh", OPEN_UH, B_OPEN),
  p: C("p", "p", "/p/", "pig", false, "くちびるを とじて、いきだけで ぱっと あけて「プッ」", "uh", OPEN_UH, B_OPEN),
};

const BY_IPA: Record<string, MouthCardKey> = {
  "/θ/": "th", "/ð/": "dh", "/f/": "f", "/v/": "v", "/l/": "l", "/r/": "r", "/s/": "s", "/ʃ/": "sh",
  "/æ/": "ae", "/ɑ/": "a", "/ʌ/": "uh", "/w/": "w", "/j/": "y", "/b/": "b", "/p/": "p",
};

/**
 * その レッスンで 出す カード（多くて 2 まい）。focus が 3 つ いじょう（ふりかえり）は 出さない。
 * sounds が focus と おなじ 数 なら focus ごと・focus が 1 つで 音が 2 つ（th の /θ/ /ð/）なら 2 まい。
 */
export function mouthCardsFor(focus: readonly string[], sounds: readonly string[] | undefined): MouthCard[] {
  if (!sounds?.length || focus.length === 0 || focus.length > 2) return [];
  const keyOf = (s: string | undefined): MouthCardKey | undefined => (s ? BY_IPA[s.trim()] : undefined);
  let keys: MouthCardKey[];
  if (focus.length === sounds.length) {
    keys = sounds.map(keyOf).filter((k): k is MouthCardKey => !!k);
  } else {
    // loop153: 音が focus より 多い ときは focus の 1つめ = さいしょの 音 だけ（まえは ぜんぶの 音から 2まい →
    // L444 の y（/i/ /aɪ/ /j/）に yes の カード・L561 の ou（/aʊ/ /ʌ/）に cup の カード・L87 の th＋wh で w が きえた）
    const first = keyOf(sounds[0]);
    keys = first ? [first] : [];
    if (focus.length === 1) {
      if (first === "th" && sounds.some((s) => s.trim() === "/ð/")) keys.push("dh");
    } else {
      // 2つめの focus は その つづりで はじまる カードの 音（wh → w・a → a の /æ/）
      const f2 = focus[1]!.toLowerCase().replace(/[^a-z]/g, "");
      const k2 = sounds.slice(1).map(keyOf).find((k) => !!k && !keys.includes(k) && f2.startsWith(MOUTH_CARDS[k].label));
      if (k2) keys.push(k2);
    }
  }
  return [...new Set(keys)].slice(0, 2).map((k) => MOUTH_CARDS[k]);
}
