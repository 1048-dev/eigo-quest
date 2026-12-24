/**
 * run15 D: エマ先生の 声を ElevenLabs で 前もって つくり、public/tts/ に 置く（run15 E から。つぎの デプロイで 本番に 出る）。
 *   --blob をつけると 本番の Vercel Blob に 置く（無料プランは 1 か月 2,000 回の 操作で ストアが とまるので 有料プランの とき だけ）。
 *
 *   npm run tts:generate -- --dry-run      # 文の 数・文字数・のこりの 文字数（クォータ）だけ 見る（音声は つくらない）
 *   npm run tts:generate -- --voices       # アカウントで つかえる 声の 一覧（名前・ID・性別・なまり）
 *   npm run tts:generate                   # つくる（のこりの 90% まで。もう ある ものは とばす → 来月も 同じ コマンドで つづき）
 *
 *   --ratio 0.9          のこりの 文字数の 何わり まで つかうか（既定 0.9。プランの 1 わりは かならず のこす）
 *   --quota-limit N      プランの 1 か月の 文字数（API キーに User: Read が ない ときの 見つもりを かえる）
 *   --quota-used N       ElevenLabs の 画面で 見た「つかった クレジット」（--quota-limit と いっしょに）。
 *                        manifest に「いまの 時点の 記録」として のこし、つぎからは その あと この スクリプトが つかった ぶんを たす（31 日 有効）。
 *                        改善ループ 18: プランを 月の とちゅうで 上げると ElevenLabs の クレジットは あたらしく なる のに、
 *                        カレンダーの 月で 数えた 見つもりは 上げる 前の ぶんも ひいて いた（12 月: 見つもり 1,800,078 ↔ ほんとう 856,188）。
 *
 * クォータ: API キーに「User: Read」が あれば ElevenLabs の 記録。なければ 同時実行数の ヘッダーで プランを 見つもり、
 *   この スクリプトが 今月（カレンダーの 月）つかった 文字数を manifest に きろくして ひく。
 *   ElevenLabs が「クォータを こえた」と こたえたら そこで きれいに やめる（manifest は 保存）。
 *   --repair             改善ループ 24: こわれた mp3（0 バイト など）と --redo の 文 だけ つくりなおす（あたらしい 文は つくらない）。
 *                        こんかいは クレジットの のこりが --floor（既定 190,000 ＝ PLAN「about 190,000 remain」）に なるまで つかえる
 *   --redo <ハッシュ,…>  中身が へんな mp3（scripts/loop24-voice-audit.ts で 見つけた もの）を つくりなおす（--repair と いっしょに）
 *   --topup-total N      改善ループ 31: 記録（--quota-used）の あとに オーナーが 買いたした クレジットの 合計（足し算では なく 合計なので 2回 うごかしても 2回 たさない）。manifest に のこす
 *   --reserve N          改善ループ 31: のこりが N クレジットに なるまで つかう（20,000 より 小さく できない）。つけない ときは いままでどおり プランの 1わりを のこす。
 *                        クレジットは character-cost ヘッダーの ほんとうの 値で かぞえて とめる
 *   --max-chars N        この 文字数で やめる（ratio より 小さい とき）
 *   --from N --to N      レッスンの はんい（既定 ぜんぶ。じゅんばんは レッスン 1 から）
 *   --concurrency 3      同時に つくる 数（既定 3）
 *   --timeout 10800      何秒で やめるか（既定 3 時間。とちゅうで やめても manifest は 保存する）
 *   --secrets <file>     ひみつの ファイル（ELEVENLABS_API_KEY・BLOB_READ_WRITE_TOKEN・STORAGE_DRIVER）。
 *                        既定は 環境変数 EQ_SECRETS_FILE か デスクトップの eigo-quest-secrets.txt
 *
 * ひみつ（API キー・トークン）は 表示しない・ファイルに 書かない。
 * 音声は .data/tts/<ハッシュ>.mp3 にも のこす（アップロードに 失敗しても お金を 2 回 はらわない）。
 */
import { existsSync, linkSync, mkdirSync, readFileSync, renameSync, rmSync, statSync } from "node:fs";
import { readFile, rename, rm, stat, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

const argv = process.argv.slice(2);
const has = (name: string) => argv.includes(`--${name}`);
const arg = (name: string) => {
  const i = argv.indexOf(`--${name}`);
  return i >= 0 ? argv[i + 1] : undefined;
};
const num = (name: string, def: number) => {
  const v = arg(name);
  if (v === undefined) return def;
  const n = Number(v);
  if (!Number.isFinite(n) || n <= 0) {
    console.error(`--${name} は 正の 数で: ${v}`);
    process.exit(2);
  }
  return n;
};

if (has("help") || has("h")) {
  console.log("使い方: npm run tts:generate [-- --dry-run | --voices] [-- --ratio 0.9] [-- --max-chars N] [-- --from N --to N] [-- --concurrency 3] [-- --timeout 10800] [-- --secrets <file>]");
  process.exit(0);
}

/**
 * 改善ループ 24: ディスクが いっぱいの とき（2026-12-14）0 バイトの mp3 が 16 こ のこり、「もう ある」と 見て 本番まで 出て いた。
 *  - 書く ときは べつの 名前に 書いて 大きさを たしかめてから 名前を かえる（とちゅうの ファイルを のこさない）
 *  - MIN_MP3 より 小さい ファイルは「ない」と 見る
 */
const MIN_MP3 = 500;
const okMp3 = (f: string) => existsSync(f) && statSync(f).size >= MIN_MP3;
async function writeWhole(file: string, data: Uint8Array): Promise<void> {
  const tmp = `${file}.${process.pid}.tmp`;
  try {
    await writeFile(tmp, data);
    if ((await stat(tmp)).size !== data.length) throw new Error("とちゅうまでしか 書けなかった");
    await rename(tmp, file);
  } catch (e) {
    await rm(tmp, { force: true }).catch(() => undefined);
    if ((e as NodeJS.ErrnoException).code === "ENOSPC") throw new FatalError("ディスクが いっぱいです（C: を あけて から もういちど）");
    throw e;
  }
}

/** run15 E: デプロイに 入れる public/ の 下に 置く（キー tts/... → public/tts/...） */
function publicDirStorage(root: string) {
  const file = (key: string) => {
    if (!/^tts\/[0-9a-z/._-]+$/.test(key) || key.includes("..")) throw new Error(`おかしな キー: ${key}`);
    return path.join(root, ...key.split("/"));
  };
  return {
    description: `デプロイの しずかな ファイル（${path.relative(process.cwd(), root) || "."}/tts）`,
    async get(key: string): Promise<Uint8Array | null> {
      const f = file(key);
      return existsSync(f) ? new Uint8Array(await readFile(f)) : null;
    },
    async put(key: string, data: Uint8Array): Promise<void> {
      const f = file(key);
      mkdirSync(path.dirname(f), { recursive: true });
      await writeWhole(f, data);
    },
    /** 改善ループ 31: .data/tts の mp3 への ハードリンク（ディスクを 2 ばい つかわない） */
    link(src: string, key: string): void {
      const f = file(key);
      mkdirSync(path.dirname(f), { recursive: true });
      const tmp = `${f}.${process.pid}.lnk`;
      rmSync(tmp, { force: true });
      linkSync(src, tmp);
      renameSync(tmp, f);
    },
  };
}

/** ひみつの ファイル（KEY=VALUE）を 読んで、まだ ない 環境変数だけ 入れる。値は 表示しない */
function loadSecrets(): string | null {
  const file = arg("secrets") ?? process.env.EQ_SECRETS_FILE ?? path.join(os.homedir(), "Desktop", "eigo-quest-secrets.txt");
  if (!existsSync(file)) return null;
  const wanted = new Set(["ELEVENLABS_API_KEY", "BLOB_READ_WRITE_TOKEN", "STORAGE_DRIVER", "BLOB_PREFIX"]);
  for (const line of readFileSync(file, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*[=:]\s*(.*?)\s*$/);
    if (!m || !wanted.has(m[1]) || process.env[m[1]]) continue;
    process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
  return file;
}

const API = "https://api.elevenlabs.io";
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

class FatalError extends Error {}

async function api(pathname: string, init: RequestInit = {}, timeoutMs = 60_000): Promise<Response> {
  const key = process.env.ELEVENLABS_API_KEY;
  if (!key) throw new FatalError("ELEVENLABS_API_KEY が ありません（ひみつの ファイルを --secrets で）");
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    return await fetch(`${API}${pathname}`, { ...init, headers: { ...(init.headers ?? {}), "xi-api-key": key }, signal: ctrl.signal });
  } finally {
    clearTimeout(t);
  }
}

interface Quota { limit: number; used: number; resetAt: string | null; tier: string }

/**
 * API キーに「User: Read」の 権限が ない ときは null（その ときは 同時実行数の ヘッダーから プランを 見つもる）。
 * ElevenLabs の 1 か月の 文字数（2026 年）: Starter 30,000 / Creator 100,000 / Pro 500,000 / Scale 2,000,000 / Business 11,000,000
 */
async function quota(): Promise<Quota | null> {
  const r = await api("/v1/user/subscription", {}, 20_000);
  if (r.status === 401) {
    const t = await r.text();
    if (/missing_permissions|user_read/.test(t)) return null;
    throw new FatalError(`ElevenLabs の キーが つかえません: HTTP 401`);
  }
  if (!r.ok) throw new FatalError(`サブスクリプションの 情報が とれません: HTTP ${r.status}`);
  const j = (await r.json()) as { character_limit: number; character_count: number; next_character_count_reset_unix?: number; tier?: string };
  return {
    limit: j.character_limit,
    used: j.character_count,
    resetAt: j.next_character_count_reset_unix ? new Date(j.next_character_count_reset_unix * 1000).toISOString() : null,
    tier: j.tier ?? "?",
  };
}

/** 同時実行数の 上限 → プランの 1 か月の 文字数（user_read が ない ときの 見つもり） */
function planLimitFromConcurrency(maxConcurrent: number): { tier: string; limit: number } {
  if (maxConcurrent >= 15) return { tier: "scale 以上（見つもり）", limit: 2_000_000 };
  if (maxConcurrent >= 10) return { tier: "pro（見つもり）", limit: 500_000 };
  if (maxConcurrent >= 5) return { tier: "creator（見つもり）", limit: 100_000 };
  if (maxConcurrent >= 3) return { tier: "starter（見つもり）", limit: 30_000 };
  return { tier: "free（見つもり）", limit: 10_000 };
}

/** クォータを こえた（のこり 文字数が わかれば remaining） */
class QuotaError extends FatalError {
  constructor(msg: string, readonly remaining: number | null) { super(msg); }
}

let lastMaxConcurrent = 0;
/** character-cost ヘッダー（ElevenLabs が 1 文ごとに こたえる ほんとうの クレジット） */
let costHeaderSum = 0;
/** さいごの 1 文の character-cost（なければ NaN）。worker で すぐ 読む（await の あいだに かわらない ように synthesize の かえり値で わたす） */

/** 1 つの 文を 音声に（429・5xx は まって やりなおす） */
async function synthesize(text: string, voice: typeof import("@/lib/speech/ttsConfig").TTS_VOICE): Promise<{ bytes: Uint8Array; cost: number }> {
  const body = JSON.stringify({ text, model_id: voice.modelId, voice_settings: voice.settings });
  for (let attempt = 1; ; attempt++) {
    let r: Response;
    try {
      r = await api(`/v1/text-to-speech/${voice.voiceId}?output_format=${voice.outputFormat}`, {
        method: "POST", headers: { "content-type": "application/json", accept: "audio/mpeg" }, body,
      }, 90_000);
    } catch (e) {
      if (e instanceof FatalError || attempt >= 6) throw e;
      await sleep(Math.min(60_000, 2000 * 2 ** attempt));
      continue;
    }
    const mc = Number(r.headers.get("maximum-concurrent-requests"));
    if (Number.isFinite(mc) && mc > 0) lastMaxConcurrent = mc;
    const cost = Number(r.headers.get("character-cost"));
    if (r.ok && Number.isFinite(cost) && cost > 0) costHeaderSum += cost;
    if (r.ok) {
      const buf = new Uint8Array(await r.arrayBuffer());
      if (buf.length < 500) throw new Error(`音声が 小さすぎます（${buf.length} バイト）`);
      return { bytes: buf, cost: Number.isFinite(cost) && cost > 0 ? cost : NaN };
    }
    let detail = "";
    try { detail = JSON.stringify((await r.json() as { detail?: unknown }).detail ?? "").slice(0, 300); } catch { /* */ }
    if (/quota_exceeded|credits remaining/.test(detail)) {
      const m = detail.match(/(\d[\d,]*)\s+credits remaining/);
      throw new QuotaError(`クォータに とどきました（${detail.slice(0, 200)}）`, m ? Number(m[1].replace(/,/g, "")) : null);
    }
    if (r.status === 401 || r.status === 402) throw new FatalError(`ElevenLabs: HTTP ${r.status} ${detail}`);
    if ((r.status === 429 || r.status >= 500) && attempt < 8) {
      const ra = Number(r.headers.get("retry-after"));
      const wait = Number.isFinite(ra) && ra > 0 ? ra * 1000 : Math.min(90_000, 1500 * 2 ** attempt);
      console.log(`   … HTTP ${r.status}・${Math.round(wait / 1000)} 秒 まって やりなおし（${attempt} 回目）`);
      await sleep(wait);
      continue;
    }
    throw new Error(`ElevenLabs: HTTP ${r.status} ${detail}`);
  }
}

interface Manifest {
  version: 1;
  voiceId: string;
  voiceName: string;
  modelId: string;
  updatedAt: string;
  /** これまで つくった 文字数（この スクリプトで 数えた もの） */
  chars: number;
  /** 月（YYYY-MM）ごとに この スクリプトが つかった 文字数（User: Read が ない ときの クォータの 見つもり） */
  usage?: Record<string, number>;
  /** 同時実行数の ヘッダーから 見つもった プラン */
  plan?: { maxConcurrent: number; limit: number; tier: string };
  /** クォータに とどいた とき ElevenLabs が おしえた のこり */
  lastRemaining?: { month: string; at: string; remaining: number };
  /** 改善ループ 18: ElevenLabs の 画面で 見た 記録（--quota-used / --quota-limit）。charsAt は その とき の chars */
  quotaSnapshot?: { at: string; used: number; limit: number; charsAt: number };
  /** 改善ループ 31: quotaSnapshot の あとに 買いたした クレジットの 合計（--topup-total） */
  topupTotal?: number;
  /**
   * 改善ループ 18: 記録の あと つかった クレジット（character-cost ヘッダーが ある 文は その 値・ない 文は 文字数＝多めに 見る）。
   * ある ときは charsAt より こちらを つかう。
   */
  snapshotSpend?: number;
  /** character-cost ヘッダーが とれた 文の 文字数と クレジットの 合計（文字 → クレジットの 比） */
  costRatio?: { chars: number; cost: number };
  /** ElevenLabs が こたえた character-cost ヘッダーの 合計（あれば） */
  reportedCost?: number;
  hashes: string[];
}

async function main(): Promise<number> {
  const secretsFile = loadSecrets();
  const timeoutSec = num("timeout", 10_800);
  const deadline = Date.now() + timeoutSec * 1000;
  const killer = setTimeout(() => { console.error(`⏱ ${timeoutSec + 120} 秒を こえたので 中止`); process.exit(3); }, (timeoutSec + 120) * 1000);
  killer.unref();

  const { TTS_VOICE, TTS_MANIFEST_KEY, TTS_INDEX_BIN_KEY, TTS_INDEX_KEY, TTS_PUBLIC_DIR, buildTtsIndex, packTtsIndex, ttsAudioKey } = await import("@/lib/speech/ttsConfig");

  if (has("voices")) {
    const r = await api("/v1/voices", {}, 30_000);
    if (!r.ok) throw new FatalError(`声の 一覧が とれません: HTTP ${r.status}${r.status === 401 ? "（API キーに Voices: Read の 権限が ありません。ElevenLabs の API キーの 設定で ゆるして ください）" : ""}`);
    const j = (await r.json()) as { voices: { voice_id: string; name: string; category?: string; labels?: Record<string, string>; description?: string }[] };
    for (const v of j.voices) {
      const l = v.labels ?? {};
      console.log(`${v.voice_id}  ${v.name.padEnd(28)} ${(v.category ?? "").padEnd(10)} ${[l.gender, l.age, l.accent, l.descriptive ?? l.description, l.use_case ?? l["use case"]].filter(Boolean).join(" / ")}`);
    }
    return 0;
  }

  const { LESSONS } = await import("@/lib/curriculum");
  const { allTtsJobs, LATER_KINDS, ttsChars } = await import("@/lib/speech/ttsPlan");
  const { extraTtsLines } = await import("@/lib/speech/ttsExtra");
  const { sameSoundTexts, ttsHash } = await import("@/lib/speech/ttsKey");
  const from = num("from", 1);
  const to = num("to", Number.MAX_SAFE_INTEGER);
  const lessons = LESSONS.filter((l) => l.lessonNo >= from && l.lessonNo <= to);
  const t0 = Date.now();
  // 改善ループ 23: まとめ・としょかん・ちからだめしの 文も
  const jobs = allTtsJobs(lessons, await extraTtsLines());
  const totalChars = jobs.reduce((a, j) => a + ttsChars(j.text), 0);
  console.log(`▶ エマ先生の 声（${TTS_VOICE.voiceName}・${TTS_VOICE.modelId}）: レッスン ${lessons.length}・文 ${jobs.length}・${totalChars.toLocaleString()} 文字（計算 ${((Date.now() - t0) / 1000).toFixed(1)} 秒）`);
  const byKind = new Map<string, { n: number; c: number }>();
  for (const j of jobs) {
    const k = byKind.get(j.kind) ?? { n: 0, c: 0 };
    k.n++; k.c += ttsChars(j.text);
    byKind.set(j.kind, k);
  }
  for (const [k, v] of byKind) console.log(`   ${k.padEnd(8)} ${String(v.n).padStart(6)} 文  ${v.c.toLocaleString().padStart(10)} 文字`);
  const bands = new Map<number, number>();
  for (const j of jobs) { const b = Math.floor((j.lessonNo - 1) / 360); bands.set(b, (bands.get(b) ?? 0) + ttsChars(j.text)); }
  for (const [b, c] of [...bands].sort((a, z) => a[0] - z[0])) console.log(`   L${b * 360 + 1}〜${(b + 1) * 360}: ${c.toLocaleString()} 文字`);

  if (!process.env.ELEVENLABS_API_KEY) {
    console.log(`   （ELEVENLABS_API_KEY が ない ので クォータは 見ません${secretsFile ? "" : "・ひみつの ファイルが 見つかりません"}）`);
    return has("dry-run") ? 0 : 2;
  }

  // 置き場所と いまの manifest。
  // run15 E: 既定は デプロイに 入れる public/tts/（Vercel Blob の 無料プランは 1 か月 2,000 回の 操作で ストアが とめられる。
  // 2,027 この アップロードで こえて しまった）。つくった あと `npx --yes vercel@latest deploy --prod --yes` で 本番に 出る。
  // --blob を つけた ときだけ 本番の Vercel Blob（有料プランに した とき など）。
  let storage: { description: string; get(key: string): Promise<Uint8Array | null>; put(key: string, data: Uint8Array, contentType?: string): Promise<void>; link?(src: string, key: string): void };
  if (has("blob")) {
    process.env.STORAGE_DRIVER ||= "vercel-blob";
    const { getStorage, storageConfig } = await import("@/lib/storage");
    const cfg = storageConfig();
    if (cfg.missing.length) { console.error(`置き場所の 設定が 足りません: ${cfg.missing.join(", ")}`); return 2; }
    storage = getStorage();
  } else {
    storage = publicDirStorage(path.join(process.cwd(), TTS_PUBLIC_DIR));
  }
  let manifest: Manifest = { version: 1, voiceId: TTS_VOICE.voiceId, voiceName: TTS_VOICE.voiceName, modelId: TTS_VOICE.modelId, updatedAt: "", chars: 0, hashes: [] };
  // 置き場所に manifest が なければ 手元の .data/tts/manifest.json（今月 つかった 文字数も ここに ある → 2 回 はらわない）
  const raw = (await storage.get(TTS_MANIFEST_KEY)) ?? (existsSync(path.join(process.cwd(), ".data", "tts", "manifest.json")) ? new Uint8Array(readFileSync(path.join(process.cwd(), ".data", "tts", "manifest.json"))) : null);
  if (raw) {
    try { manifest = { ...manifest, ...(JSON.parse(Buffer.from(raw).toString("utf8")) as Manifest) }; } catch { console.log("   manifest が こわれて いる ので あたらしく つくります"); }
  }
  const usage = (manifest.usage ??= {});
  const month = new Date().toISOString().slice(0, 7);

  // クォータ: API（User: Read の 権限が ある とき）→ なければ プランの 文字数 − この スクリプトが 今月 つかった 文字数
  const ratio = Number(arg("ratio") ?? 0.9);
  if (!(ratio > 0 && ratio <= 1)) { console.error("--ratio は 0〜1"); return 2; }
  const maxChars = num("max-chars", Number.MAX_SAFE_INTEGER);
  const repair = has("repair");
  const reserve = has("reserve") ? Math.max(20_000, num("reserve", 20_000)) : null;
  const floor = reserve ?? Math.max(190_000, num("floor", 190_000));
  /** --reserve の とき: こんかい つかって よい クレジット（ほんとうの 値で かぞえて とめる） */
  let creditBudget = Infinity;
  let perCharCost = 1;
  const q = await quota();
  let budget = NaN;
  const limitArg = arg("quota-limit");
  /**
   * のこりの 90% まで。ただし プランの 10% は かならず のこす（同じ 月に もう一度 うごかしても「のこりの 90%」を くりかえさない）
   */
  const budgetOf = (limit: number, remaining: number) =>
    Math.max(0, Math.min(Math.floor(remaining * ratio), Math.floor(remaining - limit * (1 - ratio)), maxChars));
  const planBudget = (limit: number, tier: string) => {
    const usedHere = usage[month] ?? 0;
    const remaining = Math.max(0, limit - usedHere);
    budget = budgetOf(limit, remaining);
    console.log(`   クォータ（${tier}・API キーに User: Read が ない ので 見つもり）: ${limit.toLocaleString()} 文字 − 今月 この スクリプトで ${usedHere.toLocaleString()} = のこり ${remaining.toLocaleString()}・こんかい つかう 上限 ${budget.toLocaleString()}`);
  };
  const usedArg = arg("quota-used");
  if (!q && usedArg !== undefined) {
    const used = Number(usedArg), limit = Number(limitArg);
    if (!(used >= 0) || !(limit > 0)) { console.error("--quota-used は --quota-limit と いっしょに（どちらも 数）"); return 2; }
    manifest.quotaSnapshot = { at: new Date().toISOString(), used, limit, charsAt: manifest.chars };
    manifest.snapshotSpend = 0;
    delete manifest.topupTotal; // 画面の 数に もう 入って いる
    console.log(`   ElevenLabs の 画面の 記録を のこします: ${used.toLocaleString()} / ${limit.toLocaleString()}`);
  }
  if (arg("topup-total") !== undefined) {
    manifest.topupTotal = num("topup-total", 0);
    console.log(`   買いたした クレジットを のこします: ${manifest.topupTotal.toLocaleString()}`);
  }
  if (reserve !== null && !q && !manifest.quotaSnapshot) { console.error("--reserve は --quota-used / --quota-limit の 記録が ある とき だけ"); return 2; }
  const snap = manifest.quotaSnapshot;
  const snapAgeDays = snap ? (Date.now() - Date.parse(snap.at)) / 86_400_000 : Infinity;
  if (q) {
    const remaining = Math.max(0, q.limit - q.used);
    if (reserve !== null) creditBudget = Math.max(0, remaining - reserve);
    budget = reserve !== null ? Math.min(maxChars, Number.MAX_SAFE_INTEGER) : budgetOf(q.limit, remaining);
    console.log(`   クォータ（${q.tier}）: ${q.used.toLocaleString()} / ${q.limit.toLocaleString()} 文字 つかった・のこり ${remaining.toLocaleString()}・こんかい つかう 上限 ${budget.toLocaleString()}${q.resetAt ? `・リセット ${q.resetAt}` : ""}`);
  } else if (snap && snapAgeDays < 31) {
    const since = manifest.snapshotSpend ?? Math.max(0, manifest.chars - snap.charsAt);
    const topup = manifest.topupTotal ?? 0;
    // 改善ループ 211: 記録からの 計算（のこり 約 58,000）より ElevenLabs が あとで「のこり 28」と 言った → 記録の あとに API が 言った のこりが 少なければ そちらを しんじる
    const lr = manifest.lastRemaining;
    const apiLeft = lr && lr.month === month && Date.parse(lr.at) > Date.parse(snap.at) ? lr.remaining : Number.POSITIVE_INFINITY;
    const remaining = Math.min(apiLeft, Math.max(0, snap.limit - snap.used - since + topup));
    if (Number.isFinite(apiLeft)) console.log(`   のこりは ElevenLabs が さいごに 言った ${apiLeft.toLocaleString()} を つかう（記録からの 計算より 少ない とき）`);
    const credits = repair || reserve !== null ? Math.max(0, remaining - floor) : budgetOf(snap.limit, remaining);
    if (reserve !== null) creditBudget = credits;
    // 1 文字 あたりの クレジット（ヘッダーで 1,000 文字 いじょう はかれた とき だけ。1 より 大きく しない）
    const cr = manifest.costRatio;
    const perChar = cr && cr.chars >= 1000 ? Math.min(1, Math.max(0.05, cr.cost / cr.chars)) : 1;
    perCharCost = perChar;
    budget = Math.min(maxChars, Math.floor(credits / perChar));
    if (perChar < 1) console.log(`   1 文字 あたり ${perChar.toFixed(3)} クレジット（character-cost ヘッダー・${cr!.chars.toLocaleString()} 文字で はかった）→ クレジット ${credits.toLocaleString()} ＝ 約 ${budget.toLocaleString()} 文字`);
    console.log(`   クォータ（ElevenLabs の 画面の 記録 ${snap.at.slice(0, 16)}: ${snap.used.toLocaleString()} / ${snap.limit.toLocaleString()}・その あと この スクリプトで ${since.toLocaleString()}${topup ? `・買いたし ${topup.toLocaleString()}` : ""}）: のこり ${remaining.toLocaleString()}・こんかい つかう 上限 ${budget.toLocaleString()}（${repair || reserve !== null ? `${floor.toLocaleString()} クレジットは のこす` : `${snap.limit.toLocaleString()} の 1わりは のこす`}）`);
  } else if (limitArg) {
    planBudget(Number(limitArg), "--quota-limit");
  } else if (manifest.plan && has("dry-run")) {
    // 改善ループ 13: 前に 見つもった プランは dry-run だけ（プランを 上げても 古い「creator」の まま 0 文字で おわって いた）。
    // ほんとうに つくる ときは さいしょの 1 文の ヘッダーで もういちど 見つもる
    planBudget(manifest.plan.limit, `${manifest.plan.tier}・前に 見つもった もの`);
  } else {
    console.log("   クォータ: API キーに User: Read が ない・プランは さいしょの 1 文を つくった ときの ヘッダーで 見つもります");
  }
  if (manifest.lastRemaining && manifest.lastRemaining.month === month) {
    console.log(`   （${manifest.lastRemaining.at} に ElevenLabs が「のこり ${manifest.lastRemaining.remaining.toLocaleString()}」と 言いました）`);
  }

  const done = new Set(manifest.hashes);
  const redo = new Set((arg("redo") ?? "").split(",").filter(Boolean));
  if (redo.size && !repair) { console.error("--redo は --repair と いっしょに"); return 2; }
  if (!has("blob")) {
    // public/tts に ない 音声は 手元の .data/tts から うつす（なければ「まだ ない」に もどす。お金を かけずに 手元から つくりなおせる）
    const pubAudio = (h: string) => path.join(process.cwd(), TTS_PUBLIC_DIR, ttsAudioKey(h));
    let copied = 0, missing = 0;
    for (const h of [...done]) {
      if (redo.has(h)) { done.delete(h); continue; }
      if (okMp3(pubAudio(h))) continue;
      const cached = path.join(process.cwd(), ".data", "tts", `${h}.mp3`);
      if (okMp3(cached)) { await storage.put(ttsAudioKey(h), new Uint8Array(await readFile(cached))); copied++; }
      else { done.delete(h); missing++; redo.add(h); }
    }
    if (copied || missing) console.log(`   public/tts へ 手元から うつした ${copied}・手元にも ない ${missing}（つくりなおし）`);
  }
  // 改善ループ 31（オーナーの 12/16 の きめごと）: 1. レッスンの 声 → 2. かいわ（L1 から）→ 3. としょかん・ほか。それぞれ レッスンの じゅん。
  // recap（まとめ・数や 年の 問題の 声。約 170 文）は レッスンで きく もの なので 1 に 入れる
  const rank = (j: (typeof jobs)[number]) => (!LATER_KINDS.has(j.kind) || j.kind === "recap" ? 0 : j.kind === "conversation" ? 1 : 2);
  // おなじ よみかたの 声が もう ある（これから つくる）文は つくらない（画面は ttsUrlNow で それを つかう）
  const will = new Set(done);
  const covered: string[] = [];
  const pending = jobs
    .filter((j) => !done.has(j.hash) && (!repair || redo.has(j.hash)))
    .map((j, i) => ({ j, i }))
    .sort((a, b) => rank(a.j) - rank(b.j) || a.i - b.i)
    .map((x) => x.j)
    .filter((j) => {
      if (!repair && LATER_KINDS.has(j.kind) && sameSoundTexts(j.text).some((t) => will.has(ttsHash(t)))) { covered.push(j.hash); return false; }
      will.add(j.hash);
      return true;
    });
  if (covered.length) console.log(`   おなじ よみかたの 声を つかう（つくらない）: ${covered.length} 文`);
  if (repair) for (const j of pending) console.log(`   なおす: L${j.lessonNo} ${j.hash}「${j.text.slice(0, 60)}」`);
  const pendingChars = pending.reduce((a, j) => a + ttsChars(j.text), 0);
  console.log(`   置き場所: ${storage.description}・もう ある ${jobs.length - pending.length}・のこり ${pending.length} 文（${pendingChars.toLocaleString()} 文字）`);

  const cacheDir = path.join(process.cwd(), ".data", "tts");
  mkdirSync(cacheDir, { recursive: true });
  // 改善ループ 22: noConv = かいわ・としょかん などを のぞいた そろいかた（ループ 21 までの 数と おなじ もの）
  const coverage = (set: Set<string>, noConv = false) => {
    const byLesson = new Map<number, boolean>();
    for (const j of jobs) if (!noConv || !LATER_KINDS.has(j.kind)) byLesson.set(j.lessonNo, (byLesson.get(j.lessonNo) ?? true) && (set.has(j.hash) || sameSoundTexts(j.text).some((t) => set.has(ttsHash(t)))));
    let full = 0, upto = 0, contiguous = true;
    for (const l of lessons) {
      const ok = byLesson.get(l.lessonNo) ?? true;
      if (ok) full++;
      if (ok && contiguous) upto = l.lessonNo; else contiguous = false;
    }
    return { full, upto };
  };

  if (has("dry-run")) {
    const c = coverage(done), cn = coverage(done, true);
    if (!Number.isFinite(budget)) planBudget(100_000, "creator と 仮定");
    // 上限で どこまで できるか
    let acc = 0; const sim = new Set(done);
    for (const j of pending) { const c2 = ttsChars(j.text); if (acc + c2 > budget) break; acc += c2; sim.add(j.hash); }
    const c3 = coverage(sim);
    console.log(`   いま: 音声が そろった レッスン ${c.full}（L1〜L${c.upto} まで つづけて）・かいわ・としょかん など いがい: ${cn.full}（L1〜L${cn.upto}）`);
    console.log(`   こんかい つくると: ${acc.toLocaleString()} 文字・そろう レッスン ${c3.full}（L1〜L${c3.upto} まで）`);
    console.log("   （dry-run: 音声は つくりません）");
    return 0;
  }

  const saveManifest = async () => {
    manifest.hashes = [...done];
    manifest.updatedAt = new Date().toISOString();
    manifest.voiceId = TTS_VOICE.voiceId; manifest.voiceName = TTS_VOICE.voiceName; manifest.modelId = TTS_VOICE.modelId;
    const body = new TextEncoder().encode(JSON.stringify(manifest));
    await storage.put(TTS_MANIFEST_KEY, body, "application/json");
    // 改善ループ 13: ブラウザが よむ ちいさい 目じるし（src/lib/speech/ttsConfig.ts の buildTtsIndex）
    await storage.put(TTS_INDEX_KEY, new TextEncoder().encode(buildTtsIndex(done)), "text/plain");
    await storage.put(TTS_INDEX_BIN_KEY, packTtsIndex(done), "application/octet-stream");
    await writeFile(path.join(cacheDir, "manifest.json"), body);
  };

  /** はらった クレジット ＋ いま つくって いる 文の 見つもり（--reserve を こえない ように） */
  let paid = 0, flying = 0;
  let spent = 0, made = 0, reused = 0, failed = 0, idx = 0, stopReason = "";
  let sinceSave = 0;
  const concurrency = Math.min(13, Math.floor(num("concurrency", 3)));
  const started = Date.now();
  let fatal: Error | null = null;

  const next = (): (typeof pending)[number] | null => {
    if (stopReason || fatal) return null;
    if (Date.now() > deadline) { stopReason = "時間ぎれ"; return null; }
    const j = pending[idx];
    if (!j) return null;
    const file = path.join(cacheDir, `${j.hash}.mp3`);
    const c = okMp3(file) && !redo.has(j.hash) ? 0 : ttsChars(j.text);
    // プランが まだ わからない ときは さいしょの 1 文だけ（ヘッダーで 見つもる）
    const est = Math.ceil(c * Math.max(perCharCost, 0.5) * 1.2) + 1;
    if (c && paid + flying + est > creditBudget) { stopReason = `のこす クレジットの 上限（こんかい ${Math.round(paid).toLocaleString()} つかった・${floor.toLocaleString()} のこす）`; return null; }
    // --reserve の ときは クレジットだけで とめる（文字の 見つもりでは とめない。--max-chars は きく）
    if (Number.isFinite(creditBudget) ? spent + c > maxChars : Number.isFinite(budget) ? spent + c > budget : spent > 0) {
      if (Number.isFinite(budget)) stopReason = `上限（${budget.toLocaleString()} 文字）`;
      return null;
    }
    spent += c; idx++;
    if (c) flying += est;
    return j;
  };

  const worker = async () => {
    for (let j = next(); j; j = next()) {
      const n = idx;
      const file = path.join(cacheDir, `${j.hash}.mp3`);
      try {
        let bytes: Uint8Array;
        if (okMp3(file) && !redo.has(j.hash)) { bytes = new Uint8Array(await readFile(file)); reused++; }
        else {
          const n = ttsChars(j.text);
          const est = Math.ceil(n * Math.max(perCharCost, 0.5) * 1.2) + 1;
          let out: Awaited<ReturnType<typeof synthesize>>;
          try { out = await synthesize(j.text, TTS_VOICE); } finally { flying -= est; }
          bytes = out.bytes;
          // お金は もう はらった ので、書く 前に かぞえる（ディスクが いっぱいでも 記録に のこす）
          paid += Number.isFinite(out.cost) ? out.cost : n;
          if (manifest.quotaSnapshot) manifest.snapshotSpend = (manifest.snapshotSpend ?? Math.max(0, manifest.chars - manifest.quotaSnapshot.charsAt)) + (Number.isFinite(out.cost) ? out.cost : n);
          if (Number.isFinite(out.cost)) { const cr = (manifest.costRatio ??= { chars: 0, cost: 0 }); cr.chars += n; cr.cost += out.cost; }
          await writeWhole(file, bytes);
          made++;
          manifest.chars += ttsChars(j.text);
          usage[month] = (usage[month] ?? 0) + ttsChars(j.text);
        }
        if (storage.link) storage.link(file, ttsAudioKey(j.hash));
        else await storage.put(ttsAudioKey(j.hash), bytes, "audio/mpeg");
        done.add(j.hash);
        sinceSave++;
        if (n % 25 === 0 || n <= 3) {
          const mins = (Date.now() - started) / 60000;
          console.log(`[${n}/${pending.length}] L${j.lessonNo} ${j.kind} ${spent.toLocaleString()}/${budget.toLocaleString()} 文字・${mins.toFixed(1)} 分  「${j.text.slice(0, 40)}」`);
        }
        if (sinceSave >= 100) { sinceSave = 0; await saveManifest(); }
      } catch (e) {
        if (e instanceof QuotaError) {
          stopReason = e.message;
          if (e.remaining != null) manifest.lastRemaining = { month, at: new Date().toISOString(), remaining: e.remaining };
          return;
        }
        if (e instanceof FatalError) { fatal = e; return; }
        failed++;
        console.error(`   ✖ L${j.lessonNo} ${j.kind}: ${(e as Error).message}`);
        if (failed > 30) { fatal = new FatalError("失敗が 多すぎる ので やめます"); return; }
      }
    }
  };

  const onSig = () => { stopReason = "中断（Ctrl+C）"; };
  process.on("SIGINT", onSig);
  if (!Number.isFinite(budget)) {
    await worker(); // さいしょの 1 文
    if (!fatal && !stopReason && lastMaxConcurrent > 0) {
      const p = planLimitFromConcurrency(lastMaxConcurrent);
      manifest.plan = { maxConcurrent: lastMaxConcurrent, ...p };
      console.log(`   同時実行の 上限 ${lastMaxConcurrent} → プラン ${p.tier}`);
      planBudget(p.limit, p.tier);
    } else if (!fatal && !stopReason && pending.length > idx) {
      // ぜんぶ 手元に あった など。こんかいは creator と 仮定
      planBudget(100_000, "creator と 仮定");
    }
  }
  if (Number.isFinite(budget)) await Promise.all(Array.from({ length: Math.min(concurrency, Math.max(1, lastMaxConcurrent - 1 || concurrency)) }, worker));
  if (costHeaderSum > 0) manifest.reportedCost = (manifest.reportedCost ?? 0) + costHeaderSum;
  await saveManifest();
  const after = await quota().catch(() => null);
  const c = coverage(done);
  console.log("== おわり");
  console.log(`   つくった ${made}・手元から アップロード ${reused}・失敗 ${failed}・のこり ${pending.length - idx} 文`);
  console.log(`   つかった 文字（数えた もの）: ${spent.toLocaleString()}${costHeaderSum ? `・ElevenLabs の character-cost の 合計: ${costHeaderSum.toLocaleString()}` : ""}${after ? `・ElevenLabs の 記録: ${after.used.toLocaleString()} / ${after.limit.toLocaleString()}` : ""}`);
  const cn = coverage(done, true);
  console.log(`   音声が そろった レッスン: ${c.full} / ${lessons.length}（L1〜L${c.upto} まで つづけて）・かいわ・としょかん など いがい: ${cn.full}（L1〜L${cn.upto}）・manifest ${done.size} 文`);
  if (manifest.quotaSnapshot) {
    const left = manifest.quotaSnapshot.limit - manifest.quotaSnapshot.used - (manifest.snapshotSpend ?? 0) + (manifest.topupTotal ?? 0);
    const missing = pending.filter((j) => !done.has(j.hash));
    const mc = missing.reduce((a, j) => a + ttsChars(j.text), 0);
    const cr = manifest.costRatio;
    console.log(`   クレジットの のこり（記録の 計算）: ${Math.round(left).toLocaleString()}・まだ ない ${missing.length} 文 ${mc.toLocaleString()} 文字 ＝ 約 ${Math.ceil(mc * (cr && cr.chars ? cr.cost / cr.chars : 1)).toLocaleString()} クレジット`);
    const by = new Map<string, number>();
    for (const j of missing) by.set(j.kind, (by.get(j.kind) ?? 0) + 1);
    if (missing.length) console.log(`   まだ ない もの: ${[...by].map(([k, v]) => `${k} ${v}`).join("・")}・さいしょは L${missing[0].lessonNo} ${missing[0].kind}`);
  }
  if (stopReason) console.log(`   やめた わけ: ${stopReason}（もう一度 npm run tts:generate で つづきから）`);
  if (fatal) { console.error(`✖ ${(fatal as Error).message}`); return 1; }
  return failed ? 1 : 0;
}

main().then(
  (code) => process.exit(code),
  (e) => {
    console.error(`失敗: ${(e as Error)?.name ?? "Error"}: ${(e as Error)?.message ?? ""}`);
    process.exit(1);
  },
);
