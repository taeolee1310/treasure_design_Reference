var e=`import { useEffect, useRef, useState, type ReactNode } from "react";\r
\r
export interface ScrollShadowsProps {\r
  /** Accessible name of the scroll region, e.g. "이번 주 공지". */\r
  readonly label: string;\r
  /** Tailwind height of the scroll area, e.g. "h-48". */\r
  readonly heightClass?: string;\r
  readonly children: ReactNode;\r
}\r
\r
/**\r
 * Scroll area that shades the edges where more content is hidden: only the bottom at the\r
 * start, both edges in the middle, only the top at the end. The region is focusable so\r
 * keyboard users can scroll it with the arrow keys, and the shades are purely decorative.\r
 */\r
export function ScrollShadows({ label, heightClass = "h-48", children }: ScrollShadowsProps) {\r
  const scrollRef = useRef<HTMLDivElement>(null);\r
  const [edges, setEdges] = useState({ above: false, below: false });\r
\r
  function update() {\r
    const area = scrollRef.current;\r
    if (!area) return;\r
    const above = area.scrollTop > 1;\r
    const below = area.scrollTop + area.clientHeight < area.scrollHeight - 1;\r
    setEdges((current) =>\r
      current.above === above && current.below === below ? current : { above, below },\r
    );\r
  }\r
\r
  useEffect(() => {\r
    update();\r
    const area = scrollRef.current;\r
    if (!area || typeof ResizeObserver === "undefined") return;\r
    // Content or container size changes can add or remove hidden content.\r
    const observer = new ResizeObserver(update);\r
    observer.observe(area);\r
    for (const child of area.children) observer.observe(child);\r
    return () => observer.disconnect();\r
  }, []);\r
\r
  const shade =\r
    "pointer-events-none absolute inset-x-0 h-4 transition-opacity duration-200 motion-reduce:transition-none";\r
\r
  return (\r
    <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-white">\r
      <div\r
        ref={scrollRef}\r
        role="region"\r
        aria-label={label}\r
        tabIndex={0}\r
        onScroll={update}\r
        className={\`\${heightClass} overflow-y-auto overscroll-contain focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-600\`}\r
      >\r
        {children}\r
      </div>\r
      <span\r
        aria-hidden="true"\r
        className={\`\${shade} top-0 bg-linear-to-b from-slate-900/15 to-transparent \${edges.above ? "opacity-100" : "opacity-0"}\`}\r
      />\r
      <span\r
        aria-hidden="true"\r
        className={\`\${shade} bottom-0 bg-linear-to-t from-slate-900/15 to-transparent \${edges.below ? "opacity-100" : "opacity-0"}\`}\r
      />\r
    </div>\r
  );\r
}\r
`;export{e as default};