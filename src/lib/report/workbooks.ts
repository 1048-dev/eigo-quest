/**
 * run16 A: 1か月ワークブック（20 レッスンごと。どの家も 同じ PDF）は デプロイに 入れた しずかな ファイル。
 *   public/workbooks/month-NN.pdf … 合い言葉の cookie で まもられる（middleware は すべての パスで 動く。public/tts と おなじ）
 *   src/lib/report/workbooks.json … No.・ファイル名・バイト数（npm run workbooks:sync が 書く）。
 *     Vercel の 関数からは public の ファイルが 見えない ので、「あるか」「大きさ」は この 一覧で きめる。
 * Vercel Blob・S3 などの 置き場所は 使わない（操作の 回数が かからない・とめられない）。
 */
import manifest from "./workbooks.json";

export interface WorkbookEntry {
  pack: number;
  file: string;
  bytes: number;
}

export const WORKBOOK_URL_PREFIX = "/workbooks/";
export const WORKBOOKS: readonly WorkbookEntry[] = (manifest as { workbooks: WorkbookEntry[] }).workbooks;

export const workbookFileName = (pack: number) => `month-${String(pack).padStart(2, "0")}.pdf`;
export const workbookUrl = (pack: number) => `${WORKBOOK_URL_PREFIX}${workbookFileName(pack)}`;

/** No.pack の ワークブック（デプロイに 無ければ null = レポートだけ） */
export function workbookFor(pack: number, list: readonly WorkbookEntry[] = WORKBOOKS): { pack: number; url: string; bytes: number } | null {
  if (!Number.isInteger(pack) || pack < 1) return null;
  const w = list.find((x) => x.pack === pack);
  return w ? { pack, url: workbookUrl(pack), bytes: w.bytes } : null;
}

/** 1か月ワークブック No.pack の URL（/workbooks/month-NN.pdf）と バイト数。デプロイに 無ければ null（レポートだけ送る） */
export type WorksheetProvider = (pack: number) => Promise<{ url: string; bytes: number } | null>;

export const staticWorkbook: WorksheetProvider = async (pack) => {
  const w = workbookFor(pack);
  if (!w) console.warn(`[report] 1か月ワークブック No.${pack} が デプロイに ありません（レポートだけ送ります）。npm run worksheets:month -- --all のあと npm run workbooks:sync を 実行してください`);
  return w ? { url: w.url, bytes: w.bytes } : null;
};

/**
 * 配信（ReportDelivery.files）に 入っている ワークブックの 場所 → No.。
 *  - いま: /workbooks/month-NN.pdf
 *  - run15 まで: worksheets/monthly/month-NN.pdf（置き場所の キー。いまは おなじ No. の しずかな ファイルを わたす）
 * それ以外の 形（.. や ほかの フォルダ）は null。
 */
export function workbookPackFromPath(p: unknown): number | null {
  if (typeof p !== "string") return null;
  const m = /^(?:\/workbooks\/|worksheets\/monthly\/)month-(\d{2})\.pdf$/.exec(p);
  if (!m) return null;
  const pack = Number(m[1]);
  return pack >= 1 ? pack : null;
}
