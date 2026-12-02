var e=`import { useEffect, useState, type RefObject } from "react";\r
\r
export interface TocItem {\r
  readonly id: string;\r
  readonly label: string;\r
}\r
\r
export interface TableOfContentsProps {\r
  readonly items: readonly TocItem[];\r
  /** Element that scrolls; omit to follow the window. */\r
  readonly scrollRef?: RefObject<HTMLElement | null>;\r
  readonly label?: string;\r
  /** Distance from the top of the scroll area where a heading counts as reached. */\r
  readonly offset?: number;\r
}\r
\r
/**\r
 * List of the page's sections that marks the one being read (aria-current="location")\r
 * as the reader scrolls. Clicking a link scrolls to its section. The last section is\r
 * marked when the bottom is reached, even if it is too short to reach the top.\r
 */\r
export function TableOfContents({\r
  items,\r
  scrollRef,\r
  label = "목차",\r
  offset = 24,\r
}: TableOfContentsProps) {\r
  const [current, setCurrent] = useState<string | null>(null);\r
\r
  useEffect(() => {\r
    const scroller: HTMLElement | Window = scrollRef?.current ?? window;\r
    function update() {\r
      const container = scrollRef?.current;\r
      const top = container ? container.getBoundingClientRect().top : 0;\r
      const atEnd = container\r
        ? container.scrollTop + container.clientHeight >= container.scrollHeight - 2\r
        : window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;\r
      const reached = items.filter((item) => {\r
        const element = document.getElementById(item.id);\r
        return element ? element.getBoundingClientRect().top - top <= offset : false;\r
      });\r
      setCurrent(\r
        atEnd && reached.length > 0 ? (items.at(-1)?.id ?? null) : (reached.at(-1)?.id ?? null),\r
      );\r
    }\r
    update();\r
    scroller.addEventListener("scroll", update, { passive: true });\r
    return () => scroller.removeEventListener("scroll", update);\r
  }, [items, scrollRef, offset]);\r
\r
  return (\r
    <nav aria-label={label}>\r
      <ul className="space-y-1 border-l border-slate-200">\r
        {items.map((item) => (\r
          <li key={item.id}>\r
            <a\r
              href={\`#\${item.id}\`}\r
              aria-current={current === item.id ? "location" : undefined}\r
              onClick={(event) => {\r
                event.preventDefault();\r
                document\r
                  .getElementById(item.id)\r
                  ?.scrollIntoView?.({ behavior: "smooth", block: "start" });\r
              }}\r
              className="-ml-px block border-l-2 border-transparent py-0.5 pl-3 text-sm text-slate-500 hover:text-slate-900 aria-[current=location]:border-blue-600 aria-[current=location]:font-semibold aria-[current=location]:text-slate-900"\r
            >\r
              {item.label}\r
            </a>\r
          </li>\r
        ))}\r
      </ul>\r
    </nav>\r
  );\r
}\r
`;export{e as default};