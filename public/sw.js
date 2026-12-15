/*
 * 改善ループ 26: 電波の ない ところで（ホーム画面の アイコンなどから）ひらいた とき、ブラウザの エラー画面の かわりに 出す 1まい。
 *  - 画面（HTML）を ひらく ときに サーバーへ とどかなかった ときだけ。API・画像・声・スクリプトには さわらない
 *  - なにも ためない（キャッシュを つかわない）。きろく・合い言葉・ログインは いままでどおり
 *  - やめる とき: この ファイルを「self.registration.unregister()」だけに して デプロイする（ファイルを けす だけでは のこる）
 */
const PAGE = `<!doctype html>
<html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>英語クエスト</title>
<style>
body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#0e2020;color:#2a1a03;font-family:system-ui,-apple-system,"Hiragino Maru Gothic ProN","Hiragino Sans","Noto Sans JP",sans-serif}
main{box-sizing:border-box;width:min(92vw,380px);padding:28px 24px;border:4px solid #f2c14e;border-radius:24px;background:#fff6dc;text-align:center}
.e{font-size:56px;line-height:1.2}h1{margin:8px 0;font-size:1.35rem}p{margin:0 0 16px;line-height:1.8}
button{width:100%;padding:14px;border:0;border-radius:16px;background:#f2c14e;color:#2a1a03;font-size:1.1rem;font-weight:800}
</style></head><body><main>
<div class="e" aria-hidden="true">📡</div>
<h1>でんぱが とどかないみたい</h1>
<p>いままでの きろくは ちゃんと のこって いるよ。<br>でんぱの ある ところで もういちど ひらいてね。</p>
<button type="button" onclick="location.reload()">もういちど</button>
</main><script>addEventListener("online",function(){location.reload()})</script></body></html>`;

self.addEventListener("install", () => { self.skipWaiting(); });
self.addEventListener("activate", (e) => {
  // 画面を ひらくのを おそく しない（この ファイルの 起動を またずに サーバーへ）
  e.waitUntil((async () => { await self.registration.navigationPreload?.enable().catch(() => undefined); })());
});
self.addEventListener("fetch", (e) => {
  if (e.request.mode !== "navigate" || e.request.method !== "GET") return;
  e.respondWith((async () => {
    try {
      return (await e.preloadResponse) || (await fetch(e.request));
    } catch {
      return new Response(PAGE, { status: 503, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
    }
  })());
});
