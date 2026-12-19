/**
 * 改善ループ 91
 *  - 通信が きれた・サーバーの もんだいの しらせ: 保護者の 画面（おうちの方・ログイン・登録 など）では おとなの 文。
 *    子どもの 画面は いままで どおり かなの 文（scripts/loop91-screens.ts の 42 の 行で「お子さまの 追加」に「〜よ。」が 出た）
 */
import { afterEach, describe, expect, it, vi } from "vitest";
import { z } from "zod";
import { NETWORK_ERROR_ADULT, SERVER_ERROR_ADULT, apiPost } from "@/lib/api/client";
import { PARENT_PATHS as FROM_KANA, isParentPath as fromKana } from "@/lib/kana/KanaMode";
import { PARENT_PATHS, isParentPath } from "@/lib/kana/parentPaths";

const S = z.object({ ok: z.boolean().default(false) });
const at = (pathname: string) => vi.stubGlobal("window", { location: { pathname } });

afterEach(() => { vi.unstubAllGlobals(); vi.restoreAllMocks(); });

describe("通信の しらせの 文", () => {
  it("おうちの方の ページで 通信が きれた → おとなの 文", async () => {
    at("/parent");
    vi.stubGlobal("fetch", vi.fn(async () => { throw new TypeError("Failed to fetch"); }));
    const r = await apiPost("/api/children", S, {});
    expect(r.status).toBe(0);
    expect(r.error).toBe(NETWORK_ERROR_ADULT);
    expect(r.error).not.toMatch(/よ。/);
  });

  it("ログイン画面で 500（中身なし）→ おとなの サーバーの 文", async () => {
    at("/login");
    vi.stubGlobal("fetch", vi.fn(async () => new Response("", { status: 500 })));
    const r = await apiPost("/api/auth/login", S, {});
    expect(r.error).toBe(SERVER_ERROR_ADULT);
  });

  it("子どもの 画面（/lesson・/who）は いままで どおり かなの 文", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => { throw new TypeError("Failed to fetch"); }));
    for (const p of ["/lesson/3", "/who", "/map"]) {
      at(p);
      const r = await apiPost("/api/x", S, {});
      expect(r.error).toBe("つうしんが うまく いかなかったよ。すこし まって もう いっかい ためしてね。");
    }
  });

  it("サーバーが 文を かえした ときは その 文の まま", async () => {
    at("/parent");
    vi.stubGlobal("fetch", vi.fn(async () => new Response(JSON.stringify({ success: false, error: "登録できるお子さまは6人までです。" }), { status: 400 })));
    const r = await apiPost("/api/children", S, {});
    expect(r.error).toBe("登録できるお子さまは6人までです。");
  });

  it("保護者の 画面の 一覧は KanaMode からも おなじ もの", () => {
    expect(FROM_KANA).toBe(PARENT_PATHS);
    expect(fromKana("/parent")).toBe(true);
    expect(isParentPath("/parent/x")).toBe(true);
    expect(isParentPath("/who")).toBe(false);
  });
});
