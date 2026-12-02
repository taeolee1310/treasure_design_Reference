var e=`import { useRef, type ReactNode } from "react";\r
\r
export interface ParallaxProps {\r
  /** Layer that moves slower than the content (a photo, an illustration). */\r
  readonly background: ReactNode;\r
  readonly backgroundHeight: number;\r
  readonly children: ReactNode;\r
  readonly label: string;\r
  readonly height?: number;\r
  /** 0 scrolls with the page, 1 stays put; 0.5 moves at half speed. */\r
  readonly speed?: number;\r
}\r
\r
/**\r
 * Scroll area whose background layer moves slower than the content in front of it,\r
 * which reads as depth. The offset is written straight to the style on scroll (no\r
 * re-render), and reduced motion scrolls everything together.\r
 */\r
export function Parallax({\r
  background,\r
  backgroundHeight,\r
  children,\r
  label,\r
  height = 280,\r
  speed = 0.5,\r
}: ParallaxProps) {\r
  const layerRef = useRef<HTMLDivElement>(null);\r
\r
  return (\r
    <div\r
      role="region"\r
      aria-label={label}\r
      tabIndex={0}\r
      onScroll={(event) => {\r
        const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;\r
        const offset = reduce ? 0 : event.currentTarget.scrollTop * speed;\r
        if (layerRef.current) layerRef.current.style.transform = \`translateY(\${offset}px)\`;\r
      }}\r
      className="relative overflow-y-auto overscroll-contain focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"\r
      style={{ height }}\r
    >\r
      <div\r
        ref={layerRef}\r
        aria-hidden="true"\r
        className="absolute inset-x-0 top-0 will-change-transform"\r
        style={{ height: backgroundHeight }}\r
      >\r
        {background}\r
      </div>\r
      <div className="relative" style={{ paddingTop: backgroundHeight }}>\r
        {children}\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};