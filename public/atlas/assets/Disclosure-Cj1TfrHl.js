var e=`import { useId, useState, type ReactNode } from "react";\r
\r
export interface DisclosureProps {\r
  readonly summary: string;\r
  readonly children: ReactNode;\r
  readonly defaultOpen?: boolean;\r
}\r
\r
/**\r
 * One block of content that the user opens and closes (WAI-ARIA disclosure). The heading\r
 * is a button with aria-expanded; the content is removed from the tab order while closed.\r
 * For several related blocks use an accordion; for plain HTML, <details> works the same.\r
 */\r
export function Disclosure({ summary, children, defaultOpen = false }: DisclosureProps) {\r
  const id = useId();\r
  const [open, setOpen] = useState(defaultOpen);\r
  return (\r
    <div className="rounded-xl border border-slate-200 bg-white">\r
      <h3>\r
        <button\r
          type="button"\r
          aria-expanded={open}\r
          aria-controls={id}\r
          onClick={() => setOpen((value) => !value)}\r
          className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm font-semibold text-slate-900 hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
        >\r
          {summary}\r
          <span\r
            aria-hidden="true"\r
            className={\`text-slate-500 transition-transform motion-reduce:transition-none \${open ? "rotate-180" : ""}\`}\r
          >\r
            ▾\r
          </span>\r
        </button>\r
      </h3>\r
      <div\r
        id={id}\r
        hidden={!open}\r
        className="border-t border-slate-100 px-4 py-3 text-sm leading-6 text-slate-600"\r
      >\r
        {children}\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};