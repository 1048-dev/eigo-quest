/**
 * run17: キャラクター・モンスター・背景の 絵を Gemini API（generativelanguage.googleapis.com）で つくる。
 *   プロンプトは docs/run17/prompts.md（この ファイルが ただ 1 つの もと）。できた 絵は .run17-art/raw/ に（git には 入れない）。
 *
 *   npm run art:generate -- --models            # 画像を 出せる モデルの 一覧と、えらぶ モデル（state に 記録）
 *   npm run art:generate -- --dry-run           # つくる 絵の 一覧・のこり・API の 回数の 見つもり（API は よばない）
 *   npm run art:generate -- --print mon-001     # 1 まいの プロンプトを 見る
 *   npm run art:generate                        # つくる（もう ある ものは とばす → 同じ コマンドで つづきから）
 *
 *   --group characters|backgrounds|worlds|monsters   その グループ だけ（カンマで いくつでも）
 *   --only <正規表現>      キーで しぼる（例: --only "^haru-" / --only "mon-00[1-5]"）
 *   --limit N              こんかい API を よぶ 回数の 上限
 *   --concurrency 2        同時に つくる 数（既定 2）
 *   --model <名前>         モデルを 指定（既定は state に 記録した もの → なければ 一覧から えらぶ）
 *   --choose haru-idle=2   基本形（idle など）の 候補 c2 を えらぶ（ポーズ違いの 参考画像に なる）
 *   --reject <キー> --reason "..."   その 絵を .run17-art/rejects/ に うつして docs/run17/rejects.md に 記録（つぎの 実行で つくりなおし）
 *   --redo <キー>          理由なしで つくりなおし（--reject と 同じ。理由は「redo」）
 *   --force                1 つの キーで 3 回 つくった あとも つくる
 *   --secrets <file>       ひみつの ファイル（GEMINI_API_KEY）。既定は 環境変数 EQ_SECRETS_FILE か デスクトップの eigo-quest-secrets.txt
 *   --run 18               run18 の 小物（props）: プロンプトは docs/run18/prompts.md の [props]（共通の 文は run17 の [shared]）、
 *                          作業は .run18-art/、上限 80 回、モデルは run17 と 同じ（.run17-art/state.json の model）
 *   --run final            FINAL（PLAN Work list 6）の 絵の なおし: プロンプトは docs/final/art/prompts.md の [final]
 *                          （共通の 文は run17 の [shared]）、作業は .final-art/、上限 80 回、モデルは run17 と 同じ。
 *                          本文の 先頭に [1:1] [c3]（候補 3まい）[ref=キー]（.final-art の 絵を 参考に）
 *                          [ref=run17:キー]（run17 の 絵を 参考に）を 書ける。できた 絵は scripts/final-art-process.ts で サイト用に。
 *
 * まもる こと:
 *   - API の 画像の 呼び出しは この run 全体で 450 回 まで（.run17-art/state.json に 数える。429 の やりなおしは 数えない）。
 *   - 429（分あたりの 上限）・5xx は まって やりなおす。お金・クォータ（1 日の 上限・無料枠 0・請求の 設定）の エラーなら きれいに やめて
 *     docs/run17/OWNER-TODO.md に オーナーが する ことを 書く。
 *   - ひみつ（API キー）は 表示しない・ファイルに 書かない・Google の API 以外に 送らない。
 */
import { existsSync, mkdirSync, readFileSync, renameSync, copyFileSync, writeFileSync, appendFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { MONSTERS } from "@/lib/game/monsters";
import { WORLD_NAMES, WORLD_NAMES_EN, WORLD_COUNT } from "@/lib/game/worlds";

const ROOT = process.cwd();
/** run18: 小物（props）の モード */
const RUN18 = process.argv.slice(2).join(" ").includes("--run 18");
/** FINAL: Work list 6 の 絵の なおし（ビリモ・エマの nod など） */
/**
 * MOTION（PLAN「Update Dec 20 Emma motion」）: エマ先生の あたらしい ポーズ・口・まばたき。FINAL と おなじ かきかた・
 * プロンプトは docs/final/art/motion-prompts.md の [motion]・作業は .motion-art/・上限 180 回（FINAL の 80 とは べつ）。
 * 改善ループ 126: PLAN「Update Dec 22 Emma fix」で 60 回 ふえた（120 → 180）。
 */
const MOTION = process.argv.slice(2).join(" ").includes("--run motion");
const FINAL = MOTION || process.argv.slice(2).join(" ").includes("--run final");
const RUN_DIR = MOTION ? "motion" : FINAL ? "final" : RUN18 ? "run18" : "run17";
const WORK = path.join(ROOT, `.${RUN_DIR}-art`);
const RAW = path.join(WORK, "raw");
const REJECTS = path.join(WORK, "rejects");
const STATE_FILE = path.join(WORK, "state.json");
const PROMPTS_FILE = path.join(ROOT, "docs", "run17", "prompts.md");
const PROPS_PROMPTS_FILE = path.join(ROOT, "docs", "run18", "prompts.md");
const FINAL_PROMPTS_FILE = path.join(ROOT, "docs", "final", "art", MOTION ? "motion-prompts.md" : "prompts.md");
const DOCS_DIR = FINAL ? path.join(ROOT, "docs", "final", "art") : path.join(ROOT, "docs", RUN_DIR);
const REJECT_LOG = path.join(DOCS_DIR, MOTION ? "motion-rejects.md" : "rejects.md");
const OWNER_TODO = path.join(DOCS_DIR, "OWNER-TODO.md");
/** run17 の 生の 絵（FINAL の [ref=run17:キー] で つかう） */
const RUN17_RAW = path.join(ROOT, ".run17-art", "raw");
const API = "https://generativelanguage.googleapis.com/v1beta";
/** この run 全体の 画像の 呼び出しの 上限（run18 は 80 回） */
const CALL_CAP = MOTION ? 180 : RUN18 || FINAL ? 80 : 450;
/** 1 つの キーで つくる 回数の 上限（品質の やりなおしは 3 回 まで） */
const MAX_TRIES = 3;
/** 基本形の 候補の 数 */
const CANDIDATES = 3;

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
  return Math.floor(n);
};
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

// ───────────────────────── ひみつ ─────────────────────────

/** ひみつの ファイル（KEY=VALUE）から GEMINI_API_KEY だけ 読む。値は 表示しない */
function loadSecrets(): string | null {
  const file = arg("secrets") ?? process.env.EQ_SECRETS_FILE ?? path.join(os.homedir(), "Desktop", "eigo-quest-secrets.txt");
  if (!existsSync(file)) return null;
  for (const line of readFileSync(file, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*[=:]\s*(.*?)\s*$/);
    if (!m || m[1] !== "GEMINI_API_KEY" || process.env.GEMINI_API_KEY) continue;
    process.env.GEMINI_API_KEY = m[2].replace(/^["']|["']$/g, "");
  }
  return file;
}

// ───────────────────────── 状態 ─────────────────────────

interface State {
  version: 1;
  model?: string;
  modelKind?: "gemini" | "imagen";
  modelChosenAt?: string;
  /** API の 画像の 呼び出し回数（429 の やりなおしは 数えない） */
  calls: number;
  /** キーごとに つくった 回数 */
  tries: Record<string, number>;
  /** 基本形の キー → えらんだ 候補の 番号 */
  chosen: Record<string, number>;
  /** 失敗の 記録（さいごの 50 件） */
  errors: { at: string; key: string; message: string }[];
  stoppedFor?: string;
}

function loadState(): State {
  const def: State = { version: 1, calls: 0, tries: {}, chosen: {}, errors: [] };
  if (!existsSync(STATE_FILE)) return def;
  try { return { ...def, ...(JSON.parse(readFileSync(STATE_FILE, "utf8")) as State) }; } catch { return def; }
}
function saveState(s: State) {
  mkdirSync(WORK, { recursive: true });
  writeFileSync(STATE_FILE, JSON.stringify(s, null, 2));
}

// ───────────────────────── プロンプト ─────────────────────────

type Prompts = Record<string, Record<string, string>>;

/** docs/run17/prompts.md の `## [セクション]` と `` - `キー`: 本文 `` を 読む */
function parsePrompts(md: string): Prompts {
  const out: Prompts = {};
  let sec: string | null = null;
  for (const line of md.split(/\r?\n/)) {
    const h = line.match(/^##\s*\[([a-z0-9-]+)\]/);
    if (h) { sec = h[1]; out[sec] ??= {}; continue; }
    const m = line.match(/^-\s+`([^`]+)`:\s*(.+?)\s*$/);
    if (m && sec) out[sec][m[1]] = m[2];
  }
  return out;
}

type Group = "characters" | "backgrounds" | "worlds" | "monsters" | "props";
const GROUPS: Group[] = RUN18 ? ["props"] : FINAL ? ["characters"] : ["characters", "backgrounds", "worlds", "monsters"];

interface Job {
  /** ファイル名にも なる キー（例 haru-idle.c1・haru-wave・bg-map・world-01・mon-001） */
  key: string;
  group: Group;
  prompt: string;
  aspectRatio: "1:1" | "3:4" | "4:3" | "16:9";
  /** 大きい 背景は 2K（えらべる モデル だけ） */
  big: boolean;
  /** 参考画像の 基本形の キー（ポーズ違い）。FINAL では「run17:キー」で run17 の 絵 */
  refBase?: string;
  /** 基本形の 候補なら その 基本形の キー */
  candidateOf?: string;
}

function buildJobs(p: Prompts): Job[] {
  const need = (sec: string, key: string) => {
    const v = p[sec]?.[key];
    if (!v) throw new Error(`docs/run17/prompts.md に [${sec}] ${key} が ありません`);
    return v;
  };
  const style = need("shared", "style");
  const cutout = need("shared", "cutout");
  const jobs: Job[] = [];

  // FINAL: [final] の 行。[縦横比] [cN]（候補） [ref=キー] を 先頭に 書ける
  if (FINAL) {
    for (const [key, raw] of Object.entries((MOTION ? p.motion : p.final) ?? {})) {
      let text = raw;
      let aspectRatio: Job["aspectRatio"] = "1:1";
      let cands = 0;
      let ref: string | undefined;
      // 改善ループ 117: [nocut] = 全身・白い 背景の きまり文を 入れない（フォニックスの 口の アップ など）
      let nocut = false;
      // 改善ループ 126: [nostyle] = 共通の style（semi-realistic）を 入れない（行の 中に じぶんの 絵の 文を 書く）
      let nostyle = false;
      for (;;) {
        const m = text.match(/^\[([^\]]+)\]\s*/);
        if (!m) break;
        const tag = m[1];
        if (/^(1:1|3:4|4:3|16:9)$/.test(tag)) aspectRatio = tag as Job["aspectRatio"];
        else if (/^c\d$/.test(tag)) cands = Number(tag.slice(1));
        else if (tag.startsWith("ref=")) ref = tag.slice(4);
        else if (tag === "nocut") nocut = true;
        else if (tag === "nostyle") nostyle = true;
        else break;
        text = text.slice(m[0].length);
      }
      const closeRef = "Use the attached image as the character reference: exactly the same character, same face, same skin tone, same lip color and the same rendering style.";
      const st = nostyle ? "" : style;
      const prompt = nocut
        ? (ref ? `${closeRef} ${text} ${st}`.trim() : `${st} ${text}`.trim())
        : ref ? `${need("shared", "reference")} ${text} ${style} ${cutout}` : `${style} ${cutout} ${text}`;
      if (cands) {
        for (let c = 1; c <= cands; c++) jobs.push({ key: `${key}.c${c}`, group: "characters", prompt, aspectRatio, big: false, candidateOf: key });
      } else {
        jobs.push({ key, group: "characters", prompt, aspectRatio, big: false, refBase: ref });
      }
    }
    return jobs;
  }

  // run18: 小物。本文の 先頭に [3:4] の ように 縦横比を 書ける（既定 1:1）
  if (RUN18) {
    const propBase = need("props-shared", "prop-base");
    for (const [key, raw] of Object.entries(p.props ?? {})) {
      const m = raw.match(/^\[(1:1|3:4|4:3|16:9)\]\s*(.+)$/);
      const aspectRatio = (m?.[1] ?? "1:1") as Job["aspectRatio"];
      jobs.push({ key, group: "props", prompt: `${style} ${propBase} Object: ${m?.[2] ?? raw}`, aspectRatio, big: false });
    }
    return jobs;
  }

  // 人物: 人物ごとに さいしょの ポーズが 基本形（候補 3 まい）。のこりは 基本形を 参考画像に
  const poses = Object.entries(p.poses ?? {});
  for (const ch of Object.keys(p.characters ?? {})) {
    const mine = poses.filter(([k]) => k.startsWith(`${ch}-`));
    if (!mine.length) continue;
    const base = mine[0][0];
    const person = need("characters", ch);
    for (const [key, pose] of mine) {
      if (key === base) {
        for (let c = 1; c <= CANDIDATES; c++) {
          jobs.push({ key: `${key}.c${c}`, group: "characters", prompt: `${style} ${cutout} ${person} Pose: ${pose}`, aspectRatio: ch === "birimo" ? "1:1" : "3:4", big: false, candidateOf: base });
        }
      } else {
        jobs.push({ key, group: "characters", prompt: `${need("shared", "reference")} ${person} New pose: ${pose} ${style} ${cutout}`, aspectRatio: ch === "birimo" ? "1:1" : "3:4", big: false, refBase: base });
      }
    }
  }

  // 画面の 背景
  const bgBase = need("shared", "background-base");
  for (const [id, text] of Object.entries(p.backgrounds ?? {})) {
    jobs.push({ key: `bg-${id}`, group: "backgrounds", prompt: `${style} ${bgBase} Scene: ${text}`, aspectRatio: id === "classroom" || id === "welcome" ? "16:9" : "4:3", big: true });
  }

  // ワールド（worlds.ts の 40 ワールドが ぜんぶ prompts.md に ある か 確かめる）
  for (let w = 1; w <= WORLD_COUNT; w++) {
    const key = `world-${String(w).padStart(2, "0")}`;
    const text = p.worlds?.[key];
    if (!text) throw new Error(`docs/run17/prompts.md に [worlds] ${key}（${WORLD_NAMES[w]} / ${WORLD_NAMES_EN[w]}）が ありません`);
    jobs.push({ key, group: "worlds", prompt: `${style} ${bgBase} Place: ${text}`, aspectRatio: "16:9", big: true });
  }

  // モンスター（monsters.ts の 100 体）
  const monBase = need("shared", "monster-base");
  for (const m of MONSTERS) {
    jobs.push({
      key: m.id, group: "monsters", aspectRatio: "1:1", big: false,
      prompt: `${style} ${cutout} ${monBase} Creature: ${need("archetypes", m.archetype)} ${need("elements", m.element)} Rarity: ${need("rarity", m.rarity)}`,
    });
  }
  return jobs;
}

// ───────────────────────── ファイル ─────────────────────────

const EXTS = [".png", ".jpg", ".webp"];
const dirOf = (g: Group) => path.join(RAW, g);
function findImage(group: Group, key: string): string | null {
  for (const e of EXTS) {
    const f = path.join(dirOf(group), key + e);
    if (existsSync(f)) return f;
  }
  return null;
}
const extOf = (mime: string) => (mime.includes("jpeg") || mime.includes("jpg") ? ".jpg" : mime.includes("webp") ? ".webp" : ".png");
/** 参考画像（FINAL の「run17:キー」は run17 の 生の 絵） */
function findRef(refBase: string): string | null {
  if (refBase.startsWith("run17:")) {
    for (const e of EXTS) {
      const f = path.join(RUN17_RAW, "characters", refBase.slice(6) + e);
      if (existsSync(f)) return f;
    }
    return null;
  }
  return findImage("characters", refBase);
}
const mimeOf = (file: string) => (file.endsWith(".jpg") ? "image/jpeg" : file.endsWith(".webp") ? "image/webp" : "image/png");

// ───────────────────────── API ─────────────────────────

class FatalError extends Error {}
/** お金・クォータの エラー（オーナーが なにか する ひつようが ある） */
class QuotaError extends FatalError {}

async function api(pathname: string, init: RequestInit = {}, timeoutMs = 180_000): Promise<Response> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new FatalError("GEMINI_API_KEY が ありません（ひみつの ファイルを --secrets で）");
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    // キーは ヘッダーで 送る（URL に のせない ＝ ログに のこらない）
    return await fetch(`${API}${pathname}`, { ...init, headers: { ...(init.headers ?? {}), "x-goog-api-key": key }, signal: ctrl.signal });
  } finally {
    clearTimeout(t);
  }
}

interface ModelInfo { name: string; displayName?: string; supportedGenerationMethods?: string[] }

async function listModels(): Promise<ModelInfo[]> {
  const all: ModelInfo[] = [];
  let token = "";
  do {
    const r = await api(`/models?pageSize=1000${token ? `&pageToken=${encodeURIComponent(token)}` : ""}`, {}, 30_000);
    if (!r.ok) throw await apiError(r, "モデルの 一覧");
    const j = (await r.json()) as { models?: ModelInfo[]; nextPageToken?: string };
    all.push(...(j.models ?? []));
    token = j.nextPageToken ?? "";
  } while (token);
  return all;
}

const idOf = (m: ModelInfo) => m.name.replace(/^models\//, "");
const isGeminiImage = (m: ModelInfo) => /gemini/.test(idOf(m)) && /image/.test(idOf(m)) && !/tts|embedding/.test(idOf(m)) && (m.supportedGenerationMethods ?? []).includes("generateContent");
const isImagen = (m: ModelInfo) => /^imagen/.test(idOf(m)) && (m.supportedGenerationMethods ?? []).includes("predict");

/** 画質の よい じゅん（さきに 当たった ものを えらぶ）。Gemini の 画像モデルを 先に（参考画像が つかえる）、なければ Imagen */
const PREFERENCE: RegExp[] = [
  /^gemini-3(\.\d+)?-pro-image(?!.*-exp)/,
  /^gemini-3(\.\d+)?-.*image/,
  /^gemini-2\.5-flash-image$/,
  /^gemini-2\.5-flash-image/,
  /^gemini-2\.\d-.*image/,
  /^gemini-.*image/,
  /^imagen-4\.\d*-?ultra|^imagen-4.*ultra/,
  /^imagen-4/,
  /^imagen-3/,
  /^imagen/,
];

function pickModel(models: ModelInfo[]): ModelInfo | null {
  const usable = models.filter((m) => isGeminiImage(m) || isImagen(m));
  for (const re of PREFERENCE) {
    const hit = usable.filter((m) => re.test(idOf(m))).sort((a, b) => Number(/preview|exp/.test(idOf(a))) - Number(/preview|exp/.test(idOf(b))) || idOf(b).localeCompare(idOf(a))); // 正式版を 先に
    if (hit.length) return hit[0];
  }
  return null;
}

/** Google の エラーを 分ける（キーは ふくまれない） */
async function apiError(r: Response, what: string): Promise<Error> {
  let status = "", message = "";
  try {
    const j = (await r.json()) as { error?: { status?: string; message?: string } };
    status = j.error?.status ?? ""; message = (j.error?.message ?? "").replace(/\s+/g, " ").slice(0, 400);
  } catch { /* */ }
  const text = `${what}: HTTP ${r.status} ${status} ${message}`.trim();
  if (isBillingProblem(r.status, status, message)) return new QuotaError(text);
  if (r.status === 401 || r.status === 403 || (r.status === 400 && /API key|API_KEY/i.test(message))) return new FatalError(text);
  if (r.status === 400 && /location is not supported|FAILED_PRECONDITION/i.test(`${status} ${message}`)) return new FatalError(text);
  return new Error(text);
}

/** お金・クォータの 問題か（分あたりの 上限は ちがう → まって やりなおす） */
function isBillingProblem(code: number, status: string, message: string): boolean {
  if (/billing|billed users|prepay|credit|payment/i.test(message)) return true;
  if (code === 429 || status === "RESOURCE_EXHAUSTED") {
    if (/limit:\s*0\b/.test(message)) return true; // 無料枠が 0（請求の 設定が いる）
    if (/per[_ ]?day|PerDay|daily/i.test(message)) return true; // 1 日の 上限
  }
  return false;
}

interface GenResult { bytes: Buffer; mime: string }

/** 1 まい つくる。429・5xx は まって やりなおす。onCall は 数える 呼び出しの たびに よぶ（上限の 確認） */
async function generate(model: string, kind: "gemini" | "imagen", job: Job, ref: string | null, onCall: () => void): Promise<GenResult> {
  const useSize = /^gemini-3/.test(model);
  let imageConfigOk = true;
  for (let attempt = 1; ; attempt++) {
    let pathname: string, body: unknown;
    if (kind === "gemini") {
      const parts: unknown[] = [];
      if (ref) parts.push({ inlineData: { mimeType: mimeOf(ref), data: readFileSync(ref).toString("base64") } });
      parts.push({ text: job.prompt });
      const imageConfig: Record<string, string> = { aspectRatio: job.aspectRatio };
      if (useSize) imageConfig.imageSize = job.big ? "2K" : "1K";
      body = { contents: [{ role: "user", parts }], generationConfig: { responseModalities: ["TEXT", "IMAGE"], ...(imageConfigOk ? { imageConfig } : {}) } };
      pathname = `/models/${model}:generateContent`;
    } else {
      body = { instances: [{ prompt: job.prompt }], parameters: { sampleCount: 1, aspectRatio: job.aspectRatio, personGeneration: "allow_all" } };
      pathname = `/models/${model}:predict`;
    }
    let r: Response;
    try {
      r = await api(pathname, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
    } catch (e) {
      if (e instanceof FatalError || attempt >= 5) throw e;
      const wait = Math.min(60_000, 3000 * 2 ** attempt);
      console.log(`   … ${job.key}: 通信の エラー・${Math.round(wait / 1000)} 秒 まって やりなおし（${attempt} 回目）`);
      await sleep(wait);
      continue;
    }
    if (r.status !== 429) onCall();
    if (r.ok) {
      const j = (await r.json()) as {
        candidates?: { content?: { parts?: { inlineData?: { mimeType?: string; data?: string }; text?: string }[] }; finishReason?: string }[];
        promptFeedback?: { blockReason?: string };
        predictions?: { bytesBase64Encoded?: string; mimeType?: string }[];
      };
      if (kind === "imagen") {
        const p = j.predictions?.[0];
        if (!p?.bytesBase64Encoded) throw new Error("画像が 返って きませんでした（安全フィルター？）");
        return { bytes: Buffer.from(p.bytesBase64Encoded, "base64"), mime: p.mimeType ?? "image/png" };
      }
      const parts = j.candidates?.[0]?.content?.parts ?? [];
      const img = parts.find((x) => x.inlineData?.data);
      if (!img?.inlineData?.data) {
        const why = j.promptFeedback?.blockReason ?? j.candidates?.[0]?.finishReason ?? "?";
        const said = parts.map((x) => x.text ?? "").join(" ").slice(0, 160);
        throw new Error(`画像が 返って きませんでした（${why}）${said ? ` 「${said}」` : ""}`);
      }
      return { bytes: Buffer.from(img.inlineData.data, "base64"), mime: img.inlineData.mimeType ?? "image/png" };
    }
    const err = await apiError(r, job.key);
    if (err instanceof FatalError) throw err;
    if (r.status === 400 && imageConfigOk && /imageConfig|image_config|aspect|imageSize/i.test(err.message)) {
      console.log(`   … ${job.key}: この モデルは imageConfig を うけつけない ので はずして やりなおし`);
      imageConfigOk = false;
      continue;
    }
    if ((r.status === 429 || r.status >= 500) && attempt < 8) {
      const ra = Number(r.headers.get("retry-after"));
      const wait = Number.isFinite(ra) && ra > 0 ? ra * 1000 : Math.min(120_000, 4000 * 2 ** attempt);
      console.log(`   … ${job.key}: HTTP ${r.status}・${Math.round(wait / 1000)} 秒 まって やりなおし（${attempt} 回目）`);
      await sleep(wait);
      continue;
    }
    if (r.status === 429) throw new QuotaError(`${err.message}（8 回 まっても 429 の まま）`);
    throw err;
  }
}

// ───────────────────────── オーナーへの メモ ─────────────────────────

function writeOwnerTodo(reason: string, state: State) {
  const body = `# オーナーが する こと（${RUN_DIR} の 絵）

${new Date().toISOString().slice(0, 16).replace("T", " ")} に Gemini API が とまりました（${state.calls} / ${CALL_CAP} 回 つかった ところ）。

- エラー: ${reason.replace(/\n/g, " ")}
- すること:
  1. https://aistudio.google.com/ の「API キー」で、この キーの プロジェクトに 請求先（Billing）を つける（無料枠では 画像モデルが つかえない ことが あります）。
  2. 1 日の 上限なら、つぎの 日（日本時間 16〜17 時ごろ リセット）まで まつ。
  3. そのあと \`npm run art:generate\` を もう一度（できた ものは とばして つづきから）。
`;
  writeFileSync(OWNER_TODO, body);
}

// ───────────────────────── 記録 ─────────────────────────

function logReject(key: string, reason: string, n: number) {
  if (!existsSync(REJECT_LOG)) writeFileSync(REJECT_LOG, `# ${RUN_DIR} 不合格の 記録\n\n| 日時 | キー | 何回目 | 理由 |\n| --- | --- | --- | --- |\n`);
  appendFileSync(REJECT_LOG, `| ${new Date().toISOString().slice(0, 16).replace("T", " ")} | ${key} | ${n} | ${reason.replace(/\|/g, "/")} |\n`);
}

// ───────────────────────── main ─────────────────────────

async function main(): Promise<number> {
  if (has("help") || has("h")) {
    console.log("使い方: 先頭の コメントを 見て ください（scripts/art-generate.ts）");
    return 0;
  }
  const prompts = parsePrompts(readFileSync(PROMPTS_FILE, "utf8"));
  if (RUN18) Object.assign(prompts, parsePrompts(readFileSync(PROPS_PROMPTS_FILE, "utf8")));
  if (FINAL) Object.assign(prompts, parsePrompts(readFileSync(FINAL_PROMPTS_FILE, "utf8")));
  mkdirSync(DOCS_DIR, { recursive: true });
  const jobs = buildJobs(prompts);
  const state = loadState();
  const byKey = new Map(jobs.map((j) => [j.key, j]));

  if (arg("print")) {
    const j = byKey.get(arg("print")!);
    if (!j) { console.error(`キーが ありません: ${arg("print")}`); return 2; }
    console.log(`${j.key}（${j.group}・${j.aspectRatio}${j.refBase ? `・参考 ${j.refBase}` : ""}）\n${j.prompt}`);
    return 0;
  }

  // えらぶ・はねる（API は よばない）
  if (arg("choose")) {
    const m = arg("choose")!.match(/^([a-z0-9_-]+)=(\d+)$/);
    const cand = m && byKey.get(`${m[1]}.c${m[2]}`);
    if (!m || !cand) { console.error(`--choose は 基本形=番号（例 haru-idle=2）: ${arg("choose")}`); return 2; }
    const src = findImage(cand.group, cand.key);
    if (!src) { console.error(`${cand.key} の 絵が まだ ありません`); return 2; }
    mkdirSync(REJECTS, { recursive: true });
    for (const e of EXTS) { const old = path.join(dirOf(cand.group), m[1] + e); if (existsSync(old)) renameSync(old, path.join(REJECTS, `${m[1]}.replaced-${Date.now()}${e}`)); }
    copyFileSync(src, path.join(dirOf(cand.group), m[1] + path.extname(src)));
    state.chosen[m[1]] = Number(m[2]);
    saveState(state);
    console.log(`✔ ${m[1]} は 候補 c${m[2]} に しました（ポーズ違いの 参考画像）`);
    return 0;
  }
  const rejectKey = arg("reject") ?? arg("redo");
  if (rejectKey) {
    const j = byKey.get(rejectKey);
    const group = j?.group ?? (/^[a-z]+-[a-z_]+$/.test(rejectKey) ? "characters" : null);
    const src = group ? findImage(group, rejectKey) : null;
    if (!group || !src) { console.error(`絵が ありません: ${rejectKey}`); return 2; }
    mkdirSync(REJECTS, { recursive: true });
    const n = state.tries[rejectKey] ?? 1;
    renameSync(src, path.join(REJECTS, `${rejectKey}.t${n}${path.extname(src)}`));
    const reason = arg("reason") ?? "redo";
    logReject(rejectKey, reason, n);
    if (!j) delete state.chosen[rejectKey]; // 基本形を はねたら えらびなおし
    saveState(state);
    console.log(`✔ ${rejectKey} を はねました（${n} 回目・理由: ${reason}）${n >= MAX_TRIES ? `・もう ${MAX_TRIES} 回 つくったので つぎは --force が いります` : ""}`);
    return 0;
  }

  // しぼりこみ
  const groups = arg("group") ? (arg("group")!.split(",") as Group[]) : GROUPS;
  for (const g of groups) if (!GROUPS.includes(g)) { console.error(`--group は ${GROUPS.join("|")}`); return 2; }
  const only = arg("only") ? new RegExp(arg("only")!) : null;
  const selected = jobs.filter((j) => groups.includes(j.group) && (!only || only.test(j.key)));
  const pending = selected.filter((j) => !findImage(j.group, j.key));
  const waitingRef = pending.filter((j) => j.refBase && !findRef(j.refBase));
  const overTries = pending.filter((j) => (state.tries[j.key] ?? 0) >= MAX_TRIES && !has("force"));
  const runnable = pending.filter((j) => !waitingRef.includes(j) && !overTries.includes(j));

  const counts = GROUPS.map((g) => `${g} ${jobs.filter((j) => j.group === g && findImage(j.group, j.key)).length}/${jobs.filter((j) => j.group === g).length}`).join("・");
  console.log(`▶ 絵: ${counts}（候補 ふくむ ${jobs.length} まい）・API ${state.calls}/${CALL_CAP} 回 つかった`);
  console.log(`   こんかいの 対象 ${selected.length}・のこり ${pending.length}・すぐ つくれる ${runnable.length}${waitingRef.length ? `・基本形の 選択まち ${waitingRef.length}` : ""}${overTries.length ? `・${MAX_TRIES} 回 こえ ${overTries.length}` : ""}`);
  if (state.model) console.log(`   モデル: ${state.model}（${state.modelKind}）`);

  if (has("dry-run")) {
    for (const g of GROUPS) {
      const n = runnable.filter((j) => j.group === g).length;
      if (n) console.log(`   ${g.padEnd(12)} ${n} まい`);
    }
    console.log(`   のこりの API の 回数: ${CALL_CAP - state.calls}（dry-run: API は よびません）`);
    return 0;
  }

  const secretsFile = loadSecrets();
  if (!process.env.GEMINI_API_KEY) { console.error(`GEMINI_API_KEY が ありません${secretsFile ? "（ひみつの ファイルに ない）" : "（ひみつの ファイルが 見つかりません）"}`); return 2; }

  // モデル
  // run18 は run17 と 同じ モデル（同じ 絵の 感じに する）
  const run17Model = (RUN18 || FINAL) && existsSync(path.join(ROOT, ".run17-art", "state.json"))
    ? (JSON.parse(readFileSync(path.join(ROOT, ".run17-art", "state.json"), "utf8")) as State).model
    : undefined;
  let model = arg("model") ?? state.model ?? run17Model;
  let kind = state.modelKind ?? (model ? (/^imagen/.test(model) ? "imagen" : "gemini") : undefined);
  if (has("models") || !model) {
    const models = await listModels();
    const usable = models.filter((m) => isGeminiImage(m) || isImagen(m));
    console.log(`   画像を 出せる モデル（${usable.length} / ${models.length}）:`);
    for (const m of usable) console.log(`     ${idOf(m).padEnd(44)} ${(m.supportedGenerationMethods ?? []).join(",")}  ${m.displayName ?? ""}`);
    const best = pickModel(models);
    if (!best) { console.error("画像を 出せる モデルが ありません"); return 1; }
    if (!arg("model")) {
      model = idOf(best);
      kind = isImagen(best) ? "imagen" : "gemini";
      console.log(`   → えらんだ モデル: ${model}`);
    }
  }
  if (arg("model")) kind = /^imagen/.test(model!) ? "imagen" : "gemini";
  if (state.model !== model) { state.model = model; state.modelKind = kind; state.modelChosenAt = new Date().toISOString(); saveState(state); }
  if (has("models")) return 0;

  // つくる
  const limit = num("limit", Number.MAX_SAFE_INTEGER);
  const concurrency = Math.min(6, num("concurrency", 2));
  let idx = 0, made = 0, failed = 0, thisRun = 0;
  const ctl: { stop: string | null } = { stop: null };
  const started = Date.now();
  process.on("SIGINT", () => { ctl.stop = "中断（Ctrl+C）"; });

  const worker = async () => {
    while (!ctl.stop) {
      if (state.calls >= CALL_CAP) { ctl.stop = `API の 上限 ${CALL_CAP} 回に とどきました`; return; }
      if (thisRun >= limit) { ctl.stop ??= `--limit ${limit}`; return; }
      const job = runnable[idx++];
      if (!job) return;
      thisRun++;
      const ref = job.refBase ? findRef(job.refBase) : null;
      const t0 = Date.now();
      try {
        const res = await generate(model!, kind!, job, kind === "gemini" ? ref : null, () => {
          state.calls++;
          state.tries[job.key] = (state.tries[job.key] ?? 0) + 1;
          saveState(state);
        });
        mkdirSync(dirOf(job.group), { recursive: true });
        const file = path.join(dirOf(job.group), job.key + extOf(res.mime));
        writeFileSync(file, res.bytes);
        made++;
        console.log(`[${made + failed}/${Math.min(runnable.length, limit)}] ✔ ${job.key} ${(res.bytes.length / 1024).toFixed(0)} KB・${((Date.now() - t0) / 1000).toFixed(1)} 秒・API ${state.calls}/${CALL_CAP}`);
      } catch (e) {
        const msg = (e as Error).message;
        state.errors = [...state.errors, { at: new Date().toISOString(), key: job.key, message: msg }].slice(-50);
        saveState(state);
        if (e instanceof QuotaError) { ctl.stop = msg; state.stoppedFor = msg; saveState(state); writeOwnerTodo(msg, state); return; }
        if (e instanceof FatalError) { ctl.stop = msg; state.stoppedFor = msg; saveState(state); return; }
        failed++;
        console.error(`[${made + failed}/${Math.min(runnable.length, limit)}] ✖ ${job.key}: ${msg}`);
        if (failed >= 10 && made === 0) { ctl.stop = "失敗が つづく ので やめます"; return; }
      }
    }
  };
  await Promise.all(Array.from({ length: concurrency }, worker));

  const left = jobs.filter((j) => !findImage(j.group, j.key)).length;
  console.log("== おわり");
  console.log(`   つくった ${made}・失敗 ${failed}・${((Date.now() - started) / 60000).toFixed(1)} 分・API ${state.calls}/${CALL_CAP} 回・のこり ${left} まい（候補 ふくむ）`);
  const bases = [...new Set(jobs.map((j) => j.candidateOf).filter((b): b is string => !!b))];
  const unchosen = bases.filter((b) => !findImage("characters", b) && Array.from({ length: CANDIDATES }, (_, i) => findImage("characters", `${b}.c${i + 1}`)).some(Boolean));
  if (unchosen.length) console.log(`   候補を 見て えらんで ください: ${unchosen.map((b) => `--choose ${b}=N`).join(" / ")}`);
  if (ctl.stop) console.log(`   やめた わけ: ${ctl.stop}`);
  if (state.stoppedFor && ctl.stop === state.stoppedFor) { console.error(`✖ ${ctl.stop}`); return 1; }
  if (state.stoppedFor && ctl.stop !== state.stoppedFor) { delete state.stoppedFor; saveState(state); }
  return failed ? 1 : 0;
}

main().then(
  (code) => process.exit(code),
  (e) => {
    console.error(`失敗: ${(e as Error)?.name ?? "Error"}: ${(e as Error)?.message ?? ""}`);
    process.exit(1);
  },
);
