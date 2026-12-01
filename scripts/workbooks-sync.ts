/**
 * run16 A: 1か月ワークブック（どの家も 同じ PDF）を デプロイに 入れる しずかな ファイルに する。
 *   worksheets/out/monthly/month-NN.pdf（npm run worksheets:month -- --all が つくる）
 *     → public/workbooks/month-NN.pdf（合い言葉の cookie で まもられる。public/tts と おなじ）
 *     → src/lib/report/workbooks.json（No.・ファイル名・バイト数。サーバーは public を 読めない ので この一覧を 使う）
 *
 *   npm run workbooks:sync            … コピーして 一覧を 書く
 *   npm run workbooks:sync -- --check … コピーせず、public と 一覧が 合っているか だけ（ちがえば 終了コード 1）
 *
 * Vercel Blob（無料プランの 操作の 上限で ストアが とめられた）には もう 置かない。
 */
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SRC = path.join(ROOT, "worksheets", "out", "monthly");
const DEST = path.join(ROOT, "public", "workbooks");
const MANIFEST = path.join(ROOT, "src", "lib", "report", "workbooks.json");
/** 1 ファイルの 上限（これを こえたら 分けるか 小さく する。Vercel の 静的ファイルは 1 つ 100MB までだが、スマホで ひらく ので 小さく） */
const MAX_FILE_BYTES = 5 * 1024 * 1024;

const check = process.argv.includes("--check");
const FILE_RE = /^month-(\d{2})\.pdf$/;

function listPdfs(dir: string): { pack: number; file: string }[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .map((file) => ({ file, m: FILE_RE.exec(file) }))
    .filter((x): x is { file: string; m: RegExpExecArray } => !!x.m)
    .map((x) => ({ pack: Number(x.m[1]), file: x.file }))
    .sort((a, b) => a.pack - b.pack);
}

function main() {
  if (!check) {
    const src = listPdfs(SRC);
    if (src.length === 0) {
      console.error(`worksheets/out/monthly に month-NN.pdf が ありません。さきに npm run worksheets:month -- --all を 実行してください`);
      process.exit(1);
    }
    mkdirSync(DEST, { recursive: true });
    for (const { file } of src) copyFileSync(path.join(SRC, file), path.join(DEST, file));
  }
  const list = listPdfs(DEST).map(({ pack, file }) => {
    const bytes = statSync(path.join(DEST, file)).size;
    const head = readFileSync(path.join(DEST, file)).subarray(0, 5).toString("latin1");
    if (head !== "%PDF-") throw new Error(`${file} は PDF では ありません`);
    if (bytes > MAX_FILE_BYTES) throw new Error(`${file} が 大きすぎます（${bytes} バイト）`);
    return { pack, file, bytes };
  });
  const json = `${JSON.stringify({ workbooks: list }, null, 2)}\n`;
  const total = list.reduce((s, w) => s + w.bytes, 0);
  if (check) {
    const now = existsSync(MANIFEST) ? readFileSync(MANIFEST, "utf8").replace(/\r\n/g, "\n") : "";
    if (now !== json) {
      console.error("src/lib/report/workbooks.json と public/workbooks が 合っていません。npm run workbooks:sync を 実行してください");
      process.exit(1);
    }
  } else {
    writeFileSync(MANIFEST, json, "utf8");
  }
  const max = list.reduce((m, w) => Math.max(m, w.bytes), 0);
  console.log(`ワークブック ${list.length} こ・合計 ${(total / 1024 / 1024).toFixed(1)} MB・いちばん大きい ${(max / 1024).toFixed(0)} KB${check ? "（一覧と 一致）" : ""}`);
}

main();
