var e=`import { useEffect, useRef } from "react";\r
\r
export interface EmptiedStateProps {\r
  /** What is now empty, e.g. "장바구니가 비었어요". */\r
  readonly title: string;\r
  /** Name what was just removed, so the screen is clearly the result of that action. */\r
  readonly description: string;\r
  readonly onUndo: () => void;\r
  readonly undoLabel?: string;\r
  /** Next step, e.g. a link to keep shopping. */\r
  readonly nextAction: { readonly label: string; readonly href: string };\r
}\r
\r
/**\r
 * Empty state right after the last item was removed. Unlike a first-run empty state it\r
 * names what was removed, offers to take it back, and points to the next step.\r
 * Focus moves to the heading because the list (and the focused button) is gone.\r
 */\r
export function EmptiedState({\r
  title,\r
  description,\r
  onUndo,\r
  undoLabel = "되돌리기",\r
  nextAction,\r
}: EmptiedStateProps) {\r
  const headingRef = useRef<HTMLHeadingElement>(null);\r
\r
  useEffect(() => {\r
    headingRef.current?.focus();\r
  }, []);\r
\r
  return (\r
    <div className="rounded-xl border border-dashed border-slate-300 bg-white p-5 text-center">\r
      <h2\r
        ref={headingRef}\r
        tabIndex={-1}\r
        className="text-sm font-semibold text-slate-900 focus:outline-none"\r
      >\r
        {title}\r
      </h2>\r
      <p className="mt-1 text-xs text-slate-500">{description}</p>\r
      <div className="mt-4 flex justify-center gap-2">\r
        <button\r
          type="button"\r
          onClick={onUndo}\r
          className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"\r
        >\r
          {undoLabel}\r
        </button>\r
        <a\r
          href={nextAction.href}\r
          className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-700"\r
        >\r
          {nextAction.label}\r
        </a>\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};