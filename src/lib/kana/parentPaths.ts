/**
 * 保護者が つかう 画面（かなモードに しない）。だれが あそぶ？（/who）・スタート（/welcome）は 子どもも 見るので ふくめない。
 * 改善ループ 91: api/client.ts（通信の しらせの 文）からも つかうので KanaMode.tsx から わけた（KanaMode は api/client を import する）
 */
export const PARENT_PATHS = ["/parent", "/admin", "/login", "/register", "/forgot-password", "/forgot-pin", "/reset-password", "/verify-email",
  "/setup-pin", "/d", "/terms", "/privacy", "/tokushoho", "/guide"];
export const isParentPath = (path: string) => PARENT_PATHS.some((p) => path === p || path.startsWith(`${p}/`));
