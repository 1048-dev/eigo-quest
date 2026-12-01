/**
 * Vercel Blob の置き場所（run13 Phase 2）: @vercel/blob を にせもの（メモリ）に かえて ためす。
 *  - put / get / head / stream / delete / ping（無いものは null・delete は エラーにしない）
 *  - いつも access: "private"・ランダムな 名前を つけない・上書きできる・トークンを わたす・前につける フォルダ
 *  - エラーに トークンが 入らない
 *  - 設定のえらび方（STORAGE_DRIVER=vercel-blob のときだけ。自動では えらばない）
 */
import { describe, expect, it } from "vitest";
import { createStorage, isEphemeralLocal, storageConfig, StorageError } from "@/lib/storage";
import { VercelBlobStorage, type BlobApi } from "@/lib/storage/vercelBlob";

const TOKEN = "vercel_blob_rw_TESTSECRET_zzz";
const enc = (s: string) => new TextEncoder().encode(s);
const dec = (b: Uint8Array | null) => (b ? new TextDecoder().decode(b) : null);

// @vercel/blob と 同じく name は "Error" の まま・クラス名で 見分ける
class BlobNotFoundError extends Error {}
class BlobAccessError extends Error {}

function fakeBlob() {
  const files = new Map<string, { data: Uint8Array; contentType?: string }>();
  const calls: { op: string; pathname: string; opts: Record<string, unknown> }[] = [];
  const api: BlobApi = {
    async put(pathname, body, opts) {
      calls.push({ op: "put", pathname, opts });
      const data = body instanceof Blob ? new Uint8Array(await body.arrayBuffer()) : new Uint8Array(body);
      files.set(pathname, { data, contentType: opts.contentType });
      return { pathname };
    },
    async head(pathname, opts) {
      calls.push({ op: "head", pathname, opts });
      const f = files.get(pathname);
      if (!f) throw new BlobNotFoundError("Vercel Blob: The requested blob does not exist");
      return { size: f.data.byteLength };
    },
    async get(pathname, opts) {
      calls.push({ op: "get", pathname, opts });
      const f = files.get(pathname);
      if (!f) return null;
      return { statusCode: 200, stream: new Response(new Uint8Array(f.data)).body!, blob: { size: f.data.byteLength } };
    },
    async del(pathname, opts) {
      calls.push({ op: "del", pathname, opts });
      files.delete(pathname);
    },
    async list(opts) {
      calls.push({ op: "list", pathname: "", opts });
      return { blobs: [] };
    },
  };
  return { api, files, calls };
}

describe("Vercel Blob の置き場所", () => {
  it("put → head / get / stream → delete（無いものは null・delete は エラーにしない）", async () => {
    const { api, files, calls } = fakeBlob();
    const s = new VercelBlobStorage({ token: TOKEN, prefix: "" }, { api });
    expect(s.driver).toBe("vercel-blob");
    expect(await s.head("reports/p/x.pdf")).toBeNull();
    expect(await s.get("reports/p/x.pdf")).toBeNull();
    expect(await s.stream("reports/p/x.pdf")).toBeNull();
    await s.put("reports/p/x.pdf", enc("%PDF-hello"), "application/pdf");
    expect(files.get("reports/p/x.pdf")?.contentType).toBe("application/pdf");
    expect(await s.head("reports/p/x.pdf")).toEqual({ size: 10 });
    expect(dec(await s.get("reports/p/x.pdf"))).toBe("%PDF-hello");
    const st = (await s.stream("reports/p/x.pdf"))!;
    expect(st.size).toBe(10);
    expect(new TextDecoder().decode(new Uint8Array(await new Response(st.body).arrayBuffer()))).toBe("%PDF-hello");
    await s.delete("reports/p/x.pdf");
    expect(await s.head("reports/p/x.pdf")).toBeNull();
    expect((await s.ping()).ok).toBe(true);

    // いつも private・ランダムな名前なし・上書きできる・トークンを わたす
    const put = calls.find((c) => c.op === "put")!;
    expect(put.opts).toMatchObject({ access: "private", addRandomSuffix: false, allowOverwrite: true, token: TOKEN });
    expect(calls.filter((c) => c.op === "get").every((c) => c.opts.access === "private")).toBe(true);
    expect(calls.every((c) => c.opts.token === TOKEN)).toBe(true);
    expect(s.description).not.toContain(TOKEN);
  });

  it("前につける フォルダ（BLOB_PREFIX）", async () => {
    const { api, files, calls } = fakeBlob();
    const s = new VercelBlobStorage({ token: TOKEN, prefix: "eq/" }, { api });
    await s.put("worksheets/monthly/month-01.pdf", enc("x"));
    expect([...files.keys()]).toEqual(["eq/worksheets/monthly/month-01.pdf"]);
    await s.ping();
    expect(calls.find((c) => c.op === "list")!.opts).toMatchObject({ prefix: "eq/", limit: 1 });
  });

  it("おかしなキーは 送らない", async () => {
    const { api, calls } = fakeBlob();
    const s = new VercelBlobStorage({ token: TOKEN, prefix: "" }, { api });
    await expect(s.put("../x.pdf", enc("x"))).rejects.toThrow(StorageError);
    await expect(s.get("a//b")).rejects.toThrow(StorageError);
    expect(calls).toEqual([]);
  });

  it("エラーは StorageError に かえる（トークンは 入らない）・ping は ok: false", async () => {
    const { api } = fakeBlob();
    const bad: BlobApi = {
      ...api,
      put: async () => { throw new BlobAccessError(`denied token=${TOKEN}`); },
      list: async () => { throw new BlobAccessError(`denied token=${TOKEN}`); },
      head: async () => { throw new Error(`boom ${TOKEN}`); },
    };
    const s = new VercelBlobStorage({ token: TOKEN, prefix: "" }, { api: bad });
    const e1 = await s.put("a.pdf", enc("x")).catch((e) => e);
    expect(e1).toBeInstanceOf(StorageError);
    expect(e1.code).toBe("BLOB_ACCESS");
    expect(String(e1.message)).not.toContain(TOKEN);
    const e2 = await s.head("a.pdf").catch((e) => e);
    expect(e2).toBeInstanceOf(StorageError);
    expect(e2.code).toBe("BLOB_ERROR");
    expect(String(e2.message)).not.toContain(TOKEN);
    expect(await s.ping()).toEqual({ ok: false, detail: "BLOB_ACCESS" });
  });

  it("run15 E: 本番の ビルドで クラス名が みじかく なっても メッセージで みわける（ない → null・403 → BLOB_ACCESS）", async () => {
    const { api } = fakeBlob();
    // 本番の ビルドでは BlobNotFoundError なども "z" の ような 名前に なる
    class z extends Error {}
    const min: BlobApi = {
      ...api,
      head: async () => { throw new z("Vercel Blob: The requested blob does not exist"); },
      get: async () => { throw new z("Vercel Blob: Failed to fetch blob: 403 Forbidden"); },
    };
    const s = new VercelBlobStorage({ token: TOKEN, prefix: "" }, { api: min });
    expect(await s.head("a.pdf")).toBeNull();
    const e = await s.get("a.pdf").catch((x) => x);
    expect(e).toBeInstanceOf(StorageError);
    expect(e.code).toBe("BLOB_ACCESS");
    expect(String(e.message)).toContain("403");
    expect(String(e.message)).not.toContain(TOKEN);
  });
});

describe("設定のえらび方（vercel-blob）", () => {
  it("STORAGE_DRIVER=vercel-blob のときだけ・トークンが無ければ 名前だけ返す", () => {
    const c = storageConfig({ STORAGE_DRIVER: "vercel-blob", BLOB_READ_WRITE_TOKEN: TOKEN, BLOB_PREFIX: "/eq" });
    expect(c.driver).toBe("vercel-blob");
    expect(c.missing).toEqual([]);
    expect(c.blob).toEqual({ token: TOKEN, prefix: "eq/" });
    expect(createStorage(c, { blobApi: fakeBlob().api }).driver).toBe("vercel-blob");

    const m = storageConfig({ STORAGE_DRIVER: "Vercel-Blob" });
    expect(m.driver).toBe("vercel-blob");
    expect(m.missing).toEqual(["BLOB_READ_WRITE_TOKEN"]);
    expect(() => createStorage(m)).toThrow(/BLOB_READ_WRITE_TOKEN/);

    // トークンが あるだけでは えらばない（手元の確認が 本番の置き場所を さわらない）
    expect(storageConfig({ BLOB_READ_WRITE_TOKEN: TOKEN }).driver).toBe("local");
  });

  it("サーバーレスでも vercel-blob は ファイルが残る", () => {
    expect(isEphemeralLocal({ VERCEL: "1", STORAGE_DRIVER: "vercel-blob", BLOB_READ_WRITE_TOKEN: TOKEN })).toBe(false);
    expect(isEphemeralLocal({ VERCEL: "1", BLOB_READ_WRITE_TOKEN: TOKEN })).toBe(true);
  });
});
