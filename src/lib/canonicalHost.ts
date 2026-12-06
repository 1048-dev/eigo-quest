/**
 * FINAL 8: 独自ドメインに うつした あと、古い ドメイン（*.vercel.app）で ひらかれた 画面を 新しい ドメインへ（308）。
 * CANONICAL_HOST（例 eigo.example.com）が ある ときだけ。API・webhook・cron は うつさない（決済・LINE の 通知が 迷子に ならない）。
 * middleware（Edge）から よぶ ので node の モジュールは つかわない。
 */
export function canonicalRedirect(host: string | null, pathname: string, method: string, canonical = process.env.CANONICAL_HOST?.trim().toLowerCase()): string | null {
  if (!canonical || !host || (method !== "GET" && method !== "HEAD")) return null;
  const h = host.toLowerCase();
  if (h === canonical || h.startsWith("localhost") || h.startsWith("127.0.0.1")) return null;
  if (pathname === "/api" || pathname.startsWith("/api/") || pathname.startsWith("/_next/")) return null;
  return `https://${canonical}`;
}
