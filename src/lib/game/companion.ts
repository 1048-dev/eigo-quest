/**
 * 相棒ビリモのセリフ選び（純粋関数）。
 * 冒険の状況（今日のクエスト・連続日数・お宝アラート・苦手な力）から、子どもが次にやることが分かる一言を返す。
 */
import { CURRICULUM_RULES } from "@/lib/domain/config";
import type { Skill } from "@/lib/domain/types";

/** Lesson 1 の タイトル（ここで カリキュラム ぜんぶを よまない ように 文字で。テストで 一致を たしかめる） */
export const LESSON1_PHRASE = "Hello! I'm Haru.";

export type Mood ="happy" | "excited" | "sleepy" | "cheer" | "worried";

export interface CompanionInput {
  playerName: string;
  streakDays: number;
  coins: number;
  lessonsCleared: number;
  /** マップの現在ノード */
  current?: { type: "LESSON" | "CHECK" | "MINI" | "BOSS"; status: string; lessonNo: number } | null;
  hasTreasureAlert?: boolean;
  /** 改善ループ 58: きょうの 復習クエストに いちど ちょうせんして、まだ ごうかく して いない（「1かいで クリア」の 30コインは もう ない） */
  questTried?: boolean;
  /** 改善ループ 52: おうちの方の「1日の 回数」を つかいきった */
  dayDone?: boolean;
  /** ダッシュボード用: まちがえて いる 力（なければ null） */
  weakestSkill?: Skill | null;
  /** 改善ループ 124: ステータスの 画面（まちがえて いる 力が ない ときの ことばが ちがう） */
  status?: boolean;
  /** 0〜23 */
  hour?: number;
  /** run20 D: 小1・小2（かなモード）。ひらがな・カタカナ だけの セリフに する */
  kana?: boolean;
  /** 改善ループ 127: 文の えらびかた（useK()。3〜6年は 学校で ならった 漢字だけ）。なければ kana で えらぶ */
  pick?: (kanji: string, kana: string) => string;
}

export interface CompanionLine {
  text: string;
  mood: Mood;
}

/** [漢字あり, かな だけ]（かなモードは 小1・小2 用） */
const SKILL_TIPS: Record<Skill, readonly [string, string]> = {
  SCHOOL_TEST: ["学校テストの力は まだまだ のびるビリ！文のはじめの大文字に気をつけようビリ。", "がっこうの えいごは まだまだ のびるビリ！レッスンの ぶんを こえに だして いってみると つよく なるビリ。"],
  PHONICS: ["フォニックスをきたえようビリ！音をつなげて読むとどんどん強くなるビリ。", "フォニックスを きたえようビリ！おとを つなげて よむと どんどん つよく なるビリ。"],
  LISTENING: ["リスニングの反射神経をきたえるなら、スピードリスニングがおすすめビリ！", "きく ちからを きたえるなら、スピードリスニングが おすすめビリ！"],
  SPEAKING: ["発音にチャレンジビリ！マイクにむかって大きな声で言ってみてビリ。", "はつおんに チャレンジビリ！マイクに むかって おおきな こえで いってみてビリ。"],
  VOCABULARY: ["ことばをもっと集めようビリ！アリーナでわすれかけの単語をつかまえるビリ。", "ことばを もっと あつめようビリ！アリーナで わすれかけの たんごを つかまえるビリ。"],
  WRITING: ["書く力をみがこうビリ！4本線の3本目に文字をのせるのがコツビリ。", "えいごの もじに なれようビリ！アルファベットを よく みて おぼえるのが コツビリ。"],
};

/** さいしょの ボスを たおした（＝アリーナが ひらいて いる）と いえる クリアの 数 */
export const arenaSurelyOpen = (lessonsCleared: number) => lessonsCleared > CURRICULUM_RULES.bossEvery;
/** 改善ループ 54: アリーナが まだ ひらいて いない 子（はじめの 1か月）に「アリーナで」と いわない */
const VOCABULARY_TIP_EARLY = ["ことばをもっと集めようビリ！まえのレッスンをもういちどやると、わすれかけの単語を思い出せるビリ。", "ことばを もっと あつめようビリ！まえの レッスンを もういちど やると、わすれかけの たんごを おもいだせるビリ。"] as const;

export function companionLine(i: CompanionInput): CompanionLine {
  const name = i.playerName;
  const k = i.pick ?? ((kanji: string, kana: string) => (i.kana ? kana : kanji));
  if (i.hasTreasureAlert) {
    return { mood: "excited", text: k(`${name}、お宝のにおいがするビリ！わすれかけの単語をクリアするとコイン2倍ビリ！`, `${name}、おたからの においが するビリ！わすれかけの たんごを クリアすると コイン2ばいビリ！`) };
  }
  const c = i.current;
  if (c?.status === "WAIT_TOMORROW") {
    return { mood: "sleepy", text: k(`今日の冒険はここまでビリ…。あしたの復習クエストに一発合格すると30コインもらえるビリ！`, `きょうの ぼうけんは ここまでビリ…。あしたの ふくしゅうクエストに 1かいで ごうかく すると 30コイン もらえるビリ！`) };
  }
  if (c?.type === "LESSON" && i.dayDone) {
    return { mood: "sleepy", text: k(`今日のレッスンはここまでビリ！よくがんばったビリ。またあした探検しようビリ！`, `きょうの レッスンは ここまでビリ！よく がんばったビリ。また あした たんけん しようビリ！`) };
  }
  if (c?.type === "BOSS") {
    return { mood: "excited", text: k(`ついにボスのいる遺跡ビリ！1〜${c.lessonNo}の総まとめ、みんなの力をあわせてたおすビリ！`, `ついに ボスの いる いせきビリ！1〜${c.lessonNo}の そうまとめ、みんなの ちからを あわせて たおすビリ！`) };
  }
  if (c?.type === "MINI") {
    return { mood: "cheer", text: k(`宝箱のまとめテストビリ！何回でもちょうせんできるから、こわくないビリ。`, `たからばこの まとめテストビリ！なんかいでも ちょうせん できるから、こわくないビリ。`) };
  }
  if (c?.type === "CHECK" && i.questTried) {
    return { mood: "cheer", text: k(`Lesson ${c.lessonNo} の復習クエストにもう一度ちょうせんビリ！こんどはきっとできるビリ！`, `Lesson ${c.lessonNo} の ふくしゅうクエストに もういちど ちょうせんビリ！こんどは きっと できるビリ！`) };
  }
  if (c?.type === "CHECK") {
    return { mood: "cheer", text: k(`Lesson ${c.lessonNo} の復習クエストビリ！おぼえてるかな？一発クリアで30コイン、いちばんお得ビリ！`, `Lesson ${c.lessonNo} の ふくしゅうクエストビリ！おぼえてるかな？1かいで クリアすると 30コイン、いちばん おとくビリ！`) };
  }
  if (i.weakestSkill) {
    const tip = i.weakestSkill === "VOCABULARY" && !arenaSurelyOpen(i.lessonsCleared) ? VOCABULARY_TIP_EARLY : SKILL_TIPS[i.weakestSkill];
    return { mood: "worried", text: k(tip[0], tip[1]) };
  }
  if (i.status && i.lessonsCleared > 0) {
    return { mood: "happy", text: k("レッスンをするたびに力がのびるビリ！わすれかけた言葉は復習クエストで思い出せるビリ。", "レッスンを するたびに ちからが のびるビリ！わすれかけた ことばは ふくしゅうクエストで おもいだせるビリ。") };
  }
  // 改善ループ 56: 7日めからは まいにち おなじ ことばで、きょう なにを するか いわなかった → きょうの レッスンも いう
  if (i.streakDays >= 7 && c?.type === "LESSON") {
    return { mood: "happy", text: k(`${i.streakDays}日れんぞくビリ！${name}はほんものの冒険者ビリ！今日は Lesson ${c.lessonNo} を探検するビリ！`, `${i.streakDays}にち れんぞくビリ！${name}は ほんものの ぼうけんしゃビリ！きょうは Lesson ${c.lessonNo} を たんけん するビリ！`) };
  }
  if (i.streakDays >= 7) {
    return { mood: "happy", text: k(`${i.streakDays}日れんぞくビリ！${name}はほんものの冒険者ビリ！`, `${i.streakDays}にち れんぞくビリ！${name}は ほんものの ぼうけんしゃビリ！`) };
  }
  if (i.lessonsCleared === 0) {
    // 改善ループ 1: Lesson 1 の 中身（タイトル）と そろえる（tests/companion.test.ts が getLesson(1) と くらべる）
    return { mood: "happy", text: k(`${name}、冒険のはじまりビリ！まずは Lesson 1 で「${LESSON1_PHRASE}」のあいさつをおぼえるビリ！`, `${name}、ぼうけんの はじまりビリ！まずは Lesson 1 で「${LESSON1_PHRASE}」の あいさつを おぼえるビリ！`) };
  }
  if (c?.type === "LESSON") {
    const greet = i.hour != null && i.hour < 11 ? "おはようビリ！" : i.hour != null && i.hour >= 18 ? "こんばんはビリ！" : "やあビリ！";
    return { mood: "happy", text: k(`${greet} 今日は Lesson ${c.lessonNo} を探検するビリ。30分でクリアできるビリ！`, `${greet} きょうは Lesson ${c.lessonNo} を たんけん するビリ。30ぷんで クリア できるビリ！`) };
  }
  return { mood: "happy", text: k(`いつでもアリーナでコインをかせげるビリ！いまは ${i.coins} コイン持ってるビリ。`, `いつでも アリーナで コインを かせげるビリ！いまは ${i.coins} コイン もってるビリ。`) };
}

/** 召喚（ガチャ）で モンスターが 出た ときの ひとこと。改善ループ 55: まえは 2かいめの モンスターにも「あたらしい なかま」と いって いた */
export function summonedLine(i: { stars: number; isNew: boolean; kana: boolean; pick?: (kanji: string, kana: string) => string }): string {
  const k = i.pick ?? ((kanji: string, kana: string) => (i.kana ? kana : kanji));
  if (i.stars >= 3) return k("すごいビリ！！ものすごく強いモンスターが来たビリ！", "すごいビリ！！ものすごく つよい モンスターが きたビリ！");
  if (i.isNew) return k("新しいなかまビリ！英単語もいっしょに覚えるビリ！", "あたらしい なかまビリ！えいたんごも いっしょに おぼえるビリ！");
  return k("また会えたビリ！英単語をもう一度きいてみようビリ！", "また あえたビリ！えいたんごを もういちど きいてみようビリ！");
}

/** オフラインモード（内蔵データで表示中）のセリフ。こわがらせず、そのまま遊べることを伝える */
export const OFFLINE_LINE: CompanionLine = {
  mood: "happy",
  text: "いまは おためしモードで あそべるビリ！Lesson 1 から ぼうけんしてみようビリ！",
};
