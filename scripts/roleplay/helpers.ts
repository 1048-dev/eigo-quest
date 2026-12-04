/**
 * run20 A: ロールプレイ台本（conversation.rolePlay）を 書く ための みじかい 形。
 * scripts/roleplay/world-NN.ts に 書いて、npm run roleplay:merge -- NN で content/curriculum/worlds/world-NN.json に 入れる。
 *
 *  L(レッスン番号, 相手, [T(...), ...], [おわりの 英語, 日本語])
 *  T(相手の 英語, 日本語, [[子どもの 英語, 日本語, 相手の 反応(英), 反応(日)], ...], [ちがう ことを いった ときの 英語, 日本語]?)
 *  〇〇 = 子どもが じぶんの ことば（なまえ・すきな もの）を 入れる ところ
 */
import type { ConversationRolePlay, RolePlayTurn } from "../../src/lib/domain/types";

export type Answer = [en: string, ja: string, replyEn: string, replyJa: string];
export interface LessonRolePlay { lessonNo: number; rolePlay: ConversationRolePlay }

export function T(en: string, ja: string, answers: Answer[], other?: [string, string]): RolePlayTurn {
  return {
    partner: { en, ja },
    answers: answers.map(([aEn, aJa, rEn, rJa]) => ({ en: aEn, ja: aJa, reply: { en: rEn, ja: rJa } })),
    ...(other ? { other: { en: other[0], ja: other[1] } } : {}),
  };
}

export function L(lessonNo: number, partner: ConversationRolePlay["partner"], turns: RolePlayTurn[], closing: [string, string]): LessonRolePlay {
  return { lessonNo, rolePlay: { partner, turns, closing: { en: closing[0], ja: closing[1] } } };
}
