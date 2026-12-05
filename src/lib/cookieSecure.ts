/**
 * FINAL 2: cookie の Secure を つけるか。本番（NODE_ENV=production）は つける。
 * ただし 手もとの 確認（http://localhost の next start）で EQ_INSECURE_COOKIES=1 の ときだけ つけない。
 * WebKit（iPhone の Safari と おなじ エンジン）は http の localhost に Secure の cookie を おくらない ため、
 * ちがう ブラウザの 確認（scripts/cross-browser-check.ts）で ログイン・おためしが つながらなかった。
 * 本番（Vercel）には この 値を 入れない。
 */
export function cookieSecure(): boolean {
  return process.env.NODE_ENV === "production" && process.env.EQ_INSECURE_COOKIES !== "1";
}
