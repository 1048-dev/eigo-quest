import { TTS_MANIFEST_URL, ttsAudioUrl } from "@/lib/speech/ttsConfig";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * run15 D の 古い 入り口（むかしは private の Vercel Blob から わたしていた）。
 * run15 E から 音声は デプロイに 入れた しずかな ファイル（public/tts）。run16 A で Blob を 本番の 道すじから はずした ので、
 * ここは しずかな ファイルへ 移動する だけ（古い ページが のこって いても 音が 出る。Blob の 操作の 回数を つかわない）。
 *  GET /api/tts/manifest.json      → /tts/manifest.json
 *  GET /api/tts/<ハッシュ>.mp3     → /tts/audio/<ハッシュ>.mp3（ハッシュの 形だけ。ほかは 404）
 * 合い言葉の cookie が ない ときは middleware が とめる。
 */
export async function GET(req: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  const base = { "x-content-type-options": "nosniff", "x-robots-tag": "noindex" };
  const go = (to: string, cache: string) => new Response(null, { status: 308, headers: { ...base, "cache-control": cache, location: new URL(to, req.url).toString() } });
  if (name === "manifest.json") return go(TTS_MANIFEST_URL, "private, max-age=300");
  const m = name.match(/^([0-9a-z]{22})\.mp3$/);
  if (!m) return new Response("not found", { status: 404, headers: base });
  return go(ttsAudioUrl(m[1]!), "private, max-age=31536000, immutable");
}
