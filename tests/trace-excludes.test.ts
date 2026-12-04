/**
 * run19 デプロイ: サーバーレスの 関数に public/tts（音声）・public/art（絵）・ワールドの JSON を 入れない。
 * 入れると 関数 1 つが 100 MB を こえて Vercel が 関数を 細かく わけ、Hobby の 上限（12）で デプロイが 失敗した。
 * Next.js（collect-build-traces.js）と おなじ picomatch の 見かた（Linux の パス）で、ルートの キーと ファイルの パターンを たしかめる。
 * （Windows の ローカル ビルドでは Next が path.join で「\」の パターンを つくる ため excludes が きかない。Vercel は Linux なので きく）
 */
import path from "node:path";
// @ts-expect-error Next に 入って いる picomatch（型なし）。Next の ビルドと おなじ ものを つかう
import picomatchUntyped from "next/dist/compiled/picomatch";

const picomatch = picomatchUntyped as (glob: string | string[], opts?: { dot?: boolean; contains?: boolean }) => (s: string) => boolean;
import { describe, expect, it } from "vitest";
import nextConfig from "../next.config";

const ROOT = "/vercel/path0";
const excludes = nextConfig.outputFileTracingExcludes ?? {};
const includes = nextConfig.outputFileTracingIncludes ?? {};

function excludedFor(route: string, file: string): boolean {
  const globs = Object.keys(excludes).filter((k) => picomatch(k, { dot: true, contains: true })(route)).flatMap((k) => excludes[k]!);
  if (!globs.length) return false;
  return picomatch(globs.map((g) => path.posix.join(ROOT, g)), { dot: true, contains: true })(path.posix.join(ROOT, file));
}

describe("outputFileTracingExcludes（関数の 大きさ）", () => {
  const routes = ["/api/trial", "/api/map", "/lesson/[lessonNo]", "/recap/[lessonNo]", "/d/[token]/[file]", "/api/cron/line-monthly"];
  it.each(routes)("%s には 音声・絵・ワールドの JSON を 入れない", (route) => {
    expect(excludedFor(route, "public/tts/audio/abcdefghijklmnopqrstuv.mp3")).toBe(true);
    expect(excludedFor(route, "public/tts/manifest.json")).toBe(true);
    expect(excludedFor(route, "public/art/props/chest-closed.webp")).toBe(true);
    expect(excludedFor(route, "content/curriculum/worlds/world-01.json")).toBe(true);
  });
  it("毎月の LINE が 読む ワークブック・レポートの フォント・法的文書は のこす", () => {
    for (const route of ["/api/cron/line-monthly", "/api/parent/line-monthly", "/d/[token]/[file]"]) {
      expect(excludedFor(route, "public/workbooks/month-01.pdf")).toBe(false);
      expect(excludedFor(route, "assets/fonts/NotoSansJP-Regular.ttf")).toBe(false);
    }
    expect(excludedFor("/terms", "docs/legal/terms.md")).toBe(false);
    expect(Object.keys(includes)).toContain("/d/[token]/[file]");
  });
});
