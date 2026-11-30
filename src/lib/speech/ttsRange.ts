/**
 * run15 D: HTTP の Range（bytes=a-b）を よむ（iPhone の Safari は 音声を Range で とりに くる）。
 * null = Range なし（ぜんぶ かえす）/ "invalid" = こたえられない（416）。tests/tts-key.test.ts
 */
export function parseByteRange(header: string | null, size: number): { start: number; end: number } | null | "invalid" {
  if (!header) return null;
  const m = header.trim().match(/^bytes=(\d*)-(\d*)$/);
  if (!m || (m[1] === "" && m[2] === "")) return null; // ふくすうの はんい など → ぜんぶ かえす
  let start: number, end: number;
  if (m[1] === "") {
    const n = Number(m[2]); // 末尾 n バイト
    if (n <= 0) return "invalid";
    start = Math.max(0, size - n);
    end = size - 1;
  } else {
    start = Number(m[1]);
    end = m[2] === "" ? size - 1 : Math.min(Number(m[2]), size - 1);
  }
  if (start >= size || end < start) return "invalid";
  return { start, end };
}
