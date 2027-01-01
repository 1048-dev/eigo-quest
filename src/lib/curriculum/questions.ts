/**
 * 問題ファクトリ。学習項目から問題を決定的（seed付き）に生成する。
 * サーバーは同じ seed で問題を再生成して採点するため、クライアントに正解を渡さずに済む。
 */
import type { AssessmentDef, LearningItemDef, LessonDef, MemoryState, Skill } from "@/lib/domain/types";
import { pickArenaItems, type ArenaMode } from "@/lib/domain/arena";
import { conversationMaxTurns, pickConversationPartner } from "@/lib/conversation/engine";
import { teacherVideoUrl } from "@/lib/teacherVideo/manifest";
import { getLesson, itemsInRange, itemsOfLesson } from "./index";
import { shuffle } from "./shuffle";
import { canPicture, isPictureEmoji } from "./emoji";
import { MeaningSet, emojiKey } from "./choiceMeaning";
import { pictureClash } from "./pictureClash";
import { soundWords } from "@/lib/speech/speechMatch";
import { FIRST_LAZY_PHONICS_WORLD, LAST_PHONICS_WORLD, assertPhonicsLoaded, worldPhonics, type WorldPhonicsQuestion } from "./phonicsWorlds";
import { focusExampleWord, spokenPhonicsWord } from "./phonicsButtons";
import { VOWEL_TEAMS, VOWEL_TEAM_INTRO, possibleSounds, shortVowelOf, teamSound } from "./vowelTeams";
import { R_MOUTH, R_VOWELS, R_VOWEL_INTRO, findRSpellings, rSound, shortVowelOfR } from "./rControlled";
import { CG_CHOICES, CG_KANA, CG_LETTER, W10_INTRO as W10_INTRO_MAP, W10_TEAMS, Y_TEAM, cgSounds, w10TeamSound, ySound } from "./w10Phonics";
import { ED_KANA, ED_LABEL, ER_MORE_WORDS, SIGHT_TIP, W11_INTRO as W11_INTRO_MAP, W11_SIGHT_WORDS, edSound } from "./w11Phonics";
import { W12_INTRO as W12_INTRO_MAP, W12_SIGHT_TIP, W12_SIGHT_WORDS, W12_START, W12_SYLLABLE_START, syllablesOf } from "./w12Phonics";
import { gradeBand, LISTEN_BAND_LAST_LESSON, type GradeBand } from "./stages";
import { kanjiAllLearned, promptOkForKana } from "@/lib/kana/gradeKanji";
import { questionDemands } from "./questionDemands";
import { buildPassage, type PassageStep } from "./passage";
import { BOSS_SHOW_EVERY, FIND_MAX, FIND_MIN, lessonVariety, type CardGame, type QuizShow, type TprGame } from "./variety";

export type QuestionType =
  | "listen_choose" // 音声を聞いて絵を選ぶ（リスニング）
  | "tpr_reflex" // 命令を聞いて動作を選ぶ（反射神経・制限時間あり）
  | "meaning_choose" // 英語 → 日本語の意味（語彙）
  | "expression_choose" // 学校テスト形式: 日本語に合う英文を選ぶ
  | "phonics_sound" // 単語を聞いて、最初の音/含まれる綴りを選ぶ（フォニックス）
  | "spell" // 絵と日本語を見て英語を書く（筆記・AI採点）
  | "speak"; // 発音判定

export interface Choice {
  id: string;
  label: string;
  sub?: string;
  /**
   * run19 P1: この 選択肢の 🔊（タップで 読み上げる 英語）。1・2年（L1〜400）の 英語の 文字の 選択肢・3・4年の 文の 選択肢には かならず つける
   * （字が よめなくても 音を きいて えらべる）。ラベルと おなじ 英語なので 正解は もれない
   */
  audio?: string;
}

export interface Question {
  id: string;
  itemId: string;
  type: QuestionType;
  skill: Skill;
  promptJa: string;
  audioText?: string;
  playbackRate?: number;
  display?: string; // 画面に出す英語・絵文字など
  choices?: Choice[];
  answer: string; // 正解（choice.id もしくは期待するスペル）
  explanationJa: string; // 間違えたときの救済解説
  timeLimitMs?: number;
  /** 改善ループ 30: 声が こたえを そのまま いう 問題（5・6年）。じどうでは ならさず「🔊 ヒント」を おした ときと、こたえた あとに ならす */
  hintAudio?: true;
}

/**
 * クライアントに渡す形。正解・解説・itemId（スラッグに単語が含まれる）を伏せ、
 * 音声ファイルは itemId のハッシュ（audioKey）で引く。選択肢IDも a/b/c/d の不透明な記号。
 */
export type PublicQuestion = Omit<Question, "answer" | "explanationJa" | "itemId"> & { audioKey: string };
// run20: hashSeed・audioKeyOf・toPublic は ./publicQuestion.ts（レッスン画面の JS を 小さく する ため）
import { audioKeyOf, hashSeed, toPublic } from "./publicQuestion";
import { nestQuotesQ } from "./nestQuotes";
export { audioKeyOf, hashSeed, toPublic };

// ---------------------------------------------------------------------------
// seed 付き乱数（mulberry32）
// ---------------------------------------------------------------------------
export function seededRng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}


/** ダイグラフ（2文字で1つの音。ワールド3） */
export const DIGRAPHS = ["sh", "ch", "th", "wh", "ck", "ng", "nk"] as const;
/** ことばの はじめに来るダイグラフ */
const START_DIGRAPHS = ["sh", "ch", "th", "wh"];

/**
 * その回のフォーカスがダイグラフなら、ダイグラフで問う（ship の最初の音を「s」にしない）。
 * - sh / ch / th / wh で始まる → 「さいしょの おとは どれ？」（選択肢はダイグラフ4つ）
 * - 途中・おわりにある（fish, duck, ring）→ 「どの つづりが はいってる？」
 * フォーカスが1文字の回（ワールド1の duck など）は、今までどおり最初の文字で問う。
 */
export function digraphQuestion(item: LearningItemDef, rng: () => number): Pick<Question, "promptJa" | "choices" | "answer" | "explanationJa"> | null {
  const focus = getLesson(item.lessonNo)?.phonics.focus ?? [];
  const w = item.text.toLowerCase();
  const start = START_DIGRAPHS.find((d) => w.startsWith(d));
  // sh / ch / th / wh で始まる語は、どの回でもダイグラフで問う（chipmunk の最初の音を「c」にしない）
  if (!start && !focus.some((f) => (DIGRAPHS as readonly string[]).includes(f))) return null;
  if (start) {
    return { promptJa: "さいしょの おとは どれ？", choices: shuffle(START_DIGRAPHS, rng).map((d) => ({ id: d, label: d })), answer: start,
      explanationJa: `${item.text} は「${start}」の おとで はじまるよ。2もじで 1つの おと！` };
  }
  const inside = DIGRAPHS.find((d) => w.includes(d));
  if (!inside) return null;
  const others = shuffle(DIGRAPHS.filter((d) => !w.includes(d)), rng).slice(0, 3);
  return { promptJa: "どの つづりが はいってる？", choices: shuffle([inside, ...others], rng).map((d) => ({ id: d, label: d })), answer: inside,
    explanationJa: `${item.text} には「${inside}」が はいってるよ。2もじで 1つの おと！` };
}

/** 語頭ブレンド（ワールド4）。2つの子音を つなげて読む */
export const BLENDS = ["st", "sp", "sn", "sm", "sk", "sw", "bl", "cl", "fl", "gl", "pl", "sl", "br", "cr", "dr", "fr", "gr", "tr", "tw"] as const;
/** 3つの子音のブレンド */
export const THREE_BLENDS = ["str", "spr", "scr", "spl"] as const;

/**
 * その回のフォーカスに語頭ブレンドがあり、語がブレンドで始まるなら「さいしょの 2つ（3つ）の おと」で問う
 * （stop の答えを「s」だけにしない）。まちがいの選択肢は、同じ1文字目（cl ↔ cr）や
 * 同じ2文字目（cl ↔ bl）のブレンドを優先する＝聞きくらべの練習になる。
 */
export function blendQuestion(item: LearningItemDef, rng: () => number): Pick<Question, "promptJa" | "choices" | "answer" | "explanationJa"> | null {
  const focus = getLesson(item.lessonNo)?.phonics.focus ?? [];
  const all: readonly string[] = [...THREE_BLENDS, ...BLENDS];
  if (!focus.some((f) => all.includes(f))) return null;
  const w = item.text.toLowerCase();
  const start = all.find((b) => w.startsWith(b));
  if (!start) return null;
  const pool = (start.length === 3 ? THREE_BLENDS : BLENDS).filter((b) => b !== start && !w.startsWith(b)) as string[];
  const sameFirst = shuffle(pool.filter((b) => b[0] === start[0]), rng);
  const sameSecond = shuffle(pool.filter((b) => b[0] !== start[0] && b[1] === start[1]), rng);
  const rest = shuffle(pool.filter((b) => !sameFirst.includes(b) && !sameSecond.includes(b)), rng);
  // 同じ1文字目だけだと s- ブレンドばかりになるので、1つは2文字目が同じものを入れる
  const near = [...sameFirst.slice(0, 2), ...sameSecond.slice(0, 1)];
  const others = [...near, ...sameFirst.slice(2), ...sameSecond.slice(1), ...rest].slice(0, 3);
  const n = start.length === 3 ? "3つ" : "2つ";
  return { promptJa: `さいしょの ${n}の おとは どれ？`, choices: shuffle([start, ...others], rng).map((b) => ({ id: b, label: b })), answer: start,
    explanationJa: `${item.text} は「${start}」ではじまるよ。${start.split("").join(" と ")} を くっつけて よもう！` };
}

/** 語末ブレンド（ワールド5）。focus では "-st" のように 先頭に ハイフンを つけて「ことばの おわり」を あらわす */
export const FINAL_BLENDS = ["st", "nd", "mp", "nt", "lk", "ft", "sk", "lp"] as const;
/** 語尾（ワールド5）: 複数形の -s と -ing */
export const SUFFIXES = ["ing", "s"] as const;

/**
 * その回のフォーカスに語末（"-st" "-s" "-ing" など）があり、語が それで おわるなら「おわりの おと」で問う
 * （nest の答えを 最初の「n」にしない）。
 * - 語末ブレンド → 「おわりの 2つの おとは どれ？」（まちがいの選択肢は nd ↔ nt のような 1文字目が同じもの、
 *   st ↔ nt のような 2文字目が同じものを優先＝聞きくらべ）
 * - -s / -ing → 「おわりに ついている のは どれ？」
 */
/**
 * おわりの「s」の せつめい。class・tennis の s は ことばの いちぶ、ワールド13（L361〜）の うごきの s は
 * he・she の s（「ふたつ いじょう」では ない）、has は have の かたち。
 */
export function endingSWhy(text: string, lessonNo: number): string {
  const w = text.toLowerCase();
  if (/(ss|is|us)$/.test(w)) return `${text} は おわりが「s」。この s は ことばの いちぶ だよ。`;
  if (w === "has") return "has は have の かたち。he・she や ほかの ひと ひとりの ときに つかうよ。";
  if (lessonNo >= 361) return `${text} の おわりの「s」は、he・she・it や、ひとり（1ぴき）の ことを いう ときに うごきに つけるよ。`;
  return `${text} は おわりに「s」。ふたつ いじょうの ときに つけるよ。`;
}

export function endingQuestion(item: LearningItemDef, rng: () => number): Pick<Question, "promptJa" | "choices" | "answer" | "explanationJa"> | null {
  // ワールド10 の "-y" "-le" は w10Question で 問う（語末ブレンドの 選択肢に しない）
  const known: readonly string[] = [...SUFFIXES, ...FINAL_BLENDS];
  const endings = (getLesson(item.lessonNo)?.phonics.focus ?? []).filter((f) => f.startsWith("-")).map((f) => f.slice(1).toLowerCase()).filter((e) => known.includes(e));
  if (endings.length === 0) return null;
  const w = item.text.toLowerCase();
  const end = endings.filter((e) => w.endsWith(e)).sort((a, b) => b.length - a.length)[0];
  if (!end) return null;
  const all: readonly string[] = [...SUFFIXES, ...FINAL_BLENDS];
  const pool = all.filter((e) => e !== end && !w.endsWith(e));
  if ((SUFFIXES as readonly string[]).includes(end)) {
    const others = [...pool.filter((e) => (SUFFIXES as readonly string[]).includes(e)), ...shuffle(pool.filter((e) => !(SUFFIXES as readonly string[]).includes(e)), rng)].slice(0, 3);
    return { promptJa: "おわりに ついている のは どれ？", choices: shuffle([end, ...others], rng).map((e) => ({ id: e, label: e })), answer: end,
      explanationJa: end === "s"
        ? endingSWhy(item.text, item.lessonNo)
        : `${item.text} は おわりに「ing」。「〜している」の いみに なるよ。` };
  }
  const blends = pool.filter((e) => (FINAL_BLENDS as readonly string[]).includes(e));
  const sameFirst = shuffle(blends.filter((b) => b[0] === end[0]), rng);
  const sameSecond = shuffle(blends.filter((b) => b[0] !== end[0] && b[1] === end[1]), rng);
  const rest = shuffle(blends.filter((b) => !sameFirst.includes(b) && !sameSecond.includes(b)), rng);
  const others = [...sameFirst.slice(0, 1), ...sameSecond.slice(0, 1), ...sameFirst.slice(1), ...sameSecond.slice(1), ...rest].slice(0, 3);
  return { promptJa: "おわりの 2つの おとは どれ？", choices: shuffle([end, ...others], rng).map((e) => ({ id: e, label: e })), answer: end,
    explanationJa: `${item.text} は「${end}」で おわるよ。${end.split("").join(" と ")} を くっつけて よもう！` };
}

/** マジック e（ワールド6）。focus では "a_e" のように書く（_ に子音が1つ入る） */
export const MAGIC_E = ["a_e", "i_e", "o_e", "u_e", "e_e"] as const;
const SHORT_VOWELS = ["a", "i", "o", "u", "e"] as const;
/** 改善ループ 30: 画面の 書きかた。フォニックスの ステップの ボタン（focusLabel）と おなじ「a…e」（id は a_e の まま） */
const magicLabel = (x: string) => x.replace("_", "…");
/** 長い母音＝アルファベットの なまえの よみ */
const LETTER_NAME: Record<string, string> = { a: "エイ", i: "アイ", o: "オウ", u: "ユー", e: "イー" };

/**
 * マジック e の 解説の「〜で よむよ」。u_e は アメリカ英語で ことばに よって「ユー」（cute・cube・use）か「ウー」（rule・June・tune・flute）。
 * ウーの ときに「なまえの ユー」と いわない（FINAL 3 W6 A+B）。
 */
export function magicEReading(word: string, v: string): string {
  if (v !== "u") return `${v} を なまえの「${LETTER_NAME[v]}」で よむよ。`;
  const m = word.toLowerCase().match(/([a-z]?)u[b-df-hj-np-tv-z]es?$/);
  const before = m?.[1] ?? "";
  // c・m・f・h・b・p・k・v の あと と、u で はじまる ことば（use）は「ユー」。r・l・j・t・d・n・s などの あとは「ウー」
  return before === "" || "cmfhbpkv".includes(before) ? "u を なまえの「ユー」で よむよ。" : "u を ながい「ウー」で よむよ。";
}

/**
 * その回のフォーカスにマジック e（"a_e" など）があれば、母音の おとで問う（cake の答えを 最初の「c」にしない）。
 * - cake / cakes / cupcake（おわりが 母音＋子音1つ＋e）→ 正解は a_e
 * - cap（短母音1つ。くらべの回）→ 正解は a
 * まちがいの選択肢には かならず 同じ母音の ペア（a ↔ a_e）を入れる＝みじかい おと と ながい おとの 聞きくらべ。
 */
export function magicEQuestion(item: LearningItemDef, rng: () => number): Pick<Question, "promptJa" | "choices" | "answer" | "explanationJa"> | null {
  const focus = getLesson(item.lessonNo)?.phonics.focus ?? [];
  if (!focus.some((f) => (MAGIC_E as readonly string[]).includes(f))) return null;
  const w = item.text.toLowerCase();
  const magic = w.match(/([aeiou])[b-df-hj-np-tv-z]es?$/);
  const short = w.match(/^[^aeiou]*([aeiou])[^aeiou]+$/);
  const v = magic?.[1] ?? short?.[1];
  if (!v) return null;
  const answer = magic ? `${v}_e` : v;
  const pair = magic ? v : `${v}_e`;
  const all: string[] = [...MAGIC_E, ...SHORT_VOWELS];
  const rest = all.filter((x) => x !== answer && x !== pair);
  // その回の フォーカスに ある おとを 先に（ふりかえり回は a_e / i_e / o_e の 聞きわけに なる）
  const others = [...shuffle(rest.filter((x) => focus.includes(x)), rng), ...shuffle(rest.filter((x) => !focus.includes(x)), rng)].slice(0, 2);
  // こたえは a_e の ような つづりも ある ので「a i u e o の どれ」とは きかない（FINAL 3 W6 A+B）
  return { promptJa: "きこえた ことばの まんなかの おとは どれ？", choices: shuffle([answer, pair, ...others], rng).map((x) => ({ id: x, label: magicLabel(x) })), answer,
    explanationJa: magic
      ? `${item.text} は「${magicLabel(answer)}」。おわりの e は よまないで、${magicEReading(w, v)}`
      : `${item.text} は みじかい「${v}」の おと。おわりに e が ないね。` };
}

/** 母音チーム（ワールド7〜8）。おとの表は ./vowelTeams.ts（oo・ow は ことばで おとが かわる） */
export { VOWEL_TEAM_GROUPS, VOWEL_TEAMS } from "./vowelTeams";

/** 改善ループ 127: 母音チーム・r の つく母音・aw au ew の 問題の 見出し。まえは「きこえた ぼいんの おとは どれ？」（「ぼいん」は 1・2年には わからない） */
export const VOWEL_SOUND_PROMPT = "きこえた おとの もじは どれ？";

/**
 * その回のフォーカスに母音チーム（"ai" "oo" "igh" など）があれば、母音の おとで問う（rain の答えを 最初の「r」にしない）。
 * 音声だけの問題なので、おなじ おとに なりうる つづり（ai ↔ ay、ee ↔ ea、oa ↔ ow、ou ↔ ow、oi ↔ oy、igh ↔ ie）は
 * いっしょに 選択肢に 出さない（聞きわけられない）。ことばの 中に きこえる おとの つづりも 出さない（playground の ay など）。
 * 選択肢 = 正解 ＋ みじかい母音（rain ↔ a、night ↔ i）＋ ほかの おとの つづり 2つ（その回の フォーカスを 先に。まだ ならっていない つづりは 出さない）。
 * ことばに 入っている チームが 2つ あるとき（railway、moonlight）は フォーカスの 順で 先の もの。
 */
export function vowelTeamQuestion(item: LearningItemDef, rng: () => number): Pick<Question, "promptJa" | "choices" | "answer" | "explanationJa"> | null {
  const focus = getLesson(item.lessonNo)?.phonics.focus ?? [];
  const teams = focus.filter((f) => VOWEL_TEAMS.includes(f));
  if (teams.length === 0) return null;
  const w = item.text.toLowerCase();
  const answer = teams.find((f) => w.includes(f));
  if (!answer) return null;
  const ja = teamSound(answer, w);
  const short = shortVowelOf(answer);
  // 正解の つづりが なりうる おと（ow なら オウ と アウ → oa も ou も 出さない）と、ことばの 中で きこえる おとは 出さない
  const blocked = new Set<string>([ja, ...possibleSounds(answer), ...VOWEL_TEAMS.filter((x) => w.includes(x)).map((x) => teamSound(x, w))]);
  const learned = VOWEL_TEAMS.filter((x) => x !== answer && (VOWEL_TEAM_INTRO[x] <= item.lessonNo || focus.includes(x)));
  const ordered = [...shuffle(learned.filter((x) => focus.includes(x)), rng), ...shuffle(learned.filter((x) => !focus.includes(x)), rng)];
  const others: string[] = [];
  for (const x of ordered) {
    if (others.length === 2) break;
    const s = possibleSounds(x);
    if (s.some((v) => blocked.has(v))) continue;
    others.push(x);
    s.forEach((v) => blocked.add(v));
  }
  // おとの グループが たりない とき（seaweed＋ai など）は、のこりの みじかい母音で うめる
  const fill = shuffle(["a", "e", "i", "o", "u"].filter((x) => x !== short && !others.some((o) => shortVowelOf(o) === x)), rng);
  const choices = [answer, short, ...others, ...fill].slice(0, 4);
  return { promptJa: VOWEL_SOUND_PROMPT, choices: shuffle(choices, rng).map((x) => ({ id: x, label: x })), answer,
    explanationJa: `${item.text} は「${answer}」。${answer.length}つの もじで「${ja}」の おとに なるよ（みじかい ${short} とは ちがう おと）。` };
}

/** r の つく母音（ワールド9）。おとの表は ./rControlled.ts（er / ir / ur は おなじ おと） */
export { R_VOWEL_GROUPS, R_VOWELS } from "./rControlled";

/**
 * その回のフォーカスに r の つく母音（"ar" "er" "air" など）があれば、母音の おとで問う（car の答えを 最初の「c」に、
 * shark の答えを「sh」に しない）。
 * 音声だけの問題なので、おなじ おとの つづり（er ↔ ir ↔ ur）は いっしょに 選択肢に 出さない。
 * ことばの 中に ある ほかの r の つく母音（airport の or、farmer の er）の おとも 出さない。
 * 選択肢 = 正解 ＋ みじかい母音（car ↔ a、bird ↔ i）＋ ほかの おとの つづり 2つ（その回の フォーカスを 先に。
 * まだ ならっていない つづりは 出さない。たりない ときは のこりの みじかい母音で うめる）。
 * ことばに 2つ あるとき（farmer、airport）は フォーカスの 順で 先の もの。
 */
export function rControlledQuestion(item: LearningItemDef, rng: () => number): Pick<Question, "promptJa" | "choices" | "answer" | "explanationJa"> | null {
  const focus = (getLesson(item.lessonNo)?.phonics.focus ?? []).filter((f) => R_VOWELS.includes(f));
  if (focus.length === 0) return null;
  const found = findRSpellings(item.text);
  const answer = focus.find((f) => found.includes(f));
  if (!answer) return null;
  const ja = rSound(answer);
  const short = shortVowelOfR(answer);
  const blocked = new Set<string>([ja, ...found.map(rSound)]);
  const lessonFocus = getLesson(item.lessonNo)?.phonics.focus ?? [];
  const learned = R_VOWELS.filter((x) => x !== answer && (R_VOWEL_INTRO[x] <= item.lessonNo || lessonFocus.includes(x)));
  const ordered = [...shuffle(learned.filter((x) => lessonFocus.includes(x)), rng), ...shuffle(learned.filter((x) => !lessonFocus.includes(x)), rng)];
  const others: string[] = [];
  for (const x of ordered) {
    if (others.length === 2) break;
    if (blocked.has(rSound(x))) continue;
    others.push(x);
    blocked.add(rSound(x));
  }
  const fill = shuffle(["a", "e", "i", "o", "u"].filter((x) => x !== short), rng);
  const choices = [answer, short, ...others, ...fill].slice(0, 4);
  return { promptJa: VOWEL_SOUND_PROMPT, choices: shuffle(choices, rng).map((x) => ({ id: x, label: x })), answer,
    explanationJa: `${item.text} は「${answer}」。r が つくと ${R_MOUTH[ja]}「${ja}」の おとに なるよ（みじかい ${short} とは ちがう おと）。` };
}

/** ワールド10（soft c・soft g・-y・-le・aw au ew）。おとの表は ./w10Phonics.ts */
export { W10_FOCUS, W10_INTRO } from "./w10Phonics";

/**
 * その回のフォーカスに ワールド10 の つづりが あれば（W10_INTRO より あとの 回だけ）、フォーカスの 順に ことばに あうもので 問う。
 * - "c" / "g": 「この ことばの c は どの おと？」（s / k / ch / sh、g は j / g / ch / d）。ことばを 画面に 出す（あとの もじで きまる ため）。
 *   ことばの 中で c（g）の おとが まざる とき（bicycle）は 問わない。
 * - "-y": 「おわりの y は どの つづりと おなじ おと？」（happy → ee、fly → igh ＋ ほかの ながい おと 2つ）
 * - "-le": 「おわりに きこえる おとは どれ？」（-le ＋ -y / -er / -ing）
 * - "aw" "au" "ew": 「きこえた ぼいんの おとは どれ？」（正解 ＋ みじかい母音 ＋ ちがう おとの つづり。aw と au は いっしょに 出さない）
 * 語末（endingQuestion）より 先に よぶ（"-y" "-le" を 語末ブレンドとして 問わない）。
 */
export function w10Question(item: LearningItemDef, rng: () => number): Pick<Question, "promptJa" | "choices" | "answer" | "explanationJa" | "display"> | null {
  const focus = (getLesson(item.lessonNo)?.phonics.focus ?? []).filter((f) => W10_INTRO_MAP[f] !== undefined && W10_INTRO_MAP[f] <= item.lessonNo);
  const w = item.text.toLowerCase();
  const pick = (xs: readonly string[]) => shuffle(xs, rng).map((x) => ({ id: x, label: x }));
  for (const f of focus) {
    if (f === "c" || f === "g") {
      const s = cgSounds(f, w);
      if (s.length === 0 || s.some((x) => x !== s[0])) continue;
      const answer = CG_LETTER[f][s[0]];
      const kana = CG_KANA[f][s[0]];
      const why = s[0] === "soft"
        ? (f === "g" ? "g の あとに e・i・y が くると「ジ」に なる ことが おおいよ（get・give・girl は「グ」）。" : `${f} の あとに e・i・y が くると「${kana}」に なるよ。`)
        : f === "g" && /g[eiy]/.test(w)
          ? `${item.text} は とくべつ。g の あとに e・i・y が あっても「${kana}」の まま だよ。`
          : `${f} の あとが e・i・y では ない ときは「${kana}」だよ。`;
      return { promptJa: `この ことばの ${f} は どの おと？`, display: item.text, choices: pick(CG_CHOICES[f]), answer,
        explanationJa: `${item.text} の ${f} は「${kana}」（${answer} と おなじ おと）。${why}` };
    }
    if (f === "-y") {
      const ys = ySound(w);
      if (!ys) continue;
      const answer = Y_TEAM[ys];
      const other = Y_TEAM[ys === "イー" ? "アイ" : "イー"];
      const fill = shuffle(["ai", "oa", "oo", "oi"], rng).slice(0, 2);
      return { promptJa: "おわりの y は どの つづりと おなじ おと？", display: item.text, choices: pick([answer, other, ...fill]), answer,
        explanationJa: ys === "イー"
          ? `${item.text} の おわりの y は「イー」（ee と おなじ おと）。2つ いじょうの まとまりの ことばの おわりの y は「イー」が おおいよ。`
          : `${item.text} の おわりの y は「アイ」（igh と おなじ おと）。ほかに a・e・i・o・u の ない みじかい ことばの y は「アイ」だよ。` };
    }
    if (f === "-le") {
      if (!w.endsWith("le")) continue;
      return { promptJa: "おわりに きこえる おとは どれ？", choices: pick(["-le", "-y", "-er", "-ing"]), answer: "-le",
        explanationJa: `${item.text} は おわりが「-le」。さいごの e は よまないで、かるく「ル」と よむよ。` };
    }
    if ((W10_TEAMS as readonly string[]).includes(f)) {
      if (!w.includes(f)) continue;
      const ja = w10TeamSound(f);
      const short = f[0];
      // aw と au は おなじ おと。ew の ときは aw（au）を、aw / au の ときは ew を（ならっていれば）くらべに 入れる
      const pair = (ja === "オー" ? ["ew"] : ["aw", "au"]).filter((x) => W10_INTRO_MAP[x] <= item.lessonNo || focus.includes(x));
      const contrast = shuffle(pair, rng).slice(0, 1);
      const fill = shuffle(["ai", "ee", "igh", "oi", "ou"].filter((x) => !w.includes(x)), rng);
      const choices = [f, short, ...contrast, ...fill].slice(0, 4);
      return { promptJa: VOWEL_SOUND_PROMPT, choices: pick(choices), answer: f,
        explanationJa: ja === "オー"
          ? `${item.text} は「${f}」。2つの もじで「オー」の おとに なるよ（aw と au は おなじ おと。みじかい a とは ちがう）。`
          : `${item.text} は「ew」。2つの もじで「ウー」の おとに なるよ（moon の oo と おなじ おと）。` };
    }
  }
  return null;
}

/** 改善ループ 29: 音だけの「きこえた ことばは どれ？」に いっしょに 出せない、おなじ おとの ことば（L322） */
const sameSound = (a: string, b: string) => /^(would wood|wood would)$/.test(`${a} ${b}`);

/** ワールド11（-ed・-er・-est・サイトワード）。おとの表は ./w11Phonics.ts */
export { W11_FOCUS, W11_INTRO } from "./w11Phonics";

/**
 * その回のフォーカスに ワールド11 の つづりが あれば（W11_INTRO より あとの 回だけ）、フォーカスの 順に ことばに あうもので 問う。
 * - "-ed": 「この ことばの おわりの -ed は どの おと？」（ト / ド / イド）。まえの もじで きまるので ことばを 画面に 出す。
 * - "-er" / "-est": 「おわりに きこえる おとは どれ？」（-er / -est / -ed / -ing）
 * - サイトワード: 「きこえた ことばは どれ？」（その回の ことば・ならった サイトワードから にている つづりを 選択肢に）。
 *   サイトワードの 回（rule "sight-words"）は、その回の ことば（saw, wood など）も おなじ 形で 問う。
 * 語末（endingQuestion）より 先に よぶ。
 */
export function w11Question(item: LearningItemDef, rng: () => number): Pick<Question, "promptJa" | "choices" | "answer" | "explanationJa" | "display"> | null {
  const lesson = getLesson(item.lessonNo);
  const focus = (lesson?.phonics.focus ?? []).filter((f) => W11_INTRO_MAP[f] !== undefined && W11_INTRO_MAP[f] <= item.lessonNo);
  if (!lesson || focus.length === 0) return null;
  const w = item.text.toLowerCase();
  const pick = (xs: readonly string[]) => shuffle(xs, rng).map((x) => ({ id: x, label: x }));
  for (const f of focus) {
    if (f === "-ed") {
      const s = edSound(w);
      if (!s) continue;
      const why = s === "id" ? "t や d の あとの -ed は「イド」と よむよ。"
        : s === "t" ? "p・k・s・sh・ch のような いきだけの おとの あとの -ed は ちいさく「ト」と よむよ。"
        : "こえの でる おと（n・l・y など）の あとの -ed は「ド」と よむよ。";
      return { promptJa: "この ことばの おわりの -ed は どの おと？", display: item.text,
        choices: shuffle(["t", "d", "id"] as const, rng).map((x) => ({ id: x, label: ED_LABEL[x] })), answer: s,
        explanationJa: `${item.text} の -ed は「${ED_KANA[s]}」。${why}` };
    }
    if (f === "-er" || f === "-est") {
      const end = f.slice(1);
      if (!w.endsWith(end)) continue;
      const mean = f === "-est" ? "「いちばん」の いみ" : ER_MORE_WORDS.has(w) ? "「もっと」の いみ" : "「～する ひと」の いみ";
      return { promptJa: "おわりに きこえる おとは どれ？", choices: pick(["-er", "-est", "-ed", "-ing"]), answer: f,
        explanationJa: `${item.text} は おわりが「${f}」。${f} が つくと ${mean}に なるよ。` };
    }
    // サイトワード: その ことばか、サイトワードの 回の ことば
    if (w !== f && lesson.phonics.rule !== "sight-words") continue;
    const ending = (x: string) => focus.some((e) => e.startsWith("-") && x.endsWith(e.slice(1)));
    const fromLesson = lesson.phonics.words.map((x) => x.toLowerCase()).filter((x) => x !== w && !ending(x) && !sameSound(x, w));
    const learned = W11_SIGHT_WORDS.filter((x) => W11_INTRO_MAP[x] <= item.lessonNo && x !== w && !fromLesson.includes(x) && !sameSound(x, w));
    const others = [...shuffle(fromLesson, rng), ...shuffle(learned, rng)].slice(0, 3);
    return { promptJa: "きこえた ことばは どれ？", choices: pick([w, ...others]), answer: w,
      explanationJa: `${SIGHT_TIP[w] ?? `${item.text} は サイトワード。`}🔊で なんども きいて、まねして いってみよう。` };
  }
  return null;
}

/** ワールド12（サイトワード 総復習・5W1H・多音節語）。おとの表は ./w12Phonics.ts */
export { W12_INTRO, W12_SIGHT_WORDS } from "./w12Phonics";

/**
 * ワールド12 の 回（L331〜）で、フォーカスに サイトワード か 多音節語（"bas-ket-ball"）が あれば 問う。
 * - サイトワード: 「きこえた ことばは どれ？」（w11Question と おなじ 形。選択肢は その回の ことば → ならった サイトワード
 *   〈ワールド11 ＋ ワールド12〉の じゅん。-ed / -er / -est の ことばや 多音節語は 入れない）。
 *   サイトワードの 回（rule "sight-words"）は その回の ことば（where, then など）も おなじ 形で 問う。ふりかえり回は その ことば だけ。
 * - 多音節語（L336〜）: 「この ことばは いくつに わけて よむ？」（てを たたく かず。ことばを 画面に 出す。選択肢は 1〜5 の ちかい かず 4つ）
 * あてはまらなければ null（音読の 回の a_e・ai・-ed などは それぞれの ワールドの 問題で 問う）。
 * blendQuestion の つぎ・ワールド10 の まえに よぶ（what / when / where / why の wh を ダイグラフで 問わない）。
 */
export function w12Question(item: LearningItemDef, rng: () => number): Pick<Question, "promptJa" | "choices" | "answer" | "explanationJa" | "display"> | null {
  if (item.lessonNo < W12_START) return null;
  const lesson = getLesson(item.lessonNo);
  if (!lesson) return null;
  const w = item.text.toLowerCase();
  const pick = (xs: readonly string[]) => shuffle(xs, rng).map((x) => ({ id: x, label: x }));
  const introOf = (x: string) => W11_INTRO_MAP[x] ?? W12_INTRO_MAP[x];
  const allSight = [...W11_SIGHT_WORDS, ...W12_SIGHT_WORDS];
  const sightFocus = lesson.phonics.focus.filter((f) => allSight.includes(f) && introOf(f) <= item.lessonNo);

  const syl = item.lessonNo >= W12_SYLLABLE_START ? syllablesOf(w, lesson.phonics.focus) : null;
  if (syl) {
    const n = syl.length;
    const near = [1, 2, 3, 4, 5].filter((k) => k !== n).sort((a, b) => Math.abs(a - n) - Math.abs(b - n) || a - b).slice(0, 3);
    return { promptJa: "この ことばは いくつに わけて よむ？（てを たたいて かぞえよう）", display: item.text,
      choices: shuffle([n, ...near], rng).map((k) => ({ id: String(k), label: `${k}つ` })), answer: String(n),
      explanationJa: `${item.text} は ${syl.join("・")} の ${n}つ。まとまりごとに てを たたいて よもう。` };
  }

  if (sightFocus.length === 0) return null;
  if (!sightFocus.includes(w) && lesson.phonics.rule !== "sight-words") return null;
  const skip = (x: string) => (/(ed|er|est)$/.test(x) && !allSight.includes(x)) || syllablesOf(x, lesson.phonics.focus) !== null;
  const fromLesson = lesson.phonics.words.map((x) => x.toLowerCase()).filter((x) => x !== w && !skip(x) && !sameSound(x, w));
  const learned = allSight.filter((x) => introOf(x) <= item.lessonNo && x !== w && !fromLesson.includes(x) && !sameSound(x, w));
  const others = [...shuffle(fromLesson, rng), ...shuffle(learned, rng)].slice(0, 3);
  return { promptJa: "きこえた ことばは どれ？", choices: pick([w, ...others]), answer: w,
    explanationJa: `${W12_SIGHT_TIP[w] ?? SIGHT_TIP[w] ?? `${item.text} は サイトワード。`}🔊で なんども きいて、まねして いってみよう。` };
}

/**
 * ワールド13〜40 の フォニックス問題は ./phonicsQ/wNN.ts（run8: ブラウザでは ワールドごとの チャンクで あとから 読む）。
 * 登録・読みこみは ./phonicsWorlds.ts。ブラウザで 問題を 作る まえに ensurePhonicsLoaded(lessonNo) を よぶ。
 */

/** ワールド40 → 13 の 順に、さいしょに あてはまった 問題（読みこんで いない ワールドが あれば エラー） */
function lazyWorldQuestion(item: LearningItemDef, rng: () => number): WorldPhonicsQuestion | null {
  assertPhonicsLoaded(item.lessonNo);
  for (let n = LAST_PHONICS_WORLD; n >= FIRST_LAZY_PHONICS_WORLD; n--) {
    const q = worldPhonics(n)?.question(item, rng);
    if (q) return q;
  }
  return null;
}

const SOUND_CACHE = new Map<string, string>();
/** loop142: ことばの 音の かぎ（おなじ 音の ことばは おなじ かぎ。speechMatch の SAME） */
function sound(s: string): string {
  let v = SOUND_CACHE.get(s);
  if (v === undefined) { v = soundWords(s).join(" "); SOUND_CACHE.set(s, v); }
  return v;
}

function distractors(target: LearningItemDef, pool: readonly LearningItemDef[], n: number, rng: () => number, taken: readonly LearningItemDef[] = []) {
  // おなじ ことば・おなじ 日本語の 項目が べつの 回にも あるので、選択肢が かさならないように 1つずつに する
  const norm = (s: string) => s.trim().toLowerCase();
  const seenText = new Set([target, ...taken].map((t) => norm(t.text)));
  const seenJa = new Set([target, ...taken].map((t) => t.ja.trim()));
  const out: LearningItemDef[] = [];
  const jaSet = new MeaningSet();
  const textSet = new MeaningSet();
  for (const c of [target, ...taken]) { jaSet.add(c.ja); textSet.add(c.text); }
  // loop142: おなじ 音の ことば（sun／son・see／sea・hear／here）を ならべない。かなモードの「きこえた ことばは どれ？」で 2つが
  // おなじ 音に なり、絵の 問題でも「sun」に ☀️ と 👦 が ならんだ。乱数は つかわない（おなじ seed で おなじ 問題）
  const seenSound = new Set([target, ...taken].map((t) => sound(t.text)).filter(Boolean));
  for (const p of shuffle(pool, rng)) {
    if (out.length >= n) break;
    if (p.id === target.id || p.kind !== target.kind) continue;
    if (seenText.has(norm(p.text)) || seenJa.has(p.ja.trim())) continue;
    const ps = sound(p.text);
    if (ps && seenSound.has(ps)) continue;
    // run20 C: 意味の かさなる ことば（さようなら／バイバイ・「げんき？」と「げんき？ ― げんきだよ。」）は ならべない
    // （絵の 選択肢の おなじ 絵文字は pictureDistractors と distinctKey が のぞく）
    if (jaSet.clashes(p.ja) || textSet.clashes(p.text)) continue;
    jaSet.add(p.ja);
    textSet.add(p.text);
    seenText.add(norm(p.text));
    seenJa.add(p.ja.trim());
    if (ps) seenSound.add(ps);
    out.push(p);
  }
  return out;
}

/**
 * run19 P3: 絵を えらぶ 問題の まちがいの 選択肢。ことば（WORD）で 絵に できる もの だけ・正解とも おたがいとも ちがう 絵。
 * （まえは おなじ 📅 の 曜日や 👋 の hello / goodbye が ならぶ ことが あった）
 */
function pictureDistractors(target: LearningItemDef, pool: readonly LearningItemDef[], n: number, rng: () => number, taken: readonly LearningItemDef[] = []) {
  const seen = new Set([target, ...taken].map((t) => emojiKey(t.emoji)));
  const cands = pool.filter((p) => p.kind === "WORD" && canPicture(p));
  const out: LearningItemDef[] = [];
  for (const p of distractors(target, cands, cands.length, rng, taken)) {
    if (out.length >= n) break;
    if (seen.has(emojiKey(p.emoji))) continue;
    // 改善ループ 28: 正解の ことばの 絵にも みえる 絵（birthday の 🍰・fish の 🦈・circle の 🔴）は ださない
    if (pictureClash(target.text, p.emoji)) continue;
    seen.add(emojiKey(p.emoji));
    out.push(p);
  }
  return out;
}

/** 選択肢の 見た目の かたち（？・〜・かっこ・やりとりの ―） */
// 改善ループ 127: カタカナ だけの こたえ（class → クラス）は、ほかが ひらがな・漢字だと 音の まま えらべて しまう → カタカナの ことばも 1つ まぜる
export const KATAKANA_ONLY = /^[\u30A0-\u30FF・\s]+$/;
const SHAPES = [/[？?]/, /[〜～]/, /[（(]/, /―/, KATAKANA_ONLY];
const labelLen = (s: string) => [...s.replace(/\s/g, "")].length;

/**
 * 改善ループ 30: 正解だけ「？」が ある・正解だけ「〜」や（せつめい）が つく・正解だけ とても ながい、だと 英語が わからなくても えらべる。
 * おなじ かたちの ことばを さいごの 1〜2つと 入れかえる（この 問題の 範囲 → まえの 30 レッスンの じゅん。なければ そのまま）。
 * 乱数は べつに つくるので、ほかの 問題は かわらない
 */
/**
 * loop147: まえの レッスンを みる いちばん 下（テストを 電波なしで ブラウザが つくった とき、ブラウザに ない まえの ワールドを つかわない）。
 * buildTestQuestions の あいだ だけ かわる（同期 なので ほかの 出題には ひびかない）。ふだんは 1（いままでどおり）
 */
let lookbackFloor = 1;
const lookback = (lessonNo: number, n: number) => Math.max(lookbackFloor, 1, lessonNo - n);

export function matchShape(item: LearningItemDef, ds: readonly LearningItemDef[], pool: readonly LearningItemDef[], labelOf: (i: LearningItemDef) => string, idx: number): LearningItemDef[] {
  const right = labelOf(item);
  const size = labelLen(right);
  const wants: ((s: string) => boolean)[] = SHAPES.filter((r) => r.test(right)).map((r) => (s) => r.test(s));
  if (size >= 8) wants.push((s) => labelLen(s) * 5 >= size * 3);
  const out = [...ds];
  const missing = () => wants.filter((w) => !out.some((d) => w(labelOf(d))));
  let miss = missing();
  if (!miss.length || out.length < 2) return out;
  const rng = seededRng(hashSeed(`shape:${item.id}:${idx}`));
  const wider = itemsInRange(lookback(item.lessonNo, 29), item.lessonNo);
  for (let at = out.length - 1; at >= 1 && miss.length; at--) {
    const keep = out.filter((_, i) => i !== at);
    // のこして おく ものが やくに たって いる（その 1つだけが あう かたち）なら、その ものは かえない
    if (wants.some((w) => w(labelOf(out[at])) && !keep.some((d) => w(labelOf(d))))) continue;
    const find = (ok: (s: string) => boolean) => [pool, wider].map((p) => distractors(item, p.filter((i) => ok(labelOf(i))), 1, rng, keep)[0]).find(Boolean);
    const next = find((s) => miss.every((w) => w(s))) ?? miss.map((w) => find(w)).find(Boolean);
    if (!next) break;
    out[at] = next;
    miss = missing();
  }
  return out;
}

/** 声が こたえを そのまま いうか（つづり・おと・つよさ・間を きく 問題は、声を きいて こたえる ものなので のぞく） */
const LISTEN_PROMPT = /つづり|きこえ|つよ|よわ|ことばの あと|ぶんに あう ことば|あらたまった|ほうがく/;
const spokenKey = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
export function saysAnswer(q: Pick<Question, "promptJa" | "display" | "audioText" | "choices" | "answer">): boolean {
  const right = spokenKey(q.choices?.find((c) => c.id === q.answer)?.label ?? "");
  const said = spokenKey(q.audioText ?? "");
  if (right.length < 2 || !said || LISTEN_PROMPT.test(q.promptJa) || !q.display || q.display === "🔊") return false;
  return !spokenKey(q.display).includes(said) && (said.includes(right) || right.includes(said));
}

// ---------------------------------------------------------------------------
// 1項目 → 1問
// ---------------------------------------------------------------------------
/**
 * run19 P1: 1・2年（listen）の フォニックスで、ことば まるごとの つづりを えらぶ 問題（「ただしい つづりは どれ？」）の かわり。
 * その回（と まえの 回）の フォニックスの ことばから 4つ。どの 選択肢にも 🔊（音を きいて おなじ ものを えらぶ）
 */
function listenWordQuestion(item: LearningItemDef, rng: () => number): Pick<Question, "promptJa" | "choices" | "answer" | "explanationJa" | "display"> {
  const w = item.text;
  const near = itemsInRange(lookback(item.lessonNo, 9), item.lessonNo).filter((i) => i.kind === "PHONICS").map((i) => i.text);
  // 改善ループ 144: おなじ 音の ことば（see／sea・meet／meat）は 🔊 で くらべられない → こたえと おなじ 音・ほかと おなじ 音は 1つだけ
  // （おなじ 音が ない 回は 1つも かわらない ので 乱数の つかいかたも おなじ）
  const heardKeys = new Set([sound(w) || w.toLowerCase()]);
  const words = [...new Set(near.filter((x) => x.toLowerCase() !== w.toLowerCase()))].filter((x) => {
    const key = sound(x) || x.toLowerCase();
    if (heardKeys.has(key)) return false;
    heardKeys.add(key);
    return true;
  });
  const lesson = shuffle(words.filter((x) => getLesson(item.lessonNo)?.phonics.words.includes(x)), rng);
  // 改善ループ 30: 文の 中に ことばが 1つ（"We're free!"… と amazing）、ながい ことばに みじかい ことば（celebration と near）だと、きかなくても わかる
  const alike = (x: string) => /\s/.test(x) === /\s/.test(w) && x.length * 2 > w.length;
  const all = [...lesson, ...shuffle(words.filter((x) => !lesson.includes(x)), rng)];
  const others = [...all.filter(alike), ...all.filter((x) => !alike(x))].slice(0, 3);
  // 改善ループ 123: 選択肢が 文（"We're free!" shouted the friends.）でも「ことばは どれ？」だった（4年の 劇の ワールド）
  const what = /\s/.test(w) && /[.?!]/.test(w) ? "ぶん" : "ことば";
  return { promptJa: `きこえた ${what}は どれ？ 🔊で きいて くらべよう`, display: "🔊", choices: shuffle([w, ...others], rng).map((x) => ({ id: x, label: x, audio: x })), answer: w,
    explanationJa: `きこえた ${what}は「${w}」だよ。もういちど きいてみよう！` };
}

/** 3・4年には ながい 英語（11もじ いじょうの ことば・ことばが 2つ いじょう。「play + ground」の わけかたは のぞく） */
const longForLetters = (label: string) => /[A-Za-z]/.test(label) && !/[぀-ヿ]/.test(label)
  && label.split(/\s*\+\s*/).some((p) => /^[A-Za-z]+(-[A-Za-z]+)+$/.test(p.trim()) ? p.split("-").some((s) => s.length > 6) : p.replace(/[^A-Za-z]/g, "").length > 10 || /[A-Za-z]\s+[A-Za-z]/.test(p.trim()));

/**
 * こたえの 文の おわりに ある しるし（. ? !）の なまえ。こたえに ない しるしは いわない（Welcome to the Rainbow Bridge! に ピリオドと いわない）。
 * しるしが ない こたえ（Your friend, Kiko）は ""
 */
const END_MARK_JA: Record<string, string> = { ".": "ピリオド（.）", "?": "クエスチョンマーク（?）", "!": "びっくりマーク（!）" };
export function endMarksJa(text: string): string {
  const marks = [...new Set(text.match(/(?<!\b(?:Mr|Ms|Mrs|Dr|St))[.?!](?=["”’)]?(\s|$))/g) ?? [])];
  return marks.map((m) => END_MARK_JA[m]).join(" や ");
}

/** 文を えらぶ 問題の 解説の「おおもじ・おわりの しるし」の 文 */
function capsAndEndJa(text: string): string {
  const end = endMarksJa(text);
  return end ? `ぶんの はじめは おおもじ、おわりは ${end}だよ。` : "ぶんの はじめは おおもじだよ。";
}

/** フォニックスの 選択肢が「ことば」（s・sh・ai・-ing のような つづりの まとまり では ない）か */
const isWordLabel = (label: string) => /^[A-Za-z' ]+$/.test(label) && label.replace(/[^A-Za-z]/g, "").length >= 4;

/**
 * 改善ループ 29: つづり・おとの しるしの 選択肢の 🔊 は、その おとの おてほんの ことばを よむ
 * （まえは 文字を そのまま よみ、a_e が「エー アンダースコア イー」、ズ（z）が「ズィー」、sh が「エス エイチ」に なって いた）
 */
const SOUND_EXAMPLES: Record<string, string> = {
  a: "cat map", i: "pig sit", u: "sun cup", e: "bed ten", o: "hot top",
  a_e: "cake name", i_e: "bike five", o_e: "home nose", u_e: "cute cube", e_e: "these eve",
  s: "sun sit", k: "kite kick", ch: "chip chin", sh: "ship shop", j: "jam jet", g: "goat gum", d: "dog dad",
  "ト（t）": "walked helped", "ド（d）": "played cleaned", "イド（id）": "wanted painted",
  "ス（s）": "likes gets", "ズ（z）": "plays reads", "イズ（iz）": "watches washes",
};
/** label の おとの おてほん（問題の ことばとは ちがう ことば）。ことばの 選択肢は その ことば */
export function choiceAudio(label: string, word: string): string {
  const w = word.toLowerCase();
  const sound = label.replace(/^([a-z])…e$/, "$1_e");
  // u_e は「ユー」と「ウー」が ある。rule・June の ときは ウーの おてほん
  const ex = sound === "u_e" && /ウー/.test(magicEReading(w, "u")) ? "flute tube" : SOUND_EXAMPLES[sound];
  return ex?.split(" ").find((x) => x !== w) ?? label;
}

/**
 * run19 P1: 1・2年（listen）の フォニックス問題を「字が よめなくても こたえられる」形に そろえる。
 *  - ことば まるごとの つづりを えらぶ 問題（promptJa に「つづり」）→ listenWordQuestion
 *  - ことばの 選択肢（サイトワード「きこえた ことばは どれ？」など）→ どの 選択肢にも 🔊
 *  - その回で ならう 文字（s・sh・ai・-ing・a_e）だけの 選択肢は そのまま（フォニックスの ステップで 🔊つきで ならう）
 */
function listenFriendlyPhonics<T extends Pick<Question, "promptJa" | "choices" | "answer" | "explanationJa"> & { display?: string }>(q: T, item: LearningItemDef, rng: () => number): T | ReturnType<typeof listenWordQuestion> {
  const choices = q.choices ?? [];
  // ことば まるごとの つづり（plays / plaies）・あなうめ（ki＿en）は 音では えらべない。
  // 「おわりの y は どの つづりと おなじ おと？」（igh・ee）のような 音の 問題は のこす
  const spelling = /つづり/.test(q.promptJa) && (choices.some((c) => /[A-Za-z]{4,}/.test(c.label)) || /＿/.test(q.display ?? ""));
  // 改善ループ 30: ほんとうは ない ことば（observasion・infriendly）に 🔊 を つけると、エマ先生の 声は 正解だけ・ほかは ブラウザの 声に なって わかって しまう
  const madeUp = /ただしい ことばは|はんたいの いみ|を あらわす ことば|あてはまる ことば/.test(q.promptJa) && choices.some((c) => isWordLabel(c.label));
  if (spelling || madeUp) return listenWordQuestion(item, rng);
  if (/ことば/.test(q.promptJa) || choices.some((c) => isWordLabel(c.label))) {
    // 🔊 を つける 選択肢が ない 問題（「2つ・3つ」の まとまりの 数）に「🔊で きいて くらべよう」と 書かない
    if (!choices.some((c) => /[A-Za-z]/.test(c.label))) return q;
    return { ...q, promptJa: /🔊/.test(q.promptJa) ? q.promptJa : `${q.promptJa} 🔊で きいて くらべよう`, choices: choices.map((c) => (/[A-Za-z]/.test(c.label) ? { ...c, audio: choiceAudio(c.label, item.text) } : c)) };
  }
  return q;
}

/**
 * 改善ループ 28: めいれいの 問題の 制限時間（声が おわってから）。まとめ・ボスにも 出て、時間切れは ❌。
 * まえは どの 学年も 4秒。ひらがなを 読みはじめたばかりの 子は「🦶 つまさきを さわって。」を 4つ 読みきれない → 1・2年 8秒・3・4年 6秒
 */
const COMMAND_MS: Record<GradeBand, number> = { listen: 8000, letters: 6000, write: 4000 };
/** スピードリスニング（1.0ばいそくの とき）。1・2年で 字を 読む 選択肢（絵だけ では ない）は ながく */
const SPEED_MS = 5000;
const SPEED_READ_MS = 7500;

/** 改善ループ 28: きいても わけられない 文字（queen は /kw/ で はじまり、six は /ks/ で おわる） */
const SAME_SOUND: Record<string, string> = { c: "kq", k: "cq", q: "ck", x: "sck" };
/** にて いる おと。両方 ならってから くらべる */
const NEAR_SOUNDS = ["aiueo", "rl", "mn", "fh"];
const ALPHABET_LESSONS = 30;

/** 「さいしょの おとは どれ？」の まちがいの 文字に つかえないか: おなじ おと、または この子が まだ ならって いない にた おと（L1 の apple に e・u など） */
export function unfairLetter(target: string, letter: string, lessonNo: number): boolean {
  if (SAME_SOUND[target]?.includes(letter)) return true;
  if (letter === target || lessonNo >= ALPHABET_LESSONS || !NEAR_SOUNDS.some((g) => g.includes(target) && g.includes(letter))) return false;
  for (let n = 1; n <= lessonNo; n++) if (getLesson(n)?.phonics.focus.includes(letter)) return false;
  return true;
}

/**
 * FINAL 3: 「さいしょ／さいごの おと」の 解説に つける コツ。その回の コツが その 文字の ことで なければ
 * （まとめの 回の「r h b f を つかって よもう」など）、その 文字を ならった まえの 回の コツを つかう。
 */
const letterTipCache = new Map<string, string | null>();
export function letterTip(item: Pick<LearningItemDef, "lessonNo" | "ja">, letter: string): string {
  const own = getLesson(item.lessonNo)?.phonics;
  // 「s は …」「c と k は …」の ように その 文字の ことを いう 文
  const name = letter === "q" ? "qu?" : letter;
  const aboutLetter = (s: string) => new RegExp(`^(?:${name} (?:は|と [a-z]+ は)|[a-z]+ と ${name} は)`).test(s.trim());
  // その 文字の ぶぶんだけ（「s は …。a は …。」の s の ぶん）。のこりの 文も その 文字の つづきなら つける
  const partOf = (text: string): string | null => {
    const parts = text.split(/(?<=。)/);
    const i = parts.findIndex(aboutLetter);
    return i < 0 ? null : parts.slice(i, i + 1).concat(parts.slice(i + 1).filter((s) => !/^\s*[a-z]{1,2} は/.test(s))).join("").trim();
  };
  if (!own || (own.focus.length === 1 && own.focus[0] === letter)) return item.ja;
  const mine = partOf(item.ja);
  if (mine) return mine;
  const key = `${item.lessonNo}:${letter}`;
  if (!letterTipCache.has(key)) {
    let tip: string | null = null;
    // loop148: ブラウザで まだ 読んで いない レッスンが あった ときは「なし」を おぼえない（電波なしの テストで 一度 みじかい 解説に なると
    // その ページの あいだ ずっと サーバーと ちがう 解説の まま だった）
    let missing = false;
    for (let n = 1; n < item.lessonNo && !tip; n++) {
      const l = getLesson(n);
      if (!l) { missing = true; continue; }
      const p = l.phonics;
      if (!p?.focus.includes(letter) && !(letter === "q" && p?.focus.includes("qu"))) continue;
      tip = partOf(p.tipJa);
    }
    // loop149: 見つかった ときも、まえに 読んで いない レッスンが あれば おぼえない（その レッスンの ほうが サーバーの こたえ かも しれない）
    if (missing) return tip ?? item.ja;
    letterTipCache.set(key, tip);
  }
  return letterTipCache.get(key) ?? item.ja;
}

/** まんなかの 母音の まちがいから はずす、いちばん まよいやすい 母音（cat と cut・sit と set・hot と hat） */
const NEAREST_VOWEL: Record<string, string> = { a: "u", i: "e", o: "a", e: "i", u: "a" };
const DOUBLE_ENDS = ["ff", "ll", "ss", "zz"];

/**
 * 改善ループ 28: ワールド2（L31〜60）は まんなかの 母音と ff ll ss zz を ならう 回なのに、クイズは ぜんぶ「さいしょの おとは どれ？」だった
 * （cat → c）。その回で ならった ところを きく。ほかの 回（ならった 文字が さいしょに ある・ながい ことば）は null
 */
export function taughtPartQuestion(item: Pick<LearningItemDef, "text" | "lessonNo" | "ja">, rng: () => number): Pick<Question, "promptJa" | "choices" | "answer" | "explanationJa"> | null {
  const focus = item.lessonNo > ALPHABET_LESSONS ? getLesson(item.lessonNo)?.phonics.focus ?? [] : [];
  const end = item.text.slice(-2);
  if (DOUBLE_ENDS.includes(end) && focus.includes(end)) {
    return { promptJa: "おわりの つづりは どれ？", choices: shuffle(DOUBLE_ENDS, rng).map((d) => ({ id: d, label: d })), answer: end,
      explanationJa: `${item.text} は「${end}」で おわるよ。${item.ja}` };
  }
  const v = /^[^aeiou]([aeiou])[^aeiou]$/.exec(item.text)?.[1];
  if (!v || !focus.includes(v)) return null;
  return { promptJa: "まんなかの おとは どれ？", choices: shuffle([..."aioeu"].filter((x) => x !== NEAREST_VOWEL[v]), rng).map((x) => ({ id: x, label: x })), answer: v,
    explanationJa: `${item.text} の まんなかは「${v}」の おとだよ。${letterTip(item, v)}` };
}

/** 2つに わけて よむ ことばの 回: sun-set など（L116〜120）と rab-bit など（L141〜145・150） */
const COMPOUND_LESSONS = [116, 120] as const;
const CHUNK_LESSONS = [141, 150] as const;

/**
 * 改善ループ 29: 2つに わけて よむ 回（sunset = sun・set、rabbit = rab・bit）なのに、クイズは「さいしょの おとは どれ？」（s / r）だった。
 * ならった ところ ＝ おわりの まとまりを きく。まちがいは その回（と まえの 回）の おわり。
 * 3もじで ない まとまり（poc-ket の et・den-tist）と ことばで ない munk は いままでどおり
 */
export function chunkQuestion(item: Pick<LearningItemDef, "text" | "lessonNo">, rng: () => number): Pick<Question, "promptJa" | "choices" | "answer" | "explanationJa"> | null {
  const range = [COMPOUND_LESSONS, CHUNK_LESSONS].find(([a, b]) => item.lessonNo >= a && item.lessonNo <= b);
  if (!range) return null;
  const compound = range === COMPOUND_LESSONS;
  const splitsOf = (n: number) => (getLesson(n)?.phonics.focus ?? []).filter((f) => /^[a-z]+-[a-z]+$/.test(f)).map((f) => f.split("-"))
    .filter(([, end]) => (compound ? end !== "munk" : end.length === 3));
  const mine = splitsOf(item.lessonNo).find((p) => p.join("") === item.text.toLowerCase());
  if (!mine) return null;
  const [head, end] = mine;
  const own = splitsOf(item.lessonNo).map((p) => p[1]);
  const before: string[] = [];
  for (let n = range[0]; n < item.lessonNo; n++) before.push(...splitsOf(n).map((p) => p[1]));
  const others = [...new Set([...shuffle(own, rng), ...shuffle(before, rng)])].filter((e) => e !== end).slice(0, 3);
  if (others.length < 3) return null;
  return { promptJa: compound ? "おわりの ことばは どれ？" : "おわりの まとまりは どれ？", choices: shuffle([end, ...others], rng).map((e) => ({ id: e, label: e })), answer: end,
    explanationJa: `${item.text} は ${head}・${end}。2つに わけて、ゆっくり よんでから くっつけよう！` };
}

/**
 * 改善ループ 33: 「のんで」（Drink it.）の よこに「ミルクを のんで」、「2かい ジャンプして」の よこに「ジャンプして」 → どちらも 正しく 見える。
 * 片方の 日本語が もう 片方の おわりに そのまま 入って いる めいれいは いっしょに 出さない
 */
export function nestedCommand(a: string, b: string): boolean {
  const n = (s: string) => s.replace(/（.*?）/g, "").replace(/[^ぁ-んァ-ヶ\u4e00-\u9fa0ー0-9A-Za-z]/g, "");
  const [x, y] = [n(a), n(b)].sort((p, q) => p.length - q.length);
  return x.length >= 2 && y.endsWith(x);
}

export interface MakeQuestionContext {
  /** だれ（どの レッスンまで すすんだ 子）に 出すか。学年の 段階（gradeBand）を きめる。省略時は 項目の レッスン */
  lessonNo?: number;
  /**
   * loop140: かなモードの 子（1・2年）に 出す。漢字の いみ・問題文が ないと こたえられない 問題（meaning_choose・expression_choose・
   * 漢字の 問題文の フォニックス）と タイプ（spell）は、絵を えらぶ／きいた 英語を えらぶ 問題に かえる（kanaSafeQuestion）。
   * テストは 出題と さいてんで おなじ kana を つかう こと（おなじ 乱数で おなじ 問題に なる）
   */
  kana?: boolean;
}

const hasKanjiText = (s: string | undefined) => !!s && !kanjiAllLearned(s, 0);

/** loop140: かなモードの 子に そのまま 出せない 問題を かえる（ふつうに つくって、だめなら かえる。乱数の 使いかたは kana ごとに いつも おなじ） */
function kanaSafeQuestion(item: LearningItemDef, type: QuestionType, pool: readonly LearningItemDef[], rng: () => number, idx: number, ctx: MakeQuestionContext): Question {
  const plain = { ...ctx, kana: false };
  const q = makeQuestion(item, type, pool, rng, idx, plain);
  if (q.type === "phonics_sound") {
    // loop141: まんなかに 大きく 出る display（「OK!（やる気 いっぱい）」など）の 漢字も みる
    // loop143: 英語の 文を よまないと こたえられない 問題（「ぶんに あう ことばは どれ？」の meet／meat・「＿＿ に 入る」・つづりの 選択肢）も かえる。
    // おなじ 音の ことばは 🔊 では くらべられない ので、きいて えらぶ 問題に する
    const reads = questionDemands(q, "listen").reading || /＿/.test(q.display ?? "") || /ぶんに あう/.test(q.promptJa);
    if (!reads && promptOkForKana(q.promptJa) && !hasKanjiText(q.display) && !(q.choices ?? []).some((c) => hasKanjiText(c.label))) return q;
    const w = listenWordQuestion(item, rng);
    // loop141: おてほんの 音も その ことば（まえは もとの 問題の 文・よみかたの 音の ままで、せいかいの 🔊 と ちがった）
    const spoken = spokenPhonicsWord(item.text, getLesson(item.lessonNo)?.phonics.focus ?? [], getLesson(item.lessonNo)?.phonics.words ?? []);
    return { ...q, ...w, audioText: spoken, choices: w.choices?.map((c) => (c.id === w.answer ? { ...c, audio: spoken } : c)), explanationJa: w.explanationJa };
  }
  if (q.type === "listen_choose") return hasKanjiText(q.explanationJa) ? { ...q, explanationJa: `「${item.text}」は ${item.emoji ?? ""} だよ。もういちど きいてみよう！` } : q;
  // 改善ループ 177: うごきの 選択肢（「🥪 大きく ひとくち たべて。」）に 漢字が あれば、絵 だけに する（絵は いつも ぜんぶ ちがう・distinctKey）。
  // 絵が ない 選択肢が あれば 下の「きこえた えいごは どれ？」へ
  // 改善ループ 178: 漢字が 解説 だけなら 選択肢は そのまま（解説だけ かなに。まえは 選択肢まで 絵 だけに なった）
  if (q.type === "tpr_reflex" && !(q.choices ?? []).some((c) => hasKanjiText(c.label)) && hasKanjiText(q.explanationJa) && !hasKanjiText(q.promptJa)) {
    return { ...q, explanationJa: `「${item.text}」は ${item.emoji ?? ""} だよ。もういちど きいてみよう！` };
  }
  if (q.type === "tpr_reflex" && (q.choices ?? []).some((c) => hasKanjiText(c.label))) {
    const pics = (q.choices ?? []).map((c) => c.label.trim().split(/\s+/)[0] ?? "");
    if (pics.every((p) => p && isPictureEmoji(p)) && new Set(pics.map((p) => emojiKey(p))).size === pics.length) {
      return { ...q, choices: q.choices!.map((c, i) => ({ ...c, label: pics[i] })), explanationJa: `「${item.text}」は ${item.emoji ?? ""} だよ。もういちど きいてみよう！` };
    }
  }
  const kanji = hasKanjiText(q.promptJa) || (q.choices ?? []).some((c) => hasKanjiText(c.label));
  // タイプ（spell）は 1・2年に 出さない（run19）。ほかは 漢字が なければ そのまま
  // loop143: 漢字が なくても 🔊 の ない 英語の 文を よんで えらぶ 問題（L801〜「「…」を えいごに すると？」396 問）も かえる
  const choose = q.type === "meaning_choose" || q.type === "expression_choose";
  if (q.type !== "spell" && !(q.type === "tpr_reflex" && kanji) && (!choose || (!kanji && !questionDemands(q, "listen").reading))) return q;
  if (canPicture(item)) {
    const p = makeQuestion(item, "listen_choose", pool, rng, idx, plain);
    if (p.type === "listen_choose") return { ...p, explanationJa: `「${item.text}」は ${item.emoji ?? ""} だよ。もういちど きいてみよう！` };
  }
  // 絵に できない ことば・文: きこえた 英語を 4つの 英語から えらぶ（どの 選択肢にも 🔊。3・4年の 文を えらぶ 問題と おなじ つくり）
  const e = makeQuestion(item, "expression_choose", pool, rng, idx, { ...plain, lessonNo: LISTEN_BAND_LAST_LESSON + 1 });
  const what = /\s/.test(item.text) ? "えいご" : "ことば";
  return { ...e, skill: q.skill === "WRITING" ? "VOCABULARY" : q.skill, promptJa: `きこえた ${what}は どれ？ 🔊で きいて くらべよう`, audioText: item.text, display: "🔊",
    explanationJa: `せいかいは「${item.text}」。もういちど きいてみよう！` };
}

/** 改善ループ 272: 問い・解説の「」の 中の「」は『』（./nestQuotes.ts） */
export function makeQuestion(item: LearningItemDef, type: QuestionType, pool: readonly LearningItemDef[], rng: () => number, idx: number, ctx: MakeQuestionContext = {}): Question {
  return nestQuotesQ(makeQuestionRaw(item, type, pool, rng, idx, ctx));
}

function makeQuestionRaw(item: LearningItemDef, type: QuestionType, pool: readonly LearningItemDef[], rng: () => number, idx: number, ctx: MakeQuestionContext = {}): Question {
  if (ctx.kana) return kanaSafeQuestion(item, type, pool, rng, idx, ctx);
  const band: GradeBand = gradeBand(ctx.lessonNo ?? item.lessonNo);
  const base = { id: `q${idx}`, itemId: item.id };
  // 選択肢IDは位置ベースの記号（a,b,c,d）。正解はその記号。
  const LETTERS = "abcd";
  let correctId = "";
  let optItems: LearningItemDef[] = [];
  /**
   * run19: distinctKey が あると、その キー（うごきの 絵文字など）が 正解とも おたがいとも ちがう ものだけを えらぶ
   * （まえは「👋 てを ふる」「👋 さようなら」の ような おなじ 絵の うごきが ならび、絵で えらぶ 1・2年が こまった）。
   * distractors() は いつも プールを ぜんぶ シャッフルするので、乱数の 使いかたは キーが あっても なくても おなじ。
   */
  const pickDistractors = (p: readonly LearningItemDef[], k: number, taken: readonly LearningItemDef[], distinctKey?: (i: LearningItemDef) => string | undefined) => {
    if (!distinctKey) return distractors(item, p, k, rng, taken);
    const seen = new Set([item, ...taken].map(distinctKey));
    const out: LearningItemDef[] = [];
    for (const d of distractors(item, p, p.length, rng, taken)) {
      if (out.length >= k) break;
      const key = distinctKey(d);
      if (!key || seen.has(key) || nestedCommand(item.ja, d.ja)) continue;
      seen.add(key);
      out.push(d);
    }
    return out;
  };
  const opts = (labelOf: (i: LearningItemDef) => string, n = 3, distinctKey?: (i: LearningItemDef) => string | undefined) => {
    const ds = pickDistractors(pool, n, [], distinctKey);
    // run10: プールに おなじ 種類が たりない（その回の 表現が 2つ だけ など）ときは、まえの 30 レッスンの（もう ならった）項目で うめる。
    // 2択だと あてずっぽうでも 半分 あたるので 4択に そろえる。プールで たりる ときは 乱数の 使いかたも 今までと おなじ
    if (ds.length < n) {
      const inPool = new Set(pool.map((p) => p.id));
      const wider = itemsInRange(lookback(item.lessonNo, 29), item.lessonNo).filter((p) => !inPool.has(p.id));
      ds.push(...pickDistractors(wider, n - ds.length, ds, distinctKey));
    }
    optItems = shuffle([item, ...(distinctKey ? ds : matchShape(item, ds, pool, labelOf, idx))], rng);
    return optItems.map((i, k) => {
      if (i.id === item.id) correctId = LETTERS[k];
      return { id: LETTERS[k], label: labelOf(i) };
    });
  };

  switch (type) {
    case "listen_choose": {
      // run19 P3: 絵に できない ことば（abstract）・絵が ない ことばは 絵を えらぶ 問題に しない → 音を きいて いみを えらぶ
      if (!canPicture(item)) return makeQuestion(item, "meaning_choose", pool, rng, idx, ctx);
      // 選択肢は ぜんぶ ちがう 絵（おなじ 絵の ことば・絵に できない ことばは まぜない）。たりなければ まえの 30 レッスンから
      const ds = pictureDistractors(item, pool, 3, rng);
      if (ds.length < 3) {
        const inPool = new Set(pool.map((p) => p.id));
        const wider = itemsInRange(lookback(item.lessonNo, 29), item.lessonNo).filter((p) => !inPool.has(p.id));
        ds.push(...pictureDistractors(item, wider, 3 - ds.length, rng, ds));
      }
      if (ds.length < 3) return makeQuestion(item, "meaning_choose", pool, rng, idx, ctx);
      optItems = shuffle([item, ...ds], rng);
      const choices = optItems.map((i, k) => {
        if (i.id === item.id) correctId = LETTERS[k];
        return { id: LETTERS[k], label: i.emoji! };
      });
      return { ...base, type, skill: "LISTENING", promptJa: "きこえた ことばの えを えらんでね", audioText: item.text,
        choices, answer: correctId,
        explanationJa: `「${item.text}」は「${item.ja}」だよ。もういちど きいてみよう！` };
    }
    case "tpr_reflex": {
      // run19: うごきの 選択肢は ぜんぶ ちがう 絵（絵が ない／絵文字で ない うごきは まぜない）
      const choices = opts((i) => `${i.emoji ?? ""} ${i.ja}`, 3, (i) => (i.emoji && isPictureEmoji(i.emoji) ? emojiKey(i.emoji) : undefined));
      return { ...base, type, skill: "LISTENING", promptJa: "えいごを きいたら すぐに うごきを えらぼう！", audioText: item.text,
        choices, answer: correctId, timeLimitMs: COMMAND_MS[band],
        explanationJa: `「${item.text}」は「${item.ja}」。からだを うごかしながら いうと おぼえやすいよ。` };
    }
    case "meaning_choose": {
      // 英語の ことばは 画面にも 出るが、音が じどうで ながれる（よめなくても きいて こたえられる）
      const choices = opts((i) => i.ja);
      return { ...base, type, skill: "VOCABULARY", promptJa: "きこえた ことばの いみを えらんでね", display: item.text, audioText: item.text,
        choices, answer: correctId, explanationJa: `${item.text} ＝ ${item.ja}` };
    }
    case "expression_choose": {
      if (band === "listen") {
        // run19 P1: 1・2年は 英文を よませない。英語を きいて、日本語（ひらがな）の いみを えらぶ
        const choices = opts((i) => i.ja);
        return { ...base, type, skill: "SCHOOL_TEST", promptJa: "きこえた えいごの いみは どれ？", audioText: item.text,
          choices, answer: correctId,
          explanationJa: `「${item.text}」は「${item.ja}」という いみだよ。もういちど きいてみよう！` };
      }
      if (band === "letters") {
        // 3・4年: 文の 選択肢は 🔊で きいて えらぶ（文を よめなくても こたえられる）
        const choices = opts((i) => i.text).map((c) => ({ ...c, audio: c.label }));
        return { ...base, type, skill: "SCHOOL_TEST", promptJa: `「${item.ja}」は えいごで どれ？ 🔊で きいて えらぼう`,
          choices, answer: correctId,
          explanationJa: `せいかいは「${item.text}」。もういちど きいて、まねして いってみよう！` };
      }
      const choices = opts((i) => i.text);
      return { ...base, type, skill: "SCHOOL_TEST", promptJa: `「${item.ja}」を えいごに すると？`,
        choices, answer: correctId,
        explanationJa: `せいかいは「${item.text}」。${capsAndEndJa(item.text)}` };
    }
    case "phonics_sound": {
      // 語頭ブレンド → ワールド12（サイトワード・多音節語）→ ワールド10（soft c / g・-y・-le・aw au ew）→ ワールド11（-ed・-er・-est・サイトワード）→ 語末（-st / -s / -ing）→ マジック e → 母音チーム → r の つく母音 → ダイグラフ の順
      // （shopping は sh ではなく ing の回、shape は sh ではなく a_e の回、sheep は sh ではなく ee の回、shark は sh ではなく ar の回、
      //   shy は sh ではなく -y の回、chew は ch ではなく ew の回、what は wh ではなく サイトワードの 回の問題にする）
      // ワールド13（3 単現の -s・-tch / -dge）は いちばん 先（likes を 複数形の -s、catch を ダイグラフの ch で 問わない）
      // ワールド14（複数形・だまっている もじ・数の つづり）は さらに その 先（boxes を ワールド13 の -s の おと、knife を さいしょの おとで 問わない）
      // ワールド15（-ing の つづり・複合語・短縮形・y の 3つの おと）は その 先（running を 語末の -ing、sunflower を はくの 数で 問わない）
      // ワールド16（-ed の つづり・ふきそくな 過去形・-ed の おと）は その 先（wrote を マジック e、stopped を ブレンドで 問わない）
      // ワールド17（-tion / -sion / -ture・'ll / won't・同音異義語・or ore oar our）は その 先（blew を ew の 過去形、won't を n't で 問わない）
      // ワールド18（-er / -est・強勢・-ly・-ful / -less・un-）は その 先（shorter を or の つづり、careful を まとまりで 問わない）
      // ワールド19（re-・道具の -er / -or・だまっている もじ・qu / squ・ou / ough）は その 先（opener を くらべる かたち、knob を ワールド14 で 問わない）
      // ワールド20（-ure・ear / eer・あいまい母音）は その 先（picture を -ture、bear を ワールド9 の ear、banana を 強勢で 問わない）
      // ワールド21（dis-・mis- / pre-・ことばの パーツ・-ment / -ness・音の つながり）は その 先（telephone を ph、disappear を ear、kindness を ブレンドで 問わない）
      // ワールド22（人の -er / -or / -ist・語の家族・あいまい母音と 強勢・-ous / -al・おわりの しるし）は その 先（writer を ワールド11 の -er、pencil を ワールド20 で 問わない）
      // ワールド23（理科の パーツ・-ment・強勢の 移動・-y・-tion）は その 先（photography を あいまい母音、cloudy を ワールド10 の -y、prediction を ワールド17 の -tion で 問わない）
      // ワールド24（地名の 強勢・過去分詞・I've / haven't / she's・over- / under-・im- / in-）は その 先（she's を ワールド15 の she is、Canada を ワールド12 の はくで 問わない）
      // ワールド25（-ness・-ive・複合語・にた いみ・イントネーション）は その 先（kindness を ワールド21、active を ワールド22、something を ワールド15 で 問わない）
      // ワールド26（きもちの こえ・-ed / -ing・セリフの くとうてん・強勢・はやくちことば）は その 先（excited を ワールド11 の -ed の おとで 問わない）
      // ワールド27（ch / -ache・だまって いる もじ・for / since・-able・同音異義語 2）は その 先（knee を ワールド14 の kn、here を ワールド17 で 問わない）
      // ワールド28（カタカナ語・英語に なった 日本語・リズム・音の つながり・ことばの パーツ）は その 先（video を ワールド12 の はく、unhappiness を ワールド21 の -ness で 問わない）
      // ワールド29（spect・dict・意見の 強勢・弱形・-ible / -able）は その 先（prediction を ワールド23 の -tion、respectable を ワールド27 の -able で 問わない）
      // ワールド30（auto-・trans-・-ic の 強勢・略語・話しことば）は その 先（automatic を ワールド12 の はく、translation を ワールド23 の -tion で 問わない）
      // ワールド31（動詞と 名詞の 家族・年号・struct・-ian / -ist・port）は その 先（invention を ワールド23 の -tion、magician を ワールド30 で 問わない）
      // ワールド32（geo・-al・方角・数の 読みかた・データの つづり）は その 先（natural を ワールド31 の 家族、geologist を -ist で 問わない）
      // ワールド33（rupt・-ance / -ence / -ency / -ty・-proof・リストの 読みかた・ject）は その 先（eruption を ワールド23 の -tion、safety を まえの ワールドで 問わない）
      // ワールド34（空港の 数字・vis・2つ ならぶ 文字・-ize・やわらかい t）は その 先（water を まえの ワールドの er、vis の ことばを まえの ワールドで 問わない）
      // ワールド35（-ity・inter- と co-・対比の 強勢・あらたまった ことば・語根の まとめ）は その 先（interrupt を ワールド33 の rupt、respect を ワールド29 の spect の 問いで 問わない）
      // ワールド36（bio・学習語彙の 強勢・発表の 区切り・-ology・数と たんい）は その 先（biology を ワールド23 の 強勢、-2°C を まえの ワールドで 問わない）
      // ワールド37（物語の 動詞・音の ことば・語りの 間・-ly・たとえ）は その 先（bravely を ワールド18 の -ly、crash を ワールド4 の cr で 問わない）
      // ワールド38（気持ちの つづり・句動詞・共感の イントネーション・慣用句・性格の ことば）は その 先（helpful を まえの ワールドの -ful、cheer up を 音の つながりで 問わない）
      // ワールド39（環境の ことばの パーツ・大きな 数と 割合・ディベートの プロソディ・つなぎの ことば・ヘッジ）は その 先（renewable を まえの ワールドの 接頭辞、seventy percent を まえの 数の 問題で 問わない）
      // ワールド40（つづり・ことばの パーツ・語根・スピーチの 間・苦手な 音の 総まとめ）は いちばん 先（rain を ワールド1〜12 の 母音チーム、inspect を ワールド29 の spect の 問いで 問わない）
      // run8: ワールド13〜40 は ./phonicsWorlds.ts の 登録から 40 → 13 の 順に よぶ（ブラウザは ensurePhonicsLoaded の あと）
      const dq = lazyWorldQuestion(item, rng) ?? chunkQuestion(item, rng) ?? blendQuestion(item, rng) ?? w12Question(item, rng) ?? w10Question(item, rng) ?? w11Question(item, rng) ?? endingQuestion(item, rng) ?? magicEQuestion(item, rng) ?? vowelTeamQuestion(item, rng)
        ?? rControlledQuestion(item, rng) ?? digraphQuestion(item, rng) ?? taughtPartQuestion(item, rng);
      // run10: 数・年号は 英語の 読みかたで 読み上げる（1600 → sixteen hundred）。ワールドの 問題が audioText を もつ ときは そちら
      const spoken = spokenPhonicsWord(item.text, getLesson(item.lessonNo)?.phonics.focus ?? [], getLesson(item.lessonNo)?.phonics.words ?? []);
      if (dq) {
        const q = { ...base, type, skill: "PHONICS" as const, audioText: spoken, display: "🔊", ...dq };
        // 1・2年: ことばを 画面に 出す 問題（c の おと など）は 音も ながれるので よい。つづり・ことばの 選択肢は 🔊つき / きいて えらぶ 問題に
        // 3・4年: みじかい ことば 1つ（10もじ まで）より ながい 選択肢（observation の つづり など）は 1・2年と おなじ 形に
        if (band === "write") return saysAnswer(q) ? { ...q, hintAudio: true } : q;
        if ((band === "letters" && !(dq.choices ?? []).some((c) => longForLetters(c.label)))) return q;
        const friendly = { ...q, ...listenFriendlyPhonics(dq, item, rng) };
        // それでも 文を よまないと こたえられない（セリフの くとうてん など）→ きいて えらぶ 問題に
        return questionDemands(friendly, band).reading ? { ...q, ...listenWordQuestion(item, rng) } : friendly;
      }
      // FINAL 3: その回の 文字が ことばの おわりに ある（x の box・fox など）ときは「さいごの おと」を きく（さいしょの おとでは x を ためせない）
      const focus = getLesson(item.lessonNo)?.phonics.focus ?? [];
      const lastFocus = focus.length > 0 && !focus.some((f) => item.text.startsWith(f))
        ? focus.find((f) => f.length === 1 && item.text.endsWith(f)) : undefined;
      const target = lastFocus ?? item.text[0];
      // 聞き分けられない 組み合わせ（c と k、queen の q と k、box の x と s）・まだ ならって いない にた おとは 出さない
      const letterPool = "satpinmdgockeurhbfl".split("").filter((l) => !unfairLetter(target, l, ctx.lessonNo ?? item.lessonNo) && !(lastFocus && item.text.endsWith(l)));
      const letters = shuffle([...new Set([target, ...shuffle(letterPool, rng)])].slice(0, 4), rng);
      return { ...base, type, skill: "PHONICS", promptJa: lastFocus ? "さいごの おとは どれ？" : "さいしょの おとは どれ？", audioText: item.text, display: "🔊",
        choices: letters.map((l) => ({ id: l, label: l })), answer: target,
        explanationJa: `${item.text} は「${target}」の おとで ${lastFocus ? "おわる" : "はじまる"}よ。${letterTip(item, target)}` };
    }
    case "spell":
      return { ...base, type, skill: "WRITING", promptJa: `「${item.ja}」を えいごで かいてみよう`, display: item.emoji,
        // 改善ループ 8: 文は 日本語だけだと 正しい 英語が いくつも ある（お手本と ちがえば まちがいに なる）→ 声を きいて 書く
        ...(item.text.includes(" ") ? { audioText: item.text } : {}),
        answer: item.text, explanationJa: `ただしい つづりは「${item.text}」。` };
    case "speak":
      return { ...base, type, skill: "SPEAKING", promptJa: "マイクを おして、まねして いってみよう", display: item.text, audioText: item.text,
        answer: item.text, explanationJa: `おてほんを よく きいて、もういちど！` };
  }
}

export interface TypesForOptions {
  /** 出す 相手の 段階（省略時は 項目の レッスンから） */
  band?: GradeBand;
  /**
   * れんしゅう（アリーナの「ひっき」・レッスンの れんしゅう）。3・4年は ここでだけ ことば 1つの つづりを 出す。
   * ゲート（まとめ・ボス）や 復習クエストでは false（つづりで 合否を きめない）
   */
  practice?: boolean;
}

/**
 * 項目の種類ごとに出題可能な形式（run10: データの 確認 scripts/lib/dataCheck.ts でも つかう）。
 * run19 P1: 学年の 段階で しぼる
 *  - listen（1・2年）: タイプ（spell）なし
 *  - letters（3・4年）: ことば（WORD）の つづりだけ、れんしゅうの ときだけ
 *  - write（5・6年）: いままでどおり（学校の 重要な ことば・文の つづり）
 */
export function typesFor(item: LearningItemDef, allowSpeak: boolean, opts: TypesForOptions = {}): QuestionType[] {
  const band = opts.band ?? gradeBand(item.lessonNo);
  const spellOk = band === "write" ? item.schoolCore : band === "letters" ? !!opts.practice && item.schoolCore && item.kind === "WORD" : false;
  const t: QuestionType[] = [];
  switch (item.kind) {
    case "WORD":
      // run19 P3: 絵に できない ことば（abstract・国旗・文字だけ）は 絵を えらぶ 問題に しない（音を きいて いみを えらぶ）
      if (canPicture(item)) t.push("listen_choose");
      t.push("meaning_choose");
      if (spellOk) t.push("spell");
      break;
    case "EXPRESSION":
      t.push("expression_choose");
      if (spellOk) t.push("spell");
      break;
    case "COMMAND":
      t.push("tpr_reflex");
      break;
    case "PHONICS":
      t.push("phonics_sound");
      break;
  }
  if (allowSpeak && item.kind !== "PHONICS") t.push("speak");
  return t;
}

// ---------------------------------------------------------------------------
// テスト（復習クエスト / まとめ / ボス / アリーナ / お宝）
// ---------------------------------------------------------------------------
export interface BuildTestOptions {
  seed: number;
  /** loop140: かなモードの 子（出題と さいてんで おなじ 値） */
  kana?: boolean;
  memories?: ReadonlyMap<string, MemoryState>;
  now?: Date;
  arenaMode?: ArenaMode;
  /** お宝アラート: 対象項目を固定 */
  fixedItemIds?: string[];
  /**
   * 改善ループ 4: 採点の とき、出題した 問題の audioKey（出題の じゅん）。アリーナは「いまの 忘れぐあい」で えらぶので、
   * こたえて いる あいだに 時間が たつ・もう きろくずみ だと べつの 問題に なり、正しい こたえが ❌ に なって いた。
   * 範囲の 中の ちがう 項目が そろって いる ときだけ つかう
   */
  askedKeys?: readonly string[];
  /**
   * loop147: まえの レッスンを みる いちばん 下（電波なしで ブラウザが つくった テスト。ブラウザに あった まえの レッスンだけ）。
   * さいてんの ときも おなじ 値で つくる（まえは サーバーが まえの ワールド ありで つくりなおし、選択肢と こたえの 記号が ずれて ×に なった）。
   * 範囲の はじめ より 上には しない。なし = 1（いままでどおり）
   */
  minLesson?: number;
}

/** askedKeys → 項目（数が ちがう・範囲の そと・かさなりが あれば undefined） */
function askedItems(pool: readonly LearningItemDef[], keys: readonly string[] | undefined, count: number): LearningItemDef[] | undefined {
  if (!keys?.length || keys.length !== count || new Set(keys).size !== count) return undefined;
  const byKey = new Map(pool.map((i) => [audioKeyOf(i.id), i]));
  const items = keys.flatMap((k) => byKey.get(k) ?? []);
  return items.length === count ? items : undefined;
}

/** 改善ループ 28: おなじ ことばが べつの 回にも ある とき（two は L8 と L10）、1つの テスト・クイズで 2回 きかない */
function onlyFresh(list: readonly LearningItemDef[], used: Set<string>): LearningItemDef[] {
  return list.filter((i) => {
    const k = `${i.kind}|${i.text.trim().toLowerCase()}`;
    return !used.has(k) && !!used.add(k);
  });
}

/** 改善ループ 180: おなじ つづりの ことば（vocab の rabbit と phonics の rabbit）は うしろへ。数が たりない ときだけ つかう */
function distinctTextFirst(list: readonly LearningItemDef[]): LearningItemDef[] {
  const seen = new Set<string>();
  const first: LearningItemDef[] = [];
  const later: LearningItemDef[] = [];
  for (const i of list) {
    const t = i.text.trim().toLowerCase();
    (seen.has(t) ? later : first).push(i);
    seen.add(t);
  }
  return [...first, ...later];
}

/** アリーナの モードに あう 形式（ミックス・はつおんは きまりなし） */
const MODE_TYPES: Partial<Record<ArenaMode, readonly QuestionType[]>> = {
  LISTENING: ["listen_choose", "tpr_reflex", "phonics_sound"],
  WRITING: ["spell", "expression_choose"],
};

/** じゅんばんを かえずに count こ えらぶ。wanted に あう ものを（あるだけ）半分 いじょう 入れる */
function atLeastHalf(ranked: readonly LearningItemDef[], count: number, wanted: (i: LearningItemDef) => boolean): LearningItemDef[] {
  const must = new Set(ranked.filter(wanted).slice(0, Math.ceil(count / 2)));
  let rest = count - must.size;
  return ranked.filter((i) => must.has(i) || rest-- > 0);
}

export function buildTestQuestions(a: AssessmentDef, o: BuildTestOptions): Question[] {
  const floor = typeof o.minLesson === "number" && Number.isInteger(o.minLesson) ? Math.min(Math.max(1, o.minLesson), a.rangeStart) : 1;
  const before = lookbackFloor;
  lookbackFloor = floor;
  try {
    return buildTestQuestionsInner(a, o);
  } finally {
    lookbackFloor = before;
  }
}

function buildTestQuestionsInner(a: AssessmentDef, o: BuildTestOptions): Question[] {
  const rng = seededRng(o.seed);
  const pool = itemsInRange(a.rangeStart, a.rangeEnd);
  const allowSpeak = o.arenaMode === "SPEAKING" || o.arenaMode === "MIXED";
  // run19 P1: テストを うける 子の 段階は 範囲の さいごの レッスンで きめる（ボス 1〜390 は 2年生の テスト）。
  // タイプ（spell）は 1・2年は なし、3・4年は アリーナの「ひっき」（れんしゅう）だけ。まとめ・ボスの 合否を つづりで きめない
  const opts: TypesForOptions = { band: gradeBand(a.rangeEnd), practice: o.arenaMode === "WRITING" };
  // 改善ループ 60: モードに あう 項目から えらぶ。まえは ぜんぶの 項目から えらんで いたので、「ひっき」の 12もんの うち
  // 書く もんだいは 1つ くらい（のこりは きく・めいれい・フォニックス）、「リスニング」の 4つに 1つは きく もんだいで なかった
  const fit = a.kind === "ARENA" && o.arenaMode ? MODE_TYPES[o.arenaMode] : undefined;
  const fits = fit ? pool.filter((i) => typesFor(i, false, opts).some((t) => fit.includes(t))) : pool;
  const from = fits.length >= a.questionCount ? fits : pool;
  const canSpell = (i: LearningItemDef) => typesFor(i, false, opts).includes("spell");
  const take = (ranked: LearningItemDef[]) => (o.arenaMode === "WRITING" ? atLeastHalf(ranked, a.questionCount, canSpell) : ranked.slice(0, a.questionCount));

  let chosen: LearningItemDef[];
  if (o.fixedItemIds?.length) {
    chosen = pool.filter((i) => o.fixedItemIds!.includes(i.id)).slice(0, a.questionCount);
  } else if (a.kind === "TREASURE" && askedItems(pool, o.askedKeys, o.askedKeys?.length ?? 0)) {
    chosen = askedItems(pool, o.askedKeys, o.askedKeys!.length)!.slice(0, a.questionCount);
  } else if (a.kind === "ARENA" && (o.memories || o.askedKeys?.length)) {
    // えらぶ ときに つかう 乱数の 数は 記憶に よらない（1項目 1こ）→ 問題だけ 入れかえても、選択肢の ならびは 出題と おなじ
    const picked = take(pickArenaItems(from, o.memories ?? new Map(), from.length, o.now ?? new Date(), rng));
    chosen = askedItems(pool, o.askedKeys, picked.length) ?? picked;
  } else {
    // 範囲内の各レッスンから均等に、学校頻出項目を優先して抽出
    const lessons = [...new Set(from.map((i) => i.lessonNo))];
    const perLesson = Math.max(1, Math.ceil(a.questionCount / lessons.length));
    const used = new Set<string>();
    chosen = lessons.flatMap((n) => {
      const li = from.filter((i) => i.lessonNo === n);
      const core = shuffle(li.filter((i) => i.schoolCore), rng);
      const rest = shuffle(li.filter((i) => !i.schoolCore), rng);
      const out: LearningItemDef[] = [];
      for (const i of [...core, ...rest]) if (out.length < perLesson) out.push(...onlyFresh([i], used));
      return out;
    });
    chosen = take(shuffle(chosen, rng));
  }

  return chosen.map((item, idx) => {
    let types = typesFor(item, allowSpeak, opts);
    const modeTypes = o.arenaMode && MODE_TYPES[o.arenaMode];
    if (modeTypes) types = types.filter((t) => modeTypes.includes(t));
    if (o.arenaMode === "WRITING" && types.includes("spell")) types = ["spell"]; // 改善ループ 60: 書ける ものは 書く
    if (o.arenaMode === "SPEAKING") types = ["speak"];
    // モードに あう 形式が ない（リスニングで 学校の 表現 など）→ ふつうの 形式。リスニングの ときは タイプに しない
    if (types.length === 0) types = typesFor(item, false, opts).filter((t) => o.arenaMode !== "LISTENING" || t !== "spell");
    const type = types[Math.floor(rng() * types.length)];
    return makeQuestion(item, type, pool, rng, idx, { lessonNo: a.rangeEnd, kana: !!o.kana });
  });
}

// ---------------------------------------------------------------------------
// 1日のレッスン構成（約25〜30分）
// ---------------------------------------------------------------------------
export type LessonStep =
  | { kind: "teacher_video"; minutes: number; script: string; videoUrl?: string }
  /** FINAL 5: game = 1〜4年の あそびかた（./variety.ts）。find の ときは findIds（え で さがす ことば。のこりは いつもの カード） */
  | { kind: "flashcards"; minutes: number; itemIds: string[]; game?: CardGame; findIds?: string[] }
  | { kind: "tpr"; minutes: number; itemIds: string[]; game?: TprGame }
  /** examples: フォーカスごとの ボタンの おてほん（focus と おなじ 順。run8: ブラウザに ワールドごとの 表を のせない ため ここで 作る）。spoken: words の 読み上げ（run10） */
  | { kind: "phonics"; minutes: number; focus: string[]; words: string[]; tipJa: string; examples?: string[]; spoken?: string[]; sounds?: string[] }
  /**
   * run19 P1: mode = その回の 学年の 段階での「かく」かわりの れんしゅう
   *  - listen（1・2年）: 「おとで えらぼう」— 日本語の いみを 見て、🔊で きいて あう 英文を えらぶ（listen）。タイプなし
   *  - word（3・4年）: ことば 1つを かく れんしゅう（wordItemIds）
   *  - sentence（5・6年）: 学校の 重要な 文を かく（いままでどおり）
   * mode が ない（古い 返事）ときは sentence
   */
  | { kind: "school_expressions"; minutes: number; itemIds: string[]; testPoints: string[]; mode?: SchoolStepMode; listen?: ListenPick[]; wordItemIds?: string[] }
  | { kind: "pronunciation"; minutes: number; itemIds: string[] }
  /** FINAL 5: show = クイズの 見せかた（boss_show は この 5かいの ことばから 出る） */
  | { kind: "quiz"; minutes: number; questions: Question[]; show?: QuizShow }
  | { kind: "speed_listening"; minutes: number; rounds: { rate: number; questions: Question[] }[] }
  | { kind: "conversation"; minutes: number; character: "haru" | "riko" | "kiko" | "birimo"; maxTurns: number }
  /** run19 P9: 5・6年の「きいて よもう」（その回の かいわを みじかい 文章と して きく／よむ ＋ しつもん 3つ。./passage.ts） */
  | PassageStep;

export type SchoolStepMode = "listen" | "word" | "sentence";
/** 「おとで えらぼう」の 1もん: ja の いみの 英文を、🔊の 選択肢（options）から えらぶ。answer = 正解の 項目 id */
export interface ListenPick { itemId: string; ja: string; answer: string; options: { id: string; text: string }[] }

export const schoolStepMode = (lessonNo: number): SchoolStepMode => {
  const b = gradeBand(lessonNo);
  return b === "listen" ? "listen" : b === "letters" ? "word" : "sentence";
};

/** 学校の 表現の ステップ（run19 P1: 学年の 段階で「かく」を かえる） */
function schoolStep(lesson: LessonDef, items: readonly LearningItemDef[]): Extract<LessonStep, { kind: "school_expressions" }> {
  const exprs = items.filter((i) => i.kind === "EXPRESSION");
  const base = { kind: "school_expressions" as const, minutes: 4, itemIds: exprs.map((i) => i.id), testPoints: lesson.school.testPoints };
  const mode = schoolStepMode(lesson.lessonNo);
  // 改善ループ 129: かく ステップ（L401〜）にも「おとで えらぼう」を つける。1・2年の 子（学年で きめた かなモード）は
  // タイプ しない きまり なので、画面が listen に かえる（まえは L401 から「ことばを かいてみよう」の 入力らんが 出て いた）
  const listen = schoolListenPicks(lesson, exprs);
  if (mode === "sentence") return { ...base, mode, ...(listen.length ? { listen } : {}) };
  if (mode === "word") {
    const words = items.filter((i) => i.kind === "WORD");
    const core = words.filter((i) => i.schoolCore);
    return { ...base, mode, wordItemIds: (core.length ? core : words).slice(0, 2).map((i) => i.id), ...(listen.length ? { listen } : {}) };
  }
  return { ...base, mode, listen };
}

/** 学校の 重要な 表現（なければ さいしょの 3つ）を、その回と まえの 回の 表現から 3択で（「おとで えらぼう」） */
function schoolListenPicks(lesson: LessonDef, exprs: readonly LearningItemDef[]): ListenPick[] {
  const rng = seededRng(hashSeed(`school-listen:${lesson.lessonNo}`));
  const targets = (exprs.some((e) => e.schoolCore) ? exprs.filter((e) => e.schoolCore) : exprs).slice(0, 3);
  const earlier = itemsInRange(Math.max(1, lesson.lessonNo - 29), lesson.lessonNo - 1).filter((i) => i.kind === "EXPRESSION");
  const listen = targets.map((t) => {
    const others = distractors(t, exprs, 2, rng);
    if (others.length < 2) others.push(...distractors(t, earlier, 2 - others.length, rng, others));
    const options = shuffle([t, ...others], rng).map((o) => ({ id: o.id, text: o.text }));
    return { itemId: t.id, ja: t.ja, answer: t.id, options };
  }).filter((p) => p.options.length >= 2);
  return listen;
}

/**
 * FINAL 5: カードの ステップ。find（おとを きいて えを さがす）は え に できて、えが かさならない ことばが 3つ いじょう あるとき だけ
 * （FIND_MAX まで。のこりの ことばは いつもの カードで みる）。たりなければ いつもの カード
 */
function flashcardStep(allIds: string[], items: readonly LearningItemDef[], game: CardGame): Extract<LessonStep, { kind: "flashcards" }> {
  // 改善ループ 177: めいれいと ことばが おなじ 英語（L27 run・swim・dance）なら カードは 1まい（めいれいを のこす）
  const texts = new Set<string>();
  const itemIds = allIds.filter((id) => {
    const t = items.find((i) => i.id === id)?.text.trim().toLowerCase().replace(/[.!?]+$/, "");
    if (!t) return true;
    if (texts.has(t)) return false;
    texts.add(t);
    return true;
  });
  const base = { kind: "flashcards" as const, minutes: 4, itemIds };
  if (game === "mystery") return { ...base, game };
  if (game !== "find") return base;
  const seen = new Set<string>();
  const chosen: LearningItemDef[] = [];
  const findIds: string[] = [];
  for (const id of itemIds) {
    const it = items.find((i) => i.id === id);
    const key = emojiKey(it?.emoji);
    if (!it || !canPicture(it) || !key || seen.has(key)) continue;
    // 改善ループ 28: どちらの ことばにも みえる 絵（birthday 🥳 と party 🎉）は いっしょに ならべない（あとの ことばは いつもの カードで）
    if (chosen.some((c) => pictureClash(it.text, c.emoji) || pictureClash(c.text, it.emoji))) continue;
    // 改善ループ 177: ことばが べつの めいれいの なかに ある（📄 paper と ✂️ Cut the paper.）と、きいて えらぶ とき どちらも あう
    if (chosen.some((c) => wordInside(it.text, c.text) || wordInside(c.text, it.text))) continue;
    seen.add(key);
    chosen.push(it);
    findIds.push(id);
    if (findIds.length >= FIND_MAX) break;
  }
  return findIds.length >= FIND_MIN ? { ...base, game, findIds } : base;
}

/** 改善ループ 177: short が long の なかに ひとつの ことばとして ある（大文字・小文字・おわりの 記号は みない） */
export function wordInside(short: string, long: string): boolean {
  const norm = (s: string) => ` ${s.toLowerCase().replace(/[^a-z0-9' ]+/g, " ").replace(/\s+/g, " ").trim()} `;
  const a = norm(short), b = norm(long);
  if (a.trim() === "" || a === b) return false;
  // 改善ループ 179: 複数形（apple と Eat the apples.・box と boxes・baby と babies）も おなじ ことば
  const stem = a.trimEnd();
  const forms = [a, `${stem}s `, `${stem}es `];
  if (/[^aeiou]y$/.test(stem)) forms.push(`${stem.slice(0, -1)}ies `);
  return forms.some((f) => b.includes(f));
}

export const SPEED_ROUNDS = [0.8, 1.0, 1.2] as const;

function withTeacherVideo(lessonNo: number): { videoUrl?: string } {
  const url = teacherVideoUrl(lessonNo);
  return url ? { videoUrl: url } : {};
}

/** run19 P9: レッスンの クイズの 数（1〜4年 8問・5・6年 10問。項目が すくない ときは その 数） */
export const quizSize = (lessonNo: number) => (gradeBand(lessonNo) === "write" ? 10 : 8);

/** まえの 何レッスンから まぜるか（オフラインの lib/offline/lesson.ts も おなじ だけ 読みこむ） */
export const MIX_BACK = 10;

/**
 * 改善ループ 29: フォニックスの 問題が 3つ いじょう あって こたえが ぜんぶ おなじ（L64 は sh・sh・sh）だと、きかないで おなじ ところを おせば 正解に なる。
 * さいごの 1つを、まえの 10 レッスンの「おなじ 問いかたで こたえが ちがう」ことばに かえる。
 * 改善ループ 30: おなじ 問いかたが なければ ほかの 問いかたの ことばに（はじめて ならう 形の 回）。5つ いじょう おなじ ときは 2つ（L35 は a が 6回）
 */
function mixPhonics(lesson: LessonDef, questions: Question[], pool: readonly LearningItemDef[], seed: number, kana = false): Question[] {
  const right = (q: Question) => q.choices?.find((c) => c.id === q.answer)?.label;
  const ph = questions.filter((q) => q.type === "phonics_sound");
  const last = ph.at(-1);
  if (!last || ph.length < 3 || ph.some((q) => right(q) !== right(last))) return questions;
  const asked = new Set(questions.map((q) => q.audioText?.toLowerCase()));
  const rng = seededRng(seed + 290_000);
  const spots = ph.slice(ph.length >= 5 ? -2 : -1).map((q) => questions.indexOf(q));
  const before = shuffle(itemsInRange(Math.max(1, lesson.lessonNo - MIX_BACK), lesson.lessonNo - 1).filter((i) => i.kind === "PHONICS" && !asked.has(i.text.toLowerCase())), rng);
  const out = [...questions];
  for (const same of [true, false]) {
    for (const it of before) {
      if (!spots.length) return out;
      if (asked.has(it.text.toLowerCase())) continue;
      const q = makeQuestion(it, "phonics_sound", pool, rng, spots[spots.length - 1], { lessonNo: lesson.lessonNo, kana });
      if ((same && q.promptJa !== last.promptJa) || right(q) === right(last)) continue;
      out[spots.pop()!] = q;
      asked.add(it.text.toLowerCase());
    }
  }
  return out;
}

/** loop140: opts.kana = かなモードの 子（1・2年）に 出す（kanaSafeQuestion）。省略時は いままでどおり */
export function buildLessonFlow(lesson: LessonDef, seed = lesson.lessonNo, opts: { kana?: boolean } = {}): LessonStep[] {
  const kana = !!opts.kana;
  const rng = seededRng(seed);
  const items = itemsOfLesson(lesson);
  const ids = (k: LearningItemDef["kind"]) => items.filter((i) => i.kind === k).map((i) => i.id);
  // 反射クイズのプールは「当日 + 直前4レッスン」（ずっと同じ4択にならないように）
  const reflexPool = itemsInRange(Math.max(1, lesson.lessonNo - 4), lesson.lessonNo).filter((i) => i.kind !== "PHONICS" && i.kind !== "EXPRESSION");
  const todays = items.filter((i) => i.kind === "WORD" || i.kind === "COMMAND");

  const older = gradeBand(lesson.lessonNo) === "write";
  const variety = lessonVariety(lesson.lessonNo);
  // FINAL 5: 5かいめごとの「ボス クイズショー」は この 5かいの ことばから（きょうの ことば 半分 ＋ まえの 4かい 半分）
  const reviewPool = variety.quiz === "boss_show" ? itemsInRange(Math.max(1, lesson.lessonNo - BOSS_SHOW_EVERY + 1), lesson.lessonNo - 1) : [];
  const quizPool = reviewPool.length ? [...reviewPool, ...items] : items;
  const quizItems = reviewPool.length
    ? (() => {
      const half = Math.ceil(quizSize(lesson.lessonNo) / 2);
      const today = onlyFresh(distinctTextFirst(shuffle(items, rng)), new Set()).slice(0, half);
      const asked = new Set<string>();
      onlyFresh(today, asked);
      const todayTexts = new Set(today.map((i) => i.text.trim().toLowerCase()));
      const rv = distinctTextFirst(shuffle(reviewPool, rng));
      const rvOrdered = [...rv.filter((i) => !todayTexts.has(i.text.trim().toLowerCase())), ...rv.filter((i) => todayTexts.has(i.text.trim().toLowerCase()))];
      const review = onlyFresh(rvOrdered, asked).slice(0, quizSize(lesson.lessonNo) - today.length);
      return shuffle([...today, ...review], rng);
    })()
    : onlyFresh(distinctTextFirst(shuffle(items, rng)), new Set()).slice(0, quizSize(lesson.lessonNo));
  // run19 P9: 5・6年は 絵を えらぶ 問題ばかりに しない（絵に できる ことばも 2問に 1問は「きいて いみを えらぶ」）
  const quizType = (it: LearningItemDef, i: number): QuestionType => {
    const types = typesFor(it, false);
    if (older && types[0] === "listen_choose" && i % 2 === 1 && types.includes("meaning_choose")) return "meaning_choose";
    return types[0];
  };
  const passage = buildPassage(lesson, (n) => getLesson(n)?.conversation?.sceneJa, { kana });
  return [
    // run8 P9: content/teacher-videos.json に 動画が つないで あれば その URL（なければ バーチャル先生）
    { kind: "teacher_video", minutes: 3, script: lesson.teacherScript, ...withTeacherVideo(lesson.lessonNo) },
    flashcardStep([...ids("COMMAND"), ...ids("WORD")], items, variety.cards),
    { kind: "tpr", minutes: 4, itemIds: ids("COMMAND"), ...(variety.tpr === "emma_says" && ids("COMMAND").length >= 2 ? { game: "emma_says" as const } : {}) },
    { kind: "phonics", minutes: 5, focus: lesson.phonics.focus, words: lesson.phonics.words, tipJa: lesson.phonics.tipJa, sounds: lesson.phonics.sounds,
      examples: lesson.phonics.focus.map((f) => focusExampleWord(f, lesson.phonics.words)),
      // run10: ことばの ボタンで 読み上げる 文字（数・年号は 英語の 読みかた。words と おなじ 順）
      spoken: lesson.phonics.words.map((w) => spokenPhonicsWord(w, lesson.phonics.focus, lesson.phonics.words)) },
    schoolStep(lesson, items),
    ...(passage ? [passage] : []),
    { kind: "pronunciation", minutes: 3, itemIds: [...ids("WORD").slice(0, 3), ...ids("EXPRESSION").slice(0, 1)] },
    { kind: "quiz", minutes: 4, questions: mixPhonics(lesson, quizItems.map((it, i) => makeQuestion(it, quizType(it, i), quizPool, rng, i, { kana })), quizPool, seed, kana),
      ...(variety.quiz !== "check" && (variety.quiz !== "boss_show" || reviewPool.length) ? { show: variety.quiz } : {}) },
    {
      kind: "speed_listening",
      minutes: 3,
      rounds: SPEED_ROUNDS.map((rate, r) => ({
        rate,
        questions: shuffle(todays, rng).slice(0, 4).map((it, i) => {
          const q = makeQuestion(it, it.kind === "COMMAND" ? "tpr_reflex" : "listen_choose", reflexPool, rng, r * 10 + i, { kana });
          // loop141: かなモードの 子（1・2年）は L401〜 でも「きこえた ことばは どれ？」（4つの 🔊 を きいて くらべる）に なる → ながい 時間
          const read = (gradeBand(lesson.lessonNo) === "listen" || kana === true) && q.type !== "listen_choose";
          return { ...q, playbackRate: rate, timeLimitMs: Math.round((read ? SPEED_READ_MS : SPEED_MS) / rate) };
        }),
      })),
    },
    // さいごに AIキャラと かいわ（相手は レッスンごとに Haru → Riko → Kiko → Birimo。その回の 台本で 話す キャラから）。会話データのある レッスンだけ
    ...(lesson.conversation
      ? [{ kind: "conversation" as const, minutes: 3, character: pickConversationPartner(lesson.lessonNo, lesson.conversation), maxTurns: conversationMaxTurns(lesson.conversation) }]
      : []),
  ];
}
