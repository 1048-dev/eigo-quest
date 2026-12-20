/**
 * 改善ループ 103: ディスクが すくなくても できる 本番デプロイ（Vercel の API を じかに つかう）。
 *
 * なぜ: `npm run deploy:prod` は vercel CLI に わたす ため、けして いた 声の パック（約 2.6 GB）を ぜんぶ ディスクに もどす。
 *   C: の あきが 3 GB を きる 日が おおく、ループ 40〜83・101〜102 は デプロイ できなかった。
 *   Vercel は ファイルを SHA1 で おぼえて いて、もう ある ファイルは 送らなくて よい。パックは mp3 から 1 つずつ メモリで
 *   つくりなおせる（名簿 .data/tts-pack-names.json・sha256 で たしかめる）ので、ディスクに 書かずに SHA1 を 出せる。
 *   送る ひつようが ある もの（あたらしい ファイル）だけ メモリで つくって 送る。ビルドは いつもどおり Vercel の 上（vercel-build）。
 *
 *   node scripts/deploy-lean.mjs --compare   # 送る 一覧を つくり、いまの 本番の 一覧と くらべる だけ（送らない）
 *   node scripts/deploy-lean.mjs             # 本番に デプロイ（READY まで まつ）
 *
 * トークンは vercel CLI の ログイン（%APPDATA%/com.vercel.cli/Data/auth.json）を よむ。出さない。さきに `npx vercel whoami`。
 */
import { createHash } from "node:crypto";
import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { NAMES_FILE, PACK_DIR, packTts, readPackIndex, rebuildPack } from "./lib/ttsPack.mjs";
import { listDeployFiles } from "./lib/vercelFiles.mjs";

const root = ".";
const has = (f) => process.argv.includes(`--${f}`);
const t0 = Date.now();
const min = () => `${((Date.now() - t0) / 60_000).toFixed(1)}分`;
const sha1 = (b) => createHash("sha1").update(b).digest("hex");
const sha256 = (b) => createHash("sha256").update(b).digest("hex");

const project = JSON.parse(readFileSync(".vercel/project.json", "utf8"));
const authFile = path.join(process.env.APPDATA ?? "", "com.vercel.cli", "Data", "auth.json");
const token = JSON.parse(readFileSync(authFile, "utf8")).token;
if (!token) throw new Error("vercel の トークンが ない（npx vercel login）");
const API = "https://api.vercel.com";
const q = `teamId=${project.orgId}`;

async function api(method, url, body, headers = {}) {
  for (let i = 1; ; i++) {
    try {
      const r = await fetch(`${API}${url}${url.includes("?") ? "&" : "?"}${q}`, {
        method, body, headers: { Authorization: `Bearer ${token}`, ...headers },
      });
      const text = await r.text();
      let json; try { json = JSON.parse(text); } catch { json = { raw: text.slice(0, 300) }; }
      return { status: r.status, json };
    } catch (e) {
      if (i >= 6) throw e;
      console.log(`… ${method} ${url.split("?")[0]} が きれた（${e.message}）→ ${i * 5}秒 まって もういちど`);
      await new Promise((ok) => setTimeout(ok, i * 5000));
    }
  }
}

// 1) 声の パック: けして いる ものは 名簿で ある もの として あつかい、あたらしい mp3 だけ パックに する（小さい）
const names = existsSync(NAMES_FILE) ? JSON.parse(readFileSync(NAMES_FILE, "utf8")) : {};
const pk = packTts(root, { virtual: names });
console.log(`声の パック: ${pk.packs} こ（あたらしく 書いた ${pk.made}）・mp3 ${pk.files}（${min()}）`);
const packs = new Map(readPackIndex(root).packs.map((p) => [`${PACK_DIR}/${p.file}`, p]));

// 2) 送る 一覧（パスと SHA1）。ディスクに ない パックは メモリで つくって SHA1
const files = listDeployFiles(root);
const onDisk = new Set(files);
const entries = [];
const loaders = new Map(); // sha1 → () => Buffer
for (const rel of files) {
  const buf = readFileSync(rel);
  const s = sha1(buf);
  entries.push({ file: rel, sha: s, size: buf.length, mode: statSync(rel).mode });
  loaders.set(s, () => readFileSync(rel));
}
let virt = 0;
for (const [rel, p] of packs) {
  if (onDisk.has(rel)) continue;
  const list = names[p.sha256];
  const buf = list && rebuildPack(root, list);
  if (!buf || sha256(buf) !== p.sha256) throw new Error(`${rel}: 名簿から おなじ パックが つくれない`);
  const s = sha1(buf);
  entries.push({ file: rel, sha: s, size: buf.length, mode: 0o100666 });
  loaders.set(s, () => rebuildPack(root, list));
  virt++;
}
entries.sort((a, b) => a.file.localeCompare(b.file));
const total = entries.reduce((a, e) => a + e.size, 0);
console.log(`送る 一覧: ${entries.length} ファイル（ディスクに ない パック ${virt}）・${Math.round(total / 1e6)} MB（${min()}）`);

// 3) くらべる: いまの 本番の 一覧
async function prodFiles() {
  const l = await api("GET", `/v6/deployments?projectId=${project.projectId}&target=production&state=READY&limit=1`);
  const d = l.json.deployments?.[0];
  if (!d) throw new Error(`本番の デプロイが 見つからない（${l.status}）`);
  const t = await api("GET", `/v6/deployments/${d.uid}/files`);
  if (t.status !== 200) throw new Error(`本番の ファイル一覧が とれない（${t.status} ${JSON.stringify(t.json).slice(0, 200)}）`);
  const out = new Map();
  const walk = (nodes, pre) => {
    for (const n of nodes) {
      const p = pre ? `${pre}/${n.name}` : n.name;
      if (n.type === "directory") walk(n.children ?? [], p);
      else if (n.type === "file") out.set(p, n.uid);
    }
  };
  // ソースは "src" の 下（CLI で 送った もの）
  const top = Array.isArray(t.json) ? t.json : [];
  const src = top.find((n) => n.name === "src");
  walk(src ? src.children ?? [] : top, "");
  return { url: d.url, created: new Date(d.created).toISOString(), files: out };
}

if (has("compare")) {
  const prod = await prodFiles();
  const mine = new Map(entries.map((e) => [e.file, e.sha]));
  const onlyMine = [...mine.keys()].filter((f) => !prod.files.has(f));
  const onlyProd = [...prod.files.keys()].filter((f) => !mine.has(f));
  const changed = [...mine.keys()].filter((f) => prod.files.has(f) && prod.files.get(f) !== mine.get(f));
  const show = (xs) => xs.slice(0, 40).join("\n  ") + (xs.length > 40 ? `\n  …ほか ${xs.length - 40}` : "");
  console.log(`本番 ${prod.created}: ${prod.files.size} ファイル`);
  console.log(`わたしだけ ${onlyMine.length}:\n  ${show(onlyMine)}`);
  console.log(`本番だけ ${onlyProd.length}:\n  ${show(onlyProd)}`);
  console.log(`中身が ちがう ${changed.length}:\n  ${show(changed)}`);
  const packSame = [...packs.keys()].filter((f) => prod.files.get(f) === mine.get(f)).length;
  console.log(`CHECK-SUMMARY: パック ${packs.size} の うち 本番と おなじ ${packSame}・わたしだけ ${onlyMine.length}・本番だけ ${onlyProd.length}・ちがう ${changed.length}（${min()}）`);
  process.exit(0);
}

// 4) デプロイを つくる。たりない ファイルを 送って もういちど
const body = JSON.stringify({
  name: project.projectName ?? "eigo-quest",
  project: project.projectId,
  target: "production",
  files: entries.map(({ file, sha, size, mode }) => ({ file, sha, size, mode })),
});
let dep;
for (let round = 1; round <= 8; round++) {
  const r = await api("POST", `/v13/deployments?skipAutoDetectionConfirmation=1`, body, { "Content-Type": "application/json" });
  if (r.status === 200 || r.status === 201) { dep = r.json; break; }
  const missing = r.json?.error?.missing ?? r.json?.missing;
  if (r.json?.error?.code !== "missing_files" || !Array.isArray(missing)) {
    console.error(`✖ デプロイを つくれない（${r.status} ${JSON.stringify(r.json?.error ?? r.json).slice(0, 400)}）`);
    process.exit(1);
  }
  console.log(`▶ ${round} 回め: たりない ファイル ${missing.length} こを 送る（${min()}）`);
  let sent = 0, failed = 0;
  const queue = [...missing];
  await Promise.all(Array.from({ length: 4 }, async () => {
    for (let s; (s = queue.shift());) {
      const load = loaders.get(s);
      if (!load) { failed++; console.error(`しらない SHA1 ${s}`); continue; }
      const buf = load();
      const u = await api("POST", "/v2/files", buf, {
        "Content-Type": "application/octet-stream", "Content-Length": String(buf.length), "x-vercel-digest": s, "x-now-digest": s,
      }).catch((e) => ({ status: 0, json: { error: e.message } }));
      if (u.status === 200) sent++; else { failed++; console.error(`送れない ${s}（${u.status}）`); }
      if ((sent + failed) % 50 === 0) console.log(`  ${sent + failed}/${missing.length}（${min()}）`);
    }
  }));
  console.log(`  送れた ${sent}・失敗 ${failed}（${min()}）`);
}
if (!dep) { console.error("✖ 8回 やっても デプロイが つくれない"); process.exit(1); }
console.log(`デプロイ ${dep.id}（${dep.url}）を つくった。ビルドを まつ（${min()}）`);

// 5) READY まで まつ（さいだい 40分）
for (;;) {
  await new Promise((ok) => setTimeout(ok, 15_000));
  const s = await api("GET", `/v13/deployments/${dep.id}`);
  const st = s.json.readyState ?? s.json.status;
  if (st === "READY") { console.log(`✔ デプロイ できた ${dep.url}・aliases ${(s.json.alias ?? []).length}（${min()}）`); process.exit(0); }
  if (st === "ERROR" || st === "CANCELED") { console.error(`✖ ビルド 失敗 ${st}: ${s.json.errorMessage ?? ""}（本番は 前の まま）`); process.exit(1); }
  if (Date.now() - t0 > 40 * 60_000) { console.error(`✖ 40分 たっても READY に ならない（いま ${st}）`); process.exit(1); }
}
