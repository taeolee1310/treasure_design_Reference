var e=`import { useEffect, useRef, type ReactNode } from "react";\r
\r
export interface ConfirmationMessageProps {\r
  /** Past-tense result, e.g. "문의를 보냈어요". */\r
  readonly title: string;\r
  /** What happens next: reference number, timing, where the reply arrives. */\r
  readonly children: ReactNode;\r
  /** Next step, e.g. a link back or "새 문의 쓰기". */\r
  readonly action?: ReactNode;\r
}\r
\r
/**\r
 * Page section that replaces a submitted form with the result and the next steps.\r
 *\r
 * The heading receives focus when it appears, so keyboard and screen reader users\r
 * land on the result instead of losing focus with the removed form.\r
 */\r
export function ConfirmationMessage({ title, children, action }: ConfirmationMessageProps) {\r
  const headingRef = useRef<HTMLHeadingElement>(null);\r
\r
  useEffect(() => {\r
    headingRef.current?.focus();\r
  }, []);\r
\r
  return (\r
    <section className="rounded-xl border border-emerald-200 bg-white p-5 text-center">\r
      <span\r
        aria-hidden="true"\r
        className="mx-auto grid size-10 place-items-center rounded-full bg-emerald-100 text-lg font-bold text-emerald-700"\r
      >\r
        ✓\r
      </span>\r
      <h2\r
        ref={headingRef}\r
        tabIndex={-1}\r
        className="mt-3 text-base font-semibold text-slate-900 focus:outline-none"\r
      >\r
        {title}\r
      </h2>\r
      <div className="mt-2 text-sm leading-6 text-slate-600">{children}</div>\r
      {action ? <div className="mt-4">{action}</div> : null}\r
    </section>\r
  );\r
}\r
`;export{e as default};