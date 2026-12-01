/**
 * ご意見（run16 B）に そえる「端末の 種類」を 見わける。ブラウザ・サーバー どちらでも 動く（DB を 読まない）。
 * User-Agent そのものは 保存しない。スマホ・タブレット・パソコン の 3つ だけ。
 */
import type { FEEDBACK_DEVICES } from "@/lib/api/contracts";

export type FeedbackDevice = (typeof FEEDBACK_DEVICES)[number];

export function deviceFromUserAgent(ua: string | null | undefined): FeedbackDevice {
  if (!ua) return "unknown";
  if (/iPad|Tablet|PlayBook|Silk|Kindle/i.test(ua) || (/Android/i.test(ua) && !/Mobile/i.test(ua))) return "tablet";
  if (/iPhone|iPod|Android.*Mobile|Mobile.*Firefox|Windows Phone|BlackBerry/i.test(ua)) return "phone";
  if (/Windows NT|Macintosh|X11|Linux|CrOS/i.test(ua)) return "pc";
  return "unknown";
}

/** ブラウザで 見わける（iPad は「Mac」と 名のるので、タッチの 点の 数で 見わける） */
export function detectDevice(nav: { userAgent?: string; maxTouchPoints?: number } | undefined = typeof navigator !== "undefined" ? navigator : undefined): FeedbackDevice {
  if (!nav) return "unknown";
  const ua = nav.userAgent ?? "";
  if (/Macintosh/i.test(ua) && (nav.maxTouchPoints ?? 0) > 1) return "tablet";
  return deviceFromUserAgent(ua);
}

export const DEVICE_LABEL_JA: Record<FeedbackDevice, string> = { phone: "スマートフォン", tablet: "タブレット", pc: "パソコン", unknown: "不明" };
