/**
 * 「つづきから」（レッスン・テスト・ちからだめし）の おきば。お子さま（ref）ごとに 1つずつ。
 * 改善ループ 5: まえは 端末に 1つで、きょうだいが つぎの レッスンを はじめると まえの 子の つづきが きえた。
 *  - 古い ものは 書く ときに けす（maxAge。中身の at で きめる）
 *  - わける まえの 1つだけの 形（キーに ref が ない）も 読む
 *  - localStorage が つかえない → なにも ない と して あつかう（例外を 投げない）
 */
export type ResumeStore = Pick<Storage, "getItem" | "setItem" | "removeItem" | "key" | "length">;

function storage(): ResumeStore | null {
  try {
    return typeof window !== "undefined" && window.localStorage ? window.localStorage : null;
  } catch {
    return null;
  }
}

const own = (key: string, ref: string) => `${key}:${ref}`;
const refOf = (raw: string | null) => { try { return (JSON.parse(raw ?? "null") as { ref?: unknown } | null)?.ref; } catch { return undefined; } };
const atOf = (raw: string | null) => { try { return Number((JSON.parse(raw ?? "null") as { at?: unknown } | null)?.at) || 0; } catch { return 0; } };

export function readResume(key: string, ref: string, s = storage()): string | null {
  try { return s?.getItem(own(key, ref)) ?? s?.getItem(key) ?? null; } catch { return null; }
}

export function writeResume(key: string, ref: string, v: object, maxAge: number, s = storage(), now = Date.now()): void {
  if (!s) return;
  try {
    for (const k of Array.from({ length: s.length }, (_, i) => s.key(i))) {
      if (k?.startsWith(`${key}:`) && now - atOf(s.getItem(k)) > maxAge) s.removeItem(k);
    }
    s.setItem(own(key, ref), JSON.stringify({ ...v, at: now }));
    if (refOf(s.getItem(key)) === ref) s.removeItem(key);
  } catch { /* いっぱい・きんし */ }
}

export function dropResume(key: string, ref: string, s = storage()): void {
  try {
    s?.removeItem(own(key, ref));
    if (s && refOf(s.getItem(key)) === ref) s.removeItem(key);
  } catch { /* きんし */ }
}
