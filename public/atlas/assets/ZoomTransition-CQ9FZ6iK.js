var e=`import { useState, type ReactNode } from "react";\r
\r
export interface ZoomTransitionProps {\r
  readonly open: boolean;\r
  /** Point the screen grows from and shrinks back to, in px inside the container. */\r
  readonly origin: { readonly x: number; readonly y: number };\r
  readonly children: ReactNode;\r
  readonly label: string;\r
}\r
\r
/**\r
 * Screen that grows out of the element that opened it (an app icon, a card) and shrinks\r
 * back into it on close, so people see where it lives. Place it in a relative container;\r
 * reduced motion opens and closes it without scaling.\r
 */\r
export function ZoomTransition({ open, origin, children, label }: ZoomTransitionProps) {\r
  const [mounted, setMounted] = useState(open);\r
  const reduce =\r
    typeof window !== "undefined" &&\r
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;\r
  if (open && !mounted) setMounted(true);\r
  if (!open && mounted && reduce) setMounted(false);\r
  if (!mounted) return null;\r
\r
  return (\r
    <section\r
      aria-label={label}\r
      aria-hidden={!open}\r
      onTransitionEnd={(event) => {\r
        if (!open && event.target === event.currentTarget) setMounted(false);\r
      }}\r
      style={{ transformOrigin: \`\${origin.x}px \${origin.y}px\` }}\r
      className={\`absolute inset-0 transition duration-300 ease-out motion-reduce:transition-none starting:scale-[0.15] starting:opacity-0 \${open ? "scale-100 opacity-100" : "scale-[0.15] opacity-0"}\`}\r
    >\r
      {children}\r
    </section>\r
  );\r
}\r
`;export{e as default};