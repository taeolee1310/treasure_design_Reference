var e=`import { useEffect, useState, type ReactNode, type RefObject } from "react";\r
\r
/** True once the element (or the page if omitted) has scrolled past \`offset\` px. */\r
export function useScrolled(scrollRef?: RefObject<HTMLElement | null>, offset = 4) {\r
  const [scrolled, setScrolled] = useState(false);\r
\r
  useEffect(() => {\r
    const element = scrollRef?.current;\r
    const target: HTMLElement | Window = element ?? window;\r
    const readTop = () => (element ? element.scrollTop : window.scrollY);\r
    const update = () => setScrolled(readTop() > offset);\r
    update();\r
    target.addEventListener("scroll", update, { passive: true });\r
    return () => target.removeEventListener("scroll", update);\r
  }, [scrollRef, offset]);\r
\r
  return scrolled;\r
}\r
\r
export interface StickyHeaderProps {\r
  readonly title: string;\r
  readonly action?: ReactNode;\r
  /** Adds a divider and shadow once the header docks at the top edge. */\r
  readonly scrolled: boolean;\r
}\r
\r
/**\r
 * Header positioned in normal document flow (\`position: sticky; top: 0\`). It starts below\r
 * any leading banner or summary, then docks to the top edge once scrolled past it.\r
 */\r
export function StickyHeader({ title, action, scrolled }: StickyHeaderProps) {\r
  return (\r
    <header\r
      className={\`sticky top-0 z-10 flex h-12 items-center justify-between bg-white/95 px-4 backdrop-blur transition-shadow duration-200 motion-reduce:transition-none \${\r
        scrolled ? "border-b border-slate-200 shadow-sm" : "border-b border-slate-100"\r
      }\`}\r
    >\r
      <h3 className="text-sm font-semibold text-slate-900">{title}</h3>\r
      {action}\r
    </header>\r
  );\r
}\r
`;export{e as default};