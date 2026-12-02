var e=`import { useState, type ReactNode } from "react";\r
\r
const AWAY = {\r
  bottom: "translate-y-full starting:translate-y-full",\r
  top: "-translate-y-full starting:-translate-y-full",\r
  left: "-translate-x-full starting:-translate-x-full",\r
  right: "translate-x-full starting:translate-x-full",\r
} as const;\r
const ENTER = {\r
  bottom: "starting:translate-y-full",\r
  top: "starting:-translate-y-full",\r
  left: "starting:-translate-x-full",\r
  right: "starting:translate-x-full",\r
} as const;\r
\r
export type SlideFrom = keyof typeof AWAY;\r
\r
export interface SlideProps {\r
  readonly show: boolean;\r
  readonly from: SlideFrom;\r
  readonly children: ReactNode;\r
}\r
\r
/**\r
 * Moves content in from one edge and back out the same way, so people see where it came\r
 * from and where it went. Put it inside an overflow-hidden box; reduced motion shows and\r
 * removes it without movement.\r
 */\r
export function Slide({ show, from, children }: SlideProps) {\r
  const [mounted, setMounted] = useState(show);\r
  const reduce =\r
    typeof window !== "undefined" &&\r
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;\r
  if (show && !mounted) setMounted(true);\r
  if (!show && mounted && reduce) setMounted(false);\r
  if (!mounted) return null;\r
\r
  return (\r
    <div\r
      aria-hidden={!show}\r
      onTransitionEnd={(event) => {\r
        // Ignore transitions that bubble up from the content.\r
        if (!show && event.target === event.currentTarget) setMounted(false);\r
      }}\r
      className={\`transition-transform duration-300 ease-out motion-reduce:transition-none \${show ? \`translate-0 \${ENTER[from]}\` : AWAY[from]}\`}\r
    >\r
      {children}\r
    </div>\r
  );\r
}\r
`;export{e as default};