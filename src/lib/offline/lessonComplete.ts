/**
 * オフラインの レッスン完了（記録はされない。もらえるはずのコインだけ表示する）。
 * run20: レッスン画面（LessonPlayer）が 問題を 作る コード（curriculum/questions）を 読まない ように ./lesson.ts から 分けた。
 */
import { gateTestAfterLesson } from "@/lib/curriculum";
import { mergeRewards, rewardForConversation, rewardForLesson } from "@/lib/domain/coins";
import type { LessonCompleteResponse } from "@/lib/api/contracts";

export function offlineLessonComplete(lessonNo = 1, opts: { conversationFinished?: boolean } = {}): LessonCompleteResponse {
  const r = mergeRewards(
    rewardForLesson({ alreadyCompleted: false }),
    rewardForConversation({ finished: !!opts.conversationFinished, alreadyRewarded: false }),
  );
  return { success: true, offline: true, ok: true, reasonJa: "", reward: { total: r.total, rareGachaTickets: r.rareGachaTickets, coins: r.coins.map((c) => ({ amount: c.amount, labelJa: c.labelJa, labelKana: c.labelKana })) }, nextTest: gateTestAfterLesson(lessonNo)?.id };
}
