/**
 * run17: 3DCG 風の 絵（public/art/。scripts/art-process.py が つくる）の 場所を かえす。
 *
 * 絵が ある かどうかは artManifest.ts（art-process.py が 書きだす 一覧）で きめる。
 * 一覧に ない 絵は undefined を かえす → よびだす がわは 今までの SVG イラストを つかう（存在しない ファイルを 読みに 行かない）。
 */
import { ART_BACKGROUNDS, ART_CHARACTERS, ART_MONSTERS, ART_PORTRAITS, ART_WORLDS } from "./artManifest";
import { ART_PROPS } from "./propsManifest";
import { EMMA_MOTION_POSES } from "./emmaMotionManifest";

const BASE = "/art";

/** 立ち絵（人は ポーズ、ビリモは 気分）。透明な 背景・470×800（人）/ 512×512（ビリモ）・足もとが 下に そろって いる */
export function standingSrc(id: string, pose?: string, mood?: string): string | undefined {
  const key = id === "birimo" ? `birimo-${mood ?? "happy"}` : `${id}-${pose ?? "idle"}`;
  if (ART_CHARACTERS.has(key)) return `${BASE}/characters/${key}.webp`;
  // ない ポーズは 基本形に
  const base = id === "birimo" ? "birimo-happy" : `${id}-idle`;
  return ART_CHARACTERS.has(base) ? `${BASE}/characters/${base}.webp` : undefined;
}

/** 顔の 絵（256×256・透明）。ビリモは 丸いので 立ち絵（気分ごと）を そのまま つかう */
export function portraitSrc(id: string, mood?: string): string | undefined {
  if (id === "birimo") return standingSrc("birimo", undefined, mood);
  return ART_PORTRAITS.has(id) ? `${BASE}/portraits/${id}.webp` : undefined;
}

/** エマ先生の ジェスチャー → 絵の キー */
const EMMA_POSE: Record<string, string> = {
  rest: "idle", talk: "open_hands", wave: "wave", point: "point", nod: "nod", clap: "clap", think: "think", open_hands: "open_hands", mime: "open_hands",
};
export const EMMA_POSES = ["idle", "wave", "point", "nod", "clap", "think", "open_hands"] as const;

export function emmaSrc(gesture: string): string | undefined {
  return standingSrc("emma", EMMA_POSE[gesture] ?? "idle");
}

/** 改善ループ 116: ポーズの 名前（emmaPose.ts の EmmaPhotoPose）→ 絵。ない ときは undefined */
export function emmaPoseSrc(pose: string): string | undefined {
  return ART_CHARACTERS.has(`emma-${pose}`) || EMMA_MOTION_POSES.has(pose) ? `${BASE}/characters/emma-${pose}.webp` : undefined;
}

/** 先生の 絵が ぜんぶ そろって いるか（そろって いなければ SVG の うごく 先生を つかう） */
export const hasEmmaArt = (): boolean => EMMA_POSES.every((p) => ART_CHARACTERS.has(`emma-${p}`));

/**
 * モンスター（512×512・透明・足もとが 下に そろって いる）。
 * small = 256×256（FINAL 10・scripts/final10-art-variants.ts。画面で 128px までの ときに。図鑑は 100まいで 4 MB → 1.3 MB）
 */
export function monsterSrc(id: string, small = false): string | undefined {
  return ART_MONSTERS.has(id) ? `${BASE}/monsters/${small ? "sm/" : ""}${id}.webp` : undefined;
}
/** 128px より 小さく 出す ときは 256×256 の 絵で たりる（画面の 3倍 ちかくまで） */
export const SMALL_MONSTER_MAX_PX = 128;

/** 背景（map / dashboard / arena / gacha / ranking / lesson は 4:3、classroom / welcome は 16:9）。small = 横 800 */
export function backgroundSrc(name: string, small = false): string | undefined {
  return ART_BACKGROUNDS.has(`bg-${name}`) ? `${BASE}/backgrounds/bg-${name}${small ? "-sm" : ""}.webp` : undefined;
}

/**
 * FINAL 10: 画面全体の 背景の スマホ（たて長）版。16:9 の まんなかを たて長に 切りだした もの（scripts/final10-art-variants.ts）。
 * いまは welcome だけ（FieldBackdrop）。ない ときは undefined。
 */
export function backgroundTallSrc(name: string): string | undefined {
  return name === "welcome" && ART_BACKGROUNDS.has("bg-welcome") ? `${BASE}/backgrounds/bg-welcome-tall.webp` : undefined;
}

/** ワールドの 背景（16:9）。small = 横 800 */
export function worldSrc(world: number, small = false): string | undefined {
  const key = `world-${String(world).padStart(2, "0")}`;
  return ART_WORLDS.has(key) ? `${BASE}/worlds/${key}${small ? "-sm" : ""}.webp` : undefined;
}

/** run18: 小物（public/art/props/・透明・下が 地面）。scripts/art-props.py が つくる。ない ときは undefined → SVG の 小物 */
export function propArt(key: string): { src: string; w: number; h: number } | undefined {
  const size = ART_PROPS[key];
  return size ? { src: `${BASE}/props/${key}.webp`, ...size } : undefined;
}
