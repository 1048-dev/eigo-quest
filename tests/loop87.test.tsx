/**
 * 改善ループ 87: 解約の「やめる前に」で、LINE と 連携して いない 家に「毎月の LINE の配信は…で止められます」と いわない。
 */
import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

vi.mock("@/lib/db", () => ({ prisma: {}, isDbUp: async () => true, markDbDown: () => {} }));

const { CancelFlow } = await import("@/components/parent/CancelFlow");

describe("CancelFlow の LINE の 行", () => {
  const guard = (() => true) as never;
  it("LINE と 連携して いない（既定）: 出さない", () => {
    const html = renderToStaticMarkup(<CancelFlow guard={guard} usePin={false} onDeleted={() => {}} />);
    expect(html).toContain("やめる前に");
    expect(html).not.toContain("LINE の配信");
  });
  it("LINE と 連携ずみ: 出す", () => {
    const html = renderToStaticMarkup(<CancelFlow guard={guard} usePin={false} lineLinked onDeleted={() => {}} />);
    expect(html).toContain("毎月の LINE の配信は「LINE で学習レポート」で止められます。");
  });
});
