var e=`import { useOptimistic, useState, useTransition } from "react";\r
\r
export interface OptimisticLikeButtonProps {\r
  /** Confirmed state from the server. */\r
  readonly liked: boolean;\r
  readonly count: number;\r
  /** Saves the new state. Resolve to confirm it; reject to roll the button back. */\r
  readonly onChange: (liked: boolean) => Promise<void>;\r
  readonly label?: string;\r
  readonly errorText?: string;\r
}\r
\r
/**\r
 * Like button that shows the result before the server answers.\r
 *\r
 * \`useOptimistic\` shows the new state during the request. When the request fails the\r
 * optimistic state is dropped, the button returns to the confirmed state and a short\r
 * message says so. Use this only for actions that almost always succeed and are cheap\r
 * to undo.\r
 */\r
export function OptimisticLikeButton({\r
  liked,\r
  count,\r
  onChange,\r
  label = "좋아요",\r
  errorText = "좋아요를 반영하지 못했어요",\r
}: OptimisticLikeButtonProps) {\r
  const [optimistic, setOptimistic] = useOptimistic({ liked, count });\r
  const [, startTransition] = useTransition();\r
  const [failed, setFailed] = useState(false);\r
\r
  function toggle() {\r
    const next = !optimistic.liked;\r
    setFailed(false);\r
    startTransition(async () => {\r
      setOptimistic({ liked: next, count: optimistic.count + (next ? 1 : -1) });\r
      try {\r
        await onChange(next);\r
      } catch {\r
        setFailed(true);\r
      }\r
    });\r
  }\r
\r
  return (\r
    <div className="flex items-center gap-3">\r
      <button\r
        type="button"\r
        aria-pressed={optimistic.liked}\r
        onClick={toggle}\r
        className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 aria-pressed:border-rose-200 aria-pressed:bg-rose-50 aria-pressed:text-rose-600"\r
      >\r
        <svg\r
          viewBox="0 0 20 20"\r
          aria-hidden="true"\r
          className="size-4"\r
          fill={optimistic.liked ? "currentColor" : "none"}\r
          stroke="currentColor"\r
          strokeWidth="1.6"\r
        >\r
          <path d="M10 17s-6.5-3.9-6.5-8.6A3.6 3.6 0 0 1 10 6.1a3.6 3.6 0 0 1 6.5 2.3C16.5 13.1 10 17 10 17Z" />\r
        </svg>\r
        {label} <span className="tabular-nums">{optimistic.count}</span>\r
      </button>\r
      <p role="status" className="text-xs text-rose-600">\r
        {failed ? errorText : ""}\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};