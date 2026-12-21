/**
 * 改善ループ 121: 子どもの 画面は keep-all（スペースと 句読点で だけ 改行）。スペースの ない 漢字の 文（5・6年）は 1つの かたまりが
 * 行に 入らず、「ささげると／、モンスターが」「のび／しろビリ」の ように 句読点が 行の はじめに きたり ことばの とちゅうで 切れて いた。
 * わかちがき（ひらがなの あとの スペース）で なく、9 もじ いじょう つづく 文は .ja-prose（文節で 改行・句読点は 行の はじめに こない）に する。
 */
export function jaWrapClass(text: string): "ja-prose" | "" {
  if (/[ぁ-んー] \S/.test(text)) return "";
  return text.split(/[\s、。！？!?「」（）()]+/).some((run) => run.length >= 9 && /[ぁ-ん一-龠]/.test(run)) ? "ja-prose" : "";
}
