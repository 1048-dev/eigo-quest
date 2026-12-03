import { describe, expect, it } from "vitest";
import { staleServerPort } from "../scripts/lib/staleServers";

// run19: check:all の はじめと おわりに、まえの 確認で のこった この リポジトリの next start を とめる
describe("のこった next start を 見つける（staleServerPort）", () => {
  const root = "C:\\Users\\me\\eigo-quest-night";

  it("npx が 立てた この リポジトリの next start -p 3100 いじょう", () => {
    expect(staleServerPort(`"node"   "${root}\\node_modules\\.bin\\\\..\\next\\dist\\bin\\next" start -p 3100`, root)).toBe(3100);
    expect(staleServerPort(`"node" "${root}/node_modules/next/dist/bin/next" start --port 3650`, root)).toBe(3650);
    expect(staleServerPort(`node ${root.toLowerCase()}\\node_modules\\next\\dist\\bin\\next start -p 3917`, root)).toBe(3917);
  });

  it("ふだんの サーバー（3000）・build・dev・ほかの プロジェクト・npx の 親は とめない", () => {
    expect(staleServerPort(`"node" "${root}\\node_modules\\.bin\\\\..\\next\\dist\\bin\\next" start -p 3000`, root)).toBeNull();
    expect(staleServerPort(`"node" "${root}\\node_modules\\.bin\\\\..\\next\\dist\\bin\\next" start`, root)).toBeNull();
    expect(staleServerPort(`"node" "${root}\\node_modules\\.bin\\\\..\\next\\dist\\bin\\next" build`, root)).toBeNull();
    expect(staleServerPort(`"node" "${root}\\node_modules\\.bin\\\\..\\next\\dist\\bin\\next" dev -p 3100`, root)).toBeNull();
    expect(staleServerPort(`"node" "C:\\Users\\me\\other-app\\node_modules\\next\\dist\\bin\\next" start -p 3100`, root)).toBeNull();
    expect(staleServerPort(`"C:\\Program Files\\nodejs\\node.exe" "C:\\Program Files\\nodejs/node_modules/npm/bin/npx-cli.js" next start -p 3100`, root)).toBeNull();
  });
});
