var e=`import { useId, type ReactNode } from "react";\r
\r
export interface ExpandCardProps {\r
  readonly title: string;\r
  readonly summary: ReactNode;\r
  readonly children: ReactNode;\r
  readonly expanded: boolean;\r
  readonly onExpandedChange: (expanded: boolean) => void;\r
}\r
\r
/**\r
 * Card that grows in place to show its details. The height animates with\r
 * grid-template-rows (0fr → 1fr), so it follows the real content height without\r
 * measuring, and the collapsed details are inert.\r
 */\r
export function ExpandCard({\r
  title,\r
  summary,\r
  children,\r
  expanded,\r
  onExpandedChange,\r
}: ExpandCardProps) {\r
  const id = useId();\r
  return (\r
    <section\r
      className={\`rounded-2xl border bg-white transition-[box-shadow,border-color] duration-300 motion-reduce:transition-none \${expanded ? "border-slate-300 shadow-lg" : "border-slate-200 shadow-sm"}\`}\r
    >\r
      <button\r
        type="button"\r
        aria-expanded={expanded}\r
        aria-controls={id}\r
        onClick={() => onExpandedChange(!expanded)}\r
        className="flex w-full items-center gap-3 rounded-2xl p-4 text-left focus-visible:outline-2 focus-visible:outline-blue-600"\r
      >\r
        <span className="min-w-0 flex-1">\r
          <span className="block text-sm font-semibold text-slate-900">{title}</span>\r
          <span className="block text-xs text-slate-600">{summary}</span>\r
        </span>\r
        <span\r
          aria-hidden="true"\r
          className={\`text-slate-500 transition-transform duration-300 motion-reduce:transition-none \${expanded ? "rotate-180" : ""}\`}\r
        >\r
          ▾\r
        </span>\r
      </button>\r
      <div\r
        id={id}\r
        inert={!expanded}\r
        className={\`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none \${expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}\`}\r
      >\r
        <div className="overflow-hidden">\r
          <div className="px-4 pb-4">{children}</div>\r
        </div>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};