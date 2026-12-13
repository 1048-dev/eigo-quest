/**
 * 改善ループ 15: スマホの キーボード（iPhone の Safari）。
 *  - 暗証番号の 欄は type="password" に しない（Safari の「強力なパスワード」・キーチェーンへの 保存を さける）。数字キーボード・● で かくす
 *  - 子どもが 英語を 書く 欄は ぜんぶ 自動修正・スペルの 下線を 切る（iPhone が つづりを かってに なおさない）
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { PinField } from "@/components/account/Form";

describe("改善ループ 15: 暗証番号の 欄", () => {
  const html = renderToStaticMarkup(<PinField label="暗証番号" value="12" onChange={() => {}} />);
  it("password ではなく text・数字キーボード・4けた", () => {
    expect(html).toContain('type="text"');
    expect(html).not.toContain('type="password"');
    expect(html).toContain('inputMode="numeric"');
    expect(html).toContain('maxLength="4"');
    expect(html).toContain('autoComplete="off"');
  });
  it("文字は ● で かくす・パスワード管理に 見つからない しるし", () => {
    expect(html).toMatch(/-webkit-text-security:\s*disc/);
    expect(html).toContain("data-1p-ignore");
    expect(html).toContain('data-lpignore="true"');
  });
});

describe("改善ループ 15: かいわで キーボードを つかう 子", () => {
  const src = readFileSync(path.join(process.cwd(), "src/components/lesson/ConversationStep.tsx"), "utf8");
  it("入力欄に フォーカスしたら あいての さいごの ことばを 入力欄の 上（おなじ form の 中）に 出す", () => {
    const form = src.slice(src.indexOf("<form"), src.indexOf("</form>"));
    expect(form).toContain('data-testid="conv-last-line"');
    expect(form.indexOf("conv-last-line")).toBeLessThan(form.indexOf("<input"));
    expect(form).toContain("onFocus={() => setTypedOnce(true)}");
  });
  it("フォーカスが はずれても けさない（「おくる」の ボタンが うごかない）", () => {
    expect(src).not.toMatch(/setTypedOnce\(false\)/);
    expect(src).not.toMatch(/onBlur=\{\(\) => setTypedOnce/);
  });
});

describe("改善ループ 15: 英語を 書く 欄", () => {
  const files = [
    "src/components/test/QuestionView.tsx",
    "src/components/lesson/LessonSteps.tsx",
    "src/components/lesson/ConversationStep.tsx",
    "src/components/yearly/WritingTaskView.tsx",
    "src/components/yearly/SpeakingTask.tsx",
  ];
  for (const f of files) {
    it(`${f}: lang="en" の 入力欄は autoCorrect="off"・spellCheck={false}`, () => {
      const src = readFileSync(path.join(process.cwd(), f), "utf8");
      // <input … /> と <textarea … /> を 1つずつ とりだす
      const tags = [...src.matchAll(/<(input|textarea)\b[\s\S]*?\/>/g)].map((m) => m[0]).filter((t) => t.includes('lang="en"'));
      expect(tags.length).toBeGreaterThan(0);
      for (const t of tags) {
        expect(t, t.slice(0, 80)).toContain('autoCorrect="off"');
        expect(t, t.slice(0, 80)).toContain("spellCheck={false}");
      }
    });
  }
});
