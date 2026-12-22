import { getLesson } from "@/lib/curriculum";
import { converse } from "@/lib/conversation/aiConversation";
import { GENERIC_CONVERSATION, conversationMaxTurns, scriptedReply } from "@/lib/conversation/engine";
import { aiAllowed } from "@/lib/conversation/aiBudget";
import { jsonOk, readJsonBody, withApi } from "@/lib/api/server";
import { ConversationRequestSchema, type ConversationResponse } from "@/lib/api/contracts";

/**
 * POST /api/conversation — レッスンさいごの AIキャラとの かいわ（1ターン分の返事）。
 * サーバーは状態を持たない（履歴はクライアントが送る）。いつでも success:true。
 * run20: ロールプレイ台本が ある レッスンは さいだい ターンが 台本の ターン数 + 2（conversationMaxTurns）。
 */
export const POST = withApi("conversation", async (req) => {
  const parsed = ConversationRequestSchema.safeParse(await readJsonBody(req));
  const input = parsed.success ? parsed.data : ConversationRequestSchema.parse({});
  const conversation = getLesson(input.lessonNo)?.conversation ?? GENERIC_CONVERSATION;
  const args = { conversation, character: input.character, lessonNo: input.lessonNo, history: input.history, childText: input.childText, maxTurns: conversationMaxTurns(conversation), kanjiMax: input.kanjiMax };
  // FINAL 8: AI の 回数の 上限（IP・1日）を こえたら 台本の 返事
  const r = (await aiAllowed(req)) ? await converse(args).catch(() => scriptedReply(args)) : scriptedReply(args);
  return jsonOk({ success: true, ...r, suggestionsJa: r.suggestionsJa ?? [] } satisfies ConversationResponse);
});
