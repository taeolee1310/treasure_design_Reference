var e=`import { useState, type ReactNode } from "react";\r
\r
export interface FadeProps {\r
  readonly show: boolean;\r
  readonly children: ReactNode;\r
  readonly className?: string;\r
}\r
\r
/**\r
 * Fades content in when it appears and out before it is removed. The entrance uses CSS\r
 * @starting-style (Tailwind \`starting:\`), the exit waits for transitionend, and reduced\r
 * motion removes it right away.\r
 */\r
export function Fade({ show, children, className = "" }: FadeProps) {\r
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
      className={\`transition-opacity duration-300 ease-out motion-reduce:transition-none starting:opacity-0 \${show ? "opacity-100" : "opacity-0"} \${className}\`}\r
    >\r
      {children}\r
    </div>\r
  );\r
}\r
`;export{e as default};