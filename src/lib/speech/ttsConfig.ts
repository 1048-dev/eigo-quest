/**
 * run15 D: エマ先生の 声（ElevenLabs で 前もって つくった 音声）の 設定。ひみつ では ない（API キーは ここに 書かない）。
 *  - voiceId: ElevenLabs の 声の ID（npm run tts:generate -- --voices で アカウントで つかえる 声を 見て えらんだ もの）
 *  - modelId: 日本語と 英語を 同じ 声で 話せる 多言語モデル
 * voiceId・modelId・settings を かえると 音声の キー（ハッシュ）が ぜんぶ かわる（つくりなおし）。
 */
export const TTS_VOICE = {
  voiceId: "EXAVITQu4vr4xnSDxMaL",
  voiceName: "Sarah",
  modelId: "eleven_multilingual_v2",
  outputFormat: "mp3_44100_64",
  settings: { stability: 0.5, similarity_boost: 0.75, style: 0.15, use_speaker_boost: true, speed: 1.0 },
} as const;

/** 置き場所の キー（manifest は 1 つ・音声は ハッシュ名） */
export const TTS_MANIFEST_KEY = "tts/manifest.json";
export const ttsAudioKey = (hash: string) => `tts/audio/${hash}.mp3`;
/**
 * ブラウザが とりに いく URL。run15 E: デプロイに 入れた しずかな ファイル（public/tts/。合い言葉の cookie で まもられる）。
 * Vercel Blob（/api/tts/<名前>）は 無料プランの 操作の 上限（1 か月 2,000 回）を アップロードで こえて ストアが とめられた ため
 * やめた。しずかな ファイルは CDN が Range（iPhone の Safari）にも こたえる。
 */
export const TTS_MANIFEST_URL = "/tts/manifest.json";
export const ttsAudioUrl = (hash: string) => `/tts/audio/${hash}.mp3`;
/**
 * 改善ループ 13: 音声が ある 文の 目じるし（ブラウザは manifest.json の かわりに これを よむ）。
 * 音声が 29,000 文に なり manifest.json が 725 KB（よわい 電波の スマホで 6 秒の 待ちを こえ、ブラウザの 声に なった）。
 * 1 文 6 文字（ハッシュの 2 つの 半分の さいごの 3 文字ずつ・約 31 ビット）を ならべて つなげた もの（約 4 わりの 大きさ）。
 * まちがって「ある」と 見ても mp3 が 404 → ブラウザの 声に もどる だけ（47,000 文で 1 文あたり 約 2 万分の 1）。
 */
export const TTS_INDEX_KEY = "tts/index.txt";
export const TTS_INDEX_URL = "/tts/index.txt";
export const TTS_INDEX_ID_LEN = 6;
export const ttsIndexId = (hash: string) => hash.slice(8, 11) + hash.slice(19, 22);
export function buildTtsIndex(hashes: Iterable<string>): string {
  const ids = new Set<string>();
  for (const h of hashes) if (/^[0-9a-z]{22}$/.test(h)) ids.add(ttsIndexId(h));
  return [...ids].sort().join("");
}
export function parseTtsIndex(text: string): Set<string> {
  const t = text.trim();
  const ids = new Set<string>();
  if (!/^[0-9a-z]*$/.test(t) || t.length % TTS_INDEX_ID_LEN) return ids;
  for (let i = 0; i < t.length; i += TTS_INDEX_ID_LEN) ids.add(t.slice(i, i + TTS_INDEX_ID_LEN));
  return ids;
}
/** デプロイに 入れる 場所（public/ の 下。キーと おなじ 形: tts/manifest.json・tts/audio/<ハッシュ>.mp3） */
export const TTS_PUBLIC_DIR = "public";
