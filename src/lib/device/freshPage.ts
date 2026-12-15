/**
 * 改善ループ 26: あとから 読む スクリプト（webpack の チャンク）が とどかない とき。
 *  - よわい 電波で いっしゅん きれた → すこし まって もういちど（retryImport）
 *  - ひらいて いる あいだに アプリが あたらしく なった（デプロイ）→ 古い 名まえの スクリプトは もう 404。なんど ためしても だめなので、
 *    画面を 1回だけ 読みなおす（reloadOnce。レッスン・テストは「つづきから」が ある）
 * まえは「うまく ひらけなかったよ」の 画面で「もう いちど」を おしても なおらなかった（React の lazy が しっぱいを おぼえて いる）。
 */
const RELOAD_KEY = "eq-fresh-reload-at";
/** この 時間の うちに 2回は 読みなおさない（ずっと だめな ときに くりかえさない） */
export const RELOAD_GAP_MS = 60_000;

export function isChunkError(e: unknown): boolean {
  const x = (e && typeof e === "object" ? e : {}) as { name?: unknown; message?: unknown };
  return x.name === "ChunkLoadError"
    || /Loading (CSS )?chunk [^ ]+ failed|dynamically imported module|Importing a module script failed/i.test(String(x.message ?? ""));
}

/** さいごの 読みなおしから じゅうぶん たって いるか */
export const mayReload = (last: string | null, now: number) => { const t = Number(last); return !(t > 0) || now < t || now - t > RELOAD_GAP_MS; };

/** スクリプトが とどかない せいなら 画面を 読みなおす（した → true）。電波が ない・さっき した・しるしを のこせない ときは しない */
export function reloadOnce(e: unknown): boolean {
  if (typeof window === "undefined" || !isChunkError(e) || navigator.onLine === false) return false;
  try {
    if (!mayReload(window.sessionStorage.getItem(RELOAD_KEY), Date.now())) return false;
    window.sessionStorage.setItem(RELOAD_KEY, String(Date.now()));
  } catch {
    return false;
  }
  window.location.reload();
  return true;
}

/** import() を 3回まで（webpack は しっぱいした チャンクを つぎの import() で とりなおす） */
export async function retryImport<T>(load: () => Promise<T>, waitMs = 600, tries = 3): Promise<T> {
  for (let i = 1; ; i++) {
    try { return await load(); } catch (e) {
      if (i >= tries) throw e;
      await new Promise((ok) => setTimeout(ok, waitMs * i));
    }
  }
}
