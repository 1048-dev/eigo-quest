/** ドメイン型（Prisma に依存しない純粋な型。ロジックはこの型だけで単体テストできる） */

export type Skill = "SCHOOL_TEST" | "PHONICS" | "LISTENING" | "SPEAKING" | "VOCABULARY" | "WRITING";
export const SKILLS: readonly Skill[] = ["SCHOOL_TEST", "PHONICS", "LISTENING", "SPEAKING", "VOCABULARY", "WRITING"];

export type ItemKind = "WORD" | "EXPRESSION" | "COMMAND" | "PHONICS";
export type AssessmentKind = "DAILY_CHECK" | "MINI" | "BOSS" | "ARENA" | "TREASURE";
export type AttemptSource = "NORMAL" | "ARENA" | "TREASURE_ALERT";

export interface LessonDef {
  lessonNo: number;
  world: number;
  /** run7: ステージ（1〜5。省略時は ワールドから決まる。src/lib/curriculum/stages.ts） */
  stage?: number;
  /** run7: CEFR の めやす（"Pre-A1" / "A1" / "A1+" / "A2" / "A2+" / "B1" / "B1+"。省略時は ワールドから決まる） */
  level?: string;
  /** run9: 英語レビューずみの しるし（"run9"。docs/run9/changes/）。あとの run は これが あれば とばして よい */
  reviewed?: string;
  title: string;
  titleJa: string;
  school: {
    grade: string;
    topic: string;
    grammar: string;
    expressions: { en: string; ja: string; core?: boolean }[];
    testPoints: string[];
  };
  tpr: { en: string; ja: string; action: string; emoji: string }[];
  phonics: { rule: string; focus: string[]; sounds: string[]; words: string[]; tipJa: string };
  /** run19 P3: abstract = 絵に できない ことば（あした・すき・のり など）。絵を えらぶ 問題に 出さず、音を きいて いみを えらぶ（src/lib/curriculum/emoji.ts） */
  vocab: { en: string; ja: string; emoji: string; core?: boolean; abstract?: boolean }[];
  teacherScript: string;
  /** その日の「日常会話シーン」（インプット → AIキャラとのアウトプット）。旧データには無いので省略可 */
  conversation?: LessonConversation;
  /** 「きょうのまとめ」動画用のハイライト（省略可） */
  recap?: { highlightsJa: string[] };
  /** run8: 3〜4 分の 授業の 台本（バーチャル先生 / 将来の アバター動画）。docs/teacher-plan.md。旧データには 無いので 省略可 */
  teacher?: TeacherScript;
}

export type TeacherSegmentKind = "greet" | "goal" | "words" | "expressions" | "phonics" | "tpr" | "repeat" | "check" | "wrap";
export type TeacherGesture = "wave" | "point" | "nod" | "clap" | "think" | "open_hands" | "mime";

export interface TeacherSegment {
  kind: TeacherSegmentKind;
  /** say の 言語（mix = 日本語と 英語が まざる。プレイヤーは 言語ごとに 声を きりかえる） */
  lang: "en" | "ja" | "mix";
  /** Ms. Emma が 話す ことば（TTS の テキスト） */
  say: string;
  /** 日本語字幕（かならず つける） */
  subtitleJa?: string;
  /** 英語字幕（英語が 入る セグメントに つける） */
  subtitleEn?: string;
  /** 黒板（スライド）。items は レッスンの ことば・表現・フォニックスから えらぶ */
  slide?: { title: string; items: string[]; emoji?: string };
  gesture?: TeacherGesture;
  /** 話した あとの「まち時間」（子どもが まねして いう / からだを うごかす）ミリ秒 */
  pauseMs?: number;
  /** ループ 242: 「Your turn」で 子どもが じぶんの こたえを いう（黒板の 文は 先生の れい）→ マイクは きまった めあて なし（声は かわらない） */
  ownAnswer?: boolean;
}

export interface TeacherScript {
  /** 予定の 長さ（分。3〜4） */
  minutes: number;
  segments: TeacherSegment[];
}

export interface ConversationLine {
  /** 話す人: "Haru" | "Riko" | "Kiko" | "Birimo" | "Ms. Emma" */
  speaker: string;
  en: string;
  ja: string;
}

export interface LessonConversation {
  scene: string;
  sceneJa: string;
  lines: ConversationLine[];
  aiTask: {
    /** 子ども向けのゴール（ひらがな多め） */
    goalJa: string;
    /** AIキャラの最初のひとこと */
    starterEn: string;
    /** 使ってほしい表現（"I'm ～." のように ～ はあき） */
    targetExpressions: string[];
    /**
     * run10: ～ の ある 表現の お手本に つかう 文（台本に その 形の 文が ない とき。"It's in ～." → "It's in the box."）。
     * JSON には 台本にも 学校の 表現にも ない 形の お手本だけ 書く。レッスンを 読みこむ ときに その回の 学校の 表現（school.expressions）を
     * うしろに 足す（curriculum/index.ts の withExamples）
     */
    examples?: string[];
  };
  /** run20 B: 子どもと 相手の ロールプレイ台本（あれば 台本エンジンは これを つかう。なければ lines から くみたてる） */
  rolePlay?: ConversationRolePlay;
}

/** run20: ロールプレイの 1つの セリフ（英語と 子ども向けの 日本語。L1〜400 は ひらがな・カタカナ だけ） */
export interface RolePlayText { en: string; ja: string }

/** run20: 子どもの こたえの 1つ（タップの 候補）。reply = この こたえを いった ときの 相手の 反応 */
export interface RolePlayAnswer extends RolePlayText {
  reply: RolePlayText;
}

/** run20: ロールプレイの 1ターン。相手が partner を いい、子どもが answers の どれかで こたえる */
export interface RolePlayTurn {
  partner: RolePlayText;
  /** 2〜3こ。〇〇 は 子どもが じぶんの ことばを 入れる ところ（I'm 〇〇. / I like 〇〇.） */
  answers: RolePlayAnswer[];
  /** 候補と ちがう ことを いった ときの やさしい ひとこと（ない ときは きまった ひとこと） */
  other?: RolePlayText;
}

export interface ConversationRolePlay {
  /** かいわの 相手（goalJa の なまえと そろえる） */
  partner: "haru" | "riko" | "kiko" | "birimo";
  turns: RolePlayTurn[];
  /** さいごの ひとこと（さいごの こたえへの 反応の あとに いう） */
  closing: RolePlayText;
}

export interface LearningItemDef {
  id: string;
  lessonNo: number;
  kind: ItemKind;
  text: string;
  ja: string;
  emoji?: string;
  /** run19 P3: 絵に できない ことば（絵を えらぶ 問題に 出さない） */
  abstract?: boolean;
  schoolCore: boolean;
  skills: Skill[];
}

export interface AssessmentDef {
  id: string;
  kind: AssessmentKind;
  rangeStart: number;
  rangeEnd: number;
  questionCount: number;
  passRate: number;
  unlocksLesson: number | null;
}

/** 記憶状態（DB: ItemMemory） */
export interface MemoryState {
  itemId: string;
  stability: number; // 日
  difficulty: number; // 1..10
  reviewCount: number;
  lapses: number;
  accuracyEwma: number; // 0..1
  lastReviewedAt: Date;
}

/** 解答ログ（DB: ItemResponse の必要部分） */
export interface ResponseLog {
  itemId: string;
  skill: Skill;
  correct: boolean;
  score?: number | null;
  responseMs?: number | null;
  playbackRate?: number | null;
  createdAt: Date;
}

export type MasteryScores = Record<Skill, number>;
