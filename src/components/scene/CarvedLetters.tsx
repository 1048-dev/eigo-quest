/**
 * run18: 石に 彫った ような 文字（SVG の text）と、文字なしの レリーフの 絵に それを 重ねた かべ。
 *
 * 絵の モデルに 文字を かかせると まちがう・つぶれる ので、かべの 絵は 文字なしで つくり、文字は ここで 重ねる
 * （docs/run18/letters-overlay.md）。いつも 正しい つづりで、くっきり 読める。
 *
 * 彫りこみの 見せ方（SVG の フィルターは つかわない＝マップで 何十個 ならんでも 軽い）:
 *   1. 下の ふちの 光（左上から 光が 当たると、彫った みぞの 下がわの かべが 明るい）… 明るい 色を 少し 下へ ずらす
 *   2. 上の ふちの 影 … こい 色を 少し 上へ ずらす
 *   3. みぞの 底 … 石より 少し こい 色
 *   4. glow のとき（ルーンが 光る ステージ）… 金の ふちどり＋ うすく 太い ふちどりで にじみ
 */
import { propArt } from "@/lib/art/renderedArt";
import { layoutCarvedGlyphs, RELIEF_PANELS, type Rect, type ReliefVariant } from "@/lib/art/reliefPanels";
import { RuinRelief } from "./CinematicScenery";

/** 子どもが 読みやすい 形（a・g が 教科書に ちかい）で、太く 彫って 見える 書体 */
export const CARVED_FONT = "'Trebuchet MS', 'Segoe UI', 'Helvetica Neue', Arial, sans-serif";

const TONE = {
  /** みぞの 底（石の 色に あわせて 少し こく） */
  groove: "#5b4a35",
  /** 上の ふちの 影 */
  shadow: "#2a1f14",
  /** 下の ふちの 光 */
  light: "#fff3d6",
  glow: "#ffd96a",
} as const;

export function CarvedLetters({ glyphs, panel, glow = false }: { glyphs: readonly string[]; panel: Rect; glow?: boolean }) {
  const { fontSize, items } = layoutCarvedGlyphs(glyphs, panel);
  if (!items.length) return null;
  const d = Math.max(0.5, fontSize * 0.05); // 彫りの ふかさ（ずらす 量）
  const common = { textAnchor: "middle" as const, fontSize, fontWeight: 800, fontFamily: CARVED_FONT };
  return (
    <g aria-hidden="true" data-carved-letters={glyphs.join(" ")} style={{ pointerEvents: "none" }}>
      {items.map((it, i) => {
        // ながい ことばは 計算した はばに ぴったり おさめる（フォントが ちがっても はみださない）
        const fit = it.text.length > 2 ? { textLength: it.width, lengthAdjust: "spacingAndGlyphs" as const } : {};
        return (
          <g key={i}>
            <text {...common} {...fit} x={it.x} y={it.y + d} fill={TONE.light} opacity={0.55}>{it.text}</text>
            <text {...common} {...fit} x={it.x} y={it.y - d * 0.7} fill={TONE.shadow} opacity={0.8}>{it.text}</text>
            <text {...common} {...fit} x={it.x} y={it.y} fill={TONE.groove} opacity={0.92}>{it.text}</text>
            {glow && (
              <>
                <text {...common} {...fit} x={it.x} y={it.y} fill="none" stroke={TONE.glow} strokeWidth={d * 3} strokeOpacity={0.18} strokeLinejoin="round">{it.text}</text>
                <text {...common} {...fit} x={it.x} y={it.y} fill="none" stroke={TONE.glow} strokeWidth={Math.max(0.6, d * 0.9)} strokeOpacity={0.95} strokeLinejoin="round">{it.text}</text>
              </>
            )}
          </g>
        );
      })}
    </g>
  );
}

/**
 * 文字なしの レリーフの 絵 ＋ 彫った 文字。原点 (0,0) は 地面に 接する 中心（CinematicScenery と 同じ）。
 * w は 横はば（viewBox の 単位）。絵が ない ときは 今までの SVG（RuinRelief）。
 */
export function ReliefWallArt({ w = 96, variant = "relief-wall-a", glyphs, glow = false }: { w?: number; variant?: ReliefVariant; glyphs: readonly string[]; glow?: boolean }) {
  const art = propArt(variant);
  if (!art) return <RuinRelief w={w} h={w * 0.66} glyphs={[...glyphs]} glow={glow} />;
  const h = (w * art.h) / art.w;
  const p = RELIEF_PANELS[variant];
  const panel = { x: -w / 2 + p.x * w, y: -h + p.y * h, w: p.w * w, h: p.h * h };
  return (
    <g data-prop={variant}>
      <image href={art.src} x={-w / 2} y={-h} width={w} height={h} preserveAspectRatio="xMidYMax meet" />
      <CarvedLetters glyphs={glyphs} panel={panel} glow={glow} />
    </g>
  );
}
