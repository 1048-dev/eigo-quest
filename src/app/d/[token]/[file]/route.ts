import { isDbConnectionError } from "@/lib/api/server";
import { markDbDown } from "@/lib/db";
import { lookupDeliveryLink } from "@/lib/services/deliveryLink";
import { deliveryFileFor, renderDeliveryReport } from "@/lib/services/monthlyDeliveryService";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
/** レポートの PDF を その場で 作る（日本語フォントの 埋め込みで 数秒 かかる ことが ある） */
export const maxDuration = 30;

const PRIVATE_HEADERS = {
  "cache-control": "private, no-store",
  "x-robots-tag": "noindex, nofollow",
  "referrer-policy": "no-referrer",
  "x-content-type-options": "nosniff",
};

function text(msg: string, status: number) {
  return new Response(msg, { status, headers: { ...PRIVATE_HEADERS, "content-type": "text/plain; charset=utf-8" } });
}

const safeName = (name: string) => name.replace(/[^A-Za-z0-9._-]/g, "_");

/**
 * GET /d/<token>/<report|worksheets>（run16 A: ファイルの置き場所 = Vercel Blob を 使わない）
 *  - report     … トークン（形・期限）→ その子が いまも その家の 子か を 確かめてから、学習レポートの PDF を その場で 作って 返す（どこにも 置かない）
 *  - worksheets … デプロイに 入れた しずかな ファイル /workbooks/month-NN.pdf へ 移動（合い言葉の cookie で まもられる。どの家も 同じ 中身）
 * トークンが ちがう・期限切れ・その配信に 無い ファイル・ほかの家 → 404。
 */
export async function GET(req: Request, { params }: { params: Promise<{ token: string; file: string }> }) {
  const { token, file } = await params;
  try {
    // 改善ループ 103: isDbUp() で 見きらない（コールドスタートで 503 に なって いた）
    const found = await lookupDeliveryLink(token);
    if (found.state === "down") return text("ただいま表示できません。しばらくしてからもう一度お試しください。", 503);
    const view = found.state === "ok" ? found.view : null;
    const target = view ? deliveryFileFor(view, file) : null;
    if (!view || !target) return text("このリンクは有効期限が切れているか、正しくありません。", 404);
    if (target.kind === "workbook") {
      return new Response(null, { status: 302, headers: { ...PRIVATE_HEADERS, location: new URL(target.url, req.url).toString() } });
    }
    let bytes: Uint8Array | null;
    try {
      bytes = await renderDeliveryReport(view);
    } catch (e) {
      if (isDbConnectionError(e)) throw e;
      console.error(`[download] report ${(e as { name?: string } | null)?.name ?? "Error"}`);
      return text("ただいま表示できません。しばらくしてからもう一度お試しください。", 503);
    }
    if (!bytes) return text("このリンクは有効期限が切れているか、正しくありません。", 404);
    return new Response(new Uint8Array(bytes), {
      headers: {
        ...PRIVATE_HEADERS,
        "content-type": "application/pdf",
        "content-length": String(bytes.length),
        "content-disposition": `inline; filename="${safeName(target.file.filename)}"`,
      },
    });
  } catch (e) {
    if (isDbConnectionError(e)) {
      markDbDown();
      return text("ただいま表示できません。しばらくしてからもう一度お試しください。", 503);
    }
    console.error(`[download] ${(e as { name?: string } | null)?.name ?? "Error"}`);
    return text("エラーが発生しました。", 500);
  }
}
