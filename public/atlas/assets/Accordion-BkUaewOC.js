var e=`import { useId, useState, type ReactNode } from "react";\r
\r
export interface AccordionItem {\r
  readonly id: string;\r
  readonly title: string;\r
  readonly content: ReactNode;\r
}\r
\r
const headingTags = { 2: "h2", 3: "h3", 4: "h4" } as const;\r
\r
export interface AccordionProps {\r
  readonly items: readonly AccordionItem[];\r
  /** Allow several sections to be open at once. */\r
  readonly allowMultiple?: boolean;\r
  readonly defaultOpenIds?: readonly string[];\r
  /** Heading level of each section title, so it fits the page outline. */\r
  readonly headingLevel?: keyof typeof headingTags;\r
}\r
\r
/**\r
 * Vertically stacked sections that expand and collapse. Each header is a\r
 * button inside a heading, linked to its panel with \`aria-controls\`.\r
 */\r
export function Accordion({\r
  items,\r
  allowMultiple = false,\r
  defaultOpenIds = [],\r
  headingLevel = 3,\r
}: AccordionProps) {\r
  const [openIds, setOpenIds] = useState<ReadonlySet<string>>(() => new Set(defaultOpenIds));\r
  const baseId = useId();\r
  const Heading = headingTags[headingLevel];\r
\r
  function toggle(id: string) {\r
    setOpenIds((current) => {\r
      const next = new Set(allowMultiple ? current : []);\r
      if (current.has(id)) next.delete(id);\r
      else next.add(id);\r
      return next;\r
    });\r
  }\r
\r
  return (\r
    <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">\r
      {items.map((item) => {\r
        const open = openIds.has(item.id);\r
        const buttonId = \`\${baseId}-button-\${item.id}\`;\r
        const panelId = \`\${baseId}-panel-\${item.id}\`;\r
        return (\r
          <div key={item.id}>\r
            <Heading className="m-0">\r
              <button\r
                type="button"\r
                id={buttonId}\r
                aria-expanded={open}\r
                aria-controls={panelId}\r
                onClick={() => toggle(item.id)}\r
                className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left text-sm font-medium text-slate-900 hover:bg-slate-50"\r
              >\r
                {item.title}\r
                <svg\r
                  viewBox="0 0 20 20"\r
                  fill="currentColor"\r
                  aria-hidden="true"\r
                  className={\`size-4 shrink-0 text-slate-400 transition-transform motion-reduce:transition-none \${open ? "rotate-180" : ""}\`}\r
                >\r
                  <path d="M5.3 7.3a1 1 0 0 1 1.4 0L10 10.6l3.3-3.3a1 1 0 1 1 1.4 1.4l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 0 1 0-1.4Z" />\r
                </svg>\r
              </button>\r
            </Heading>\r
            <div\r
              id={panelId}\r
              role="region"\r
              aria-labelledby={buttonId}\r
              hidden={!open}\r
              className="px-4 pb-4 text-sm leading-6 text-slate-600"\r
            >\r
              {item.content}\r
            </div>\r
          </div>\r
        );\r
      })}\r
    </div>\r
  );\r
}\r
`;export{e as default};