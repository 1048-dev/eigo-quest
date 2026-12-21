/**
 * レッスンの「フォニックス」ステップの ボタン（純粋関数。クライアントからも つかう）。
 *
 * つづりを そのまま 読み上げると「エー・アンダーバー・イー」「ハイフン・エス・ティー」のような
 * へんな 音に なるので、ボタンは
 *   - 見た目: 子どもに わかる 書きかた（a_e → a…e「マジック e」、-st → …st「おわりの おと」、sun-set → sun・set）
 *   - 音:    その つづりが 入った おてほんの ことば（ai → rain、ir → bird、aw → saw）を 読む
 */
// run8: ワールド26〜40 の おてほんは ./phonicsWorlds.ts の 登録から（サーバーは ぜんぶ、ブラウザは 読みこんだ ワールドだけ）。
// ブラウザの レッスン画面は buildLessonFlow が 作った step.examples を つかうので、ここで 読みこんで いなくても よい
import { worldPhonics } from "./phonicsWorlds";

/** ワールドの おてほんを よぶ 順（40 → 30、そのあと 26 → 29。今までの 順の まま） */
const EXAMPLE_ORDER = [40, 39, 38, 37, 36, 35, 34, 33, 32, 31, 30, 26, 27, 28, 29] as const;

export interface FocusLabel {
  /** 大きく 見せる つづり */
  main: string;
  /** 小さな せつめい（なければ ""） */
  hintJa: string;
}

const isMagicE = (f: string) => /^[a-z]_e$/.test(f);
const isEnding = (f: string) => /^-[a-z]+$/.test(f);
const isSyllables = (f: string) => /^[a-z]+(-[a-z]+)+$/.test(f);
/** 短縮形の おわり（ワールド15: 'm 's 're n't） */
const isContraction = (f: string) => /^(n't|'[a-z]+)$/.test(f);
/** はじめに つける つづり（ワールド18: un-） */
const isPrefix = (f: string) => /^[a-z]+-$/.test(f);

export function focusLabel(focus: string): FocusLabel {
  const f = focus.trim();
  if (isMagicE(f)) return { main: `${f[0]}…e`, hintJa: "マジック e" };
  if (isEnding(f)) return { main: `…${f.slice(1)}`, hintJa: "おわりの おと" };
  if (isSyllables(f)) return { main: f.split("-").join("・"), hintJa: "はくで よもう" };
  if (isContraction(f)) return { main: `…${f}`, hintJa: "みじかい かたち" };
  if (isPrefix(f)) return { main: `${f.slice(0, -1)}…`, hintJa: "はじめに つける" };
  return { main: f, hintJa: "" };
}

/** つづりごとの おてほん（その回の ことばに 見つからないときだけ つかう） */
const DEFAULT_EXAMPLES: Record<string, string> = {
  a: "apple", b: "bear", c: "cat", d: "dog", e: "egg", f: "fish", g: "goat", h: "hat", i: "ink", j: "jam", k: "kite", l: "lion", m: "milk",
  n: "nest", o: "octopus", p: "pig", q: "queen", qu: "queen", r: "rabbit", s: "sun", t: "ten", u: "up", v: "van", w: "water", x: "box", y: "yes", z: "zoo",
  sh: "ship", ch: "chip", th: "three", wh: "whale", ck: "duck", ng: "ring", nk: "pink",
  ai: "rain", ay: "play", ee: "tree", ea: "sea", oa: "boat", ow: "snow", oo: "moon", ou: "house", oi: "coin", oy: "boy", igh: "night", ie: "pie",
  ar: "car", or: "corn", er: "her", ir: "bird", ur: "turn", air: "hair", ear: "ear",
  aw: "saw", au: "August", ew: "new",
  a_e: "cake", i_e: "kite", o_e: "rope", u_e: "cute", e_e: "these",
};

/** ボタンを おしたときに 読む おてほんの ことば */
export function focusExampleWord(focus: string, words: readonly string[] = []): string {
  const f = focus.trim().toLowerCase();
  if (!f) return words[0] ?? "";
  const ws = words.map((w) => w.trim()).filter(Boolean);
  const lower = (w: string) => w.toLowerCase();

  // ワールド26〜40（記号・数・句動詞・語根 など）は その ワールドの 表で、その focus で 問う ことば・文・数の 読みかたを よむ
  // （セリフの しるしは なまえ、数は 英語の 読みかた: 1/2 → one half、ch を chip で よまない など。くわしくは 各 wNNPhonics.ts の wNNExample）
  for (const n of EXAMPLE_ORDER) {
    const hit = worldPhonics(n)?.example?.(focus.trim(), ws);
    if (hit) return hit;
  }

  // sun-set → sunset（はくに わけた ことばは ことば まるごと）
  if (isSyllables(f)) return f.replace(/-/g, "");

  let hit: string | undefined;
  if (isMagicE(f)) {
    const re = new RegExp(`${f[0]}[a-z]e`);
    hit = ws.find((w) => re.test(lower(w)));
  } else if (isPrefix(f)) {
    const head = f.slice(0, -1);
    hit = ws.find((w) => lower(w).startsWith(head));
  } else if (isEnding(f)) {
    const end = f.slice(1);
    hit = ws.find((w) => lower(w).endsWith(end)) ?? ws.find((w) => lower(w).includes(end));
  } else {
    // サイトワード（was, said …）は その ことばを そのまま
    hit = ws.find((w) => lower(w) === f) ?? ws.find((w) => lower(w).startsWith(f)) ?? ws.find((w) => lower(w).includes(f));
  }
  if (hit) return hit;
  return DEFAULT_EXAMPLES[f] ?? ws[0] ?? f.replace(/[-_]/g, "");
}

/**
 * run10: フォニックスの ことばを 読み上げる ときの 文字（数・年号・記号を 英語の 読みかたに）。
 * "1600" を そのまま 読み上げると「one thousand six hundred」に なる 声が あるので、その ことばが その回の フォーカスなら
 * ワールドの 表の 読みかた（sixteen hundred・one half・minus two degrees など）に する。ふつうの ことばは そのまま。
 */
/**
 * run19 P8: ブレンディングの ことばボタンの 文字の 大きさと 字間。
 * まえは どの ことばも text-3xl ＋ 字間 .3em で、スマホ（2れつ・1つ 約 130px）では「thought」などが ボタンから はみ出して いた。
 * 文字数で 大きさと 字間を へらし、それでも 入らない ときは ことばの とちゅうで おりかえす（はみ出さない）。
 */
export function phonicsWordClass(word: string): string {
  // 改善ループ 120: m・w は はばが ひろい（320px で moth が「mot / h」の 2 行に なった）
  const letters = word.replace(/\s+/g, "").length + (word.match(/[mw]/gi)?.length ?? 0) * 0.6;
  const phrase = /\s/.test(word.trim());
  const size = phrase
    ? "text-lg tracking-normal"
    : letters <= 4 ? "text-3xl tracking-[.15em]"
    : letters <= 6 ? "text-2xl tracking-[.05em]"
    : letters <= 8 ? "text-xl tracking-normal"
    : "text-base tracking-normal";
  return `${size} min-w-0 break-words [overflow-wrap:anywhere]`;
}

export function spokenPhonicsWord(word: string, focus: readonly string[], words: readonly string[] = []): string {
  if (!/[0-9%°/]/.test(word)) return word;
  const f = focus.find((x) => x.trim().toLowerCase() === word.trim().toLowerCase());
  if (!f) return word;
  const say = focusExampleWord(f, words);
  return /[A-Za-z]/.test(say) && !/[0-9]/.test(say) ? say : word;
}
