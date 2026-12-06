/**
 * FINAL 4: 1か月ワークブックの 学年ごとの つくり。
 *  - generate_worksheets.py が 1・2年（L1〜400）を かな・なぞる／きく 形に、3・4年を 文は なぞって いう 形に している
 *  - public/workbooks の 子どもの ページに 学年より うえの 漢字が ない（python と pymupdf が ある ときだけ）
 */
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = process.cwd();
const py = readFileSync(path.join(ROOT, "worksheets", "generate_worksheets.py"), "utf8");

describe("1か月ワークブック（学年ごと）", () => {
  it("1・2年 = L1〜400、3・4年 = L401〜800 の しきい", () => {
    expect(py).toMatch(/def grade_of\(n: int\) -> int:\n\s+"""[^"]*"""\n\s+return min\(6, max\(1, \(n - 1\) \/\/ 200 \+ 1\)\)/);
    expect(py).toMatch(/def is_kana_grade\(n: int\) -> bool:[\s\S]*?return grade_of\(n\) <= 2/);
    expect(py).toMatch(/def is_listen_grade\(n: int\) -> bool:[\s\S]*?return grade_of\(n\) <= 4/);
  });

  it("1〜4年の ワークは 文を 書かせず なぞる（がっこうの テストの 書きとりは 5・6年だけ）", () => {
    const work = py.slice(py.indexOf("def work_page("), py.indexOf("def lesson_answer_block("));
    expect(work).toContain("3. きいて まねしよう・なぞろう");
    expect(work).toContain("3. 言って みよう・なぞろう");
    expect(work.indexOf("if listen:")).toBeLessThan(work.indexOf("3. がっこうの テストに チャレンジ"));
  });

  it("1・2年の テストは 英文を 紙に 出さず、おうちの人が ア・イ・ウ を 読む", () => {
    const tests = py.slice(py.indexOf("def test_question_pages("), py.indexOf("def test_answer_block("));
    expect(tests).toContain("C. おうちの ひとが ア・イ・ウ を よむよ");
    expect(tests).toContain("B. うすい もじを なぞろう");
    expect(tests).toContain('answers.append("§"');
  });

  it("子どもの ページに 学年より うえの 漢字が ない（pymupdf が ある とき）", () => {
    const python = ["python", "python3"].find((p) => spawnSync(p, ["-c", "import pymupdf"], { stdio: "ignore", timeout: 30_000 }).status === 0);
    if (!python) return; // python・pymupdf の ない 環境では とばす
    const r = spawnSync(python, [path.join(ROOT, "scripts", "workbook-kanji-check.py")], { encoding: "utf8", timeout: 300_000, env: { ...process.env, PYTHONIOENCODING: "utf-8" } });
    expect(r.stdout).toContain("学年より うえの 漢字 0");
    expect(r.status).toBe(0);
  }, 320_000);
});
