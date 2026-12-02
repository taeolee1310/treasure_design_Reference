var e=`import { useEffect, useState, type ReactNode, type RefObject } from "react";\r
\r
/** Tracks scroll direction: hides on downward scroll and reveals immediately on upward scroll. */\r
export function useHybridHeaderScroll(\r
  scrollRef?: RefObject<HTMLElement | null>,\r
  offset = 4,\r
  threshold = 8,\r
) {\r
  const [scrolled, setScrolled] = useState(false);\r
  const [hidden, setHidden] = useState(false);\r
\r
  useEffect(() => {\r
    const element = scrollRef?.current;\r
    const target: HTMLElement | Window = element ?? window;\r
    const readTop = () => (element ? element.scrollTop : window.scrollY);\r
    let turningPoint = Math.max(0, readTop());\r
    let movingDown = false;\r
    setScrolled(readTop() > offset);\r
    setHidden(false);\r
\r
    function update() {\r
      const top = readTop();\r
      setScrolled(top > offset);\r
      const bottom = element\r
        ? element.scrollHeight - element.clientHeight\r
        : document.documentElement.scrollHeight - window.innerHeight;\r
      const y = Math.max(0, Math.min(top, bottom));\r
      turningPoint = movingDown ? Math.max(y, turningPoint) : Math.min(y, turningPoint);\r
      if (y > 0 && Math.abs(y - turningPoint) < threshold) return;\r
      movingDown = y > turningPoint;\r
      turningPoint = y;\r
      setHidden(movingDown && y > offset);\r
    }\r
\r
    target.addEventListener("scroll", update, { passive: true });\r
    return () => target.removeEventListener("scroll", update);\r
  }, [scrollRef, offset, threshold]);\r
\r
  return { scrolled, hidden };\r
}\r
\r
export interface HybridHeaderProps {\r
  readonly title: string;\r
  readonly action?: ReactNode;\r
  readonly scrolled: boolean;\r
  readonly hidden: boolean;\r
}\r
\r
/**\r
 * Scroll-reactive header that gets out of the way while scrolling down and reappears as soon\r
 * as the reader scrolls back up. Keyboard focus or an open select control forces it visible.\r
 */\r
export function HybridHeader({ title, action, scrolled, hidden }: HybridHeaderProps) {\r
  return (\r
    <header\r
      className={\`sticky top-0 z-10 flex h-12 items-center justify-between bg-white/95 px-4 backdrop-blur transition-[translate,box-shadow] duration-200 has-focus-visible:translate-y-0 has-[select:open]:translate-y-0 motion-reduce:transition-none \${\r
        hidden ? "-translate-y-full shadow-none" : ""\r
      } \${\r
        scrolled && !hidden ? "border-b border-slate-200 shadow-sm" : "border-b border-transparent"\r
      }\`}\r
    >\r
      <h3 className="text-sm font-semibold text-slate-900">{title}</h3>\r
      {action}\r
    </header>\r
  );\r
}\r
`;export{e as default};