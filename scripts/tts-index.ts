/**
 * 改善ループ 13: public/tts/manifest.json から ブラウザが よむ ちいさい 目じるし public/tts/index.bin（と 古い 画面の ための index.txt）を つくる。
 *   npm run tts:index
 * ふだんは npm run tts:generate が いっしょに つくる。manifest を 手で なおした とき・古い 音声の フォルダの とき だけ。
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { TTS_INDEX_ID_LEN, buildTtsIndex, packTtsIndex, parseTtsIndex, unpackTtsIndex } from "@/lib/speech/ttsConfig";

const dir = path.join(process.cwd(), "public", "tts");
const manFile = path.join(dir, "manifest.json");
if (!existsSync(manFile)) {
  console.error("public/tts/manifest.json が ありません（npm run tts:generate を さきに）");
  process.exit(1);
}
const man = JSON.parse(readFileSync(manFile, "utf8")) as { hashes?: string[] };
const hashes = man.hashes ?? [];
const text = buildTtsIndex(hashes);
writeFileSync(path.join(dir, "index.txt"), text);
const bin = packTtsIndex(hashes);
writeFileSync(path.join(dir, "index.bin"), bin);
const ids = parseTtsIndex(text);
const back = unpackTtsIndex(bin);
if (!back || back.size !== ids.size || [...ids].some((i) => !back.has(i))) throw new Error("index.bin と index.txt の 中身が ちがう");
console.log(`index.bin: ${back.size} 目じるし・${(bin.length / 1024).toFixed(0)} KB`);
console.log(`index.txt: ${hashes.length} 文 → ${ids.size} 目じるし（${TTS_INDEX_ID_LEN} 文字ずつ）・${(text.length / 1024).toFixed(0)} KB（manifest.json ${(readFileSync(manFile).length / 1024).toFixed(0)} KB）`);
