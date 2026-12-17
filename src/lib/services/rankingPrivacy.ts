/**
 * FINAL 8 セキュリティ（こどもの 個人情報）: ランキングの 見せかた。
 *  - 全国ランキングでは ほかの 子の ニックネームを 1文字めだけに する（「は〇〇」）。ニックネームに 本名を 入れる 家庭が ある ため
 *  - フレンド（フレンドコードで おたがいに つないだ 子）と 自分は そのまま
 *  - 内部の userId は ブラウザに 出さない（行の キーは ならびの 番号から つくる。おなじ 順位の 子が いる ため・自分の 行だけ isMe）
 */
import { isAvatarCharacter, type AvatarCharacter } from "@/lib/domain/avatars";

export interface RankingRowIn {
  rank: number;
  userId: string;
  nickname: string;
  value: number;
  /** 子どもが えらんだ 顔（4つの キャラクターの どれか。だれかは わからない） */
  avatar?: string | null;
}

export interface RankingRowOut {
  rank: number;
  userId: string;
  isMe: boolean;
  nickname: string;
  value: number;
  avatar: AvatarCharacter | null;
}

export function maskNickname(nickname: string): string {
  const first = Array.from(nickname.trim())[0];
  return first ? `${first}〇〇` : "〇〇";
}

export function publicRankingRows(rows: RankingRowIn[], meId: string, scope: "national" | "friends"): RankingRowOut[] {
  return rows.map((r, i) => {
    const isMe = r.userId === meId;
    return {
      rank: r.rank,
      userId: isMe ? "me" : `row-${i + 1}`,
      isMe,
      nickname: isMe || scope === "friends" ? r.nickname : maskNickname(r.nickname),
      value: r.value,
      avatar: isAvatarCharacter(r.avatar) ? r.avatar : null,
    };
  });
}
