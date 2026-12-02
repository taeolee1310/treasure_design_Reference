var e=`import { useEffect, useState, type RefObject } from "react";\r
\r
export interface BackToTopProps {\r
  /** Element that scrolls; omit to use the window. */\r
  readonly scrollRef?: RefObject<HTMLElement | null>;\r
  /** Where focus goes after scrolling up, usually the page heading (tabIndex -1). */\r
  readonly focusRef?: RefObject<HTMLElement | null>;\r
  /** Show the button after scrolling this far. */\r
  readonly threshold?: number;\r
  readonly label?: string;\r
  readonly className?: string;\r
}\r
\r
/**\r
 * Button that appears after the reader has scrolled a long way and takes them back to the\r
 * start. It also moves focus to the top heading, so keyboard users are not left at the\r
 * bottom of the page. Smooth scrolling is skipped when reduced motion is on.\r
 */\r
export function BackToTop({\r
  scrollRef,\r
  focusRef,\r
  threshold = 400,\r
  label = "맨 위로",\r
  className = "",\r
}: BackToTopProps) {\r
  const [visible, setVisible] = useState(false);\r
\r
  useEffect(() => {\r
    const scroller: HTMLElement | Window = scrollRef?.current ?? window;\r
    const read = () => (scrollRef?.current ? scrollRef.current.scrollTop : window.scrollY);\r
    const update = () => setVisible(read() > threshold);\r
    update();\r
    scroller.addEventListener("scroll", update, { passive: true });\r
    return () => scroller.removeEventListener("scroll", update);\r
  }, [scrollRef, threshold]);\r
\r
  function goTop() {\r
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;\r
    const options: ScrollToOptions = { top: 0, behavior: reduce ? "auto" : "smooth" };\r
    if (scrollRef?.current) {\r
      if (scrollRef.current.scrollTo) scrollRef.current.scrollTo(options);\r
      else scrollRef.current.scrollTop = 0;\r
    } else {\r
      window.scrollTo(options);\r
    }\r
    focusRef?.current?.focus({ preventScroll: true });\r
  }\r
\r
  if (!visible) return null;\r
  return (\r
    <button\r
      type="button"\r
      onClick={goTop}\r
      className={\`inline-flex h-10 items-center gap-1.5 rounded-full bg-slate-900 px-4 text-sm font-medium text-white shadow-lg hover:bg-slate-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none \${className}\`}\r
    >\r
      <span aria-hidden="true">↑</span>\r
      {label}\r
    </button>\r
  );\r
}\r
`;export{e as default};