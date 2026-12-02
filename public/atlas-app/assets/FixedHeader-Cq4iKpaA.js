var e=`import { useEffect, useState, type ReactNode, type RefObject } from "react";\r
\r
/** True once the scroll container (or the page if omitted) has scrolled past \`offset\` px. */\r
export function useFixedHeaderScroll(scrollRef?: RefObject<HTMLElement | null>, offset = 4) {\r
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
export interface FixedHeaderProps {\r
  readonly title: string;\r
  readonly action?: ReactNode;\r
  /** Adds a subtle divider and shadow once content passes underneath. */\r
  readonly scrolled: boolean;\r
  /** Keep inside a local scroll box in embedded previews instead of pinning to the viewport. */\r
  readonly contained?: boolean;\r
}\r
\r
/**\r
 * Header pinned to the top edge from the start (\`position: fixed\`). Because fixed positioning\r
 * removes the bar from document flow, leave top spacing on the content underneath so nothing\r
 * starts hidden behind it.\r
 */\r
export function FixedHeader({ title, action, scrolled, contained = false }: FixedHeaderProps) {\r
  return (\r
    <header\r
      className={\`\${\r
        contained ? "sticky top-0" : "fixed inset-x-0 top-0"\r
      } z-10 flex h-12 items-center justify-between bg-white/95 px-4 backdrop-blur transition-shadow duration-200 motion-reduce:transition-none \${\r
        scrolled ? "border-b border-slate-200 shadow-sm" : "border-b border-transparent"\r
      }\`}\r
    >\r
      <h3 className="text-sm font-semibold text-slate-900">{title}</h3>\r
      {action}\r
    </header>\r
  );\r
}\r
`;export{e as default};