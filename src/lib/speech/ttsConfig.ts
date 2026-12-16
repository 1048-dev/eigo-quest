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
/**
 * 改善ループ 24: 中身を つくりなおした mp3（0 バイト 16 こ〈L944・L945〉・へんな 声 4 こ〈L14・L113・L134・L254〉）。ブラウザは 1年 もって いる
 * （immutable）ので、まえの こわれた ものを つかわない ように URL を かえる。つくりなおしたら（--repair）ここに たす。
 */
const REMADE = new Set("11n0os sd7s6a r4b71w amgsba qjmuwn puqi25 wygqq1 022h8f e2pbn2 v5y29y 5v4f6e u06geo mgy78o dypovj rj1dqt y3knp2 jbuvr6 802104 anx948 7511uh".split(" "));
export const ttsAudioUrl = (hash: string) => `/tts/audio/${hash}.mp3${REMADE.has(ttsIndexId(hash)) ? "?r=1" : ""}`;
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
/**
 * 改善ループ 31: 目じるしの つめた 形（index.bin）。かいわの 声も つくって 文が 43,000 → 86,000 に なり、index.txt は br でも 約 270 KB
 * （Slow 3G で 5秒 いじょう）。目じるしを 数（36 進 6 けた）に して 小さい じゅんに ならべ、となりとの 差を Rice 符号で 書く → 約 175 KB。
 * 形: "EQT1"・k（1 バイト）・数（4 バイト・リトルエンディアン）・ビットの ならび（商は 1 を q こ ＋ 0、あまりは k ビット）。
 * こわれて いる・古い デプロイで ない ときは index.txt に もどる。
 */
export const TTS_INDEX_BIN_KEY = "tts/index.bin";
export const TTS_INDEX_BIN_URL = "/tts/index.bin";
const BIN_MAGIC = [0x45, 0x51, 0x54, 0x31];
const BIN_HEAD = 9;
export function packTtsIndex(hashes: Iterable<string>): Uint8Array {
  const ids = new Set<number>();
  for (const h of hashes) if (/^[0-9a-z]{22}$/.test(h)) ids.add(parseInt(ttsIndexId(h), 36));
  const sorted = [...ids].sort((a, b) => a - b);
  const avg = sorted.length ? (sorted[sorted.length - 1]! + 1) / sorted.length : 1;
  const k = Math.max(0, Math.min(24, Math.floor(Math.log2(Math.max(1, avg * 0.7)))));
  const m = 2 ** k;
  const out = [...BIN_MAGIC, k, ...[0, 8, 16, 24].map((s) => (sorted.length >>> s) & 255)];
  let byte = 0, used = 0;
  const bit = (b: number) => { byte = (byte << 1) | b; if (++used === 8) { out.push(byte); byte = 0; used = 0; } };
  let prev = -1;
  for (const n of sorted) {
    const d = n - prev - 1;
    prev = n;
    for (let q = Math.floor(d / m); q > 0; q--) bit(1);
    bit(0);
    const r = d % m;
    for (let i = k - 1; i >= 0; i--) bit((r >>> i) & 1);
  }
  while (used) bit(1);
  return Uint8Array.from(out);
}
/** よめない ときは null（よぶ ほうが index.txt に もどる） */
export function unpackTtsIndex(b: Uint8Array): Set<string> | null {
  if (b.length < BIN_HEAD || BIN_MAGIC.some((x, i) => b[i] !== x)) return null;
  const k = b[4]!, count = b[5]! + b[6]! * 256 + b[7]! * 65536 + b[8]! * 16777216;
  if (k > 24 || count > b.length * 8) return null;
  const m = 2 ** k;
  const end = b.length * 8;
  let at = BIN_HEAD * 8;
  const ids = new Set<string>();
  let prev = -1;
  for (let i = 0; i < count; i++) {
    let q = 0;
    while (at < end && (b[at >> 3]! >> (7 - (at & 7))) & 1) { q++; at++; }
    at++;
    if (at + k > end) return null; // とちゅうで きれた
    let r = 0;
    for (let j = 0; j < k; j++, at++) r = (r << 1) | ((b[at >> 3]! >> (7 - (at & 7))) & 1);
    prev += q * m + r + 1;
    ids.add(prev.toString(36).padStart(TTS_INDEX_ID_LEN, "0"));
  }
  return ids;
}
/** デプロイに 入れる 場所（public/ の 下。キーと おなじ 形: tts/manifest.json・tts/audio/<ハッシュ>.mp3） */
export const TTS_PUBLIC_DIR = "public";
