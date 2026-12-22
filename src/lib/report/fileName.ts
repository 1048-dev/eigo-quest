/**
 * loop139: 学習レポート PDF の ファイル名。まえは「eigo-quest-report-2026-12.pdf」だけで、きょうだい 2人ぶんを iPhone の
 * ファイルに 保存すると「… 2.pdf」に なり、どちらの 子か わからなかった。
 *  - filename（ASCII だけ）: 月 ＋ 子の id の さいごの 4文字
 *  - filename*（UTF-8）: 月 ＋ 子の 名前（iOS Safari・Chrome は こちらを つかう）
 */
export function reportContentDisposition(month: string, nickname: string, childId: string): string {
  const tail = childId.replace(/[^A-Za-z0-9]/g, "").slice(-4) || "child";
  const ascii = `eigo-quest-report-${month}-${tail}.pdf`;
  // ファイル名に つかえない 文字・制御文字・見えない 書式文字を のぞく
  const name = nickname.replace(/[\\/:*?"<>|\p{Cc}\p{Cf}]/gu, "").trim().slice(0, 30);
  if (!name) return `inline; filename="${ascii}"`;
  const utf8 = encodeURIComponent(`eigo-quest-${month}-${name}.pdf`).replace(/['()*]/g, (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`);
  return `inline; filename="${ascii}"; filename*=UTF-8''${utf8}`;
}
