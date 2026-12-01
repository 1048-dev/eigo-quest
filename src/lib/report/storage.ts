/**
 * 学習レポートと 1か月ワークブックの PDF の 場所（run16 A で 置き場所を 使わなく なった）。
 *  - 学習レポート … 置かない。ダウンロードの リンクを ひらいた ときに その場で 作る（/d/<token>/report。Node だけ）
 *  - ワークブック … デプロイに 入れた しずかな ファイル public/workbooks/month-NN.pdf（src/lib/report/workbooks.ts）
 *
 * サーバーでは Python を動かさない。ワークブックは あらかじめ
 *   npm run worksheets:month -- --all   （全レッスン分を worksheets/out/monthly/month-NN.pdf に作る。Python + reportlab）
 *   npm run workbooks:sync              （public/workbooks へ コピーして 一覧 workbooks.json を 書く → デプロイ）
 * で 用意する。
 *
 * 置き場所（src/lib/storage。local / S3 互換 / Vercel Blob）の しくみは あとで 使う ときの ために 残してある
 * （npm run worksheets:upload は 古い やりかた。本番の 道すじでは 使わない）。
 */
import path from "node:path";
import { storageConfig } from "@/lib/storage";
import { resolveInRoot } from "@/lib/storage/local";

/** 置き場所（ローカルのとき）のフォルダ */
export function reportStorageDir(env: Record<string, string | undefined> = process.env): string {
  return storageConfig(env).localRoot;
}

/** キー → ローカルの絶対パス（置き場所の外・おかしなキーは null） */
export function resolveStored(key: string, root = reportStorageDir()): string | null {
  return resolveInRoot(root, key);
}

/** 1か月ワークブック No.pack（1 = Lesson 1〜20）の 置き場所での キー（run15 までの 配信の 形・npm run worksheets:upload 用） */
export const worksheetKey = (pack: number) => `worksheets/monthly/month-${String(pack).padStart(2, "0")}.pdf`;
/** 古い名前（run4） */
export const worksheetRel = worksheetKey;

/** npm run worksheets:month -- --all が作るフォルダ */
export function prebuiltWorksheetDir(): string {
  return path.join(process.cwd(), "worksheets", "out", "monthly");
}

/** 古い 名前（run15 まで ここに あった）。本番の 道すじは src/lib/report/workbooks.ts を 直接 使う（置き場所の モジュールを 読みこまない） */
export { staticWorkbook, type WorksheetProvider } from "./workbooks";
