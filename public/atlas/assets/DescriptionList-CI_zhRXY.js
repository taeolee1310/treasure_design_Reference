var e=`import type { ReactNode } from "react";\r
\r
export interface DescriptionItem {\r
  readonly term: string;\r
  readonly details: ReactNode;\r
}\r
\r
export interface DescriptionListProps {\r
  readonly items: readonly DescriptionItem[];\r
  readonly title?: string;\r
}\r
\r
/**\r
 * Label and value pairs (order details, profile, specs) as a real <dl>, so each value is\r
 * read with its label. Labels sit in a narrow column on wide screens and above the value\r
 * on narrow ones.\r
 */\r
export function DescriptionList({ items, title }: DescriptionListProps) {\r
  return (\r
    <section className="rounded-xl border border-slate-200 bg-white px-4 py-3" aria-label={title}>\r
      {title ? <h3 className="pb-2 text-sm font-semibold text-slate-900">{title}</h3> : null}\r
      <dl className="divide-y divide-slate-100 text-sm">\r
        {items.map((item) => (\r
          <div key={item.term} className="grid gap-0.5 py-2 sm:grid-cols-[6rem_1fr] sm:gap-3">\r
            <dt className="text-slate-500">{item.term}</dt>\r
            <dd className="text-slate-900">{item.details}</dd>\r
          </div>\r
        ))}\r
      </dl>\r
    </section>\r
  );\r
}\r
`;export{e as default};