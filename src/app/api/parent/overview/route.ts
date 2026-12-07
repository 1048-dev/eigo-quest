import { requireParentArea } from "@/lib/auth";
import { authFail, authOk, CHILD_NOT_FOUND_JA, withAuthApi } from "@/lib/auth/api";
import { getOwnedChild, getParentOverview } from "@/lib/services/parentService";
import { getDashboard } from "@/lib/services/progressService";

/**
 * GET /api/parent/overview — 子どもごとのようす（レッスン数・連続日数・コイン・総合習得率・最終学習日・にがてな能力）
 * GET /api/parent/overview?skills=<子ども> — その子の 6つの力・推移・わすれかけの ことば。
 *   改善ループ 6: まえは「レーダーを見る」が その子を えらんで /dashboard を ひらき、端末で あそぶ 子まで かわって いた
 */
export const GET = withAuthApi("parent-overview", async (req) => {
  const ctx = await requireParentArea();
  const skillsOf = new URL(req.url).searchParams.get("skills");
  if (skillsOf) {
    const child = await getOwnedChild(ctx.parent.id, skillsOf);
    if (!child) return authFail(CHILD_NOT_FOUND_JA, 404, "NOT_FOUND");
    const d = await getDashboard(child.id);
    return authOk({
      children: [],
      skills: {
        scores: d.scores,
        history: d.history.map((h) => ({ date: h.date, overall: h.overall })),
        weakest: d.weakest.flatMap((w) => (w ? [w.text] : [])),
      },
    });
  }
  return authOk({ children: await getParentOverview(ctx.parent.id) });
});
