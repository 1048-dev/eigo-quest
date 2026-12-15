/**
 * 改善ループ 27: この 端末で さいごに あそんで いた お子さまの しるし（サーバーの learnerRef「c…」。User.id では ない）。
 * 電波なしで レッスンを ひらくと サーバーに だれかを きけない。まえは「つづきから」が きょうだいで 共通（"local"）に なり、
 *  - おなじ レッスンを 2人で とちゅうに すると、ひとりの つづきが もう ひとりに 出た
 *  - つながって はじめた レッスンの つづきは、電波なしで ひらくと 出なかった
 * お子さまを えらびなおす・ログアウトすると けす（notifyAccountChanged）。つぎに サーバーに とどいた とき また おぼえる。
 */
import { hasAccountMark } from "@/lib/auth/accountMark";

export const LAST_LEARNER_KEY = "eq-last-learner-v1";
const CHILD_REF = /^c[A-Za-z0-9_-]{1,39}$/;

export function rememberLearner(ref: string | undefined): void {
  try {
    if (ref && CHILD_REF.test(ref)) window.localStorage.setItem(LAST_LEARNER_KEY, ref);
    else if (ref) window.localStorage.removeItem(LAST_LEARNER_KEY);
  } catch { /* つかえない */ }
}

export function forgetLearner(): void {
  try { window.localStorage.removeItem(LAST_LEARNER_KEY); } catch { /* つかえない */ }
}

/** ログインした ことが ある 端末だけ（おためしの 子には つかわない） */
export function lastLearner(): string | undefined {
  try {
    if (!hasAccountMark()) return undefined;
    const ref = window.localStorage.getItem(LAST_LEARNER_KEY);
    return ref && CHILD_REF.test(ref) ? ref : undefined;
  } catch { return undefined; }
}
