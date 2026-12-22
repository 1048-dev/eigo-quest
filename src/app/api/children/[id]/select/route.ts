import { requireParent } from "@/lib/auth";
import { authFail, authOk, withAuthApi } from "@/lib/auth/api";
import { ChildIdSchema } from "@/lib/api/contracts";
import { selectChild } from "@/lib/services/parentService";
import { parentHasAccess } from "@/lib/billing/service";
import { learnerRefOf } from "@/lib/auth/learnerRef";

const PLAN_REQUIRED_KANA = "むりょうの きかんが おわったよ。おうちの ひとに みてもらってね。";

const NOT_FOUND_CHILD_JA = "その こは みつからなかったよ。";

/** POST /api/children/:id/select — 「だれが あそぶ？」で選ぶ（子どもが操作するので PIN はいらない） */
export const POST = withAuthApi<{ params: Promise<{ id: string }> }>("children-select", async (_req, { params }) => {
  const ctx = await requireParent();
  const id = ChildIdSchema.safeParse((await params).id);
  if (!id.success) return authFail(NOT_FOUND_CHILD_JA, 404, "NOT_FOUND");
  // FINAL 8: 課金が 有効で おためしが おわり 申し込みが ない → あそべない（記録は のこる。課金が 無効なら いつも とおる）
  if (!(await parentHasAccess(ctx.parent.id))) return authFail(PLAN_REQUIRED_KANA, 402, "PLAN_REQUIRED");
  const child = await selectChild(ctx.parent.id, ctx.session.id, id.data);
  if (!child) return authFail(NOT_FOUND_CHILD_JA, 404, "NOT_FOUND");
  // loop134: えらんだ 子の しるし（画面が すぐ その 子の 声の 速さを つかう・?next= を ほかの 子に つかわない）
  return authOk({ child, messageJa: `${child.nickname}さん、いっしょに がんばろう！`, learnerRef: learnerRefOf({ userId: child.id, kind: "child" }) });
});
