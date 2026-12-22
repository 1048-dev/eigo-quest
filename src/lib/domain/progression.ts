/**
 * ステージ進行・ロック解除ロジック（純粋関数）。
 *
 * マップのノード列:  L1 → C1 → L2 → C2 → ... → L5 → C5 → MINI(1-5) → L6 → ... → L30 → C30 → BOSS(1-30) → L31 ...
 *   - L(n)    : レッスン（約25分）。1日に何レッスンでも進められる
 *   - C(n)    : レッスン n の「復習クエスト」（約3〜5分）。すべてのレッスンにある
 *   - MINI / BOSS : 5の倍数 / 30の倍数レッスンの後の「ゲート」
 * ルール:
 *   1. レッスン n+1 は「レッスン n 完了」＋「n の後のゲート（あれば）合格」ですぐ解放。ゲートもすぐ受けられる
 *   2. 復習クエストは進行をブロックしない。レッスン完了日は WAIT_TOMORROW、翌日以降 AVAILABLE、合格で CLEARED
 *   3. 何度でも再挑戦可（不合格でもロックは維持、解説を見てリトライ）
 */
import type { AssessmentDef, AssessmentKind } from "./types";

export type NodeType = "LESSON" | "CHECK" | "MINI" | "BOSS";
export type NodeStatus = "CLEARED" | "AVAILABLE" | "WAIT_TOMORROW" | "LOCKED";

export interface StageNode {
  key: string; // "L-1" | "T-check-1"
  type: NodeType;
  lessonNo: number; // LESSONなら自身、テストなら範囲の終端
  assessmentId?: string;
  world: number;
  status: NodeStatus;
}

export interface ProgressInput {
  totalLessons: number;
  lessonsPerWorld: number;
  /** lessonNo → 完了日 "YYYY-MM-DD" */
  completedLessons: ReadonlyMap<number, string>;
  /** assessmentId → 合格日 */
  passedTests: ReadonlyMap<string, string>;
  /** レッスン n の後のゲート（MINI / BOSS）。無ければ undefined */
  gateTestAfter: (n: number) => AssessmentDef | undefined;
  /** レッスン n の復習クエスト（DAILY_CHECK）。省略時は復習クエストをマップに出さない */
  reviewQuestFor?: (n: number) => AssessmentDef | undefined;
  today: string;
  /**
   * loop148: lessonNo → 復習クエストを「あした」まで まつ 日（0時を またいで おわった レッスンの おわった 日）。
   * 23:30〜0:10 の レッスンは 12/31 で かぞえる が、0:11 に もう 復習クエストが ひらき「あした また」に ならなかった。なければ completedOn
   */
  reviewWaitDay?: ReadonlyMap<number, string>;
  /** 開発・保護者モード用: 復習クエストの「翌日まで待つ」を無効化（ゲートには影響しない） */
  skipDailyLock?: boolean;
}

const kindToNode: Record<Exclude<AssessmentKind, "ARENA" | "TREASURE">, NodeType> = {
  DAILY_CHECK: "CHECK",
  MINI: "MINI",
  BOSS: "BOSS",
};

export function buildStageMap(p: ProgressInput): { nodes: StageNode[]; current: StageNode | null } {
  const nodes: StageNode[] = [];
  let blocked = false; // 先頭の未クリア「ブロッキングノード」より後ろはすべて LOCKED

  /** レッスン・ゲート: 順番どおりに1つずつ開く */
  const pushBlocking = (n: Omit<StageNode, "status">, cleared: boolean) => {
    let status: NodeStatus;
    if (cleared) status = "CLEARED";
    else if (blocked) status = "LOCKED";
    else {
      status = "AVAILABLE";
      blocked = true;
    }
    nodes.push({ ...n, status });
  };

  for (let n = 1; n <= p.totalLessons; n++) {
    const world = Math.ceil(n / p.lessonsPerWorld);
    const completedOn = p.completedLessons.get(n);
    pushBlocking({ key: `L-${n}`, type: "LESSON", lessonNo: n, world }, completedOn !== undefined);

    // 復習クエスト（ブロックしない）
    const review = p.reviewQuestFor?.(n);
    if (review && review.kind === "DAILY_CHECK") {
      let status: NodeStatus;
      if (p.passedTests.has(review.id)) status = "CLEARED";
      else if (completedOn === undefined) status = "LOCKED";
      else if (!p.skipDailyLock && (completedOn >= p.today || (p.reviewWaitDay?.get(n) ?? "") >= p.today)) status = "WAIT_TOMORROW";
      else status = "AVAILABLE";
      nodes.push({ key: `T-${review.id}`, type: "CHECK", lessonNo: n, assessmentId: review.id, world, status });
    }

    // ゲート（まとめ / ボス）: レッスン完了後すぐ受けられる
    const gate = p.gateTestAfter(n);
    if (!gate || (gate.kind !== "MINI" && gate.kind !== "BOSS")) continue;
    pushBlocking(
      { key: `T-${gate.id}`, type: kindToNode[gate.kind], lessonNo: n, assessmentId: gate.id, world },
      p.passedTests.has(gate.id),
    );
  }

  return { nodes, current: pickCurrent(nodes) };
}

/** 「きょうのクエスト」に する 復習クエストは、さいごに クリアした レッスンから 5つ まで */
export const RECENT_REVIEWS = 5;

/**
 * 「きょうのクエスト」: 受けられる復習クエスト（いちばんお得）→ 次のレッスン/ゲート の順。
 * どちらも無いとき（全レッスン完了など）は、のこっている 復習クエスト → あした開く復習クエストを返す。
 * 改善ループ 2: 復習クエストは とばしても すすめるので、まえの ほうに のこる。いちばん 古い ものを「ここ！」に すると、
 * Lesson 36 の 子の マップが Lesson 1 から うごかなかった → さいきんの 5つ だけ。古い ものは マップで いつでも できる
 */
export function pickCurrent<N extends Pick<StageNode, "type" | "status" | "lessonNo">>(nodes: readonly N[]): N | null {
  const lastCleared = nodes.reduce((m, x) => (x.type === "LESSON" && x.status === "CLEARED" ? Math.max(m, x.lessonNo) : m), 0);
  // 改善ループ 127: さいきんの 5つの うち いちばん あたらしい もの（まえは いちばん 古い もの。L90 の 子に L86 を さし、
  // パーティ（L91）から マップを もどらせて いた。のこりの 復習は マップで いつでも できる）
  const recent = nodes.filter((x) => x.type === "CHECK" && x.status === "AVAILABLE" && x.lessonNo > lastCleared - RECENT_REVIEWS);
  return (
    recent.reduce<N | undefined>((best, x) => (!best || x.lessonNo > best.lessonNo ? x : best), undefined) ??
    nodes.find((x) => x.type !== "CHECK" && x.status === "AVAILABLE") ??
    // loop149: のこりは 古い 復習だけ（ぜんぶ クリアの あと など）→ いちばん あたらしい もの（まえは Lesson 2 を さし、マップが ワールド1 に もどった）
    nodes.filter((x) => x.status === "AVAILABLE").reduce<N | undefined>((best, x) => (!best || x.lessonNo > best.lessonNo ? x : best), undefined) ??
    nodes.find((x) => x.status === "WAIT_TOMORROW") ??
    null
  );
}

/** API 側のガード: このレッスンを今開始してよいか */
export function canStartLesson(map: StageNode[], lessonNo: number): { ok: boolean; reasonJa?: string } {
  const node = map.find((x) => x.key === `L-${lessonNo}`);
  if (!node) return { ok: false, reasonJa: "レッスンが みつからないよ" };
  if (node.status === "CLEARED" || node.status === "AVAILABLE") return { ok: true };
  return { ok: false, reasonJa: "まえの レッスンや テストを クリアすると ひらくよ！" };
}

/** dayDone: おうちの方の「1日の 回数」を つかいきった（改善ループ 53: すすめる レッスンが ない ときは「すすめるよ」と いわない。マップの 🌙 と おなじ） */
export function canTakeGateTest(map: StageNode[], assessmentId: string, dayDone = false): { ok: boolean; reasonJa?: string } {
  const node = map.find((x) => x.assessmentId === assessmentId);
  if (!node) return { ok: false, reasonJa: "テストが みつからないよ" };
  if (node.status === "WAIT_TOMORROW") {
    const nextLesson = !dayDone && map.some((x) => x.type === "LESSON" && x.status === "AVAILABLE");
    return { ok: false, reasonJa: `この ふくしゅうクエストは あしたに なったら ひらくよ。${nextLesson ? "きょうは つぎの レッスンに すすめるよ！" : ""}` };
  }
  if (node.status === "LOCKED") {
    return { ok: false, reasonJa: node.type === "CHECK" ? "レッスンを クリアすると ふくしゅうクエストが ひらくよ！" : "まだ ロック されているよ" };
  }
  return { ok: true }; // CLEARED（再挑戦）も可
}
