/**
 * 改善ループ 41: React の フックの きまり（この プロジェクトには ESLint が ない）。
 * ループ 40 で TalkView の「まだ ロック」の return の あとに useRef / useState を 足して しまった。
 * ロックが ひらいた しゅんかんに フックの 数が かわり、画面が おちる。tsc も vitest も 気づかなかった → 構文木で さがす。
 *  - return の あと・if / ループ / 三項 / && の 中・コールバックの 中の フックを NG に する（use() は 条件つきで よいので 見ない）
 */
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import ts from "typescript";
import { describe, expect, it } from "vitest";

const HOOK = /^use[A-Z]/;
const isFn = (n: ts.Node): n is ts.FunctionLikeDeclaration =>
  ts.isFunctionDeclaration(n) || ts.isFunctionExpression(n) || ts.isArrowFunction(n) || ts.isMethodDeclaration(n);

/** 関数の 名まえ（const X = () => … / memo(() => …) も） */
function fnName(fn: ts.FunctionLikeDeclaration): string {
  if (fn.name && ts.isIdentifier(fn.name)) return fn.name.text;
  let p: ts.Node = fn.parent;
  while (ts.isCallExpression(p) && /^(memo|forwardRef)$/.test(p.expression.getText().replace(/^React\./, ""))) p = p.parent;
  return ts.isVariableDeclaration(p) && ts.isIdentifier(p.name) ? p.name.text : "";
}

export function hookProblems(source: string, file = "x.tsx"): string[] {
  const sf = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const out: string[] = [];
  const visit = (n: ts.Node, fn: { name: string; firstReturn: number } | null, conditional: boolean) => {
    if (isFn(n)) {
      const name = fnName(n);
      const own = { name, firstReturn: Infinity };
      const findReturn = (m: ts.Node) => {
        if (isFn(m)) return;
        if (ts.isReturnStatement(m)) own.firstReturn = Math.min(own.firstReturn, m.getEnd());
        ts.forEachChild(m, findReturn);
      };
      if (n.body) findReturn(n.body);
      ts.forEachChild(n, (c) => visit(c, own, false));
      return;
    }
    if (ts.isCallExpression(n)) {
      const callee = ts.isPropertyAccessExpression(n.expression) && n.expression.expression.getText() === "React" ? n.expression.name.text
        : ts.isIdentifier(n.expression) ? n.expression.text : "";
      if (HOOK.test(callee)) {
        const at = `${file}:${sf.getLineAndCharacterOfPosition(n.getStart()).line + 1} ${callee}`;
        if (!fn || !/^(use)?[A-Z]/.test(fn.name)) out.push(`${at}（コンポーネントの 外）`);
        else if (n.getStart() > fn.firstReturn) out.push(`${at}（return の あと）`);
        else if (conditional) out.push(`${at}（条件・ループの 中）`);
      }
    }
    ts.forEachChild(n, (c) => {
      const cond = conditional
        || (ts.isIfStatement(n) && c !== n.expression)
        || (ts.isConditionalExpression(n) && c !== n.condition)
        || (ts.isBinaryExpression(n) && c === n.right && [ts.SyntaxKind.AmpersandAmpersandToken, ts.SyntaxKind.BarBarToken, ts.SyntaxKind.QuestionQuestionToken].includes(n.operatorToken.kind))
        || ts.isIterationStatement(n, false) || ts.isSwitchStatement(n);
      visit(c, fn, cond);
    });
  };
  visit(sf, null, false);
  return out;
}

const files = (dir: string): string[] => readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? files(path.join(dir, e.name)) : /\.tsx?$/.test(e.name) ? [path.join(dir, e.name)] : []);

describe("React の フックの きまり", () => {
  it("さがす 道具が まちがいを 見つける・正しい ものは とおす", () => {
    expect(hookProblems("function A({x}){ if(!x) return null; const [a] = useState(0); return a; }")).toHaveLength(1);
    expect(hookProblems("function A({x}){ if(x){ useEffect(() => {}); } return null; }")).toHaveLength(1);
    expect(hookProblems("function A({x}){ const a = x && useThing(); return a; }")).toHaveLength(1);
    expect(hookProblems("function A(){ const f = () => { useRef(0); }; return f; }")).toHaveLength(1);
    expect(hookProblems("const A = memo(() => { const r = useRef(0); useEffect(() => { if (r.current) return; }); const k = useKana() || 1; return k; });")).toEqual([]);
  });

  it("src の ぜんぶの 画面と フック", () => {
    const all = files(path.resolve("src"));
    expect(all.length).toBeGreaterThan(100);
    expect(all.flatMap((f) => hookProblems(readFileSync(f, "utf8"), path.relative(process.cwd(), f)))).toEqual([]);
  });
});
