import { getStorage } from "@/lib/storage";
import { TTS_MANIFEST_KEY, ttsAudioKey } from "@/lib/speech/ttsConfig";
import { isTtsHash } from "@/lib/speech/ttsKey";
import { parseByteRange } from "@/lib/speech/ttsRange";
import { safeBlobMessage } from "@/lib/storage/vercelBlob";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * run15 D: エマ先生の 前もって つくった 音声（ElevenLabs）を 置き場所（private の Vercel Blob）から わたす。
 *  GET /api/tts/manifest.json … ある 音声の ハッシュの 一覧（数分 キャッシュ。来月 ふえたら デプロイ なしで つかわれる）
 *  GET /api/tts/<ハッシュ>.mp3 … 音声（中身は かわらない ので ながく キャッシュ。iPhone の Safari の ため Range に こたえる）
 * 合い言葉の cookie が ない ときは middleware が とめる。置き場所が ない ときは 404（ブラウザは 読み上げに もどる）。
 */
export async function GET(req: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  const base = { "x-content-type-options": "nosniff", "x-robots-tag": "noindex" };
  try {
    if (name === "manifest.json") {
      const raw = await getStorage().get(TTS_MANIFEST_KEY);
      let hashes: string[] = [];
      if (raw) {
        try {
          const m = JSON.parse(Buffer.from(raw).toString("utf8")) as { hashes?: unknown };
          if (Array.isArray(m.hashes)) hashes = m.hashes.filter((h): h is string => typeof h === "string" && isTtsHash(h));
        } catch { /* こわれて いる → からっぽ */ }
      }
      return Response.json({ hashes }, { headers: { ...base, "cache-control": "private, max-age=300" } });
    }
    const m = name.match(/^([0-9a-z]{22})\.mp3$/);
    if (!m) return new Response("not found", { status: 404, headers: base });
    const data = await getStorage().get(ttsAudioKey(m[1]));
    if (!data) return new Response("not found", { status: 404, headers: { ...base, "cache-control": "private, max-age=60" } });
    const headers = { ...base, "content-type": "audio/mpeg", "accept-ranges": "bytes", "cache-control": "private, max-age=31536000, immutable" };
    const range = parseByteRange(req.headers.get("range"), data.length);
    if (range === "invalid") {
      return new Response(null, { status: 416, headers: { ...headers, "content-range": `bytes */${data.length}` } });
    }
    if (range) {
      const body = data.slice(range.start, range.end + 1);
      return new Response(body, {
        status: 206,
        headers: { ...headers, "content-range": `bytes ${range.start}-${range.end}/${data.length}`, "content-length": String(body.length) },
      });
    }
    return new Response(new Uint8Array(data), { headers: { ...headers, "content-length": String(data.length) } });
  } catch (e) {
    console.error(`[tts] storage ${(e as { code?: string; name?: string } | null)?.code ?? (e as Error)?.name ?? "Error"} ${safeBlobMessage(e)}`);
    return new Response("unavailable", { status: 503, headers: { ...base, "cache-control": "no-store" } });
  }
}
