import { resolveLearner } from "@/lib/auth";
import { learnerMismatch } from "@/lib/auth/learnerRef";
import { isDbUp } from "@/lib/db";
import { converse } from "@/lib/conversation/aiConversation";
import { aiAllowed } from "@/lib/conversation/aiBudget";
import { scriptedReply } from "@/lib/conversation/engine";
import { jsonError, jsonOk, readJsonBody, withApi } from "@/lib/api/server";
import { LibraryTalkRequestSchema, type ConversationResponse } from "@/lib/api/contracts";
import { loadTalkTheme } from "@/lib/library/catalog";
import { isTalkUnlocked } from "@/lib/library/rules";
import { FREE_TALK_TURNS, themeConversation } from "@/lib/library/talk";
import { getReachedLesson } from "@/lib/services/libraryService";
import { LIBRARY_RULES } from "@/lib/domain/config";

/**
 * POST /api/library/talk — としょかんの AI フリートーク（1ターン分の 返事）。サーバーは 状態を 持たない（履歴は ブラウザが 送る）。
 *  - ひらいていない テーマは 403（AI の 費用を むだに しない）
 *  - DB が 止まっていて 解放を 確かめられない ときは AI を 使わず 台本の 返事（おためしモードと 同じ）
 *  - AI が 使えない・エラーの ときも 台本の 返事。いつでも success:true
 */
export const POST = withApi("library-talk", async (req) => {
  const input = LibraryTalkRequestSchema.parse(await readJsonBody(req));
  const theme = await loadTalkTheme(input.themeId);
  if (!theme) return jsonError("その テーマは みつからないよ。", 404);
  const conversation = themeConversation(theme);
  const args = { conversation, character: theme.character, history: input.history, childText: input.childText, maxTurns: FREE_TALK_TURNS, mode: "free" as const, stage: theme.stage, kanjiMax: input.kanjiMax };

  let verified = false;
  try {
    if (await isDbUp()) {
      // loop134: ひらいた 子（learnerRef）と いま えらばれて いる 子が ちがう・ログインが きれた → AI は つかわず 台本の 返事
      // （まえは いまの 子で しらべて、L3 の きょうだいが えらばれると 403 → とちゅうから だまって 台本に。ログインが きれると おためし学習者も つくった）
      const learner = await resolveLearner({ create: false });
      const other = learner.kind === "none" || !!learnerMismatch(input.learnerRef, learner);
      if (!other) {
        const reached = await getReachedLesson(learner.userId);
        if (!isTalkUnlocked(theme, reached)) return jsonError(`Lesson ${Math.max(theme.unlockLesson, LIBRARY_RULES.freeTalkUnlockLesson)} を クリアすると ひらくよ。`, 403, { code: "LOCKED" });
      }
      verified = !other;
    }
  } catch (e) {
    console.error(`[api:library-talk] could not check unlock; using scripted reply (${(e as Error)?.name ?? "Error"})`);
  }
  const r = verified && (await aiAllowed(req)) ? await converse(args).catch(() => scriptedReply(args)) : scriptedReply(args);
  return jsonOk({ success: true, ...r, suggestionsJa: r.suggestionsJa ?? [] } satisfies ConversationResponse);
});
