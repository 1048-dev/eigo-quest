/**
 * 改善ループ 126（オーナーの きめた こと 12/22）: 小3〜6 の 子には「学校で もう ならった 漢字」だけ 見せる。
 *   ならった 漢字 = ひとつ 下の 学年までの 漢字 ＋ 2学期（9月）からは じぶんの 学年の 漢字。
 *   画面の 文は `k("漢字の 文", "かなの ぶん")` で 2 とおり ある ので、漢字の 文に まだ ならって いない 漢字が
 *   1 つでも あれば かなの 文に する（文の とちゅうで 漢字と かなを まぜない）。
 *
 * 学年別漢字配当表（2020年度からの 1,026 字）: https://ja.wikipedia.org/wiki/学年別漢字配当表
 */
import { localDate } from "@/lib/domain/dates";
import { KANJI_RE_G } from "./index";
import { isPictureEmoji } from "@/lib/curriculum/emoji";

export const GRADE_KANJI: readonly string[] = [
  "一右雨円王音下火花貝学気九休玉金空月犬見五口校左三山子四糸字耳七車手十出女小上森人水正生青夕石赤千川先早草足村大男竹中虫町天田土二日入年白八百文木本名目立力林六",
  "引羽雲園遠何科夏家歌画回会海絵外角楽活間丸岩顔汽記帰弓牛魚京強教近兄形計元言原戸古午後語工公広交光考行高黄合谷国黒今才細作算止市矢姉思紙寺自時室社弱首秋週春書少場色食心新親図数西声星晴切雪船線前組走多太体台地池知茶昼長鳥朝直通弟店点電刀冬当東答頭同道読内南肉馬売買麦半番父風分聞米歩母方北毎妹万明鳴毛門夜野友用曜来里理話",
  "悪安暗医委意育員院飲運泳駅央横屋温化荷界開階寒感漢館岸起期客究急級宮球去橋業曲局銀区苦具君係軽血決研県庫湖向幸港号根祭皿仕死使始指歯詩次事持式実写者主守取酒受州拾終習集住重宿所暑助昭消商章勝乗植申身神真深進世整昔全相送想息速族他打対待代第題炭短談着注柱丁帳調追定庭笛鉄転都度投豆島湯登等動童農波配倍箱畑発反坂板皮悲美鼻筆氷表秒病品負部服福物平返勉放味命面問役薬由油有遊予羊洋葉陽様落流旅両緑礼列練路和",
  "愛案以衣位茨印英栄媛塩岡億加果貨課芽賀改械害街各覚潟完官管関観願岐希季旗器機議求泣給挙漁共協鏡競極熊訓軍郡群径景芸欠結建健験固功好香候康佐差菜最埼材崎昨札刷察参産散残氏司試児治滋辞鹿失借種周祝順初松笑唱焼照城縄臣信井成省清静席積折節説浅戦選然争倉巣束側続卒孫帯隊達単置仲沖兆低底的典伝徒努灯働特徳栃奈梨熱念敗梅博阪飯飛必票標不夫付府阜富副兵別辺変便包法望牧末満未民無約勇要養浴利陸良料量輪類令冷例連老労録",
  "圧囲移因永営衛易益液演応往桜可仮価河過快解格確額刊幹慣眼紀基寄規喜技義逆久旧救居許境均禁句型経潔件険検限現減故個護効厚耕航鉱構興講告混査再災妻採際在財罪殺雑酸賛士支史志枝師資飼示似識質舎謝授修述術準序招証象賞条状常情織職制性政勢精製税責績接設絶祖素総造像増則測属率損貸態団断築貯張停提程適統堂銅導得毒独任燃能破犯判版比肥非費備評貧布婦武復複仏粉編弁保墓報豊防貿暴脈務夢迷綿輸余容略留領歴",
  "胃異遺域宇映延沿恩我灰拡革閣割株干巻看簡危机揮貴疑吸供胸郷勤筋系敬警劇激穴券絹権憲源厳己呼誤后孝皇紅降鋼刻穀骨困砂座済裁策冊蚕至私姿視詞誌磁射捨尺若樹収宗就衆従縦縮熟純処署諸除承将傷障蒸針仁垂推寸盛聖誠舌宣専泉洗染銭善奏窓創装層操蔵臓存尊退宅担探誕段暖値宙忠著庁頂腸潮賃痛敵展討党糖届難乳認納脳派拝背肺俳班晩否批秘俵腹奮並陛閉片補暮宝訪亡忘棒枚幕密盟模訳郵優預幼欲翌乱卵覧裏律臨朗論",
];

/** 漢字 → ならう 学年（1〜6）。表に ない 漢字は undefined（中学 いこう） */
const GRADE_OF = new Map<string, number>();
GRADE_KANJI.forEach((s, i) => { for (const ch of s) GRADE_OF.set(ch, i + 1); });

export const kanjiGrade = (ch: string): number | undefined => GRADE_OF.get(ch);

/** 2学期（9月〜3月）なら じぶんの 学年の 漢字も ならった ことに する */
export function inSecondTermOrLater(now = new Date()): boolean {
  const m = Number(localDate(now).split("-")[1]);
  return m >= 9 || m <= 3;
}

/** その 学年の 子が いま 読める いちばん 上の 学年の 漢字（小3 の 4〜8月 = 2・9月から = 3） */
export function maxKanjiGrade(schoolGrade: number, now = new Date()): number {
  return Math.min(6, inSecondTermOrLater(now) ? schoolGrade : schoolGrade - 1);
}

/** 文の 漢字が ぜんぶ ならった 漢字か（「々」は まえの 字と おなじ あつかい） */
export function kanjiAllLearned(text: string, maxGrade: number): boolean {
  for (const ch of text.match(KANJI_RE_G) ?? []) {
    if (ch === "々") continue;
    const g = GRADE_OF.get(ch);
    if (g === undefined || g > maxGrade) return false;
  }
  return true;
}

/**
 * 子どもの 画面の 文を えらぶ: かなモード → かな。学年が わかる 小3〜6 → ならった 漢字だけ なら 漢字の 文、
 * そうで なければ かなの 文。学年が わからない → 漢字の 文（いままでどおり）。
 */
export function pickForGrade(kana: boolean, schoolGrade: number | null | undefined, kanji: string, kanaText: string, now = new Date()): string {
  if (kana) return kanaText;
  if (typeof schoolGrade !== "number" || !Number.isFinite(schoolGrade)) return kanji;
  return kanjiAllLearned(kanji, maxKanjiGrade(schoolGrade, now)) ? kanji : kanaText;
}

/**
 * loop133: AI が つくった 日本語（かなの 文が ない）を その 子に 見せて よいか。だめなら undefined（出さない）。
 *  かなモード → 漢字が 1 つでも あれば だめ。小3〜6 → ならった 漢字だけ なら よい。学年が わからない → そのまま
 */
export function aiJaForChild(text: string | undefined, kana: boolean, schoolGrade: number | null | undefined, now = new Date()): string | undefined {
  if (!text) return undefined;
  if (kana) return kanjiAllLearned(text, 0) ? text : undefined;
  if (typeof schoolGrade !== "number" || !Number.isFinite(schoolGrade)) return text;
  return kanjiAllLearned(text, maxKanjiGrade(schoolGrade, now)) ? text : undefined;
}

/**
 * loop138: 書く 問題の 採点の ことば（AI の ことばは「ひらがな多め」と たのむ だけ）を その 子の 学年で 見る。
 * まだ ならって いない 漢字が あれば、かなの みじかい ことばに（かいわの AI と おなじ aiJaForChild）
 */
export function writtenFeedbackForChild(res: { verdict?: string; feedbackJa: string }, kana: boolean, schoolGrade: number | null | undefined, now = new Date(), toGrade?: (t: string) => string): string {
  // loop148: 小3〜6 は まだ ならって いない 漢字の ことばを さきに よみに（まえは 1 語で AI の ことばが まるごと きまった 文に なった）
  const ok = aiJaForChild(res.feedbackJa && toGrade ? toGrade(res.feedbackJa) : res.feedbackJa, kana, schoolGrade, now);
  if (ok !== undefined) return ok;
  if (!res.feedbackJa) return "";
  return res.verdict === "PASS" ? "よく かけたね！" : res.verdict === "RETRY" ? "おしい！ もういちど かいてみよう。" : "もういちど かいてみよう！";
}

/**
 * loop138: 1・2年（かなモード）の 子が L401〜 に すすんだ とき、レッスンの 中身の 日本語（エマの 字幕・かいわの やく・
 * ことばの いみ など。かなの 書きかえは ない）に 漢字が あれば その 文を 出さない（英語・絵・声は そのまま）。
 * かなモード で ない 子（3〜6年・学年が わからない）は そのまま。
 */
export function contentJaForChild(text: string | undefined, kana: boolean): string | undefined {
  if (!kana || !text) return text;
  return kanjiAllLearned(text, 0) ? text : "";
}

/**
 * loop139: クイズ・テストの 選択肢（見せる 文字だけ。こたえの id・label は かえない）。
 * かなモードの 子の「うごきを えらぼう」（tpr_reflex「🍽️ 大きく ひとくち たべて。」）は 漢字が あれば 絵だけ
 * （4つの 絵は かならず ちがう ＝ questions.ts の run19 の きまり）。ほかは そのまま。
 */
export function choiceLabelForChild(label: string, type: string, kana: boolean): string {
  if (!kana || type !== "tpr_reflex" || kanjiAllLearned(label, 0)) return label;
  const sp = label.indexOf(" ");
  const pic = sp > 0 ? label.slice(0, sp).trim() : "";
  // loop140: 1️⃣ の ような キーキャップも 絵（isPictureEmoji）。まえは Extended_Pictographic だけで、漢字の 文が のこった
  return pic && isPictureEmoji(pic) ? pic : label;
}

/** loop139: 漢字の ある きまった 問題文の かな（L631〜 の フォニックス など。声には ならない 文） */
const PROMPT_KANA: Record<string, string> = {
  "英語で なんと よむ？": "えいごで なんと よむ？",
  "空港の 数字。英語で なんと よむ？": "くうこうの すうじ。えいごで なんと よむ？",
  "数と たんいの 読みかた。英語で どう よむ？": "かずと たんいの よみかた。えいごで どう よむ？",
  "大きな 数と わりあい。英語で どう よむ？": "おおきな かずと わりあい。えいごで どう よむ？",
  "苦手な 音の 総点検。きこえた ことばは どれ？": "にがてな おとの おさらい。きこえた ことばは どれ？",
  "音の ことば。この 場面の 音は どれ？": "おとの ことば。この ばめんの おとは どれ？",
  "英語で いうと、つよく よむ ところは どれ？": "えいごで いうと、つよく よむ ところは どれ？",
  "英語に なった 日本語。英語の つづりは どれ？": "えいごに なった にほんご。えいごの つづりは どれ？",
  "アメリカ英語の やわらかい t。きこえる 音に ちかいのは どれ？": "アメリカの えいごの やわらかい t。きこえる おとに ちかいのは どれ？",
};
export const PROMPT_KANA_FALLBACK = "あう ものを えらぼう！";

/** loop140: かなモードの 子に そのまま（または きまった かなの 文で）見せられる 問題文か。だめなら サーバーで 問題を かえる（questions.ts） */
export function promptOkForKana(prompt: string | undefined): boolean {
  return !prompt || kanjiAllLearned(prompt, 0) || prompt in PROMPT_KANA;
}

/** loop139: かなモードの 子に 見せる 問題文。漢字が あれば きまった かなの 文（なければ みじかい かなの ことば） */
export function promptJaForChild(prompt: string | undefined, kana: boolean): string | undefined {
  if (!kana || !prompt || kanjiAllLearned(prompt, 0)) return prompt;
  return PROMPT_KANA[prompt] ?? PROMPT_KANA_FALLBACK;
}
