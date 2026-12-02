var e=`import type { ReactNode } from "react";\r
\r
export interface ResponsiveGridProps {\r
  readonly children: ReactNode;\r
  /** Narrowest a column may get, in px; the number of columns follows from the width. */\r
  readonly minColumn?: number;\r
  readonly label: string;\r
}\r
\r
/**\r
 * Grid whose column count follows the available width with no breakpoints:\r
 * repeat(auto-fill, minmax(min, 1fr)). Items keep their reading order at every width.\r
 */\r
export function ResponsiveGrid({ children, minColumn = 96, label }: ResponsiveGridProps) {\r
  return (\r
    <ul\r
      aria-label={label}\r
      className="grid gap-2"\r
      style={{ gridTemplateColumns: \`repeat(auto-fill, minmax(\${minColumn}px, 1fr))\` }}\r
    >\r
      {children}\r
    </ul>\r
  );\r
}\r
`;export{e as default};