var e=`import { useEffect, useState, type RefObject } from "react";\r
\r
export interface ScrollProgressProps {\r
  /** Element that scrolls; omit to follow the page. */\r
  readonly scrollRef?: RefObject<HTMLElement | null>;\r
  readonly className?: string;\r
}\r
\r
/**\r
 * Thin bar along the top that fills as the reader scrolls through a long article. It is\r
 * a visual aid only (aria-hidden); the scrollbar already tells assistive technology where\r
 * the reader is.\r
 */\r
export function ScrollProgress({ scrollRef, className = "" }: ScrollProgressProps) {\r
  const [fraction, setFraction] = useState(0);\r
\r
  useEffect(() => {\r
    const element = scrollRef?.current;\r
    const target: HTMLElement | Window = element ?? window;\r
    function update() {\r
      const top = element ? element.scrollTop : window.scrollY;\r
      const max = element\r
        ? element.scrollHeight - element.clientHeight\r
        : document.documentElement.scrollHeight - window.innerHeight;\r
      setFraction(max > 0 ? Math.min(1, top / max) : 0);\r
    }\r
    update();\r
    target.addEventListener("scroll", update, { passive: true });\r
    return () => target.removeEventListener("scroll", update);\r
  }, [scrollRef]);\r
\r
  return (\r
    <div aria-hidden="true" className={\`h-1 bg-slate-100 \${className}\`}>\r
      <div\r
        className="h-full origin-left bg-blue-600"\r
        style={{ transform: \`scaleX(\${fraction})\` }}\r
      />\r
    </div>\r
  );\r
}\r
`;export{e as default};