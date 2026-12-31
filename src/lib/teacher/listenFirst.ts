/**
 * run15 A: 「きいてから」の 授業（listen-first）。
 *
 * 小1 は まだ 字が よめない。だから あたらしい ことば・表現・からだの めいれい（TPR）が でて きたら、
 *   1. エマ先生が 英語で 2 回 いう（黒板は 大きな 絵。W1〜2 は きいた あとで つづりを 見せる）
 *   2. 子どもが まねして いう（まち時間）
 *   3. そのあと 日本語の みじかい 説明（もとの 台本の セグメント）
 * の じゅんばんに ならべかえる。
 *
 * もう ひとつの きまり: 黒板に 出る 英語は かならず 声で きこえる。
 *   - あいさつ（greet）で 話さない ことばは 黒板から おろす（絵は のこす）
 *   - ほかの セグメントで 話さない ことばは、さいごに 英語で 読みあげる
 *
 * ブラウザに 依存しない 純粋な 関数だけ（tests/listen-first.test.ts）。
 */
import type { TeacherSegment } from "@/lib/domain/types";
import type { TimelineLesson } from "./timeline";
import { matchSpeech } from "@/lib/speech/speechMatch";

/** 黒板の 1 つの ことばの 情報 */
export interface ListenItem {
  en: string;
  ja: string;
  emoji?: string;
  type: "word" | "tpr" | "expr";
}

/** listen-first で ついかした セグメントの しるし（黒板が 大きな 絵に なる） */
export interface ListenFocus {
  en: string;
  ja: string;
  emoji?: string;
  /** true = きいた あとで つづりを 見せる（W1〜2） */
  revealAfter: boolean;
}

export type ListenSegment = TeacherSegment & { focus?: ListenFocus };

const LATIN = /[A-Za-z]/;

/** くらべる ための 形（小文字・記号なし・空白 1 つ） */
export function normKey(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // ループ 233: piñata → pinata（itemSpeech と おなじ）
    .replace(/[’‘]/g, "'")
    .replace(/[^a-z0-9'～〜~ ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** レッスンの ことば・TPR・表現・会話の 文 → 日本語・絵 */
export function lessonItemMap(lesson: TimelineLesson): Map<string, ListenItem> {
  const m = new Map<string, ListenItem>();
  const put = (it: ListenItem) => {
    const k = normKey(it.en);
    if (k && !m.has(k)) m.set(k, it);
  };
  for (const v of lesson.vocab) put({ en: v.en, ja: v.ja, emoji: v.emoji || undefined, type: "word" });
  for (const t of lesson.tpr) put({ en: t.en, ja: t.ja, emoji: t.emoji || undefined, type: "tpr" });
  for (const e of lesson.school.expressions) put({ en: e.en, ja: e.ja, type: "expr" });
  for (const l of lesson.conversation?.lines ?? []) put({ en: l.en, ja: l.ja, type: "expr" });
  return m;
}

/** 黒板の ことばの 絵（なければ undefined） */
export function itemEmoji(map: Map<string, ListenItem>, text: string): string | undefined {
  return map.get(normKey(text))?.emoji;
}

/** タップして きく / 2 回 いう ときの 読み上げ用（/s/ の スラッシュ・～ を よまない） */
export function itemSpeech(text: string): string {
  return text
    // ループ 233: piñata・Café の アクセントつきの 字を まるごと けして「pi ata」と 読んで いた → アクセントだけ とる
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\//g, " ")
    .replace(/\s*[～〜]\s*/g, " ")
    .replace(/\s*[―—]\s*/g, ", ")
    .replace(/[^\x20-\x7E’‘]/g, " ")
    .replace(/\s+([.,!?])/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

/** 英語として 話せる 黒板の ことばか（英字が あり、～ の あき が ない） */
function isSpeakableItem(text: string): boolean {
  return LATIN.test(text) && !/[～〜]|＿|__/.test(text);
}

/** ループ 224: 発音記号（/dʒ/・/jʊr/・/s/）。英語の ことばでは ない（he/she の スラッシュは ちがう） */
const PHONEME = /(?:^|\s)\/[^/\s]+\/(?=$|[\s.,!?])|[ɑæɐəɚɛɜɝɪɔʊʌθðʃʒŋːˈˌ]/;
export const isPhonemeNotation = (text: string): boolean => PHONEME.test(text);
/** 母音が なくても ことばとして 書かれる もの */
const NO_VOWEL_WORDS = new Set(["mr", "mrs", "ms", "dr", "tv", "cd", "dvd", "pc", "pm", "hmm", "shh", "psst", "brr", "grr", "zzz", "mmm"]);
/** 2 文字の ことば（phonics の 黒板でも ことば として いう） */
const TWO_LETTER_WORDS = new Set(["am", "an", "as", "at", "be", "by", "do", "go", "he", "hi", "if", "in", "is", "it", "me", "my", "no", "of", "oh", "ok", "on", "or", "ox", "so", "to", "up", "us", "we", "ow"]);
/** phonics の 語根（4 文字 いじょう。ことばとしては 書かれない） */
const ROOTS = new Set(["inter", "struct", "spect", "rupt", "dict", "ject", "tele", "auto", "trans", "micro", "therm", "thermo", "scope", "phon", "ough", "port"]);
/**
 * ループ 224: 黒板の「おとの しるし」— 発音記号（/dʒ/）・つづりの かたまり（sh・ck・st・str・-nd・-ure・i_e）・1 文字（s・t）・
 * phonics の ことばの 一部（geo ← geothermal・qu ← queen・oa ← boat）。子どもが まねるのは 音で、ブラウザの 認識は これを
 * ことばとして 書かない（「sh.」「-nd.」「s. s. sun.」は ただしく いっても「もういちど」だった。phonics の マイクの めあて 2,362 の うち 511）
 */
export function isSoundLabel(text: string, board: readonly string[] = [], kind?: string): boolean {
  const t = text.trim().replace(/[.!?]+$/, "");
  if (isPhonemeNotation(t) || /[a-z]_[a-z]/i.test(t) || /^-|-$/.test(t) || /^['’]|^n['’]t$/.test(t)) return true;
  // ループ 243: phonics の きまりの なまえ「silent l」「silent h」（L789 など 43 か所）は 子どもが いう ことば では ない
  //（まえは マイクの めあてが「silent l. talk. palm.」→ talk, palm, calf を いっても「もういちど」0.50）
  if (kind === "phonics" && /^silent [a-z]$/i.test(t)) return true;
  if (!/^[A-Za-z]+$/.test(t)) return false;
  if (t.length === 1) return t !== "I" && t !== "A";
  if (t === t.toLowerCase() && !/[aeiouy]/.test(t) && !NO_VOWEL_WORDS.has(t)) return true;
  if (kind !== "phonics") return false;
  // phonics: 2 文字の つづり（ee・oa・ai・ew・gu）と、ほかの ことばの 一部（geo・struct・rupt・inter）
  const low = t.toLowerCase();
  if (t === low && t.length === 2 && !TWO_LETTER_WORDS.has(t)) return true;
  // ループ 247: 語根は 1 文字 ながい ことばでも 一部（rupt ← erupt・port ← transport）。まえは L1044 など 12 か所で めあてに のこり「もういちど」
  return (t.length <= 3 || ROOTS.has(low)) && board.some((o) => /^[A-Za-z]+$/.test(o.trim()) && o.trim().length >= t.length + (ROOTS.has(low) ? 1 : 2) && o.trim().toLowerCase().includes(low));
}

/** まねして いう 時間（ことばが ながいほど ながく。ふつうの 子どもが 1 回 いえる くらい） */
export function listenRepeatPause(en: string): number {
  const words = (en.match(/[A-Za-z][A-Za-z'’-]*/g) ?? []).length;
  return Math.min(4000, Math.max(1800, 1200 + words * 350));
}

/** 文の おわりに 記号が なければ「.」を つける（2 回 いう ときの 間） */
function withStop(en: string): string {
  const t = en.trim();
  return /[.!?]$/.test(t) ? t : `${t}.`;
}

/** 1 つの ことばの「2 回 きく → まねして いう」セグメント */
function listenSegment(base: TeacherSegment, item: { en: string; ja: string; emoji?: string }, world: number, enOnly: boolean): ListenSegment {
  const en = withStop(itemSpeech(item.en));
  return {
    kind: base.kind,
    lang: "en",
    say: `${en} ${en}`,
    subtitleEn: item.en,
    subtitleJa: enOnly ? `よく きいて、まねして いってみよう。（${item.ja || item.en}）` : "よく きいてね。そのあと まねして いってみよう！",
    slide: { title: base.slide?.title ?? "", items: [item.en], emoji: item.emoji ?? base.slide?.emoji },
    gesture: base.kind === "tpr" ? "mime" : "point",
    pauseMs: listenRepeatPause(item.en),
    focus: { en: item.en, ja: item.ja, emoji: item.emoji ?? base.slide?.emoji, revealAfter: world <= 2 },
  };
}

/** セグメントで 英語として 声に なる ことば（くらべる 形。前後に 空白） */
function spokenEnglish(seg: TeacherSegment): string {
  const parts = seg.lang === "en" ? [seg.say] : (seg.say.match(/[A-Za-z0-9'’/][A-Za-z0-9'’/ .,!?~-]*/g) ?? []);
  return ` ${parts.map(normKey).join(" ")} `;
}

/** ループ 226: かずの 書きかたの ちがい（20 ↔ twenty・205 ↔ two oh five・5th ↔ fifth）を そろえる（くらべる 形の 中だけ） */
const NUM_WORDS = /\b(?:zero|oh|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|twelfth|twentieth|thirtieth|hundredth|thousandth)\b/g;
const numKey = (k: string) => ` ${k} `.replace(/\d+(?:st|nd|rd|th)?/g, " # ").replace(NUM_WORDS, "#").replace(/#(?:\s+#)+/g, "#").replace(/\s+/g, " ");

/** 黒板の ことばが 声で きこえるか（～ の ある ものは ～ の 前後が それぞれ きこえるか） */
export function isSpoken(seg: TeacherSegment, item: string): boolean {
  // ループ 225: 発音記号（/dʒ/・/jʊr/）は 読みあげない（まえは 文の おわりに「d.」「j r.」と 1 文字ずつ 読んで いた）
  if (!LATIN.test(item) || isPhonemeNotation(item)) return true;
  const said = spokenEnglish(seg);
  return item
    .split(/[～〜]|＿+|_{2,}|[―—]/)
    .map(normKey)
    .filter((p) => LATIN.test(p))
    .every((p) => (/\d/.test(p) ? numKey(said).includes(numKey(p)) : said.includes(` ${p} `)));
}

/** 声で きこえない 黒板の ことば */
export function unspokenItems(seg: TeacherSegment): string[] {
  return (seg.slide?.items ?? []).filter((it) => !isSpoken(seg, it));
}

/**
 * run15 B: この セグメントの あとで 子どもが いう 英語（あれば プレイヤーは マイクで きいて たしかめる まで まつ）。
 *  - listen-first の「2 回 きく → まねする」（ことば・表現・TPR の めいれい）→ その ことば
 *  - まち時間の ある「いってみよう」（repeat / words / expressions / phonics など。TPR の うごく 時間・クイズの かんがえる 時間は のぞく）
 *    → 黒板の 英語（3 つ まで）。黒板に なければ みじかい 英語の 字幕
 * 英語が ない・～ の ある 文 → undefined（いままでどおり まち時間）。
 */
export function speakTargetOf(seg: ListenSegment): string | undefined {
  if (seg.focus) return isSpeakableItem(seg.focus.en) ? itemSpeech(seg.focus.en) || undefined : undefined;
  if (!seg.pauseMs || seg.pauseMs <= 0 || seg.kind === "tpr" || seg.kind === "check") return undefined;
  if (isOwnAnswerTurn(seg)) return undefined;
  const board = boardTargetOf(seg);
  const asked = askedTurnTarget(seg);
  return asked && !(board && matchSpeech(board, [asked]).ok) ? asked : board;
}

function boardTargetOf(seg: ListenSegment): string | undefined {
  const items = (seg.slide?.items ?? []).filter(isSpeakableItem).slice(0, 3).map(itemSpeech).filter((s) => LATIN.test(s));
  // ループ 224: 黒板の おとの しるし（sh・-nd・/dʒ/・i_e・geo）は 認識が 書かない → めあてに しない。しるし だけ なら マイクなし（まち時間）
  const board = (seg.slide?.items ?? []).filter(isSpeakableItem);
  // ループ 252: 黒板に おなじ ことばが 2 回（Thanks to you ／ thanks to YOU…＝ つよく いう 形）→ めあては 1 回だけ。
  // まえは「Thanks to you. thanks to YOU.」と 2 回 いわないと「もういちど」だった（L1135・L1195〜L1200 の Your turn）
  const words = board
    .filter((t) => !isSoundLabel(t, board, seg.kind))
    .slice(0, 3)
    .map(itemSpeech)
    .filter((s) => LATIN.test(s))
    .filter((s, i, a) => a.findIndex((x) => normKey(x) === normKey(s)) === i);
  if (words.length > 0) return words.map(withStop).join(" ");
  if (items.length > 0) return undefined;
  const sub = itemSpeech(seg.subtitleEn ?? "");
  if (sub && LATIN.test(sub) && !/[～〜]|＿|__/.test(seg.subtitleEn ?? "") && wordCount(sub) <= 8) return sub;
  return undefined;
}

/** ループ 253: phonics の「Your turn! …」の あとが 子どもへの いいかた（Clap and say!・Read them fast!）の とき */
const TURN_INSTRUCTION = /\b(say|read|clap|them|list|strong word|you know)\b/i;
/**
 * ループ 253: phonics の「Your turn! Can it fly? What is it?」の ように 先生が いう ことばを はっきり いう とき、
 * マイクの めあては その ことば。まえは 黒板の はじめ 3 つ（What is it. Where does it live.）で、いわれた とおり いっても
 * 「もういちど」だった（L741・L743・L851・L891・L892・L894・L987・L989・L990・L1034・L1048・L1137・L1138 など）。
 * いいかたの 指示（Clap and say!）・日本語・～ の わく・黒板に その ことばが 1 つも ない ものは いままでどおり（黒板）。
 * 黒板の めあてで もう とおる もの（shut, shin, shot, mash! など 約 600）も いままでどおり（speakTargetOf）。
 * 声は かわらない（say も 黒板も そのまま）。
 */
function askedTurnTarget(seg: ListenSegment): string | undefined {
  if (seg.kind !== "phonics") return undefined;
  const m = /\byour turn[!.,]?\s+(.+)$/i.exec(seg.say ?? "");
  if (!m) return undefined;
  const tail = m[1].trim();
  if (!LATIN.test(tail) || /[ぁ-んァ-ヶ一-龯～〜＿]|__/.test(tail) || TURN_INSTRUCTION.test(tail)) return undefined;
  const raw = tail.split(/(?<=[.!?])\s+|,\s+/).filter((p) => LATIN.test(p));
  // おとの しるし（-ity.・-s.）は ことば では ない
  if (raw.length === 0 || raw.length > 5 || raw.some((p) => isSoundLabel(p) || /^\s*-/.test(p))) return undefined;
  const phrases = raw.map(normKey);
  const board = ` ${(seg.slide?.items ?? []).map(normKey).join(" | ")} `;
  if (!phrases.some((p) => board.includes(` ${p} `))) return undefined;
  const t = itemSpeech(tail);
  return t && LATIN.test(t) ? withStop(t) : undefined;
}

/**
 * ループ 201: 「Your turn」で 黒板に えらぶ 文が 2〜3 ある とき（It will be sunny. ／ It will rain.・Yes, I do. ／ No, I don't.）、
 * 子どもは どれか 1つを いう。マイクの めあて（speakTargetOf）は 黒板 まるごと なので、ほんとうの こたえ 1つでは 半分しか
 * あわず「もういちど」に なって いた（約 35 か所）。→ どれか 1つ いえれば いえた に する ための ひとつずつの 文。
 * 「Your turn」で ない セグメント・黒板が 1つ・～ の ある ものだけ → undefined（いままでどおり）。
 */
export function speakAltsOf(seg: ListenSegment): string[] | undefined {
  // ループ 254: TPR の「Say thank you.」「Say "Oh no!" sadly.」で、子どもが いわれた とおり「thank you」だけ いうと「もういちど」だった
  // （めあては めいれい ぜんぶ）→ 「Say」の あとの ことばだけ でも いえた に する（めいれい ぜんぶも いままで どおり とおる）
  if (seg.kind === "tpr") {
    const t = speakTargetOf(seg);
    const p = t ? tprSayPhrase(t) : undefined;
    return p ? [p] : undefined;
  }
  // ループ 202: phonics の「Your turn!」は「ぜんぶ よもう」（shut, shin, shot）→ えらぶ こたえに しない（repeat だけ）
  // ループ 223: 1・2年の「あなたの ばん」も おなじ（I'm fine. ／ I'm great! の どちらか）
  if (seg.focus || seg.kind !== "repeat" || !CHILD_TURN.test(`${seg.say} ${seg.subtitleEn ?? ""}`)) return undefined;
  if (!speakTargetOf(seg)) return undefined;
  const items = (seg.slide?.items ?? []).filter(isSpeakableItem).slice(0, 3).map(itemSpeech).filter((s) => LATIN.test(s));
  if (items.length < 2) return undefined;
  // ループ 202: 先生の しつもん（How are you?）を くりかえす だけで いえた に しない。ぜんぶ しつもん なら（たずねる れんしゅう）そのまま
  // ループ 203: 「Ask your friend…」「Ask me again!」の ように 子どもが たずねる 場面では しつもんも こたえに のこす（L574・L608）
  // ループ 204: 先生じしんが たずねる「I'll ask you…」「Let me ask…」は のぞく
  // ループ 205: まがった ’（I’ll）も・子どもの「Can I ask…?」「May I ask…?」は 子どもが たずねる ほう
  const asks = /(?<!\b(?:I['’]ll|I will|let me|(?<!\b(?:can|may|could)\s+)I)\s+)\bask\b/i.test(`${seg.say} ${seg.subtitleEn ?? ""}`);
  const answers = items.filter((s) => !/\?\s*$/.test(s));
  const pool = (!asks && answers.length > 0 && answers.length < items.length ? answers : items).map(withStop);
  // ループ 224: 「How are you today?」に じぶんの きもちで こたえる ばん（L122・L3）で 黒板の れい（I'm good.）だけ だと、
  // 学校で ならう「I'm fine.」や「I'm great.」で「もういちど」だった → よく ある きもちの こたえも いえた に する
  if (!asks && /\bhow are you\b/i.test(`${seg.say} ${seg.subtitleEn ?? ""}`) && answers.length > 0 && answers.every((s) => FEELING_ANSWER.test(s))) {
    return [...pool, ...FEELINGS.filter((f) => !pool.some((p) => p.toLowerCase() === f.toLowerCase()))];
  }
  return pool;
}

/**
 * ループ 254: TPR の めいれい「Say ＜ことば＞ …」の ＜ことば＞（Say thank you. → thank you・Say "Oh no!" sadly. → Oh no!・
 * Say slowly, Check... your... sources! → Check your sources!・Say Shh! with your finger. → Shh!）。
 * 「Say your name.」の ように 子どもが じぶんの ことばを 入れる ものは なし。
 */
export function tprSayPhrase(cmd: string): string | undefined {
  const c = cmd.replace(/\.\.\.|…/g, "").replace(/\s+/g, " ").trim();
  // ループ 255: 「Bow and say thank you.」「Hold hands and say, Together!」の ように うごきの あとの「and say」も おなじ（36 か所）
  const m = /^(?:[A-Za-z' ]+? and )?Say[,:]?\s+(?:(?:slowly|softly|loudly|quietly|happily|sadly)[,:]?\s+)?(?:[“"]([^”"]+)[”"]|(.+?[!.?])(?=\s|$))/i.exec(c);
  if (!m) return undefined;
  // うごき・いいかたの 指示（and bow・with a smile・in a big voice・out loud）は のぞく
  const p = (m[1] ?? m[2])
    .replace(/\s+(?:and (?:bow|smile|wave|clap|jump)|with (?:a |your )?[a-z ]+|in a [a-z ]+ voice|out loud|loud and clear)(?=[!.?]?$)/i, "")
    .trim();
  if (!LATIN.test(p) || /^(it|that|this|them|the|one|a|an|your)\b/i.test(p) || /\byour (name|own)\b/i.test(p) || /\bthen\b/i.test(p)) return undefined;
  return p;
}

/** ループ 224: 「I'm good.」の ような きもちの こたえ（1 ことば）と、子どもが よく いう きもちの こたえ */
const FEELING_ANSWER = /^I['’]m [a-z-]+[.!]?$/i;
const FEELINGS = ["I'm fine.", "I'm good.", "I'm great.", "I'm happy.", "I'm OK.", "I'm sleepy.", "I'm hungry.", "I'm tired.", "I'm sad.", "I'm excited."];

/** 子どもの ばん（Your turn・あなたの ばん） */
const CHILD_TURN = /\byour turn\b|あなたの\s*ばん/i;
/** ループ 223 B: 先生が「じぶんの 文で」と いう ことば */
const OWN_ANSWER = /\b(say yours|tell me yours|(make|use|say|give|ask|in) (it )?your own|you choose|you decide|(say it|answer|finish it) your way|make (it|one|them) up|make up (a|an|your)|change it\b|change the \w+|change one word|about yourself|real or made up|doesn't have to be true)\b|ほんとう ?(の ことで|で) なくても/i;
/** ～ の わく（I like ～.）＝ 子どもが じぶんの ことばを 入れる */
const isFrameItem = (t: string) => LATIN.test(t) && /[～〜]|＿|__/.test(t);
/** 子どもが たずねる 場面（Ask your friend…）。先生じしんの「I'll ask」「Let me ask」は のぞく（ループ 203〜205 と おなじ） */
const CHILD_ASKS = /(?<!\b(?:I['’]ll|I will|let me|(?<!\b(?:can|may|could)\s+)I)\s+)\bask\b/i;

/**
 * ループ 223: 子どもの ばん（repeat）で 黒板に ～ の わく（I like ～.）が あり、ほかの 英語が 先生の しつもん（What do you like?）・
 * わくに 入れる ことば 1つ（spider・bread）・なにも ない とき、子どもは わくに じぶんの こたえを 入れて いう。まえは マイクの めあてが
 * 先生の しつもん・字幕の「Your turn! I want...」・字幕の れいぶん（It can jump.）・ことば 1つ に なり、ほんとうの こたえ（I like dogs.・
 * I see a spider.）で「もういちど」だった（81 か所）→ きまった めあては なし（～ の ある 文と おなじ まち時間）。
 * 子どもが たずねる 場面（Then ask me, What about you?）は しつもんを めあてに のこす。
 */
function isOwnAnswerTurn(seg: ListenSegment): boolean {
  if (seg.kind !== "repeat") return false;
  // ループ 242: 台本で「じぶんの こたえ」と きめた Your turn（全 Your turn スキャンで 先生の れいでも again だった 136 か所）
  if (seg.ownAnswer) return true;
  const text = `${seg.say} ${seg.subtitleEn ?? ""}`;
  const board = seg.slide?.items ?? [];
  if (!CHILD_TURN.test(text)) return false;
  // ループ 223 B:「Make your own!」「Say yours!」「You choose!」で 黒板の 文が 1つ（えらぶ こたえ では ない）→ 子どもの 文は 黒板と ちがって よい。
  // まえは 黒板の れいぶん（An oasis is a place where water comes out.）だけが めあてで、先生の れい（A library is a place where I read.）を
  // まねしても「もういちど」だった（グレード 3〜6 で 約 75）
  if (OWN_ANSWER.test(text) && board.filter(isSpeakableItem).length < 2) return true;
  if (!board.some(isFrameItem)) return false;
  const asks = CHILD_ASKS.test(text);
  return board.filter(isSpeakableItem).every((t) => wordCount(t) <= 1 || (/\?\s*$/.test(t) && !asks));
}

const INTRO_KINDS =new Set<TeacherSegment["kind"]>(["words", "tpr", "expressions"]);
/** ループ 225: 声で 読むと こわれた 英語に なる 黒板の ことば（～s・～ing・～ で はじまる・日本語・（ ）の 説明） */
const BROKEN_TAIL = /[～〜][A-Za-z]|^\s*[～〜]|[()（）]|[ぁ-んァ-ヶ一-龯]/;
const FRAME_SLOT = /[～〜]/;
/**
 * ループ 234: 先生が いわなかった ～ の わく（I want ～.）を 読まない ワールドの 上限。
 * 声の 文が かわる（W1〜10 = 約 300 文・W11〜40 は あと 約 290 文・約 62,000 字）ので、クレジットが ある だけ 上げて いく
 * ループ 235: W11〜12（L301〜360）まで（約 48 文・約 5,300 字）。のこり W13〜40 は 約 56,000 字
 */
export const FRAME_SLOT_MAX_WORLD = 12;
export const isUnreadableItem = (item: string, world = 99): boolean => BROKEN_TAIL.test(item) || (world <= FRAME_SLOT_MAX_WORLD && FRAME_SLOT.test(item));
/** 1 つの セグメントの 前に つける listen-first の 数の 上限（授業が ながく なりすぎない ように） */
const MAX_INTRO_PER_SEGMENT = 3;
/** 表現（会話の 文）を 2 回 きく のは みじかい 文だけ（ながい 文は 場面の 中で きく） */
export const MAX_INTRO_EXPR_WORDS = 6;
/** 表現の listen-first を する ワールド（BRIEF: W1〜6 で いちばん しっかり） */
export const LISTEN_EXPR_MAX_WORLD = 6;
const wordCount = (s: string) => (s.match(/[A-Za-z][A-Za-z'’-]*/g) ?? []).length;

/**
 * 台本（または 自動の 授業）を listen-first に ならべかえる。
 * もとの セグメントは そのままの じゅんばんで のこる（その 前に「2 回 きく → まねする」が 入る）。
 */
export function applyListenFirst(segs: TeacherSegment[], lesson: TimelineLesson, opts: { enOnly?: boolean } = {}): ListenSegment[] {
  const items = lessonItemMap(lesson);
  const introduced = new Set<string>();
  const out: ListenSegment[] = [];
  for (const seg of segs) {
    const slideItems = seg.slide?.items ?? [];
    let added = 0;
    if (INTRO_KINDS.has(seg.kind)) {
      for (const it of slideItems) {
        const k = normKey(it);
        if (!isSpeakableItem(it) || introduced.has(k) || added >= MAX_INTRO_PER_SEGMENT) continue;
        const info = items.get(k);
        // tpr の セグメントでは TPR の めいれい、ことばの セグメントでは ことば（表現は 会話の 文も）
        if (seg.kind === "tpr" && info && info.type !== "tpr") continue;
        // 表現は W1〜6 で みじかい 文だけ（W7〜 は 場面と「いってみよう」で きく。授業が ながく なりすぎない ように）
        if (seg.kind === "expressions" && (lesson.world > LISTEN_EXPR_MAX_WORLD || wordCount(it) > MAX_INTRO_EXPR_WORDS)) continue;
        if (seg.kind === "tpr" && lesson.world > LISTEN_EXPR_MAX_WORLD && wordCount(it) > MAX_INTRO_EXPR_WORDS) continue;
        introduced.add(k);
        out.push(listenSegment(seg, { en: it, ja: info?.ja ?? "", emoji: info?.emoji }, lesson.world, !!opts.enOnly));
        added++;
      }
    }
    let next: ListenSegment = seg;
    // ことば・表現の 説明は 子どもが もう まねした あと なので、まち時間は いらない（TPR は うごく 時間を のこす）
    if (added > 0 && seg.kind !== "tpr" && slideItems.every((it) => introduced.has(normKey(it)) || !isSpeakableItem(it))) next = { ...next, pauseMs: 0 };
    // 黒板に 出る 英語は かならず 声で きこえる
    const missing = unspokenItems(next);
    if (missing.length > 0) {
      if (seg.kind === "greet") {
        next = { ...next, slide: { ...next.slide!, items: slideItems.filter((it) => !missing.includes(it)) } };
      } else {
        // ループ 225: ～ が ことばに くっついた わく（I like ～s.・It's used for ～ing.）・～ で はじまる わく（～, please.）・
        // 日本語や（ ）の 説明が ある もの（かず 6〜10・(つき)・(of a clock)）は 読まない。まえは「I like s.」「It's used for ing.」
        // 「, please.」「Let's count. 6 10.」「We have in ( ).」と こわれた 英語を 読んで いた
        // ループ 234: ～ が ある わくは ぜんぶ 読まない（「I want.」「What would you do if?, If I found, I would.」と こわれて いた）
        const extra = missing.filter((it) => !isUnreadableItem(it, lesson.world)).map((it) => withStop(itemSpeech(it))).filter((s) => LATIN.test(s)).join(" ");
        if (extra) next = { ...next, lang: next.lang === "ja" ? "mix" : next.lang, say: `${next.say.trim()} ${extra}` };
      }
    }
    out.push(next);
  }
  return out;
}
