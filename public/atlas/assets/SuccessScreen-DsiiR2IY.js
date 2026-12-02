var e=`import { useEffect, useRef, type ReactNode } from "react";\r
\r
export interface SuccessScreenProps {\r
  readonly title: string;\r
  /** Key facts people want to check right away (order number, amount, arrival). */\r
  readonly details: readonly { readonly label: string; readonly value: string }[];\r
  readonly primary: ReactNode;\r
  readonly secondary?: ReactNode;\r
}\r
\r
/**\r
 * Result screen after a payment or sign-up: a clear title, the few facts people check\r
 * first, and the next step. Focus lands on the title so screen readers announce the\r
 * result without hunting for it.\r
 */\r
export function SuccessScreen({ title, details, primary, secondary }: SuccessScreenProps) {\r
  const headingRef = useRef<HTMLHeadingElement>(null);\r
\r
  useEffect(() => {\r
    headingRef.current?.focus();\r
  }, []);\r
\r
  return (\r
    <section className="grid justify-items-center gap-4 text-center">\r
      <span\r
        aria-hidden="true"\r
        className="grid size-12 place-items-center rounded-full bg-emerald-100 text-xl text-emerald-700"\r
      >\r
        ✓\r
      </span>\r
      <h2 ref={headingRef} tabIndex={-1} className="text-lg font-bold text-slate-900 outline-none">\r
        {title}\r
      </h2>\r
      <dl className="grid w-full gap-1.5 rounded-xl bg-slate-50 p-3 text-sm">\r
        {details.map((detail) => (\r
          <div key={detail.label} className="flex justify-between gap-3">\r
            <dt className="text-slate-600">{detail.label}</dt>\r
            <dd className="font-medium text-slate-900">{detail.value}</dd>\r
          </div>\r
        ))}\r
      </dl>\r
      <div className="grid w-full gap-2">\r
        {primary}\r
        {secondary}\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};