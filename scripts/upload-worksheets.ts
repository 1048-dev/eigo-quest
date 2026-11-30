/**
 * 1か月ワークブック（20レッスンごと・どの家も同じ内容）を ファイルの置き場所へ アップロードする（run5 Phase 3。run7 で ワールドごと → 20レッスンごと）。
 * サーバー（Vercel など）では Python を動かさないので、このパソコンで1回だけ作って 置いておく。
 *
 *   npm run worksheets:month -- --all     # 1) 全レッスン分（No.1〜）を worksheets/out/monthly/month-NN.pdf に作る（Python + reportlab）
 *   npm run worksheets:upload             # 2) 置き場所（STORAGE_DRIVER / S3_* / REPORT_STORAGE_DIR）へ アップロード
 *
 *   npm run worksheets:upload -- --pack 3           # 1冊だけ（No.3 = Lesson 41〜60）
 *   npm run worksheets:upload -- --world 13         # その ワールドに かかる 冊だけ
 *   npm run worksheets:upload -- --force            # すでにあっても 上書き（中身を作りなおしたとき）
 *   npm run worksheets:upload -- --dry-run          # 何をするかだけ表示
 *   npm run worksheets:upload -- --dir path/to/pdfs # 読むフォルダ（既定 worksheets/out/monthly）
 *   npm run worksheets:upload -- --timeout 600      # 何秒で やめるか（既定 600秒）
 *   npm run worksheets:upload -- --env-file .env.production.local   # .env の かわりに 読むファイル（本番の ひみつ）
 *
 * 本番の置き場所に上げるときは、本番と同じ STORAGE_DRIVER / S3_* / BLOB_READ_WRITE_TOKEN を .env か 環境変数か --env-file に入れて実行する。
 *   npm run worksheets:upload -- --driver vercel-blob   # STORAGE_DRIVER の かわり（local / s3 / vercel-blob）
 * 例（run13・Vercel Blob）: npm run worksheets:upload -- --driver vercel-blob --env-file .env.production.local
 */
import { existsSync } from "node:fs";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";

const argv = process.argv.slice(2);
const has = (name: string) => argv.includes(`--${name}`);
const arg = (name: string) => {
  const i = argv.indexOf(`--${name}`);
  return i >= 0 ? argv[i + 1] : undefined;
};

if (has("help") || has("h")) {
  console.log("使い方: npm run worksheets:upload [-- --pack N | --world N] [-- --force] [-- --dry-run] [-- --dir <フォルダ>] [-- --timeout 600] [-- --driver <local|s3|vercel-blob>] [-- --env-file <ファイル>]");
  process.exit(0);
}

const driverArg = arg("driver");
if (driverArg !== undefined) {
  if (!["local", "s3", "vercel-blob"].includes(driverArg)) {
    console.error(`--driver は local / s3 / vercel-blob の どれかで 指定してください: ${driverArg}`);
    process.exit(2);
  }
  process.env.STORAGE_DRIVER = driverArg; // .env より 先に きめる
}
const envFileArg = arg("env-file");
if (envFileArg !== undefined && !existsSync(envFileArg)) {
  console.error(`--env-file の ファイルが ありません: ${envFileArg}`);
  process.exit(2);
}
// すでに ある 環境変数は 上書きしない（process.loadEnvFile の 動き）
const envFile = path.resolve(envFileArg ?? path.join(process.cwd(), ".env"));
if (existsSync(envFile)) {
  try {
    process.loadEnvFile(envFile);
  } catch {
    /* 古い Node では読まない（環境変数を直接わたす） */
  }
}

const mb = (n: number) => `${(n / 1_000_000).toFixed(1)} MB`;

async function main(): Promise<number> {
  const timeoutArg = arg("timeout");
  const timeoutSec = timeoutArg === undefined ? 600 : Number(timeoutArg);
  if (!Number.isFinite(timeoutSec) || timeoutSec <= 0) {
    console.error(`--timeout は 秒数（正の数）で指定してください: ${timeoutArg}`);
    return 2;
  }
  const deadline = Date.now() + timeoutSec * 1000;
  const killer = setTimeout(() => {
    console.error(`⏱ ${timeoutSec + 30}秒を こえたので 中止しました。`);
    process.exit(3);
  }, (timeoutSec + 30) * 1000);
  killer.unref();

  const { CURRICULUM_WORLDS, TOTAL_LESSONS } = await import("@/lib/curriculum");
  const { monthPackCount, monthPackOfLesson } = await import("@/lib/curriculum/stages");
  const { getStorage, storageConfig } = await import("@/lib/storage");
  const { prebuiltWorksheetDir, worksheetKey } = await import("@/lib/report/storage");

  const maxPack = monthPackCount(TOTAL_LESSONS);
  let worlds = Array.from({ length: maxPack }, (_, i) => i + 1); // 1か月ワークブックの 番号
  const packArg = arg("pack");
  const worldArg = arg("world");
  if (packArg !== undefined) {
    const n = Number(packArg);
    if (!Number.isInteger(n) || n < 1 || n > maxPack) {
      console.error(`--pack は 1〜${maxPack} の整数で指定してください: ${packArg}`);
      return 2;
    }
    worlds = [n];
  } else if (worldArg !== undefined) {
    const w = CURRICULUM_WORLDS.find((x) => String(x.world) === worldArg);
    if (!w) {
      console.error(`--world は 1〜${CURRICULUM_WORLDS.length} の整数で指定してください: ${worldArg}`);
      return 2;
    }
    const a = monthPackOfLesson(w.firstLesson).pack;
    const b = monthPackOfLesson(w.lastLesson).pack;
    worlds = Array.from({ length: b - a + 1 }, (_, i) => a + i);
  }
  const dir = path.resolve(arg("dir") ?? prebuiltWorksheetDir());
  const cfg = storageConfig();
  if (cfg.missing.length) {
    console.error(`置き場所の設定が足りません（STORAGE_DRIVER=${cfg.driver}）: ${cfg.missing.join(", ")}`);
    return 2;
  }
  const storage = getStorage();
  console.log(`▶ ワークブックの アップロード（${worlds.length} 件${has("dry-run") ? "・dry-run" : ""}${has("force") ? "・上書き" : ""}）`);
  console.log(`   読むフォルダ: ${dir}`);
  console.log(`   置き場所:     ${storage.description}`);

  const missing: number[] = [];
  let uploaded = 0;
  let skipped = 0;
  for (const [i, w] of worlds.entries()) {
    if (Date.now() > deadline) {
      console.error(`⏱ 時間ぎれ: ${i}/${worlds.length} 件で やめました（もう一度 実行すると つづきから）`);
      return 4;
    }
    const key = worksheetKey(w);
    const file = path.join(dir, path.basename(key));
    const tag = `[${i + 1}/${worlds.length}] ${path.basename(key)}`;
    if (!existsSync(file)) {
      console.log(`${tag}  ✖ ファイルがありません`);
      missing.push(w);
      continue;
    }
    const size = (await stat(file)).size;
    const already = has("force") ? null : await storage.head(key);
    if (already && already.size === size) {
      console.log(`${tag}  - すでにあります（${mb(size)}・とばします。上書きは --force）`);
      skipped++;
      continue;
    }
    if (has("dry-run")) {
      console.log(`${tag}  → ${key}（${mb(size)}・dry-run なので上げません）`);
      continue;
    }
    const started = Date.now();
    await storage.put(key, new Uint8Array(await readFile(file)), "application/pdf");
    const check = await storage.head(key);
    if (!check || check.size !== size) {
      console.error(`${tag}  ✖ アップロードしたあとの確認で サイズが合いません`);
      return 1;
    }
    console.log(`${tag}  ✔ ${key}（${mb(size)}・${((Date.now() - started) / 1000).toFixed(1)}秒）`);
    uploaded++;
  }
  console.log(`== おわり: アップロード ${uploaded} / とばした ${skipped} / ファイルなし ${missing.length}`);
  if (missing.length) {
    console.log(`   ファイルが無い ワークブック: No.${missing.join(", No.")} → さきに npm run worksheets:month -- --all を実行してください`);
    return 1;
  }
  return 0;
}

main().then(
  (code) => process.exit(code),
  (e) => {
    console.error(`アップロードに失敗しました: ${(e as Error)?.name ?? "Error"}: ${(e as Error)?.message ?? ""}`);
    process.exit(1);
  },
);
