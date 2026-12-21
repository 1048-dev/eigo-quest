/**
 * 改善ループ 53: 1つの 部品を ブラウザなしで うごかす 小さな 道具（jsdom などは 入って いない）。
 * React の フック（useState・useRef・useMemo・useCallback）だけ かわりに うごかし、かえって きた 要素の onClick などを よべる。
 * useEffect は うごかさない・中の 部品は ひらかない（ボタン・入力らん・文字だけ 見る）。
 */
import * as React from "react";
import type { FormEvent, ReactElement } from "react";

type Props = Record<string, unknown> & { children?: unknown };
type Node = ReactElement<Props>;
const KEY = "__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE";

export function mount<P extends object>(component: (p: P) => unknown, props: P) {
  const internals = (React as unknown as Record<string, { H: unknown }>)[KEY];
  if (!internals) throw new Error("React の 中の 形が かわった（miniRender を なおす）");
  const cells: unknown[] = [];
  let at = 0;
  const cell = <T,>(init: () => T): [T, number] => {
    const i = at++;
    if (!(i in cells)) cells[i] = init();
    return [cells[i] as T, i];
  };
  const dispatcher = {
    useState: (init: unknown) => {
      const [v, i] = cell(() => (typeof init === "function" ? (init as () => unknown)() : init));
      return [v, (next: unknown) => { cells[i] = typeof next === "function" ? (next as (p: unknown) => unknown)(cells[i]) : next; }];
    },
    useRef: (init: unknown) => cell(() => ({ current: init }))[0],
    useMemo: (f: () => unknown) => f(),
    useCallback: (f: unknown) => f,
    useEffect: () => undefined,
    useLayoutEffect: () => undefined,
    // 改善ループ 125: QuestionView が かなモードを 読む ように なった → provider の そと と おなじ（createContext の はじめの 値）
    useContext: (ctx: { _currentValue?: unknown }) => ctx._currentValue,
  };
  const render = (): Node[] => {
    const before = internals.H;
    internals.H = dispatcher;
    at = 0;
    let root: unknown;
    try { root = component(props); } finally { internals.H = before; }
    const out: Node[] = [];
    const walk = (n: unknown) => {
      if (Array.isArray(n)) { n.forEach(walk); return; }
      if (!React.isValidElement(n)) return;
      out.push(n as Node);
      walk((n as Node).props.children);
    };
    walk(root);
    return out;
  };
  const textOf = (n: unknown): string => Array.isArray(n) ? n.map(textOf).join("")
    : React.isValidElement(n) ? textOf((n as Node).props.children)
      : typeof n === "string" || typeof n === "number" ? String(n) : "";
  const button = (label: string) => render().find((n) => n.type === "button" && textOf(n).includes(label));
  return {
    text: () => textOf(render()[0]),
    has: (label: string) => !!button(label),
    disabled: (label: string) => !!button(label)?.props.disabled,
    click: (label: string) => {
      const b = button(label);
      if (!b || b.props.disabled) throw new Error(`おせない: ${label}`);
      (b.props.onClick as () => void)();
    },
    type: (value: string) => {
      const input = render().find((n) => n.type === "input")!;
      (input.props.onChange as (e: unknown) => void)({ target: { value } });
    },
    /** Enter（ボタンが おせない ときも、部品の きまりだけで とまるかを 見る） */
    submit: async () => {
      const form = render().find((n) => n.type === "form")!;
      (form.props.onSubmit as (e: FormEvent) => void)({ preventDefault() {} } as FormEvent);
      await new Promise((r) => setTimeout(r, 0));
    },
    /** 中の 部品（なまえ）の props */
    child: (name: string) => render().find((n) => typeof n.type === "function" && (n.type as { name?: string }).name === name)?.props,
  };
}
