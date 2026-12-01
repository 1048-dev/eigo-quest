/**
 * run16 A: PDF を Vercel Blob に たよらない。
 *  - 1か月ワークブックは public/workbooks/month-NN.pdf（デプロイに 入る しずかな ファイル）と 一覧 src/lib/report/workbooks.json
 *  - 合い言葉の cookie で まもられる（middleware の 例外に 入らない）
 *  - 本番の 道すじ（src/app・src/lib の 本番 コード）は 置き場所の モジュール（Vercel Blob / S3）を 読みこまない
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { TOTAL_LESSONS } from "@/lib/curriculum";
import { isGateExempt } from "@/lib/siteGate";
import { WORKBOOKS, workbookFor, workbookPackFromPath, workbookUrl } from "@/lib/report/workbooks";

const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, "public", "workbooks");
const src = (rel: string) => readFileSync(path.join(ROOT, rel), "utf8");

describe("1か月ワークブック（しずかな ファイル）", () => {
  it("全レッスン分（20 レッスンごと）が そろって いて、一覧と ファイルの 大きさが 一致する", () => {
    const packs = Math.ceil(TOTAL_LESSONS / 20);
    expect(WORKBOOKS.map((w) => w.pack)).toEqual(Array.from({ length: packs }, (_, i) => i + 1));
    for (const w of WORKBOOKS) {
      const abs = path.join(PUBLIC_DIR, w.file);
      expect(existsSync(abs), w.file).toBe(true);
      expect(statSync(abs).size).toBe(w.bytes);
      expect(readFileSync(abs).subarray(0, 5).toString("latin1")).toBe("%PDF-");
      expect(w.bytes).toBeLessThan(5 * 1024 * 1024); // スマホで ひらける 大きさ
    }
    // 一覧に ない ファイルを 置いて いない
    expect(readdirSync(PUBLIC_DIR).sort()).toEqual(WORKBOOKS.map((w) => w.file).sort());
  });

  it("URL と No. の 変換（.. や ほかの 場所は うけつけない）", () => {
    expect(workbookUrl(3)).toBe("/workbooks/month-03.pdf");
    expect(workbookFor(1)).toEqual({ pack: 1, url: "/workbooks/month-01.pdf", bytes: WORKBOOKS[0]!.bytes });
    expect(workbookFor(0)).toBeNull();
    expect(workbookFor(999)).toBeNull();
    expect(workbookFor(1.5)).toBeNull();
    expect(workbookPackFromPath("/workbooks/month-07.pdf")).toBe(7);
    expect(workbookPackFromPath("worksheets/monthly/month-07.pdf")).toBe(7); // run15 までの 行
    for (const bad of ["/workbooks/../month-07.pdf", "/workbooks/month-7.pdf", "workbooks/month-07.pdf", "/workbooks/month-00.pdf", "https://x/workbooks/month-07.pdf", "/workbooks/month-07.pdf?x", null, 7]) {
      expect(workbookPackFromPath(bad)).toBeNull();
    }
  });

  it("合い言葉の cookie で まもられる（例外に 入らない）・キャッシュは private・検索に のせない", () => {
    expect(isGateExempt("/workbooks/month-01.pdf")).toBe(false);
    expect(isGateExempt("/workbooks")).toBe(false);
    const cfg = src("next.config.ts");
    expect(cfg).toMatch(/source: "\/workbooks\/:file\*"[\s\S]{0,200}private, max-age=86400[\s\S]{0,120}noindex/);
    // レポートを その場で 作る ルートに 日本語フォントを 入れる
    expect(cfg).toMatch(/"\/d\/\[token\]\/\[file\]": REPORT_FONT_FILES/);
  });

  it("git と デプロイに 入る（.gitignore / .vercelignore で のぞかない）", () => {
    for (const f of [".gitignore", ".vercelignore"]) {
      expect(src(f)).not.toMatch(/^\/?public\/workbooks/m);
      expect(src(f)).not.toMatch(/^\/?public\/?$/m);
    }
  });
});

describe("本番の 道すじに Vercel Blob を 入れない", () => {
  function walk(dir: string): string[] {
    return readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
      const p = path.join(dir, d.name);
      return d.isDirectory() ? walk(p) : /\.(ts|tsx)$/.test(d.name) ? [p] : [];
    });
  }
  it("src の 中で 置き場所（@/lib/storage・Blob・S3）を 読むのは 古い src/lib/report/storage.ts（スクリプト用）だけ。それを 読む 本番 コードも ない", () => {
    const files = walk(path.join(ROOT, "src")).filter((f) => !f.includes(`${path.sep}lib${path.sep}storage${path.sep}`));
    const users = files
      .filter((f) => /from "@\/lib\/storage(?:"|\/(?:index|vercelBlob|s3)")|from "\.\/vercelBlob"|@vercel\/blob/.test(readFileSync(f, "utf8")))
      .map((f) => path.relative(ROOT, f).replace(/\\/g, "/"));
    expect(users).toEqual(["src/lib/report/storage.ts"]);
    const reportStorageUsers = files.filter((f) => /from "@\/lib\/report\/storage"/.test(readFileSync(f, "utf8")));
    expect(reportStorageUsers).toEqual([]);
  });

  it("ダウンロード・ヘルスチェック・古い 音声の 入り口は 置き場所を 使わない", () => {
    for (const f of ["src/app/d/[token]/[file]/route.ts", "src/app/api/health/route.ts", "src/app/api/tts/[name]/route.ts", "src/lib/services/monthlyDeliveryService.ts"]) {
      const s = src(f);
      expect(s, f).not.toMatch(/getStorage|createStorage|BLOB_READ_WRITE_TOKEN/);
    }
  });
});
