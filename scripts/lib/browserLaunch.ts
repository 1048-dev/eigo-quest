/**
 * run20: 確認の スクリプトが ブラウザを 立ちあげる ときの きまり。
 * ふつうの chromium（headless）を つかう。PC を ほかの 作業と わけあって いた とき、chrome-headless-shell だけが
 * なんども そとから とめられた（立ちあげた すぐ あとに「browser has been closed」）。ふつうの chromium は おちなかった。
 * EQ_PW_CHANNEL=chromium-headless-shell で もとに もどせる。
 */
export const LAUNCH_OPTS: { channel: string } = { channel: process.env.EQ_PW_CHANNEL ?? "chromium" };
