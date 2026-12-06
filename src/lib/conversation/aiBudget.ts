/**
 * FINAL 8 セキュリティ: AI（Claude）を よんで よいか。
 *  - ANTHROPIC_API_KEY が ない → false（数えない・DB に 書かない）
 *  - 同じ IP から 10分に 120回・サイト全体で 1日 AI_DAILY_LIMIT 回（空なら 3000）を こえたら false
 * false の ときは よぶ がわが 台本の 返事・ルールの 採点を つかう（こどもには いつもどおりに 見える）。
 */
import { aiDailyLimiter, aiIpLimiter, clientIp } from "@/lib/auth/rateLimit";

let warnedDaily = false;

export async function aiAllowed(req: Request | null): Promise<boolean> {
  if (!process.env.ANTHROPIC_API_KEY) return false;
  try {
    if (req) {
      const ip = await aiIpLimiter.hit(clientIp(req));
      if (!ip.ok) return false;
    }
    const day = await aiDailyLimiter.hit("all");
    if (!day.ok) {
      if (!warnedDaily) {
        warnedDaily = true;
        console.warn("[ai-budget] daily AI limit reached; using scripted replies / rule grading");
      }
      return false;
    }
    return true;
  } catch {
    return false;
  }
}
