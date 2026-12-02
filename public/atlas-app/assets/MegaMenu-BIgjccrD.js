var e=`import { useEffect, useId, useRef, useState } from "react";\r
\r
export interface MegaMenuColumn {\r
  readonly title: string;\r
  readonly links: readonly {\r
    readonly href: string;\r
    readonly label: string;\r
    readonly description?: string;\r
  }[];\r
}\r
\r
export interface MegaMenuItem {\r
  readonly label: string;\r
  readonly columns: readonly MegaMenuColumn[];\r
}\r
\r
export interface MegaMenuProps {\r
  readonly items: readonly MegaMenuItem[];\r
  readonly onNavigate: (href: string) => void;\r
  readonly label?: string;\r
}\r
\r
/**\r
 * Top navigation whose items open a wide panel with several columns of links. Each item\r
 * is a disclosure button (aria-expanded), not an ARIA menu, so the links inside are plain\r
 * links reached with Tab. Escape or a click outside closes the panel.\r
 */\r
export function MegaMenu({ items, onNavigate, label = "주 메뉴" }: MegaMenuProps) {\r
  const baseId = useId();\r
  const [open, setOpen] = useState<number | null>(null);\r
  const rootRef = useRef<HTMLElement>(null);\r
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);\r
\r
  useEffect(() => {\r
    if (open === null) return;\r
    function handlePointerDown(event: PointerEvent) {\r
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) setOpen(null);\r
    }\r
    document.addEventListener("pointerdown", handlePointerDown);\r
    return () => document.removeEventListener("pointerdown", handlePointerDown);\r
  }, [open]);\r
\r
  return (\r
    <nav\r
      ref={rootRef}\r
      aria-label={label}\r
      onKeyDown={(event) => {\r
        if (event.key === "Escape" && open !== null) {\r
          buttonRefs.current[open]?.focus();\r
          setOpen(null);\r
        }\r
      }}\r
      className="relative border-b border-slate-200 bg-white"\r
    >\r
      <ul className="flex gap-1 px-2">\r
        {items.map((item, index) => (\r
          <li key={item.label}>\r
            <button\r
              ref={(element) => {\r
                buttonRefs.current[index] = element;\r
              }}\r
              type="button"\r
              aria-expanded={open === index}\r
              aria-controls={\`\${baseId}-\${index}\`}\r
              onClick={() => setOpen(open === index ? null : index)}\r
              className="flex h-12 items-center gap-1 px-3 text-sm font-medium text-slate-700 hover:text-slate-900 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none aria-expanded:text-slate-900"\r
            >\r
              {item.label}\r
              <span\r
                aria-hidden="true"\r
                className={\`text-xs transition-transform motion-reduce:transition-none \${open === index ? "rotate-180" : ""}\`}\r
              >\r
                ▾\r
              </span>\r
            </button>\r
          </li>\r
        ))}\r
      </ul>\r
      {items.map((item, index) => (\r
        <div\r
          key={item.label}\r
          id={\`\${baseId}-\${index}\`}\r
          hidden={open !== index}\r
          className="absolute inset-x-0 top-full z-20 grid gap-6 border-b border-slate-200 bg-white p-5 shadow-lg"\r
          style={{ gridTemplateColumns: \`repeat(\${item.columns.length}, minmax(0, 1fr))\` }}\r
        >\r
          {item.columns.map((column) => (\r
            <section key={column.title} aria-label={column.title}>\r
              <h3 className="text-xs font-semibold text-slate-500">{column.title}</h3>\r
              <ul className="mt-2 space-y-1">\r
                {column.links.map((link) => (\r
                  <li key={link.href}>\r
                    <a\r
                      href={link.href}\r
                      onClick={(event) => {\r
                        event.preventDefault();\r
                        onNavigate(link.href);\r
                        setOpen(null);\r
                      }}\r
                      className="block rounded-md px-2 py-1.5 hover:bg-slate-100 focus-visible:bg-slate-100 focus-visible:outline-none"\r
                    >\r
                      <span className="block text-sm font-medium text-slate-900">{link.label}</span>\r
                      {link.description ? (\r
                        <span className="block text-xs text-slate-500">{link.description}</span>\r
                      ) : null}\r
                    </a>\r
                  </li>\r
                ))}\r
              </ul>\r
            </section>\r
          ))}\r
        </div>\r
      ))}\r
    </nav>\r
  );\r
}\r
`;export{e as default};