var e=`import type { ReactNode } from "react";\r
\r
export interface SafeAreaProps {\r
  readonly children: ReactNode;\r
  /** Which edges to pad. */\r
  readonly edges?: readonly ("top" | "bottom" | "left" | "right")[];\r
  readonly className?: string;\r
}\r
\r
/**\r
 * Pads content away from the notch, rounded corners and home indicator using the\r
 * env(safe-area-inset-*) values. The page needs <meta name="viewport"\r
 * content="..., viewport-fit=cover"> for the values to be non-zero. A minimum padding\r
 * keeps some room on devices without insets.\r
 */\r
export function SafeArea({ children, edges = ["top", "bottom"], className = "" }: SafeAreaProps) {\r
  // --safe-<edge> lets a preview fake a device inset; real devices fill env() themselves.\r
  const pad = (edge: string, minimum: string) =>\r
    edges.includes(edge as "top")\r
      ? \`max(\${minimum}, env(safe-area-inset-\${edge}), var(--safe-\${edge}, 0px))\`\r
      : undefined;\r
  const style = {\r
    paddingTop: pad("top", "0.75rem"),\r
    paddingBottom: pad("bottom", "0.75rem"),\r
    paddingLeft: pad("left", "1rem"),\r
    paddingRight: pad("right", "1rem"),\r
  };\r
  return (\r
    <div className={className} style={style}>\r
      {children}\r
    </div>\r
  );\r
}\r
`;export{e as default};