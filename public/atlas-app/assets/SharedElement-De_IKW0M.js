var e=`import type { CSSProperties, ReactNode } from "react";\r
import { flushSync } from "react-dom";\r
\r
/**\r
 * Runs a state update as a view transition, so elements that share a\r
 * view-transition-name in the old and new screen morph into each other. Browsers\r
 * without the API, and reduced motion, just update.\r
 */\r
export function withViewTransition(update: () => void) {\r
  const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;\r
  if (!document.startViewTransition || reduce) {\r
    update();\r
    return;\r
  }\r
  document.startViewTransition(() => flushSync(update));\r
}\r
\r
export interface SharedElementProps {\r
  /** Same name on the small and the large element; unique on the page at any time. */\r
  readonly name: string;\r
  readonly children: ReactNode;\r
  readonly className?: string;\r
  readonly style?: CSSProperties;\r
}\r
\r
/** Marks an element that should travel between screens during withViewTransition. */\r
export function SharedElement({ name, children, className, style }: SharedElementProps) {\r
  return (\r
    <div className={className} style={{ ...style, viewTransitionName: name }}>\r
      {children}\r
    </div>\r
  );\r
}\r
`;export{e as default};