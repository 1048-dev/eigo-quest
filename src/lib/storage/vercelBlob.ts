/**
 * Vercel Blob（run13 Phase 2）。STORAGE_DRIVER=vercel-blob と BLOB_READ_WRITE_TOKEN で つかう。
 * ストアは「private」で作る（お子さまの学習レポートを URL だけで 見られないように）。読むときも access: "private"。
 * ファイルは アプリの /d/<トークン>/<ファイル> を 通して 渡す（Blob の URL は 外に出さない）。
 * ログ・エラーには トークンを出さない（エラーの種類だけ）。
 */
import type { ObjectStorage, StoredObject } from "./types";
import { StorageError, assertValidKey } from "./types";

export interface VercelBlobConfig {
  token: string;
  /** すべてのキーの前につける（例: "eigo-quest/"）。空でもよい */
  prefix: string;
}

/** つかう @vercel/blob の関数だけ（テストでは にせものを わたす） */
export interface BlobApi {
  put(pathname: string, body: Blob | Buffer, opts: {
    access: "private"; token: string; contentType?: string; addRandomSuffix: false; allowOverwrite: true; abortSignal?: AbortSignal;
  }): Promise<unknown>;
  head(pathname: string, opts: { token: string; abortSignal?: AbortSignal }): Promise<{ size: number }>;
  get(pathname: string, opts: { access: "private"; token: string; useCache?: boolean; abortSignal?: AbortSignal }): Promise<
    { statusCode: number; stream: ReadableStream<Uint8Array> | null; blob: { size: number | null } } | null
  >;
  del(pathname: string, opts: { token: string; abortSignal?: AbortSignal }): Promise<void>;
  list(opts: { token: string; limit: number; prefix?: string; abortSignal?: AbortSignal }): Promise<unknown>;
}

const HEADERS_TIMEOUT_MS = 15_000;
const PUT_TIMEOUT_MS = 60_000;

/** SDK のエラーの 種類（@vercel/blob は name が "Error" の ままなので クラス名を見る） */
function errorKind(e: unknown): string {
  const ctor = (e as { constructor?: { name?: string } } | null)?.constructor?.name;
  const name = (e as Error | null)?.name;
  if (ctor && ctor.startsWith("Blob")) return ctor;
  // run15 E: 本番の ビルドでは クラス名が みじかく なる（"z" など）→ SDK の メッセージ（"Vercel Blob: …"）で みわける
  const msg = String((e as Error | null)?.message ?? "");
  if (/^Vercel Blob: /.test(msg)) {
    if (/does not exist|not found/i.test(msg)) return "BlobNotFoundError";
    if (/access denied|forbidden|403/i.test(msg)) return "BlobAccessError";
    if (/Failed to fetch blob: (\d+)/.test(msg)) return `BlobHttp${/Failed to fetch blob: (\d+)/.exec(msg)![1]}Error`;
    return "BlobError";
  }
  return name && name !== "Error" ? name : ctor || "Error";
}

const isNotFound = (e: unknown) => errorKind(e) === "BlobNotFoundError";

/** ログ用: SDK の メッセージから トークンらしい ものを けした みじかい 文 */
export function safeBlobMessage(e: unknown): string {
  return String((e as Error | null)?.message ?? "")
    .replace(/vercel_blob_rw_[A-Za-z0-9_]+/g, "***")
    .replace(/Bearer\s+\S+/gi, "Bearer ***")
    .replace(/[A-Za-z0-9_-]{32,}/g, "***")
    .slice(0, 160);
}

/** SDK のエラーを 秘密の入らない StorageError に かえる */
function wrap(op: string, e: unknown, aborted: boolean): StorageError {
  if (e instanceof StorageError) return e;
  if (aborted) return new StorageError("TIMEOUT", `Blob ${op}: timeout`);
  const name = errorKind(e);
  const code = name.replace(/^Blob/, "").replace(/Error$/, "").replace(/([a-z])([A-Z])/g, "$1_$2").toUpperCase() || "ERROR";
  return new StorageError(`BLOB_${code}`, `Blob ${op}: ${name} ${safeBlobMessage(e)}`.trim());
}

export class VercelBlobStorage implements ObjectStorage {
  readonly driver = "vercel-blob" as const;
  private apiPromise: Promise<BlobApi> | null;

  constructor(private readonly cfg: VercelBlobConfig, opts: { api?: BlobApi } = {}) {
    this.apiPromise = opts.api ? Promise.resolve(opts.api) : null;
  }

  private api(): Promise<BlobApi> {
    // SDK は つかうときだけ 読む（ローカル / S3 のときは 読まない）
    this.apiPromise ??= import("@vercel/blob").then((m) => m as unknown as BlobApi);
    return this.apiPromise;
  }

  /** 秘密を含まない説明（ログ・ヘルスチェック用） */
  get description(): string {
    return `vercel-blob（private）/${this.cfg.prefix}`;
  }

  private path(key: string): string {
    assertValidKey(key);
    return this.cfg.prefix + key;
  }

  private async call<T>(op: string, timeoutMs: number, fn: (api: BlobApi, signal: AbortSignal) => Promise<T>): Promise<T> {
    const api = await this.api();
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeoutMs);
    try {
      return await fn(api, ctrl.signal);
    } catch (e) {
      if (isNotFound(e)) throw e;
      throw wrap(op, e, ctrl.signal.aborted);
    } finally {
      clearTimeout(timer);
    }
  }

  async put(key: string, data: Uint8Array, contentType = "application/octet-stream"): Promise<void> {
    const pathname = this.path(key);
    await this.call("PUT", PUT_TIMEOUT_MS, (api, abortSignal) =>
      api.put(pathname, Buffer.from(data), {
        access: "private", token: this.cfg.token, contentType, addRandomSuffix: false, allowOverwrite: true, abortSignal,
      }),
    );
  }

  async stream(key: string): Promise<StoredObject | null> {
    const pathname = this.path(key);
    try {
      const r = await this.call("GET", HEADERS_TIMEOUT_MS, (api, abortSignal) =>
        api.get(pathname, { access: "private", token: this.cfg.token, abortSignal }),
      );
      if (!r) return null;
      if (r.statusCode !== 200 || !r.stream) throw new StorageError(`HTTP_${r.statusCode}`, `Blob GET: HTTP ${r.statusCode}`);
      const size = r.blob.size;
      return { body: r.stream, size: typeof size === "number" && Number.isFinite(size) && size >= 0 ? size : null };
    } catch (e) {
      if (isNotFound(e)) return null;
      throw e;
    }
  }

  async get(key: string): Promise<Uint8Array | null> {
    const s = await this.stream(key);
    if (!s) return null;
    try {
      return new Uint8Array(await new Response(s.body).arrayBuffer());
    } catch (e) {
      throw wrap("GET", e, false);
    }
  }

  async head(key: string): Promise<{ size: number } | null> {
    const pathname = this.path(key);
    try {
      const r = await this.call("HEAD", HEADERS_TIMEOUT_MS, (api, abortSignal) => api.head(pathname, { token: this.cfg.token, abortSignal }));
      return { size: Number(r.size) || 0 };
    } catch (e) {
      if (isNotFound(e)) return null;
      throw e;
    }
  }

  async delete(key: string): Promise<void> {
    const pathname = this.path(key);
    try {
      await this.call("DELETE", HEADERS_TIMEOUT_MS, (api, abortSignal) => api.del(pathname, { token: this.cfg.token, abortSignal }));
    } catch (e) {
      if (!isNotFound(e)) throw e;
    }
  }

  /** つながるか（1件だけ 一覧する。中身は見ない） */
  async ping(): Promise<{ ok: boolean; detail?: string }> {
    try {
      await this.call("LIST", 5_000, (api, abortSignal) =>
        api.list({ token: this.cfg.token, limit: 1, ...(this.cfg.prefix ? { prefix: this.cfg.prefix } : {}), abortSignal }),
      );
      return { ok: true };
    } catch (e) {
      return { ok: false, detail: e instanceof StorageError ? e.code : "ERROR" };
    }
  }
}
