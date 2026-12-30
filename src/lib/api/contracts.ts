/**
 * API の「契約」= サーバー（route.ts）とフロント（page.tsx）が共有する唯一のデータ定義。
 *
 * - ルートは `satisfies XxxResponse` で、この形どおりに返していることを型でチェックする。
 * - フロントは `apiGet(url, XxxSchema)` で受け取り、zod で検証する。
 *   各フィールドに `.catch(デフォルト)` を付けているので、
 *   空のレスポンス・壊れたJSON・項目の欠け・型違いがあっても、必ず「安全なデフォルト値」に置き換わる。
 *   → 画面側で `undefined.map` のような TypeError が起きない。
 */
import { z } from "zod";
import { AVATAR_CHARACTERS } from "@/lib/domain/avatars";
import { clipUnits } from "@/lib/domain/clipAnswer";

// ---------------------------------------------------------------------------
// 部品
// ---------------------------------------------------------------------------
const str = (d = "") => z.string().catch(d);
const num = (d = 0) => z.number().finite().catch(d);
const bool = (d = false) => z.boolean().catch(d);

/** 配列: 配列でなければ []、要素ごとに検証して壊れた要素だけ捨てる */
export function safeArray<T extends z.ZodTypeAny>(item: T) {
  return z
    .array(z.unknown())
    .catch([])
    .transform((arr) => arr.flatMap((x) => {
      const r = item.safeParse(x);
      return r.success ? [r.data as z.output<T>] : [];
    }));
}

/** null 許容のオブジェクト: 壊れていたら null */
export function nullable<T extends z.ZodTypeAny>(s: T) {
  return z.unknown().transform((x) => {
    if (x == null) return null;
    const r = s.safeParse(x);
    return r.success ? (r.data as z.output<T>) : null;
  });
}

/**
 * すべてのレスポンスに付く共通の目印。
 *  success: 処理として成功したか（オフラインのデータを返したときも true）
 *  offline: DBにつながらず、内蔵のオフライン用データを返したとき true
 */
export const META = {
  success: z.boolean().optional().catch(undefined),
  offline: z.boolean().optional().catch(undefined),
};

/** loop134: 409 code "LOGIN_GONE"（子で はじめたのに ログインが きれた）の ときに 子どもに 見せる ことば（かなだけ） */
export const LOGIN_GONE_KID_JA = "ログインが きれたみたい。おうちの ひとに ログインして もらってね。";
/** loop135: 402 code "PLAN_REQUIRED"（無料体験が おわった・課金 ON の とき）の ことば（かなだけ。/who の 402 と おなじ） */
export const PLAN_ENDED_KID_JA = "むりょうの きかんが おわったよ。おうちの ひとに みてもらってね。";

const SKILL = z.enum(["SCHOOL_TEST", "PHONICS", "LISTENING", "SPEAKING", "VOCABULARY", "WRITING"]);

export const UserSummarySchema = z.object({
  nickname: str("ハル"),
  coins: num(0),
  streakDays: num(0),
  /** 改善ループ 6: 子どもが えらんだ 顔（おためし・古い サーバーは なし） */
  avatar: z.enum(AVATAR_CHARACTERS).nullable().optional().catch(null),
});
export type UserSummary = z.output<typeof UserSummarySchema>;
export const DEFAULT_USER: UserSummary = { nickname: "ハル", coins: 0, streakDays: 0 };

export const StageNodeSchema = z.object({
  key: z.string(),
  type: z.enum(["LESSON", "CHECK", "MINI", "BOSS"]),
  lessonNo: z.number(),
  assessmentId: z.string().optional(),
  world: num(1),
  status: z.enum(["CLEARED", "AVAILABLE", "WAIT_TOMORROW", "LOCKED"]),
});

const AssessmentSchema = z.object({
  id: z.string(),
  kind: z.enum(["DAILY_CHECK", "MINI", "BOSS", "ARENA", "TREASURE"]),
  rangeStart: num(1),
  rangeEnd: num(1),
  questionCount: num(0),
  passRate: num(0.8),
  unlocksLesson: z.number().nullable().catch(null),
});

export const ArenaInfoSchema = z.object({
  assessment: AssessmentSchema,
  unlocked: bool(false),
  titleJa: str("アリーナ"),
  /** run20 D: かな（なければ titleJa） */
  titleKana: str(""),
});

const LearningItemSchema = z.object({
  id: z.string(),
  lessonNo: num(0),
  kind: z.enum(["WORD", "EXPRESSION", "COMMAND", "PHONICS"]).catch("WORD"),
  text: str(),
  ja: str(),
  emoji: z.string().optional().catch(undefined),
  schoolCore: bool(false),
  skills: safeArray(SKILL),
});

// ---------------------------------------------------------------------------
// GET /api/map
// ---------------------------------------------------------------------------
export const MapResponseSchema = z.object({
  ...META,
  nodes: safeArray(StageNodeSchema),
  current: nullable(StageNodeSchema),
  arenas: safeArray(ArenaInfoSchema),
  user: nullable(UserSummarySchema),
  /** 改善ループ 6: 子どもごとの しるし（はじめての 案内を きょうだいで わける） */
  learnerRef: z.string().optional().catch(undefined),
  /** FINAL 8: 課金が 有効で、おためしが おわり 申し込みが ない（子どもは あたらしく あそべない。記録は のこる） */
  planLocked: z.boolean().optional().catch(undefined),
  /** 改善ループ 52: おうちの方の「1日の 回数」を つかいきった（あたらしい レッスンは あした） */
  dayDone: z.boolean().optional().catch(undefined),
  /** 改善ループ 58: 「きょうの クエスト」の 復習クエストに いちど ちょうせんして、まだ ごうかく して いない */
  questTried: z.boolean().optional().catch(undefined),
});
export type MapResponse = z.output<typeof MapResponseSchema>;

// ---------------------------------------------------------------------------
// GET /api/dashboard
// ---------------------------------------------------------------------------
const ScoresSchema = z.object({
  SCHOOL_TEST: num(0), PHONICS: num(0), LISTENING: num(0), SPEAKING: num(0), VOCABULARY: num(0), WRITING: num(0),
});
export const DashboardResponseSchema = z.object({
  ...META,
  /** loop135: いま 見せて いる 子の しるし（よみなおしで かわったら 画面は まえの 子の まま） */
  learnerRef: z.string().optional().catch(undefined),
  user: nullable(UserSummarySchema),
  scores: ScoresSchema.catch({ SCHOOL_TEST: 0, PHONICS: 0, LISTENING: 0, SPEAKING: 0, VOCABULARY: 0, WRITING: 0 }),
  overall: num(0),
  coverage: num(0),
  lessonsCompleted: num(0),
  totalLessons: num(0),
  /** 改善ループ 124: ほんとうに まちがえて いる 力（なければ null） */
  weakSkill: nullable(SKILL),
  /** 改善ループ 127: まだ 1回も きかれて いない 力（「0%」の かわりに「まだ」） */
  untried: safeArray(SKILL),
  weakest: safeArray(LearningItemSchema),
  history: safeArray(z.object({ date: z.string(), overall: num(0) })),
});
export type DashboardResponse = z.output<typeof DashboardResponseSchema>;

// ---------------------------------------------------------------------------
// GET /api/treasure-alert
// ---------------------------------------------------------------------------
export const TreasureAlertSchema = z.object({ id: z.string(), lessonNo: z.number(), multiplier: num(2) });
export const TreasureAlertResponseSchema = z.object({
  ...META,
  show: bool(false),
  alert: nullable(TreasureAlertSchema),
  messageJa: str(""),
});
export type TreasureAlertResponse = z.output<typeof TreasureAlertResponseSchema>;

// ---------------------------------------------------------------------------
// GET /api/ranking
// ---------------------------------------------------------------------------
export const RankingResponseSchema = z.object({
  ...META,
  scope: z.enum(["national", "friends"]).catch("national"),
  metric: z.enum(["coins", "streak"]).catch("coins"),
  rows: safeArray(z.object({ rank: z.number(), userId: z.string(), isMe: z.boolean().catch(false).default(false), nickname: str("???"), value: num(0), avatar: z.enum(AVATAR_CHARACTERS).nullable().optional().catch(null) })),
});
export type RankingResponse = z.output<typeof RankingResponseSchema>;

// ---------------------------------------------------------------------------
// POST /api/gacha
// ---------------------------------------------------------------------------
export const MonsterSchema = z.object({
  id: z.string(), nameEn: str("???"), nameJa: str("？？？"),
  rarity: z.enum(["COMMON", "RARE", "EPIC", "LEGENDARY"]).catch("COMMON"),
  theme: str(), imageKey: str(),
});
export const GachaResponseSchema = z.object({
  ...META,
  ok: bool(false),
  monster: nullable(MonsterSchema),
  /** はじめて手に入れたモンスターなら true */
  isNew: bool(false),
  coins: num(0),
  rareTickets: num(0),
  reasonJa: str(""),
  /** loop134: 409 の わけ（"LOGIN_GONE" = ログインが きれた・"OTHER_CHILD" = べつの きょうだい） */
  code: z.string().optional().catch(undefined),
});
export type GachaResponse = z.output<typeof GachaResponseSchema>;

// ---------------------------------------------------------------------------
// GET /api/monsters（図鑑: 持っているモンスター）
// ---------------------------------------------------------------------------
export const CollectionResponseSchema = z.object({
  ...META,
  owned: safeArray(z.object({ id: z.string(), count: num(1) })),
  coins: num(0),
  rareTickets: num(0),
  /** loop132: この 図鑑の 子の しるし（ガチャを おすときに かえす） */
  learnerRef: z.string().optional().catch(undefined),
});
export type CollectionResponse = z.output<typeof CollectionResponseSchema>;

// ---------------------------------------------------------------------------
// GET /api/lessons/:n , POST /api/lessons/:n/complete
// ---------------------------------------------------------------------------
export const QuestionSchema = z.object({
  id: z.string(), itemId: z.string(),
  type: z.enum(["listen_choose", "tpr_reflex", "meaning_choose", "expression_choose", "phonics_sound", "spell", "speak"]),
  skill: SKILL, promptJa: str(),
  audioText: z.string().optional().catch(undefined),
  playbackRate: z.number().optional().catch(undefined),
  display: z.string().optional().catch(undefined),
  choices: z.array(z.object({ id: z.string(), label: str(), audio: z.string().optional().catch(undefined) })).optional().catch(undefined),
  answer: str(), explanationJa: str(),
  timeLimitMs: z.number().optional().catch(undefined),
  hintAudio: z.literal(true).optional().catch(undefined),
});
const LessonStepSchema = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("teacher_video"), minutes: num(3), script: str(), videoUrl: z.string().optional() }),
  // FINAL 5: 1〜4年の あそびかた（src/lib/curriculum/variety.ts）。しらない 値は いつもの かたち
  z.object({ kind: z.literal("flashcards"), minutes: num(4), itemIds: safeArray(z.string()),
    game: z.enum(["cards", "mystery", "find"]).optional().catch(undefined), findIds: z.array(z.string()).optional().catch(undefined) }),
  z.object({ kind: z.literal("tpr"), minutes: num(4), itemIds: safeArray(z.string()), game: z.enum(["drill", "emma_says"]).optional().catch(undefined) }),
  z.object({ kind: z.literal("phonics"), minutes: num(5), focus: safeArray(z.string()), words: safeArray(z.string()), tipJa: str(), examples: z.array(z.string()).optional(), spoken: z.array(z.string()).optional(), sounds: z.array(z.string()).optional() }),
  z.object({
    kind: z.literal("school_expressions"), minutes: num(4), itemIds: safeArray(z.string()), testPoints: safeArray(z.string()),
    // run19 P1: 学年の 段階ごとの「かく」かわりの れんしゅう（listen = おとで えらぶ・word = ことば 1つ・sentence = 文）
    mode: z.enum(["listen", "word", "sentence"]).optional().catch(undefined),
    listen: z.array(z.object({ itemId: z.string(), ja: str(), answer: z.string(), options: safeArray(z.object({ id: z.string(), text: str() })) })).optional().catch(undefined),
    wordItemIds: z.array(z.string()).optional().catch(undefined),
  }),
  z.object({ kind: z.literal("pronunciation"), minutes: num(3), itemIds: safeArray(z.string()) }),
  z.object({ kind: z.literal("quiz"), minutes: num(4), questions: safeArray(QuestionSchema), show: z.enum(["check", "quiz_show", "treasure", "boss_show"]).optional().catch(undefined) }),
  z.object({ kind: z.literal("speed_listening"), minutes: num(3), rounds: safeArray(z.object({ rate: num(1), questions: safeArray(QuestionSchema) })) }),
  z.object({ kind: z.literal("conversation"), minutes: num(3), character: z.enum(["haru", "riko", "kiko", "birimo"]).catch("haru"), maxTurns: num(6) }),
  // run19 P9: 5・6年の「きいて よもう」（その回の かいわを 文章と して きく／よむ ＋ しつもん）
  z.object({
    kind: z.literal("passage"), minutes: num(3), mode: z.enum(["listen", "read"]).catch("read"), sceneJa: str(),
    lines: safeArray(z.object({ speaker: str(), speakerJa: str(), en: str(), ja: str() })),
    questions: safeArray(z.object({
      id: z.string(), promptJa: str(), audioText: z.string().optional().catch(undefined),
      choices: safeArray(z.object({ id: z.string(), label: str() })), answer: str(), explanationJa: str(),
    })),
  }),
]);
// run8: 3〜4 分の 先生の 台本（docs/teacher-plan.md）。こわれた セグメントは すてる
const TeacherSegmentSchema = z.object({
  kind: z.enum(["greet", "goal", "words", "expressions", "phonics", "tpr", "repeat", "check", "wrap"]),
  lang: z.enum(["en", "ja", "mix"]).catch("mix"),
  say: z.string().min(1),
  subtitleJa: z.string().optional().catch(undefined),
  subtitleEn: z.string().optional().catch(undefined),
  slide: z.object({ title: str(), items: safeArray(z.string()), emoji: z.string().optional().catch(undefined) }).optional().catch(undefined),
  gesture: z.enum(["wave", "point", "nod", "clap", "think", "open_hands", "mime"]).optional().catch(undefined),
  pauseMs: z.number().finite().nonnegative().optional().catch(undefined),
  ownAnswer: z.boolean().optional().catch(undefined),
});
const RolePlayTextSchema = z.object({ en: z.string(), ja: z.string() });
export const TeacherScriptSchema = z.object({ minutes: num(3), segments: safeArray(TeacherSegmentSchema) });
export const LessonSchema = z.object({
  lessonNo: z.number(), world: num(1), title: str(), titleJa: str(),
  // run7: ステージ（1〜5）と レベル（CEFR の めやす）。古いデータには 無い
  stage: z.number().int().optional().catch(undefined), level: z.string().optional().catch(undefined),
  school: z.object({ grade: str(), topic: str(), grammar: str(), expressions: safeArray(z.object({ en: str(), ja: str(), core: z.boolean().optional() })), testPoints: safeArray(z.string()) }),
  tpr: safeArray(z.object({ en: str(), ja: str(), action: str(), emoji: str() })),
  phonics: z.object({ rule: str(), focus: safeArray(z.string()), sounds: safeArray(z.string()), words: safeArray(z.string()), tipJa: str() }),
  vocab: safeArray(z.object({ en: str(), ja: str(), emoji: str(), core: z.boolean().optional(), abstract: z.boolean().optional() })),
  teacherScript: str(),
  // 新しいレッスンだけが持つ（旧データ・壊れたデータは undefined / null になり、画面は会話ステップを出さない）
  conversation: nullable(z.object({
    scene: str(), sceneJa: str(),
    lines: safeArray(z.object({ speaker: str("Haru"), en: str(), ja: str() })),
    // run10: examples は ～ の ある 目標の お手本（サーバーが その回の 学校の 表現を 入れる）
    aiTask: z.object({ goalJa: str(), starterEn: str(), targetExpressions: safeArray(z.string()), examples: z.array(z.string()).optional().catch(undefined) })
      .catch({ goalJa: "", starterEn: "", targetExpressions: [] }),
    // 改善ループ 31: ロールプレイの 台本。ここに 書いて いなかった ので 画面に とどかず、さいしょの 候補が
    // 1,199 レッスンで 台本と ちがって いた（L300「Are you ready?」→「I recommend this book.…」）。こわれて いれば undefined（lines から くみたてる）
    rolePlay: z.object({
      partner: z.enum(["haru", "riko", "kiko", "birimo"]),
      turns: z.array(z.object({
        partner: RolePlayTextSchema,
        answers: z.array(RolePlayTextSchema.extend({ reply: RolePlayTextSchema })).min(1),
        other: RolePlayTextSchema.optional(),
      })).min(1),
      closing: RolePlayTextSchema,
    }).optional().catch(undefined),
  })).optional(),
  recap: nullable(z.object({ highlightsJa: safeArray(z.string()) })).optional(),
  teacher: nullable(TeacherScriptSchema).optional(),
});
export const LessonResponseSchema = z.object({
  ...META,
  /** 改善ループ 3: この 学習者の しるし（「つづきから」用の ハッシュ。つながらない ときは ない） */
  learnerRef: z.string().optional().catch(undefined),
  /** 改善ループ 27: もう クリアして いる（おさらい） */
  cleared: z.boolean().optional().catch(undefined),
  /** 改善ループ 130: この レッスンの かいわの コイン（+5）は もう もらった（おさらいで「+5」と いわない） */
  conversationRewarded: z.boolean().optional().catch(undefined),
  lesson: nullable(LessonSchema),
  teacher: z.object({ name: str("Ms. Emma"), nameJa: str("エマ先生") }).catch({ name: "Ms. Emma", nameJa: "エマ先生" }),
  items: safeArray(LearningItemSchema),
  steps: safeArray(LessonStepSchema),
});
export type LessonResponse = z.output<typeof LessonResponseSchema>;

const CoinAwardSchema = z.object({ amount: num(0), labelJa: str(""), /** run20 D: かな（なければ labelJa） */ labelKana: str("") });
const RewardSchema = z.object({ total: num(0), rareGachaTickets: num(0), coins: safeArray(CoinAwardSchema) })
  .catch({ total: 0, rareGachaTickets: 0, coins: [] });

export const LessonCompleteResponseSchema = z.object({
  ...META,
  ok: bool(false),
  reasonJa: str(""),
  reward: RewardSchema,
  nextTest: z.string().optional().catch(undefined),
  /** ok:false の理由（"DAILY_LIMIT" = おうちの方が決めた1日の回数に届いた） */
  code: z.string().optional().catch(undefined),
  /** おためしモード（デモユーザー）の きろくとして保存された → 画面は この端末の「おためしの きろく」にも のこす */
  trial: z.boolean().optional().catch(undefined),
  /** 改善ループ 4: おうちの方が きめた 1日の 回数に とどいた（つぎの レッスンは あした） */
  dayDone: z.boolean().optional().catch(undefined),
  /** 改善ループ 54: まえに クリアした レッスンの おさらい（レッスンの コインは ない） */
  again: z.boolean().optional().catch(undefined),
});
export type LessonCompleteResponse = z.output<typeof LessonCompleteResponseSchema>;

// ---------------------------------------------------------------------------
// POST /api/tests/:id/start , /submit
// ---------------------------------------------------------------------------
const PublicQuestionSchema = QuestionSchema.omit({ itemId: true, answer: true, explanationJa: true }).extend({ audioKey: str("") });
export const TestStartResponseSchema = z.object({
  ...META,
  /** 改善ループ 4: この 学習者の しるし（「つづきから」と、おくる ときの たしかめ） */
  learnerRef: z.string().optional().catch(undefined),
  assessment: nullable(AssessmentSchema),
  seed: num(0),
  /** loop141: 出題に つかった かなモード（さいてんで おなじ 問題を つくる。学年の かわりめ・電波なしの 出題でも ずれない） */
  kana: z.boolean().optional().catch(undefined),
  /** loop147: 電波なしで ブラウザが つくった とき、まえの レッスンを みた いちばん 下（さいてんで おなじ 問題を つくる） */
  minLesson: z.number().int().positive().optional().catch(undefined),
  questions: safeArray(PublicQuestionSchema),
  /** E2E=1 の ビルドだけ: 問題 id → 正解（クリックの ロボット用。src/lib/e2e.ts） */
  e2eAnswers: z.record(z.string()).optional().catch(undefined),
});
export type TestStartResponse = z.output<typeof TestStartResponseSchema>;

export const TestSubmitResponseSchema = z.object({
  ...META,
  ok: bool(false),
  reasonJa: str(""),
  score: num(0),
  passed: bool(false),
  passRate: num(0.8),
  feedback: safeArray(z.object({
    questionId: z.string(), correct: bool(false), verdict: z.string().optional().catch(undefined),
    feedbackJa: str(""), explanationJa: z.string().optional().catch(undefined), correctAnswer: z.string().optional().catch(undefined),
  })),
  reward: RewardSchema,
  unlocksLesson: z.number().nullable().catch(null),
  /** 改善ループ 89: まえにも ごうかくして いた（unlocksLesson は もう ひらいて いる・「ひらいた！」と いわない） */
  alreadyPassed: z.boolean().optional().catch(undefined),
  /** ok:false の 理由（"OTHER_CHILD" = はじめた 子と ちがう 子が えらばれて いる） */
  code: z.string().optional().catch(undefined),
  dayDone: z.boolean().optional().catch(undefined),
  /** おためしモード（デモユーザー）の きろくとして保存された */
  trial: z.boolean().optional().catch(undefined),
});
export type TestSubmitResponse = z.output<typeof TestSubmitResponseSchema>;

// ---------------------------------------------------------------------------
// POST /api/grade/written
// ---------------------------------------------------------------------------
export const GradeResponseSchema = z.object({
  ...META,
  verdict: z.enum(["PASS", "RETRY", "WRONG"]).catch("WRONG"),
  feedbackJa: str("うまく さいてん できなかったよ。もう いっかい おしてね。"),
});
export type GradeResponse = z.output<typeof GradeResponseSchema>;

// ---------------------------------------------------------------------------
// POST /api/recap/:n/watched（きょうのまとめを最後まで見た → 1日1回 5コイン）
// DB が止まっていても ok:true（コイン 0）。まとめは「おまけ」なので失敗を子どもに見せない
// ---------------------------------------------------------------------------
export const RecapWatchedResponseSchema = z.object({
  ...META,
  ok: bool(true),
  /** 今回もらえたコイン（もう今日もらった・記録できなかったときは 0） */
  coinsAwarded: num(0),
  /** 今日の分はもう受け取りずみ */
  alreadyToday: bool(false),
  /** 記録できたか（DB が止まっていると false） */
  saved: bool(false),
  messageJa: str("さいごまで みたね！ すごい！"),
  /** loop134: 409 の わけ（"LOGIN_GONE" / "OTHER_CHILD"） */
  code: z.string().optional().catch(undefined),
});
export type RecapWatchedResponse = z.output<typeof RecapWatchedResponseSchema>;

// ---------------------------------------------------------------------------
// POST /api/conversation（レッスンさいごの AIキャラとの かいわ）
// いつでも success:true。AI が使えないときは台本の返事（source:"script"）
// ---------------------------------------------------------------------------
export const ConversationTurnSchema = z.object({
  role: z.enum(["ai", "child"]).catch("child"),
  text: z.string().max(300).catch(""),
});
export const ConversationRequestSchema = z.object({
  lessonNo: z.coerce.number().int().min(1).catch(1),
  character: z.enum(["haru", "riko", "kiko", "birimo"]).catch("haru"),
  // run20: ロールプレイ台本は さいだい 8 ターン（1 + 2×8 = 17）。履歴から いまの ターンを きめるので 20 まで のこす
  history: safeArray(ConversationTurnSchema).transform((h) => h.slice(-20)),
  childText: z.string().catch("").transform((s) => s.slice(0, 200)),
  /** loop148: 子が 読める 漢字の 学年（0 = ひらがな・カタカナ だけ）。AI の replyJa の 書きかただけに つかう（なければ いままでどおり） */
  kanjiMax: z.number().int().min(0).max(6).optional().catch(undefined),
});
export type ConversationRequest = z.input<typeof ConversationRequestSchema>;
export const ConversationResponseSchema = z.object({
  success: bool(true),
  replyEn: str("Great job! Let's talk again!"),
  replyJa: str("よく できたね！ また おはなししよう！"),
  suggestions: safeArray(z.string()),
  /** run20: suggestions の 日本語（ロールプレイ台本の とき） */
  suggestionsJa: safeArray(z.string()),
  usedTarget: bool(false),
  done: bool(false),
  turn: num(0),
  maxTurns: num(6),
  source: z.enum(["ai", "script"]).catch("script"),
});
export type ConversationResponse = z.output<typeof ConversationResponseSchema>;

// ---------------------------------------------------------------------------
// えいごの としょかん（run7 P-library）
// GET  /api/library            … 到達レッスン（解放の 判定）・きょうの ごほうびを もらったか
// POST /api/library/reward     … おはなし（クイズ）・チャンツ・フリートークを やりきった → 1日1回 5コイン
// POST /api/library/talk       … AI フリートーク（1ターン分の 返事）
// ---------------------------------------------------------------------------
export const LibraryStatusResponseSchema = z.object({
  ...META,
  /** 改善ループ 5: この 学習者の しるし（端末の よんだ しるし・スタンプを きょうだいで わける） */
  learnerRef: z.string().optional().catch(undefined),
  /** クリアした いちばん先の レッスン（0 = まだ なし） */
  reachedLesson: num(0),
  rewardedToday: bool(false),
  coins: num(0),
  /** 1日1回の ごほうびの コイン数（表示用） */
  dailyCoins: num(5),
});
export type LibraryStatusResponse = z.output<typeof LibraryStatusResponseSchema>;

export const LibraryRewardRequestSchema = z.object({
  kind: z.enum(["story", "chant", "talk"]).catch("story"),
  id: z.string().max(40).catch(""),
  answers: z.array(z.number().int().min(-1).max(9)).max(10).catch([]),
  finished: z.boolean().catch(false),
  turns: z.coerce.number().int().min(0).max(50).catch(0),
  /** loop132: としょかんを ひらいた 子の しるし（GET /api/library の learnerRef） */
  learnerRef: z.string().max(40).optional().catch(undefined),
});
export type LibraryRewardRequest = z.input<typeof LibraryRewardRequestSchema>;

export const LibraryRewardResponseSchema = z.object({
  ...META,
  ok: bool(true),
  coinsAwarded: num(0),
  alreadyToday: bool(false),
  /** やりきった（スタンプ・ごほうびの 対象） */
  completed: bool(false),
  /** コインを 記録できたか（DB が 止まっていると false） */
  saved: bool(false),
  messageJa: str(""),
  /** loop134: 409 の わけ（"LOGIN_GONE" / "OTHER_CHILD"） */
  code: z.string().optional().catch(undefined),
});
export type LibraryRewardResponse = z.output<typeof LibraryRewardResponseSchema>;

export const LibraryTalkRequestSchema = z.object({
  themeId: z.string().max(40).catch(""),
  history: safeArray(ConversationTurnSchema).transform((h) => h.slice(-12)),
  childText: z.string().catch("").transform((s) => s.slice(0, 200)),
  /** loop134: としょかんを ひらいた 子の しるし（GET /api/library の learnerRef） */
  learnerRef: z.string().max(40).optional().catch(undefined),
  /** loop148: 子が 読める 漢字の 学年（0 = かな だけ）。AI の replyJa の 書きかた だけ */
  kanjiMax: z.number().int().min(0).max(6).optional().catch(undefined),
});
export type LibraryTalkRequest = z.input<typeof LibraryTalkRequestSchema>;

// ---------------------------------------------------------------------------
// 「この英語、へん？」の 報告（run9 Phase 1）
// POST /api/english-report … どの 英語が へんか（レッスン・場所の id・その ときの 文・ひとこと）を のこす
// ---------------------------------------------------------------------------
export const ENGLISH_REPORT_PAGES = ["lesson", "teacher", "library"] as const;
export const EnglishReportRequestSchema = z.object({
  /** 端末で つくる id（おなじ 報告を 何回 送っても 1件だけ） */
  clientId: z.string().regex(/^[A-Za-z0-9_-]{8,64}$/),
  page: z.enum(ENGLISH_REPORT_PAGES),
  lessonNo: z.number().int().min(1).max(1200).optional(),
  /** 場所の id（例: "step:quiz:6" / "teacher:3:words" / "story:s1-01"） */
  segmentId: z.string().regex(/^[A-Za-z0-9:_.\-]{1,80}$/),
  /** その ときに 出ていた 英語 */
  text: z.string().max(300).optional(),
  /** 子どもや 保護者の ひとこと（かかなくても よい） */
  comment: z.string().max(200).optional(),
  /** 端末で ボタンを おした 時刻（ミリ秒） */
  reportedAt: z.number().int().positive().optional(),
});
export type EnglishReportRequest = z.infer<typeof EnglishReportRequestSchema>;

export const EnglishReportResponseSchema = z.object({
  ...META,
  ok: bool(false),
  /** DB に 保存できたか（false なら 端末に のこして あとで 送りなおす） */
  saved: bool(false),
});
export type EnglishReportResponse = z.output<typeof EnglishReportResponseSchema>;

// ---------------------------------------------------------------------------
// ご意見（run16 B）
// POST /api/feedback … 保護者の 自由記述 + 5だんかいの 評価（任意）+ 場所（画面・レッスン・端末の 種類）
// ---------------------------------------------------------------------------
export const FEEDBACK_PAGES = ["parent", "lesson_end", "cancel"] as const;
export const FEEDBACK_DEVICES = ["phone", "tablet", "pc", "unknown"] as const;
export const FEEDBACK_MESSAGE_MAX = 1000;
export const FeedbackRequestSchema = z
  .object({
    /** 端末で つくる id（おなじ ご意見を 何回 送っても 1件だけ） */
    clientId: z.string().regex(/^[A-Za-z0-9_-]{8,64}$/),
    page: z.enum(FEEDBACK_PAGES),
    /** 送った 画面の パス（クエリ・# は サーバーで けす） */
    path: z.string().max(200).optional(),
    lessonNo: z.number().int().min(1).max(1200).optional(),
    rating: z.number().int().min(1).max(5).optional(),
    message: z.string().max(FEEDBACK_MESSAGE_MAX).optional(),
    /** 端末の 種類（ブラウザで 見わける。なければ サーバーが User-Agent から 見わける） */
    device: z.enum(FEEDBACK_DEVICES).optional(),
  })
  .refine((v) => v.rating !== undefined || (v.message ?? "").trim().length > 0, { message: "rating or message", path: ["message"] });
export type FeedbackRequest = z.infer<typeof FeedbackRequestSchema>;

export const FeedbackResponseSchema = z.object({
  ...META,
  ok: bool(false),
  saved: bool(false),
  messageJa: str(""),
});
export type FeedbackResponse = z.output<typeof FeedbackResponseSchema>;

// ---------------------------------------------------------------------------
// 年に1回の 力だめし（run7 P-yearly）
// ---------------------------------------------------------------------------
const SkillScoresSchema = z.object({ listening: num(0), reading: num(0), speaking: num(0), writing: num(0) });
const ScaledScoresSchema = SkillScoresSchema.extend({ total: num(0) });

export const YearlySummarySchema = z.object({
  id: str(""),
  stage: num(1),
  takenOn: str(""),
  scores: SkillScoresSchema.catch({ listening: 0, reading: 0, speaking: 0, writing: 0 }),
  total: num(0),
  band: str(""),
  scaled: ScaledScoresSchema.catch({ listening: 0, reading: 0, speaking: 0, writing: 0, total: 0 }),
  gradedBy: str("rule"),
});
export type YearlySummaryDto = z.output<typeof YearlySummarySchema>;

export const YearlyGrowthSchema = z.object({
  previousTakenOn: str(""),
  previousStage: num(1),
  previousBand: str(""),
  delta: ScaledScoresSchema.catch({ listening: 0, reading: 0, speaking: 0, writing: 0, total: 0 }),
  bandSteps: num(0),
});

const AvailabilitySchema = z.union([
  z.object({ available: z.literal(true) }),
  z.object({ available: z.literal(false), reason: z.literal("WAIT"), nextOn: z.string() }),
  z.object({ available: z.literal(false), reason: z.literal("TRIAL_USED") }),
]).catch({ available: true });

export const YearlyStatusResponseSchema = z.object({
  ...META,
  learnerRef: z.string().optional().catch(undefined),
  stage: num(1),
  reachedLesson: num(0),
  isTrial: bool(false),
  availability: AvailabilitySchema,
  history: safeArray(YearlySummarySchema),
});
export type YearlyStatusResponse = z.output<typeof YearlyStatusResponseSchema>;

export const YearlySubmitRequestSchema = z.object({
  learnerRef: z.string().max(40).optional().catch(undefined),
  stage: z.coerce.number().int().min(1).max(5).catch(1),
  answers: z.object({
    choices: z.record(z.string().max(20), z.number().int().min(0).max(9)).catch({}),
    speaking: z.record(z.string().max(20), z.string().transform((s) => clipUnits(s, 400))).catch({}),
    writingText: z.string().transform((s) => clipUnits(s, 1200)).optional().catch(undefined),
    // loop131: とばした 絵は JSON で null（[...words] の あな）→ 空に して のこりの ことばを 採点（オフラインの sanitizeAnswers と おなじ）
    writingWords: z.array(z.string().nullable().catch(null).transform((s) => clipUnits(s ?? "", 30))).max(5).optional().catch(undefined),
  }).catch({ choices: {}, speaking: {} }),
});
export type YearlySubmitRequest = z.input<typeof YearlySubmitRequestSchema>;

const RubricSchema = z.object({ score: num(0), max: num(4), commentJa: str(""), text: str("") });
export const YearlyResultSchema = z.object({
  stage: num(1),
  takenOn: str(""),
  scores: SkillScoresSchema,
  total: num(0),
  band: str(""),
  scaled: ScaledScoresSchema,
  gradedBy: z.enum(["rule", "ai"]).catch("rule"),
  detail: z.object({
    choices: z.record(z.string(), z.boolean()).catch({}),
    speaking: z.record(z.string(), RubricSchema).catch({}),
    writing: RubricSchema.catch({ score: 0, max: 8, commentJa: "", text: "" }),
  }),
});

export const YearlySubmitResponseSchema = z.object({
  ...META,
  ok: bool(false),
  /** DB に 保存できたか（できなかったら この ブラウザに のこす） */
  saved: bool(false),
  result: nullable(YearlyResultSchema),
  growth: nullable(YearlyGrowthSchema),
  messageJa: str(""),
  /** 受けられない わけ（WAIT・TRIAL_USED・STAGE_CHANGED・OTHER_CHILD） */
  code: z.string().optional().catch(undefined),
});
export type YearlySubmitResponse = z.output<typeof YearlySubmitResponseSchema>;

/** すべてのエラーレスポンスの形（ok=false + error） */
export const ErrorBodySchema = z.object({ error: str("") });

// ---------------------------------------------------------------------------
// GET /api/announcements（おしらせ）
// ---------------------------------------------------------------------------
export const AnnouncementSchema = z.object({
  id: z.string(),
  category: z.enum(["update", "event", "tips", "parents", "maintenance"]).catch("update"),
  title: str(""),
  body: str(""),
  /** run20 D: 小1・小2 の 子どもの 画面用（かな だけ）。ない ときは title / body */
  titleKana: str(""),
  bodyKana: str(""),
  date: str(""),
  pinned: bool(false),
});
export type Announcement = z.output<typeof AnnouncementSchema>;
export const AnnouncementsResponseSchema = z.object({
  ...META,
  announcements: safeArray(AnnouncementSchema),
});
export type AnnouncementsResponse = z.output<typeof AnnouncementsResponseSchema>;

// ===========================================================================
// 保護者アカウント（run3）
//  - リクエスト（〜RequestSchema）: サーバーが厳しく検証する（.catch を付けない。だめなら 400）
//  - レスポンス（〜ResponseSchema）: ほかと同じく .catch で安全なデフォルトに置きかわる
//  - 保護者向けの文言はていねい語、子ども向け（だれが あそぶ？・回数制限）はひらがな多め
// ===========================================================================

export const PASSWORD_RULES_JA = "8文字以上で、英字と数字を両方ふくめてください。";
export const AUTH_LIMITS = { maxChildren: 6, nicknameMax: 12, dailyLessonLimitMax: 10, passwordMin: 8, passwordMax: 128 } as const;

const EmailInput = z.string().trim().toLowerCase().min(3).max(254).email();
const PasswordInput = z.string().min(AUTH_LIMITS.passwordMin).max(AUTH_LIMITS.passwordMax)
  .refine((s) => /[A-Za-z]/.test(s) && /[0-9]/.test(s), { message: "password must contain letters and digits" });
const PinInput = z.string().regex(/^\d{4}$/);
const ChildIdInput = z.string().min(1).max(64).regex(/^[A-Za-z0-9_-]+$/);
/**
 * loop135: 見えない 文字（ゼロ幅・向きを かえる しるし・BOM）を けしてから trim。
 * まえは "\u200B" だけの 名前が とおり、/who で 名前が からっぽ・U+202E は うしろの 文字を さかさに した。
 */
export function cleanNickname(s: string): string {
  // loop136: 見た目が 空の 文字も（ソフトハイフン・ハングルの 空白 U+3164 など・点字の 空白 U+2800）
  const t = s.replace(/[\u00AD\u034F\u115F\u1160\u180E\u200B-\u200F\u202A-\u202E\u2060-\u2064\u2066-\u2069\u2800\u3164\uFEFF\uFFA0]/g, "").trim();
  // loop137: 異体字セレクタ（U+FE00〜FE0F・U+E0100〜）・タグ文字（U+E0000〜E007F）・モンゴルの FVS・クメールの 見えない 母音・結合文字・空白 だけ でも
  // 見た目が 空 → ""（絵文字の ❤️ などの セレクタは けさない ため、ほかの 文字が あれば そのまま）
  return /^[\p{M}\p{Cf}\p{Zs}\u17B4\u17B5\u180B-\u180D\u{E0000}-\u{E007F}]*$/u.test(t) ? "" : t;
}
/**
 * loop152: ニックネームの 文字数は 見える 文字で かぞえる（まえは UTF-16 で、🌸 が 2文字 → 「ゆいちゃん🌸🌸🌸🌸」の さいごの 🌸 が 入らなかった）
 */
export function nicknameLength(s: string): number {
  const Seg = (Intl as { Segmenter?: new (l?: string, o?: { granularity: "grapheme" }) => { segment(t: string): Iterable<unknown> } }).Segmenter;
  if (Seg) { let n = 0; for (const _ of new Seg("ja", { granularity: "grapheme" }).segment(s)) n++; return n; } // eslint-disable-line @typescript-eslint/no-unused-vars
  return [...s].length;
}
/** 入力らんの maxLength（UTF-16。絵文字 だけ でも 12こ 入る はば） */
export const NICKNAME_INPUT_MAX = AUTH_LIMITS.nicknameMax * 4;
const NicknameInput = z.string().transform(cleanNickname).pipe(z.string().min(1).max(NICKNAME_INPUT_MAX).refine((s) => nicknameLength(s) <= AUTH_LIMITS.nicknameMax))
  // 制御文字・HTML の山かっこは入れない
  .refine((s) => !/[\u0000-\u001f\u007f<>]/.test(s), { message: "invalid characters" });
const SchoolGradeInput = z.number().int().min(1).max(6);
const BirthYearInput = z.number().int().min(2000).max(2100).nullable();
const AvatarInput = z.enum(AVATAR_CHARACTERS);

export const RegisterRequestSchema = z.object({ email: EmailInput, password: PasswordInput, pin: PinInput });
export type RegisterRequest = z.input<typeof RegisterRequestSchema>;

/** ログインはルールを見せない（パスワードの形だけでヒントを与えない）。長すぎるものだけ弾く */
export const LoginRequestSchema = z.object({ email: z.string().trim().toLowerCase().min(1).max(254), password: z.string().min(1).max(AUTH_LIMITS.passwordMax) });
export type LoginRequest = z.input<typeof LoginRequestSchema>;

export const ChildCreateRequestSchema = z.object({
  nickname: NicknameInput,
  schoolGrade: SchoolGradeInput,
  birthYear: BirthYearInput.optional(),
  /** えらばなければ、きょうだいが まだ使っていない顔 */
  avatarCharacter: AvatarInput.optional(),
});
export type ChildCreateRequest = z.input<typeof ChildCreateRequestSchema>;

export const ChildUpdateRequestSchema = z.object({
  nickname: NicknameInput.optional(),
  schoolGrade: SchoolGradeInput.optional(),
  birthYear: BirthYearInput.optional(),
  avatarCharacter: AvatarInput.optional(),
}).refine((v) => v.nickname !== undefined || v.schoolGrade !== undefined || v.birthYear !== undefined || v.avatarCharacter !== undefined, { message: "nothing to update" });
export type ChildUpdateRequest = z.input<typeof ChildUpdateRequestSchema>;

export const ChildIdSchema = ChildIdInput;

/** PATCH /api/children/:id/avatar — 子どもが じぶんで 顔を かえる（暗証番号は いらない） */
export const ChildAvatarRequestSchema = z.object({ avatarCharacter: AvatarInput });

const TrialDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
export const TRIAL_LIMITS = { lessons: 400, tests: 400, studyDates: 800, items: 8000, coins: 1_000_000 } as const;
/**
 * POST /api/children/:id/carry-over — この端末の おためしの きろくを その子に ひきつぐ（端末の おためしIDごとに1回）。
 * 形が おかしい・多すぎるものは 400。中身の正しさ（無いレッスン・コインの上限）はサーバーの planTrialMerge が しらべる。
 */
export const TrialCarryRequestSchema = z.object({
  trialId: z.string().regex(/^[A-Za-z0-9_-]{8,64}$/),
  lessons: z.record(z.string().regex(/^\d{1,4}$/), TrialDate).refine((o) => Object.keys(o).length <= TRIAL_LIMITS.lessons).default({}),
  tests: z.record(z.string().regex(/^[a-z0-9-]{1,40}$/), TrialDate).refine((o) => Object.keys(o).length <= TRIAL_LIMITS.tests).default({}),
  coins: z.number().int().min(0).max(TRIAL_LIMITS.coins).default(0),
  studyDates: z.array(TrialDate).max(TRIAL_LIMITS.studyDates).default([]),
  items: z.record(z.string().min(1).max(80), z.object({ t: z.number().finite(), ok: z.boolean() }))
    .refine((o) => Object.keys(o).length <= TRIAL_LIMITS.items).default({}),
});
export type TrialCarryRequest = z.input<typeof TrialCarryRequestSchema>;

export const VerifyPinRequestSchema = z.object({ pin: PinInput });

/** POST /api/auth/line/pin — LINE で登録したあと、はじめての暗証番号を決める */
export const SetupPinRequestSchema = z.object({ pin: PinInput });

export const ParentSettingsRequestSchema = z.object({
  /** 子どもごとの1日のレッスン回数の上限。null で「制限なし」 */
  dailyLessonLimit: z.object({ childId: ChildIdInput, limit: z.number().int().min(1).max(AUTH_LIMITS.dailyLessonLimitMax).nullable() }).optional(),
  /** PIN の変更（パスワードの再入力が必要） */
  changePin: z.object({ password: z.string().min(1).max(AUTH_LIMITS.passwordMax), newPin: PinInput }).optional(),
  /** パスワードの変更（今のパスワードが必要。ほかの端末はログアウト） */
  changePassword: z.object({ currentPassword: z.string().min(1).max(AUTH_LIMITS.passwordMax), newPassword: PasswordInput }).optional(),
}).refine((v) => v.dailyLessonLimit || v.changePin || v.changePassword, { message: "nothing to update" });
export type ParentSettingsRequest = z.input<typeof ParentSettingsRequestSchema>;

export const DeleteAccountRequestSchema = z.object({ password: z.string().min(1).max(AUTH_LIMITS.passwordMax) });

// --- レスポンス -------------------------------------------------------------
const AUTH_META = {
  ...META,
  ok: bool(false),
  /** 画面にそのまま出せるメッセージ（成功時は空のこともある） */
  messageJa: str(""),
  /** 機械向けの理由（"PIN_REQUIRED" | "NOT_LOGGED_IN" | "DAILY_LIMIT" など） */
  code: z.string().optional().catch(undefined),
};

export const ChildSchema = z.object({
  id: z.string(),
  nickname: str("なまえ"),
  schoolGrade: z.number().int().nullable().catch(null),
  birthYear: z.number().int().nullable().catch(null),
  /** えらんだ顔。古いデータ・壊れた値は null（画面は登録順の顔を出す） */
  avatarCharacter: z.enum(AVATAR_CHARACTERS).nullable().catch(null),
});
export type Child = z.output<typeof ChildSchema>;

export const AuthResultResponseSchema = z.object({ ...AUTH_META });
export type AuthResultResponse = z.output<typeof AuthResultResponseSchema>;

/** GET /api/auth/me — 未ログイン・DB 停止のときは loggedIn:false（= おためしモード） */
export const AuthMeResponseSchema = z.object({
  ...AUTH_META,
  loggedIn: bool(false),
  parent: nullable(z.object({
    /** LINE だけで登録した保護者は "" */
    email: str(""),
    /** LINE と連携ずみか・その表示名 */
    lineLinked: bool(false),
    lineDisplayName: z.string().nullable().catch(null),
    /** メール + パスワードでもログインできるか（false = LINE だけ。暗証番号の変更・退会の確認は暗証番号で行う） */
    hasPassword: bool(true),
    /** LINE で登録して まだ暗証番号を決めていない → /setup-pin へ */
    needsPin: bool(false),
  })),
  children: safeArray(ChildSchema),
  selectedChildId: z.string().nullable().catch(null),
  /** 保護者PINを入れてから一定時間内（おうちの方エリアに入れる） */
  pinUnlocked: bool(false),
  /** LINE ログインが使えるか（環境変数がそろっていて DB が動いている）。false なら LINE のボタンを出さない */
  lineLoginAvailable: bool(false),
});
export type AuthMeResponse = z.output<typeof AuthMeResponseSchema>;

export const ChildrenResponseSchema = z.object({
  ...AUTH_META,
  children: safeArray(ChildSchema),
  selectedChildId: z.string().nullable().catch(null),
});
export type ChildrenResponse = z.output<typeof ChildrenResponseSchema>;

export const ChildResponseSchema = z.object({
  ...AUTH_META,
  child: nullable(ChildSchema),
  /** loop134: POST /api/children/:id/select だけ。えらんだ 子の 学習者の しるし（learnerRefOf） */
  learnerRef: z.string().max(40).optional().catch(undefined),
});
export type ChildResponse = z.output<typeof ChildResponseSchema>;

/** ひきつぎの結果（なにを いくつ ひきついだか）。alreadyCarried = この端末の きろくは もう ひきついである */
export const TrialCarryResponseSchema = z.object({
  ...AUTH_META,
  alreadyCarried: bool(false),
  /** ひきつぐものが なにも なかった（この端末の おためしの きろくが 空） */
  nothing: bool(false),
  carried: z.object({ lessons: num(0), tests: num(0), coins: num(0), memories: num(0), streakDays: num(0), monsters: num(0) })
    .catch({ lessons: 0, tests: 0, coins: 0, memories: 0, streakDays: 0, monsters: 0 }),
});
export type TrialCarryResponse = z.output<typeof TrialCarryResponseSchema>;

/**
 * GET /api/trial — この端末の おためし学習者（DB）に ひきつげる きろくが あるか（run5）。
 * つくらない・書かない。ref は「いいえ」を おぼえておくための しるし（トークンや User.id ではない）。
 */
export const TrialStatusResponseSchema = z.object({
  ...AUTH_META,
  hasProgress: bool(false),
  ref: z.string().nullable().catch(null),
  lessons: num(0),
  tests: num(0),
  coins: num(0),
});
export type TrialStatusResponse = z.output<typeof TrialStatusResponseSchema>;

export const VerifyPinResponseSchema = z.object({ ...AUTH_META, unlockedUntil: z.string().nullable().catch(null) });
export type VerifyPinResponse = z.output<typeof VerifyPinResponseSchema>;

const EnJa = z.object({ en: z.string(), ja: str("") });
/** FINAL 7: 保護者ページの「この1週間」（src/lib/report/weeklyDigest.ts） */
export const WeeklyDigestSchema = z.object({
  days: safeArray(z.object({ date: z.string(), weekdayJa: str(""), lessons: num(0), tests: num(0), review: z.boolean().catch(false), studied: z.boolean().optional().catch(undefined) })),
  lessonsThisWeek: num(0),
  lessonsLastWeek: num(0),
  studyDaysThisWeek: num(0),
  testsPassedThisWeek: num(0),
  learned: safeArray(z.object({
    lessonNo: z.number().int(),
    titleJa: str(""),
    title: str(""),
    topicJa: str(""),
    grammar: str(""),
    testPoints: safeArray(z.string()),
    words: safeArray(EnJa),
    expressions: safeArray(EnJa),
    phonics: safeArray(z.string()),
    completedOn: str(""),
  })),
  learnedMore: num(0),
  upcoming: safeArray(z.object({ lessonNo: z.number().int(), topicJa: str(""), titleJa: str("") })),
  commentJa: str(""),
  /** 改善ループ 33: なんども 受けて まだ 合格して いない テスト */
  stuck: nullable(z.object({ kind: z.enum(["MINI", "BOSS"]), start: z.number().int(), end: z.number().int(), fails: z.number().int() })),
});
export type WeeklyDigestView = z.output<typeof WeeklyDigestSchema>;

export const ChildOverviewSchema = z.object({
  id: z.string(),
  nickname: str("なまえ"),
  schoolGrade: z.number().int().nullable().catch(null),
  avatarCharacter: z.enum(AVATAR_CHARACTERS).nullable().catch(null),
  lessonsDone: num(0),
  totalLessons: num(0),
  lessonsToday: num(0),
  streakDays: num(0),
  longestStreak: num(0),
  coins: num(0),
  /** いま思い出せる割合 0〜100（さがる ことが ある。画面では 小さい ことわりだけ） */
  masteryOverall: num(0),
  lastStudyDate: z.string().nullable().catch(null),
  /** 習得率の低い能力（低い順・最大3つ。まだ学習していなければ空） */
  weakestSkills: safeArray(z.object({ skill: SKILL, labelJa: str(""), score: num(0) })),
  dailyLessonLimit: z.number().int().nullable().catch(null),
  // run7（6年カリキュラム）: いまの ステージ・レベル、学校の英語「○○ まで修了」
  stage: num(1),
  stageNameJa: str(""),
  level: str(""),
  /** 修了した 学校の英語（「小6」「中2」など。まだなら null） */
  schoolCompletedJa: z.string().nullable().catch(null),
  schoolLineJa: str(""),
  /** 改善ループ 31: おぼえた たんご（1回は 正解した 単語。へらない）と、この 7日で ふえた 数 */
  wordsLearned: num(0),
  wordsThisWeek: num(0),
  /** run7 P-yearly: 力だめしの さいしんの 結果と 前回からの のび（まだ 受けていなければ null） */
  yearly: nullable(z.object({
    latest: YearlySummarySchema,
    growth: nullable(YearlyGrowthSchema),
    nextOn: z.string().nullable().catch(null),
    count: num(1),
  })),
  /** FINAL 7: この1週間（7日の しるし・ならった こと・学校の 単元）。古い サーバーでは null */
  week: nullable(WeeklyDigestSchema),
  /** FINAL 7: 学習レポート（PDF）と 1か月ワークブック */
  reports: nullable(z.object({
    months: safeArray(z.object({ month: z.string(), labelJa: str("") })),
    workbook: nullable(z.object({ pack: num(1), start: num(1), end: num(20), url: z.string() })),
    /** 改善ループ 25: 1つ まえの ワークブック（おわった 20 レッスンの ふくしゅう） */
    prevWorkbook: nullable(z.object({ pack: num(1), start: num(1), end: num(20), url: z.string() })),
    /** loop139: それより まえの ワークブック（No.1 から。1日 3レッスンの 子は 2〜3週間で No.1 が きえて いた） */
    olderWorkbooks: safeArray(z.object({ pack: num(1), start: num(1), end: num(20), url: z.string() })),
  })),
});
export type ChildOverview = z.output<typeof ChildOverviewSchema>;

/** 改善ループ 6: ?skills=<子ども> の ときだけ（6つの力・推移・わすれかけの ことば） */
export const ChildSkillsSchema = z.object({
  scores: ScoresSchema.catch({ SCHOOL_TEST: 0, PHONICS: 0, LISTENING: 0, SPEAKING: 0, VOCABULARY: 0, WRITING: 0 }),
  /** 改善ループ 31: おぼえた たんごの 日ごとの 合計（へらない） */
  wordHistory: safeArray(z.object({ date: z.string(), total: num(0) })),
  weakest: safeArray(z.string()),
  /** 改善ループ 128: まだ 1回も きかれて いない 力（「0%」の かわりに「まだ」。1・2年の 筆記 など） */
  untried: safeArray(SKILL),
});
export type ChildSkills = z.output<typeof ChildSkillsSchema>;

export const ParentOverviewResponseSchema = z.object({ ...AUTH_META, children: safeArray(ChildOverviewSchema), skills: nullable(ChildSkillsSchema) });
export type ParentOverviewResponse = z.output<typeof ParentOverviewResponseSchema>;

export const ParentSettingsSchema = z.object({
  // 1つだけ壊れた値があっても、ほかの子の設定は残す（値ごとに検証して整数だけ通す）
  dailyLessonLimits: z.record(z.string(), z.unknown()).catch({})
    .transform((o) => Object.fromEntries(Object.entries(o).filter((e): e is [string, number] => Number.isInteger(e[1])))),
});
export type ParentSettings = z.output<typeof ParentSettingsSchema>;

export const ParentSettingsResponseSchema = z.object({
  ...AUTH_META,
  settings: ParentSettingsSchema.catch({ dailyLessonLimits: {} }),
});
export type ParentSettingsResponse = z.output<typeof ParentSettingsResponseSchema>;

/** 月ごとの学習レポート（LINE）の設定・状態 */
export const LineMonthlyStatusSchema = z.object({
  linked: bool(false),
  /** 公式アカウントを友だち追加しているか（null = まだ わからない） */
  friend: z.boolean().nullable().catch(null),
  enabled: bool(true),
  /** LINE へ本当に送れる設定か（false = 送信は準備中。押しても LINE には届かない） */
  messagingConfigured: bool(false),
  lastSentAt: z.string().nullable().catch(null),
  /** 次に「今すぐ送る」を押せる時刻（null = いつでも） */
  nextAllowedAt: z.string().nullable().catch(null),
});
export type LineMonthlyStatus = z.output<typeof LineMonthlyStatusSchema>;
const LINE_MONTHLY_DEFAULT: LineMonthlyStatus = { linked: false, friend: null, enabled: true, messagingConfigured: false, lastSentAt: null, nextAllowedAt: null };

/** GET/PATCH/POST /api/parent/line-monthly */
export const LineMonthlyResponseSchema = z.object({
  ...AUTH_META,
  status: LineMonthlyStatusSchema.catch(LINE_MONTHLY_DEFAULT),
  /** POST（今すぐ送る）: LINE には送らず outbox に書いた（送信の設定がまだ） */
  dryRun: bool(false),
  /** POST で dryRun のときだけ: ダウンロードページへのリンク（動作確認用） */
  links: safeArray(z.object({ childName: str(""), url: str("") })),
});
export type LineMonthlyResponse = z.output<typeof LineMonthlyResponseSchema>;

export const LineMonthlyRequestSchema = z.object({ enabled: z.boolean() });

// ===========================================================================
// パスワードの再設定・暗証番号を忘れた・メールアドレスの追加（run5）
// ===========================================================================
/** メールのリンクの トークン（形の くわしい確認は サーバーの isWellFormedToken） */
const MailTokenInput = z.string().min(1).max(128);

/** POST /api/auth/password-reset/request — 登録の有無に かかわらず 同じ答え */
export const ForgotPasswordRequestSchema = z.object({ email: EmailInput });
/** POST /api/auth/password-reset/check・/api/auth/email/check・/api/auth/email/confirm */
export const MailTokenRequestSchema = z.object({ token: MailTokenInput });
/** POST /api/auth/password-reset/complete */
export const ResetPasswordRequestSchema = z.object({ token: MailTokenInput, newPassword: PasswordInput });
/** POST /api/parent/email — LINE だけで登録した保護者が メールアドレス + パスワードを追加する（確認メールを送る） */
export const AddEmailRequestSchema = z.object({ email: EmailInput, password: PasswordInput });
/**
 * POST /api/parent/reset-pin — 暗証番号を忘れた。
 * password があれば パスワードで本人確認。無ければ この端末で さきに LINE の本人確認をしていること。
 */
export const ResetPinRequestSchema = z.object({ password: z.string().min(1).max(AUTH_LIMITS.passwordMax).optional(), newPin: PinInput });

/** check の答え: リンクが まだ使えるか と、どのメールアドレスあてか（一部を伏せる） */
export const MailTokenStatusResponseSchema = z.object({
  ...AUTH_META,
  valid: bool(false),
  maskedEmail: z.string().nullable().catch(null),
});
export type MailTokenStatusResponse = z.output<typeof MailTokenStatusResponseSchema>;

/** GET /api/parent/reset-pin — 「暗証番号を忘れた」画面で どの本人確認が使えるか */
export const ResetPinStatusResponseSchema = z.object({
  ...AUTH_META,
  hasPassword: bool(false),
  lineLinked: bool(false),
  /** この端末で LINE の本人確認をすませて、まだ時間内 */
  lineVerified: bool(false),
  lineLoginAvailable: bool(false),
});
export type ResetPinStatusResponse = z.output<typeof ResetPinStatusResponseSchema>;

// ---------------------------------------------------------------------------
// run20 D: かなモード（小1・小2 の 画面は 漢字を つかわない）
// ---------------------------------------------------------------------------
/** GET /api/kana-mode — いま あそんでいる 子どもの いまの レッスンと かなモードか。わからない ときは L1（かな） */
export const KanaModeResponseSchema = z.object({
  ...META,
  currentLesson: num(1),
  kana: bool(true),
  /** 改善ループ 126: えらんだ 子の いまの 学年（0〜6）。わからない ときは null（かなは レッスンで きめた） */
  schoolGrade: z.number().int().nullable().optional().catch(null),
});
export type KanaModeResponse = z.output<typeof KanaModeResponseSchema>;

// ---------------------------------------------------------------------------
// FINAL 8: 課金（GET /api/billing/status・POST /api/billing/checkout・POST /api/billing/portal）
// ---------------------------------------------------------------------------
export const BillingInfoSchema = z.object({
  enabled: bool(false),
  kind: z.enum(["free", "trial", "active", "past_due", "ended"]).catch("free"),
  labelJa: str(""),
  endsAt: z.string().nullable().catch(null),
  daysLeft: z.number().int().nullable().catch(null),
  subscribed: bool(false),
  canCheckout: bool(false),
  canManage: bool(false),
  trialDays: num(14),
  priceJpy: z.number().int().nullable().catch(null),
  testMode: bool(false),
});
export type BillingInfo = z.output<typeof BillingInfoSchema>;
export const BillingStatusResponseSchema = z.object({
  ...META,
  ok: bool(false),
  billing: nullable(BillingInfoSchema),
});
export const BillingUrlResponseSchema = z.object({
  ...META,
  ok: bool(false),
  url: str(""),
});
