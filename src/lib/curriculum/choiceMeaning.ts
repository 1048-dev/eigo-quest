/**
 * run20 C: 選択肢の 意味の かさなり。子どもに とって 2つ とも 正解に みえる 選択肢を 出さない。
 *  - おなじ 意味（記号・空白・絵文字を のぞくと おなじ。ひらがな／カタカナの ちがいも おなじ）
 *  - なかまの ことば（さようなら／バイバイ、こんにちは／やあ、goodbye／bye など）
 *  - 1つが もう 1つに まるごと 入って いる（「げんき？」と「げんき？ ― げんきだよ。」、"Thank you" と "Thank you very much"）
 *  - おなじ 絵文字（さいしょの 絵文字が おなじ）
 * 問題を 作る ところ（questions.ts の distractors）と データの チェック（scripts/lib/dataCheck.ts）の 両方で つかう。
 */

/** なかまの ことば（どれか 2つが ならぶと どちらも 正解に みえる） */
const SYNONYM_GROUPS: readonly (readonly string[])[] = [
  ["さようなら", "さよなら", "バイバイ", "ばいばい", "またね", "じゃあね", "じゃあまたね", "またあとでね", "またあした"],
  ["こんにちは", "やあ", "ハロー", "はろー", "どうも"],
  ["ありがとう", "ありがとうございます", "サンキュー", "どうもありがとう"],
  ["ごめんなさい", "ごめんね", "ごめん", "すみません"],
  ["おはよう", "おはようございます"],
  ["おやすみ", "おやすみなさい"],
  ["はい", "うん", "ええ"],
  ["いいえ", "ううん", "いや"],
  ["げんき", "げんきだよ", "げんきです"],
  ["goodbye", "bye", "byebye", "seeyou", "seeyoulater", "seeyousoon"],
  ["hello", "hi", "hey"],
  ["thankyou", "thanks", "thanksalot", "thankyouverymuch"],
  ["sorry", "imsorry"],
  ["yes", "yeah", "yep"],
  ["no", "nope"],
  ["big", "large"],
  ["small", "little"],
  // 追加（ひろい さがしで みつけた もの）: end／ending の おわり／けつまつ、take notes／write a note
  ["おわり", "おわりかた", "けつまつ"],
  ["めもをかいて", "めもをとって"],
  // 改善ループ 34: trip に「りょこう」、great に「いい」、presentation に「スピーチ」など。どちらを えらんでも まちがいと いえない
  ["たび", "旅", "りょこう", "旅行", "たびをする", "りょこうする"],
  ["すごくいい", "いい"],
  ["はっぴょう", "発表", "スピーチ", "はっぴょうかい", "フェア・はっぴょうかい", "はっぴょう・みせる"],
  ["さびしい", "かなしい"],
  ["よてい", "予定", "スケジュール", "よていひょう", "予定表"],
  ["ちがい", "ちがう"],
  ["しごと", "はたらく"],
  ["え", "絵", "しゃしん", "写真"],
  ["え（かいた え）", "え（かいた もの）"],
  // 改善ループ 35: L401〜1200 を 読んで みつけた もの。practice に「リハーサル」、gesture に「まねを する」、sunrise に「夜明け」など
  ["れんしゅう", "リハーサル", "けいこ"],
  ["メッセージ", "でんごん", "てがみ"],
  ["ジェスチャー", "みぶり", "ジェスチャーゲーム", "まねをする"],
  ["チーム", "チームメイト"],
  ["ねがい", "ねがう", "のぞむ"],
  ["おちついた", "おだやかな"],
  ["わくわくする", "わくわくさせる", "わくわくしている"],
  ["事実", "じじつ", "ほんとう", "ほんとうの", "ほんとうのこと"],
  ["みじかくしたもの", "まとめ", "ようやく", "まとめ・ようやく"],
  ["ふきげんな", "おこっている"],
  ["日の出", "ひので", "夜明け"],
  ["進歩", "上手になる"],
  // 改善ループ 69: L553 で「いそがなくて いいよ。」の 問題に Take your time. が まちがいとして 出ていた。
  // レッスンの ロールプレイでは 2つ とも おなじ ばめんの 正解（どちらを えらんでも まちがいと いえない）
  ["takeyourtime", "youdonthavetohurry"],
  ["ゆっくりでいいよ", "いそがなくていいよ"],
  // おなじく L785: 「はやく よく なると いいね。」の 問題に Get well soon! が まちがいとして 出ていた（ロールプレイでは 2つ とも 正解）
  ["getwellsoon", "ihopeyoufeelbettersoon"],
  ["はやくげんきになってね", "はやくよくなってね", "はやくよくなるといいね", "はやくげんきになるといいね"],
  // 改善ループ 70: L633 で writer の いみの 問題に「ちょしゃ・さくしゃ」（author の いみ）が まちがいとして 出ていた。
  // 「さっか」と「さくしゃ」は 子どもには おなじ（どちらを えらんでも まちがいと いえない）
  ["さっか", "さくしゃ", "ちょしゃ"],
  // 改善ループ 71: L647 で「かれは こわかった。だから にげたんだ。」の 問題に He ran away because he was scared. が
  // まちがいとして 出ていた。先生は おなじ レッスンで「Same story, two ways!」と 2つを おなじ いみと おしえて いる
  ["hewasscaredsoheranaway", "heranawaybecausehewasscared"],
  ["かれはこわかっただからにげたんだ", "かれはこわかったからにげたんだ"],
  // 改善ループ 80: L1115 で weather report（天気予報）の いみの 問題に forecast の「よほう」が まちがいとして 出ていた。
  // 天気の はなしの なかでは 子どもには おなじ（どちらを えらんでも まちがいと いえない）
  ["天気予報", "てんきよほう", "よほう", "予報"],
  // 改善ループ 192: L22・L25 で cap を きいて「キャップ」が 正解・「ぼうし」が まちがい だった（L47 では cap = ぼうし）
  ["ぼうし", "キャップ"],
];

/** 文の おわりの ことば（「かにだよ。」と「かに？」は 語尾 だけ ちがう おなじ ことば） */
const JA_ENDING = /(だよ|です|だね|だ|よ|ね)$/;
const JA_CHAR = /[ぁ-ゖ一-龯]/;

const EMOJI = /\p{Extended_Pictographic}/u;

/** 意味を くらべる ための 形（カタカナ → ひらがな・記号／空白／絵文字を とる・英語は 小文字） */
export function meaningKey(label: string): string {
  return label
    .normalize("NFKC")
    .replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60))
    .toLowerCase()
    .replace(/\p{Extended_Pictographic}|‍|️/gu, "")
    .replace(/[\s\p{P}\p{S}ー〜～]/gu, "");
}

const GROUP_OF = new Map<string, number>();
SYNONYM_GROUPS.forEach((g, i) => g.forEach((w) => GROUP_OF.set(meaningKey(w), i)));

/** 文を 区切りで わけた かたまり（「げんき？ ― げんきだよ。」→ げんき / げんきだよ） */
function segments(label: string): string[] {
  return label.split(/[―—\-、。，．,.!?！？・/／()（）「」『』"“”]+|\s{2,}/).map(meaningKey).filter(Boolean);
}

const GRAPHEMES = new Intl.Segmenter("en", { granularity: "grapheme" });

/**
 * FINAL 3: 子どもには おなじ ものに みえる 絵（内容レビューの 指摘）。おなじ 絵 として あつかい、いっしょに 出さない。
 * 🌳 と 🌲（tree／forest、ワールド18）、🧪 と 🔬（science）、🍨 と 🍦、🍳 と 👩‍🍳（cooking／cook、ワールド6〜10）。
 */
const LOOKALIKE_GROUPS: readonly (readonly string[])[] = [
  ["🌳", "🌲"],
  ["🧪", "🔬"],
  ["🍨", "🍦"],
  ["🍳", "👩‍🍳", "🧑‍🍳", "👨‍🍳"],
  ["🦸", "🦹"], // ヒーロー と わるもの（L638。マントの 人で ほぼ おなじ 絵）
];
const LOOKALIKE = new Map<string, string>();
LOOKALIKE_GROUPS.forEach((g) => g.forEach((e) => LOOKALIKE.set(e, g[0])));

/** 絵文字の くらべる 形（男女・はだの いろ・異体字セレクタを とる。🏃‍♀️ と 🏃 は おなじ 絵。にて いる 絵は 1つに まとめる） */
export function emojiKey(emoji: string | undefined): string | undefined {
  const k = emoji?.replace(/‍[♀♂]️?|[\u{1F3FB}-\u{1F3FF}]|️/gu, "");
  return k !== undefined ? (LOOKALIKE.get(k) ?? k) : k;
}

/** さいしょの 絵文字（🧑‍🏫 と 🧑‍⚕️ は ちがう。🦸‍♂️ と 🦸 は 男女・はだの いろ だけ ちがう おなじ 絵） */
function firstEmoji(label: string): string | null {
  for (const { segment } of GRAPHEMES.segment(label)) {
    if (EMOJI.test(segment)) return emojiKey(segment) ?? null;
  }
  return null;
}

/**
 * 2つの 選択肢が 子どもに おなじ 意味に みえるか。みえる ときは わけ、ちがえば null。
 * （ことばの 一部が おなじ「あか」と「あかちゃん」は かさならない。区切りで わけた かたまり／英語の ことば まるごとで くらべる）
 */
export function meaningClash(a: string, b: string): string | null {
  const sa = sig(a);
  const sb = sig(b);
  // 絵文字 だけの 選択肢（🐱🛏️ / 🐱📦、🍎 / 🍎🍎）は 絵ぜんたいで くらべる。絵文字 ＋ ことば（👋 てを ふる）は さいしょの 絵文字で
  if (!sa.key && !sb.key) {
    const wa = emojiKey(a.replace(/\s/g, ""));
    return wa && wa === emojiKey(b.replace(/\s/g, "")) ? `おなじ 絵 ${a}` : null;
  }
  const ea = firstEmoji(a);
  const eb = firstEmoji(b);
  if (ea && eb && ea === eb && sa.key && sb.key) return `おなじ 絵文字 ${ea}`;
  if (!sa.key || !sb.key) return null;
  if (sa.key === sb.key) return "おなじ 意味";
  // なかまの ことば: 1つが ことば だけで、もう 1つの ことば（または かたまり）と おなじ なかま（「おわり」と「おわりかた・けつまつ」）
  if ((sa.group !== undefined && sb.groups.includes(sa.group)) || (sb.group !== undefined && sa.groups.includes(sb.group))) return "なかまの ことば";
  if (sa.stem && sa.stem === sb.stem) return "語尾 だけ ちがう";
  // 1つが もう 1つの かたまりに まるごと 入って いる
  if (sa.segs.includes(sb.key)) return `「${b}」が「${a}」に 入って いる`;
  if (sb.segs.includes(sa.key)) return `「${a}」が「${b}」に 入って いる`;
  // 英語: ことば まるごと（2語 いじょう）が もう 1つの はじめに ある（Thank you / Thank you very much）
  if (sa.full && sb.prefixes.includes(sa.full)) return `「${sa.full}」が もう 1つの はじめに ある`;
  if (sb.full && sa.prefixes.includes(sb.full)) return `「${sb.full}」が もう 1つの はじめに ある`;
  return null;
}

interface Sig { key: string; group?: number; groups: number[]; stem: string | null; segs: string[]; prefixes: string[]; full: string | null }
const SIG_CACHE = new Map<string, Sig>();

/** meaningClash と おなじ 見かた（絵文字 いがい）を 集合で しらべる ための しるし（キャッシュ つき） */
function sig(label: string): Sig {
  let s = SIG_CACHE.get(label);
  if (s) return s;
  const key = meaningKey(label);
  const segs = segments(label);
  const words = label.toLowerCase().match(/[a-z']+/g) ?? [];
  const prefixes: string[] = [];
  for (let n = 2; n < words.length; n++) prefixes.push(words.slice(0, n).join(" "));
  const groups = [...new Set([key, ...segs].map((x) => GROUP_OF.get(x)).filter((g): g is number => g !== undefined))];
  const st = JA_CHAR.test(key) ? key.replace(JA_ENDING, "") : "";
  s = { key, group: GROUP_OF.get(key), groups, stem: st.length >= 2 ? st : null, segs: segs.length > 1 ? segs : [], prefixes, full: words.length >= 2 ? words.join(" ") : null };
  SIG_CACHE.set(label, s);
  return s;
}

/**
 * 選んだ 選択肢の 集合。add した ものと 意味の かさなる ラベルを clashes が みつける（問題を 作る ときの 速い 版。O(1) に ちかい）
 */
export class MeaningSet {
  private keys = new Set<string>();
  private groups = new Set<number>();
  private wholeGroups = new Set<number>();
  private stems = new Set<string>();
  private segs = new Set<string>();
  private fulls = new Set<string>();
  private prefixes = new Set<string>();

  clashes(label: string): boolean {
    const s = sig(label);
    if (!s.key) return false;
    if (this.keys.has(s.key) || this.segs.has(s.key)) return true;
    if (s.group !== undefined && this.groups.has(s.group)) return true;
    if (s.groups.some((g) => this.wholeGroups.has(g))) return true;
    if (s.stem && this.stems.has(s.stem)) return true;
    if (s.segs.some((x) => this.keys.has(x))) return true;
    if (s.full && this.prefixes.has(s.full)) return true;
    return s.prefixes.some((p) => this.fulls.has(p));
  }

  add(label: string): void {
    const s = sig(label);
    if (!s.key) return;
    this.keys.add(s.key);
    s.groups.forEach((g) => this.groups.add(g));
    if (s.group !== undefined) this.wholeGroups.add(s.group);
    if (s.stem) this.stems.add(s.stem);
    s.segs.forEach((x) => this.segs.add(x));
    if (s.full) this.fulls.add(s.full);
    s.prefixes.forEach((p) => this.prefixes.add(p));
  }
}

/** 選択肢ぜんぶの なかで 意味の かさなる ペア */
export function choiceMeaningProblems(labels: readonly string[]): string[] {
  const out: string[] = [];
  for (let i = 0; i < labels.length; i++) {
    for (let j = i + 1; j < labels.length; j++) {
      const why = meaningClash(labels[i], labels[j]);
      if (why) out.push(`選択肢の 意味が かさなる「${labels[i]}」/「${labels[j]}」（${why}）`);
    }
  }
  return out;
}
