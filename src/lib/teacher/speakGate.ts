/**
 * run15 B: 先生の 授業の「いってみよう」で まつ 門（ゲート）。
 * 子どもが いえる・「いえたよ！」・「つぎへ」を おす（isOpen）か、とばす・もどる で 再生が とまる（isCancelled）まで まつ。
 * 時間切れは ない（だまって いても かってに すすまない。tests/speak-check.test.ts）。
 */
export async function waitForGate(isOpen: () => boolean, isCancelled: () => boolean, pollMs = 80): Promise<boolean> {
  for (;;) {
    if (isCancelled()) return false;
    if (isOpen()) return true;
    await new Promise((r) => setTimeout(r, pollMs));
  }
}
